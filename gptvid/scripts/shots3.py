#!/usr/bin/env python3
"""Capture regions of real public docs pages at 2x with the on-page positions of things the video points at.
usage: shots3.py <jobs.json> [names...]   job = {name,url,anchor,clip_h,above?,find:{key:selector}}"""
import json, os, sys
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
HIDE = """() => { for (const el of document.querySelectorAll('textarea,input')) { if ((el.placeholder||'').startsWith('Ask a question')) {
  let p = el; while (p && p !== document.body) { const s = getComputedStyle(p); if (s.position === 'fixed' || s.position === 'sticky') { p.style.display='none'; break; } p = p.parentElement; } } } }"""
JOBS = json.load(open(sys.argv[1])); want = sys.argv[2:]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2, color_scheme="light")
    pages = {}
    for j in JOBS:
        if want and j["name"] not in want: continue
        pg = pages.get(j["url"])
        if not pg:
            pg = ctx.new_page(); pg.goto(j["url"], wait_until="domcontentloaded", timeout=60000)
            try: pg.wait_for_load_state("networkidle", timeout=20000)
            except Exception: pass
            H = pg.evaluate("document.documentElement.scrollHeight")
            for y in range(0, H, 700): pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(120)   # let lazy images load
            pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(900); pg.evaluate(HIDE); pages[j["url"]] = pg
        if j.get("css"): pg.add_style_tag(content=j["css"]); pg.wait_for_timeout(400)      # e.g. wrap long code lines instead of clipping them
        sy = lambda: pg.evaluate("window.scrollY")
        def box(sel, nth=0):
            try:
                bb = pg.locator(sel).nth(nth).bounding_box(timeout=2500)
                return None if not bb else [round(bb["x"], 1), round(bb["y"] + sy(), 1), round(bb["width"], 1), round(bb["height"], 1)]
            except Exception:
                return None
        a = box(j["anchor"])
        if not a: print("!! anchor not found:", j["name"]); continue
        x, y, w, h = 0, max(0, a[1] - j.get("above", 90)), 1440, j["clip_h"]
        boxes = {}
        for k, sel in j["find"].items():
            bb = box(sel); boxes[k] = None if not bb else [bb[0] - x, round(bb[1] - y, 1), bb[2], bb[3]]
        for k, rx in j.get("ranges", {}).items():      # boxes of a phrase on the page (one per line it spans)
            rects = pg.evaluate("""(rx) => { const re=new RegExp(rx); let best=null;
              for(const el of document.querySelectorAll('body *')){ const t=el.textContent; if(re.test(t) && (!best || t.length<best.textContent.length)) best=el; }
              if(!best) return null; const nodes=[]; const w=document.createTreeWalker(best, NodeFilter.SHOW_TEXT); let n; let txt='';
              while((n=w.nextNode())){ nodes.push([n, txt.length]); txt+=n.textContent; }
              const m = re.exec(txt); if(!m) return null; const a=m.index, b=a+m[0].length; const r=document.createRange();
              const at = i => { for(let k=nodes.length-1;k>=0;k--){ if(nodes[k][1]<=i) return [nodes[k][0], i-nodes[k][1]]; } };
              const [n1,o1]=at(a), [n2,o2]=at(b-1); r.setStart(n1,o1); r.setEnd(n2,o2+1);
              const out=[]; for(const c of r.getClientRects()){ if(c.width<2) continue; const last=out[out.length-1];
                if(last && Math.abs(last[1]-(c.y+scrollY))<6){ last[2]=Math.max(last[0]+last[2], c.x+c.width)-last[0]; last[3]=Math.max(last[3],c.height); } else out.push([c.x, c.y+scrollY, c.width, c.height]); }
              return out; }""", rx)
            boxes[k] = None if not rects else [[round(r[0] - x, 1), round(r[1] - y, 1), round(r[2], 1), round(r[3], 1)] for r in rects]
        pg.screenshot(path=f"real/{j['name']}.jpg", type="jpeg", quality=93, full_page=True, clip={"x": x, "y": y, "width": w, "height": h})
        json.dump({"w": w, "h": h, "url": j["url"], "boxes": boxes}, open(f"real/{j['name']}.json", "w"))
        print(j["name"], (x, y, w, h)); [print("   ", k, v) for k, v in boxes.items()]
    b.close()
