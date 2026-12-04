"""Runs on a GitHub Actions runner (open network): Commons photos from h1/commons_list.txt and the official Minecraft trailers (uploaded by the
Minecraft channel) at up to 1080p. Everything lands in out/ and is attached to the draft release mc-src-draft by the workflow."""
import json, os, re, sys, time, html, subprocess, urllib.parse, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); OUT = 'out'; os.makedirs(f'{OUT}/photos', exist_ok=True); os.makedirs(f'{OUT}/yt', exist_ok=True)
UA = {'User-Agent': 'TropicDocResearch/1.1 (documentary photo research; sequential, low volume)'}
strip = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', s or ''))).strip()
have = json.load(open(f'{H}/commons_credits.json')); CR = {}
def get(u):
    for k in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=90).read()
        except Exception as e: print('retry', k, e, flush=True); time.sleep(10 * (k + 1))
for ln in open(f'{H}/commons_list.txt'):
    if not ln.strip() or ln.startswith('#'): continue
    key, title, what = [x.strip() for x in (ln.split('|') + ['', ''])[:3]]
    if key in have: continue
    r = get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 2560, 'format': 'json'}))
    if not r: print('FAIL meta', key); continue
    pg = next(iter(json.loads(r)['query']['pages'].values()))
    if 'imageinfo' not in pg: print('MISSING', key); continue
    ii = pg['imageinfo'][0]; em = ii.get('extmetadata', {}); url = ii.get('thumburl') if ii['width'] > 2560 else ii['url']
    b = get(url)
    if not b: print('FAIL img', key); continue
    ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower() or '.jpg'; open(f'{OUT}/photos/{key}{ext}', 'wb').write(b)
    CR[key] = dict(title=title, what=what, artist=strip(em.get('Artist', {}).get('value')), license=strip(em.get('LicenseShortName', {}).get('value')), page=ii.get('descriptionurl'), w=ii['width'], h=ii['height'], ext=ext)
    print('ok', key, CR[key]['license'], flush=True); time.sleep(2)
json.dump(CR, open(f'{OUT}/photos/credits.json', 'w'), indent=1, ensure_ascii=False)
T = [l.split(':', 1) for l in """xbox360: Minecraft Xbox 360 Edition trailer
pe: Minecraft Pocket Edition trailer
aquatic: Minecraft Update Aquatic official trailer
village: Minecraft Village and Pillage official trailer
nether: Minecraft Nether Update official trailer
caves1: Minecraft Caves and Cliffs Part I official trailer
caves2: Minecraft Caves and Cliffs Part II official trailer
wild: Minecraft The Wild Update official trailer
trails: Minecraft Trails and Tales official trailer
tricky: Minecraft Tricky Trials official trailer
garden: Minecraft The Garden Awakens official trailer
vibrant: Minecraft Vibrant Visuals trailer
copper: Minecraft The Copper Age official trailer
mounts: Minecraft Mounts of Mayhem official trailer
dungeons: Minecraft Dungeons launch trailer
legends: Minecraft Legends launch trailer
earth: Minecraft Earth reveal trailer
education: Minecraft Education Edition trailer
bedrock: Minecraft Better Together trailer
anniv10: Minecraft 10 year anniversary trailer
anniv15: Minecraft 15 year anniversary trailer""".split('\n')]
meta = []
for key, q in T:
    key = key.strip(); q = q.strip()
    j = subprocess.run(['yt-dlp', '--flat-playlist', '-J', f'ytsearch8:{q}'], capture_output=True, text=True)
    try: ents = json.loads(j.stdout)['entries']
    except Exception: print('SEARCH FAIL', key, j.stderr[-300:]); continue
    e = next((e for e in ents if (e.get('channel') or e.get('uploader') or '') in ('Minecraft',) and (e.get('duration') or 0) < 600), None)
    if not e: print('NO OFFICIAL', key, [(x.get('channel'), x.get('title')) for x in ents[:4]]); continue
    r = subprocess.run(['yt-dlp', '-q', '-f', 'bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080]', '--merge-output-format', 'mp4', '--ffmpeg-location', os.path.abspath('ffbin'), '-o', f'{OUT}/yt/{key}.mp4', 'https://www.youtube.com/watch?v=' + e['id']], capture_output=True, text=True)
    if r.returncode: print('DL FAIL', key, r.stderr[-300:]); continue
    i = json.loads(subprocess.run(['yt-dlp', '-J', '--skip-download', 'https://www.youtube.com/watch?v=' + e['id']], capture_output=True, text=True).stdout or '{}')
    meta.append('\t'.join(map(str, [key, e['id'], e.get('title'), e.get('channel'), i.get('upload_date', ''), i.get('height', ''), e.get('duration'), 'https://www.youtube.com/watch?v=' + e['id']]))); print('ok', key, e['title'], flush=True)
open(f'{OUT}/yt/meta.tsv', 'w').write('\n'.join(meta) + '\n')
