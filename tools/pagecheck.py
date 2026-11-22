#!/usr/bin/env python3
"""pagecheck.py <root> page... : load each page, step through 12 moments, report any script error. Quick safety check before filming."""
import os, sys, importlib.util
from playwright.sync_api import sync_playwright
root, pages = sys.argv[1], sys.argv[2:]; http = os.path.exists(f"{root}/scripts/pgopen.py")
with sync_playwright() as p:
    if http:
        spec = importlib.util.spec_from_file_location("pgopen", f"{root}/scripts/pgopen.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.ensure()
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", "--force-device-scale-factor=1"] + (["--no-proxy-server"] if http else ["--allow-file-access-from-files"]))
    ctx = b.new_context(viewport={"width": 1920, "height": 1080}, timezone_id="Australia/Melbourne", locale="en-AU")
    for page in pages:
        pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:160])); pg.on("console", lambda m: errs.append("console: " + m.text[:160]) if m.type == "error" else None)
        pg.goto((f"http://127.0.0.1:{getattr(m,'PORT',8777)}/scripts/{page}.html" if http else f"file://{root}/scripts/{page}.html")); pg.evaluate("window.ready"); sc = pg.evaluate("window.SCENES || (typeof SC!=='undefined' ? SC.flatMap(([id,rs])=>rs.map(([a,b])=>[id,a,Math.min(b,END)])).sort((x,y)=>x[1]-y[1]) : null)"); dur = sc[-1][2]
        for i in range(12): pg.evaluate(f"setTime({dur * (i + .5) / 12})"); pg.wait_for_timeout(40)
        print(page, f"{dur:.2f}s", len(sc), "scenes", "OK" if not errs else ("ERRORS " + " | ".join(errs[:3]))); pg.close()
    b.close()
