#!/usr/bin/env python3
"""scmid.py <page> : print scene midpoints (and 0.75 points for long scenes) of a built page"""
import sys; sys.path.insert(0, "/home/claude/flvid/scripts"); import pgopen
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b, pg = pgopen.open_page(p, sys.argv[1]); pg.wait_for_function("window.ready!==undefined"); pg.evaluate("window.ready")
    S = pg.evaluate("SCENES"); b.close()
ts = []
for n, a, e in S:
    d = e - a
    if d > 7: ts += [a + d * .4, a + d * .85]
    else: ts.append(a + d * .6)
print(" ".join(f"{t:.2f}" for t in ts))
