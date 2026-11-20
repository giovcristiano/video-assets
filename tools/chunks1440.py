#!/usr/bin/env python3
"""chunks1440.py <root> <page> [workers] [dur]  -> <root>/scenes1440/<page>_NNN.mp4 (20 s chunks) + <root>/concat1440_<page>.txt"""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
R, page = sys.argv[1], sys.argv[2]; workers = int(sys.argv[3]) if len(sys.argv) > 3 else 3
dur = float(sys.argv[4]) if len(sys.argv) > 4 else float(subprocess.run(["python3", "/home/claude/tools/render1440.py", R, page, "dur"], capture_output=True, text=True).stdout.strip())
F = round(dur * 30); CH = 600; jobs = [(f"{page}_{k:03d}", f0 / 30, min(F, f0 + CH) / 30) for k, f0 in enumerate(range(0, F, CH))]
def run(j):
    r = subprocess.run(["python3", "/home/claude/tools/render1440.py", R, page, "scene", j[0], repr(j[1]), repr(j[2])], capture_output=True, text=True)
    return j[0], r.returncode, (r.stdout + r.stderr).strip()[-160:]
with ThreadPoolExecutor(workers) as ex:
    for n, rc, msg in ex.map(run, jobs): print(n, "ok" if rc == 0 else "FAILED " + msg, flush=True)
open(f"{R}/concat1440_{page}.txt", "w").write("".join(f"file 'scenes1440/{page}_{k:03d}.mp4'\n" for k in range(len(jobs))))
print(page, dur, "s,", F, "frames")
