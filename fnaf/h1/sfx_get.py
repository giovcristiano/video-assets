"""Fetch the sound effects (Mixkit free licence, URLs in v6/sfx_index.json) on the render box:  python h1/sfx_get.py  ->  $VIDEO_ASSETS/assets/sfx"""
import json, os, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VA = os.environ.get('VIDEO_ASSETS', '/dev/shm/tg/stardew')
n = 0
for x in json.load(open(f'{ROOT}/v6/sfx_index.json')):
    out = f"{VA}/{x['file']}"; os.makedirs(os.path.dirname(out), exist_ok=True)
    if not os.path.exists(out) or os.path.getsize(out) < 2000: subprocess.run(['curl', '-sL', '-m', '60', '-A', 'Mozilla/5.0', '-o', out, x['source']])
    n += os.path.exists(out) and os.path.getsize(out) > 2000
print('sfx', n)
