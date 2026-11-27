"""Rebuild the Commons credits in h1/photos.json from the fetch lists (two machines wrote the file at once during the rework, so it is rebuilt in one pass):
  python3 h1/fn_credits.py   (then python3 h1/fn_official.py h1/lists/cdx_topics.txt h1/lists/cdx_fortnite.txt for Epic's own images)"""
import sys, os, json, time, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commons import api, clean, ROOT
want = {}
for f in ('fn_photos.txt', 'fn_photos2.txt', 'fn_photos3.txt'):
    if os.path.exists(f'{ROOT}/h1/{f}'):
        for l in open(f'{ROOT}/h1/{f}'):
            if '|' in l: k, t = l.strip().split('|')[:2]; want[k] = t
pj = f'{ROOT}/h1/photos.json'
try: P = json.load(open(pj))
except Exception: P = {}
keys = [k for k in want if os.path.exists(f'{ROOT}/rm/public/a/photos/{k}.jpg')]; by = {want[k]: k for k in keys}; ts = list(by)
for i in range(0, len(ts), 40):
    r = api({'action': 'query', 'titles': '|'.join(ts[i:i + 40]), 'prop': 'imageinfo', 'iiprop': 'extmetadata'}); norm = {n['to']: n['from'] for n in r['query'].get('normalized', [])}
    for pg in r['query']['pages'].values():
        if 'imageinfo' not in pg: continue
        t = norm.get(pg['title'], pg['title']); k = by.get(t) or by.get(pg['title'])
        if not k: continue
        m = pg['imageinfo'][0].get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value')); art = clean(m.get('Artist', {}).get('value'))
        P[k] = dict(title=pg['title'], credit=f'{art} · {lic}' if art else lic, licence=lic, artist=art, url='https://commons.wikimedia.org/wiki/' + urllib.parse.quote(pg['title'].replace(' ', '_')), date=clean(m.get('DateTimeOriginal', {}).get('value'))[:20], src='commons')
    time.sleep(6)
P = {k: v for k, v in P.items() if os.path.exists(f'{ROOT}/rm/public/a/photos/{k}.jpg')}
json.dump(P, open(pj, 'w'), indent=1); print(len(P), 'credits;', 'without one:', sorted(f[:-4] for f in os.listdir(f'{ROOT}/rm/public/a/photos') if f[:-4] not in P))
