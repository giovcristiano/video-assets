#!/usr/bin/env python3
"""Real screenshots of the real example app (app/<file>.html) in a sequence of states. -> real/app_*.jpg + real/app.json (tick button boxes)"""
import json, sys
from playwright.sync_api import sync_playwright
R = "/home/claude/appvid"; FILE = sys.argv[1] if len(sys.argv) > 1 else "tally.html"
SEED = """(() => { if (localStorage.getItem('tally.v1')) return; const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return key(d)}; const mk=(name,days)=>({id:name,name,done:Object.fromEntries(days.map(n=>[ago(n),true]))}); const r=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  localStorage.setItem('tally.v1', JSON.stringify([mk('Walk 20 minutes',r(1,12)),mk('Read 10 pages',r(0,5)),mk('No phone before 9am',[0,1,2,4,5]),mk('Stretch',r(0,30)),mk('Write one page',r(1,3))])); })()"""
out = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", "--force-color-profile=srgb"])
    def shots(tag, vw, vh, dpr, steps):
        ctx = b.new_context(viewport={"width": vw, "height": vh}, device_scale_factor=dpr, timezone_id="Australia/Melbourne", locale="en-AU", color_scheme="dark"); ctx.add_init_script(SEED)
        pg = ctx.new_page(); pg.goto(f"file://{R}/app/{FILE}"); pg.wait_for_timeout(900)
        def snap(n):
            pg.screenshot(path=f"{R}/real/app_{tag}_{n}.jpg", type="jpeg", quality=95)
            out[f"{tag}_{n}"] = {"ticks": [[round(v, 1) for v in (bb["x"], bb["y"], bb["width"], bb["height"])] for bb in (e.bounding_box() for e in pg.query_selector_all(".tick"))], "count": pg.inner_text("#count") if pg.query_selector("#count") else ""}
        snap("a")
        for n, i in steps:
            pg.query_selector_all(".tick")[i].click(); pg.mouse.move(5, 5); pg.wait_for_timeout(900); snap(n)
        pg.reload(); pg.wait_for_timeout(700); snap("reload"); ctx.close()
    shots("desk", 1440, 810, 2, [("b", 0), ("c", 4)])
    shots("phone", 390, 844, 3, [("b", 0)])
    b.close()
json.dump(out, open(f"{R}/real/app.json", "w"), indent=1); print({k: v["count"] for k, v in out.items()})
