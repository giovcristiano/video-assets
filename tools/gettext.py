#!/usr/bin/env python3
"""gettext.py <outdir> name=url ... : save each page's visible text (after scrolling) as <outdir>/<name>.txt, plus a list of its links in <name>.links."""
import os, sys
from playwright.sync_api import sync_playwright
out = sys.argv[1]; jobs = [a.split('=', 1) for a in sys.argv[2:]]
P = os.environ.get("HTTPS_PROXY")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", f"--proxy-server={P}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, locale="en-US")
    for n, u in jobs:
        try:
            pg = ctx.new_page(); r = pg.goto(u, wait_until="domcontentloaded", timeout=60000)
            try: pg.wait_for_load_state("networkidle", timeout=15000)
            except Exception: pass
            H = pg.evaluate("document.documentElement.scrollHeight")
            for y in range(0, min(H, 60000), 900): pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(60)
            t = pg.evaluate("document.body.innerText"); open(f"{out}/{n}.txt", "w").write(u + "\n\n" + t)
            links = pg.evaluate("[...document.querySelectorAll('a')].map(a=>(a.innerText||'').trim().replace(/\\s+/g,' ')+' | '+a.href).filter(x=>x.length>4)")
            open(f"{out}/{n}.links", "w").write("\n".join(links)); print(n, r.status if r else None, len(t)); pg.close()
        except Exception as e: print("FAIL", n, str(e)[:120])
    b.close()
