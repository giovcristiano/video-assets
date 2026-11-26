"""Download 1920 px copies of the Commons files in a list. usage: python3 ph/dl.py <key> <prefix> <list.tsv>
list.tsv: name<TAB>Commons file title (no "File:"). Writes photos/<prefix><name>.jpg and <key>/ph/meta.json
(title, author, licence, description, size for every file). Safe to run again: finished files are skipped."""
import json, sys, urllib.request, urllib.parse, time, os, re, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _rate import wait
UA = {'User-Agent': 'EconomicsOfX-video/1.0 (photo sourcing for a documentary video)'}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
key, pre, lst = sys.argv[1:4]
OUT = f'{ROOT}/photos'
items = [l.rstrip('\n').split('\t')[:2] for l in open(lst) if l.strip() and not l.startswith('#')]
cp = f'{ROOT}/{key}/ph/meta.json'
cred = json.load(open(cp)) if os.path.exists(cp) else {}
for i in range(0, len(items), 10):
    chunk = items[i:i + 10]
    if all(os.path.exists(f'{OUT}/{pre}{n}.jpg') and n in cred and cred[n]['title'] == t for n, t in chunk): continue
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': '|'.join('File:' + t for _, t in chunk), 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiextmetadatafilter': 'LicenseShortName|Artist|ImageDescription|Credit', 'iiurlwidth': 1920, 'format': 'json'})
    d = None
    for attempt in range(4):
        wait(4)
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30)); break
        except Exception as e:
            print('API retry', str(e)[:60], flush=True); time.sleep(20)
    if d is None: continue
    norm = {n['to']: n['from'] for n in d['query'].get('normalized', [])}
    info = {norm.get(p['title'], p['title']): p['imageinfo'][0] for p in d['query']['pages'].values() if 'imageinfo' in p}
    for name, t in chunk:
        ii = info.get('File:' + t)
        if not ii: print('MISSING', name, t, flush=True); continue
        m = ii.get('extmetadata', {})
        clean = lambda k: re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', html.unescape(m.get(k, {}).get('value', '')))).strip()
        p = f'{OUT}/{pre}{name}.jpg'
        if name in cred and cred[name]['title'] != t and os.path.exists(p): os.rename(p, p + '.old')
        cred[name] = dict(title=t, author=clean('Artist'), licence=clean('LicenseShortName'), credit=clean('Credit')[:200], desc=clean('ImageDescription')[:300], w=ii['width'], h=ii['height'])
        json.dump(cred, open(cp, 'w'), indent=0)
        if os.path.exists(p): continue
        for attempt in range(3):
            wait(4)
            try:
                data = urllib.request.urlopen(urllib.request.Request(ii['thumburl'], headers=UA), timeout=60).read()
                open(p, 'wb').write(data); print(name, len(data) // 1024, 'KB', flush=True); break
            except Exception as e:
                print('ERR', name, str(e)[:60], flush=True); time.sleep(25)
print('done', sum(os.path.exists(f'{OUT}/{pre}{n}.jpg') for n, _ in items), 'of', len(items))
