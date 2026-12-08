"""Round 2 fetch: music (CC-BY), overlays + silhouettes b-roll (Pexels), AI illustrations (DreamShaper LCM), archive.org search."""
import os, re, json, sys, time, html, subprocess, urllib.parse, traceback
import requests
PART = os.environ.get('PART', '')
A = 'assets'; LOG = []; CRED = []
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'}
def log(*a):
    s = ' '.join(str(x) for x in a); print(s, flush=True); LOG.append(s)
def get(u, **k):
    for i in range(3):
        try:
            r = requests.get(u, headers=UA, timeout=90, **k)
            if r.status_code == 200: return r
            log('http', r.status_code, u[:110])
            if r.status_code in (403, 404): return None
        except Exception as e: log('err', str(e)[:80])
        time.sleep(3)
def slug(s): return re.sub(r'[^a-z0-9]+', '_', s.lower()).strip('_')[:50]
def to_mp3(src, dst):
    return subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-ac', '2', '-ar', '44100', '-b:a', '128k', dst]).returncode == 0

# ---------------------------------------------------------------- music
MACLEOD = ["Volatile Reaction", "The Descent", "Lightless Dawn", "Unseen Horrors", "Long Note Two", "Long Note Four", "Ossuary 6 - Air", "Echoes of Time v2",
  "Dark Fog", "Impact Lento", "Impact Moderato", "Impact Prelude", "Heart of the Beast", "Crypto", "Deep Haze", "Decline", "Interloper", "Private Reflection",
  "Satiate", "Spacial Harvest", "Stay the Course", "Tempting Secrets", "The Complex", "Rising Tide", "Prelude and Action", "Killers", "Constance", "At Rest",
  "Heartbreaking", "Relent", "Reawakening", "Comfortable Mystery", "Mesmerize", "Past the Edge", "Movement Proposition", "Hitman", "Black Vortex", "Darkling",
  "Crossing the Chasm", "Ghost Story", "Hiding Your Reality", "Frozen Star", "Anxiety", "Dark Times", "Ominous", "Thunderbird", "Clash Defiant", "Stormfront",
  "Evening Melodrama", "Floating Cities", "Dreamy Flashback", "Ambiment", "Atlantean Twilight", "Bittersweet", "Colorless Aura", "Deep Noise", "Dragon and Toast",
  "Fairytale Waltz", "Immersed", "Inner Sanctum", "Lost Frontier", "Magic Forest", "Sovereign", "Supernatural", "The Chamber", "Virtutes Instrumenti", "Wounded"]
def music():
    os.makedirs(f'{A}/music', exist_ok=True); got = 0
    # Scott Buckley (CC-BY 4.0)
    try:
        pages = set()
        for url in ['https://www.scottbuckley.com.au/library/'] + [f'https://www.scottbuckley.com.au/library/page/{i}/' for i in range(2, 9)]:
            r = get(url)
            if not r: continue
            pages |= set(re.findall(r'href="(https://www\.scottbuckley\.com\.au/library/[a-z0-9-]+/)"', r.text))
        pages = [p for p in sorted(pages) if not re.search(r'/library/(page|category|tag|licen)', p)]
        log('buckley pages', len(pages))
        for p in pages[:70]:
            r = get(p)
            if not r: continue
            m = re.findall(r'https://www\.scottbuckley\.com\.au/library/wp-content/uploads/[^"\'\s]+?\.mp3', r.text)
            if not m: continue
            name = 'sb_' + slug(p.rstrip('/').split('/')[-1]); dst = f'{A}/music/{name}.mp3'
            rr = get(m[0])
            if not rr or len(rr.content) < 300000: continue
            open('/tmp/m.mp3', 'wb').write(rr.content)
            if to_mp3('/tmp/m.mp3', dst):
                tags = re.findall(r'rel="tag">([^<]+)<', r.text)
                CRED.append(dict(file=dst, title=p, source=m[0], artist='Scott Buckley', license='CC BY 4.0', tags=tags[:12])); got += 1; log('  sb', name)
            time.sleep(.5)
    except Exception: log(traceback.format_exc()[-600:])
    for t in MACLEOD:
        dst = f'{A}/music/km_{slug(t)}.mp3'
        rr = get('https://incompetech.com/music/royalty-free/mp3-royaltyfree/' + urllib.parse.quote(t) + '.mp3')
        if not rr or len(rr.content) < 300000: continue
        open('/tmp/m.mp3', 'wb').write(rr.content)
        if to_mp3('/tmp/m.mp3', dst):
            CRED.append(dict(file=dst, title=t, artist='Kevin MacLeod (incompetech.com)', license='CC BY 4.0')); got += 1; log('  km', t)
    log('music', got)

