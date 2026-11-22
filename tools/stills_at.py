#!/usr/bin/env python3
"""stills_at.py <root> <out.jpg> page:t page:t ... : full-frame stills at exact times, laid out 2 across at 1200 px each."""
import os, sys, io, importlib.util
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
root, out, specs = sys.argv[1], sys.argv[2], [a.split(":") for a in sys.argv[3:]]
ARGS = ["--hide-scrollbars", "--disable-lcd-text", "--font-render-hinting=none", "--force-color-profile=srgb", "--no-sandbox", "--force-device-scale-factor=1"]; F = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf", 22); shots = []
with sync_playwright() as p:
    http = os.path.exists(f"{root}/scripts/pgopen.py")
    if http:
        spec = importlib.util.spec_from_file_location("pgopen", f"{root}/scripts/pgopen.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.ensure(); PORT_ = getattr(m, "PORT", 8777)
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS + (["--no-proxy-server"] if http else ["--allow-file-access-from-files"]))
    ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1, timezone_id="Australia/Melbourne", locale="en-AU"); cur = None; pg = None
    for page, t in specs:
        if page != cur:
            if pg: pg.close()
            pg = ctx.new_page(); pg.goto((f"http://127.0.0.1:{PORT_}/scripts/{page}.html" if http else f"file://{root}/scripts/{page}.html")); pg.evaluate("window.ready"); cur = page
        pg.evaluate(f"setTime({t})"); pg.wait_for_timeout(350); pg.evaluate(f"setTime({t})"); pg.wait_for_timeout(80)
        shots.append((f"{page} {t}s", Image.open(io.BytesIO(pg.screenshot(type="jpeg", quality=88))).resize((1200, 675), Image.LANCZOS)))
    b.close()
rows = (len(shots) + 1) // 2; sheet = Image.new("RGB", (2408, rows * 679 + 4), (110, 0, 110)); d = ImageDraw.Draw(sheet)
for i, (lab, im) in enumerate(shots):
    x, y = 4 + (i % 2) * 1204, 4 + (i // 2) * 679; sheet.paste(im, (x, y)); d.rectangle([x, y, x + d.textlength(lab, font=F) + 12, y + 30], fill=(0, 0, 0)); d.text((x + 6, y + 3), lab, fill=(255, 235, 59), font=F)
sheet.save(out, quality=86); print(out)
