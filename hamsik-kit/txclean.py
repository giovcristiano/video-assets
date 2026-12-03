"""Drop transcriber-duplicated words (diff inserts) from vo/partN.words.json; originals kept as .orig.json."""
import json, re, difflib, unicodedata, os, shutil, sys
def norm(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower().replace("-", " ")
    return re.findall(r"[a-z0-9']+", s)
for i in [int(x) for x in sys.argv[1:]]:
    f = f"vo/part{i}.words.json"; o = f"vo/part{i}.words.orig.json"
    if not os.path.exists(o): shutil.copy(f, o)
    ws = json.load(open(o)); toks = []
    for k, (s, e, w) in enumerate(ws):
        for t in norm(w): toks.append((t, k))
    ref = norm(open(f"vo/part{i}.txt").read())
    drop = set()
    for t, a, b, c, d in difflib.SequenceMatcher(None, ref, [x for x, _ in toks], autojunk=False).get_opcodes():
        if t == "insert": drop |= {toks[j][1] for j in range(c, d)}
    json.dump([w for k, w in enumerate(ws) if k not in drop], open(f, "w")); print(f"part{i}: dropped {len(drop)}")
