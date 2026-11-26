"""Index the public Clash of Clans fan kit (fankit.supercell.com, library 338) -> h1/fankit.json: [title, ext, w, h, url, tags].  python h1/fankit_index.py"""
import json, subprocess, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out = []; page = 1
while True:
    r = subprocess.run(['curl', '-s', '-m', '90', '-A', 'Mozilla/5.0', f'https://fankit.supercell.com/api/assets/search/338?limit=500&page={page}&order=NEWEST'], capture_output=True, text=True).stdout
    d = json.loads(r); a = d.get('data') or d.get('assets') or []
    if page == 1: print({k: (type(v).__name__, len(v) if hasattr(v, '__len__') else v) for k, v in d.items()}); print(json.dumps(a[0])[:3000] if a else d.keys())
    if not a: break
    out += a; print(page, len(out), flush=True); page += 1
    if page > 40: break
json.dump(out, open(f'{ROOT}/h1/fankit_raw.json', 'w'))
