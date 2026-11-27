"""Keep the mix (Gio, 28 Nov 2026: footage is added, not a takeover). After a build, compares what is visible with and without the footage clips.
   python h1/mixaudit.py [-v]
Visible = an element is active and no later full-frame element in the scene's list is active on top of it (sampled every 0.1 s).
Prints: full-frame real pictures still seen for 1.5 s or more (Commons photographs and fan-kit art counted apart), every device that loses screen time to a clip,
and every Commons photograph that loses screen time."""
import json, os, sys, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PH = json.load(open(f'{R}/h1/photos.json'))
def A(c, v, d=0.):
    if v is None: return d
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, list): return c.get(v[0], 0) + v[1]
    return c.get(v, d)
def full(e):
    k = e['k']
    if k in ('zphoto', 'zvid'): return True
    if k == 'cr_emote': return bool(e.get('bg'))
    return k.startswith('cr_') or k in ('zpair', 'zshot', 'zdate', 'znum', 'zline', 'zwords', 'zlist')
NUM = re.compile(r'\d')
def vis(els, c, dur, skip_vid):
    E = [e for e in els if not (skip_vid and e['k'] == 'zvid')]; span = []
    for e in E: a = A(c, e.get('at')); b = A(c, e.get('out'), dur) if e.get('out') is not None else dur; span.append((a, min(b, dur)))
    seen = [0.] * len(E); t = 0.
    while t < dur:
        for i, e in enumerate(E):
            a, b = span[i]
            if a <= t < b and not any(full(E[j]) and span[j][0] <= t < span[j][1] for j in range(i + 1, len(E))): seen[i] += .1
        t += .1
    return {id(e): s for e, s in zip(E, seen)}
tot = {'commons': [0, 0], 'fankit': [0, 0], 'gio': [0, 0]}; dev_loss = []; ph_loss = []; v = '-v' in sys.argv
for n in range(10):
    d = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    for s in d['scenes']:
        c = s.get('cues') or {}; els = (s.get('props') or {}).get('els', []); dur = s['dur']
        w = vis(els, c, dur, False); wo = vis(els, c, dur, True)
        for e in els:
            if e['k'] == 'zvid': continue
            a, b = wo.get(id(e), 0), w.get(id(e), 0)
            if e['k'] == 'zphoto':
                src = PH.get(e['src'], {}).get('src', 'fankit'); src = src if src in tot else 'fankit'
                if a >= 1.5: tot[src][0] += 1; tot[src][1] += b >= 1.5
                if src == 'commons' and b < a - .3: ph_loss.append((n, s['name'], e['src'], round(a, 1), round(b, 1)))
            elif full(e) or e['k'] in ('cr_emote', 'zwho'):
                if b < a - .3: dev_loss.append((n, s['name'], e['k'], round(a, 1), round(b, 1), 'NUMBER' if NUM.search(json.dumps({k: x for k, x in e.items() if k not in ('at', 'out', 'k')})) else ''))
for k, (a, b) in tot.items(): print(f'full-frame pictures seen 1.5 s or more, {k}: {b} of {a} kept ({100 * b / max(a, 1):.0f}%)')
print('all real pictures: %d of %d kept' % (sum(x[1] for x in tot.values()), sum(x[0] for x in tot.values())))
print('Commons photographs losing time to a clip:', len(ph_loss)); [print('  ', x) for x in ph_loss]
print('devices losing time to a clip:', len(dev_loss)); [print('  ', x) for x in dev_loss]
