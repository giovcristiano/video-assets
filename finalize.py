"""Stitch the approved eating endings into the real videos (Gio, 2 Dec 2026: "stitch them in the real video without making any changes").
Only the new stretch is re-encoded; everything else is stream-copied from the current master, cut on its keyframes (every 20 s).
  hour videos (eatframes): the video is cut at the last keyframe before the end, the ending with the eating is rendered from there,
      and the sound is the same music rebuilt to the new length (the video gains ~9 s).
  long videos + dinner (eatbreak): in every break after a "done" line the eating plays, holds 3 s, and crossfades back to the scene;
      the length and the sound do not change.
  python3 finalize.py <key|dinner>  -> out_full/<new name> (old version number + 1)"""
import sys, os, re, subprocess, json
import numpy as np
from PIL import Image
from simple import W, H, NEAR
import eatframes as EF, eatbreak as EB

HOLD_AFTER = 3.0
SRC = json.load(open('/home/claude/earn/eat_sources.json'))   # the current masters (upload kit), never a newer stitched file


def keyframes(src):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-skip_frame', 'nokey', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', src],
                         capture_output=True, text=True).stdout.split()
    return np.array(sorted(float(x.strip(',')) for x in out if x.strip(',')))


def bump(name):
    m = re.search(r'-v(\d+)\.mp4$', name)
    return re.sub(r'-v\d+\.mp4$', f'-v{int(m.group(1)) + 1}.mp4', name) if m else name.replace('.mp4', '-v2.mp4')


def cut(src, a, b, dst):
    # +10 ms on the seek: a keyframe at 6664.1333 written as 6664.133 would seek to the one 20 s before
    cmd = ['ffmpeg', '-y', '-loglevel', 'error'] + (['-ss', f'{a + .01:.3f}'] if a > 0 else []) + ['-i', src] + (['-frames:v', str(int(round((b - a) * 30)))] if b else []) + \
          ['-map', '0:v', '-c', 'copy', '-bsf:v', 'h264_mp4toannexb', '-f', 'mpegts', dst]
    subprocess.run(cmd, check=True)


def concat(parts, out_v):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'concat:' + '|'.join(parts), '-c', 'copy', '-f', 'mpegts', out_v], check=True)


def hour(key):
    import hourly as Hh
    h = Hh.Hour(key); L3, t3, tin, tout = h.dlg[-1]
    e = EF.EatFrames(key, 'A', tout + .6 + EF.XF)
    src = SRC[key]
    old_dur = h.DUR; h.DUR = e.t0 + e.ends[-1]; h.FO = h.DUR - EF.FADE
    base = h.frame

    def frame(t):
        if t < e.t0 - EF.XF: return base(t)
        fr = e.native(t).resize((W, H), NEAR).convert('RGB')
        if t < e.t0: fr = Image.blend(base(t).convert('RGB'), fr, (t - (e.t0 - EF.XF)) / EF.XF)
        if t > h.FO: fr = Image.blend(fr, Image.new('RGB', (W, H), (0, 0, 0)), min(1, (t - h.FO) / EF.FADE))
        return fr
    h.frame = frame
    kf = keyframes(src); k = float(kf[kf <= h.TE - 6][-1])
    wav = f'work/{key}_eat_{round(h.DUR, 2)}.wav'
    if not os.path.exists(wav): h.audio(); os.replace(f'work/{key}.wav', wav)
    cut(src, 0, k, f'work/{key}_fin_head.ts'); h.render_py('fin_tail', k, h.DUR)
    concat([f'work/{key}_fin_head.ts', h.seg_path('fin_tail')], f'work/{key}_fin_v.ts')
    out = 'out_full/' + bump(os.path.basename(src))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'work/{key}_fin_v.ts', '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
    os.remove(wav); os.remove(f'work/{key}_fin_v.ts')
    return out, src


def breaks(key):
    if key == 'dinner':
        import courses3h as D; o = D.Dinner(); src = 'out_full/earnd-three-course-dinner-v4.mp4'
        done = [d for d in o.dlg if any(w in d[0][0] for w in ("Starter's up", "Main's up", "Time's up"))]
        events = [(c, d) for c, d in zip(['c1', 'c2', 'c3'], done)]; seg = lambda nm: f'work/d_{nm}.ts'
    else:
        import session as SS; o = SS.Session(key)
        src = SRC[key]
        done, last = [], -1e9
        for d in o.dlg:
            if any(w in d[0][0] for w in ('down', "Time's up")) and d[2] - last > 1200: done.append(d); last = d[2]
        events = [(key, d) for d in done]; seg = o.seg
    eats = []
    for img, (lines, times, tin, tout) in events:
        e = EB.Eat(img, tout + .6 + EF.XF); e.back = e.t0 + e.ends[-1] + HOLD_AFTER; eats.append(e)
    base = o.frame

    def frame(t):
        for e in eats:
            if e.t0 - EF.XF <= t < e.back + EF.XF:
                fr = e.native(min(t, e.back)).resize((W, H), NEAR).convert('RGB')
                if t < e.t0: fr = Image.blend(base(t).convert('RGB'), fr, (t - (e.t0 - EF.XF)) / EF.XF)
                if t > e.back: fr = Image.blend(fr, base(t).convert('RGB'), (t - e.back) / EF.XF)
                return fr
        return base(t)
    o.frame = frame
    kf = keyframes(src); nm = 'dinner' if key == 'dinner' else key
    parts, prev = [], 0.0
    for i, e in enumerate(eats):
        ka = float(kf[kf <= e.t0 - EF.XF - .5][-1]); kb = float(kf[kf >= e.back + EF.XF + .5][0])
        p = f'work/{nm}_fin_c{i}.ts'; cut(src, prev, ka, p); parts.append(p)
        o.render_py(f'fin{i}', ka, kb); parts.append(seg(f'fin{i}')); prev = kb
    p = f'work/{nm}_fin_end.ts'; cut(src, prev, None, p); parts.append(p)
    concat(parts, f'work/{nm}_fin_v.ts')
    out = 'out_full/' + bump(os.path.basename(src))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'work/{nm}_fin_v.ts', '-i', src, '-map', '0:v', '-map', '1:a', '-c', 'copy',
                    '-shortest', '-movflags', '+faststart', out], check=True)
    print('eating at', [round(e.t0) for e in eats])
    return out, src


if __name__ == '__main__':
    key = sys.argv[1]
    out, src = (breaks if key in ('dinner', 'train', 'campfire', 'library', 'rooftop', 'pancakes', 'teahouse') else hour)(key)
    d = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
    print(out, 'from', src, round(d(src), 1), '->', round(d(out), 1))
    for f in os.listdir('work'):
        if '_fin' in f and f.endswith('.ts'): os.remove('work/' + f)
