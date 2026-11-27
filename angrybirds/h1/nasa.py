"""NASA Image Library photos (public domain): python3 h1/nasa.py key=nasa_id ...  -> rm/public/a/photos/<key>.jpg (1920 wide), credit in h1/photos.json"""
import sys, json, os, subprocess
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); pj = f'{ROOT}/h1/photos.json'; P = json.load(open(pj))
for a in sys.argv[1:]:
    key, nid = a.split('=')
    items = json.loads(subprocess.run(['curl', '-s', '-m', '40', f'https://images-api.nasa.gov/asset/{nid}'], capture_output=True, text=True).stdout)['collection']['items']
    hrefs = [i['href'] for i in items]; url = next((h for h in hrefs if '~large' in h), None) or next(h for h in hrefs if '~orig' in h)
    meta = json.loads(subprocess.run(['curl', '-s', '-m', '40', f'https://images-api.nasa.gov/search?nasa_id={nid}'], capture_output=True, text=True).stdout)['collection']['items'][0]['data'][0]
    raw = f'/tmp/_nasa_{key}.jpg'; subprocess.run(['curl', '-s', '-L', '-m', '120', '-o', raw, url.replace(' ', '%20')]); im = Image.open(raw).convert('RGB')
    if im.width < 1400:
        url = next(h for h in hrefs if '~orig' in h); subprocess.run(['curl', '-s', '-L', '-m', '200', '-o', raw, url.replace(' ', '%20')]); im = Image.open(raw).convert('RGB')
    if im.width > 1920: im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
    im.save(f'{ROOT}/rm/public/a/photos/{key}.jpg', quality=88); os.remove(raw)
    P[key] = dict(title=meta['title'], credit='NASA · Public domain', licence='Public domain', artist=meta.get('photographer') or 'NASA', url=f'https://images.nasa.gov/details/{nid}', src='nasa', size=list(im.size), desc=(meta.get('description') or '')[:400], date=meta.get('date_created', '')[:10])
    json.dump(P, open(pj, 'w'), indent=1, ensure_ascii=False); print(key, im.size, '|', P[key]['desc'][:150], flush=True)
