"""Stills for a contact sheet before rendering: one frame per scene (70% through) for the given parts.  python h1/fn_sheet.py 2 3 ...  -> rm/out/st/sheet_p<n>.jpg"""
import json, os, sys, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); spec = []; os.makedirs(f'{R}/rm/out/st', exist_ok=True)
for n in sys.argv[1:]:
    tl = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    for i, s in enumerate(tl['scenes']): spec.append(dict(comp=f'RSP{n}', t=round(s['start'] + min(.7 * s['dur'], s['dur'] - .4), 2), out=f'out/st/p{n}_{i:02d}.jpg'))
for s in spec:
    if os.path.exists(f"{R}/rm/{s['out']}"): os.remove(f"{R}/rm/{s['out']}")
json.dump(spec, open(f'{R}/rm/out/st/spec.json', 'w'))
subprocess.run('. /opt/nvm/nvm.sh; SCALE=0.34 node stills_multi.mjs out/st/spec.json', shell=True, cwd=f'{R}/rm', executable='/bin/bash')
for n in sys.argv[1:]:
    subprocess.run(f'ffmpeg -v error -y -pattern_type glob -i "p{n}_*.jpg" -vf "tile=4x6" -q:v 4 sheet_p{n}.jpg', shell=True, cwd=f'{R}/rm/out/st')
print('SHEETS', sys.argv[1:])
