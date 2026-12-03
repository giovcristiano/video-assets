"""Join vo/part1..5.mp3 into vo/p1.wav (48 kHz mono, 0.6 s gap after each) and their word times into vo/words.json."""
import json, subprocess, wave, numpy as np
SR = 48000; GAP = 0.6; audio, words, off = [], [], 0.0
for i in range(1, len(json.load(open("vo/parts.json"))) + 1):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"vo/part{i}.mp3", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout, np.int16)
    words += [[s + off, e + off, w] for s, e, w in json.load(open(f"vo/part{i}.words.json"))]
    audio += [a, np.zeros(int(GAP * SR), np.int16)]; off += len(a) / SR + GAP
with wave.open("vo/p1.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.concatenate(audio).tobytes())
json.dump(words, open("vo/words.json", "w")); print("total", round(off, 1), len(words))
