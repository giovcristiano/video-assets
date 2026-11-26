# build_full.py : specs/*.json + scene_inputs.json + the narration timeline -> v1full/scenes.js and v1full/v1full.html
import json, re, glob, os, sys
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); P = K + '/' + sys.argv[1]; F = K + '/' + sys.argv[2]; TL = sys.argv[3]; TOTAL = float(sys.argv[4])
src = open(K + '/reality-bending/kit/build/' + TL).read(); L = json.loads(src[src.index('{'):src.rindex('}') + 1])
WD = [(it['t0'] + w['t0'], re.sub(r"[^a-z0-9']", '', w['w'].lower())) for it in L['items'] if it.get('words') for w in it['words']]
norm = lambda s: [re.sub(r"[^a-z0-9']", '', x) for x in s.lower().replace('-', ' ').split() if re.sub(r"[^a-z0-9']", '', x)]
def cue_time(phrase, a, b):
    return cue_time1(norm(phrase), a, b) or cue_time1([re.sub(r"[^a-z0-9']", '', x) for x in phrase.lower().split() if re.sub(r"[^a-z0-9']", '', x)], a, b)
def cue_time1(toks, a, b):
    for i, (t, w) in enumerate(WD):
        if t < a - .3 or t > b: continue
        if [x[1] for x in WD[i:i + len(toks)]] == toks: return t
    # fall back to the first word of the phrase
    for t, w in WD:
        if a - .3 <= t <= b and toks and w == toks[0]: return t
    return None
S = json.load(open(P + '/scene_inputs.json')); out = []; errs = []
for i, s in enumerate(S):
    f = f"{P}/specs/{s['idx']}.json"
    if not os.path.exists(f): errs.append(f"missing spec {s['idx']}"); continue
    sp = json.load(open(f)); evs = []
    for e in sp.get('events', []):
        c = e.pop('cue', '@start')
        t = s['start'] + .15 if c == '@start' else cue_time(c, s['start'], s['end'])
        if t is None: errs.append(f"{s['idx']}: cue not found '{c}'"); continue
        e['t'] = round(t + float(e.pop('delay', 0) or 0) - .1, 3); evs.append(e)
    if len(evs) < 2: errs.append(f"{s['idx']}: only {len(evs)} events")
    out.append({'i': i, 'key': s['key'], 'name': s['name'], 'start': s['start'], 'end': s['end'], 'atmos': sp.get('atmos', {}), 'events': evs})
if errs: print('\n'.join(errs))
open(F + '/scenes.js', 'w').write('export const SC = ' + json.dumps(out) + ';\n')
h = open(K + '/v1full/v1t.html').read()
def rep(a, b):
    global h
    assert a in h, a[:70]; h = h.replace(a, b, 1)
rep("import { at } from '/v1words.js';", "import { at } from '/v1words.js';\nimport { SC } from '/scenes.js';")
rep("END = 190.6;", "END = %s;" % TOTAL)
rep("NAMES = [...REFN, ...NEWN], BASE = {};", "NAMES = [...new Set([...REFN, ...NEWN, ...SC.map(s => s.name)])], BASE = {};")
gx = open(K + '/v1plan/gx.js').read(); i = h.index('const CUTS = ['); h = h[:i] + gx + '\n' + h[i:]
i0 = h.index('const CUTS = ['); j = h.index("[174.11, 'v1pedestal']];") + len("[174.11, 'v1pedestal']];"); h = h[:i0] + "const CUTS = SC.map(s => [s.start, s.name, s]);" + h[j:]
rep("function scene(k, img, t, g, st) { const d = BASE[k], o = img.data; o.set(d); if (NX[k])", "function scene(k, img, t, g, st, sp) { const d = BASE[k], o = img.data; o.set(d); if (sp) GX(o, d, t, g, sp); else if (NX[k])")
rep("scene(CUTS[i][1], A, t, g, CUTS[i][0]); if (u < 1) { scene(CUTS[i - 1][1], B, t, g, CUTS[i - 1][0]);", "scene(CUTS[i][1], A, t, g, CUTS[i][0], CUTS[i][2]); if (u < 1) { scene(CUTS[i - 1][1], B, t, g, CUTS[i - 1][0], CUTS[i - 1][2]);")
open(F + '/full.html', 'w').write(h)
print('scenes', len(out), 'events', sum(len(o['events']) for o in out), 'errors', len(errs))
