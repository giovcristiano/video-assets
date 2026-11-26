#!/usr/bin/env python3
"""Capture regions of a real page at 2x (or 3x) with the positions of phrases inside each region.
usage: cap.py <jobs.json> [names...]
job = {name,url, y: <abs y> | at: <regex of text to anchor on>, above, h, keys:{k: regex}, click: <button text>, css, dpr, bq: <regex> (anchor on a blockquote)}
Requests to the post hosts are aborted so a publisher's own fallback text for embedded posts stays on the page."""
import json, os, re, sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
BLOCK = re.compile(r"(^|\.)(twitter\.com|x\.com|twimg\.com|t\.co)$")
FIND = """([rx, y0, y1]) => { const re=new RegExp(rx); const hits=[];
  for(const el of document.querySelectorAll('body *')){ if(['SCRIPT','STYLE','NOSCRIPT'].includes(el.tagName)) continue; if(el.closest('nav,aside,footer,#table-of-contents,[class*=toc],[id*=sidebar],[class*=sidebar]')) continue; const t=el.textContent; if(!t || t.length>6000 || !re.test(t)) continue;
    let deeper=false; for(const c of el.children){ if(re.test(c.textContent||'')){deeper=true;break;} } if(deeper) continue;
    const nodes=[]; const w=document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; let txt=''; while((n=w.nextNode())){ nodes.push([n, txt.length]); txt+=n.textContent; }
    const m=re.exec(txt); if(!m) continue; const a=m.index, b=a+m[0].length; const r=document.createRange();
    const at=i=>{ for(let k=nodes.length-1;k>=0;k--){ if(nodes[k][1]<=i) return [nodes[k][0], i-nodes[k][1]]; } };
    const [n1,o1]=at(a), [n2,o2]=at(b-1); r.setStart(n1,o1); r.setEnd(n2,o2+1);
    const out=[]; for(const c of r.getClientRects()){ if(c.width<2||c.height<2) continue; const last=out[out.length-1];
      if(last && Math.abs(last[1]-(c.y+scrollY))<6){ last[2]=Math.max(last[0]+last[2], c.x+c.width)-last[0]; last[3]=Math.max(last[3],c.height); } else out.push([c.x, c.y+scrollY, c.width, c.height]); }
    if(out.length && (y0===null || (out[0][1]>=y0 && out[out.length-1][1]<=y1))) hits.push(out); }
  return hits.length?hits[0]:null; }"""
EX = "if(el.closest('nav,aside,footer,#table-of-contents,[class*=toc],[id*=sidebar],[class*=sidebar]')) continue;"
JOBS = json.load(open(sys.argv[1])); want = sys.argv[2:]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctxs, pages = {}, {}
    for j in JOBS:
        if want and j["name"] not in want: continue
        try:
            dpr = j.get("dpr", 2); key = (j["url"], dpr)
            pg = pages.get(key)
            if not pg:
                ctx = ctxs.get(dpr) or b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=dpr, color_scheme=j.get("scheme", "light")); ctxs[dpr] = ctx
                ctx.route("**/*", lambda r: r.abort() if BLOCK.search(urlparse(r.request.url).hostname or "") else r.continue_())
                pg = ctx.new_page(); resp = pg.goto(j["url"], wait_until="domcontentloaded", timeout=60000)
                try: pg.wait_for_load_state("networkidle", timeout=20000)
                except Exception: pass
                if j.get("click"):
                    try: pg.get_by_role("button", name=j["click"]).first.click(timeout=4000); pg.wait_for_timeout(700)
                    except Exception as e: print("   (no button", j["click"], ")")
                H = pg.evaluate("document.documentElement.scrollHeight")
                for y in range(0, min(H, 120000), 800): pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(110 if H < 30000 else 55)
                pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(900); pages[key] = pg
                print("opened", j["url"][:70], resp.status if resp else None, "height", H)
            if j.get("css"): pg.add_style_tag(content=j["css"]); pg.wait_for_timeout(400)
            if j.get("js"): pg.evaluate(j["js"]); pg.wait_for_timeout(1200)
            F = FIND.replace(EX, "if(el.closest('nav,aside,footer')) continue;") if j.get("nofilter") else FIND
            if "y" in j: y0 = j["y"]
            else:
                r = pg.evaluate(F, [j["at"], None, None])
                if not r: print("!! anchor not found:", j["name"]); continue
                y0 = max(0, r[0][1] - j.get("above", 120))
            h = j["h"]; boxes = {}
            for k, rx in j.get("keys", {}).items():
                nth = 0
                if rx[:2] in ("2:", "3:"): nth, rx = int(rx[0]) - 1, rx[2:]
                r = pg.evaluate(F.replace("return hits.length?hits[0]:null;", f"return hits.length>{nth}?hits[{nth}]:null;"), [rx, y0, y0 + h])
                boxes[k] = None if not r else [[round(c[0], 1), round(c[1] - y0, 1), round(c[2], 1), round(c[3], 1)] for c in r]
            pg.screenshot(path=f"real/{j['name']}.jpg", type="jpeg", quality=93, full_page=True, clip={"x": 0, "y": y0, "width": 1440, "height": h})
            json.dump({"w": 1440, "h": h, "y0": y0, "url": j["url"], "boxes": boxes}, open(f"real/{j['name']}.json", "w"))
            print(j["name"], "y0", round(y0), "h", h); [print("   ", k, v) for k, v in boxes.items()]
        except Exception as e:
            print("!! failed:", j["name"], str(e)[:160])
    b.close()
