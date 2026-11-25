#!/usr/bin/env python3
"""dump.py <url> <out.txt> [full.jpg]  - visible text of a page (and an optional small full-page picture) for planning captures."""
import os, re, sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
BLOCK = re.compile(r"(^|\.)(twitter\.com|x\.com|twimg\.com|t\.co)$")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1, color_scheme="light")
    ctx.route("**/*", lambda r: r.abort() if BLOCK.search(urlparse(r.request.url).hostname or "") else r.continue_())
    pg = ctx.new_page(); r = pg.goto(sys.argv[1], wait_until="domcontentloaded", timeout=60000)
    try: pg.wait_for_load_state("networkidle", timeout=20000)
    except Exception: pass
    H = pg.evaluate("document.documentElement.scrollHeight")
    for y in range(0, min(H, 40000), 700): pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(100)
    pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(600)
    t = pg.evaluate("document.body.innerText"); open(sys.argv[2], "w").write(t)
    print(r.status if r else None, pg.title()[:80], len(t), "chars, page height", pg.evaluate("document.documentElement.scrollHeight"))
    if len(sys.argv) > 3: pg.screenshot(path=sys.argv[3], type="jpeg", quality=60, full_page=True)
    b.close()
