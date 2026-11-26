"""Download 1920 px thumbnails of the Commons files in list.tsv to photos/g_<name>.jpg and write title, author, licence
to docs/photo_credits_gas.tsv. Polite: descriptive User-Agent, 4 s between files."""
import json, sys, urllib.request, urllib.parse, time, os, re, html
UA = {'User-Agent': 'NomicsTube-video/1.0 (photo sourcing for a documentary video)'}
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = f'{ROOT}/photos'
items = [l.rstrip('\n').split('\t') for l in open(sys.argv[1]) if l.strip()]
cred = {}
cp = f'{ROOT}/gas/ph/meta.json'
if os.path.exists(cp): cred = json.load(open(cp))
for i in range(0, len(items), 10):
    chunk = items[i:i + 10]
    if all(os.path.exists(f'{OUT}/g_{n}.jpg') and n in cred for n, _ in chunk): continue
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': '|'.join('File:' + t for _, t in chunk), 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiextmetadatafilter': 'LicenseShortName|Artist|ImageDescription', 'iiurlwidth': 1920, 'format': 'json'})
    for attempt in range(4):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30)); break
        except Exception as e:
            print('API retry', str(e)[:60], flush=True); time.sleep(20)
    norm = {n['to']: n['from'] for n in d['query'].get('normalized', [])}
    info = {norm.get(p['title'], p['title']): p['imageinfo'][0] for p in d['query']['pages'].values() if 'imageinfo' in p}
    for name, t in chunk:
        ii = info.get('File:' + t)
        if not ii: print('MISSING', name, t, flush=True); continue
        m = ii.get('extmetadata', {})
        clean = lambda k: re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', html.unescape(m.get(k, {}).get('value', '')))).strip()
        cred[name] = dict(title=t, author=clean('Artist'), licence=clean('LicenseShortName'), desc=clean('ImageDescription')[:300], w=ii['width'], h=ii['height'])
        json.dump(cred, open(cp, 'w'), indent=0)
        p = f'{OUT}/g_{name}.jpg'
        if os.path.exists(p): continue
        for attempt in range(3):
            try:
                data = urllib.request.urlopen(urllib.request.Request(ii['thumburl'], headers=UA), timeout=60).read()
                open(p, 'wb').write(data); print(name, len(data) // 1024, 'KB', flush=True); break
            except Exception as e:
                print('ERR', name, str(e)[:60], flush=True); time.sleep(25)
        time.sleep(4)
    time.sleep(3)
print('done', sum(os.path.exists(f'{OUT}/g_{n}.jpg') for n, _ in items), 'of', len(items))
