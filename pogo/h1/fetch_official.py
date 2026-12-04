"""Official Stardew Valley pictures, fetched on the render box (no logins):  python h1/fetch_official.py [steam|press|blog|trailer]
steam   -> the 1920x1080 screenshots on the Steam store page (ss_NN)
press   -> stardewvalley.net press kit images.zip and logos.zip (pk_*)
blog    -> every image in ConcernedApe's own blog posts on stardewvalley.net, at original size (raw/blog/<date>_<name>)
trailer -> the launch trailer on Steam, one 1080p frame every 1.5 s (tr_NNN)
Everything lands in /dev/shm/tg/stardew/dl/<kind>; h1/pick.py copies the chosen ones into rm/public/a/photos and writes the credits."""
import sys, os, json, re, html, subprocess, urllib.request, zipfile
DL = '/dev/shm/tg/stardew/dl'; UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'
def get(url, out=None, t=120):
    r = subprocess.run(['curl', '-sL', '-m', str(t), '-A', UA] + (['-o', out] if out else []) + [url], capture_output=True)
    return r.stdout if not out else (os.path.getsize(out) if os.path.exists(out) else 0)
def steam():
    d = f'{DL}/steam'; os.makedirs(d, exist_ok=True)
    a = json.loads(get('https://store.steampowered.com/api/appdetails?appids=413150&cc=us&l=en'))['413150']['data']; json.dump(a, open(f'{d}/app.json', 'w'))
    for i, s in enumerate(a['screenshots']): print('ss', i, get(s['path_full'].split('?')[0], f'{d}/ss_{i:02d}.jpg'))
    for k in ('header_image', 'capsule_image', 'background_raw'):
        if a.get(k): print(k, get(a[k], f'{d}/{k}.jpg'))
    for n, u in (('library_hero', 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_hero.jpg'), ('library_600x900_2x', 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900_2x.jpg'), ('logo', 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/logo.png')):
        print(n, get(u, f'{d}/{n}.{u[-3:]}'))
def press():
    d = f'{DL}/press'; os.makedirs(d, exist_ok=True)
    for n, u in (('images.zip', 'https://www.stardewvalley.net/presskit/Stardew%20Valley/images/images.zip'), ('logos.zip', 'https://www.stardewvalley.net/wp-content/uploads/2025/08/logos.zip')):
        print(n, get(u, f'{d}/{n}'))
        try: zipfile.ZipFile(f'{d}/{n}').extractall(f'{d}/{n[:-4]}')
        except Exception as e: print('zip', n, e)
    for n in ('NightMarket.png', 'SDV_iPad_01.png', 'farm_evening_1920x1080.png', 'Mutiplayer_Screenshot1.png', 'Multiplayer_Screenshot2.png', 'farm_day_1920x1080.png', 'Multiplayer_Horses.png', 'SDV_iPhone_08.png', 'ConcernedApe_logo.png', 'SDV_logo_3x.png'):
        print(n, get('https://www.stardewvalley.net/presskit/Stardew%20Valley/images/' + n, f'{d}/{n}'))
def blog():
    d = f'{DL}/blog'; os.makedirs(d, exist_ok=True); idx = []
    for pg in (1, 2):
        try: P = json.loads(get(f'https://www.stardewvalley.net/wp-json/wp/v2/posts?per_page=100&page={pg}&_fields=date,slug,title,link,content'))
        except Exception as e: print('page', pg, e); continue
        for p in P:
            for j, u in enumerate(re.findall(r'<img[^>]+src="([^"]+)"', p['content']['rendered'])):
                u0 = re.sub(r'-\d+x\d+(\.\w+)$', r'\1', u); ext = u0.rsplit('.', 1)[-1].lower()[:4]; name = f"{p['date'][:10]}_{p['slug'][:30]}_{j:02d}.{ext}"
                sz = get(u0, f'{d}/{name}', 60)
                if sz < 3000: sz = get(u, f'{d}/{name}', 60)
                idx.append(dict(file=name, url=u0, post=p['link'], title=html.unescape(p['title']['rendered']), date=p['date'][:10], bytes=sz))
    json.dump(idx, open(f'{d}/index.json', 'w'), indent=1); print('blog images', len(idx))
def trailer():
    d = f'{DL}/trailer'; os.makedirs(d, exist_ok=True)
    a = json.loads(get('https://store.steampowered.com/api/appdetails?appids=413150&cc=us&l=en'))['413150']['data']
    for i, m in enumerate(a.get('movies', [])):
        u = m.get('hls_h264') or m.get('dash_h264'); f = f'{d}/m{i}.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', u, '-map', '0:v:0', '-c', 'copy', f]); print(m['name'], os.path.getsize(f) if os.path.exists(f) else 0)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-vf', 'fps=1/1.5', '-q:v', '2', f'{d}/tr{i}_%03d.jpg'])
        print(subprocess.run(['ffprobe', '-v', '0', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
if __name__ == '__main__':
    for k in sys.argv[1:] or ['steam', 'press', 'blog', 'trailer']: globals()[k]()
