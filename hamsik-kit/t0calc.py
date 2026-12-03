"""Compute goal clip starts (GOALS in script.py) from timeline.json and write them into script.py's T.. line."""
import json, re, unicodedata
from script import GOALS
t = json.load(open("timeline.json")); L = t["lines"]; H = t["holds"]
def norm(w): return re.sub(r"[^a-z0-9']", "", unicodedata.normalize("NFKD", w).encode("ascii", "ignore").decode().lower())
vals = {}
for name, (li, src, goal, mode, p) in GOALS.items():
    if goal == 0.0: vals[name] = 0.0; continue
    shots = [s for s in t["shots"] if s["line"] == li and s["kind"] == "clip" and s["src"] == src]
    s = shots[-1]
    if mode == "hold":
        e = L[li]["e"]; h = [h for h in H if e - .6 <= h[0] <= e + 1.2]
        assert h, (name, "no hold"); hs = h[0][0]; t0 = goal - (hs + p - s["s"])
    else:
        w = [x for x in L[li]["words"] if x[0] == norm(p)][0]; t0 = goal - (w[1] + .3 - s["s"])
    vals[name] = round(t0, 2); print(name, "line", li, src, "shot", round(s["s"], 2), "-", round(s["e"], 2), "t0", round(t0, 2), "src end", round(t0 + s["e"] - s["s"], 2))
src = open("script.py").read(); names = list(GOALS)
line = ", ".join(names) + " = " + ", ".join(str(vals[n]) for n in names)
src, n = re.subn(r"^T1, T\w+.*= .*$", line, src, count=1, flags=re.M); assert n == 1; open("script.py", "w").write(src)
