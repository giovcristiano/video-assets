#!/usr/bin/env python3
"""appshot.py <outdir> -> quick looks at the habit app (desktop, phone, first version, mid-animation)."""
import sys, subprocess, time, datetime
from playwright.sync_api import sync_playwright
OUT=sys.argv[1]; R="/home/claude/appvid"; U="http://127.0.0.1:8766/tally.html"
ms=lambda y,mo,d,h,mi=0:int(datetime.datetime(y,mo,d,h,mi,tzinfo=datetime.timezone.utc).timestamp()*1000)
T=ms(2026,11,20,4)
SHIM="(() => { const T=%d, RD=Date; class D extends RD { constructor(...a){ if(a.length) super(...a); else super(T); } static now(){ return T; } } window.Date=D; })()"%T
SEED="""(() => { if (localStorage.getItem('tally.v1')) return; const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return key(d)}; const mk=(name,days)=>({id:name,name,done:Object.fromEntries(days.map(n=>[ago(n),true]))}); const r=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  localStorage.setItem('tally.v1', JSON.stringify([mk('Walk 20 minutes',r(1,12)),mk('Read 10 pages',r(0,5)),mk('No phone before 9am',[0,1,2,4,5]),mk('Stretch',r(0,30)),mk('Write one page',r(1,3))])); })()"""
srv=subprocess.Popen(["python3","-m","http.server","8766","--directory",R+"/app"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--hide-scrollbars","--force-color-profile=srgb","--no-proxy-server"])
        def ctx(vw,vh,seed=True):
            c=b.new_context(viewport={"width":vw,"height":vh},device_scale_factor=1,timezone_id="Australia/Melbourne",locale="en-AU")
            c.add_init_script(SHIM)
            if seed: c.add_init_script(SEED)
            pg=c.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("dialog",lambda d:d.accept()); return c,pg,errs
        c,pg,errs=ctx(1440,810); pg.goto(U+"?film=1"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(500); pg.screenshot(path=OUT+"/desk.png")
        pg.query_selector_all(".tick")[0].click(); 
        for i,w in enumerate([90,130,160,220,400]): pg.wait_for_timeout(w); pg.screenshot(path=OUT+f"/tick_{i}.png")
        pg.wait_for_timeout(1500); pg.screenshot(path=OUT+"/desk_after.png")
        pg.query_selector_all(".tick")[4].click()
        for i,w in enumerate([420,200,220]): pg.wait_for_timeout(w); pg.screenshot(path=OUT+f"/cheer_{i}.png")
        print("desk errs",errs); c.close()
        c,pg,errs=ctx(390,844); pg.goto(U+"?film=1"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(500); pg.screenshot(path=OUT+"/phone.png"); print("phone errs",errs); c.close()
        c,pg,errs=ctx(1440,810,False); pg.goto(U+"?v=1&film=1"); pg.evaluate("document.fonts.ready")
        for n in ("Walk 20 minutes","Read 10 pages"): pg.fill("#new",n); pg.click("form button"); pg.wait_for_timeout(700)
        pg.query_selector_all(".tick")[0].click(); pg.wait_for_timeout(900); pg.screenshot(path=OUT+"/v1.png"); print("v1 errs",errs); c.close()
        b.close()
finally: srv.terminate()
