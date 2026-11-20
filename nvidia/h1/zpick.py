"""Chosen moments from any parts on one sheet:  python3 h1/zpick.py <out.jpg> <part>:<scene>:<fraction of the scene> ...   (four across)"""
import sys, os, json, subprocess, collections
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); R = H + '/../rm'; out = sys.argv[1]; by = collections.OrderedDict(); order = []
for a in sys.argv[2:]:
    n, name, f = a.split(':'); d = json.load(open(f'{R}/src/nv_p{n}.json')); s = [x for x in d['scenes'] if x['name'] == name][0]
    t = str(round(s['start'] + s['dur'] * float(f), 2)); by.setdefault(n, []).append(t); order.append((n, t, f'{n}:{name} {int(float(f) * 100)}%'))
ims = {}
for n, ts in by.items():
    for t in ts:
        f = f'{R}/out/st_{t}.jpeg'
        if os.path.exists(f): os.remove(f)
    r = subprocess.run(['node', 'stills.mjs', f'NVP{n}'] + ts, cwd=R, env=dict(os.environ, SCALE='0.5'), capture_output=True, text=True, timeout=900)
    for t in ts:
        f = f'{R}/out/st_{t}.jpeg'
        if os.path.exists(f): ims[(n, t)] = Image.open(f).convert('RGB').resize((640, 360)); os.remove(f)
        else: print('MISSING', n, t, r.stderr[-300:])
C = 4; rows = (len(order) + C - 1) // C; sh = Image.new('RGB', (640 * C, 360 * rows), 'black')
for i, (n, t, lab) in enumerate(order):
    im = ims.get((n, t))
    if im is None: continue
    ImageDraw.Draw(im).text((8, 6), lab, fill=(255, 255, 0)); sh.paste(im, ((i % C) * 640, (i // C) * 360))
sh.save(out, quality=86); print('sheet', out, len(order))
