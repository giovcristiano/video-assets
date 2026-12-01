#!/usr/bin/env python3
"""asr.py <audio> [t0 t1] -> word timings (local faster-whisper, small.en)"""
import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
import subprocess, numpy as np
a = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout,dtype=np.float32)
segs, info = m.transcribe(a, word_timestamps=True, beam_size=5, vad_filter=False, condition_on_previous_text=False)
W = []
for s in segs:
    for w in s.words: W.append([round(w.start, 3), round(w.end, 3), w.word.strip()])
out = sys.argv[2] if len(sys.argv) > 2 else None
if out: json.dump(W, open(out, "w"))
print(" ".join(f"{w[2]}[{w[0]:.2f}-{w[1]:.2f}]" for w in W))
