"""Full-frame captures of public pages (live, or the Internet Archive's copy) as pictures for the film: 1920x1080 (a 1280x720 window at 1.5x).
  python h1/caps.py [key ...]   -> rm/public/a/photos/<key>.jpg and an entry in h1/photos.json. Cookie banners are hidden, never accepted."""
import os, sys, json, datetime
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/rm/public/a/photos'; WB = 'https://web.archive.org/web/'
SP = [
 dict(key='cap_dotgears', url='https://dotgears.com/', what='dotgears.com', zoom=2.2),
 dict(key='cap_dotgears2', url='https://dotgears.com/', what='dotgears.com', zoom=2.2, y=560),
 dict(key='cap_tg', url='https://t.me/s/flappybird', what='t.me/s/flappybird', y=0),
 dict(key='cap_fborg', url='https://flappybird.org/', what='flappybird.org'),
 dict(key='cap_arcade', url='https://arcade.gov/', what='arcade.gov'),
 dict(key='cap_wharcade', url='https://www.whitehouse.gov/arcade/', what='whitehouse.gov'),
 dict(key='cap_ttab', url='https://ttabvue.uspto.gov/ttabvue/v?pnam=Dong%20Nguyen%20Ha%20%20', what='ttabvue.uspto.gov (top of the record only)', zoom=4.2, y=235),
 dict(key='cap_tw14b', url=WB + '20140209120000/https://twitter.com/dongatory', what='twitter.com, archived February 2014', zoom=1.5, x=330, y=520),
 dict(key='cap_fborg2', url='https://flappybird.org/', what='flappybird.org', y=700),
 dict(key='cap_itunes', url=WB + '20140208000000/https://itunes.apple.com/us/app/flappy-bird/id642099621', what='itunes.apple.com, archived February 2014'),
 dict(key='cap_gplay', url=WB + '20140208000000/https://play.google.com/store/apps/details?id=com.dotgears.flappybird', what='play.google.com, archived February 2014'),
 dict(key='cap_tw14', url=WB + '20140209120000/https://twitter.com/dongatory', what='twitter.com, archived February 2014'),
 dict(key='cap_gears14', url=WB + '20140210000000/http://dotgears.com/', what='dotgears.com, archived February 2014'),
 dict(key='cap_codeorg', url=WB + '20140301000000/http://learn.code.org/flappy/1', what='code.org, archived 2014'),
 dict(key='cap_wiki24', url='https://en.wikipedia.org/wiki/Flappy_Bird_(2024_video_game)', what='Wikipedia'),
]
want = sys.argv[1:]; pj = f'{ROOT}/h1/photos.json'; P = json.load(open(pj)) if os.path.exists(pj) else {}
with sync_playwright() as pw:
    b = pw.chromium.launch(); 
    for s in SP:
        if want and s['key'] not in want: continue
        ctx = b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1.5, user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'); pg = ctx.new_page()
        try:
            pg.goto(s['url'], wait_until='domcontentloaded', timeout=60000); pg.wait_for_timeout(5000)
            pg.add_style_tag(content='#wm-ipp-base, #wm-ipp, #donato, [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], [id*="onetrust" i] { display: none !important; }')
            if s.get('zoom'): pg.evaluate('z => { document.documentElement.style.zoom = z; }', s['zoom']); pg.wait_for_timeout(600)
            if s.get('x'): pg.evaluate('x => window.scrollTo(x, 0)', s['x'])
            if s.get('find'):
                try: pg.get_by_text(s['find']).first.scroll_into_view_if_needed(timeout=4000); pg.mouse.wheel(0, 200)
                except Exception as e: print('  find failed', s['key'])
            if s.get('y'): pg.mouse.wheel(0, s['y'])
            pg.wait_for_timeout(1200); tmp = f'/dev/shm/tg/flappy/tmp/{s["key"]}.png'; pg.screenshot(path=tmp); im = Image.open(tmp).convert('RGB'); im.save(f'{OUT}/{s["key"]}.jpg', quality=92); os.remove(tmp)
            P[s['key']] = dict(title=s['url'], credit=f'Screenshot of {s["what"]}', licence='page capture', artist='', url=s['url'], src='capture', size=list(im.size), taken=str(datetime.date.today())); print(s['key'], im.size, pg.title()[:70], flush=True)
        except Exception as e: print('FAILED', s['key'], str(e)[:120], flush=True)
        ctx.close()
    b.close()
json.dump(P, open(pj, 'w'), indent=1, ensure_ascii=False)
