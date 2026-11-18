"""Mixkit free sound effects by category (Mixkit licence: free for commercial video use)."""
import os, re, json, time, requests, subprocess
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'}
CATS = ['whoosh', 'swoosh', 'transition', 'impact', 'boom', 'cinematic', 'riser', 'hit', 'suspense', 'drone', 'click', 'typing', 'keyboard', 'clock', 'paper', 'cash-register',
        'coins', 'heartbeat', 'glitch', 'notification', 'camera', 'thunder', 'fire', 'bell', 'stamp', 'gavel', 'pen', 'switch', 'power-down', 'static', 'wind', 'crowd', 'door', 'explosion', 'magic', 'sci-fi', 'technology', 'alarm', 'siren']
os.makedirs('assets/sfx', exist_ok=True); out = []; log = []
for c in CATS:
    try:
        r = requests.get(f'https://mixkit.co/free-sound-effects/{c}/', headers=UA, timeout=60)
        if r.status_code != 200: log.append(f'{c} http {r.status_code}'); continue
        urls = list(dict.fromkeys(re.findall(r'https://assets\.mixkit\.co/active_storage/sfx/\d+/\d+-preview\.mp3', r.text)))
        titles = re.findall(r'item-grid-card__title[^>]*>\s*([^<]+?)\s*<', r.text)
        n = 0
        for i, u in enumerate(urls[:14]):
            sid = re.findall(r'/sfx/(\d+)/', u)[0]; dst = f'assets/sfx/{c}_{sid}.mp3'
            if os.path.exists(dst): continue
            rr = requests.get(u, headers=UA, timeout=60)
            if rr.status_code == 200 and len(rr.content) > 3000:
                open(dst, 'wb').write(rr.content); n += 1
                out.append(dict(file=dst, cat=c, id=sid, title=titles[i] if i < len(titles) else '', source=u, license='Mixkit Sound Effects Free License'))
        log.append(f'{c}: {len(urls)} found, {n} saved'); print(log[-1], flush=True); time.sleep(1)
    except Exception as e: log.append(f'{c} err {e}')
json.dump(out, open('assets/sfx/index.json', 'w'), indent=1); open('assets/sfx/log.txt', 'w').write('\n'.join(log))
