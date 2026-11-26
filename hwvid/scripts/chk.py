#!/usr/bin/env python3
"""chk.py <page>: open a built page, print JS errors and scene list."""
import sys; sys.path.insert(0, "/home/claude/hwvid/scripts"); import pgopen
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    errs = []; b, pg = pgopen.open_page(p, sys.argv[1], errs); pg.wait_for_timeout(2500)
    print("errors:", errs); sc = pg.evaluate("typeof SCENES!=='undefined'?SCENES:null"); print("scenes:", sc and [(a, round(x, 1), round(y, 1)) for a, x, y in sc]); b.close()
