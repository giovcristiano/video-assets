"""Install the pictures the film uses:  python h1/pick.py
Official Minecraft pictures (minecraft.net / news.xbox.com, fetched on the Mac: index.tsv = key, group, url, what) -> g_<key>
Free-licence Commons photos (h1/cget.py -> h1/commons_credits.json) -> their own key (p_ people, c_ places and things)
-> rm/public/a/photos/<key>.jpg (never enlarged; wider than 1920 is reduced), h1/photos.json (credits), h1/pools.json (keys by group)."""
import os, json, glob, csv
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OFF = os.environ.get('MC_IMG', '/home/user/work/mc_img'); DL = os.environ.get('DL', '/home/user/work/dl_photos')
OUT = f'{ROOT}/rm/public/a/photos'; os.makedirs(OUT, exist_ok=True)
P = {}; POOLS = {}
PH = '/dev/shm/tg/minecraft/placeholders.txt'   # grey stand-ins used only for device test stills: never installed for real
if os.path.exists(PH):
    for k in open(PH).read().split():
        if os.path.exists(f'{OUT}/{k}.jpg'): os.remove(f'{OUT}/{k}.jpg')
    os.remove(PH)
def th(f): return np.asarray(Image.open(f).convert('L').resize((64, 36)), dtype=float)
def put(key, f, group, credit, what, src, minw=1400):
    try: im = Image.open(f)
    except Exception: return False
    if im.width < minw: return False
    out = f'{OUT}/{key}.jpg'
    if not os.path.exists(out):
        im = im.convert('RGB')
        if im.width > 1920: im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
        im.save(out, quality=93)
    w, h = Image.open(out).size; t = th(out)
    P[key] = dict(credit=credit, what=what, src=src, w=w, h=h, group=group, lum=round(float(t.mean())), dark=round(float((t < 40).mean()), 2)); POOLS.setdefault(group, []).append(key); return True
KEYART = {'d25_03', 'legends_01'}   # key art with the logo on it: only where the scene names that update
SKIP = {'d26_02', 'd26_04'}   # promo cards made of text, not the game
idx = f'{OFF}/index.tsv'
if os.path.exists(idx):
    for r in csv.DictReader(open(idx), delimiter='\t'):
        f = f"{OFF}/{r['file']}"
        if r['file'].rsplit('.', 1)[0] in SKIP: continue
        if os.path.exists(f) and int(r['height']) >= 780: put('g_' + r['file'].rsplit('.', 1)[0], f, 'keyart' if r['file'].rsplit('.', 1)[0] in KEYART else r['prefix'], 'Mojang Studios', f"Minecraft: {r['article_title']}", r['page_url'])
CC = json.load(open(f'{ROOT}/h1/commons_credits.json')) if os.path.exists(f'{ROOT}/h1/commons_credits.json') else {}
for key, c in CC.items():
    f = f'{DL}/{key}.jpg'
    if os.path.exists(f) and put(key, f, 'people' if key.startswith('p_') else 'places', f"{c['artist']}, {c['license']}, via Wikimedia Commons", c.get('what', ''), c['page'], minw=500):
        P[key].update(title=c['title'], licence=c['license'], artist=c['artist'])
json.dump(P, open(f'{ROOT}/h1/photos.json', 'w'), indent=1); json.dump(POOLS, open(f'{ROOT}/h1/pools.json', 'w'), indent=1)
print({g: len(v) for g, v in POOLS.items()}, 'total', len(P))
print('under 1400 wide (cards or portraits only):', [k for k, v in P.items() if v['w'] < 1400])
