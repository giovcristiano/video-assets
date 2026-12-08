"""stills of named scenes:  python3 h1/zs.py <part> <out.jpg> scene[:fraction] ...   (fraction of the scene's length, default .85)"""
import sys, json, os, subprocess
R = os.path.dirname(os.path.abspath(__file__)); n, out = sys.argv[1], sys.argv[2]; d = json.load(open(f'{R}/../rm/src/sx_p{n}.json')); S = {s['name']: s for s in d['scenes']}; ts = []
for a in sys.argv[3:]:
    nm, _, f = a.partition(':'); s = S[nm]; ts.append(str(round(s['start'] + s['dur'] * float(f or .85), 2)))
subprocess.run(['python3', f'{R}/zsheet.py', n, out] + ts)
