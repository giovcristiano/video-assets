#!/usr/bin/env python3
"""cues.py <page>... -> audio/cues_<page>.json  {dur, cues:[[kind,t,param]], scenes}"""
import json, sys
from playwright.sync_api import sync_playwright
R = "/home/claude/appvid"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 1920, "height": 1080})
    for page in sys.argv[1:]:
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"file://{R}/scripts/{page}.html"); pg.wait_for_timeout(300)
        if errs: print(page, "PAGE ERROR:", errs[0][:300]); continue
        pg.evaluate("window.ready"); J = {"dur": pg.evaluate("DUR"), "cues": pg.evaluate("window.CUES"), "scenes": pg.evaluate("window.SCENES")}
        json.dump(J, open(f"{R}/audio/cues_{page}.json", "w")); print(page, J["dur"], len(J["cues"]), "cues;", " ".join(f"{s[0]}@{s[1]:.1f}" for s in J["scenes"]))
    b.close()
