#!/usr/bin/env python3
"""tsrc_shots.py: photograph each thumbnail-source slot (#shot<i>) at 2x and save PNGs to /home/claude/thumbs/img/gm_<name>.png"""
import sys; sys.path.insert(0, "/home/claude/gmvid/scripts"); import pgopen
from playwright.sync_api import sync_playwright
NAMES = ["greet", "menu", "plans", "task", "dr", "live", "import"]
pgopen.ensure()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--no-proxy-server", "--hide-scrollbars", "--force-color-profile=srgb"])
    ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=2); pg = ctx.new_page()
    pg.goto(f"http://127.0.0.1:{pgopen.PORT}/scripts/tsrc.html"); pg.evaluate("window.ready")
    pg.add_style_tag(content="#bg,#grain,#vig,#fade,#src{display:none!important} body,html{background:transparent!important}")
    for i, n in enumerate(NAMES):
        pg.evaluate(f"setTime({i}+.5)"); pg.wait_for_timeout(150)
        pg.locator(f"#shot{i}").screenshot(path=f"/home/claude/thumbs/img/gm_{n}.png", omit_background=True); print(n)
    b.close()
