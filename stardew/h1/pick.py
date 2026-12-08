"""Choose the pictures the film uses and install them:  python h1/pick.py     (on the render box, after h1/fetch_official.py, the trailer frames and h1/fp.py)
-> rm/public/a/photos/<key>.jpg (never enlarged; wider than 1920 is reduced), h1/photos.json (credits), h1/pools.json (keys by group, for h1/build.py).
Official frames are filtered automatically (no black or white slates, no near-duplicates in a row); the anniversary video is picked by hand per era."""
import os, json, glob, re
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = '/dev/shm/tg/stardew/dl'; OUT = f'{ROOT}/rm/public/a/photos'; os.makedirs(OUT, exist_ok=True)
P = {}; POOLS = {}
def th(f):
    im = Image.open(f).convert('L').resize((64, 36)); return np.asarray(im, dtype=float)
def put(key, f, group, credit, what, src, minw=1400):
    im = Image.open(f)
    if im.width < minw: return False
    out = f'{OUT}/{key}.jpg'
    if not os.path.exists(out):
        im = im.convert('RGB')
        if im.width > 1920: im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
        im.save(out, quality=93)
    w, h = Image.open(out).size; P[key] = dict(credit=credit, what=what, src=src, w=w, h=h, group=group, lum=round(float(th(out).mean())), dark=round(float((th(out) < 40).mean()), 2)); POOLS.setdefault(group, []).append(key); return True
def frames(pat, group, credit, what, src, lo=58, hi=232, sd=26, gap=11):
    last = None
    for f in sorted(glob.glob(pat)):
        t = th(f)
        if not (lo < t.mean() < hi) or t.std() < sd or (t < 16).mean() > .45: continue
        if last is not None and np.abs(t - last).mean() < gap: continue
        last = t; put(os.path.basename(f)[:-4], f, group, credit, what, src)
CA = 'ConcernedApe'
for f in sorted(glob.glob(f'{DL}/steam/ss_*.jpg')): put(os.path.basename(f)[:-4], f, 'ss', CA, 'Stardew Valley', 'Steam store page')
for f in sorted(glob.glob(f'{DL}/press/images/*.png')):
    n = os.path.basename(f)[:-4]
    if 'iPhone' in n or 'iPad' in n: put('pk_' + n.lower(), f, 'mobile', CA, 'Stardew Valley on iOS', 'stardewvalley.net press kit')
    else: put('pk_' + n.lower().replace('_1920x1080', ''), f, 'pk', CA, 'Stardew Valley', 'stardewvalley.net press kit')
frames(f'{DL}/trailer/tr0_*.jpg', 'tr', CA, 'Stardew Valley launch trailer, 2016', 'Steam store trailer')
for g, what in (('y11', 'Stardew Valley 1.1 trailer, 2016'), ('ymp', 'Stardew Valley multiplayer trailer, 2018'), ('ycon', 'Stardew Valley console trailer, 2016'), ('yhc', 'Haunted Chocolatier early gameplay, 2021'), ('ybg', 'Stardew Valley: The Board Game trailer, 2021'), ('y14', 'Stardew Valley gameplay footage, fall 2014')):
    frames(f'{DL}/yt/f/{g}_*.jpg', g, CA, what, "ConcernedApe's YouTube channel")
YAN = {'e2012': [9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 25, 29, 32, 33, 36, 39], 'e2013': [50, 51, 52, 54, 56, 57, 58, 63, 64, 65, 66, 68, 70, 72, 99], 'e2014': [100, 102, 103, 107, 108, 110, 111, 113],
       'e2015': [115, 116, 117, 123, 124, 126, 128, 130, 131, 132, 136, 137], 'e2016': [152, 154, 156, 157], 'e11': [170, 171, 172, 175], 'emp': [180], 'e14': [181, 186, 187], 'e15': [188, 189, 190], 'e16': [192, 193, 194, 195, 196],
       'eten': [199, 221, 223], 'ereveal': [200, 218]}
for g, ns in YAN.items():
    for n in ns:
        f = f'{DL}/yt/f/yan_{n:03d}.jpg'
        if os.path.exists(f): put(f'yan_{n:03d}', f, g, CA, 'Stardew Valley 10-year anniversary video, 2026', "ConcernedApe's YouTube channel")
BAD = ('yetee', 'galaxy-sword', 'music', 'crochet', 'wallpaper_01', 'coming-to-conso', 'android-version')
idx = {x['file']: x for x in json.load(open(f'{DL}/blog/index.json'))} if os.path.exists(f'{DL}/blog/index.json') else {}
for f in sorted(glob.glob(f'{DL}/blog/*')):
    n = os.path.basename(f)
    if n.endswith('json') or any(b in n for b in BAD): continue
    try: w = Image.open(f).width
    except Exception: continue
    y = n[2:4]; key = f"b{n[2:4]}{n[5:7]}{n[8:10]}_{n.rsplit('_', 1)[1].split('.')[0]}"; g = 'bgame' if 'board-game' in n else 'b' + y
    put(key, f, g, CA, f"From ConcernedApe's blog, {n[:10]}", idx.get(n, {}).get('post', 'stardewvalley.net'))
CC = json.load(open(f'{ROOT}/h1/commons_credits.json')) if os.path.exists(f'{ROOT}/h1/commons_credits.json') else {}
for key, c in CC.items():
    f = f'{DL}/commons/{key}.jpg'
    if os.path.exists(f) and put(key, f, 'commons', c['credit'], '', c['url'], minw=1000): P[key].update(title=c['title'], licence=c['licence'], artist=c['artist'])
json.dump(P, open(f'{ROOT}/h1/photos.json', 'w'), indent=1); json.dump(POOLS, open(f'{ROOT}/h1/pools.json', 'w'), indent=1)
print({g: len(v) for g, v in POOLS.items()}, 'total', len(P))
small = [k for k, v in P.items() if v['w'] < 1400 or v['h'] < 800]; print('under 1400 wide or 800 tall (cards only):', small)
