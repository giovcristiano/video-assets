"""Eating samples for the long videos (session.py) and the three dinner courses (courses3h.py).
The eating plays in the break right after the chef's "hour done" line, so the video's length does not change:
real frames (with the break timer drawn by the video's own ffmpeg timer) until the chef's box is gone, a 0.8 s
crossfade into the eating frames, the 8 frames like the hour videos, then the last frame is held through the break
and crossfades back to the scene before the next work block (or the end).
  python3 eatbreak.py <key|c1|c2|c3> [which dlg, default: last done line]  -> samples/eat2/<key>-A.mp4"""
import sys, os, subprocess, numpy as np
from PIL import Image
from simple import W, H, NEAR
import eatframes as EF

DONE = ('down', "Time's up", "up. ", "Starter's up", "Main's up")


def builder(key):
    if key in ('c1', 'c2', 'c3'):
        import courses3h as D; o = D.Dinner(); k = int(key[1]) - 1
        done = [d for d in o.dlg if any(w in d[0][0] for w in ("Starter's up", "Main's up", "Time's up"))]
        return o, done[k], f'out_full/earnd-three-course-dinner-v4.mp4'
    import session as SS; o = SS.Session(key)
    done = [d for d in o.dlg if any(w in d[0][0] for w in ('down', "Time's up"))]
    src = [f for f in os.listdir('out_full') if o.name in f][0]
    return o, done[-1], f'out_full/{src}'


class Eat(EF.EatFrames):
    def __init__(s, key, t0):
        img = key; s.t0 = t0
        s.frames = [Image.open(f'ai/eat/{key}_A{i}.jpg').convert('RGB').resize((640, 360), Image.BOX).convert('RGBA') for i in range(1, 9)]
        s.ends = np.cumsum(EF.HOLDS); s.dur = EF.XF + s.ends[-1]
        try:
            import simple as S; s.fx = [f for f in S.SCENES[key]['fx']() if type(f).__name__ == 'Rain']
        except KeyError: s.fx = []
        s.masks = []
        for f in s.frames:
            a = np.array(f).astype(int); m = (a[..., 2] > a[..., 0] + 12) & (a[..., 2] > 40); m[:, 320:] = False; m[270:] = False
            s.masks.append(Image.fromarray((m * 255).astype(np.uint8)))


if __name__ == '__main__':
    key = sys.argv[1]; o, d, src = builder(key); lines, times, tin, tout = d
    e = Eat(key, tout + .6 + EF.XF); a = tin - 4.0; b = e.t0 + e.ends[-1] + 3.0
    base = o.frame

    def frame(t):
        if t < e.t0 - EF.XF: return base(t)
        fr = e.native(t).resize((W, H), NEAR).convert('RGB')
        if t < e.t0: fr = Image.blend(base(t).convert('RGB'), fr, (t - (e.t0 - EF.XF)) / EF.XF)
        return fr
    o.frame = frame; os.makedirs('samples/eat2', exist_ok=True)
    o.render_py('eatsample', a, b); seg = o.seg('eatsample') if hasattr(o, 'seg') else 'work/d_eatsample.ts'
    out = f'samples/eat2/{key}-A.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', seg, '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', src, '-map', '0:v', '-map', '1:a',
                    '-c:v', 'copy', '-af', f'afade=t=out:st={b - a - 1.5:.2f}:d=1.5', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], check=True)
    print(out, 'eating from', round(e.t0 - EF.XF - a, 1), 's')
