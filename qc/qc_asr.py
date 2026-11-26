"""Machine listening for a Sleep Sci-Fi narration: transcribe every sentence of vo.wav (cut by timeline.json)
and compare it with the script, so a 2-3 hour narration can be checked without listening to all of it.

  python3 qc_asr.py transcribe <video_dir> [moonshine|parakeet] [sentence indices...]
  python3 qc_asr.py compare <video_dir> [moonshine|parakeet]

transcribe writes <video_dir>/qc/asr_<model>.json ({index: text}); compare writes qc/asr_report_<model>.json and
prints the mismatches, worst first. Numbers, British/American spellings and hyphens are normalised on both sides."""
import json, os, re, sys, time
import numpy as np, soundfile as sf

M = "/home/claude/asr/models/"


def recognizer(kind):
    import sherpa_onnx
    if kind == "moonshine":
        d = M + "sherpa-onnx-moonshine-base-en-int8/"
        return sherpa_onnx.OfflineRecognizer.from_moonshine(
            preprocessor=d + "preprocess.onnx", encoder=d + "encode.int8.onnx",
            uncached_decoder=d + "uncached_decode.int8.onnx", cached_decoder=d + "cached_decode.int8.onnx",
            tokens=d + "tokens.txt", num_threads=2)
    d = M + "sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/"
    return sherpa_onnx.OfflineRecognizer.from_transducer(
        encoder=d + "encoder.int8.onnx", decoder=d + "decoder.int8.onnx", joiner=d + "joiner.int8.onnx",
        tokens=d + "tokens.txt", model_type="nemo_transducer", num_threads=2)


def to16k(x, sr):
    from scipy.signal import resample_poly
    g = np.gcd(sr, 16000)
    return resample_poly(x, 16000 // g, sr // g).astype(np.float32)


def transcribe(vdir, kind, only=None):
    T = json.load(open(os.path.join(vdir, "timeline.json")))
    S = T["sentences"]
    info = sf.info(os.path.join(vdir, "audio", "vo.wav"))
    sr = info.samplerate
    out_p = os.path.join(vdir, "qc", f"asr_{kind}.json")
    os.makedirs(os.path.dirname(out_p), exist_ok=True)
    res = json.load(open(out_p)) if os.path.exists(out_p) else {}
    rec = recognizer(kind)
    todo = [i for i in range(len(S)) if (only is None and str(i) not in res) or (only is not None and i in only)]
    t0 = time.time(); audio_s = 0.0
    with sf.SoundFile(os.path.join(vdir, "audio", "vo.wav")) as f:
        for n, i in enumerate(todo):
            s = S[i]
            a = max(0, int((s["start"] - 0.05) * sr)); b = int((s["end"] + 0.05) * sr)
            f.seek(a); x = f.read(b - a, dtype="float32")
            if x.ndim > 1:
                x = x.mean(1)
            x16 = to16k(x, sr)
            st = rec.create_stream(); st.accept_waveform(16000, x16); rec.decode_stream(st)
            res[str(i)] = st.result.text.strip()
            audio_s += len(x) / sr
            if n % 50 == 0 or n == len(todo) - 1:
                el = time.time() - t0
                print(f"{n + 1}/{len(todo)} sentences, {audio_s / 60:.1f} min audio in {el / 60:.1f} min", flush=True)
                json.dump(res, open(out_p, "w"), indent=0)
    json.dump(res, open(out_p, "w"), indent=0)


# ---------- normalisation ----------
ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]


def num_words(tok):
    from num2words import num2words
    t = tok.replace(",", "")
    try:
        if re.fullmatch(r"\d+(st|nd|rd|th)", t):
            return num2words(int(t[:-2]), to="ordinal")
        if re.fullmatch(r"\d+\.\d+", t):
            a, b = t.split(".")
            return num2words(int(a)) + " point " + " ".join(ONES[int(c)] for c in b)
        if re.fullmatch(r"\d+", t):
            n = int(t)
            if 1100 <= n <= 2099 and len(t) == 4:
                return num2words(n, to="year") + " | " + num2words(n)
            return num2words(n)
    except Exception:
        pass
    return tok


def norm_tokens(s, alt_years=0):
    s = s.lower().replace("’", "'").replace("‘", "'")
    s = re.sub(r"(\d),(\d{3})", r"\1\2", s)
    s = s.replace("%", " percent").replace("per cent", "percent").replace("°", " degrees ")
    s = re.sub(r"(\d)([a-z])", lambda m: m.group(1) + " " + m.group(2) if m.group(2) not in "snrt" else m.group(0), s)
    out = []
    for tok in re.findall(r"[a-z0-9.']+", s):
        tok = tok.strip(".'")
        if not tok:
            continue
        if re.search(r"\d", tok):
            w = num_words(tok)
            if " | " in w:
                w = w.split(" | ")[alt_years]
            tok = w
        for t in re.split(r"[\s\-,]+", tok.replace("-", " ")):
            t = t.replace("'", "")
            if not t or t == "and" and False:
                continue
            # British/American: applied to both sides, so collisions do no harm
            t = re.sub(r"tre(s?)$", r"ter\1", t); t = re.sub(r"bre(s?)$", r"ber\1", t)
            t = re.sub(r"our(s?)$", r"or\1", t)
            t = re.sub(r"is(e|ed|es|ing|ation)$", r"iz\1", t)
            t = re.sub(r"ll(ed|ing|er)$", r"l\1", t)
            t = {"grey": "gray", "towards": "toward", "okay": "ok", "aluminium": "aluminum"}.get(t, t)
            out.append(t)
    return out


