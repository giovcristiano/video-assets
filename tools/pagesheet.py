#!/usr/bin/env python3
"""pagesheet.py <root> <page> [per_scene=2] [only=id,id] : one sheet of small stills for a page, 1-3 moments from every scene, each labelled with scene id and time. For checking a whole page at a glance."""
import os, sys, io, importlib.util
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
root, page = sys.argv[1], sys.argv[2]; per = int(sys.argv[3]) if len(sys.argv) > 3 else 2; only = sys.argv[4].split(",") if len(sys.argv) > 4 else None
ARGS = ["--hide-scrollbars", "--disable-lcd-text", "--font-render-hinting=none", "--force-color-profile=srgb", "--no-sandbox", "--force-device-scale-factor=1"]
F = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf", 17)
with sync_playwright() as p:
    if os.path.exists(f"{root}/scripts/pgopen.py"):
        spec = importlib.util.spec_from_file_location("pgopen", f"{root}/scripts/pgopen.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.ensure(); PORT_ = getattr(m, "PORT", 8777)
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS + ["--no-proxy-server"]); ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1, timezone_id="Australia/Melbourne", locale="en-AU"); pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(f"http://127.0.0.1:{PORT_}/scripts/{page}.html")
    else:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS + ["--allow-file-access-from-files"]); ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1); pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(f"file://{root}/scripts/{page}.html")
    pg.evaluate("window.ready"); sc = pg.evaluate("window.SCENES || (typeof SC!=='undefined' ? SC.flatMap(([id,rs])=>rs.map(([a,b])=>[id,a,Math.min(b,END)])).sort((x,y)=>x[1]-y[1]) : null)"); shots = []
    for sid, a, bb in sc:
        if only and sid not in only: continue
        n = per if bb - a > 3 else 1; n = n + 1 if bb - a > 22 else n
        for i in range(n):
            t = a + (bb - a) * ((i + 1) / (n + 1) if n > 1 else .7); t = max(a + .05, min(bb - .05, t)); pg.evaluate(f"setTime({t})"); pg.wait_for_timeout(260); pg.evaluate(f"setTime({t})"); pg.wait_for_timeout(60)
            im = Image.open(io.BytesIO(pg.screenshot(type="jpeg", quality=80))).resize((640, 360), Image.LANCZOS); shots.append((f"{sid} {t:.1f}s", im))
    b.close()
if errs: print("PAGE ERRORS:", errs[:3])
cols = 5; rows = (len(shots) + cols - 1) // cols; sheet = Image.new("RGB", (cols * 644 + 4, rows * 364 + 4), (110, 0, 110)); d = ImageDraw.Draw(sheet)
for i, (lab, im) in enumerate(shots):
    x, y = 4 + (i % cols) * 644, 4 + (i // cols) * 364; sheet.paste(im, (x, y)); d.rectangle([x, y, x + d.textlength(lab, font=F) + 10, y + 22], fill=(0, 0, 0)); d.text((x + 5, y + 2), lab, fill=(255, 235, 59), font=F)
out = f"/home/claude/audit/look/ps_{os.path.basename(root)}_{page}.jpg"; sheet.save(out, quality=82); print(out, len(shots), "stills")
