"""Contact sheets of every picture in rm/public/a/photos with its key, for looking at before use.  python h1/psheet.py -> /dev/shm/tg/flappy/ps_<n>.jpg"""
import os, json
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = f'{ROOT}/rm/public/a/photos'; fs = sorted(f for f in os.listdir(D) if f.endswith('.jpg') and not f.startswith('cap_'))
W, H, C, R = 384, 216, 6, 6
for n in range(0, len(fs), C * R):
    sh = Image.new('RGB', (W * C, (H + 22) * R), '#111'); d = ImageDraw.Draw(sh)
    for i, f in enumerate(fs[n:n + C * R]):
        im = Image.open(f'{D}/{f}').convert('RGB'); s = max(W / im.width, H / im.height); im = im.resize((round(im.width * s), round(im.height * s))); x0 = (im.width - W) // 2; y0 = (im.height - H) // 2; im = im.crop((x0, y0, x0 + W, y0 + H))
        x, y = (i % C) * W, (i // C) * (H + 22); sh.paste(im, (x, y)); d.text((x + 4, y + H + 4), f[:-4], fill='#fff')
    sh.save(f'/dev/shm/tg/flappy/ps_{n // (C * R)}.jpg', quality=80); print('sheet', n // (C * R))
