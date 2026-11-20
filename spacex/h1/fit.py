"""Fit every kit-built scene to the frame (fourth pass: the scenes sat small in a black frame).
  H1_VOICE=vincent python3 h1/fit.py            -> h1/fit.json = {"part:scene": [scale, dx, dy, origin x, origin y]}
How: build the timelines with H1_MEASURE=1 (no backdrops, no foot notes, no fit), draw three quarter-size stills of each scene, take the box
around everything brighter than the stage, and work out the scale and shift that centres that box in the free part of the frame (the part a
backdrop photograph does not occupy). Scenes laid out against the whole frame are left alone: maps, the webcast telemetry, the one-off `z` scenes."""
import sys, os, json, subprocess
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = f'{ROOT}/rm'; ENV = dict(os.environ, H1_VOICE='vincent')
SKIPK = {'webcast', 'title'}; MAXS = 1.5
def eligible(sc):
    p = sc.get('props') or {}; els = p.get('els') or []
    return sc.get('comp') == 't' and els and not p.get('map') and not p.get('limb') and sc['name'] not in ('title', 'outro') and not any(e['k'][0] == 'z' or e['k'] in SKIPK for e in els)
def region(p):
    X0, Y0, X1, Y1 = 70., 56., 1850., 1000.
    bg = p.get('_bg'); bgs = bg if isinstance(bg, list) else [bg] if bg else []
    if p.get('_src') or any(g.get('cap') for g in bgs): Y1 = 986.
    for g in bgs:
        if g.get('over') or not g.get('rect'): continue
        x, y, w, h = g['rect']; mk = g.get('mask')
        if mk == 'l': X1 = min(X1, x + .30 * w)
        elif mk == 'r': X0 = max(X0, x + .70 * w)
        elif mk == 't': Y1 = min(Y1, y + .50 * h)
        elif mk == 'b': Y0 = max(Y0, y + .50 * h)
    return X0, Y0, X1, Y1
def main(parts):
    subprocess.run(['python3', f'{ROOT}/h1/build.py'] + [str(n) for n in range(1, 12)], env=dict(ENV, H1_MEASURE='1', SXQ='-q'), check=True, capture_output=True)
    FIT = json.load(open(f'{ROOT}/h1/fit.json')) if os.path.exists(f'{ROOT}/h1/fit.json') else {}
    try:
        for n in parts:
            d = json.load(open(f'{R}/src/sx_p{n}.json')); want = [s for s in d['scenes'] if eligible(s)]; ts = {}
            for s in want: ts[s['name']] = [str(round(s['start'] + min(s['dur'] - .08, s['dur'] * f), 2)) for f in (.5, .8, .97)]
            allt = [t for v in ts.values() for t in v]
            for t in allt:
                f = f'{R}/out/st_{t}.jpeg'
                if os.path.exists(f): os.remove(f)
            for i in range(0, len(allt), 60): subprocess.run(['node', 'stills.mjs', f'SXP{n}'] + allt[i:i + 60], cwd=R, env=dict(os.environ, SCALE='0.25'), capture_output=True, text=True, timeout=1500)
            for s in want:
                box = None
                for t in ts[s['name']]:
                    f = f'{R}/out/st_{t}.jpeg'
                    if not os.path.exists(f): continue
                    a = np.array(Image.open(f).convert('L')); os.remove(f); k = 1920 / a.shape[1]; ys, xs = np.where(a > 42)
                    if len(xs) < 12: continue
                    b = (xs.min() * k, ys.min() * k, (xs.max() + 1) * k, (ys.max() + 1) * k); box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
                key = f"{n}:{s['name']}"; FIT.pop(key, None)
                if box is None: print(f'{key:16s} nothing measured'); continue
                bx0, by0, bx1, by1 = box[0] - 16, box[1] - 16, box[2] + 16, box[3] + 16; X0, Y0, X1, Y1 = region(s['props'])
                X0, Y0, X1, Y1 = min(X0, max(40, bx0)), min(Y0, max(40, by0)), max(X1, min(1880, bx1)), max(Y1, min(1030, by1))   # a scene designed to run under a photograph keeps that
                bw, bh = bx1 - bx0, by1 - by0; sc = min((X1 - X0) / bw, (Y1 - Y0) / bh, MAXS); cx, cy = (bx0 + bx1) / 2, (by0 + by1) / 2
                if sc < 1.06: sc = 1.0
                dx, dy = (X0 + X1) / 2 - cx, (Y0 + Y1) / 2 - cy
                if sc == 1.0 and abs(dx) < 40 and abs(dy) < 40: print(f'{key:16s} fills the frame already ({bw:.0f} x {bh:.0f})'); continue
                FIT[key] = [round(sc, 3), round(dx, 1), round(dy, 1), round(cx, 1), round(cy, 1)]; print(f'{key:16s} box {bx0:5.0f},{by0:5.0f} {bw:5.0f}x{bh:4.0f}  ->  x{sc:.2f}  move {dx:+5.0f},{dy:+5.0f}')
            json.dump(FIT, open(f'{ROOT}/h1/fit.json', 'w'), indent=0)
    finally:
        subprocess.run(['python3', f'{ROOT}/h1/build.py'] + [str(n) for n in range(1, 12)], env=dict(ENV, SXQ='-q'), check=True, capture_output=True)
if __name__ == '__main__': main([int(a) for a in sys.argv[1:]] or list(range(1, 12)))