def best_hyp_tokens(hyp, ref):
    """Years may be read as 'nineteen seventy-seven' or 'one thousand nine hundred...': keep whichever fits."""
    import difflib
    a = norm_tokens(hyp, 0); b = norm_tokens(hyp, 1)
    if a == b:
        return a
    ra = difflib.SequenceMatcher(None, a, ref, autojunk=False).ratio()
    rb = difflib.SequenceMatcher(None, b, ref, autojunk=False).ratio()
    return a if ra >= rb else b


def compare(vdir, kind):
    import difflib
    T = json.load(open(os.path.join(vdir, "timeline.json")))
    S = T["sentences"]
    res = json.load(open(os.path.join(vdir, "qc", f"asr_{kind}.json")))
    # group sentences by segment, compare the joined text so a boundary landing on a comma cancels out
    segs = {}
    for i, s in enumerate(S):
        segs.setdefault(s["seg"], []).append(i)
    issues = []
    tot_ref = tot_err = 0
    for g, idx in segs.items():
        ref_tok, ref_owner = [], []
        hyp_tok, hyp_owner = [], []
        for i in idx:
            r = norm_tokens(S[i]["text"])
            ref_tok += r; ref_owner += [i] * len(r)
        for i in idx:
            h = best_hyp_tokens(res.get(str(i), ""), norm_tokens(S[i]["text"]))
            hyp_tok += h; hyp_owner += [i] * len(h)
        sm = difflib.SequenceMatcher(None, ref_tok, hyp_tok, autojunk=False)
        for op, i1, i2, j1, j2 in sm.get_opcodes():
            if op == "equal":
                continue
            rs, hs = " ".join(ref_tok[i1:i2]), " ".join(hyp_tok[j1:j2])
            nref, nhyp = i2 - i1, j2 - j1
            # a merged or split compound ("sunrise" / "sun rise") or a near-spelling counts as minor
            sim = difflib.SequenceMatcher(None, rs.replace(" ", ""), hs.replace(" ", "")).ratio()
            if sim >= 0.8:
                sev = 0
            elif op == "delete" and nref >= 2:
                sev = 3      # words missing from the audio?
            elif op == "insert" and nhyp >= 2:
                sev = 3      # extra or repeated words?
            elif max(nref, nhyp) >= 3:
                sev = 2
            else:
                sev = 1
            owner = ref_owner[i1] if i1 < len(ref_owner) else (hyp_owner[j1] if j1 < len(hyp_owner) else idx[-1])
            if i1 >= len(ref_owner) and j1 < len(hyp_owner):
                owner = hyp_owner[j1]
            issues.append({"seg": g, "sent": owner, "t": S[owner]["start"], "op": op, "ref": rs, "hyp": hs,
                           "sev": sev, "sim": round(sim, 2)})
        tot_ref += len(ref_tok)
        tot_err += sum(max(i2 - i1, j2 - j1) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal")
    issues.sort(key=lambda d: (-d["sev"], d["t"]))
    rep = {"model": kind, "sentences": len(S), "transcribed": len(res), "ref_words": tot_ref,
           "word_error_rate": round(tot_err / max(1, tot_ref), 4),
           "by_severity": {k: sum(1 for d in issues if d["sev"] == k) for k in (3, 2, 1, 0)}, "issues": issues}
    json.dump(rep, open(os.path.join(vdir, "qc", f"asr_report_{kind}.json"), "w"), indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k != "issues"}))
    for d in issues:
        if d["sev"] >= 1:
            m, s = divmod(d["t"], 60); h, m = divmod(m, 60)
            print(f"sev{d['sev']} {int(h)}:{int(m):02d}:{s:04.1f} s#{d['sent']:4d} {d['op']:7s} ref=[{d['ref']}] hyp=[{d['hyp']}]")


if __name__ == "__main__":
    cmd, vdir = sys.argv[1], sys.argv[2]
    kind = sys.argv[3] if len(sys.argv) > 3 else "moonshine"
    if cmd == "transcribe":
        only = [int(a) for a in sys.argv[4:]] or None
        transcribe(vdir, kind, only)
    else:
        compare(vdir, kind)
