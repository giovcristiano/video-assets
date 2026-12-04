"""Install the downloaded Commons photographs into the film (rm/public/a/photos/<key>.jpg) and write h1/photos.json (credit, licence, size, brightness).
Resizing only (longest side at most 2560), never enlarged; a picture narrower than 1400 px is left out, since it would be enlarged on screen.   python3 h1/pinstall.py"""
import os, json
from PIL import Image, ImageOps
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = '/dev/shm/tg/pogo/dl/commons'; OUT = f'{ROOT}/rm/public/a/photos'; os.makedirs(OUT, exist_ok=True)
C = json.load(open(f'{ROOT}/h1/commons_credits.json')); PJ = f'{ROOT}/h1/photos.json'; P = json.load(open(PJ)) if os.path.exists(PJ) else {}
for k, c in C.items():
    src = f'{DL}/{k}.jpg'
    if not os.path.exists(src): continue
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    if im.width < 1400: print('NARROW', k, im.size); P.pop(k, None); continue
    s = min(1, 2560 / max(im.size))
    if s < 1: im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    im.save(f'{OUT}/{k}.jpg', quality=90); L = np.asarray(im.convert('L'), dtype=np.float32)
    P[k] = dict(title=c['title'], credit=c['credit'], licence=c['licence'], artist=c['artist'], url=c['url'], w=im.width, h=im.height, lum=round(float(L.mean()), 1), dark=round(float((L < 40).mean()), 3))
json.dump(P, open(PJ, 'w'), indent=1); print(len(P), 'photos installed')
