import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vv_words import words, MANUAL
from pocketsphinx import Decoder
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); dec = Decoder(samprate=16000, loglevel='FATAL')
EL = json.load(open(f'{ROOT}/tts/ev/el_text.json')); V = {l: t for _, l, t in json.load(open(f'{ROOT}/tts/vo.json'))}; bad = set()
for src in (EL, V):
    for l, t in src.items():
        for w in words(t):
            b = w[:-2] if w.endswith("'s") else w
            if dec.lookup_word(w) is None and dec.lookup_word(b) is None and b not in MANUAL: bad.add(b)
print(sorted(bad))
