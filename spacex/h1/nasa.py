"""Photographs from NASA's own image library (images.nasa.gov). NASA's imagery is generally not copyrighted; each file's credit line is logged and shown.
  python3 h1/nasa.py search "<query>" [n]
  python3 h1/nasa.py get <nasa_id> <name>     -> rm/public/a/photos/<name>.jpg, credit in h1/photos.json
Never used for a photograph whose subject is a person, and never for an image the record credits to a company rather than to NASA."""
import sys, os, json, re, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); UA = {'User-Agent': 'sx-documentary-research/1.0'}
def J(u): return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60))
def search(q, n=6):
    d = J('https://images-api.nasa.gov/search?' + urllib.parse.urlencode(dict(q=q, media_type='image', page_size=n)))
    for i in d['collection']['items'][:n]:
        x = i['data'][0]; print(f"{x['nasa_id'][:28]:28s} | {x.get('date_created', '')[:10]} | {(x.get('photographer') or x.get('secondary_creator') or '-')[:26]:26s} | {x['title'][:60]:60s} | {re.sub(r'\s+', ' ', x.get('description', ''))[:150]}")
def get(nid, name):
    d = J('https://images-api.nasa.gov/search?' + urllib.parse.urlencode(dict(nasa_id=nid)))['collection']['items'][0]['data'][0]
    files = [f['href'] for f in J(f'https://images-api.nasa.gov/asset/{urllib.parse.quote(nid)}')['collection']['items']]; pick = next((f for f in files if '~large' in f), None) or next((f for f in files if '~orig' in f and f.lower().endswith(('.jpg', '.jpeg'))), None) or next(f for f in files if '~medium' in f)
    pick = pick.replace('http://', 'https://'); dst = f'{ROOT}/rm/public/a/photos/{name}.jpg'; data = urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(pick, safe=':/~'), headers=UA), timeout=180).read(); open(dst, 'wb').write(data)
    who = d.get('photographer') or d.get('secondary_creator') or ''; who = re.sub(r'^NASA\s*/\s*', '', who).strip()
    assert not re.search(r'spacex|boeing|blue origin|lockheed', who, re.I), ('credited to a company, not NASA', who)
    P = json.load(open(f'{ROOT}/h1/photos.json')) if os.path.exists(f'{ROOT}/h1/photos.json') else {}
    P[name] = dict(credit=f"Photo: NASA{'/' + who if who else ''}", title=d['title'], page=f'https://images.nasa.gov/details/{nid}', licence='NASA media (not copyrighted)', artist=who or 'NASA', ext='jpg', desc=re.sub(r'\s+', ' ', d.get('description', ''))[:240], date=d.get('date_created', '')[:10])
    json.dump(P, open(f'{ROOT}/h1/photos.json', 'w'), indent=1); from PIL import Image; print(name, Image.open(dst).size, '|', P[name]['credit'], '|', d['title'][:70])
if __name__ == '__main__':
    if sys.argv[1] == 'search': search(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 6)
    else: get(sys.argv[2], sys.argv[3])
