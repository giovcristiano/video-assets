"""Fetch the Mixkit sound effects the mixer uses (v6/sfx_index.json lists each file's public source URL) into assets/sfx/."""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(f'{ROOT}/assets/sfx', exist_ok=True)
def get(x):
    p = f"{ROOT}/{x['file']}"
    if not (os.path.exists(p) and os.path.getsize(p) > 1000): subprocess.run(['curl', '-s', '-L', '-o', p, x['source']])
    return os.path.exists(p) and os.path.getsize(p) > 1000
d = json.load(open(f'{ROOT}/v6/sfx_index.json'))
with ThreadPoolExecutor(12) as ex: r = list(ex.map(get, d))
print('sfx', sum(r), 'of', len(d))
