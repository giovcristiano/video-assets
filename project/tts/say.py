import sys, time, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
voice, speed, text, out = sys.argv[1], float(sys.argv[2]), sys.argv[3], sys.argv[4]
if "+" in voice:
    import numpy as np
    a, b = voice.split("+"); voice = 0.6 * k.get_voice_style(a) + 0.4 * k.get_voice_style(b)
t = time.time()
s, sr = k.create(text, voice=voice, speed=speed, lang="en-us")
sf.write(out, s, sr)
print(out, round(len(s) / sr, 2), "s audio in", round(time.time() - t, 1), "s")
