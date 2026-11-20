#!/usr/bin/env python3
"""render_banners.py [ids] : out/<id>.png (2560x1440, the upload file) and out/<id>.jpg, plus preview sheets that show what a TV, a computer and a phone each display."""
import os, sys, io, re
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); allids = re.findall(r"^BN\.(\w+)\s*=", open(D + "/banners.js").read(), re.M); ids = sys.argv[1:] or allids
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--hide-scrollbars", "--disable-lcd-text", "--force-color-profile=srgb", "--no-sandbox", "--allow-file-access-from-files"]); ctx = b.new_context(viewport={"width": 2560, "height": 1440}, device_scale_factor=1)
    for k in ids:
        pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(f"file://{D}/banner.html?k={k}"); pg.wait_for_function("window.ready===true", timeout=20000); pg.wait_for_timeout(150); im = Image.open(io.BytesIO(pg.screenshot())).convert("RGB"); pg.close()
        if errs: print("PAGE ERROR", k, errs[:1])
        im.save(f"{D}/out/{k}.png", optimize=True); im.save(f"{D}/out/{k}.jpg", quality=93, subsampling=0); print(k, round(os.path.getsize(f"{D}/out/{k}.png") / 1e6, 2), "MB png")
    b.close()
F = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Black.otf", 30); f2 = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf", 20)
av = Image.open(D + "/../avatar/out/p8.png").resize((120, 120), Image.LANCZOS); m = Image.new("L", (120, 120), 0); ImageDraw.Draw(m).ellipse([0, 0, 119, 119], fill=255)
for part in range(0, len(allids), 5):
    grp = allids[part:part + 5]; W = 2000; rowh = 560; sheet = Image.new("RGB", (W, rowh * len(grp)), (245, 245, 245)); dr = ImageDraw.Draw(sheet)
    for i, k in enumerate(grp):
        im = Image.open(f"{D}/out/{k}.png"); y = i * rowh
        tv = im.resize((480, 270), Image.LANCZOS); sheet.paste(tv, (20, y + 60)); dr.rectangle([20 + 95, y + 60 + 95, 20 + 95 + 290, y + 60 + 95 + 79], outline=(255, 235, 59), width=2)
        desk = im.crop((0, 509, 2560, 932)).resize((1460, 241), Image.LANCZOS); sheet.paste(desk, (520, y + 60))
        ph = im.crop((507, 509, 2053, 932)).resize((640, 175), Image.LANCZOS); sheet.paste(ph, (520, y + 60 + 241 + 34)); sheet.paste(av, (1190, y + 60 + 241 + 44), m)
        dr.rounded_rectangle([20, y + 10, 120, y + 50], 8, fill=(255, 235, 59)); t = k.upper(); dr.text((70 - dr.textlength(t, font=F) / 2, y + 12), t, fill=(0, 0, 0), font=F)
        dr.text((140, y + 22), "TV (whole image; yellow box = what phones show)", fill=(90, 90, 90), font=f2); dr.text((720, y + 22), "Computer", fill=(90, 90, 90), font=f2); dr.text((520, y + 60 + 241 + 8), "Phone", fill=(90, 90, 90), font=f2); dr.text((1330, y + 60 + 241 + 90), "with your profile picture", fill=(90, 90, 90), font=f2)
    sheet.save(f"{D}/check_{part // 5 + 1}.jpg", quality=90)
print("done", len(ids))
