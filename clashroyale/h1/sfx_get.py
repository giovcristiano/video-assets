"""Fetch the Mixkit sound effects listed in v6/sfx_index.json into $VIDEO_ASSETS/assets/sfx (free Mixkit licence; not kept in the repo).   VIDEO_ASSETS=<dir> python h1/sfx_get.py"""
import json, os, subprocess, concurrent.futures as cf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = os.environ.get('VIDEO_ASSETS', '/dev/shm/tg/royale/va'); I = json.load(open(f'{R}/v6/sfx_index.json')); os.makedirs(f'{D}/assets/sfx', exist_ok=True)
def g(x):
    f = f"{D}/{x['file']}"
    if not os.path.exists(f) or os.path.getsize(f) < 2000: subprocess.run(['curl', '-s', '-L', '-m', '60', '-A', 'Mozilla/5.0', '-o', f, x['source']])
    return os.path.getsize(f) if os.path.exists(f) else 0
with cf.ThreadPoolExecutor(8) as e: s = list(e.map(g, I))
print(len(I), 'effects,', sum(1 for v in s if v > 2000), 'fetched')
