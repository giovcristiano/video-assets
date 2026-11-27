"""Transcribe each narration part (word times), join them into vo/p1.wav + vo/words.json for align.py."""
import json, subprocess, numpy as np, scipy.io.wavfile as w, scipy.signal as ss
from faster_whisper import WhisperModel
SR = 48000; GAP = 0.6
import sys; parts = sys.argv[1:]
m = WhisperModel("large-v3", device="cuda", compute_type="float16")
audio, words, off = [], [], 0.0
for p in parts:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"vo/{p}.mp3", "-ac", "1", "-ar", str(SR), f"vo/{p}.wav"], check=True)
    sr, a = w.read(f"vo/{p}.wav"); a = a.astype(np.float32) / 32768
    a16 = ss.resample_poly(a, 1, 3).astype(np.float32)
    segs, _ = m.transcribe(a16, language="en", word_timestamps=True, condition_on_previous_text=False)
    ws = [[x.start + off, x.end + off, x.word] for s in segs for x in s.words]
    words += ws; print(p, round(len(a) / SR, 1), "s", len(ws), "words", flush=True)
    audio += [a, np.zeros(int(GAP * SR), np.float32)]
    off += len(a) / SR + GAP
w.write("vo/p1.wav", SR, (np.concatenate(audio) * 32767).astype(np.int16))
json.dump(words, open("vo/words.json", "w"))
open("vo/transcript.txt", "w").write(" ".join(x[2] for x in words if x[1] - x[0] > 0.02))
print("total", round(off, 1))
