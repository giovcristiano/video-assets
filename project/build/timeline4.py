"""durs.json + beats3.py -> rm/src/timeline.json (footage-first v3)."""
import json, sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from beats4 import B, CARDS, ORDER_INSERT, POOL, END_EXTRA

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = json.load(open(f"{ROOT}/tts/vo.json"))
TXT = {lid: txt for _, lid, txt in V}
D = json.load(open(f"{ROOT}/tts/durs.json"))
GAP, PARA_GAP, LEAD = .2, .4, .45

seq = []
import os as _os
STOP = _os.environ.get('STOP')
for ch, lid, _ in V:
    if STOP and lid == STOP: break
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
    idx = 0
    for word, text, opts in spec.get('labels', []):
        wt, idx = word_time(lid, word, idx); pa = start + wt
        owner = max([s for s in shots[first:] if s['start'] <= pa + 1e-6], key=lambda s: s['start'], default=shots[first])
        owner.setdefault('labels', []).append(dict(abs=pa, text=text, **opts))
    nxt = seq[k + 1] if k + 1 < len(seq) else None
    gap = 0 if kind == 'card' else (PARA_GAP if (nxt and nxt[1] == 'card') else GAP)
    t = start + dur + gap
shots.append(dict(tpl='endscreen', props={}, start=round(t, 3), line='end', punches=[]))
total = round(t + END_EXTRA, 3)
shots[0]['start'] = 0
# ---- split long footage shots into faster cuts (punch-in on same media, then related b-roll)
for i, s in enumerate(shots): s['end'] = shots[i + 1]['start'] if i + 1 < len(shots) else total
out = []; pool_i = {}
for s in shots:
    d = s['end'] - s['start']
    if s['tpl'] != 'shot' or d < 3.0:
        out.append(s); continue
    n = int(min(5, max(2, round(d / 2.0))))
    seglen = d / n
    key = s['line'][:2] if s['line'][:2] != 'ch' else 'c1'
    for j in range(n):
        q = dict(s); q['props'] = dict(s['props']); q['start'] = round(s['start'] + j * seglen, 3); q['punches'] = []; q['labels'] = []
        if j % 2 == 1:
            q['props']['zoom'] = 1.28; q['props']['focus'] = [35 + 30 * (j % 3) / 2, 40]; q['props']['kb'] = 'out' if s['props'].get('kb') != 'out' else 'in'
            q['props'].pop('tag', None)
        elif j > 0:
            pool = POOL.get(key, []); n_ = pool_i.get(key, 0); pool_i[key] = n_ + 1
            if pool: q['props']['media'] = pool[n_ % len(pool)]; q['props'].pop('tag', None); q['props'].pop('focus', None); q['props']['zoom'] = 1
            if q['props']['media'].endswith('.mp4'): q['props']['from'] = [3, 6, 1.5, 8][n_ % 4]
            else: q['props'].pop('from', None)
        q['props']['flash'] = s['props'].get('flash') if j == 0 else False
        out.append(q)
    for kind in ('punches', 'labels'):
        for p in s.get(kind, []):
            owner = max([q for q in out if q['line'] == s['line'] and q['start'] <= p['abs'] + 1e-6], key=lambda q: q['start'])
            owner.setdefault(kind, []).append(p)
shots = out
for i, s in enumerate(shots):
    s['end'] = shots[i + 1]['start'] if i + 1 < len(shots) else total
    s['dur'] = round(s['end'] - s['start'], 3)
    lb = []
    for l in sorted(s.pop('labels', []) or [], key=lambda p: p['abs']):
        q = dict(l); q['at'] = round(max(0, q.pop('abs') - s['start']), 3); q['until'] = round(min(s['dur'], q['at'] + 2.6), 3); lb.append(q)
    if lb: s['props']['labels'] = lb
    pl = []
    ps = sorted(s.pop('punches', []) or [], key=lambda p: p['abs'])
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
sub = min(lines, key=lambda l: abs(l["start"] - 150))["start"] + .3
prev = None
for i, sh in enumerate(shots):
    tp, pr = sh['tpl'], sh['props']
    if i == 0: tr = 'fade'
    elif tp in ('chapterg', 'titleg'): tr = 'cut'                       # they fly themselves
    elif prev['tpl'] in ('chapterg', 'titleg'): tr = 'cut'
    elif (tp in ('big', 'warn') and pr.get('glitch')) or pr.get('flash'): tr = 'cut'   # shock = hard cut
    elif pr.get('zoom', 1) > 1: tr = 'cut'                             # punch-in on same footage
    elif tp == 'cutout': tr = 'slide'                                  # person rises in
    elif tp in ('shotline', 'collage'): tr = 'flip'                    # paper drops in
    elif tp in ('screen', 'tv', 'terminal'): tr = 'zoom'               # dive into a screen
    elif tp == 'over' or tp in ('counter', 'bignum', 'bars', 'line'): tr = 'burn'  # light burst into numbers
    elif pr.get('tag'): tr = 'fly'                                     # new place / date: fly there
    elif sh['line'] != prev['line']: tr = 'push'                       # story moves forward
    else: tr = 'whip' if i % 3 == 0 else 'cut'
    sh['tr'] = tr; prev = sh
json.dump(dict(total=total, lines=lines, shots=shots, subscribe=round(sub, 2)), open(f"{ROOT}/rm/src/timeline.json", "w"))
short = [(s['line'], s['tpl'], s['dur']) for s in shots if s['dur'] < .9]
print('shots', len(shots), 'total', total, 'avg', round(total / len(shots), 2), 's/shot; short:', short)
