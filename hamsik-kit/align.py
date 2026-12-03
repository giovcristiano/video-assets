"""align.py SCRIPT.py vo/words.json -> timeline.json
Maps every script word to a time in the narration (whisper words), inserts the holds, schedules every visual and overlay.
(Rebuilt 3 Dec 2026 from the original's interface: same constants, same timeline.json layout.)"""
import difflib, importlib.util, json, re, sys, unicodedata

LEAD = 0.6          # silence before the first word
CUT = 0.10          # cut this long before the trigger word
HOLD_PAD = 0.25     # a hold starts this long after the line's last word

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "nine": "ninth", "twelve": "twelfth"}
def n2w(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " and " + n2w(n % 100))
    if n < 1000000: return n2w(n // 1000) + " thousand" + ("" if n % 1000 == 0 else (" and " if n % 1000 < 100 else " ") + n2w(n % 1000))
    return n2w(n // 1000000) + " million" + ("" if n % 1000000 == 0 else " " + n2w(n % 1000000))
def year(n):
    if 2000 <= n <= 2009: return n2w(n)
    hi, lo = divmod(n, 100); return n2w(hi) + " " + (n2w(lo) if lo >= 10 else ("hundred" if lo == 0 else "oh " + n2w(lo)))
def ordinal(words):
    w = words.split(); last = w[-1]
    if last in ORD: w[-1] = ORD[last]
    elif last.endswith("y"): w[-1] = last[:-1] + "ieth"
    else: w[-1] = last + "th"
    return " ".join(w)
def expand(tok):
    """whisper writes numbers as digits; turn them into the words the script uses."""
    out = []
    for part in re.findall(r"\d+(?:st|nd|rd|th)|\d+|[^\d]+", tok.replace(",", "")):
        m = re.fullmatch(r"(\d+)(st|nd|rd|th)", part)
        if m: out.append(ordinal(n2w(int(m.group(1))))); continue
        if part.isdigit():
            n = int(part); out.append(year(n) if 1900 <= n <= 2099 and len(part) == 4 else n2w(n) if n < 10 ** 9 else part); continue
        out.append(part)
    return " ".join(out)

def ascii_(s): return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
def toks(s):
    s = ascii_(s).lower().replace("-", " ").replace("’", "'")
    return [t.strip("'") for t in re.findall(r"[a-z0-9']+", s) if t.strip("'")]
def norm(w): return re.sub(r"[^a-z0-9']", "", ascii_(w).lower())


def load_script(p):
    sys.path.insert(0, "."); spec = importlib.util.spec_from_file_location("script", p); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m


def main(script="script.py", words="vo/words.json", out="timeline.json"):
    S = load_script(script); LINES = S.LINES
    SAY = getattr(sys.modules.get("script_text"), "SAY", {}) or {}
    W = json.load(open(words))
    # whisper tokens (numbers expanded), each with a share of its word's time span
    wt = []
    for s, e, w in W:
        ts = toks(expand(w))
        for k, t in enumerate(ts):
            d = (e - s) / len(ts); wt.append((t, s + k * d, s + (k + 1) * d))
    # script tokens: what is written (for at= lookups) and what was said (for matching)
    st = []          # (line, written, said)
    for i, ln in enumerate(LINES):
        said = ln["text"]
        for a, b in sorted(SAY.items(), key=lambda x: -len(x[0])): said = said.replace(a, b)
        tw, ts_ = toks(ln["text"]), toks(said)
        if len(tw) != len(ts_): tw = ts_
        st += [(i, a, b) for a, b in zip(tw, ts_)]
    sm = difflib.SequenceMatcher(None, [x[2] for x in st], [x[0] for x in wt], autojunk=False)
    tm = [None] * len(st); nm = 0
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): tm[a + k] = (wt[b + k][1], wt[b + k][2]); nm += 1
    print(f"matched {nm}/{len(st)} script words", file=sys.stderr)
    # fill unmatched words by interpolation between known neighbours
    known = [k for k, v in enumerate(tm) if v]
    for k in range(len(tm)):
        if tm[k]: continue
        p = max([j for j in known if j < k], default=None); q = min([j for j in known if j > k], default=None)
        t0 = tm[p][1] if p is not None else 0.0; t1 = tm[q][0] if q is not None else t0 + .3 * (k - (p or 0))
        a, b = (p if p is not None else -1), (q if q is not None else len(tm))
        f0 = (k - a) / (b - a); f1 = (k + 1 - a) / (b - a); tm[k] = (t0 + (t1 - t0) * f0, t0 + (t1 - t0) * f1)
    # audio-time lines
    AL = []
    for i, ln in enumerate(LINES):
        ix = [k for k, x in enumerate(st) if x[0] == i]
        AL.append(dict(s=tm[ix[0]][0], e=tm[ix[-1]][1], words=[(st[k][1], tm[k][0], tm[k][1]) for k in ix]))
    # holds: insertion points in audio time
    hp = []
    for i, ln in enumerate(LINES):
        if ln["hold"] and ln["hold"] > 0:
            a = AL[i]["e"] + HOLD_PAD
            if i + 1 < len(AL): a = min(a, AL[i + 1]["s"] - .02)
            hp.append((a, ln["hold"], i))
    def v(t):
        return t + LEAD + sum(h for a, h, _ in hp if a <= t)
    holds = []; cum = LEAD; voice = []; prev = 0.0
    for a, h, i in hp:
        voice.append((prev, a, cum)); holds.append([a + cum, a + cum + h, i]); cum += h; prev = a
    voice.append((prev, max(w[1] for w in W) + 1.0, cum))
    lines = []
    for i, ln in enumerate(LINES):
        al = AL[i]
        lines.append(dict(s=v(al["s"]), e=v(al["e"]), text=ln["text"], hold=ln["hold"], cid=ln["cid"],
                          words=[[w, v(a), v(b)] for w, a, b in al["words"]]))
    last_voice = lines[-1]["e"]; total = round(last_voice + S.__dict__.get("TAIL", 3.0), 2)

    def find(li, word):
        if not word: return None
        w, n = (word.split("#") + ["1"])[:2]; w = norm(w); n = int(n)
        hits = [x for x in lines[li]["words"] if x[0] == w]
        if len(hits) < n:
            print(f"WARN line {li}: word '{word}' not found", file=sys.stderr); return None
        return hits[n - 1][1]

    shots = []
    for i, ln in enumerate(LINES):
        vis = ln["vis"];
        if not vis: continue
        ls = 0.0 if i == 0 else lines[i]["s"] - CUT; le = lines[i]["e"]
        starts = [None] * len(vis)
        for j, x in enumerate(vis):
            if j == 0 and not x.get("at"): starts[j] = ls
            elif x.get("at"):
                t = find(i, x["at"]); starts[j] = (t - CUT) if t is not None else None
        if starts[0] is None: starts[0] = ls
        # unanchored ones: split evenly between anchors
        j = 0
        while j < len(vis):
            if starts[j] is not None: j += 1; continue
            a = j - 1; b = j
            while b < len(vis) and starts[b] is None: b += 1
            t0 = starts[a]; t1 = starts[b] if b < len(vis) else max(le, t0 + .5)
            for k in range(j, b): starts[k] = t0 + (t1 - t0) * (k - a) / (b - a)
            j = b
        for j, x in enumerate(vis):
            if shots and starts[j] <= shots[-1]["s"]:
                print(f"WARN line {i}: {x.get('key') or x.get('src') or x.get('name')}@{x.get('at')} starts {starts[j] - shots[-1]['s']:.2f}s after "
                      f"{shots[-1].get('key') or shots[-1].get('src')}@{shots[-1].get('at')} (line {shots[-1]['line']})", file=sys.stderr)
            shots.append(dict(x, s=round(starts[j], 3), line=i))
    for j, sh in enumerate(shots): sh["e"] = shots[j + 1]["s"] if j + 1 < len(shots) else total
    # overlays: absolute times
    for sh in shots:
        li = sh["line"]; ovs = []
        for o in sh.get("ov", []):
            o = dict(o); k = o["kind"]
            t = find(li, o.get("at")) if o.get("at") else None
            o["t"] = max(sh["s"], (t - CUT) if t is not None else sh["s"]); o["e"] = sh["e"]
            if k in ("big", "stamp"):
                items = []
                for it in o["args"][0]:
                    ti = find(li, it[0]); items.append(list(it) + [max(o["t"], (ti - CUT) if ti is not None else o["t"])])
                o["items"] = items; o["t"] = min(x[-1] for x in items)
            if k == "title":
                t1 = find(li, o["args"][0]); t2 = find(li, o["args"][1])
                o["t"] = max(sh["s"], t1 - CUT if t1 is not None else sh["s"]); o["t2"] = max(o["t"] + .3, t2 - CUT if t2 is not None else o["t"] + .6)
            ovs.append(o)
        sh["ov"] = ovs
    chapters = []
    for i, ln in enumerate(LINES):
        if ln["cid"]: chapters.append([0.0 if not chapters else round(lines[i]["s"] - CUT, 2), ln["cid"]])
    beds = [[0.0 if i == 0 else round(lines[i]["s"], 2), ln["bed"]] for i, ln in enumerate(LINES) if ln["bed"]]
    json.dump(dict(total=total, lead=LEAD, lines=lines, shots=shots, holds=holds, chapters=chapters, beds=beds, voice=voice), open(out, "w"), indent=0)
    ph = sum(s["e"] - s["s"] for s in shots if s["kind"] == "photo"); cl = sum(s["e"] - s["s"] for s in shots if s["kind"] == "clip")
    print(f"total {total:.1f}s, {len(shots)} shots, photos {ph:.0f}s, clips {cl:.0f}s, other {total - ph - cl:.0f}s, chapters {len(chapters)}", file=sys.stderr)


if __name__ == "__main__":
    main(*sys.argv[1:])
