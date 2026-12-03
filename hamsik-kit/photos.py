"""Fetch every photo the shot plan uses from Wikimedia Commons, by the titles recovered from the original build.
Writes photos/<key>.jpg (1920 px wide, or 3840 with HR=1), photos.json (file, title, artist, licence, page) and photos_report.txt.
Keys whose title was lost are filled from the same Commons search the original used (marked SUBSTITUTE in the report)."""
import json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
API = "https://commons.wikimedia.org/w/api.php"
UA = "UA-doc-research/1.0 (video documentary photo credits)"
WIDTH = 3840 if os.environ.get("HR") else 1920
sys.path.insert(0, ".")
from script import KEYS

TITLES = json.load(open("photo_titles.json"))
Q = {}
for f in ("queries.json", "queries2.json", "queries3.json"): Q.update(json.load(open(f)))
Q.setdefault("ham", "Category:Marek Hamšík")


def get(url, tries=6):
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r: return r.read()
        except Exception as e:
            code = getattr(e, "code", None)
            if code == 404: raise
            time.sleep(float(os.environ.get("BACKOFF", "3")) * (1 + 3 * k))
    raise RuntimeError("failed " + url)

def api(**p):
    p.update(format="json", formatversion="2"); return json.loads(get(API + "?" + urllib.parse.urlencode(p)))

def info(titles):
    """imageinfo for up to 50 File: titles."""
    d = api(action="query", prop="imageinfo", titles="|".join(titles), iiprop="url|size|mime|extmetadata", iiurlwidth=WIDTH)
    out = {}
    for pg in d["query"].get("pages", []):
        if "imageinfo" not in pg: continue
        ii = pg["imageinfo"][0]; md = ii.get("extmetadata", {})
        def m(k): return re.sub(r"<[^>]+>", "", md.get(k, {}).get("value", "")).strip()
        out[pg["title"]] = dict(title=pg["title"][5:], url=ii["url"], thumb=ii.get("thumburl") or ii["url"], w=ii["width"], h=ii["height"],
                                mime=ii.get("mime", ""), page=ii.get("descriptionurl", ""), artist=m("Artist")[:200] or "unknown",
                                lic=m("LicenseShortName") or "see page")
    return out

def prefix_title(prefix):
    d = api(action="query", list="prefixsearch", pssearch="File:" + prefix, psnamespace=6, pslimit=20)
    hits = [x["title"] for x in d["query"]["prefixsearch"]]
    return hits[0][5:] if hits else None

def search(q, n=50):
    if q.startswith("Category:"):
        d = api(action="query", list="categorymembers", cmtitle=q, cmtype="file", cmlimit=n); return [x["title"] for x in d["query"]["categorymembers"]]
    d = api(action="query", list="search", srsearch=q + " filetype:bitmap", srnamespace=6, srlimit=n); return [x["title"] for x in d["query"]["search"]]


def main():
    os.makedirs("photos", exist_ok=True); rep = []; P = json.load(open("photos.json")) if os.path.exists("photos.json") and not os.environ.get("HR") else {}
    want = {}
    for k in KEYS:
        t = TITLES.get(k)
        if not t: continue
        full = not t.endswith("[trunc]") or re.search(r"\.(jpe?g|png|tiff?|webp|gif) \[trunc\]$", t, re.I)
        t = t.replace(" [trunc]", "")
        if not full:
            t2 = prefix_title(t); rep.append(f"{k}: title completed from prefix -> {t2}"); t = t2
        if t: want[k] = t
    used = set(want.values())
    # lost titles: take unused results of the original search for that set, in order, big enough
    for k in KEYS:
        if k in want: continue
        s = k.split(":")[0]; q = Q.get(s)
        if not q: rep.append(f"{k}: NO QUERY, skipped"); continue
        cand = [t for t in search(q) if t[5:] not in used]
        meta = {}
        for i in range(0, len(cand), 50): meta.update(info(cand[i:i + 50]))
        pick = next((meta[t]["title"] for t in cand if t in meta and meta[t]["w"] >= 1400 and meta[t]["mime"] in ("image/jpeg", "image/png")), None)
        if pick: want[k] = pick; used.add(pick); rep.append(f"{k}: SUBSTITUTE (title lost) from search '{q}' -> {pick}")
        else: rep.append(f"{k}: NOTHING FOUND for '{q}'")
    titles = ["File:" + t for t in want.values()]; meta = {}
    for i in range(0, len(titles), 40): meta.update(info(titles[i:i + 40])); time.sleep(1)
    for k, t in sorted(want.items()):
        m = meta.get("File:" + t)
        if not m: rep.append(f"{k}: NOT ON COMMONS ANY MORE: {t}"); continue
        dst = f"photos/{k.replace(':', '_')}.jpg"
        if not (os.path.exists(dst) and os.path.getsize(dst) > 20000 and k in P and P[k]["title"] == m["title"]):
            try:
                try: b = get(m["thumb"] if m["w"] > WIDTH else m["url"])
                except RuntimeError:   # original refused: ask for a slightly smaller rendered copy instead
                    u = m["url"].split("?")[0]; a, f = u.split("/commons/", 1); n = f.rsplit("/", 1)[1]
                    b = get(f"{a}/commons/thumb/{f}/{min(m['w'] - 1, 1800)}px-{n}")
                open(dst + ".part", "wb").write(b)
                im = Image.open(dst + ".part"); im = im.convert("RGB")
                if im.width > WIDTH: im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.Resampling.LANCZOS)
                im.save(dst, quality=93); os.remove(dst + ".part")
            except Exception as e:
                rep.append(f"{k}: DOWNLOAD FAILED {e}"); continue
            time.sleep(float(os.environ.get("GAP", "1.0")))
        P[k] = dict(file=os.path.abspath(dst), title=m["title"], artist=m["artist"], lic=m["lic"], page=m["page"], url=m["url"], w=m["w"], h=m["h"])
        print(k, "ok", m["w"], "x", m["h"], flush=True)
    json.dump(P, open("photos.json", "w"), indent=1)
    missing = [k for k in KEYS if k not in P]
    rep.append(f"{len(P)} of {len(KEYS)} photos ready; missing: {missing}")
    open("photos_report.txt", "w").write("\n".join(rep) + "\n"); print("\n".join(rep[-20:]))


if __name__ == "__main__":
    main()
