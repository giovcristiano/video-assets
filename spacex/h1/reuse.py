"""Render only what changed. A part is encoded as independent 600-frame chunks (rm/render_full.mjs skips a chunk whose file exists), so a chunk
in which no scene changed is copied bit for bit out of an earlier render instead of being rendered again.
  python3 h1/reuse.py <earlier file> <git rev of the timelines that file was rendered from> <part> [<part> ...] [--single] [--loose]
<earlier file>: a joined master (all eleven parts) or, with --single, the earlier Part<n>.mp4 of the one part given.
--loose: a scene whose timeline entry is unchanged is taken as unchanged on screen (right when the kit files that draw it have not changed since
that render). Without it only scenes made purely of the editorial kinds (rm/src/ed.jsx), with no map, are reused, plus the scenes named with
--also=<part>:<scene>,... (measured: a frame of the earlier file against a fresh still, 16x16 block difference under 19 and more than 31 dB).
A chunk is reused only if every scene that touches it (with 20 frames of margin) is unchanged. Each copied chunk is checked: packet count, the
packet sizes against the source, start time 0, exact duration. Then run h1/render_parts.sh as usual: it renders the missing chunks, joins, mixes
and verifies; h1/splicecheck.py compares frames of the finished part with fresh stills."""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(H); NAME = os.path.basename(ROOT); PRE = {'spacex': 'sx', 'nvidia': 'nv'}[NAME]; OUT = {'spacex': 'sxf', 'nvidia': 'nvg'}[NAME]
EDK = {'zveil', 'zpair', 'zphoto', 'zdate', 'znum', 'zshot', 'zwho', 'zline', 'zwords', 'zlist'}; CH = 600
also = set(); sys.argv = [a for a in sys.argv if not (a.startswith('--also=') and also.update(a[7:].split(',')))]   # --also=6:airliner,8:fired : scenes measured to be the same picture in the earlier file and in today's build
args = [a for a in sys.argv[1:] if not a.startswith('--')]; single = '--single' in sys.argv; loose = '--loose' in sys.argv; src, rev, parts = args[0], args[1], [int(x) for x in args[2:]]
def old_tl(n): return json.loads(subprocess.run(['git', '-C', '/home/claude/video-assets', 'show', f'{rev}:{NAME}/rm/src/{PRE}_p{n}.json'], capture_output=True, text=True, check=True).stdout)
def packets(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'packet=pts_time,size,flags', '-of', 'json', f], capture_output=True, text=True, check=True)
    return [(float(p['pts_time']), int(p['size']), 'K' in p['flags']) for p in json.loads(r.stdout)['packets']]
P = packets(src); base = {}
if single: base[parts[0]] = 0
else:
    b = 0
    for n in range(1, 12): base[n] = b; b += round(old_tl(n)['total'] * 30)
    assert b == len(P), f'the earlier file has {len(P)} frames, its timelines add up to {b}'
plan = {}
for n in parts:
    new = json.load(open(f'{ROOT}/rm/src/{PRE}_p{n}.json')); old = old_tl(n); N = round(new['total'] * 30); assert N == round(old['total'] * 30), 'the part changed length: render it whole'
    om = {s['name']: s for s in old['scenes']}; redo = set(); nch = (N + CH - 1) // CH
    for s in new['scenes']:
        o = om.get(s['name']); p = s.get('props') or {}; same = o is not None and json.dumps(o, sort_keys=True) == json.dumps(s, sort_keys=True)
        ok = same and (loose or f"{n}:{s['name']}" in also or s.get('comp') in (f'{PRE}_chapter', f'{PRE}_black') or (s.get('comp') == 't' and not p.get('map') and all(e['k'] in EDK for e in p.get('els', []))))
        if not ok:
            a, b = round(s['start'] * 30), round((s['start'] + s['dur']) * 30)
            for i in range(max(0, (a - 20) // CH), min(nch - 1, (b + 20) // CH) + 1): redo.add(i)
    D = f'{ROOT}/rm/out/{OUT}/p{n}'; os.makedirs(D, exist_ok=True); kept = []
    for i in range(nch):
        f = f'{D}/c{i:02d}.mp4'
        if i in redo:
            if os.path.exists(f): os.remove(f)
            continue
        F0 = base[n] + CH * i; cnt = min(CH, N - CH * i); assert P[F0][2], f'part {n} chunk {i}: frame {F0} of the earlier file is not a keyframe'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{P[F0][0] + .004:.6f}', '-i', src, '-map', '0:v:0', '-frames:v', str(cnt), '-c', 'copy', '-output_ts_offset', '0.004', '-avoid_negative_ts', 'disabled', f + '.tmp.mp4'], check=True)   # seek 4 ms past the keyframe, shift 4 ms back: first frame at 0 with its negative decode time, exactly like a rendered chunk
        Q = packets(f + '.tmp.mp4'); fm = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=start_time,duration', '-of', 'json', f + '.tmp.mp4'], capture_output=True, text=True).stdout)['format']
        good = len(Q) == cnt and [q[1] for q in Q] == [q[1] for q in P[F0:F0 + cnt]] and abs(float(fm['start_time'])) < .0005 and abs(float(fm['duration']) - cnt / 30) < .0005 and abs(min(q[0] for q in Q)) < .0005
        if good: os.replace(f + '.tmp.mp4', f); kept.append(i)
        else: os.remove(f + '.tmp.mp4'); print(f'   part {n} chunk {i}: copy did not check out (packets {len(Q)}/{cnt}, start {fm["start_time"]}, duration {fm["duration"]}); it will be rendered')
    plan[n] = dict(frames=N, chunks=nch, reused=kept, render=[i for i in range(nch) if i not in kept]); fr = sum(min(CH, N - CH * i) for i in plan[n]['render'])
    print(f'part {n}: {nch} chunks, {len(kept)} copied {kept}, {nch - len(kept)} to render = {fr} of {N} frames')
pf = f'{ROOT}/rm/out/{OUT}/reuse.json'; allp = json.load(open(pf)) if os.path.exists(pf) else {}; allp.update({str(k): v for k, v in plan.items()}); json.dump(allp, open(pf, 'w'), indent=1)
