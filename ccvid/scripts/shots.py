#!/usr/bin/env python3
"""Screenshot real public pages (docs, pricing) through the session proxy. Usage: shots.py name url [fullpage]"""
import os, sys, json
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
name, url = sys.argv[1], sys.argv[2]
full = len(sys.argv) > 3
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2, color_scheme="light")
    pg = ctx.new_page()
    r = pg.goto(url, wait_until="domcontentloaded", timeout=60000)
    try:
        pg.wait_for_load_state("networkidle", timeout=20000)
    except Exception:
        pass
    pg.wait_for_timeout(1500)
    print(name, r.status, pg.title()[:80], "| height", pg.evaluate("document.documentElement.scrollHeight"))
    pg.screenshot(path=f"real/{name}.png", full_page=full)
    b.close()
