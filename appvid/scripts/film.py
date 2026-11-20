#!/usr/bin/env python3
"""Film the real example app at each step of its build (real screenshots, fixed clock). -> real/f_<name>.jpg + real/film.json (element boxes)"""
import json, subprocess, time
from playwright.sync_api import sync_playwright
R = "/home/claude/appvid"; U = "http://127.0.0.1:8765/tally.html"
PM3 = 1795147200000 + 0      # placeholder, replaced below
import datetime
ms = lambda y, mo, d, h, mi=0: int(datetime.datetime(y, mo, d, h, mi, tzinfo=datetime.timezone.utc).timestamp() * 1000)
T_3PM, T_8AM = ms(2026, 11, 20, 4), ms(2026, 11, 19, 21)       # 3 pm and 8 am Friday 20 Nov in Melbourne
SHIM = "(() => { const T=%d, RD=Date; class D extends RD { constructor(...a){ if(a.length) super(...a); else super(T); } static now(){ return T; } } window.Date=D; })()"
SEED = """(() => { if (localStorage.getItem('tally.v1')) return; const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return key(d)}; const mk=(name,days)=>({id:name,name,done:Object.fromEntries(days.map(n=>[ago(n),true]))}); const r=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  localStorage.setItem('tally.v1', JSON.stringify([mk('Walk 20 minutes',r(0,12)),mk('Read 10 pages',r(0,5)),mk('No phone before 9am',[0,1,2,4,5]),mk('Stretch',r(0,30)),mk('Write one page',r(1,3))])); })()"""
srv = subprocess.Popen(["python3", "-m", "http.server", "8765", "--directory", f"{R}/app"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
out = {}
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", "--force-color-profile=srgb", "--no-proxy-server"])
        def ctx(t, seed=False, vw=1440, vh=810):
            c = b.new_context(viewport={"width": vw, "height": vh}, device_scale_factor=2, timezone_id="Australia/Melbourne", locale="en-AU", color_scheme="dark")
            c.add_init_script(SHIM % t)
            if seed: c.add_init_script(SEED)
            pg = c.new_page(); pg.on("dialog", lambda d: d.accept()); return c, pg
        def bb(e): r = e.bounding_box(); return [round(v, 1) for v in (r["x"], r["y"], r["width"], r["height"])] if r else None
        def snap(pg, n):
            pg.mouse.move(3, 3); pg.wait_for_timeout(650); pg.screenshot(path=f"{R}/real/f_{n}.jpg", type="jpeg", quality=95)
            out[n] = {"ticks": [bb(e) for e in pg.query_selector_all(".tick")], "dels": [bb(e) for e in pg.query_selector_all(".del") if e.is_visible()], "input": bb(pg.query_selector("#new")), "add": bb(pg.query_selector("form button")), "dots": [bb(e) for e in pg.query_selector_all(".habit:first-child .dots i") if e.is_visible()], "streaks": [bb(e) for e in pg.query_selector_all(".streak .n")], "rows": [bb(e) for e in pg.query_selector_all(".habit")], "names": [bb(e) for e in pg.query_selector_all(".name")], "ring": bb(pg.query_selector(".ring")) if pg.query_selector(".ring") and pg.query_selector(".ring").is_visible() else None, "form": bb(pg.query_selector("form"))}
        def add(pg, name): pg.fill("#new", name); pg.click("form button"); pg.wait_for_timeout(150)
        tick = lambda pg, i: pg.query_selector_all(".tick")[i].click()
        W3 = ("Walk 20 minutes", "Read 10 pages", "Stretch"); SILLY = "Become a morning person, somehow"
        # v1: what came back from the first message, then "use it"
        c, pg = ctx(T_3PM); pg.goto(U + "?v=1"); snap(pg, "v1_0"); pg.fill("#new", W3[0]); snap(pg, "v1_1"); pg.click("form button"); snap(pg, "v1_2"); tick(pg, 0); snap(pg, "v1_3")
        pg.fill("#new", W3[1]); snap(pg, "v1_4"); pg.click("form button"); snap(pg, "v1_5"); tick(pg, 1); snap(pg, "v1_6"); tick(pg, 1)
        pg.fill("#new", SILLY); snap(pg, "v1_8"); pg.click("form button"); snap(pg, "v1_9"); pg.click("form button"); snap(pg, "v1_10")
        pg.set_viewport_size({"width": 390, "height": 844}); snap(pg, "v1_ph"); c.close()
        c, pg = ctx(T_3PM); pg.goto(U + "?v=1"); [add(pg, n) for n in W3]; tick(pg, 0); snap(pg, "v1c"); c.close()
        # v2: after the three numbered changes
        c, pg = ctx(T_3PM); pg.goto(U + "?v=2"); [add(pg, n) for n in (W3[0], W3[1], SILLY)]; tick(pg, 0); snap(pg, "v2_0"); tick(pg, 1); snap(pg, "v2_1")
        pg.query_selector_all(".del")[2].click(); snap(pg, "v2_2"); c.close()
        # the bug at 8 am, and the fix
        for tag, v in (("bug", 2), ("fix", 3)):
            c, pg = ctx(T_8AM); pg.goto(U + f"?v={v}"); [add(pg, n) for n in W3]; snap(pg, tag + "_0"); tick(pg, 0); snap(pg, tag + "_1"); c.close()
        # forgetting (v3) and remembering (v4)
        for tag, v in (("mem3", 3), ("mem4", 4)):
            c, pg = ctx(T_3PM); pg.goto(U + f"?v={v}"); [add(pg, n) for n in W3]; tick(pg, 0); tick(pg, 1); snap(pg, tag + "_0"); pg.reload(); snap(pg, tag + "_1")
            if v == 4: pg.set_viewport_size({"width": 390, "height": 844}); snap(pg, "ph4")
            c.close()
        # the finished app on three screen sizes (demo data)
        for tag, vw, vh in (("dev_phone", 390, 844), ("dev_tab", 820, 1100), ("dev_lap", 1440, 810)):
            c, pg = ctx(T_3PM, True, vw, vh); pg.goto(U); snap(pg, tag); c.close()
        b.close()
finally:
    srv.terminate()
json.dump(out, open(f"{R}/real/film.json", "w"), indent=0); open(f"{R}/scripts/film.js", "w").write("const FM=" + json.dumps(out) + ";\n"); print(len(out), "frames")
