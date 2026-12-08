"""stills of a part at given seconds, tiled 3 across:  python3 h1/zsheet.py <part> <out.jpg> <t> [t...]"""
import sys, os, subprocess
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.abspath(__file__)) + '/../rm'; n, out, ts = sys.argv[1], sys.argv[2], sys.argv[3:]
for t in ts:
    f = f'{R}/out/st_{t}.jpeg'
    if os.path.exists(f): os.remove(f)
r = subprocess.run(['node', 'stills.mjs', f'SXP{n}'] + ts, cwd=R, env=dict(os.environ, SCALE='0.5'), capture_output=True, text=True, timeout=600)
ims = []
for t in ts:
    f = f'{R}/out/st_{t}.jpeg'
    if not os.path.exists(f): print('MISSING', t, r.stdout[-600:], r.stderr[-900:]); sys.exit(1)
    im = Image.open(f).resize((640, 360)); ImageDraw.Draw(im).text((8, 6), f'{n}@{t}', fill=(255, 255, 0)); ims.append(im)
rows = (len(ims) + 2) // 3; sh = Image.new('RGB', (1920, 360 * rows), 'black')
for i, im in enumerate(ims): sh.paste(im, ((i % 3) * 640, (i // 3) * 360))
sh.save(out, quality=86); print('sheet', out, len(ims))
