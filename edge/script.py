"""Parse the Solar System script files into segments with chapter and scene.
Format: '## Chapter' starts a chapter, '@name' switches the scene for the next segments,
blank lines separate segments (one paragraph = one segment)."""
import re, json, glob, os
HERE = os.path.dirname(os.path.abspath(__file__))
FILES = sorted(glob.glob(os.path.join(HERE, "script_[0-9].txt")))

def parse():
    segs, chapter, scene, buf = [], None, None, []
    def flush():
        if buf:
            segs.append({"chapter": chapter, "scene": scene, "text": " ".join(buf).strip()})
            buf.clear()
    for f in FILES:
        for line in open(f, encoding="utf-8"):
            s = line.strip()
            if not s:
                flush(); continue
            if s.startswith("## "):
                flush(); chapter = s[3:].strip(); continue
            if s.startswith("@"):
                flush(); scene = s[1:].strip(); continue
            buf.append(s)
        flush()
    for i, g in enumerate(segs):
        g["i"] = i
        g["sentences"] = split_sentences(g["text"])
    return segs

def split_sentences(t):
    # split after . ? ! when followed by space + capital letter
    parts = re.split(r'(?<=[.?!])\s+(?=[A-Z])', t)
    return [p.strip() for p in parts if p.strip()]

def parts(segs, limit=9700):
    """Group consecutive segments into TTS parts under `limit` characters (joined with blank lines)."""
    out, cur, n = [], [], 0
    for g in segs:
        L = len(g["text"]) + (2 if cur else 0)
        if cur and n + L > limit:
            out.append(cur); cur, n = [], 0; L = len(g["text"])
        cur.append(g["i"]); n += L
    if cur: out.append(cur)
    return out

if __name__ == "__main__":
    segs = parse()
    words = sum(len(g["text"].split()) for g in segs)
    chars = sum(len(g["text"]) for g in segs)
    sents = sum(len(g["sentences"]) for g in segs)
    print(f"segments {len(segs)}  words {words}  chars {chars}  sentences {sents}")
    import collections
    ch = collections.OrderedDict()
    for g in segs:
        ch.setdefault(g["chapter"], [0, 0]); ch[g["chapter"]][0] += 1; ch[g["chapter"]][1] += len(g["text"].split())
    for k, v in ch.items(): print(f"  {k:32s} {v[0]:3d} segs {v[1]:6d} words")
    wl = [len(g["text"].split()) for g in segs]
    print("words per segment min/max/mean", min(wl), max(wl), sum(wl) / len(wl))
    P = parts(segs)
    for j, p in enumerate(P):
        txt = "\n\n".join(segs[i]["text"] for i in p)
        print(f"part {j+1}: segs {p[0]}-{p[-1]} chars {len(txt)}")
    bad = [(g["i"], m) for g in segs for m in re.findall(r"[0-9%$&/]|\b(color|center|meter|liter|gray|favorite|organize|traveled|realize)\b", g["text"])]
    print("suspicious:", bad[:20])
    scenes = []
    for g in segs:
        if not scenes or scenes[-1] != g["scene"]: scenes.append(g["scene"])
    print("scene runs", len(scenes), "unique", len(set(scenes)))
    json.dump({"segments": segs, "parts": P}, open(os.path.join(HERE, "script.json"), "w"), indent=1)
