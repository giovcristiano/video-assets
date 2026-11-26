"""Pack the script into narration parts for ElevenLabs (eleven_v4 takes at most 5,000 characters a call).
Parts break only between sentences: sentences of one segment are joined by a space, segments by a blank line.
First the fewest parts that fit under MAX, then the smallest limit that still gives that many parts, so the
parts come out even (about 4,900 characters each) instead of 22 full ones and a short last one.
Writes partNN.txt (no trailing newline: paste each one into the speech call exactly) and parts.json
(for each part, its [segment, sentence] units), which narr.py uses to align the audio to the text.
Usage: python3 pack.py            (MAX = 4990)"""
import json, os, sys
from script import parse

HERE = os.path.dirname(os.path.abspath(__file__))
MAX = int(sys.argv[1]) if len(sys.argv) > 1 else 4990


def text_of(segs, units):
    out, prev = [], None
    for s, k in units:
        t = segs[s]["sentences"][k]
        out.append(t if prev is None else (" " if prev == s else "\n\n") + t)
        prev = s
    return "".join(out)


def greedy(segs, units, limit):
    parts, cur = [], []
    for u in units:
        if cur and len(text_of(segs, cur + [u])) > limit:
            parts.append(cur); cur = []
        cur.append(u)
    if cur:
        parts.append(cur)
    return parts


def main():
    segs = parse()
    units = [(g["i"], k) for g in segs for k in range(len(g["sentences"]))]
    longest = max(len(t) for g in segs for t in g["sentences"])
    assert longest <= MAX, f"a sentence is {longest} characters, over {MAX}"
    k = len(greedy(segs, units, MAX))
    lo, hi = longest, MAX                      # smallest limit that still packs into k parts
    while lo < hi:
        mid = (lo + hi) // 2
        if len(greedy(segs, units, mid)) <= k:
            hi = mid
        else:
            lo = mid + 1
    parts = greedy(segs, units, lo)
    for j, p in enumerate(parts):
        with open(os.path.join(HERE, f"part{j + 1:02d}.txt"), "w", encoding="utf-8") as f:
            f.write(text_of(segs, p))
    json.dump([[list(u) for u in p] for p in parts], open(os.path.join(HERE, "parts.json"), "w"))
    sizes = [len(text_of(segs, p)) for p in parts]
    print(f"{len(parts)} parts, limit {lo}, sizes {min(sizes)}-{max(sizes)}, {sum(sizes)} characters in all")


if __name__ == "__main__":
    main()
