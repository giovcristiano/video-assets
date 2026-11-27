"""Stills from inside footage clips, before rendering everything:  python h1/fn_vidstills.py [every]  -> rm/out/vs/sheet_<n>.jpg (one frame from the middle of every n-th clip, full frame and behind devices)"""
import json, os, sys, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); every = int(sys.argv[1]) if len(sys.argv) > 1 else 1; spec = []; os.makedirs(f'{R}/rm/out/vs', exist_ok=True)
for f in os.listdir(f'{R}/rm/out/vs'): os.remove(f'{R}/rm/out/vs/{f}')
i = 0
for n in range(1, 10):
    tl = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    for s in tl['scenes']:
        for e in s.get('props', {}).get('els', []):
            for v in ([dict(src=e['src'], at=e['at'], len=e['len'])] if e.get('k') == 'fn_vid' else e.get('vbg', [])):
                if i % every == 0: spec.append(dict(comp=f'RSP{n}', t=round(s['start'] + v['at'] + min(v['len'] * .5, v['len'] - .3), 2), out=f'out/vs/{i:03d}.jpg'))
                i += 1
json.dump(spec, open(f'{R}/rm/out/vs/spec.json', 'w')); print(len(spec), 'stills')
subprocess.run('. /opt/nvm/nvm.sh; SCALE=0.25 node stills_multi.mjs out/vs/spec.json > out/vs/log.txt 2>&1', shell=True, cwd=f'{R}/rm', executable='/bin/bash')
subprocess.run('ffmpeg -v error -y -pattern_type glob -i "[0-9]*.jpg" -vf "tile=6x6" -q:v 4 sheet_%d.jpg', shell=True, cwd=f'{R}/rm/out/vs'); print('VSDONE')
