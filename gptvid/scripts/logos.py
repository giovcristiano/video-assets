#!/usr/bin/env python3
"""Screenshot the top of companies' own pages (for their real logos). usage: logos.py name=url ...  -> logos/<name>.png (1440x260 @3x) + status. One attempt per site, no retries."""
import os, sys
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    for a in sys.argv[1:]:
        name, url = a.split("=", 1); scheme = "dark" if name.endswith("_d") else "light"
        ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=3, color_scheme=scheme)
        try:
            pg = ctx.new_page(); r = pg.goto(url, wait_until="domcontentloaded", timeout=45000)
            try: pg.wait_for_load_state("networkidle", timeout=9000)
            except Exception: pass
            pg.wait_for_timeout(1200)
            pg.screenshot(path=f"logos/{name}.png", clip={"x": 0, "y": 0, "width": 1440, "height": 260})
            print(name, r.status if r else None, (pg.title() or "")[:60])
        except Exception as e:
            print("!!", name, str(e)[:110])
        ctx.close()
