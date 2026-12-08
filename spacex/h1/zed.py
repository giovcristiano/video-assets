"""Two stills of every scene of a part (at 45% and 93% of its length), six across:  python3 h1/zed.py <part> <out.jpg> [first scene] [last scene]"""
import sys, os, json, subprocess
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); R = H + '/../rm'; n, out = sys.argv[1], sys.argv[2]; d = json.load(open(f'{R}/src/sx_p{n}.json')); sc = d['scenes']
names = [s['name'] for s in sc]; a = names.index(sys.argv[3]) if len(sys.argv) > 3 else 0; b = names.index(sys.argv[4]) if len(sys.argv) > 4 else len(sc) - 1
ts = []; lab = []
for s in sc[a:b + 1]:
    if s['dur'] < 1.2: continue
    for f in (.45, .93): ts.append(str(round(s['start'] + s['dur'] * f, 2))); lab.append(f"{s['name']} {int(f * 100)}%")
for t in ts:
    f = f'{R}/out/st_{t}.jpeg'
    if os.path.exists(f): os.remove(f)
for i in range(0, len(ts), 24):
    r = subprocess.run(['node', 'stills.mjs', f'SXP{n}'] + ts[i:i + 24], cwd=R, env=dict(os.environ, SCALE='0.5'), capture_output=True, text=True, timeout=900)
W, Hh, C = 426, 240, 6; rows = (len(ts) + C - 1) // C; sh = Image.new('RGB', (W * C, Hh * rows), 'black')
for i, t in enumerate(ts):
    f = f'{R}/out/st_{t}.jpeg'
    if not os.path.exists(f): print('MISSING', t, r.stderr[-400:]); continue
    im = Image.open(f).resize((W, Hh)); ImageDraw.Draw(im).text((6, 4), lab[i], fill=(255, 255, 0)); sh.paste(im, ((i % C) * W, (i // C) * Hh)); os.remove(f)
sh.save(out, quality=84); print('sheet', out, len(ts))
