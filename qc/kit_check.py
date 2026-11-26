"""Upload-kit text checks: captions (valid SRT, in order, no overlaps, at most 2 lines of 42 characters, inside the
narration), chapters (start at 0:00, ascending, at least 10 s apart, at least 3, last one before the end), titles
(at most 100 characters), tags (at most 500 characters), description (at most 5,000 bytes, no angle brackets)."""
import sys, os, re, json


def secs(h):
    h = h.replace(",", ".")
    p = [float(x) for x in h.split(":")]
    return p[0] * 3600 + p[1] * 60 + p[2] if len(p) == 3 else p[0] * 60 + p[1]


kit, vdir = sys.argv[1], sys.argv[2]
tl = json.load(open(os.path.join(vdir, "timeline.json")))
dur = json.load(open(os.path.join(vdir, "scenes.json")))["DUR"]
problems = []
blocks = [b for b in re.split(r"\n\s*\n", open(os.path.join(kit, "captions.srt")).read().strip()) if b.strip()]
prev_end, n_lines_max, chars_max = -1, 0, 0
for i, b in enumerate(blocks):
    ls = b.split("\n")
    if ls[0].strip() != str(i + 1):
        problems.append(f"cue {i + 1}: index {ls[0]!r}")
    m = re.match(r"(\d\d:\d\d:\d\d,\d\d\d) --> (\d\d:\d\d:\d\d,\d\d\d)$", ls[1].strip())
    if not m:
        problems.append(f"cue {i + 1}: bad time line"); continue
    a, z = secs(m.group(1)), secs(m.group(2))
    if z <= a:
        problems.append(f"cue {i + 1}: ends before it starts")
    if a < prev_end - 0.0015:
        problems.append(f"cue {i + 1}: overlaps the previous cue by {prev_end - a:.3f}s")
    prev_end = z
    text = ls[2:]
    n_lines_max = max(n_lines_max, len(text)); chars_max = max(chars_max, max(len(t) for t in text))
    if len(text) > 2 or max(len(t) for t in text) > 42:
        problems.append(f"cue {i + 1}: {len(text)} lines, longest {max(len(t) for t in text)}")
first = secs(re.search(r"(\d\d:\d\d:\d\d,\d\d\d) -->", blocks[0]).group(1))
cap_words = sum(len(" ".join(b.split("\n")[2:]).split()) for b in blocks)
script_words = sum(len(s["text"].split()) for s in tl["sentences"])
if cap_words != script_words:
    problems.append(f"captions hold {cap_words} words, the narration {script_words}")
if prev_end > tl["end"] + 0.5:
    problems.append(f"last cue ends {prev_end:.1f}s, narration ends {tl['end']:.1f}s")
ch = [l.split(" ", 1) for l in open(os.path.join(kit, "chapters.txt")).read().strip().splitlines()]
ct = [secs(t) for t, _ in ch]
if ct[0] != 0: problems.append("first chapter is not 0:00")
if len(ct) < 3: problems.append("fewer than 3 chapters")
for (a, b) in zip(ct, ct[1:]):
    if b - a < 10: problems.append(f"chapters {a}s and {b}s are under 10 s apart")
if ct[-1] >= dur: problems.append("a chapter starts after the end")
titles = [l.split(":", 1)[1].strip() for l in open(os.path.join(kit, "titles.txt")).read().strip().splitlines()]
for t in titles:
    if len(t) > 100: problems.append(f"title over 100: {t}")
tags = open(os.path.join(kit, "tags.txt")).read().strip()
if len(tags) > 500: problems.append(f"tags {len(tags)} characters")
desc = open(os.path.join(kit, "description.txt")).read()
if len(desc.encode()) > 5000: problems.append(f"description {len(desc.encode())} bytes")
if "<" in desc or ">" in desc: problems.append("description has angle brackets (YouTube rejects them)")
chap_in_desc = all(f"{t} {c}" in desc for t, c in ch)
if not chap_in_desc: problems.append("the description's chapter list differs from chapters.txt")
for f in ("thumbnail_A.jpg", "thumbnail_B.jpg", "pinned_comment.txt"):
    if not os.path.exists(os.path.join(kit, f)): problems.append(f"missing {f}")
print(json.dumps({"cues": len(blocks), "first_cue_s": first, "last_cue_end_s": round(prev_end, 2), "narration_end_s": tl["end"],
                  "max_lines": n_lines_max, "max_chars": chars_max, "caption_words": cap_words, "narration_words": script_words,
                  "chapters": len(ct), "titles_max_len": max(len(t) for t in titles), "tags_len": len(tags),
                  "description_bytes": len(desc.encode()), "problems": problems}, indent=1))
