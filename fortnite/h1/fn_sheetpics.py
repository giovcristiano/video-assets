"""contact sheets of every installed picture with its key, to check what each one shows before captioning:  python3 h1/fn_sheetpics.py -> <out dir>/pics_NN.jpg"""
import os, sys
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); d = f'{R}/rm/public/a/photos'; out = sys.argv[1]; os.makedirs(out, exist_ok=True)
fs = sorted(f for f in os.listdir(d) if f.endswith('.jpg')); skip = set(sys.argv[2:]); fs = [f for f in fs if f[:-4] not in skip]; W, H, C, RW = 400, 225, 5, 6
for k in range(0, len(fs), C * RW):
    sh = Image.new('RGB', (W * C, H * RW), (20, 20, 20)); dr = ImageDraw.Draw(sh)
    for j, f in enumerate(fs[k:k + C * RW]):
        im = Image.open(f'{d}/{f}').convert('RGB'); s = max(W / im.width, H / im.height); im = im.resize((round(im.width * s), round(im.height * s))); x0 = (im.width - W) // 2; y0 = (im.height - H) // 3; im = im.crop((x0, y0, x0 + W, y0 + H))
        x, y = (j % C) * W, (j // C) * H; sh.paste(im, (x, y)); dr.rectangle([x, y, x + 9 * len(f) , y + 16], fill=(0, 0, 0)); dr.text((x + 3, y + 2), f[:-4], fill=(255, 230, 60))
    sh.save(f'{out}/pics_{k // (C * RW):02d}.jpg', quality=80); print(f'{out}/pics_{k // (C * RW):02d}.jpg')
