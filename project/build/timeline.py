"""durs.json + beats.py -> timeline.json (shots with absolute times) used by Remotion and the audio mixer."""
import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from beats import B, CARDS, ORDER_INSERT

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = json.load(open(f"{ROOT}/tts/vo.json"))
D = json.load(open(f"{ROOT}/tts/durs.json"))
GAP, PARA_GAP, LEAD = .22, .45, .45

seq = []  # (id, kind, dur)
for ch, lid, _ in V:
    if lid in ORDER_INSERT:
        seq.append((ORDER_INSERT[lid], 'card', CARDS[ORDER_INSERT[lid]]))
    seq.append((lid, 'vo', D[lid]))
    if lid == 'co11':
        seq.append(('title', 'card', CARDS['title']))

t = LEAD
lines, shots = [], []
prev_ch = None
for i, (lid, kind, dur) in enumerate(seq):
    start = t
    if kind == 'vo':
        lines.append(dict(id=lid, start=round(start, 3), dur=dur))
    for tpl, props, at in B[lid]:
        if 'from_' in props: props = dict(props); props['from'] = props.pop('from_')
        shots.append(dict(tpl=tpl, props=props, start=round(start + at * dur - (.08 if at == 0 and kind == 'vo' else 0), 3), line=lid))
    nxt = seq[i + 1] if i + 1 < len(seq) else None
    gap = 0 if kind == 'card' else (PARA_GAP if (nxt and nxt[1] == 'card') else GAP)
    t = start + dur + gap
total = round(t + 1.2, 3)
shots[0]['start'] = 0
for i, s in enumerate(shots):
    s['end'] = shots[i + 1]['start'] if i + 1 < len(shots) else total
    s['dur'] = round(s['end'] - s['start'], 3)
bad = [s for s in shots if s['dur'] < .6]
json.dump(dict(total=total, lines=lines, shots=shots), open(f"{ROOT}/rm/src/timeline.json", "w"))
print("shots", len(shots), "total", total, "s =", round(total / 60, 2), "min; short shots:", [(s['line'], s['tpl'], s['dur']) for s in bad])
