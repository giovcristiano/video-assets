"""Build rm/src/effort.json: the real timeline of the finished film (every scene, narration line, music bed and sound),
for the closing "this video" scene. Nothing in it is invented: it is read from the nine part timelines and mixes.  python3 h1/effort_data.py"""
import json, os, re, glob, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
TITLES = {}
for m in re.finditer(r"CARD\((\d), '([^']+)'", open(f'{here}/build.py').read()): TITLES[int(m.group(1))] = m.group(2)
TITLES[1] = 'Cold open'
# which scene components show a real page or figure (Shot / DocPan), a photo or footage, or a drawn device
kind_of = {}
for f in glob.glob(f'{root}/rm/src/*.jsx'):
    src = open(f).read(); bodies = {}
    for m in re.finditer(r'^const (\w+) = ', src, re.M):
        nxt = re.search(r'^(const|export) ', src[m.end():], re.M); bodies[m.group(1)] = src[m.start(): m.end() + (nxt.start() if nxt else len(src))]
    for m in re.finditer(r"['\"]?(\w+)['\"]?: (\w+)[,}]", src):
        key, comp = m.groups()
        if comp in bodies and re.match(r'(v\d|x\d|v7|c\d|s\d|p\d)', key):
            b = bodies[comp]; kind_of[key] = 1 if ('<Shot' in b or 'DocPan' in b) else 2 if ('<Full' in b or '<Photo' in b or 'vid=' in b) else 0
out = {'parts': [], 'scenes': [], 'voice': [], 'beds': [], 'fx': []}; t0 = 0.; words = 0; shots = set()
vo = {r[1]: r[2] for r in json.load(open(f'{root}/tts/vo.json'))}
for n in range(1, 10):
    d = json.load(open(f'{root}/rm/src/h1_p{n}.json'))
    out['parts'].append({'n': n, 'title': TITLES.get(n, ''), 'start': round(t0, 2), 'dur': round(d['total'], 2)})
    for s in d['scenes']:
        out['scenes'].append([round(t0 + s['start'], 2), round(s['dur'], 2), kind_of.get(s.get('comp') or '', 0)])
        for k, v in s['cues'].items():
            if k.startswith('L_'):
                lid = k[2:]; out['voice'].append([round(t0 + s['start'] + v, 2), round(t0 + s['start'] + s['cues']['E_' + lid], 2)]); words += len(vo[lid].split())
    rec = json.loads(subprocess.run([sys.executable, f'{here}/effort_rec.py', str(n)], capture_output=True, text=True, check=True).stdout)
    out['beds'] += [[round(t0 + a, 2), round(t0 + b, 2)] for a, b, _ in rec['beds']]
    out['fx'] += [round(t0 + x, 2) for x in rec['fx']]
    t0 += d['total']
for f in glob.glob(f'{root}/rm/src/v7*.jsx'):
    for m in re.finditer(r'src=["{]\s*[`\'"]?([A-Za-z0-9_]+)', open(f).read()): shots.add(m.group(1))
have = {os.path.splitext(x)[0] for x in os.listdir(f'{root}/rm/public/a/shots')}
out['total'] = round(t0, 2)
out['stats'] = {'scenes': len(out['scenes']), 'lines': len(out['voice']), 'words': words, 'shots': len(shots & have), 'beds': len(out['beds']), 'sounds': len(out['fx']),
                'frames': int(round(t0 * 30)), 'pages': sum(1 for s in out['scenes'] if s[2] == 1)}
json.dump(out, open(f'{root}/rm/src/effort.json', 'w'))
print(out['stats'], out['total'], [(p['n'], p['title'], p['start']) for p in out['parts']])
