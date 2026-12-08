"""Chosen moments from any parts on one sheet:  python3 h1/zpick.py <out.jpg> <part>:<scene>:<fraction of the scene> ...   (four across)
env: COLS=3 TILE=960 (tile width in pixels) LABEL=0 (no yellow scene label), for a sheet that goes to Gio"""
import sys, os, json, subprocess, collections
TW = int(os.environ.get('TILE', 640)); TH = TW * 9 // 16; LAB = os.environ.get('LABEL', '1') != '0'
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); R = H + '/../rm'; out = sys.argv[1]; by = collections.OrderedDict(); order = []
for a in sys.argv[2:]:
    n, name, f = a.split(':'); d = json.load(open(f'{R}/src/sx_p{n}.json')); s = [x for x in d['scenes'] if x['name'] == name][0]
    t = str(round(s['start'] + s['dur'] * float(f), 2)); by.setdefault(n, []).append(t); order.append((n, t, f'{n}:{name} {int(float(f) * 100)}%'))
ims = {}
for n, ts in by.items():
    for t in ts:
        f = f'{R}/out/st_{t}.jpeg'
        if os.path.exists(f): os.remove(f)
    r = subprocess.run(['node', 'stills.mjs', f'SXP{n}'] + ts, cwd=R, env=dict(os.environ, SCALE='0.5'), capture_output=True, text=True, timeout=900)
    for t in ts:
        f = f'{R}/out/st_{t}.jpeg'
        if os.path.exists(f): ims[(n, t)] = Image.open(f).convert('RGB').resize((TW, TH)); os.remove(f)
        else: print('MISSING', n, t, r.stderr[-300:])
C = int(os.environ.get('COLS', 4)); rows = (len(order) + C - 1) // C; sh = Image.new('RGB', (TW * C, TH * rows), 'black')
for i, (n, t, lab) in enumerate(order):
    im = ims.get((n, t))
    if im is None: continue
    if LAB: ImageDraw.Draw(im).text((8, 6), lab, fill=(255, 255, 0))
    sh.paste(im, ((i % C) * TW, (i // C) * TH))
sh.save(out, quality=86); print('sheet', out, len(order))
