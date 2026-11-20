import os, sys
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    pg = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1, color_scheme="light").new_page()
    pg.goto("https://code.claude.com/docs/en/best-practices", wait_until="domcontentloaded", timeout=60000)
    try: pg.wait_for_load_state("networkidle", timeout=15000)
    except Exception: pass
    out = pg.evaluate("""() => { let best=null; for(const el of document.querySelectorAll('body *')){ const t=el.textContent; if(/be ambitious: empty/.test(t) && (!best || t.length<best.textContent.length)) best=el; }
      const r=[]; let e=best; for(let i=0;i<7&&e;i++){ const s=getComputedStyle(e); r.push([e.tagName, (e.className||'').toString().slice(0,90), s.whiteSpace, s.overflowX, s.display, Math.round(e.getBoundingClientRect().width)]); e=e.parentElement; } return r; }""")
    for o in out: print(o)
    b.close()