# ---------------------------------------------------------------- pexels clips
STOCK = {
 'overlays': [('OV_smoke', 'smoke black background'), ('OV_particles', 'particles black background'), ('OV_dust', 'dust particles black background'),
              ('OV_embers', 'fire sparks black background'), ('OV_leak', 'light leak'), ('OV_fog', 'fog black background'), ('OV_bokeh', 'bokeh lights dark'),
              ('OV_fire', 'fire black background'), ('OV_ink', 'ink in water black background'), ('OV_glitch', 'glitch'), ('OV_stars', 'stars space'), ('OV_rain', 'rain black background')],
 'sil': [('S_crowd', 'crowd silhouette'), ('S_business', 'businessmen walking silhouette'), ('S_behind', 'man from behind looking at city'), ('S_audience', 'audience from behind'),
         ('S_money', 'hand holding money'), ('S_soldier', 'soldier silhouette'), ('S_lab', 'scientists laboratory dark'), ('S_walk', 'people leaving office building'),
         ('S_meeting', 'boardroom meeting dark'), ('S_typing', 'hands typing keyboard dark'), ('S_drone', 'military drone'), ('S_cctv', 'surveillance camera'),
         ('S_court', 'courtroom'), ('S_prison', 'prison bars'), ('S_handshake', 'handshake silhouette'), ('S_sign', 'signing document close up'),
         ('S_chess', 'chess dark'), ('S_bell', 'stock exchange'), ('S_earth', 'earth from space night'), ('S_clock', 'clock ticking close up')],
}
def stock(rows):
    sys.path.insert(0, '.')
    os.environ['ONLY'] = 'none'
    import fetch as F1
    F1.stock_clips(rows)
    CRED.extend(F1.CREDITS)
    for f in (f'{A}/log.txt', f'{A}/credits.json'):
        if os.path.exists(f): os.remove(f)

# ---------------------------------------------------------------- AI illustrations
STYLE = ', cinematic digital painting, dark moody atmosphere, dramatic rim lighting, volumetric light, deep orange and teal color grade, highly detailed, film still, shallow depth of field'
NEG = 'text, letters, watermark, logo, signature, deformed, extra limbs, bad anatomy, cartoon, anime, low quality, blurry, frame, border'
PROMPTS = [
 ('president', 'silhouette of a man seen from behind at a large wooden desk in a dark stately office at night, holding a glowing phone, flags beside the desk'),
 ('pentagon', 'aerial view of a huge pentagon shaped military headquarters at night under storm clouds, dramatic lighting'),
 ('lab_sf', 'a small AI research lab office building at night with warm glowing windows, fog, suspension bridge in the distance'),
 ('walkout', 'a group of researchers seen from behind walking out of a glass office building at dusk, long shadows, backlit'),
 ('siblings', 'a man and a woman seen from behind standing in an empty office looking at a city skyline at dawn, silhouettes'),
 ('startup', 'a small team seen from behind working at laptops around a table in a dim apartment at night, warm lamp light'),
 ('trader', 'a young man with messy curly hair seen from behind sitting before a wall of trading monitors with glowing charts in a dark room'),
 ('collapse', 'a tower of gold coins collapsing and shattering into fragments, dark background, dramatic light, dust'),
 ('cell', 'a heavy prison cell door with light streaming through the bars, dark corridor'),
 ('vault', 'scientists seen from behind hesitating before a huge sealed vault door with warm orange light glowing through the seams, dark laboratory'),
 ('phones', 'a crowd of people in silhouette all staring at glowing phone screens at night, teal light on their faces'),
 ('parchment', 'an old parchment document glowing on a wooden desk with faint circuit patterns of light, quill pen, dramatic light'),
 ('servers', 'endless rows of servers in a gigantic data center with orange glow, one tiny human silhouette for scale'),
 ('coder', 'a programmer seen from behind at night in front of several monitors full of code, orange glow, dark room'),
 ('court', 'a grand dark courtroom with towering stacks of books and shafts of light, empty judge bench'),
 ('warroom', 'a long table in a dark war room, military generals in silhouette on one side facing three civilians in silhouette on the other, tense, backlit'),
 ('drones', 'silhouettes of military drones flying in a stormy orange sky at dusk'),
 ('cameras', 'a city street watched by many surveillance cameras, pedestrians as dark silhouettes, ominous haze'),
 ('scales', 'the scales of justice in a dark marble hall, one pan glowing orange and the other glowing blue'),
 ('skyline_rise', 'a line of light shooting steeply upward like a graph above a city skyline at night, long exposure'),
 ('switch', 'a hand pulling down a huge electrical switch lever on a wall of machinery, sparks flying, dark industrial room'),
 ('robot_code', 'robotic hands typing on a keyboard, glowing orange light, macro shot, dark background'),
 ('exchange', 'the columned facade of a stock exchange at dawn with a crowd of traders in silhouette in front'),
 ('bubble', 'a man in silhouette standing on a rooftop looking at a gigantic glowing soap bubble floating over a city at night'),
 ('hologram', 'a small group of researchers in silhouette looking up at a giant glowing orange sunburst hologram floating in a dark hall'),
 ('chess', 'a chess board in a dark room, one glowing orange king facing many dark pieces, dramatic low angle'),
 ('handshake', 'a handshake between a businessman and a military general in silhouette, strongly backlit, dark room'),
 ('whitehouse', 'a white neoclassical presidential mansion at night under storm clouds, lit windows, dramatic'),
 ('empty_office', 'an empty open plan tech office at night, chairs pushed back, one door open with light spilling in'),
 ('books', 'a mountain of books in a dark warehouse with a scanner light sweeping over them'),
 ('money_rain', 'bundles of cash stacked on a table in a dark room, dramatic top light, dust in the air'),
 ('gavel', 'a judge gavel striking, dramatic side light, dark background, dust particles'),
]
def illus(k):
    import torch
    from diffusers import AutoPipelineForText2Image, LCMScheduler
    os.makedirs(f'{A}/illus', exist_ok=True)
    torch.set_num_threads(os.cpu_count())
    pipe = AutoPipelineForText2Image.from_pretrained('Lykon/dreamshaper-8-lcm', torch_dtype=torch.float32, safety_checker=None)
    pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
    rows = PROMPTS[k::6]
    for name, p in rows:
        for seed in (11, 23):
            t0 = time.time()
            try:
                im = pipe(p + STYLE, negative_prompt=NEG, num_inference_steps=7, guidance_scale=1.6, width=896, height=512, generator=torch.manual_seed(seed)).images[0]
                im.save(f'{A}/illus/{name}_{seed}.jpg', quality=92); log('illus', name, seed, round(time.time() - t0), 's')
            except Exception as e: log('illus fail', name, str(e)[:120])
            if time.time() - T0 > 33 * 60: log('time budget hit'); return

