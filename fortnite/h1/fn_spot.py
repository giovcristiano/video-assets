"""spot-check stills for named scenes (one late in the scene, one inside every cutaway):  python h1/fn_spot.py 1:tease,mix 2:mini ...  -> rm/out/st/w*.jpg and ws.jpg"""
import json, os, sys, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); spec = []; os.makedirs(f'{R}/rm/out/st', exist_ok=True)
for a in sys.argv[1:]:
    n, names = a.split(':'); names = names.split(','); d = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    for s in d['scenes']:
        if s['name'] in names or names == ['all']:
            spec.append(dict(comp=f'RSP{n}', t=round(s['start'] + min(.8 * s['dur'], s['dur'] - .4), 2), out=f"out/st/w{n}_{s['name']}_z.jpg"))
            for e in s['props'].get('els', []) if s['comp'] == 't' else []:
                if e.get('k') == 'zphoto' and isinstance(e.get('at'), (int, float)) and e.get('len'): spec.append(dict(comp=f'RSP{n}', t=round(s['start'] + e['at'] + 1.3, 2), out=f"out/st/w{n}_{s['name']}_p{int(e['at'] * 10):03d}.jpg"))
json.dump(spec, open(f'{R}/rm/out/st/spot.json', 'w')); print(len(spec), 'stills')
subprocess.run('. /opt/nvm/nvm.sh; rm -f out/st/w*.jpg; SCALE=0.34 node stills_multi.mjs out/st/spot.json | tail -1; cd out/st; ffmpeg -v error -y -pattern_type glob -i "w*.jpg" -vf "scale=480:270,tile=6x9" -q:v 4 ws.jpg', shell=True, cwd=f'{R}/rm', executable='/bin/bash')
