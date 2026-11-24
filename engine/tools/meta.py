"""Author and licence of Commons files, for the credits list. Run on Gio's computer.
usage: python3 meta.py list.txt [name,name,...]     (list.txt lines: short_name|Commons file title)"""
import json, sys, urllib.request, urllib.parse, re, html, time
UA = {'User-Agent': 'EconomicsOfX-video/1.0 (photo sourcing for a documentary video)'}
items = [l.rstrip('\n').split('|', 1) for l in open(sys.argv[1]) if l.strip()]
want = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None
items = [(n, t) for n, t in items if not want or n in want]
for i in range(0, len(items), 25):
    ch = items[i:i + 25]
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': '|'.join('File:' + t for _, t in ch), 'prop': 'imageinfo',
                                                                         'iiprop': 'extmetadata', 'iiextmetadatafilter': 'LicenseShortName|Artist', 'format': 'json'})
    d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30))
    norm = {n['to']: n['from'] for n in d['query'].get('normalized', [])}
    info = {norm.get(p['title'], p['title']): p.get('imageinfo', [{}])[0].get('extmetadata', {}) for p in d['query']['pages'].values()}
    for n, t in ch:
        m = info.get('File:' + t, {})
        art = re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', html.unescape(m.get('Artist', {}).get('value', ''))).strip())[:60]
        print(n + ' | ' + art + ' | ' + m.get('LicenseShortName', {}).get('value', '?'))
    time.sleep(3)
