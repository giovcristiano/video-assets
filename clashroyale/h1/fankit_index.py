"""Index the public Clash Royale fan kit (fankit.supercell.com, libraries 345 assets and 346 logos) -> h1/fankit_raw.json.  python h1/fankit_index.py"""
import json, subprocess, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out = []
for lib in (345, 346):
    page = 1
    while True:
        r = subprocess.run(['curl', '-s', '-m', '90', '-A', 'Mozilla/5.0', f'https://fankit.supercell.com/api/assets/search/{lib}?limit=500&page={page}&order=NEWEST'], capture_output=True, text=True).stdout
        d = json.loads(r); a = d.get('data') or []
        if page == 1: print(lib, d.get('total'), [(f['title'], [(i['name']) for i in f['items']]) for f in d.get('facettes', [])])
        if not a: break
        out += a; print(lib, page, len(out), flush=True); page += 1
        if page > 40: break
keep = ('title', 'ext', 'width', 'height', 'generic_url', 'created', 'file_size', 'is_image', 'is_video', 'id')
json.dump([{k: x.get(k) for k in keep} for x in out], open(f'{ROOT}/h1/fankit_raw.json', 'w'))
