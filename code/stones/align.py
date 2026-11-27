"""Align script phrases to the narration (whisper word times), then build voice.wav with extra holds
and timeline.json: per phrase t0,t1 on the final timeline."""
import json, re, difflib
import numpy as np, scipy.io.wavfile as w
from script import SH

NUMW = set("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand point oh".split())
# extra silence (s) inserted BEFORE these shots (label beats), and after the last
HOLD_BEFORE = {'h06': 0.8, 'a01': 2.2, 'b01': 2.2, 'c01': 2.2, 'd01': 2.2, 'e01': 2.2, 'f01': 2.2, 'g01': 2.2, 'k01': 2.2, 'm01': 2.2, 'n01': 2.6, 'z01': 2.5, 'z05': 1.5}
TAIL = 8.0
LEAD = 0.6

def toks(s):
    return [t for t in re.findall(r"[a-z']+|\d+", s.lower().replace("-", " "))]

words = [x for x in json.load(open("vo/words.json")) if x[1] - x[0] > 0.02]
wt = [(re.sub(r"[^a-z0-9']", "", x[2].lower()), x[0], x[1]) for x in words]
wt = [x for x in wt if x[0] and not re.search(r"\d", x[0])]

st, owner = [], []
for i, (sid, ph, text) in enumerate(SH):
    for t in toks(text):
        if t in NUMW or re.search(r"\d", t):
            continue
        st.append(t); owner.append(i)

sm = difflib.SequenceMatcher(a=st, b=[x[0] for x in wt], autojunk=False)
t0 = [None] * len(SH); t1 = [None] * len(SH)
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        i = owner[a + k]; s, e = wt[b + k][1], wt[b + k][2]
        t0[i] = s if t0[i] is None else min(t0[i], s)
        t1[i] = e if t1[i] is None else max(t1[i], e)
for i in range(len(SH)):  # phrases made only of numbers: time them from the neighbours
    if t0[i] is None:
        prev = t1[i - 1] if i > 0 else 0.0
        j = i + 1
        while t0[j] is None: j += 1
        t0[i] = prev + 0.25; t1[i] = t0[j] - 0.25
        print("interpolated", SH[i][0], round(t0[i], 2), round(t1[i], 2))

sr, a = w.read("vo/p1.wav")
a = a.astype(np.float32) / 32768
dur = len(a) / sr
# cut points: midway in the gap between phrases
cuts = [0.0] + [(t1[i] + t0[i + 1]) / 2 for i in range(len(SH) - 1)] + [dur]
pieces, tl, cur = [np.zeros(int(LEAD * sr), np.float32)], [], LEAD
for i, (sid, ph, text) in enumerate(SH):
    h = HOLD_BEFORE.get(sid, 0)
    if h:
        pieces.append(np.zeros(int(h * sr), np.float32)); cur += h
    seg = a[int(cuts[i] * sr):int(cuts[i + 1] * sr)]
    off = cur - cuts[i]
    tl.append(dict(sid=sid, ph=ph, text=text, s0=cur, s1=cur + len(seg) / sr,
                   v0=t0[i] + off, v1=t1[i] + off, off=off))
    pieces.append(seg); cur += len(seg) / sr
pieces.append(np.zeros(int(TAIL * sr), np.float32)); cur += TAIL
tl[-1]["s1"] = cur
out = np.concatenate(pieces)
w.write("vo/voice.wav", sr, (np.clip(out, -1, 1) * 32767).astype(np.int16))
json.dump(dict(dur=cur, shots=tl), open("timeline.json", "w"), indent=1)
for x in tl:
    print(f"{x['sid']} {x['s0']:6.2f} {x['s1']:6.2f}  voice {x['v0']:6.2f}-{x['v1']:6.2f}  {x['text'][:50]}")
print("total", round(cur, 2))
