"""Wikimedia Commons: search files (with licence, author, size) and fetch a chosen one at a set width, logging the credit in h1/photos.json.
  python3 h1/commons.py search "<query>" [n]      python3 h1/commons.py get <key> "<File:Title.jpg>" [width]"""
import sys, json, os, time, re, html, urllib.parse, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); UA = 'TycoonMediaDocumentary/1.0 (film research; low volume)'
API = 'https://commons.wikimedia.org/w/api.php'
def api(params):
    q = API + '?' + urllib.parse.urlencode({**params, 'format': 'json'})
    for i in range(3):
        r = subprocess.run(['curl', '-s', '-m', '40', '-A', UA, q], capture_output=True, text=True)
        if r.stdout.startswith('{'): return json.loads(r.stdout)
        time.sleep(4 * (i + 1))
    raise SystemExit('api failed: ' + r.stdout[:200])
def clean(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
def info(titles, width=None):
    p = {'action': 'query', 'titles': '|'.join(titles), 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime'}
    if width: p['iiurlwidth'] = width
    return api(p)['query']['pages'].values()
if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'search':
        n = int(sys.argv[3]) if len(sys.argv) > 3 else 8
        r = api({'action': 'query', 'list': 'search', 'srsearch': sys.argv[2], 'srnamespace': 6, 'srlimit': n})
        ts = [x['title'] for x in r['query']['search'] if re.search(r'\.(jpe?g|png)$', x['title'], re.I)]
        for pg in info(ts) if ts else []:
            ii = pg['imageinfo'][0]; m = ii.get('extmetadata', {})
            print(f"{ii['width']}x{ii['height']} | {clean(m.get('LicenseShortName', {}).get('value'))} | {clean(m.get('Artist', {}).get('value'))[:40]} | {clean(m.get('DateTimeOriginal', {}).get('value'))[:20]} | {pg['title']}")
    elif cmd == 'get':
        key, title = sys.argv[2], sys.argv[3]; width = int(sys.argv[4]) if len(sys.argv) > 4 else 2560
        width = min(width, 1920)                       # Wikimedia throttles originals and odd sizes: only its standard thumbnail widths (1920, 1280, 960) are fetched
        pg = list(info([title], width))[0]; ii = pg['imageinfo'][0]; m = ii.get('extmetadata', {})
        if ii['width'] <= width:
            width = 1280 if ii['width'] > 1280 else 960 if ii['width'] > 960 else 500; time.sleep(2); pg = list(info([title], width))[0]; ii = pg['imageinfo'][0]; m = ii.get('extmetadata', {})
        lic = clean(m.get('LicenseShortName', {}).get('value')); art = clean(m.get('Artist', {}).get('value'))
        assert re.search(r'(CC0|CC BY|Public domain|PD)', lic, re.I) and 'NC' not in lic and 'ND' not in lic, ('licence', lic)
        url = ii.get('thumburl') if ii['width'] > width else ii['url']
        os.makedirs(f'{ROOT}/dl_photos', exist_ok=True); out = f'{ROOT}/dl_photos/{key}.jpg'
        subprocess.run(['curl', '-s', '-m', '120', '-A', UA, '-o', out, url], check=True)
        sz = os.path.getsize(out); assert sz > 20000, ('small file', sz, open(out, 'rb').read(200))
        pj = f'{ROOT}/h1/photos.json'; P = json.load(open(pj)) if os.path.exists(pj) else {}
        P[key] = dict(title=title, credit=f'{art} · {lic}' if art else lic, licence=lic, artist=art, url=f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}", date=clean(m.get('DateTimeOriginal', {}).get('value'))[:20], src='commons')
        json.dump(P, open(pj, 'w'), indent=1); print(key, sz, ii['width'], 'x', ii['height'], '|', P[key]['credit'])
