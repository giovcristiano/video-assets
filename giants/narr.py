"""Theo's narration: decode the parts, find every sentence by its pauses, then lay the sentences
out again with calm, longer pauses (the voice itself is never stretched).
Writes audio/vo.wav (48 kHz mono) and timeline.json next to this file.
ALIGN=asr (default) finds each sentence end from the speech recogniser's word times (tts/partNN.words.json)."""
import json, math, os, subprocess, sys
import numpy as np, soundfile as sf
from script import parse

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
HOP = 0.01
segs = parse()
parts = json.load(open(os.path.join(HERE, "parts.json")))           # [[seg, sentence], ...] per part
T0 = float(os.environ.get("T0", "0.0"))   # narration starts at 0:00 (Rachel, 1 Dec 2026; was 1.4 s after a fade from black)
GAP_SENT = float(os.environ.get("GAP_SENT", "1.55"))
GAP_SEG = float(os.environ.get("GAP_SEG", "3.2"))
GAP_CHAP = float(os.environ.get("GAP_CHAP", "5.2"))
COMMA = float(os.environ.get("COMMA", "1.3"))   # stretch factor for pauses inside a sentence


def decode(path):
    wav = path[:-4] + ".wav"
    if not os.path.exists(wav):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), wav], check=True)
    x, sr = sf.read(wav, dtype="float32")
    return x


def silences(x, min_len=0.12):
    hop = int(SR * HOP)
    n = len(x) // hop
    rms = np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, 1) + 1e-12)
    db = 20 * np.log10(rms)
    speech = np.median(db[db > -45]) if (db > -45).any() else -25
    thr = min(-42.0, speech - 26.0)
    sil = db < thr
    runs = []
    i = 0
    while i < n:
        if sil[i]:
            j = i
            while j < n and sil[j]:
                j += 1
            runs.append((i * HOP, j * HOP))
            i = j
        else:
            i += 1
    on = next(i for i in range(n) if not sil[i]) * HOP
    off = (n - next(i for i in range(n) if not sil[n - 1 - i])) * HOP
    inner = [(a, b) for a, b in runs if a > on and b < off and b - a >= min_len]
    if os.environ.get("WEAK", "0") == "1":
        # shallow, short dips (a sentence can end with hardly any pause): candidates too
        weak_thr = speech - 22.0
        wk = db < weak_thr
        i = 0
        extra = []
        while i < n:
            if wk[i]:
                j = i
                while j < n and wk[j]:
                    j += 1
                a, b = i * HOP, j * HOP
                if a > on and b < off and b - a >= 0.05 and not any(p0 <= b and a <= p1 for p0, p1 in inner):
                    extra.append((a + (b - a) * 0.25, b - (b - a) * 0.25))
                i = j
            else:
                i += 1
        inner = sorted(inner + extra)
    return on, off, inner, db, thr


def syllables(text):
    import re
    n = 0
    for w in re.findall(r"[A-Za-z']+", text.lower()):
        v = re.findall(r"[aeiouy]+", w)
        c = len(v) - (1 if w.endswith("e") and len(v) > 1 and not w.endswith(("le", "ee")) else 0)
        n += max(1, c)
    return n + 0.6 * text.count(",")


def align(sents, on, off, runs, sig=1.6, alpha=2.2):
    """Choose one pause per sentence boundary. Expected positions come from a syllable count,
    measured in speech time (pauses removed), and longer pauses are preferred."""
    nb = len(sents) - 1
    if nb == 0:
        return []
    w = np.array([syllables(s) + 1.2 for s in sents], float)
    M = len(runs)
    dur = np.array([b - a for a, b in runs])
    starts = np.array([a for a, b in runs])
    before = np.concatenate([[0], np.cumsum(dur)[:-1]])        # pause time before each run
    S = starts - on - before                                    # speech time elapsed at each run
    total_speech = (off - on) - dur.sum()
    E = np.cumsum(w)[:-1] / w.sum() * total_speech
    cost = ((S[None, :] - E[:, None]) / sig) ** 2 - alpha * np.log(np.clip(dur, 0.05, 3) / 0.3)[None, :]
    INF = 1e18
    D = np.full((nb, M), INF); A = np.zeros((nb, M), int)
    D[0] = cost[0]
    for k in range(1, nb):
        prev = D[k - 1]
        best = np.minimum.accumulate(prev)
        arg = np.zeros(M, int); cur = 0
        for m in range(M):
            if prev[m] <= prev[cur]:
                cur = m
            arg[m] = cur
        D[k, 1:] = best[:-1] + cost[k, 1:]
        A[k, 1:] = arg[:-1]
    m = int(np.argmin(D[nb - 1])); path = [m]
    for k in range(nb - 1, 0, -1):
        m = A[k, m]; path.append(m)
    return path[::-1]


