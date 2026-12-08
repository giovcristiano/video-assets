"""copy downloaded Commons photos (dl_photos/<key>.jpg) into the film (rm/public/a/photos/<key>.jpg): RGB, longest side <= 2560, JPEG q90.
Resizing only, never altered otherwise.   python3 h1/install_photos.py key [key ...]"""
import sys, os
from PIL import Image, ImageOps
R = __import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
for k in sys.argv[1:]:
    src, dst = f'{R}/dl_photos/{k}.jpg', f'{R}/rm/public/a/photos/{k}.jpg'
    if not os.path.exists(src) or os.path.getsize(src) < 20000: print('missing', k); continue
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); s = min(1, 2560 / max(im.size))
    if s < 1: im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    im.save(dst, quality=90); print(k, im.size)
