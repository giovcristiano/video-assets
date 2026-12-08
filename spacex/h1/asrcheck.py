"""Independent check of the narrator cuts: a speech recogniser that has never seen the script listens to every line file and its words are compared
with the script's.  python3 h1/asrcheck.py <voice> [model]   -> tts/ev/<voice>/asr.json, prints the lines that differ most and any clipped first/last word."""
import json, os, sys, difflib, re, numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vv_words import words
from faster_whisper import WhisperModel
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); voice = sys.argv[1]; VD = f'{R}/tts/ev/{voice}'; EL = json.load(open(f'{R}/tts/ev/el_text.json')); CH = json.load(open(f'{VD}/chunks.json'))
m = WhisperModel(sys.argv[2] if len(sys.argv) > 2 else 'base.en', device='cpu', compute_type='int8', cpu_threads=1); out = {}; bad = []
for c in CH:
    for l in c['lines']:
        y, sr = sf.read(f'{VD}/lines/{l}.wav'); y = librosa.resample(y.astype(np.float32), orig_sr=sr, target_sr=16000)
        seg, _ = m.transcribe(y, beam_size=3, language='en', condition_on_previous_text=False); txt = ' '.join(s.text.strip() for s in seg)
        a = words(EL[l]); b = words(txt); r = difflib.SequenceMatcher(None, a, b, autojunk=False).ratio(); out[l] = dict(asr=txt, ratio=round(r, 3), first=(a[:1] == b[:1]), last=(a[-1:] == b[-1:]))
        if r < .8 or not out[l]['first'] or not out[l]['last']: bad.append(l)
    print(c['id'], 'done', flush=True)
json.dump(out, open(f'{VD}/asr.json', 'w'), indent=1)
print('lines', len(out), '| mean ratio', round(sum(v['ratio'] for v in out.values()) / len(out), 3), '| flagged', len(bad))
for l in bad: print(f"  {l} r={out[l]['ratio']} first={out[l]['first']} last={out[l]['last']}\n     script: {EL[l]}\n     heard:  {out[l]['asr']}")