def breaks_of(sents):
    """Every place the text invites a pause: commas inside sentences and the ends of sentences.
    Returns (syllable position, type, sentence index) for each, in order (the last sentence end is excluded)."""
    import re
    out, pos = [], 0.0
    for k, s in enumerate(sents):
        pieces = re.split(r"(?<=,)\s+", s)
        for i, p in enumerate(pieces):
            pos += syllables(p) + (0.6 if i < len(pieces) - 1 else 1.2)
            if i < len(pieces) - 1:
                out.append((pos, "c", k))
        if k < len(sents) - 1:
            out.append((pos, "s", k))
    return out, pos


def align2(sents, on, off, runs, passes=((3.0, None), (1.0, True))):
    """Align the text's pause points (commas and sentence ends) with the detected pauses.
    Sentence ends must be matched; commas may be skipped; extra pauses may be ignored.
    A second pass re-maps expected times through the first pass's matches (absorbs drift)."""
    br, total_syl = breaks_of(sents)
    N, M = len(br), len(runs)
    dur = np.array([b - a for a, b in runs])
    starts = np.array([a for a, b in runs])
    S = starts - on - np.concatenate([[0], np.cumsum(dur)[:-1]])
    total_speech = (off - on) - dur.sum()
    P = np.array([b[0] for b in br]) / total_syl * total_speech
    typ = [b[1] for b in br]
    E = P.copy()
    match = None
    for sig, remap in passes:
        if remap and match:
            xs = np.array([0] + [P[i] for i, j in match] + [total_speech]); ys = np.array([0] + [S[j] for i, j in match] + [total_speech])
            o = np.argsort(xs); xs, ys = xs[o], np.maximum.accumulate(ys[o])
            E = np.interp(P, xs, ys)
        INF = 1e18
        D = np.full((N + 1, M + 1), INF); B = np.zeros((N + 1, M + 1), np.int8)
        D[0, 0] = 0
        ld = np.log(np.clip(dur, 0.05, 3) / 0.3)
        extra = 2.0 + 2.5 * np.maximum(0, ld)
        for j in range(1, M + 1):
            D[0, j] = D[0, j - 1] + extra[j - 1]; B[0, j] = 2
        for i in range(1, N + 1):
            sk = 1.0 if typ[i - 1] == "c" else 40.0
            D[i, 0] = D[i - 1, 0] + sk; B[i, 0] = 1
            tcost = ((S - E[i - 1]) / sig) ** 2
            mc = tcost + (-2.4 * ld if typ[i - 1] == "s" else 1.2 * np.maximum(0, ld))
            for j in range(1, M + 1):
                a = D[i - 1, j - 1] + mc[j - 1]
                b = D[i - 1, j] + sk
                c = D[i, j - 1] + extra[j - 1]
                if a <= b and a <= c:
                    D[i, j] = a; B[i, j] = 0
                elif b <= c:
                    D[i, j] = b; B[i, j] = 1
                else:
                    D[i, j] = c; B[i, j] = 2
        i, j = N, M; match = []
        while i > 0 or j > 0:
            m = B[i, j]
            if m == 0:
                match.append((i - 1, j - 1)); i -= 1; j -= 1
            elif m == 1:
                i -= 1
            else:
                j -= 1
        match = match[::-1]
    # one pause per sentence end, in order
    ends = {br[i][2]: j for i, j in match if typ[i] == "s"}
    path = [ends.get(k) for k in range(len(sents) - 1)]
    if any(p is None for p in path):
        return align(sents, on, off, runs)
    for a, b in zip(path, path[1:]):
        if b <= a:
            return align(sents, on, off, runs)
    return path


