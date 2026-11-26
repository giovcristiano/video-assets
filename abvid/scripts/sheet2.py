#!/usr/bin/env python3
"""sheet2.py page:t page:t ... : 2-across sheet at 960x540 per frame -> /tmp/sheet2.jpg"""
import sys, subprocess
from PIL import Image
R = "/home/claude/abvid"; items = [a.split(":") for a in sys.argv[1:]]
for pg, t in items:
    subprocess.run(["python3", R + "/scripts/render.py", pg, "stills", t], capture_output=True)
W, H = 960, 540; n = len(items); sh = Image.new("RGB", (W * 2, H * ((n + 1) // 2)))
for i, (pg, t) in enumerate(items): sh.paste(Image.open(f"{R}/frames/{pg}_{float(t):06.2f}.jpg").resize((W, H)), ((i % 2) * W, (i // 2) * H))
sh.save("/tmp/sheet2.jpg", quality=80); print("ok")
