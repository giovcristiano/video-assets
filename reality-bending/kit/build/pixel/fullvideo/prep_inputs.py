# prep_inputs.py PLANDIR FULLDIR TOTAL : v_scenes.json + sheets -> scene_inputs.json, spec_in0-3.json; checks paintings
import json, glob, os, hashlib, sys
P, F, END = sys.argv[1], sys.argv[2], float(sys.argv[3])
items = json.load(open(P + '/v_scenes.json')); sh = {e['idx']: e for k in range(3) for e in json.load(open(f'{P}/sheet{k}.json'))}
out = []; pend = None
for i, o in enumerate(items):
    if o['kind'] in ('card', 'title'): pend = o['t0'] if pend is None else pend; continue
    e = sh[i]; start = pend if pend is not None else o['t0']; pend = None
    if not out: start = 0.0
    out.append({'idx': i, 'key': f'g{i}', 'name': e.get('reuse') or e['name'], 'start': round(start, 2), 't0': o['t0'], 't1': o['t1'], 'text': o['text'], 'plan_events': e['events'], 'plan_atmos': e.get('atmos', ''), 'scene': e['scene']})
for a, b in zip(out, out[1:]): a['end'] = b['start']
out[-1]['end'] = END; json.dump(out, open(P + '/scene_inputs.json', 'w'), indent=1)
d = [o['end'] - o['start'] for o in out]; print(len(out), 'scenes, min', round(min(d), 1), 'max', round(max(d), 1))
names = [e['name'] for k in range(4) for e in json.load(open(f'{P}/paint_job{k}.json'))]
files = {os.path.basename(p)[:-4] for p in glob.glob(F + '/px/*.png') if not p.endswith('_360.png')}
print('missing', set(o['name'] for o in out) - files)
h = {}
for n in names:
    if os.path.exists(f'{F}/px/{n}.png'): h.setdefault(hashlib.md5(open(f'{F}/px/{n}.png', 'rb').read()).hexdigest(), []).append(n)
print('duplicates', [v for v in h.values() if len(v) > 1])
n = len(out)
for k in range(4): json.dump(out[k * n // 4:(k + 1) * n // 4], open(f'{P}/spec_in{k}.json', 'w'), indent=1)