# ---------------------------------------------------------------- archive.org search (list only)
def archive():
    os.makedirs(f'{A}/archive', exist_ok=True); out = {}
    for q in ['Dario Amodei', 'Dario Amodei Senate hearing artificial intelligence', 'Sam Bankman-Fried hearing', 'Sam Altman Senate testimony', 'Anthropic Claude', 'Daniela Amodei', 'Hegseth Pentagon briefing 2026', 'Anthropic Pentagon']:
        r = get('https://archive.org/advancedsearch.php', params={'q': f'({q}) AND mediatype:(movies)', 'fl[]': ['identifier', 'title', 'licenseurl', 'downloads', 'collection', 'date'], 'rows': 15, 'output': 'json', 'sort[]': 'downloads desc'})
        out[q] = r.json().get('response', {}).get('docs', []) if r else []
        log('archive', q, len(out[q]))
    # commons photos of Daniela + extra
    cm = {}
    for q in ['Daniela Amodei', 'Anthropic founders', 'Dario Amodei 2025', 'Dario Amodei 2026', 'Claude Anthropic', 'Anthropic office']:
        r = get('https://commons.wikimedia.org/w/api.php', params=dict(action='query', generator='search', gsrnamespace=6, gsrlimit=12, gsrsearch=q, prop='imageinfo', iiprop='url|size|mime', iiurlwidth=1600, format='json'))
        pages = list((r.json().get('query', {}).get('pages', {}) if r else {}).values())
        cm[q] = [(p['title'], p['imageinfo'][0].get('thumburl'), p['imageinfo'][0].get('mime')) for p in pages if p.get('imageinfo')]
        log('commons', q, len(cm[q]))
        if q == 'Daniela Amodei':
            for i, (t, u, m) in enumerate(cm[q][:6]):
                if u and 'image' in (m or ''):
                    rr = requests.get(u, headers={'User-Agent': 'VideoAssetsBot/1.0'}, timeout=60)
                    if rr.status_code == 200: open(f'{A}/archive/daniela_{i}.jpg', 'wb').write(rr.content)
    json.dump(dict(archive=out, commons=cm), open(f'{A}/archive/search.json', 'w'), indent=1)

T0 = time.time()
try:
    if PART == 'music': music()
    elif PART.startswith('overlays'): h = int(PART[-1]); stock(STOCK['overlays'][h::2])
    elif PART.startswith('sil'): h = int(PART[-1]); stock(STOCK['sil'][h::3])
    elif PART.startswith('illus'): illus(int(PART[-1]))
    elif PART == 'archive': archive()
except Exception: log(traceback.format_exc()[-1500:])
tag = PART.replace(':', '_')
os.makedirs(A, exist_ok=True)
json.dump(CRED, open(f'{A}/credits2_{tag}.json', 'w'), indent=1)
open(f'{A}/log2_{tag}.txt', 'w').write('\n'.join(LOG) + f'\n{time.time() - T0:.0f}s\n')
