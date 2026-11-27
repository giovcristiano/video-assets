"""Footage pass: after h1/build.py has written the timelines, cut one clip per zvid element to exactly the time it is on screen.   python h1/clips.py [--nocut]
Reads rm/src/rs_p*.json, sources in <SRC>/<v>.mp4 (default ../src beside the project, or $RB_SRC), writes rm/public/a/vid/<clip>.mp4 (30 fps constant, yuv420p, keyframe every 15 frames, no sound),
fills clip, len, vw, vh into each element, and writes h1/clips.json (every clip: where it plays, its source, URL and licence) and prints footage per chapter."""
import json, os, sys, subprocess, glob, math, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('RB_SRC') or f'{ROOT}/src'; VID = f'{ROOT}/rm/public/a/vid'; os.makedirs(VID, exist_ok=True)
SRCS = json.load(open(f'{ROOT}/h1/sources.json'))
def A(c, v, d=0.):
    if v is None: return d
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, list): return c.get(v[0], 0) + v[1]
    return c.get(v, 0)
def probe(f): return [int(x) for x in subprocess.check_output(['ffprobe', '-v', '0', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f]).decode().strip().split(',')[:2]]
out = []; T0 = 0.; jobs = []; CH = ['Cold open', 'The Physics Lab', 'Five Players', 'The Handover', 'Getting Paid', 'Lockdown', 'The Listing', 'Oof', 'The Report', 'Bigger Than Itself']
for n in range(1, 10):
    p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); ch = 0 if n == 1 else n
    for sc in d['scenes']:
        if n == 1 and sc['name'] == 'part1': ch = 1
        for i, e in enumerate(sc['props'].get('els', [])):
            if e.get('k') != 'zvid': continue
            c = sc['cues']; at = max(0., A(c, e.get('at'))); end = min(sc['dur'], A(c, e['out']) + .38) if e.get('out') is not None else sc['dur']; need = end - at
            ln = math.ceil((need + .14) * 30) / 30; name = f"p{n}_{sc['name']}_{i}"; key = hashlib.md5(json.dumps([e['v'], e['frm'], ln, e.get('crop'), e.get('rate')]).encode()).hexdigest()[:8]; f = f'{VID}/{name}.mp4'
            base = e['v'].split('_')[0] if e['v'] not in SRCS else e['v']; base = base if base in SRCS else next(k for k in SRCS if e['v'].startswith(k))
            e.update(clip=name, len=round(ln, 3)); jobs.append((f, key, e, ln))
            out.append(dict(clip=name, chapter=CH[ch], film_at=round(T0 + sc['start'] + at, 2), seconds=round(need, 2), source=e['v'], source_in=e['frm'], framed=e.get('frame') or 'full', **SRCS[base]))
    d['_'] = None; d.pop('_'); T0 += round(d['total'] * 30) / 30
    globals().setdefault('TLS', {})[p] = d
KEYS = json.load(open(f'{VID}/keys.json')) if os.path.exists(f'{VID}/keys.json') else {}
def cut(f, key, e, ln):
    s = f'{SRC}/{e["v"]}.mp4'
    if not os.path.exists(s): print('MISSING SOURCE', s); e.pop('clip', None); return
    vf = ['setpts=PTS-STARTPTS'] + ([f'setpts={e["rate"]}*PTS'] if e.get('rate') else []) + ([f'crop={e["crop"]}'] if e.get('crop') else []) + ['fps=30', "scale='if(gt(ih,1080),-2,iw)':'if(gt(ih,1080),1080,ih)'", 'scale=trunc(iw/2)*2:trunc(ih/2)*2', 'setsar=1']
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(e['frm']), '-i', s, '-t', str(ln + .2), '-an', '-vf', ','.join(vf), '-frames:v', str(round(ln * 30) + 2), '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-movflags', '+faststart', f + '.tmp.mp4'], check=True)
    os.replace(f + '.tmp.mp4', f)
if '--nocut' not in sys.argv:
    from concurrent.futures import ThreadPoolExecutor
    todo = [j for j in jobs if KEYS.get(os.path.basename(j[0])) != j[1] or not os.path.exists(j[0])]
    with ThreadPoolExecutor(12) as ex: list(ex.map(lambda j: cut(*j), todo))
    for f, key, e, ln in jobs:
        if not os.path.exists(f): continue
        KEYS[os.path.basename(f)] = key; nf = int(subprocess.check_output(['ffprobe', '-v', '0', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f]).decode().strip().strip(','))
        assert nf >= round(ln * 30), (f, nf, ln)
    json.dump(KEYS, open(f'{VID}/keys.json', 'w')); print('cut', len(todo), 'of', len(jobs))
    for f in glob.glob(f'{VID}/p*.mp4'):
        if os.path.basename(f) not in KEYS or not any(j[0] == f for j in jobs): os.remove(f)
for f, key, e, ln in jobs:
    if os.path.exists(f): e['vw'], e['vh'] = probe(f)
for p, d in TLS.items(): json.dump(d, open(p, 'w'), indent=1)
json.dump(out, open(f'{ROOT}/h1/clips.json', 'w'), indent=1, ensure_ascii=False)
tot = 0
for ch in CH:
    x = [o for o in out if o['chapter'] == ch]; s = sum(o['seconds'] for o in x); tot += s; print(f'{ch:20s} {len(x):3d} clips {s:6.1f} s')
print(f'{"TOTAL":20s} {len(out):3d} clips {tot:6.1f} s = {tot / 60:.2f} min'); bad = [(o['clip'], o['seconds']) for o in out if o['seconds'] < 2.9 or o['seconds'] > 10.6]; print('outside 3 to 10 s:', bad)
