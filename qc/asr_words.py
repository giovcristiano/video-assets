"""Word timings for Theo's raw narration parts, from the Parakeet speech recogniser (sherpa-onnx).

  python3 asr_words.py <video_dir>          # writes <video_dir>/tts/partNN.words.json for every part

Each part is cut into chunks of at most about 25 s at its pauses, every chunk is transcribed with token
timestamps, and the tokens are joined into words with start and end times in the part's own clock.
narr.py uses these words to find exactly where each sentence ends (ALIGN=asr), and qc_asr.py uses them to
check that every word of the script was spoken."""
import json, os, sys, time
import numpy as np

sys.path.insert(0, "/home/claude/sleep/qc")
import qc_asr

MAXC = 25.0


def chunks(n_sec, runs):
    """Cut points in the middle of pauses, chunks no longer than MAXC seconds."""
    cuts = [0.0]
    mids = [(a + b) / 2 for a, b in runs if b - a >= 0.2]
    while n_sec - cuts[-1] > MAXC:
        lim = cuts[-1] + MAXC
        cand = [m for m in mids if cuts[-1] + 3.0 < m <= lim]
        cuts.append(max(cand) if cand else lim)
    cuts.append(n_sec)
    return list(zip(cuts[:-1], cuts[1:]))


def words_of(rec, x, sr, runs):
    out = []
    for a, b in chunks(len(x) / sr, runs):
        seg = x[int(a * sr):int(b * sr)]
        st = rec.create_stream(); st.accept_waveform(16000, qc_asr.to16k(seg, sr)); rec.decode_stream(st)
        r = st.result
        toks, ts = list(r.tokens), list(r.timestamps)
        durs = list(getattr(r, "durations", []) or [])
        cur = None
        for i, (tok, t) in enumerate(zip(toks, ts)):
            d = durs[i] if i < len(durs) and durs[i] > 0 else 0.08
            if tok.startswith(" ") or tok.startswith("▁") or cur is None:
                if cur:
                    out.append(cur)
                cur = {"w": tok.strip().lstrip("▁"), "t0": round(a + t, 3), "t1": round(a + t + d, 3)}
            else:
                cur["w"] += tok
                cur["t1"] = round(a + t + d, 3)
        if cur:
            out.append(cur)
    return out


def main(vdir):
    sys.path.insert(0, vdir)
    os.chdir(vdir)
    import narr                       # the video's own narr.py: decode() and silences()
    rec = qc_asr.recognizer("parakeet")
    parts = json.load(open(os.path.join(vdir, "parts.json")))
    t0 = time.time(); tot = 0.0
    for j in range(len(parts)):
        p = os.path.join(vdir, "tts", f"part{j + 1:02d}.mp3")
        o = p[:-4] + ".words.json"
        if os.path.exists(o):
            continue
        x = narr.decode(p)
        on, off, runs, db, thr = narr.silences(x)
        w = words_of(rec, x, narr.SR, runs)
        json.dump(w, open(o, "w"))
        tot += len(x) / narr.SR
        print(f"part {j + 1:2d}: {len(w)} words, {tot / 60:.1f} min audio in {(time.time() - t0) / 60:.1f} min", flush=True)


if __name__ == "__main__":
    main(os.path.abspath(sys.argv[1]))
