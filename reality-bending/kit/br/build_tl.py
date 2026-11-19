import json
S = json.load(open('script20.json'))
ALL = {}
for fn, wav in [('align.json', '/home/claude/br/vo/narration48.wav'), ('align_new.json', '/home/claude/br/vo/new48.wav')]:
    for a in json.load(open(fn)): a['file'] = wav; ALL[a['id']] = a
chs = [S['intro']] + S['chapters']
items, vo = [], []
TITLE, CARD, CARD1, GAP = 4.4, 3.6, 3.2, .7
def add_chapter(ci, zero, first_t0):
    ch = chs[ci]; al = ALL[ch['id']]; Wd = al['words']
    vo.append({'id': ch['id'], 'src0': al['start'], 'src1': al['end'], 'dst': round(zero, 3), 'file': al['file']})
    paras = sorted(set(x['para'] for x in Wd))
    starts = []
    for p in paras:
        fw = next(x for x in Wd if x['para'] == p)
        starts.append(first_t0 if p == 0 else zero + fw['t0'] - .3)
    for k, p in enumerate(paras):
        t0 = starts[k]
        items.append({'id': f"{ch['id']}_{p+1}", 'kind': 'scene', 'ch': ch['id'], 'para': p, 't0': round(t0, 3),
                      'trans': 'zoom' if (k % 2 == 0) else 'drift',
                      'words': [{'w': x['w'], 'd': x['d'], 't0': round(zero + x['t0'] - t0, 3), 't1': round(zero + x['t1'] - t0, 3)} for x in Wd if x['para'] == p]})
    return zero + Wd[-1]['t1']
end = add_chapter(0, .5, 0.0)
t = end + .6
items.append({'id': 'title', 'kind': 'title', 't0': round(t, 3), 'trans': 'zoom', 'words': []}); t += TITLE
for ci in range(1, len(chs)):
    cd = CARD1 if ci == 1 else CARD
    if ci > 1: t = end + GAP
    items.append({'id': f"card_{chs[ci]['id']}", 'kind': 'card', 'ch': chs[ci]['id'], 'n': ci, 'title': chs[ci]['title'], 'line': chs[ci]['card'], 't0': round(t, 3), 'trans': 'zoom', 'words': []})
    t += cd
    end = add_chapter(ci, t + .2, t)
total = round(end + 2.4, 3)
for i, it in enumerate(items): it['dur'] = round((items[i + 1]['t0'] if i + 1 < len(items) else total) - it['t0'], 3)
json.dump({'items': items, 'vo': vo, 'total': total}, open('layout.json', 'w'))
open('/home/claude/build/web/long_tl.js', 'w').write('const LTL = ' + json.dumps({'total': total, 'items': items}) + ';\n')
print('total', total, 's =', round(total / 60, 2), 'min; frames', int(total * 30), '; items', len(items))
for it in items:
    if it['kind'] != 'scene': print(f"  {it['id']:10} {it['t0']:8.2f} dur {it['dur']:.2f}")
print('shortest scenes', sorted((round(i['dur'], 1), i['id']) for i in items if i['kind'] == 'scene')[:6])
print('longest scenes', sorted((round(i['dur'], 1), i['id']) for i in items if i['kind'] == 'scene')[-6:])
