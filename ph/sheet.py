"""Contact sheets of the downloaded photos of a list, 20 to a sheet. usage: python3 ph/sheet.py <prefix> <list.tsv> <out_stem>
-> <out_stem>_1.jpg, _2.jpg ... (2000 x 900, each tile labelled with its name)."""
import sys, os
from PIL import Image, ImageDraw
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pre, lst, out = sys.argv[1:4]
names = [l.split('\t')[0] for l in open(lst) if l.strip() and not l.startswith('#')]
names = [n for n in names if os.path.exists(f'{root}/photos/{pre}{n}.jpg')]
cols, tw, th = 5, 400, 225
for s in range(0, len(names), 20):
    part = names[s:s + 20]
    S = Image.new('RGB', (cols * tw, ((len(part) + cols - 1) // cols) * th), (20, 20, 20))
    d = ImageDraw.Draw(S)
    for i, n in enumerate(part):
        im = Image.open(f'{root}/photos/{pre}{n}.jpg').convert('RGB')
        w, h = im.size
        sc = max(tw / w, th / h)
        im = im.resize((int(w * sc) + 1, int(h * sc) + 1))
        l, t = (im.width - tw) // 2, (im.height - th) // 2
        x, y = (i % cols) * tw, (i // cols) * th
        S.paste(im.crop((l, t, l + tw, t + th)), (x, y))
        d.rectangle((x, y, x + 64, y + 24), fill=(0, 0, 0))
        d.text((x + 6, y + 5), n, fill=(255, 220, 60))
    S.save(f'{out}_{s // 20 + 1}.jpg', quality=85); print(f'{out}_{s // 20 + 1}.jpg', len(part))
