# build_tl_mw.py : builds layout_mw.json + /home/claude/build/mw/mw_tl.js
# Real word timings for every chapter that has aligned audio; estimated timings (PROV) for chapters with no audio yet.
import json, sys, os
sys.path.insert(0, '/home/claude/mw'); import alignlib_mw as A
S = json.load(open('/home/claude/mw/mw_script.json'))['chapters']
REAL = {}
for fn, wav in [('/home/claude/mw/align_mw.json', '/home/claude/mw/vo/mw48.wav'), ('/home/claude/mw/align_e13.json', '/home/claude/mw/vo/e13_48.wav')]:
    if os.path.exists(fn) and '--fake' not in sys.argv:
        for a in json.load(open(fn)): a['file'] = wav; REAL[a['id']] = a
AL = {}; PROV = []
for ch in S:
    if ch['id'] in REAL: AL[ch['id']] = REAL[ch['id']]; continue
    t = 0.45; Wd = []
    for x in A.words_of(ch):
        if Wd and x['para'] != Wd[-1]['para']: t += .55
        d = .18 + .045 * len(x['w']); Wd.append({'w': x['w'], 'd': x['d'], 't0': round(t, 3), 't1': round(t + d, 3), 'para': x['para']}); t += d + .07
    AL[ch['id']] = {'id': ch['id'], 'start': 0, 'end': t, 'words': Wd}; PROV.append(ch['id'])
items, vo = [], []
TITLE, CARD, CARD1, GAP = 4.4, 3.6, 3.2, .7
def add_chapter(ci, zero, first_t0):
    ch = S[ci]; al = AL[ch['id']]; Wd = al['words']
    if ch['id'] not in PROV: vo.append({'id': ch['id'], 'src0': al['start'], 'src1': al['end'], 'dst': round(zero, 3), 'file': al['file']})
    paras = sorted(set(x['para'] for x in Wd)); starts = []
    for p in paras:
        fw = next(x for x in Wd if x['para'] == p); starts.append(first_t0 if p == 0 else zero + fw['t0'] - .3)
    for k, p in enumerate(paras):
        t0 = starts[k]
        items.append({'id': f"{ch['id']}_{p+1}", 'kind': 'scene', 'ch': ch['id'], 'para': p, 't0': round(t0, 3), 'trans': 'zoom' if k % 2 == 0 else 'drift',
                      'words': [{'w': x['w'], 'd': x['d'], 't0': round(zero + x['t0'] - t0, 3), 't1': round(zero + x['t1'] - t0, 3)} for x in Wd if x['para'] == p]})
    return zero + Wd[-1]['t1']
end = add_chapter(0, .5, 0.0); t = end + .6
items.append({'id': 'title', 'kind': 'title', 't0': round(t, 3), 'trans': 'zoom', 'words': []}); t += TITLE
for ci in range(1, len(S)):
    cd = CARD1 if ci == 1 else CARD
    if ci > 1: t = end + GAP
    items.append({'id': f"card_{S[ci]['id']}", 'kind': 'card', 'ch': S[ci]['id'], 'n': ci, 'title': S[ci]['title'], 'line': S[ci]['card'], 't0': round(t, 3), 'trans': 'zoom', 'words': []})
    t += cd; end = add_chapter(ci, t + .2, t)
total = round(end + 2.4, 3)
for i, it in enumerate(items): it['dur'] = round((items[i + 1]['t0'] if i + 1 < len(items) else total) - it['t0'], 3)
json.dump({'items': items, 'vo': vo, 'total': total, 'prov': PROV}, open('/home/claude/mw/layout_mw.json', 'w'))
open('/home/claude/build/mw/mw_tl.js.new', 'w').write('const LTL = ' + json.dumps({'total': total, 'items': items}) + ';\n'); os.replace('/home/claude/build/mw/mw_tl.js.new', '/home/claude/build/mw/mw_tl.js')
print('total', total, 's =', round(total / 60, 2), 'min; frames', int(round(total * 30)), '; items', len(items), '; scenes', sum(i['kind'] == 'scene' for i in items), '; estimated chapters:', PROV)
for it in items:
    if it['kind'] != 'scene': print(f"  {it['id']:10} {it['t0']:8.2f} dur {it['dur']:.2f}")
sc = sorted((round(i['dur'], 1), i['id']) for i in items if i['kind'] == 'scene'); print('shortest', sc[:5]); print('longest', sc[-6:])
