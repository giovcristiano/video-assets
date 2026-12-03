"""Word timestamps for vo/<part>.mp3 with faster-whisper large-v3 (Mac: CPU int8). usage: txg.py part1 [part2 ...]"""
import os, sys, json, subprocess, time
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(os.environ.get("WMODEL", "large-v3"), device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("THREADS", "8")))
for p in sys.argv[1:]:
    if os.path.exists(f"vo/{p}.words.json") and not os.environ.get("FORCE"): print(p, "have"); continue
    t = time.time()
    a16 = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"vo/{p}.mp3", "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
    segs, _ = m.transcribe(a16, language="en", word_timestamps=True, condition_on_previous_text=False)
    ws = [[x.start, x.end, x.word] for s in segs for x in s.words]
    json.dump(ws, open(f"vo/{p}.words.json", "w")); print(p, len(ws), "words", round(len(a16) / 16000, 1), "s audio in", round(time.time() - t, 1), "s", flush=True)
