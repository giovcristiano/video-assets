"""Search Wikimedia Commons for freely licensed photos and make contact sheets.
usage: python commons.py search queries.json   -> cand/<key>/NN.jpg + cand/<key>.json + sheets/<key>.jpg
       python commons.py get picks.json        -> photos/<key>.jpg (full res) + photos.json (credits)
"""
import json, os, sys, re, html, io, time
import requests
from PIL import Image, ImageDraw, ImageFont

API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "UA-doc-research/1.0 (video documentary photo credits)"}
OK_LIC = re.compile(r"^(cc0|public domain|pd|cc by(-sa)? ?\d|cc-by(-sa)?-\d)", re.I)


def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


def search(q, n=24):
    r = requests.get(API, headers=UA, params=dict(
        action="query", format="json", generator="search", gsrsearch=f"{q} filetype:bitmap",
        gsrnamespace=6, gsrlimit=n, prop="imageinfo", iiprop="url|size|extmetadata|mime",
        iiurlwidth=480), timeout=60).json()
    out = []
    for p in sorted(r.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0)):
        ii = p["imageinfo"][0]
        md = ii.get("extmetadata", {})
        lic = strip(md.get("LicenseShortName", {}).get("value"))
        if not OK_LIC.match(lic) or ii["width"] < 1600 or ii["mime"] != "image/jpeg":
            continue
        out.append(dict(title=p["title"], url=ii["url"], thumb=ii["thumburl"], w=ii["width"], h=ii["height"],
                        lic=lic, artist=strip(md.get("Artist", {}).get("value"))[:80],
                        page=ii.get("descriptionurl")))
    return out


def sheet(key, cands):
    os.makedirs("sheets", exist_ok=True)
    W, H = 480, 300
    cols = 4
    rows = (len(cands) + cols - 1) // cols or 1
    im = Image.new("RGB", (W * cols, H * rows), "black")
    d = ImageDraw.Draw(im)
    for i, c in enumerate(cands):
        try:
            t = Image.open(io.BytesIO(requests.get(c["thumb"], headers=UA, timeout=60).content)).convert("RGB")
            t.thumbnail((W, H - 20))
            im.paste(t, ((i % cols) * W, (i // cols) * H))
        except Exception as e:
            pass
        d.rectangle([(i % cols) * W, (i // cols) * H, (i % cols) * W + 60, (i // cols) * H + 22], fill="black")
        d.text(((i % cols) * W + 4, (i // cols) * H + 4), f"{i} {c['w']}", fill="yellow")
    im.save(f"sheets/{key}.jpg", quality=80)


if __name__ == "__main__":
    mode, fn = sys.argv[1], sys.argv[2]
    if mode == "search":
        qs = json.load(open(fn))
        os.makedirs("cand", exist_ok=True)
        for key, q in qs.items():
            c = search(q)[:16]
            json.dump(c, open(f"cand/{key}.json", "w"), indent=1)
            sheet(key, c)
            print(key, len(c))
            time.sleep(0.5)
    elif mode == "get":
        picks = json.load(open(fn))  # key -> [candkey, index]
        os.makedirs("photos", exist_ok=True)
        meta = {}
        for key, (ck, i) in picks.items():
            c = json.load(open(f"cand/{ck}.json"))[i]
            p = f"photos/{key}.jpg"
            if not os.path.exists(p):
                urls = [c["thumb"].replace("/480px-", "/3840px-") if c["w"] > 3840 else c["url"], c["url"]]
                im = None
                for attempt in range(8):
                    r = requests.get(urls[attempt % 2], headers=UA, timeout=120)
                    if r.ok and r.headers.get("content-type", "").startswith("image"):
                        im = Image.open(io.BytesIO(r.content)).convert("RGB")
                        break
                    print("  retry", r.status_code, file=sys.stderr)
                    time.sleep(5 + attempt * 5)
                if im.width > 3840:
                    im = im.resize((3840, round(im.height * 3840 / im.width)), Image.LANCZOS)
                im.save(p, quality=94)
                time.sleep(0.5)
            meta[key] = c
            print(key, c["title"], c["lic"], c["artist"])
        json.dump(meta, open("photos.json", "w"), indent=1)
