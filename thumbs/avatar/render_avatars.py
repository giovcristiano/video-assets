#!/usr/bin/env python3
"""render_avatars.py [ids] : out/<id>.png (1600x1600 master), out/<id>_800.png (upload size), check.jpg (each one in a circle at 176, 88 and 36 px, on light and dark)."""
import os, sys, io, re
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); ids = sys.argv[1:] or re.findall(r"^AV\.(\w+)\s*=", open(D + "/avatars.js").read(), re.M)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--hide-scrollbars", "--disable-lcd-text", "--force-color-profile=srgb", "--no-sandbox", "--allow-file-access-from-files"]); ctx = b.new_context(viewport={"width": 800, "height": 800}, device_scale_factor=2)
    for k in ids:
        pg = ctx.new_page(); pg.goto(f"file://{D}/avatar.html?k={k}"); pg.wait_for_function("window.ready===true", timeout=20000); pg.wait_for_timeout(120); im = Image.open(io.BytesIO(pg.screenshot())).convert("RGB"); pg.close()
        im.save(f"{D}/out/{k}.png"); im.resize((800, 800), Image.LANCZOS).save(f"{D}/out/{k}_800.png")
    b.close()
allids = re.findall(r"^AV\.(\w+)\s*=", open(D + "/avatars.js").read(), re.M); F = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Black.otf", 26)
def circ(im, s):
    im = im.resize((s * 4, s * 4), Image.LANCZOS); m = Image.new("L", (s * 4, s * 4), 0); ImageDraw.Draw(m).ellipse([0, 0, s * 4 - 1, s * 4 - 1], fill=255); im.putalpha(m); return im.resize((s, s), Image.LANCZOS)
cols = 5; cw, ch = 400, 350; sheet = Image.new("RGB", (cols * cw, ((len(allids) + cols - 1) // cols) * ch), (255, 255, 255)); dr = ImageDraw.Draw(sheet)
for i, k in enumerate(allids):
    x, y = (i % cols) * cw, (i // cols) * ch; dr.rectangle([x + 200, y, x + cw, y + ch], fill=(15, 15, 15)); im = Image.open(f"{D}/out/{k}.png")
    for (s, px, py) in ((176, 14, 58), (176, 214, 58)): sheet.paste(circ(im, s), (x + px, y + py), circ(im, s))
    for j, s in enumerate((88, 36)):
        c = circ(im, s); sheet.paste(c, (x + 40 + j * 104, y + 296 - s // 2), c); sheet.paste(c, (x + 240 + j * 104, y + 296 - s // 2), c)
    dr.rounded_rectangle([x + 150, y + 8, x + 250, y + 46], 8, fill=(255, 235, 59)); t = k.upper(); dr.text((x + 200 - dr.textlength(t, font=F) / 2, y + 11), t, fill=(0, 0, 0), font=F)
sheet.save(f"{D}/check.jpg", quality=92); print("done", len(ids))
