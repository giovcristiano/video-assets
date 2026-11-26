#!/usr/bin/env python3
"""faketl.py [clips] -> audio/tl_<clip>.json estimated from the text (used only until the real narration exists)."""
import sys, json, re
sys.path.insert(0, "/home/claude/abvid/scripts"); from align import sentences
R = "/home/claude/abvid"; CPS = 15.2; LEAD = 0.4
clips = sys.argv[1:] or ["s1"] + [f"c{i}" for i in range(1, 11)]
for c in clips:
    S = sentences(open(f"{R}/audio/txt/{c}.txt").read()); t = LEAD; out = []
    for j, s in enumerate(S):
        d = len(re.findall(r"[A-Za-z0-9]", s["text"])) / CPS + 0.22 * len(re.findall(r"[,;:]", s["text"])) + 0.15
        out.append({"i": j, "text": s["text"], "para": s["para"], "a": round(t, 3), "b": round(t + d, 3), "raw": [0, 0], "sil": []})
        t += d + (1.0 if s["para"] else 0.42)
    dur = t + 0.3
    json.dump({"clip": c, "dur": round(dur, 4), "lead": LEAD, "speech": 0, "added": 0, "sent": out, "cuts": [], "fake": True}, open(f"{R}/audio/tl_{c}.json", "w"))
    print(c, round(dur, 1), len(out))
