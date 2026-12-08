"""contact sheets of a folder of pictures, each labelled with its name and pixel size:  python h1/cs.py <dir> <out_prefix> [cols=6] [per=36] [glob]"""
import sys, os, glob
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; C = int(sys.argv[3]) if len(sys.argv) > 3 else 6; PER = int(sys.argv[4]) if len(sys.argv) > 4 else 36; pat = sys.argv[5] if len(sys.argv) > 5 else '*'
fs = sorted(f for f in glob.glob(f'{d}/{pat}') if f.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.webp'))); W, H = 320, 180
for k in range(0, len(fs), PER):
    pg = fs[k:k + PER]; im = Image.new('RGB', (W * C, (H + 14) * ((len(pg) + C - 1) // C)), (20, 20, 20)); dr = ImageDraw.Draw(im)
    for j, f in enumerate(pg):
        x, y = (j % C) * W, (j // C) * (H + 14)
        try:
            p = Image.open(f); sz = p.size; p = p.convert('RGB'); p.thumbnail((W, H)); im.paste(p, (x + (W - p.width) // 2, y + 14 + (H - p.height) // 2))
        except Exception as e: sz = ('err', str(e)[:20])
        dr.text((x + 2, y + 1), f'{os.path.basename(f)[:34]} {sz[0]}x{sz[1]}', fill=(255, 220, 60))
    im.save(f'{out}_{k // PER:02d}.jpg', quality=78); print(f'{out}_{k // PER:02d}.jpg', len(pg))
