#!/usr/bin/env python3
"""Estimated sentence timings from the text alone (155 wpm), so pages can be built and checked before the narration exists.
Writes audio/tl_<clip>.json with "fake": true. align.py overwrites them with real timings."""
import json, re, sys
sys.path.insert(0, "/home/claude/gmvid/scripts")
from align import sentences
R = "/home/claude/gmvid"
for c in sys.argv[1:] or ["s1"] + [f"c{i}" for i in range(1, 10)]:
    S = sentences(open(f"{R}/audio/txt/{c}.txt").read()); t = 0.4; out = []
    for i, s in enumerate(S):
        w = len(re.findall(r"[A-Za-z0-9'’$]+", s["text"])); d = w / 2.62 + .2
        out.append({"i": i, "text": s["text"], "para": s["para"], "a": round(t, 2), "b": round(t + d, 2)}); t += d + (.62 if s["para"] else .3)
    json.dump({"clip": c, "dur": round(t + .4, 2), "fake": True, "sent": out}, open(f"{R}/audio/tl_{c}.json", "w"))
    print(c, round(t + .4, 1))
