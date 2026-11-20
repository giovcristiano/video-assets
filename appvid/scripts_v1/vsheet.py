#!/usr/bin/env python3
"""vsheet.py <video> <out.jpg> <cols> t1 t2 ... -> contact sheet from an encoded video (no browser)."""
import subprocess, sys, io
from PIL import Image, ImageDraw
v, out, cols = sys.argv[1], sys.argv[2], int(sys.argv[3]); ts = [float(x) for x in sys.argv[4:]]
W = 1920 // cols; H = W * 9 // 16; rows = (len(ts) + cols - 1) // cols; sh = Image.new("RGB", (W * cols, H * rows), "black")
for i, t in enumerate(ts):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", repr(t), "-i", v, "-frames:v", "1", "-vf", f"scale={W}:{H}:flags=lanczos", "-f", "image2pipe", "-c:v", "mjpeg", "-q:v", "3", "-"], capture_output=True)
    im = Image.open(io.BytesIO(r.stdout)); d = ImageDraw.Draw(im); d.rectangle([0, 0, 58, 16], fill="black"); d.text((3, 2), f"{t:.1f}", fill="yellow"); sh.paste(im, ((i % cols) * W, (i // cols) * H))
sh.save(out, quality=82); print(out, sh.size)
