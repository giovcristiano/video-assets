#!/usr/bin/env python3
"""capv.py <jobs.json> names... : like cap.py but for pages that scroll inside a box. Scrolls the anchor into view
(minus `above` px), screenshots the 1440x900 viewport, boxes are viewport coordinates."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from playwright.sync_api import sync_playwright
import importlib.util
spec = importlib.util.spec_from_file_location("capsrc", os.path.join(os.path.dirname(__file__), "cap.py"))
src = open(os.path.join(os.path.dirname(__file__), "cap.py")).read(); FIND = src.split('FIND = """', 1)[1].split('"""', 1)[0]
PROXY = os.environ.get("HTTPS_PROXY")
J = [j for j in json.load(open(sys.argv[1])) if j["name"] in sys.argv[2:]]
SCROLL = """([rx, above]) => { const re=new RegExp(rx); let el=null; for(const e of document.querySelectorAll('body *')){ if(re.test((e.textContent||'').trim()) && ![...e.children].some(c=>re.test((c.textContent||'').trim()))){el=e;break} }
  if(!el) return false; el.scrollIntoView({block:'start'}); let p=el.parentElement; while(p && p.scrollHeight<=p.clientHeight+2) p=p.parentElement; const sc=p||document.scrollingElement; sc.scrollTop-=above; return true }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2); pg = None; cur = None
    for j in J:
        if j["url"] != cur:
            pg = ctx.new_page(); pg.goto(j["url"], wait_until="domcontentloaded", timeout=60000)
            try: pg.wait_for_load_state("networkidle", timeout=20000)
            except Exception: pass
            pg.wait_for_timeout(1500); cur = j["url"]
            if j.get("click"):
                try: pg.get_by_role("button", name=j["click"]).first.click(timeout=4000); pg.wait_for_timeout(600)
                except Exception: print("   (no button)")
        ok = pg.evaluate(SCROLL, [j["at"], j.get("above", 110)]); pg.wait_for_timeout(900)
        if not ok: print("!! anchor not found", j["name"]); continue
        boxes = {}
        for k, rx in j.get("keys", {}).items():
            nth = 0
            if rx[:2] in ("2:", "3:"): nth, rx = int(rx[0]) - 1, rx[2:]
            r = pg.evaluate(FIND.replace("return hits.length?hits[0]:null;", f"return hits.length>{nth}?hits[{nth}]:null;"), [rx, 0, 900])
            boxes[k] = None if not r else [[round(c[0], 1), round(c[1], 1), round(c[2], 1), round(c[3], 1)] for c in r]
        pg.screenshot(path=f"real/{j['name']}.jpg", type="jpeg", quality=93)
        json.dump({"w": 1440, "h": 900, "y0": 0, "url": j["url"], "boxes": boxes}, open(f"real/{j['name']}.json", "w"))
        print(j["name"]); [print("   ", k, v) for k, v in boxes.items()]
    b.close()
