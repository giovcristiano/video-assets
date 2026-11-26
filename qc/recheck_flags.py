"""Re-listen to flagged sentence ends with longer windows and a second recogniser.
python3 recheck_flags.py <video_dir> <index> [<index> ...]"""
import sys, json, numpy as np, soundfile as sf
sys.path.insert(0, "/home/claude/sleep/qc")
from qc_asr import recognizer, to16k
vdir = sys.argv[1]; idx = [int(x) for x in sys.argv[2:]]
S = json.load(open(f"{vdir}/timeline.json"))["sentences"]
snd = sf.SoundFile(f"{vdir}/audio/vo.wav"); sr = snd.samplerate
P = np.zeros(6400, np.float32)
def clip(a, b):
    snd.seek(int(max(0, a) * sr)); return to16k(snd.read(int((b - max(0, a)) * sr), dtype="float32"), sr)
recs = {k: recognizer(k) for k in ("parakeet", "moonshine")}
for i in idx:
    s = S[i]
    print(f"#{i} {s['start']:.1f}-{s['end']:.1f}s  ...{s['text'][-60:]}")
    for W in (2.6, 3.2):
        for k, r in recs.items():
            st = r.create_stream(); st.accept_waveform(16000, np.concatenate([P, clip(max(s['start'], s['end'] - W), s['end'] + 0.05), P])); r.decode_stream(st)
            print(f"   {k:9s} last {W}s: {st.result.text}")
