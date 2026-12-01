#!/usr/bin/env python3
"""reel.py <items.json> <out.mp4> : before/after review reel (1280x720). Each item: title, note, before:[src,t0,t1], after:[src,t0,t1]"""
import json, subprocess, sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont
items = json.load(open(sys.argv[1])); out = sys.argv[2]; D = "/home/claude/fix/reel/tmp"; os.makedirs(D, exist_ok=True)
FB = "/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf"; FR = "/usr/share/fonts/opentype/inter/Inter-Regular.otf"
if not os.path.exists(FB): FB = "/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf"
ENC = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2"]
parts = []
def card(i, title, note, secs=3.2):
    im = Image.new("RGB", (1280, 720), (14, 16, 20)); d = ImageDraw.Draw(im)
    d.text((90, 230), title, font=ImageFont.truetype(FB, 46), fill=(238, 241, 245))
    y = 320
    for line in note.split("\n"):
        for w in textwrap.wrap(line, 62) or [""]:
            d.text((90, y), w, font=ImageFont.truetype(FR, 28), fill=(170, 178, 190)); y += 42
    p = f"{D}/card{i}.png"; im.save(p); o = f"{D}/card{i}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", "30", "-i", p, "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", str(secs), "-vf", "format=yuv420p"] + ENC + [o], check=True); return o
def clip(i, tag, src, t0, t1):
    o = f"{D}/{i}_{tag}.mp4"; lab = "BEFORE" if tag == "b" else "AFTER"; col = "0xE0705A" if tag == "b" else "0x3FBF8A"
    vf = (f"scale=1280:720:flags=lanczos,drawbox=x=36:y=30:w={150 if tag=='b' else 128}:h=48:color={col}@0.95:t=fill,"
          f"drawtext=fontfile={FB}:text={lab}:x=52:y=40:fontsize=26:fontcolor=white,"
          f"afade=t=in:d=0.25" if False else
          f"scale=1280:720:flags=lanczos,drawbox=x=36:y=30:w={150 if tag=='b' else 128}:h=48:color={col}@0.95:t=fill,drawtext=fontfile={FB}:text={lab}:x=52:y=40:fontsize=26:fontcolor=white")
    af = f"afade=t=in:d=0.2,afade=t=out:st={t1 - t0 - 0.3:.3f}:d=0.3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t0:.3f}", "-i", src, "-t", f"{t1 - t0:.3f}", "-vf", vf, "-af", af] + ENC + [o], check=True); return o
def gap(i):
    o = f"{D}/gap{i}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=c=0x0e1014:s=1280x720:r=30", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", "0.6"] + ENC + [o], check=True); return o
for i, it in enumerate(items):
    parts += [card(i, it["title"], it["note"]), clip(i, "b", *it["before"]), gap(i), clip(i, "a", *it["after"]), gap(f"{i}z")]
open(f"{D}/list.txt", "w").write("".join(f"file '{p}'\n" for p in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{D}/list.txt", "-c", "copy", "-movflags", "+faststart", out], check=True)
print(out, os.path.getsize(out) // 1000, "KB")
