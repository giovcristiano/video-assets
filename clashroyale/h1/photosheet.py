"""Contact sheet of installed photographs (to look at every picture before it is used).   python h1/photosheet.py <out.jpg> <glob-prefix or 'commons'>"""
import sys, os, json, glob
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); P = json.load(open(f'{R}/h1/photos.json')); out, sel = sys.argv[1], sys.argv[2]
ks = sorted(k for k, v in P.items() if (v.get('src') == 'commons' if sel == 'commons' else k.startswith(sel)) and os.path.exists(f'{R}/rm/public/a/photos/{k}.jpg'))
cols = 6; W, H = 426, 240; S = Image.new('RGB', (cols * W, ((len(ks) + cols - 1) // cols) * H)); d = ImageDraw.Draw(S)
for i, k in enumerate(ks):
    im = Image.open(f'{R}/rm/public/a/photos/{k}.jpg').convert('RGB'); w, h = im.size; s = max(W / w, H / h); im = im.resize((int(w * s) + 1, int(h * s) + 1)); x = (im.width - W) // 2; y = (im.height - H) // 2; im = im.crop((x, y, x + W, y + H))
    S.paste(im, ((i % cols) * W, (i // cols) * H)); d.rectangle(((i % cols) * W, (i // cols) * H, (i % cols) * W + 9 * len(k) + 70, (i // cols) * H + 14), fill=(0, 0, 0)); d.text(((i % cols) * W + 3, (i // cols) * H + 1), f'{k} {w}x{h}', fill=(255, 255, 0))
S.save(out, quality=80); print(out, len(ks))
