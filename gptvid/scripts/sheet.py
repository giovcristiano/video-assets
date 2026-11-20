#!/usr/bin/env python3
"""sheet.py <page> <out.jpg> <cols> t1 t2 ...  -> renders stills and tiles them (each cell 1920/cols wide), time stamped."""
import subprocess, sys
from PIL import Image, ImageDraw
R = "/home/claude/gptvid"; page, out, cols = sys.argv[1], sys.argv[2], int(sys.argv[3]); ts = [float(x) for x in sys.argv[4:]]
r = subprocess.run(["python3", f"{R}/scripts/render.py", page, "stills"] + [repr(t) for t in ts], capture_output=True, text=True)
if r.returncode: sys.exit(r.stderr[-800:])
W = 1920 // cols; H = W * 9 // 16; rows = (len(ts) + cols - 1) // cols; sh = Image.new("RGB", (W * cols, H * rows), "black")
for i, t in enumerate(ts):
    im = Image.open(f"{R}/frames/{page}_{t:06.2f}.jpg").resize((W, H), Image.LANCZOS); d = ImageDraw.Draw(im); d.rectangle([0, 0, 58, 16], fill="black"); d.text((3, 2), f"{t:.1f}", fill="yellow")
    sh.paste(im, ((i % cols) * W, (i // cols) * H))
sh.save(f"{R}/chk2/{out}", quality=82); print(out, sh.size)
