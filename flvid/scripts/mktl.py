#!/usr/bin/env python3
"""Build scripts/tl.js + audio/pages.json from audio/tl_<clip>.json (one page per clip)."""
import json
R = "/home/claude/flvid"; order = ["s1", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12", "c13"]; TL = {}; pages = []; off = 0.0
for c in order:
    T = json.load(open(f"{R}/audio/tl_{c}.json")); dur = round(T["dur"] * 30) / 30
    TL[c] = {"dur": dur, "segs": {c: {"off": 0, "s": [[s["a"], s["b"], s["text"]] for s in T["sent"]]}}}
    pages.append({"page": c, "off": off, "dur": dur, "segs": [{"clip": c, "off": 0}]}); off += dur
open(f"{R}/scripts/tl.js", "w").write("const TL=" + json.dumps(TL) + ";\n"); json.dump(pages, open(f"{R}/audio/pages.json", "w"))
print("total", round(off, 2), "s =", f"{int(off//60)}:{off%60:05.2f}"); [print(" ", p["page"], round(p["off"], 2), round(p["dur"], 2)) for p in pages]
