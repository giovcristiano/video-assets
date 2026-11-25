#!/usr/bin/env python3
"""Render one PDF page as a real capture (2880 px wide = 1440 css px) with the positions of phrases on it.
usage: pdfcap.py <jobs.json> [names...]   job = {name, pdf, page, keys:{k: phrase}}  -> real/<name>.jpg + real/<name>.json"""
import json, re, subprocess, sys, html
R = "/home/claude/agvid/"
norm = lambda s: re.sub(r"[^a-z0-9$%,.]", "", s.lower().replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"'))
def words(pdf, page):
    x = subprocess.run(["pdftotext", "-bbox-layout", "-f", str(page), "-l", str(page), pdf, "-"], capture_output=True, text=True).stdout
    pw, ph = map(float, re.search(r'<page width="([\d.]+)" height="([\d.]+)"', x).groups())
    W = []
    for line in re.findall(r"<line[^>]*>(.*?)</line>", x, re.S):
        for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', line):
            a, b, c, d = map(float, m.groups()[:4]); t = html.unescape(m.group(5))
            if 'complaint' in pdf and a < pw * 0.16 and re.fullmatch(r'\d{1,2}', t): continue
            W.append([a, b, c, d, t])
    return pw, ph, W
def find(W, phrase, sc, nth=0):
    toks = [norm(t) for t in phrase.split()]; toks = [t for t in toks if t]; ws = [norm(w[4]) for w in W]; hits = []
    for i in range(len(W)):
        if not ws[i]: continue
        j, k, ok = i, 0, True
        while k < len(toks):
            if j >= len(W): ok = False; break
            if not ws[j]: j += 1; continue
            if ws[j] == toks[k] or (k == len(toks) - 1 and ws[j].startswith(toks[k])) or (k == 0 and ws[j].endswith(toks[k])): j += 1; k += 1
            elif ws[j] + (ws[j + 1] if j + 1 < len(W) else "") == toks[k]: j += 2; k += 1
            else: ok = False; break
        if ok: hits.append((i, j))
    if len(hits) <= nth: return None
    i, j = hits[nth]; out = []
    for w in W[i:j]:
        r = [w[0] * sc, w[1] * sc, (w[2] - w[0]) * sc, (w[3] - w[1]) * sc]
        if out and abs(out[-1][1] - r[1]) < 4: o = out[-1]; o[2] = max(o[0] + o[2], r[0] + r[2]) - o[0]; o[3] = max(o[3], r[3])
        else: out.append(r)
    return [[round(v, 1) for v in r] for r in out]
J = json.load(open(sys.argv[1])); want = sys.argv[2:]
for j in J:
    if want and j["name"] not in want: continue
    pdf = R + "research/" + j["pdf"]; pw, ph, W = words(pdf, j["page"]); sc = 1440 / pw; H = round(ph * sc)
    subprocess.run(["pdftoppm", "-f", str(j["page"]), "-l", str(j["page"]), "-singlefile", "-jpeg", "-jpegopt", "quality=93", "-scale-to-x", "2880", "-scale-to-y", "-1", pdf, R + "real/" + j["name"]], check=True)
    f = {}
    for k, v in j.get("keys", {}).items():
        nth = 0
        if v[:2] in ("2:", "3:"): nth, v = int(v[0]) - 1, v[2:]
        f[k] = find(W, v, sc, nth)
    json.dump({"w": 1440, "h": H, "pdf": j["pdf"], "page": j["page"], "find": f}, open(R + f"real/{j['name']}.json", "w"))
    print(j["name"], "p", j["page"], "h", H); [print("   ", k, v) for k, v in f.items()]
