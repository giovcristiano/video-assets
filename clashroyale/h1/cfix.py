"""Fetch the Commons photographs still missing at the standard 1920 px thumbnail (28 Nov 2026: the project client name was throttled), with credits."""
import sys, json, re, subprocess, urllib.parse, os
sys.path.insert(0, "h1"); import commons as C
C.UA = "FilmResearchBot/1.0 (low volume)"
rows = [l.strip().split("|", 1) for l in open("h1/commons_list.txt") if "|" in l]
rows = [(k, t) for k, t in rows if not (os.path.exists(f"dl_photos/{k}.jpg") and os.path.getsize(f"dl_photos/{k}.jpg") > 20000)]
P = json.load(open("h1/photos.json"))
for pg in [pg for i in range(0, len(rows), 40) for pg in C.info([t for _, t in rows[i:i + 40]])]:
    m_ = [k for k, t in rows if t.replace("_", " ") == pg["title"]]
    if not m_ or "imageinfo" not in pg: print("NOT FOUND", pg.get("title")); continue
    k = m_[0]; ii = pg["imageinfo"][0]; m = ii.get("extmetadata", {})
    lic = C.clean(m.get("LicenseShortName", {}).get("value")); art = C.clean(m.get("Artist", {}).get("value"))
    if not (re.search(r"(CC0|CC BY|Public domain|PD)", lic, re.I) and "NC" not in lic and "ND" not in lic): print("LICENCE", k, lic); continue
    w = 1920 if ii["width"] > 1920 else None
    url = "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(pg["title"][5:].replace(" ", "_")) + (f"?width={w}" if w else "")
    subprocess.run(["curl", "-sL", "-m", "120", "-A", C.UA, "-o", f"dl_photos/{k}.jpg", url])
    ok = open(f"dl_photos/{k}.jpg", "rb").read(3) == b"\xff\xd8\xff"
    print(k, ok, ii["width"], ii["height"], lic, art[:50])
    if ok: P[k] = dict(title=pg["title"], credit=f"{art} · {lic}" if art else lic, licence=lic, artist=art, url="https://commons.wikimedia.org/wiki/" + urllib.parse.quote(pg["title"].replace(" ", "_")), date=C.clean(m.get("DateTimeOriginal", {}).get("value"))[:20], src="commons")
    else: os.remove(f"dl_photos/{k}.jpg")
json.dump(P, open("h1/photos.json", "w"), indent=1)
