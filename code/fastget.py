"""python fastget.py picks.json : direct standard-size thumbnails (3840/1920) from thumb.wikimedia.org, 4 at a time."""
import json, os, sys, re, subprocess, time
from concurrent.futures import ThreadPoolExecutor
UA = "UA-doc-research/1.0 (video documentary photo credits)"
picks = json.load(open(sys.argv[1])); os.makedirs("photos", exist_ok=True)
meta = json.load(open("photos.json")) if os.path.exists("photos.json") else {}
def one(item):
    key, (ck, i) = item
    c = json.load(open(f"cand/{ck}.json"))[i]; meta[key] = c; p = f"photos/{key}.jpg"
    if os.path.exists(p) and os.path.getsize(p) > 20000: return key, "have"
    base = re.sub(r"\?.*$", "", c["thumb"])
    if c["w"] >= 3840: urls = [re.sub(r"/\d+px-", "/3840px-", base), re.sub(r"/\d+px-", "/1920px-", base)]
    elif c["w"] >= 1920: urls = [re.sub(r"/\d+px-", "/1920px-", base)]
    else: urls = [re.sub(r"/\d+px-", "/1280px-", base)]
    urls.append(c["url"])
    for k in range(4):
        for u in urls:
            r = subprocess.run(["curl", "-s", "-f", "-A", UA, "-o", p, u], timeout=180)
            if r.returncode == 0 and os.path.getsize(p) > 20000: return key, "ok"
        time.sleep(3 + 3 * k)
    return key, "FAIL"
with ThreadPoolExecutor(4) as ex:
    for key, st in ex.map(one, picks.items()): print(key, st, flush=True)
json.dump(meta, open("photos.json", "w"), indent=1)
