"""Stills of one part at every full-frame picture (1.2 s after it appears), as one contact sheet.   python h1/picsheet.py <part>  ->  $CR_TMP/pics_p<part>.jpg"""
import json, os, sys, subprocess
from PIL import Image, ImageDraw
TMP = os.environ.get('CR_TMP', '/dev/shm/tg/royale'); ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; d = json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))
def A(c, v): return 0. if v is None else float(v) if isinstance(v, (int, float)) else c.get(v[0], 0) + v[1] if isinstance(v, list) else c.get(v, 0)
ts = []
for s in d['scenes']:
    for e in s['props'].get('els', []):
        if e.get('k') == 'zphoto': t = round(min(s['start'] + s['dur'] - .2, s['start'] + max(0, A(s['cues'], e.get('at'))) + 1.2), 2); ts.append((t, f"{s['name']}:{e['src']}"))
env = dict(os.environ, RB_STILLS=f'{TMP}/bundle-stills-{n}', SCALE='0.34', ST_PREFIX=f'q{n}_')
r = subprocess.run(['node', 'stills.mjs', f'RSP{n}'] + [str(t) for t, _ in ts], cwd=f'{ROOT}/rm', env=env, capture_output=True, text=True)
err = [l for l in (r.stdout + r.stderr).split('\n') if l.strip() and not l.startswith('still')]
if err: print('\n'.join(err[:6])[:900])
cols = 6; ims = []
for t, lab in ts:
    f = f'{ROOT}/rm/out/st_q{n}_{t}.jpeg'
    if os.path.exists(f): im = Image.open(f).convert('RGB'); im.thumbnail((426, 240)); ImageDraw.Draw(im).rectangle((0, 0, 8 * len(lab) + 8, 13), fill=(0, 0, 0)); ImageDraw.Draw(im).text((3, 1), lab, fill=(255, 255, 0)); ims.append(im); os.remove(f)
S = Image.new('RGB', (cols * 426, max(1, (len(ims) + cols - 1) // cols) * 240))
for k, im in enumerate(ims): S.paste(im, ((k % cols) * 426, (k // cols) * 240))
S.save(f'{TMP}/pics_p{n}.jpg', quality=80); print('pics', n, len(ims), 'of', len(ts))
