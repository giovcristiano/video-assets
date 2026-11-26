#!/usr/bin/env python3
"""sheet.py <page> t1 t2 ... : render stills and tile them 3 across into frames/sheet_<page>.jpg"""
import sys, subprocess
from PIL import Image
R = "/home/claude/abvid"; pg = sys.argv[1]; ts = [float(x) for x in sys.argv[2:]]
o = subprocess.run(["python3", R + "/scripts/render.py", pg, "stills"] + [str(t) for t in ts], capture_output=True, text=True)
if o.returncode: print(o.stdout[-2000:], o.stderr[-2000:])
W, H = 640, 360; n = len(ts); sh = Image.new("RGB", (W * 3, H * ((n + 2) // 3)), "#000")
for i, t in enumerate(ts): sh.paste(Image.open(f"{R}/frames/{pg}_{t:06.2f}.jpg").resize((W, H)), ((i % 3) * W, (i // 3) * H))
sh.save(f"{R}/frames/sheet_{pg}.jpg", quality=82); print("ok", f"{R}/frames/sheet_{pg}.jpg")
