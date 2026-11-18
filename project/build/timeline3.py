"""durs.json + beats3.py -> rm/src/timeline.json (footage-first v3)."""
import json, sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from beats3 import B, CARDS, ORDER_INSERT

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = json.load(open(f"{ROOT}/tts/vo.json"))
TXT = {lid: txt for _, lid, txt in V}
D = json.load(open(f"{ROOT}/tts/durs.json"))
GAP, PARA_GAP, LEAD = .2, .4, .45

seq = []
for ch, lid, _ in V:
    if lid in ORDER_INSERT: seq.append((ORDER_INSERT[lid], 'card', CARDS[ORDER_INSERT[lid]]))
    seq.append((lid, 'vo', D[lid]))


def word_time(lid, word, after_idx):
    txt = TXT[lid]
    i = txt.find(word, after_idx)
    if i < 0: i = txt.lower().find(word.lower(), after_idx)
    if i < 0: raise SystemExit(f'word {word!r} not in {lid}: {txt}')
    # weight characters: punctuation adds pause time
    w = lambda s: len(s) + 6 * len(re.findall(r'[.,:;?!]', s))
    return w(txt[:i]) / w(txt) * D[lid] * .97 + .05, i + len(word)


t = LEAD; lines, shots = [], []
use = {}
for k, (lid, kind, dur) in enumerate(seq):
    start = t
    if kind == 'vo': lines.append(dict(id=lid, start=round(start, 3), dur=dur))
    spec = B[lid]
    first = len(shots)
    for tpl, at, props in spec['shots']:
        props = dict(props)
        media = props.get('media') or (props.get('img') if tpl == 'shotline' else None)
        if media and media.endswith('.mp4'):
            n = use.get(media, 0); use[media] = n + 1; props['from'] = [0, 5, 2.5, 7, 1, 4][n % 6]
        shots.append(dict(tpl=tpl, props=props, start=round(start + at * dur - (.06 if at == 0 and kind == 'vo' else 0), 3), line=lid, punches=[]))
    # punches -> absolute times, then attached to the shot active at that moment
    idx = 0
    for word, text, opts in spec.get('punches', []):
        wt, idx = word_time(lid, word, idx)
        shots.append  # noqa
        pa = start + wt
        owner = max([s for s in shots[first:] if s['start'] <= pa + 1e-6], key=lambda s: s['start'], default=shots[first])
        owner['punches'].append(dict(abs=pa, text=text, **{k2: v for k2, v in opts.items() if k2 != 'until_shot'}, until_shot=opts.get('until_shot', False)))
    nxt = seq[k + 1] if k + 1 < len(seq) else None
    gap = 0 if kind == 'card' else (PARA_GAP if (nxt and nxt[1] == 'card') else GAP)
    t = start + dur + gap
total = round(t + 1.2, 3)
shots[0]['start'] = 0
for i, s in enumerate(shots):
    s['end'] = shots[i + 1]['start'] if i + 1 < len(shots) else total
    s['dur'] = round(s['end'] - s['start'], 3)
    pl = []
    ps = sorted(s.pop('punches'), key=lambda p: p['abs'])
    for j, p in enumerate(ps):
        q = dict(p); q['at'] = round(max(0, p.pop('abs') - s['start']), 3); q.pop('abs', None)
        if q.pop('until_shot'): q['until'] = s['dur']
        elif j + 1 < len(ps): q['until'] = round(ps[j + 1]['abs'] - s['start'] - .02, 3) if 'abs' in ps[j + 1] else None
        else: q['until'] = round(min(s['dur'], q['at'] + 2.2), 3)
        if q.get('until') is None: q.pop('until')
        pl.append(q)
    if pl:
        tgt = s['props'] if s['tpl'] in ('shot', 'shotline', 'screen', 'cutout') else s['props'].setdefault('_p', {})
        if s['tpl'] in ('shot', 'shotline', 'screen', 'cutout'): s['props']['punches'] = pl
        else: s['props']['punches'] = pl
json.dump(dict(total=total, lines=lines, shots=shots), open(f"{ROOT}/rm/src/timeline.json", "w"))
short = [(s['line'], s['tpl'], s['dur']) for s in shots if s['dur'] < .9]
print('shots', len(shots), 'total', total, 'avg', round(total / len(shots), 2), 's/shot; short:', short)
