import json, glob, os
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)
out = {}
for f in sorted(glob.glob("more/aud/*.ogg")):
    segs, info = m.transcribe(f, vad_filter=True, word_timestamps=False)
    out[os.path.basename(f)[:-4]] = dict(lang=info.language, segs=[[round(s.start, 1), round(s.end, 1), s.text.strip()] for s in segs])
    print(f, info.language, flush=True)
    json.dump(out, open("more/tx.json", "w"), ensure_ascii=False, indent=0)
