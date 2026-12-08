"""Portraits Gio supplies (never fetched, never altered beyond size): python3 h1/people.py key=/path/to/file [key2=...]
-> rm/public/a/photos/p_<key>.jpg (longest side 1600 px), logged in h1/photos.json as supplied."""
import sys, json, os
from PIL import Image, ImageOps
R = __import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__))); pj = f'{R}/h1/photos.json'; P = json.load(open(pj)) if os.path.exists(pj) else {}
for a in sys.argv[1:]:
    k, path = a.split('=', 1); im = ImageOps.exif_transpose(Image.open(path)).convert('RGB'); im.thumbnail((1600, 1600)); out = f'{R}/rm/public/a/photos/p_{k}.jpg'; im.save(out, quality=92)
    P[f'p_{k}'] = dict(credit='', what='', supplied=True, file=os.path.basename(path)); print(k, im.size, '->', out)
json.dump(P, open(pj, 'w'), indent=1)
