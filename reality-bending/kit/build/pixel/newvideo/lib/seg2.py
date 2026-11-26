# seg2.py TIMELINE.js OUTDIR : ~9 s scenes on sentence ends, merge scenes under 4 s, write v_scenes.json and batch0-2.json
import json, subprocess, sys
tl, od = sys.argv[1], sys.argv[2]
subprocess.run(['node', '/private/tmp/claude-501/-Users-giovanni-Desktop-FINALLY-50--QUIETER-TRANSURFER-FINAL-KIT-/1a40a5cd-7750-4a48-bfa3-6e146d17e6bd/scratchpad/new/fv/seg.js', tl, od + '/v_scenes.json'], check=True)
s = json.load(open(od + '/v_scenes.json')); out = []
for o in s:
    if o['kind'] == 'scene' and o['t1'] - o['t0'] < 4 and out and out[-1]['kind'] == 'scene':
        out[-1]['t1'] = o['t1']; out[-1]['text'] += ' ' + o['text']
    else: out.append(dict(o))
fin = []; i = 0
while i < len(out):
    o = out[i]
    if o['kind'] == 'scene' and o['t1'] - o['t0'] < 4 and i + 1 < len(out) and out[i + 1]['kind'] == 'scene':
        n = dict(out[i + 1]); n['t0'] = o['t0']; n['text'] = o['text'] + ' ' + n['text']; fin.append(n); i += 2; continue
    fin.append(o); i += 1
json.dump(fin, open(od + '/v_scenes.json', 'w'), indent=1)
sc = [dict(o, idx=i) for i, o in enumerate(fin) if o['kind'] == 'scene']; d = [o['t1'] - o['t0'] for o in sc]
print(len(sc), 'scenes', round(min(d), 1), round(max(d), 1))
for k in range(3): json.dump(sc[k * len(sc) // 3:(k + 1) * len(sc) // 3], open(f'{od}/batch{k}.json', 'w'), indent=1)
