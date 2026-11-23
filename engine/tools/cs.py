"""Search Wikimedia Commons for openly licensed landscape photos. Run on a machine with open network (Gio's computer via device_bash).
usage: python3 cs.py "query one" "query two" ...   (queries may use intitle: or incategory:"...")"""
import json, sys, urllib.request, urllib.parse, re, html, time
UA = {'User-Agent': 'EconomicsOfX-video/1.0 (photo sourcing for a documentary video)'}
OK = ('CC BY', 'CC0', 'Public domain', 'CC BY-SA', 'PD')


def q(s, lim=40):
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'generator': 'search', 'gsrsearch': 'filetype:bitmap ' + s, 'gsrnamespace': 6, 'gsrlimit': lim,
        'prop': 'imageinfo', 'iiprop': 'size|extmetadata', 'iiextmetadatafilter': 'LicenseShortName|Artist', 'format': 'json'})
    d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25))
    out = []
    for p in sorted(d.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99)):
        ii = p['imageinfo'][0]; w, h = ii['width'], ii['height']; m = ii.get('extmetadata', {})
        lic = m.get('LicenseShortName', {}).get('value', '')
        art = re.sub('<[^>]+>', '', html.unescape(m.get('Artist', {}).get('value', ''))).strip().replace('\n', ' ')[:28]
        if w < 2000 or w < h * 1.2 or not lic.startswith(OK):
            continue
        out.append('%s | %dx%d | %s | %s' % (p['title'][5:], w, h, lic, art))
    return out


for s in sys.argv[1:]:
    time.sleep(6)          # be gentle: the API answers 429 when rushed
    print('##', s)
    try:
        for l in q(s)[:9]:
            print(l)
    except Exception as e:
        print('ERR', e)
