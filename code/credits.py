"""python credits.py <dir> <title> : photo_credits.txt for photos actually used in the plan"""
import json, sys, os, importlib, re
d, title = sys.argv[1], sys.argv[2]
os.chdir(d); sys.path.insert(0, d)
src = open("render.py").read()
used = set()
from script import SH
pools = {}
m = re.search(r"POOL = (\{.*?\n\})", src, re.S)
if m: pools = eval(m.group(1))
for sid, keys, _ in SH:
    for k in keys:
        if k.startswith("GFX:"): continue
        used.update(pools.get(k, [k]))
used.update(re.findall(r"p='([a-z0-9_]+)'", src))
meta = json.load(open("photos.json"))
lines = [f"{title} - photo credits (Wikimedia Commons)", ""]
for k in sorted(used):
    if k not in meta or not os.path.exists(f"photos/{k}.jpg"): continue
    c = meta[k]
    lines.append(f"{c['title'].replace('File:', '')} - {c['artist'] or 'unknown'} - {c['lic']} - {c['page']}")
open("photo_credits.txt", "w").write("\n".join(lines) + "\n"); print(len(lines) - 2, "credits")
