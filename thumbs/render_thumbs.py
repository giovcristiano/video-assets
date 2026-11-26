#!/usr/bin/env python3
"""render_thumbs.py [--draft] [ids...] : photograph thumbnails from thumb.html.
Full run: out/<id>_4K.jpg (3840x2160, under 2 MB), out/<id>.jpg (1280x720), out/notext/<id>_noText_4K.jpg, plus check sheets. --draft: 1280x720 only (fast)."""
import os, sys, io, re
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + "/out"; os.makedirs(OUT + "/notext", exist_ok=True)
draft = "--draft" in sys.argv; ids = [a for a in sys.argv[1:] if not a.startswith("--")]
if not ids:
    for f in ("th_cc.js", "th_gp.js", "th_ap.js", "th_cl.js", "th_gm.js", "th_ag.js", "th_md.js", "th_lc.js", "th_ac.js", "th_fl.js", "th_hw.js", "th_ab.js"): ids += re.findall(r"^TH\.(\w+)\s*=", open(f"{D}/{f}").read(), re.M)
def save_under(im, path, cap=1_950_000):
    for q in (92, 90, 88, 85, 82, 78):
        buf = io.BytesIO(); im.save(buf, "JPEG", quality=q, optimize=True, subsampling=0 if q >= 88 else 2)
        if buf.tell() <= cap: break
    open(path, "wb").write(buf.getvalue()); return buf.tell()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--hide-scrollbars", "--disable-lcd-text", "--font-render-hinting=none", "--force-color-profile=srgb", "--no-sandbox", "--allow-file-access-from-files"])
    ctx = b.new_context(viewport={"width": 1280, "height": 720}, device_scale_factor=1 if draft else 3)
    for k in ids:
        for nt in ([0] if draft else [0, 1]):
            pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(f"file://{D}/thumb.html?k={k}" + ("&nt=1" if nt else "")); pg.wait_for_function("window.ready===true", timeout=20000); pg.wait_for_timeout(150)
            im = Image.open(io.BytesIO(pg.screenshot())).convert("RGB"); pg.close()
            if errs: print("  PAGE ERROR", k, errs[:2])
            if draft: im.save(f"{OUT}/{k}.jpg", quality=90)
            elif nt: save_under(im, f"{OUT}/notext/{k}_noText_4K.jpg")
            else: n = save_under(im, f"{OUT}/{k}_4K.jpg"); im.resize((1280, 720), Image.LANCZOS).save(f"{OUT}/{k}.jpg", quality=93, subsampling=0); print(k, f"{n/1e6:.2f} MB")
    b.close()
# check sheets: one per video at a size big enough to judge layout, and one at phone sizes (246 px and 168 px wide)
F = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf", 20)
for pre in ("cc", "gp", "ap", "cl", "gm", "ag", "md", "lc", "ac"):
    g = [k for k in ids if k.startswith(pre)]
    if not g: continue
    sheet = Image.new("RGB", (5 * 520 + 20, 2 * 312 + 20), (38, 38, 42)); dr = ImageDraw.Draw(sheet)
    for i, k in enumerate(g[:10]):
        x, y = 12 + (i % 5) * 520, 12 + (i // 5) * 312; sheet.paste(Image.open(f"{OUT}/{k}.jpg").resize((512, 288), Image.LANCZOS), (x, y)); dr.rectangle([x, y, x + 58, y + 26], fill=(0, 0, 0)); dr.text((x + 6, y + 2), k, fill=(255, 235, 59), font=F)
    sheet.save(f"{OUT}/sheet_{pre}.jpg", quality=88)
    ph = Image.new("RGB", (5 * 254 + 8, 2 * 147 + 2 * 103 + 20), (245, 245, 245))
    for i, k in enumerate(g[:10]):
        im = Image.open(f"{OUT}/{k}.jpg"); ph.paste(im.resize((246, 138), Image.LANCZOS), (8 + (i % 5) * 254, 8 + (i // 5) * 147)); ph.paste(im.resize((168, 95), Image.LANCZOS), (8 + (i % 5) * 254, 2 * 147 + 12 + (i // 5) * 103))
    ph.save(f"{OUT}/phone_{pre}.jpg", quality=90)
print("done", len(ids))
