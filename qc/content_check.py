"""Content check: every word of the script against the speech recogniser's words for each raw narration part.
Prints each difference with a few words of context, so real misreadings (skipped, repeated or wrong words)
can be told apart from the recogniser's formatting (digits, spellings, names)."""
import sys, os, json, difflib
sys.path.insert(0, "/home/claude/sleep/qc")
from qc_asr import norm_tokens
vdir = sys.argv[1]
sys.path.insert(0, vdir)
os.chdir(vdir)
from script import parse
segs = parse()
parts = json.load(open(os.path.join(vdir, "parts.json")))
tot_s = tot_d = 0
out = []
for j, units in enumerate(parts):
    sents = [segs[g]["sentences"][k] for g, k in units]
    words = json.load(open(os.path.join(vdir, "tts", f"part{j + 1:02d}.words.json")))
    st = [t for s in sents for t in norm_tokens(s)]
    at = [t for w in words for t in norm_tokens(w["w"])]
    tm = [w["t0"] for w in words for t in norm_tokens(w["w"])]
    sm = difflib.SequenceMatcher(None, st, at, autojunk=False)
    nd = 0
    for op, a0, a1, b0, b1 in sm.get_opcodes():
        if op == "equal":
            continue
        nd += max(a1 - a0, b1 - b0)
        ctx_a = " ".join(st[max(0, a0 - 3):a0]) + " [" + " ".join(st[a0:a1]) + "] " + " ".join(st[a1:a1 + 3])
        ctx_b = "[" + " ".join(at[b0:b1]) + "]"
        t = tm[b0] if b0 < len(tm) else tm[-1]
        out.append(f"part {j + 1:2d} {t:7.1f}s {op:8s} script: {ctx_a}\n{'':27s}heard:  {ctx_b}")
    tot_s += len(st); tot_d += nd
    print(f"part {j + 1:2d}: {len(st)} script words, {nd} differ", flush=True)
print(f"total {tot_s} words, {tot_d} differ ({100 * tot_d / tot_s:.2f}%)")
open(os.path.join(vdir, "qc", "content_diffs.txt"), "w").write("\n".join(out) + "\n")
print("\n".join(out))
