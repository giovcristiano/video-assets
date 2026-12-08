"""capsheet.py out.jpg name…: the named captures on one sheet, each with its name and size (to place highlight boxes and crops by eye)."""
import sys
from PIL import Image, ImageDraw
out, names = sys.argv[1], sys.argv[2:]
W = 1900; ims = []
for n in names:
    try: im = Image.open(f'rm/public/a/shots/{n}.png').convert('RGB')
    except Exception: im = Image.open(f'rm/public/a/photos/{n}.jpg').convert('RGB')
    w, h = im.size; s = min(1, (W / 2 - 20) / w); im2 = im.resize((int(w * s), int(h * s))); ims.append((n, (w, h), im2))
rows = []; cur = []; 
for it in ims:
    cur.append(it)
    if len(cur) == 2: rows.append(cur); cur = []
if cur: rows.append(cur)
H = sum(max(i[2].size[1] for i in r) + 44 for r in rows)
sh = Image.new('RGB', (W, H), (40, 40, 44)); d = ImageDraw.Draw(sh); y = 0
for r in rows:
    for j, (n, sz, im) in enumerate(r):
        x = j * W // 2 + 10; d.text((x, y + 6), f'{n}  {sz[0]}x{sz[1]}', fill=(255, 230, 80)); sh.paste(im, (x, y + 30))
    y += max(i[2].size[1] for i in r) + 44
sh.save(out, quality=88); print(out, sh.size)
