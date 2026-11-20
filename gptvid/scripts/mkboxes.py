#!/usr/bin/env python3
"""real/*.json -> scripts/boxes.js  (BX.<capture>.<key> = list of [x,y,w,h] rects, one per text line; BX.<capture>._h = capture height)"""
import glob, json, os
R = "/home/claude/gptvid/"; out = {}
for f in sorted(glob.glob(R + "real/*.json")):
    if f.endswith(".cast.json"): continue
    J = json.load(open(f)); n = os.path.basename(f)[:-5]; o = {"_h": J.get("h") or (J.get("clip") or [0, 0, 0, 0])[3]}
    src = dict(J.get("boxes") or {}); src.update(J.get("find") or {}); src.update(J.get("ranges") or {})
    for k, v in src.items():
        if not v: continue
        o[k] = [v] if isinstance(v[0], (int, float)) else v
    out[n] = o
open(R + "scripts/boxes.js", "w").write("const BX=" + json.dumps(out) + ";\n"); print(len(out), "captures")
