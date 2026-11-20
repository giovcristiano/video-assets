#!/usr/bin/env python3
"""Film a whole page in 20 s chunks with N parallel workers.  chunks.py <page> [workers] [from_s to_s]   -> scenes/<page>_NNN.mp4 + concat list"""
import subprocess, sys, json, os
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
R = "/home/claude/gptvid"; page = sys.argv[1]; workers = int(sys.argv[2]) if len(sys.argv) > 2 else 3
lo, hi = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (None, None)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.goto(f"file://{R}/scripts/{page}.html"); pg.evaluate("window.ready"); dur = pg.evaluate("DUR"); b.close()
F = round(dur * 30); CH = 600; jobs = []
for k, f0 in enumerate(range(0, F, CH)):
    f1 = min(F, f0 + CH)
    if lo is not None and (f1 / 30 <= lo or f0 / 30 >= hi): continue
    jobs.append((f"{page}_{k:03d}", f0 / 30, f1 / 30))
def run(j):
    r = subprocess.run(["python3", f"{R}/scripts/render.py", page, "scene", j[0], repr(j[1]), repr(j[2])], capture_output=True, text=True)
    return j[0], r.returncode, (r.stdout + r.stderr).strip()[-120:]
with ThreadPoolExecutor(workers) as ex:
    for n, rc, msg in ex.map(run, jobs): print(n, "ok" if rc == 0 else "FAILED " + msg, flush=True)
open(f"{R}/concat_{page}.txt", "w").write("".join(f"file 'scenes/{page}_{k:03d}.mp4'\n" for k in range((F + CH - 1) // CH)))
print(page, dur, "s,", F, "frames")
