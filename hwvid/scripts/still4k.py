#!/usr/bin/env python3
"""still4k.py <root> <page> <t> <out.png> [dpr=2] : one frame of a time-driven page at 3840x2160 (same 1920x1080 layout, device scale 2)."""
import os, sys, importlib.util
from playwright.sync_api import sync_playwright
root, page, t, out = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4]; dpr = float(sys.argv[5]) if len(sys.argv) > 5 else 2
ARGS = ["--hide-scrollbars", "--disable-lcd-text", "--font-render-hinting=none", "--force-color-profile=srgb", "--no-sandbox"]
with sync_playwright() as p:
    if os.path.exists(f"{root}/scripts/pgopen.py"):
        spec = importlib.util.spec_from_file_location("pgopen", f"{root}/scripts/pgopen.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.ensure()
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS + ["--no-proxy-server"])
        ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=dpr, timezone_id="Australia/Melbourne", locale="en-AU"); pg = ctx.new_page(); pg.goto(f"http://127.0.0.1:{getattr(m,'PORT',8777)}/scripts/{page}.html")
    else:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS); ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=dpr); pg = ctx.new_page(); pg.goto(f"file://{root}/scripts/{page}.html")
    pg.evaluate("window.ready"); pg.evaluate(f"setTime({t})"); pg.wait_for_timeout(700); pg.evaluate(f"setTime({t})"); pg.wait_for_timeout(150); pg.screenshot(path=out); b.close(); print(out)
