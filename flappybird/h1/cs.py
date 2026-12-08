"""Search Wikimedia Commons for free-licence landscape photographs at least 1900 px wide.  python3 h1/cs.py queries.txt [per query] > found.txt
One API call per query (generator=search with imageinfo). Lines: width x height | licence | File:Title"""
import sys, json, re, time, subprocess, urllib.parse
UA = 'DocPhotoFetch/1.1 (documentary photo research; sequential, low volume)'; N = int(sys.argv[2]) if len(sys.argv) > 2 else 8
for q in open(sys.argv[1]):
    q = q.strip()
    if not q or q.startswith('#'): continue
    u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=40&gsrsearch=' + urllib.parse.quote(q + ' filetype:bitmap') + '&prop=imageinfo&iiprop=size|extmetadata&iiextmetadatafilter=LicenseShortName'
    d = {}
    for k in range(4):
        try: d = json.loads(subprocess.run(['curl', '-s', '-m', '40', '-A', UA, u], capture_output=True, text=True).stdout); break
        except Exception: time.sleep(8 + 10 * k)
    out = []
    for p in sorted((d.get('query') or {}).get('pages', {}).values(), key=lambda p: p.get('index', 99)):
        ii = (p.get('imageinfo') or [{}])[0]; w, h = ii.get('width', 0), ii.get('height', 0); lic = ((ii.get('extmetadata') or {}).get('LicenseShortName') or {}).get('value', '')
        if w >= 1900 and w > h * 1.2 and re.search(r'\.jpe?g$', p['title'], re.I) and re.search(r'CC0|CC BY|Public domain|PD', lic, re.I) and 'NC' not in lic and 'ND' not in lic: out.append(f'{w}x{h} | {lic} | {p["title"]}')
    print(f'### {q} ({len(out)})'); print('\n'.join(out[:N]), flush=True); time.sleep(1.2)
