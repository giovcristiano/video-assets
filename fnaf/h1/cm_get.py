import json, time, requests, sys, os, re, html
d = json.load(open('commons/commons/search.json')); it = {x['title']: x for v in d.values() for x in v}
WANT = {'p_scott': 'Scott Cawthon 2025 (cropped).png', 'p_scott2': 'Scott Cawthon 20251.png', 'p_mark': 'Markiplier by Gage Skidmore.jpg', 'p_mark15': 'Markiplier 2015.jpg', 'p_mark17': 'Markiplier 2017.jpg',
 'p_josh': 'Josh Hutcherson by Gage Skidmore.jpg', 'p_josh15': 'Josh Hutcherson SDCC 2015.jpg', 'p_tammi': 'Emma Tammi by Gage Skidmore.jpg', 'p_tammiset': 'Emmatammionsetonthefnafmovie.jpg',
 'p_blum': 'Jason Blum by Gage Skidmore.jpg', 'p_blum25': '2025 Jason Blum (cropped).jpg', 'p_lillard': 'Matthew Lillard by Gage Skidmore.jpg', 'p_lillard24': 'Matthew Lillard at the 2024 Toronto International Film Festival.jpg',
 'p_lail': 'Elizabeth Lail for Sidewalks Entertainment 2018 01.png', 'p_van': "Five Nights at Freddy's pizza van at EGX - October 2023.jpg", 'p_drone': 'FNAF 2 film starship delivery drone 2025-12-09.jpg',
 'p_cec_stage': 'Chuck E. Cheeses - stage.jpg', 'p_cec_anim': 'Chuck E. Cheese Animatronic (Chandler, Arizona).jpg', 'p_cec_band': "Munch's Make Believe Band (9719627140).jpg", 'p_cec_laguna': 'Chuck E. Cheese animatronic, Laguna Hills, CA.jpg',
 'p_cos_freddy': "Cosplay of Freddy Fazbear from Five Nights at Freddy's at Made in Asia 2024.jpg", 'p_cos_nycc': 'New York Comic-Con 2023 - Cosplay of Freddy Fazbear.png', 'p_logo1': "Five Nights at Freddy's Logo.png", 'p_movielogo': "Five Nights at Freddy's Movie Logo.png"}
H = {'User-Agent': 'TropicFilmResearch/1.0 (documentary research)'}
cred = json.load(open('cm/credits.json')) if os.path.exists('cm/credits.json') else {}
for k, name in WANT.items():
    x = it.get('File:' + name)
    if not x: print('missing', name); continue
    ext = os.path.splitext(name)[1].lower(); out = f'cm/{k}{ext}'
    if os.path.exists(out): continue
    for tr in range(6):
        try: r = requests.get(x["url"].split("?")[0], headers=H, timeout=120)
        except Exception as ex: print(k, ex); time.sleep(30); continue
        if r.status_code == 200: open(out, 'wb').write(r.content); break
        print(k, r.status_code); time.sleep(25)
    art = re.sub('<[^>]+>', '', html.unescape(x.get('artist') or '')).strip()
    cred[k] = {'file': name, 'page': x['page'], 'license': x['license'], 'artist': art, 'w': x.get('w'), 'h': x.get('h')}
    json.dump(cred, open('cm/credits.json', 'w'), indent=1); print('ok', k, x.get('w'), x.get('h')); time.sleep(6)
