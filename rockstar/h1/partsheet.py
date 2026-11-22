#!/usr/bin/env python3
"""Contact sheets from rendered part files: one frame per scene, 75% of the way through it.
usage: partsheet.py <part numbers...>   -> scratchpad/sheets/p<n>_<k>.jpg (5x5 tiles of 384x216, labelled)"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
R = '/home/claude/rockstar'
OUT = '/home/claude/rockstar/rm/out/sheets'
os.makedirs(OUT, exist_ok=True)
W, H, C = 384, 216, 5
try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
except Exception:
    FONT = ImageFont.load_default()

def grab(src, t, dst):
    subprocess.run(['nice', '-n', '19', 'ffmpeg', '-v', 'error', '-y', '-threads', '1', '-ss', f'{t:.3f}', '-i', src,
                    '-frames:v', '1', '-vf', f'scale={W}:{H}', '-q:v', '3', dst], check=True)

for n in map(int, sys.argv[1:]):
    tl = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    src = f'{R}/rm/out/rsf/Part{n}.mp4'
    items = []
    for i, s in enumerate(tl['scenes']):
        t = s['start'] + min(0.75 * s['dur'], max(0.2, s['dur'] - 0.35))
        f = f'{OUT}/_p{n}_{i:03d}.jpg'
        grab(src, t, f)
        items.append((f, f"{s['name']} {int(t // 60)}:{t % 60:04.1f}"))
    for k in range(0, len(items), C * C):
        page = items[k:k + C * C]
        rows = (len(page) + C - 1) // C
        sheet = Image.new('RGB', (W * C, H * rows), (40, 40, 40))
        d = ImageDraw.Draw(sheet)
        for j, (f, lab) in enumerate(page):
            x, y = (j % C) * W, (j // C) * H
            sheet.paste(Image.open(f), (x, y))
            d.rectangle([x, y, x + 8 + d.textlength(lab, font=FONT), y + 20], fill=(0, 0, 0))
            d.text((x + 4, y + 2), lab, font=FONT, fill=(255, 210, 60))
            d.rectangle([x, y, x + W - 1, y + H - 1], outline=(90, 90, 90))
        p = f'{OUT}/p{n}_{k // (C * C) + 1}.jpg'
        sheet.save(p, quality=85)
        print(p, len(page))
    for f, _ in items:
        os.remove(f)
