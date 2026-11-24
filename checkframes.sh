#!/bin/bash
# Contact sheet of key frames:  ./checkframes.sh <file> <out.jpg> t1 t2 ...   (frames at 640x360, 3 per row, time labels)
F=$1; OUT=$2; shift 2; D=$(mktemp -d)
for t in "$@"; do ffmpeg -v error -ss $t -i "$F" -frames:v 1 -vf scale=640:360 $D/f_$t.png; done
python3 - "$D" "$OUT" <<'P'
import sys, glob
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; fs = sorted(glob.glob(d + '/f_*.png'), key=lambda p: float(p.split('_')[-1][:-4])); rows = (len(fs) + 2) // 3
sh = Image.new('RGB', (3 * 644, rows * 364)); dr = ImageDraw.Draw(sh)
for i, p in enumerate(fs):
    x, y = (i % 3) * 644, (i // 3) * 364; sh.paste(Image.open(p), (x, y)); dr.text((x + 4, y + 346), p.split('_')[-1][:-4] + ' s', fill=(255, 255, 0))
sh.save(out, quality=85)
P
rm -rf $D
