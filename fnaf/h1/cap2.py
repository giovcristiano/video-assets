"""Real page captures with headless Chromium on the render box (no logins, no bot-check bypass: a page that blocks is skipped and reported).
  python h1/cap2.py [name ...]   -> rm/public/a/shots/<name>.png, h1/caps_log.json
Each capture is one block of the live page (a CSS selector), cut to a maximum height; cookie banners and fixed bars are hidden, never accepted."""
import json, os, sys, datetime
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/rm/public/a/shots'; os.makedirs(OUT, exist_ok=True)
SV = 'https://www.stardewvalley.net/'
CAPS = [
 dict(name='c_release', url=SV + 'release-date-and-trailer/', sel='article', maxh=620),
 dict(name='c_chuckle', url=SV + 'new-website-chucklefish-publishing-partnership/', sel='article', maxh=640),
 dict(name='c_greenlit', url=SV + 'stardew-valley-has-been-greenlit/', sel='article', maxh=700),
 dict(name='c_launch', url=SV + 'stardew-valley-is-now-available/', sel='article', maxh=900),
 dict(name='c_plan', url=SV + 'post-launch-progress-update-version-1-1-and-more/', sel='article', maxh=1000),
 dict(name='c_year1', url=SV + 'stardew-valley-1-year-anniversary/', sel='article', maxh=900),
 dict(name='c_selfpub', url=SV + 'move-to-self-publishing-starting-december-14th/', sel='article', maxh=820),
 dict(name='c_whats', url=SV + 'whats-in-store-for-stardew-valley/', sel='article', maxh=820),
 dict(name='c_jobs', url=SV + 'job-openings/', sel='article', maxh=600),
 dict(name='c_clar', url=SV + 'clarification-on-the-relationship-between-chucklefish-and-stardew-valley/', sel='article', maxh=900),
 dict(name='c_switchpub', url=SV + 'self-publishing-on-switch/', sel='article', maxh=640),
 dict(name='c_14', url=SV + 'the-stardew-valley-1-4-content-update-is-now-available-on-steam-gog/', sel='article', maxh=760),
 dict(name='c_15', url=SV + 'stardew-valley-1-5-update-out-now-on-pc/', sel='article', maxh=760),
 dict(name='c_16', url=SV + 'stardew-valley-1-6-update-is-out-now-on-pc/', sel='article', maxh=700),
 dict(name='c_16con', url=SV + 'stardew-valley-1-6-mobile-console-release-date/', sel='article', maxh=640),
 dict(name='c_ten', url=SV + 'stardew-valley-10-year-anniversary/', sel='article', maxh=900),
 dict(name='c_money', url=SV + 'stardew-monetization-policy-for-twitch-streamers-youtubers-etc/', sel='article', maxh=760),
 dict(name='c_board', url=SV + 'stardew-valley-the-board-game-available-now/', sel='article', maxh=860, keep_img=True),
 dict(name='c_cook', url=SV + 'the-stardew-valley-cookbook-is-now-available/', sel='article', maxh=900, keep_img=True),
 dict(name='c_press', url=SV + 'press/', sel='body', maxh=1000, keep_img=True),
 dict(name='c_hc', url='https://www.hauntedchocolatier.net/', sel='article', maxh=860),
 dict(name='c_hcmedia', url='https://www.hauntedchocolatier.net/media/', sel='body', maxh=1000, keep_img=True),
 dict(name='c_steam', url='https://store.steampowered.com/app/413150/Stardew_Valley/', sel='.page_content_ctn', maxh=1000, keep_img=True, width=1300),
 dict(name='c_weebly', url='https://web.archive.org/web/2012id_/http://stardewvalley.weebly.com/', sel='body', maxh=1000, keep_img=True, width=1200),
 dict(name='c_weebly2', url='https://web.archive.org/web/2013/http://stardewvalley.weebly.com/', sel='body', maxh=1100, keep_img=True, width=1200, y0=120),
 dict(name='c_concert', url='https://www.stardewvalleyconcert.com/', sel='body', maxh=1000, keep_img=True),
 dict(name='c_steam250', url='https://steam250.com/top250', sel='body', maxh=1000, keep_img=True, width=1300),
 dict(name='c_fangamer', url='https://www.fangamer.com/collections/stardew-valley', sel='body', maxh=1000, keep_img=True),
]
HIDE = """() => { document.querySelectorAll('[class*="cookie" i],[id*="cookie" i],[class*="consent" i],[id*="consent" i],[class*="newsletter" i],#wm-ipp-base,#wm-ipp,#donato').forEach(e => e.style.setProperty('display', 'none', 'important'));
  document.querySelectorAll('*').forEach(e => { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') e.style.setProperty('display', 'none', 'important'); }); }"""
log = json.load(open(f'{ROOT}/h1/caps_log.json')) if os.path.exists(f'{ROOT}/h1/caps_log.json') else {}
names = sys.argv[1:]
with sync_playwright() as p:
    br = p.chromium.launch()
    for c in CAPS:
        if (names and c['name'] not in names) or (not names and os.path.exists(f"{OUT}/{c['name']}.png")): continue
        try:
            W = c.get('width', 900 if c['sel'] == 'article' else 1500); ctx = br.new_context(viewport={'width': W, 'height': 1200}, device_scale_factor=2 if W < 1000 else 1.5, locale='en-US'); pg = ctx.new_page()
            r = pg.goto(c['url'], wait_until='domcontentloaded', timeout=60000); pg.wait_for_timeout(c.get('wait', 3500))
            if r and r.status >= 400: print('SKIP', c['name'], r.status, flush=True); ctx.close(); continue
            pg.evaluate(HIDE); el = pg.query_selector(c['sel']) or pg.query_selector('body'); b = el.bounding_box(); y0 = b['y'] + c.get('y0', 0)
            pg.screenshot(path=f"{OUT}/{c['name']}.png", full_page=True, clip=dict(x=max(0, b['x']), y=max(0, y0), width=min(b['width'], W), height=min(b['height'], c['maxh'])))
            log[c['name']] = dict(url=c['url'], title=pg.title(), captured=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')); print('OK', c['name'], pg.title()[:60], flush=True); ctx.close()
        except Exception as e: print('FAIL', c['name'], type(e).__name__, str(e)[:120], flush=True)
    br.close()
json.dump(log, open(f'{ROOT}/h1/caps_log.json', 'w'), indent=1)
