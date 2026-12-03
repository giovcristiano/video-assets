"""RMS level (dBFS) of every goal hold in one or more audio files."""
import sys, json, subprocess, numpy as np
H = json.load(open("timeline.json"))["holds"]
for fn in sys.argv[1:]:
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", fn, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
    lv = [round(20 * np.log10(np.sqrt(np.mean(a[int(h0 * 16000):int(h1 * 16000)] ** 2)) + 1e-9), 1) for h0, h1, _ in H]
    print(fn, "median", np.median(lv), [(round(h0), l) for (h0, h1, _), l in zip(H, lv)])
