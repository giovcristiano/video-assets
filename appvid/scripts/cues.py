#!/usr/bin/env python3
"""cues.py <page>... -> audio/cues_<page>.json  {dur, cues:[[kind,t,param]], scenes}"""
import json, sys
from playwright.sync_api import sync_playwright
R = "/home/claude/appvid"; sys.path.insert(0, R + "/scripts"); import pgopen
with sync_playwright() as p:
    for page in sys.argv[1:]:
        errs = []; b, pg = pgopen.open_page(p, page, errs); pg.wait_for_timeout(400)
        if errs: print(page, "PAGE ERROR:", errs[0][:400]); b.close(); continue
        pg.evaluate("window.ready"); J = {"dur": pg.evaluate("DUR"), "cues": pg.evaluate("window.CUES"), "scenes": pg.evaluate("window.SCENES")}
        json.dump(J, open(f"{R}/audio/cues_{page}.json", "w")); print(page, round(J["dur"], 2), len(J["cues"]), "cues;", " ".join(f"{s[0]}@{s[1]:.1f}" for s in J["scenes"])); b.close()