def align_asr(sents, words, runs, on, off):
    """Sentence ends from the speech recogniser's word timings (tts/partNN.words.json, from qc/asr_words.py).
    The script's words are matched to the recognised words; between the start of a sentence's last word and
    the start of the next sentence's first word, the longest pause is the cut. If Theo ran the two sentences
    together with no pause at all, the cut goes just before the next sentence's first word."""
    import difflib
    sys.path.insert(0, "/home/claude/sleep/qc")
    from qc_asr import norm_tokens
    st = [(t, k) for k, s in enumerate(sents) for t in norm_tokens(s)]
    at = [(t, w["t0"], w["t1"]) for w in words for t in norm_tokens(w["w"])]
    sm = difflib.SequenceMatcher(None, [t for t, _ in st], [t for t, _, _ in at], autojunk=False)
    m = [None] * len(st)
    for blk in sm.get_matching_blocks():
        for i in range(blk.size):
            m[blk.a + i] = blk.b + i
    known = [i for i in range(len(st)) if m[i] is not None]

    def when(i):                         # start time of script token i (interpolated if unmatched)
        if m[i] is not None:
            return at[m[i]][1]
        lo = max([k for k in known if k < i], default=None); hi = min([k for k in known if k > i], default=None)
        if lo is None:
            return on
        if hi is None:
            return at[m[lo]][2]
        ta, tb = at[m[lo]][2], at[m[hi]][1]
        return ta + (tb - ta) * (i - lo) / (hi - lo)

    first = {}; last = {}
    for i, (_, k) in enumerate(st):
        first.setdefault(k, i); last[k] = i
    chosen, stats = [], {"matched": len(known), "tokens": len(st), "synthetic": 0}
    prev_end = on
    for k in range(len(sents) - 1):
        w0 = when(last[k]); w1 = when(first[k + 1])
        cands = [r for r in runs if r[0] >= prev_end and w0 - 0.05 <= (r[0] + r[1]) / 2 <= w1 + 0.05]
        if cands:
            r = max(cands, key=lambda r: r[1] - r[0])
        else:
            c = max(prev_end + 0.05, w1 - 0.04)
            inside = [q for q in runs if q[0] >= prev_end and q[0] - 0.02 <= c <= q[1] + 0.02]
            if inside:                   # the recogniser's word times were a little off, but there is a real pause here
                r = inside[0]; stats["rescued"] = stats.get("rescued", 0) + 1
            else:
                r = (c, c); stats["synthetic"] += 1
        chosen.append(r); prev_end = r[1]
    return chosen, stats


