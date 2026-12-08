"""Stills of one part, one per scene (or every N seconds), as one contact sheet.   python h1/sheet.py <part> [every_seconds]  ->  /dev/shm/tg/royale/sheet_p<part>.jpg"""
import json, os, sys, subprocess
from PIL import Image, ImageDraw
TMP = os.environ.get('CR_TMP', '/dev/shm/tg/royale'); ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; d = json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))
if len(sys.argv) > 2: ev = float(sys.argv[2]); ts = [round(ev / 2 + i * ev, 2) for i in range(int(d['total'] / ev))]
else: ts = [round(s['start'] + (s['dur'] - .5) * (.8 if s['comp'] != 'cr_chapter' else .6), 2) for s in d['scenes']]
env = dict(os.environ, RB_STILLS=f'{TMP}/bundle-stills-{n}', SCALE='0.5', ST_PREFIX=f'p{n}_')
r = subprocess.run(['node', 'stills.mjs', f'RSP{n}'] + [str(t) for t in ts], cwd=f'{ROOT}/rm', env=env, capture_output=True, text=True)
err = [l for l in (r.stdout + r.stderr).split('\n') if l.strip() and not l.startswith('still')]
if err: print('\n'.join(err[:6])[:900])
ims = []
for t in ts:
    f = f'{ROOT}/rm/out/st_p{n}_{t}.jpeg'
    if os.path.exists(f):
        im = Image.open(f).convert('RGB'); im.thumbnail((640, 360)); sc = next((s['name'] for s in d['scenes'] if s['start'] <= t < s['start'] + s['dur']), ''); ImageDraw.Draw(im).text((6, 4), f'p{n} {sc} @{t}', fill=(255, 255, 0)); ims.append(im); os.remove(f)
cols = 4; rows = (len(ims) + cols - 1) // cols; S = Image.new('RGB', (cols * 640, max(1, rows) * 360))
for k, im in enumerate(ims): S.paste(im, ((k % cols) * 640, (k // cols) * 360))
S.save(f'{TMP}/sheet_p{n}.jpg', quality=80); print('sheet', n, len(ims), 'of', len(ts))
