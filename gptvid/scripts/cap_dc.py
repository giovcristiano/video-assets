#!/usr/bin/env python3
"""Capture a post as a news article embeds it (publisher's own fallback text; requests to the post's host are not made).
usage: cap_dc.py <name> <url> <regex inside the blockquote> <above> <clip_h> key=regex ..."""
import json, os, re, sys
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
name, url, rx, above, clip_h = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
ranges = dict(a.split("=", 1) for a in sys.argv[6:])
BLOCK = re.compile(r"(^|\.)(twitter\.com|x\.com|twimg\.com|t\.co)$")
RECTS = """([sel, rx]) => { const best=document.querySelector(sel); const re=new RegExp(rx); const nodes=[]; const w=document.createTreeWalker(best, NodeFilter.SHOW_TEXT); let n; let txt='';
  while((n=w.nextNode())){ nodes.push([n, txt.length]); txt+=n.textContent; }
  const m = re.exec(txt); if(!m) return null; const a=m.index, b=a+m[0].length; const r=document.createRange();
  const at = i => { for(let k=nodes.length-1;k>=0;k--){ if(nodes[k][1]<=i) return [nodes[k][0], i-nodes[k][1]]; } };
  const [n1,o1]=at(a), [n2,o2]=at(b-1); r.setStart(n1,o1); r.setEnd(n2,o2+1);
  const out=[]; for(const c of r.getClientRects()){ if(c.width<2) continue; const last=out[out.length-1];
    if(last && Math.abs(last[1]-(c.y+scrollY))<6){ last[2]=Math.max(last[0]+last[2], c.x+c.width)-last[0]; last[3]=Math.max(last[3],c.height); } else out.push([c.x, c.y+scrollY, c.width, c.height]); }
  return out; }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2, color_scheme="light")
    from urllib.parse import urlparse
    ctx.route("**/*", lambda r: r.abort() if BLOCK.search(urlparse(r.request.url).hostname or "") else r.continue_())
    pg = ctx.new_page(); pg.goto(url, wait_until="domcontentloaded", timeout=60000)
    try: pg.wait_for_load_state("networkidle", timeout=20000)
    except Exception: pass
    H = pg.evaluate("document.documentElement.scrollHeight")
    for y in range(0, H, 700): pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(120)
    pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(900)
    idx = pg.evaluate("(rx) => { const re=new RegExp(rx); const q=[...document.querySelectorAll('blockquote')]; const i=q.findIndex(e=>re.test(e.textContent)); if(i>=0) q[i].setAttribute('data-cap','1'); return i; }", rx)
    if idx < 0: sys.exit("no blockquote matches")
    bb = pg.evaluate("() => { const r=document.querySelector('[data-cap]').getBoundingClientRect(); return [r.x, r.y+scrollY, r.width, r.height]; }")
    y0 = max(0, bb[1] - above)
    boxes = {"bq": [round(bb[0], 1), round(bb[1] - y0, 1), round(bb[2], 1), round(bb[3], 1)]}
    for k, r in ranges.items():
        rs = pg.evaluate(RECTS, ["[data-cap]", r]); boxes[k] = None if not rs else [[round(c[0], 1), round(c[1] - y0, 1), round(c[2], 1), round(c[3], 1)] for c in rs]
    pg.screenshot(path=f"real/{name}.jpg", type="jpeg", quality=93, full_page=True, clip={"x": 0, "y": y0, "width": 1440, "height": clip_h})
    json.dump({"w": 1440, "h": clip_h, "url": url, "boxes": boxes}, open(f"real/{name}.json", "w"))
    print(name, y0); [print("   ", k, v) for k, v in boxes.items()]
    b.close()