def main():
    plan = []      # (seg, sent, audio chunk) in order
    report = []
    use_asr = os.environ.get("ALIGN", "asr") == "asr"
    for j, units in enumerate(parts):
        x = decode(os.path.join(HERE, "tts", f"part{j + 1:02d}.mp3"))
        on, off, runs, db, thr = silences(x)
        sents = [segs[g]["sentences"][k] for g, k in units]
        wpath = os.path.join(HERE, "tts", f"part{j + 1:02d}.words.json")
        if use_asr:
            chosen, st = align_asr(sents, json.load(open(wpath)), runs, on, off)
            path = [runs.index(r) for r in chosen if r in runs]
            print(f"part {j + 1:2d}: words matched {st['matched']}/{st['tokens']}, cuts with no pause {st['synthetic']}, pauses found near the words {st.get('rescued', 0)}", flush=True)
        else:
            path = align2(sents, on, off, runs)
            chosen = [runs[m] for m in path]
        # sentence k spans from end of pause k-1 to start of pause k
        edges = [(on, None)] + chosen + [(None, off)]
        for k in range(len(sents)):
            s0 = edges[k][1] if k > 0 else on
            s1 = edges[k + 1][0] if k < len(sents) - 1 else off
            pre = 0.07 if k == 0 else min(0.07, (edges[k][1] - edges[k][0]) / 2)
            post = 0.16 if k == len(sents) - 1 else min(0.16, (edges[k + 1][1] - edges[k + 1][0]) / 2)
            a = max(0, int((s0 - pre) * SR)); b = min(len(x), int((s1 + post) * SR))
            chunk = x[a:b].copy()
            # stretch the pauses inside the sentence a little (commas)
            inner = [(p0 - (a / SR), p1 - (a / SR)) for p0, p1 in runs if p0 > s0 + 0.05 and p1 < s1 - 0.05]
            if COMMA > 1 and inner:
                out = []; last = 0
                for p0, p1 in inner:
                    c = int((p0 + p1) / 2 * SR)
                    out.append(chunk[last:c]); out.append(np.zeros(int((p1 - p0) * (COMMA - 1) * SR), np.float32)); last = c
                out.append(chunk[last:]); chunk = np.concatenate(out)
            n = 256
            chunk[:n] *= np.linspace(0, 1, n); chunk[-n:] *= np.linspace(1, 0, n)
            plan.append((units[k][0], units[k][1], chunk))
        pd = np.array([b - a for a, b in chosen]) if chosen else np.array([0])
        od = np.array([b - a for i, (a, b) in enumerate(runs) if i not in set(path)]) if runs else np.array([0])
        report.append((j + 1, len(x) / SR, len(sents), len(runs), float(pd.mean()), float(pd.min()), float(od.mean()) if len(od) else 0))
        print(f"part {j + 1:2d}: {len(x) / SR:6.1f}s  sentences {len(sents):3d}  pauses {len(runs):3d}  chosen mean {pd.mean():.2f} min {pd.min():.2f}  others mean {od.mean() if len(od) else 0:.2f}", flush=True)
    # loudness: normalise each part's chunks to the same speech level
    # lay out
    rng = np.random.default_rng(3)
    t = T0
    out_chunks, timeline = [], []
    prev = None
    words_prev = 0
    for (g, k, chunk) in plan:
        if prev is not None:
            pg, pk = prev
            if g != pg:
                gap = GAP_CHAP if segs[g]["chapter"] != segs[pg]["chapter"] else GAP_SEG
            else:
                gap = GAP_SENT + 0.012 * min(words_prev, 40) + rng.uniform(-0.15, 0.15)
            out_chunks.append(np.zeros(int(gap * SR), np.float32)); t += gap
        timeline.append({"seg": g, "sent": k, "start": round(t, 3), "end": round(t + len(chunk) / SR, 3),
                         "text": segs[g]["sentences"][k]})
        out_chunks.append(chunk); t += len(chunk) / SR
        prev = (g, k); words_prev = len(segs[g]["sentences"][k].split())
    # written piece by piece: a three-hour track held twice in memory does not fit beside other jobs
    peak = max(float(np.abs(c).max()) for c in out_chunks if len(c))
    g = 0.89 / peak
    os.makedirs(os.path.join(HERE, "audio"), exist_ok=True)
    tmp = os.path.join(HERE, "audio", "vo.part.wav")
    with sf.SoundFile(tmp, "w", SR, 1, subtype="PCM_16") as f:
        f.write(np.zeros(int(T0 * SR), np.float32))
        for c in out_chunks:
            f.write(c * g)
    os.replace(tmp, os.path.join(HERE, "audio", "vo.wav"))
    words = sum(len(s["text"].split()) for s in segs)
    end = timeline[-1]["end"]
    print(f"narration ends at {end:.1f}s = {end / 60:.1f} min, words {words}, pace {words / ((end - T0) / 60):.1f} wpm")
    json.dump({"T0": T0, "end": end, "sentences": timeline,
               "segments": [{"i": s["i"], "chapter": s["chapter"], "scene": s["scene"]} for s in segs]},
              open(os.path.join(HERE, "timeline.json"), "w"), indent=0)


if __name__ == "__main__":
    main()
