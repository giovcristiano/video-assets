#!/usr/bin/env python3
"""shot.py <html under scripts/> <out.jpg> [js]: screenshot a test page at 1920x1080."""
import sys; sys.path.insert(0, "/home/claude/abvid/scripts"); import pgopen
from playwright.sync_api import sync_playwright
pgopen.ensure()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.on("console", lambda m: print("console:", m.text)); pg.on("pageerror", lambda e: print("ERR", e))
    pg.goto(f"http://127.0.0.1:{pgopen.PORT}/scripts/{sys.argv[1]}"); pg.wait_for_function("window.ready!==undefined"); pg.evaluate("window.ready")
    if len(sys.argv) > 3: pg.evaluate(sys.argv[3])
    pg.wait_for_timeout(400); pg.screenshot(path=sys.argv[2], type="jpeg", quality=85); b.close()
