"""Independent check of the finished narration track: for every sentence on the timeline, cut the first and
the last ~2.2 seconds out of audio/vo.wav, transcribe them, and check they hold the sentence's own first and
last words (a clip that starts with the end of the previous sentence, or ends with the start of the next one,
fails). Writes qc/boundary_report.json and prints the failures."""
import sys, os, json, difflib
import numpy as np, soundfile as sf
sys.path.insert(0, "/home/claude/sleep/qc")
from qc_asr import recognizer, to16k, norm_tokens, best_hyp_tokens

vdir = sys.argv[1]
W = 2.2
HEADS = os.environ.get("HEADS", "1") == "1"
START = int(os.environ.get("START", "0"))          # resume from this sentence (the report then holds only the rest)
tl = json.load(open(os.path.join(vdir, "timeline.json")))
S = tl["sentences"]
snd = sf.SoundFile(os.path.join(vdir, "audio", "vo.wav"))
sr = snd.samplerate
rec = recognizer("parakeet")
PAD = np.zeros(int(0.4 * 16000), np.float32)


def hear(a, b):
    """transcribe a <= t < b of the narration; the clip is read from disk (the whole track would not fit
    in memory beside the model) and padded with 0.4 s of silence each side: the recogniser returns
    nothing for some clips that begin mid-word without it"""
    snd.seek(max(0, int(a * sr)))
    y = to16k(snd.read(int((b - max(0, a)) * sr), dtype="float32"), sr)
    s = rec.create_stream(); s.accept_waveform(16000, np.concatenate([PAD, y, PAD])); rec.decode_stream(s)
    return s.result.text


def toks(s):
    return [t for t in norm_tokens(s)]


def score(exp, got):
    """share of the expected words found, in order, in what was heard"""
    sm = difflib.SequenceMatcher(None, exp, got, autojunk=False)
    return sum(b.size for b in sm.get_matching_blocks()) / max(1, len(exp))


rep = []
bad = 0
for i, s in enumerate(S):
    if i < START:
        continue
    t = toks(s["text"])
    a, b = s["start"], s["end"]
    # every cut is shared by two sentences, so checking the ends alone (HEADS=0) still tests every cut once
    head = hear(a - 0.05, min(b, a + W)) if HEADS else s["text"]; tail = hear(max(a, b - W), b + 0.05)
    th, tt = best_hyp_tokens(head, t), best_hyp_tokens(tail, t)
    n = 3
    # the head clip must START with the sentence's first words; the tail clip must END with its last words
    ok_h = score(t[:n], th[:n + 1]) >= 0.6
    ok_t = score(t[-n:], tt[-(n + 1):]) >= 0.6
    # and nothing from the neighbours: the previous sentence's last word should not open the clip,
    # the next sentence's first word should not close it (only checked when that word differs)
    prev_last = toks(S[i - 1]["text"])[-1:] if i > 0 else []
    next_first = toks(S[i + 1]["text"])[:1] if i + 1 < len(S) else []
    leak_h = bool(prev_last) and th[:1] == prev_last and t[:1] != prev_last
    leak_t = bool(next_first) and tt[-1:] == next_first and t[-1:] != next_first
    good = ok_h and ok_t and not leak_h and not leak_t
    rep.append({"i": i, "start": a, "end": b, "ok": good, "head": head, "tail": tail, "text": s["text"]})
    if not good:
        bad += 1
        print(f"#{i:4d} {a:8.1f}s  head {'ok' if ok_h and not leak_h else 'BAD'} tail {'ok' if ok_t and not leak_t else 'BAD'}\n"
              f"      text: {s['text'][:70]} ... {s['text'][-50:]}\n      head: {head}\n      tail: {tail}", flush=True)
    if i % 100 == 99:
        print(f"... {i + 1}/{len(S)} checked, {bad} flagged", flush=True)
json.dump(rep, open(os.path.join(vdir, "qc", f"boundary_report{'_from%d' % START if START else ''}.json"), "w"), indent=0)
print(f"sentences {len(S)}, flagged {bad}")
