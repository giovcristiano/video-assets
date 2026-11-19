import json, os, time, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
V = json.load(open("vo.json"))
os.makedirs("lines", exist_ok=True)
VOICE, SPEED = os.environ.get("VOICE", "am_michael"), float(os.environ.get("SPEED", "1.06"))
durs = {}
t0 = time.time()
for ch, lid, text in V:
    p = f"lines/{lid}.wav"
    if not os.path.exists(p):
        s, sr = k.create(text, voice=VOICE, speed=SPEED, lang="en-us")
        sf.write(p, s, sr)
    info = sf.info(p); durs[lid] = round(info.frames / info.samplerate, 3)
    print(lid, durs[lid], flush=True)
json.dump(durs, open("durs.json", "w"), indent=0)
print("total", round(sum(durs.values()), 1), "s; took", round(time.time() - t0), "s")
