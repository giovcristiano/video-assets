"""a contact sheet of every scene of a part (one frame at 85% of each scene), 6 across:  python3 h1/zall.py <part> <out.jpg>"""
import sys, os, json, subprocess
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.abspath(__file__)) + '/../rm'; n, out = sys.argv[1], sys.argv[2]
d = json.load(open(f'{R}/src/sx_p{n}.json')); sc = [s for s in d['scenes'] if s.get('comp') not in ('sx_black', 'black')]
ts = [str(round(s['start'] + s['dur'] * .85, 2)) for s in sc]
for t in ts:
    f = f'{R}/out/st_{t}.jpeg'
    if os.path.exists(f): os.remove(f)
r = subprocess.run(['node', 'stills.mjs', f'SXP{n}'] + ts, cwd=R, env=dict(os.environ, SCALE='0.25'), capture_output=True, text=True, timeout=1500)
rows = (len(ts) + 5) // 6; sh = Image.new('RGB', (1920, 180 * rows), 'black')
for i, (t, s) in enumerate(zip(ts, sc)):
    f = f'{R}/out/st_{t}.jpeg'
    if not os.path.exists(f): print('MISSING', s['name'], r.stderr[-400:]); continue
    im = Image.open(f).resize((320, 180)); ImageDraw.Draw(im).text((5, 3), s['name'], fill=(255, 255, 0)); sh.paste(im, ((i % 6) * 320, (i // 6) * 180)); os.remove(f)
sh.save(out, quality=84); print('sheet', n, len(ts))
