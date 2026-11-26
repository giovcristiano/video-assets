"""Crops of archived pages for the film, with highlight boxes measured in the crop's own pixels.  python3 h1/shots.py
Each spec: name, url, viewport width, the element or phrases that bound the crop, phrases to highlight. Writes rm/public/a/shots/<name>.png, h1/caps.json, h1/caps_log.json.
The page is shown as archived (images included); only the archive's toolbar is hidden."""
import os, sys, json, datetime
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/rm/public/a/shots'; os.makedirs(OUT, exist_ok=True)
WB = 'https://web.archive.org/web/'
SP = [
 dict(name='kr_home', url=WB + '19961108215505/http://krev.com:80/', w=900, sel='img', pad=0),
 dict(name='kr_david', url=WB + '19990218035654/http://krev.com:80/company/management_team.html', w=900, a='David Baszucki, President, CEO and Director', b='Stanford Scholarship and a winner of the Stanford', blk=True, pad=14, padx=10,
      hl={'name': 'David Baszucki', 'grad': 'graduated with a BSEE from Stanford', 'grad2': 'University in 1985'}),
 dict(name='kr_erik', url=WB + '19990218035654/http://krev.com:80/company/management_team.html', w=900, a='Erik Cassel, Vice President of Research and Development', b='Physics II/III, Working Model, and Working Model 3D.', blk=True, pad=14, padx=10,
      hl={'name': 'Erik Cassel', 'cornell': 'BS in Physics from Cornell', 'y1990': 'University in 1990', 'emp': '1990 (as employee #3)', 'arch': 'the architect of Interactive'}),
 dict(name='ip_list', url=WB + '2024/https://www.design-simulation.com/IP/', w=1200, a='Create objects by drawing circles, blocks, and polygons', b='Vary air resistance, gravity, or material properties', blk=True, pad=26,
      hl={'draw': 'drawing circles, blocks, and polygons', 'ropes': 'ropes, springs', 'grav': 'gravity'}),
 dict(name='ip_shots', url=WB + '2024/https://www.design-simulation.com/IP/', w=1200, selsrc='screenshots', pad=0),
 dict(name='ip_head', url=WB + '2024/https://www.design-simulation.com/IP/', w=1200, a='Interactive Physics', b='Physics Simulation Software for the Classroom', pad=40, padx=44, minw=900),
 dict(name='msc_news', url=WB + '19990125100248/http://www.interactivephysics.com:80/', w=900, ph=['December 22, 1998', 'MacNeal-Schwendler To', 'Acquire Knowledge'], pad=26, padx=30, hl={'date': 'December 22, 1998', 'h1': 'MacNeal-Schwendler To', 'h2': 'Acquire Knowledge'}),
 dict(name='rbx2005', url=WB + '20050624075917/http://www.roblox.com:80/', w=1000, full=820, hl={'toy': 'The Online Building Toy', 'date': 'June 17, 2005:'}),
 dict(name='crossroads', url=WB + '20120108081644/http://blog.roblox.com:80/2007/08/', w=1100, big=True, pad=0),
 dict(name='email', url=WB + '20120108081644/http://blog.roblox.com:80/2007/08/', w=1100, a='Around this time last year, ROBLOX had', b='look at this email Builderman sent out to the team on August 11, 2006:', blk=True, pad=24, hl={'acc': '~1850 accounts', 'date': 'August 11, 2006'}),
 # ---- chapters 2 to 9
 dict(name='rbx_levels', url=WB + '20050624075917/http://www.roblox.com:80/', w=1000, ph=['Get Started', 'Dangerous Driver'], pad=16),
 dict(name='rbx_points', url=WB + '20050624075917/http://www.roblox.com:80/', w=1000, ph=['Top ROBLOX', 'Scott', '2817'], pad=18),
 dict(name='rbx_news', url=WB + '20050624075917/http://www.roblox.com:80/', w=1000, ph=['June 17, 2005:', 'More...', 'participating in our first user'], blk=True, pad=20, hl={'f': 'for participating in our first user', 't': 'Thanks to'}),
 dict(name='blog_bc', url=WB + '20070817151700/http://blog.roblox.com:80/', w=1000, a='This is the biggest update in the history of ROBLOX', b='This is the biggest update in the history of ROBLOX', blk=True, pad=22, hl={'big': 'This is the biggest update in the history of ROBLOX'}),
 dict(name='blog_robux', url=WB + '20070817151700/http://blog.roblox.com:80/', w=1000, a='1.47 Million ROBUX', b='more than 1.47M ROBUX have been earned by players', blk=True, pad=22, hl={'n': 'more than 1.47M ROBUX have been earned by players', 'd80': 'about 80 days ago'}),
 dict(name='blog_40k', url=WB + '20070817151700/http://blog.roblox.com:80/', w=1000, a='Roblox Nation: 40,000 Strong', b='became our 40,000th account', blk=True, pad=22, hl={'n': 'StickArena became our 40,000th account'}),
 dict(name='blog_first', url=WB + '20061210041849/http://blog.roblox.com:80/', w=1000, a='In the beginning there was an empty darkness', b='In the beginning there was an empty darkness', blk=True, pad=22, hl={'dark': 'In the beginning there was an empty darkness', 'brick': 'a black brick, Two-By-Two'}),
 dict(name='rbx2006_new', url=WB + '20061004041800/http://roblox.com:80/', w=1000, a='A major new release', b='Multiplayer performance improvements', blk=True, pad=22, hl={'rel': 'A major new release', 'mp': 'User places can be multiplayer', 'fr': 'Friends and private messaging'}),
 dict(name='blog_50k', url=WB + '20120108081644/http://blog.roblox.com:80/2007/08/', w=1100, a='This Sunday, we passed the 50,000 user mark', b='This Sunday, we passed the 50,000 user mark', blk=True, pad=22, hl={'n': 'we passed the 50,000 user mark', 'u': 'I joined as user number 261'}),
 dict(name='tribute_top', url=WB + '20130215042704/http://blog.roblox.com:80/2013/02/in-memory-of-erik-cassel/', w=1100, a='In Memory of Erik Cassel', b='Yesterday morning, Erik Cassel, my co-founder at ROBLOX, passed away', blk=True, pad=22, hl={'d': 'Yesterday morning, Erik Cassel, my co-founder at ROBLOX, passed away', 'c': 'battling cancer for the past three years', 'y': 'I have worked with Erik for over 20 years'}),
 dict(name='tribute_nice', url=WB + '20130215042704/http://blog.roblox.com:80/2013/02/in-memory-of-erik-cassel/', w=1100, a='All of us at ROBLOX will miss Erik deeply', b='All of us at ROBLOX will miss Erik deeply', blk=True, pad=22, hl={'n': 'nicest guy I’ve ever met'}),
 dict(name='tribute_know', url=WB + '20130215042704/http://blog.roblox.com:80/2013/02/in-memory-of-erik-cassel/', w=1100, a='After learning of his cancer, Erik worked selflessly', b='After learning of his cancer, Erik worked selflessly', blk=True, pad=22, hl={'k': 'worked selflessly to make sure his knowledge and insights were transferred'}),
 dict(name='tribute_api', url=WB + '20130215042704/http://blog.roblox.com:80/2013/02/in-memory-of-erik-cassel/', w=1100, a='It was Erik who first thought ROBLOX needed an API and scripting engine', b='It was Erik who first thought ROBLOX needed an API and scripting engine', blk=True, pad=22, hl={'k': 'It was Erik who first thought ROBLOX needed an API and scripting engine'}),
 dict(name='tahoe_tweet', url=WB + '20130216040505/http://blog.roblox.com:80/2013/02/12/', w=1100, a='The entire company is going to Tahoe this weekend', b='The entire company is going to Tahoe this weekend', blk=True, pad=20, hl={'a': '100,000 concurrent players', 'b': '140,000'}),
 dict(name='devex_title', url=WB + '20131003121328/http://blog.roblox.com:80/2013/10/', w=1100, ph=['Introducing Developer Central and the Developer Exchange', 'October 1, 2013'], pad=26, hl={'t': 'the Developer Exchange', 'd': 'October 1, 2013'}),
 dict(name='pr_500k', url='https://prnewswire.com/news-releases/robloxs-innovative-developer-exchange-program-reaches-half-a-million-dollars-in-payouts-for-user-created-games-274327481.html', w=1200, a="Developer Exchange Program Reaches Half a Million Dollars", b='Paid to Young Indie Game Developers within', blk=True, pad=24, hl={'n': 'More Than $500,000 Paid to Young Indie Game Developers'}),
 dict(name='xbox_post', url='https://about.roblox.com/newsroom/2017/03/celebrating-1st-anniversary-xbox-one', w=1200, a='Celebrating Our 1st Anniversary on Xbox One', b='Just a little over a year ago, Roblox took the console gaming world by storm', blk=True, pad=24, hl={'y': 'Just a little over a year ago'}),
 dict(name='tc_100m', url='https://techcrunch.com/2019/08/04/roblox-hits-100-million-monthly-active-users', w=1200, ph=['Roblox hits 100 million monthly active users'], blk=True, pad=28, hl={'h': '100 million monthly active users'}),
 dict(name='premium', url='https://about.roblox.com/newsroom/2019/09/introducing-roblox-premium', w=1200, a='replacing Builders Club', b='replacing Builders Club', blk=True, pad=24, hl={'r': 'Roblox Premium, our new subscription product replacing Builders Club'}),
 dict(name='s1_users', url='https://www.sec.gov/Archives/edgar/data/1315098/000119312520298230/d87104ds1.htm', w=1100, a='An average of 36.2 million people from around the world come to Roblox every day', b='An average of 36.2 million people from around the world come to Roblox every day', blk=True, pad=24, hl={'n': 'An average of 36.2 million people from around the world come to Roblox every day'}),
 dict(name='s1_u13', url='https://www.sec.gov/Archives/edgar/data/1315098/000119312520298230/d87104ds1.htm', w=1100, a='54% of our users were under the age of 13', b='54% of our users were under the age of 13', blk=True, pad=24, hl={'n': '54% of our users were under the age of 13'}),
 dict(name='cnbc', url='https://www.cnbc.com/2021/03/10/roblox-rblx-starts-trading-at-64point50-after-direct-listing.html', w=1200, sel='h1', pad=26),
 dict(name='verge', url='https://www.theverge.com/2020/7/21/21333431/roblox-over-half-of-us-kids-playing-virtual-parties-fortnite', w=1200, sel='h1', pad=26),
 dict(name='outage', url='https://about.roblox.com/newsroom/2022/01/roblox-return-to-service-10-28-10-31-2021', w=1200, a='Starting October 28th and fully resolving on October 31st', b='Starting October 28th and fully resolving on October 31st', blk=True, pad=24, hl={'h': 'Roblox experienced a 73-hour outage', 'f': 'Fifty million players regularly use Roblox every day', 's': 'over 18,000 servers and 170,000 containers'}),
 dict(name='outage_cause', url='https://about.roblox.com/newsroom/2022/01/roblox-return-to-service-10-28-10-31-2021', w=1200, a='The root cause was due to two issues.', b='The root cause was due to two issues.', blk=True, pad=24, hl={'r': 'The root cause was due to two issues.'}),
 dict(name='logo_post', url='https://about.roblox.com/newsroom/2022/08/our-refreshed-logo', w=1200, a='which represents building, progression, and motion', b='which represents building, progression, and motion', blk=True, pad=24, hl={'r': 'which represents building, progression, and motion'}),
 dict(name='kotaku', url='https://kotaku.com/roblox-oof-sound-death-removed-licensing-tallarico-1849335787', w=1200, sel='h1', pad=26),
 dict(name='hind', url='https://hindenburgresearch.com/roblox/', w=1200, sel='h1', pad=30),
 dict(name='tx_ag', url='https://www.texasattorneygeneral.gov/news/releases/attorney-general-ken-paxton-sues-roblox-putting-pixel-pedophiles-and-profits-over-safety-texas', w=1200, a='Roblox must do more to protect kids', b='Roblox must do more to protect kids', blk=True, pad=24, hl={'q': 'Roblox must do more to protect kids'}),
 dict(name='agecheck', url='https://about.roblox.com/newsroom/2025/11/roblox-requires-age-checks-limits-minor-and-adult-chat', w=1200, a='Roblox is the first online gaming platform to require facial age checks to access chat', b='Roblox is the first online gaming platform to require facial age checks to access chat', blk=True, pad=24, hl={'f': 'Roblox is the first online gaming platform to require facial age checks to access chat'}),
 dict(name='states', url='https://www.sec.gov/Archives/edgar/data/0001315098/000162828026068253/rblx-20260930.htm', w=1100, a='U.S. states that have filed suit include', b='U.S. states that have filed suit include', blk=True, pad=24, hl={'s': 'Arkansas, Florida, Indiana, Iowa, Kentucky, Louisiana, Nebraska, Oklahoma, Tennessee, and Texas', 'c': 'Los Angeles County, California and San Diego County, California'}),
 dict(name='ftc', url='https://www.sec.gov/Archives/edgar/data/0001315098/000162828026068253/rblx-20260930.htm', w=1100, a='the Federal Trade Commission (“FTC”) and the states of Pennsylvania and Utah notified the Company', b='the Federal Trade Commission (“FTC”) and the states of Pennsylvania and Utah notified the Company', blk=True, pad=24, hl={'f': 'they are considering filing claims'}),
 dict(name='q3_26', url='https://www.sec.gov/Archives/edgar/data/1315098/000162828026068235/ex991-q32026earningsshar.htm', w=1100, a='In Q3, DAUs were 138 million', b='In Q3, DAUs were 138 million', blk=True, pad=24, hl={'d': 'DAUs were 138 million'}),
 dict(name='gag', url='https://www.sec.gov/Archives/edgar/data/1315098/000131509825000261/q225shletterex992.htm', w=1100, a='it set a world record for the most concurrent players to play a videogame', b='it set a world record for the most concurrent players to play a videogame', blk=True, pad=24, hl={'w': 'it set a world record for the most concurrent players to play a videogame', 'n': 'nearly 22 million concurrent users'}),
 dict(name='bigger', url='https://www.sec.gov/Archives/edgar/data/1315098/000131509825000326/ex991-q32025shareholderl.htm', w=1100, a='Each of these experiences achieved concurrent user peaks which would have exceeded those of our entire platform last year', b='Each of these experiences achieved concurrent user peaks', blk=True, pad=24, hl={'e': 'would have exceeded those of our entire platform last year'}),
 dict(name='little', url='https://gamedeveloper.com/game-platforms/interview-roblox-the-little-known-user-generated-lego-competitor', w=1200, sel='h1', pad=26),
]
JS = r"""(sp) => {
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const find = (phrase, nth) => { const want = norm(phrase).toLowerCase(); const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: n => { const p = n.parentElement; if (!p || p.closest('#wm-ipp-base,script,style,noscript')) return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT; }});
    let buf = ''; const map = []; let n;
    while ((n = tw.nextNode())) { const t = n.nodeValue; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (/\s/.test(ch)) { if (buf.length && buf[buf.length - 1] !== ' ') { buf += ' '; map.push([n, i]); } } else { buf += ch.toLowerCase(); map.push([n, i]); } } if (buf.length && buf[buf.length - 1] !== ' ') { buf += ' '; map.push([n, t.length - 1]); } }
    const hits = []; let from = 0; while (true) { const idx = buf.indexOf(want, from); if (idx < 0) break; const a = map[idx], b = map[idx + want.length - 1]; const r = document.createRange(); r.setStart(a[0], a[1]); r.setEnd(b[0], Math.min(b[0].nodeValue.length, b[1] + 1)); if ([...r.getClientRects()].some(q => q.width > 1 && q.height > 1)) hits.push(r); from = idx + 1; }
    return hits.length ? hits[nth < 0 ? hits.length + nth : (nth || 0)] : null; };
  const lines = r => { const rs = [...r.getClientRects()].filter(q => q.width > 1 && q.height > 4).map(q => ({x: q.left + scrollX, y: q.top + scrollY, w: q.width, h: q.height})); rs.sort((a, b) => a.y - b.y || a.x - b.x); const o = [];
    for (const q of rs) { const l = o[o.length - 1]; if (l && Math.abs(l.y - q.y) < q.h * .6) { const x1 = Math.max(l.x + l.w, q.x + q.w); l.x = Math.min(l.x, q.x); l.w = x1 - l.x; l.h = Math.max(l.h, q.h); } else o.push({...q}); } return o; };
  let box = null; const add = q => { if (q.width < 2 || q.height < 2) return; const x = q.left + scrollX, y = q.top + scrollY; box = box ? {x0: Math.min(box.x0, x), y0: Math.min(box.y0, y), x1: Math.max(box.x1, x + q.width), y1: Math.max(box.y1, y + q.height)} : {x0: x, y0: y, x1: x + q.width, y1: y + q.height}; };
  const miss = [];
  if (sp.full) box = {x0: 0, y0: 0, x1: document.documentElement.clientWidth, y1: sp.full};
  else if (sp.sel || sp.selsrc) { const el = sp.sel ? [...document.querySelectorAll(sp.sel)].filter(e => !e.closest('#wm-ipp-base') && e.getBoundingClientRect().width > 200)[0] : [...document.querySelectorAll('img')].filter(e => (e.getAttribute('src') || '').includes(sp.selsrc) && e.getBoundingClientRect().width > 200)[0]; if (el) add(el.getBoundingClientRect()); else miss.push('sel'); }
  else if (sp.big) { const el = [...document.querySelectorAll('img')].filter(e => !e.closest('#wm-ipp-base') && e.getBoundingClientRect().width > 400 && e.getBoundingClientRect().top + scrollY > 300)[0]; if (el) add(el.getBoundingClientRect()); else miss.push('big'); }
  else { for (const ph of (sp.ph || [sp.a, sp.b])) { const r = find(ph, 0); if (!r) { miss.push(ph); continue; } if (sp.blk) { const el = r.startContainer.parentElement.closest('p,li,dd,dt,blockquote,h1,h2,h3,td,ul') || r.startContainer.parentElement; const rr = document.createRange(); rr.selectNodeContents(el); [...rr.getClientRects()].forEach(add); } else [...r.getClientRects()].forEach(add); } }
  if (!box) return {error: 'nothing found', miss};
  const pad = sp.pad ?? 24, padx = sp.padx ?? pad; let x0 = Math.max(0, box.x0 - padx), y0 = Math.max(0, box.y0 - pad), x1 = box.x1 + padx, y1 = box.y1 + pad; if (sp.minw && x1 - x0 < sp.minw) x1 = x0 + sp.minw;
  const hl = {}; for (const [k, ph] of Object.entries(sp.hl || {})) { const all = []; let i = 0; while (true) { const r = find(ph, i++); if (!r || i > 12) break; const ls = lines(r).filter(q => q.y >= y0 - 2 && q.y + q.h <= y1 + 2 && q.x >= x0 - 2); if (ls.length) { all.push(...ls); break; } } if (!all.length) miss.push('hl:' + k); else hl[k] = all.map(q => [q.x - x0, q.y - y0, q.w, q.h]); }
  return {clip: {x: x0, y: y0, width: x1 - x0, height: y1 - y0}, hl, miss};
}"""
want = sys.argv[1:]; pj = f'{ROOT}/h1/caps.json'; caps = json.load(open(pj)) if os.path.exists(pj) else {}; lj = f'{ROOT}/h1/caps_log.json'; log = json.load(open(lj)) if os.path.exists(lj) else {}
with sync_playwright() as p:
    b = p.chromium.launch(); DS = 3
    for sp in SP:
        if want and sp['name'] not in want and want != ['new']: continue
        if want == ['new'] and os.path.exists(f"{OUT}/{sp['name']}.png"): continue
        pg = b.new_page(viewport={'width': sp['w'], 'height': 1000}, device_scale_factor=DS, **({'user_agent': 'research-bot admin@example.com'} if 'sec.gov' in sp['url'] else {}))
        try:
            pg.goto(sp['url'], wait_until='domcontentloaded', timeout=90000); pg.wait_for_timeout(4000); pg.add_style_tag(content='#wm-ipp-base,#wm-ipp,#donato,#wm-ipp-print,[id*="onetrust" i],[class*="onetrust" i],[id*="cookie" i],[class*="cookie" i],[class*="consent" i],[id*="consent" i]{display:none!important}'); pg.wait_for_timeout(300)
            r = pg.evaluate(JS, sp)
            if r.get('error'): print(sp['name'], 'FAILED', r); pg.close(); continue
            pg.screenshot(path=f"{OUT}/{sp['name']}.png", full_page=True, clip=r['clip'])
            caps[sp['name']] = dict(hl={k: [[round(v * DS) for v in q] for q in qs] for k, qs in r['hl'].items()}); log[sp['name']] = dict(url=sp['url'], captured=datetime.date.today().isoformat(), size=[round(r['clip']['width'] * DS), round(r['clip']['height'] * DS)], missing=r['miss'])
            print(sp['name'], log[sp['name']]['size'], 'missing', r['miss'], flush=True)
        except Exception as e: print(sp['name'], 'FAILED', str(e)[:160], flush=True)
        pg.close()
    b.close()
json.dump(caps, open(pj, 'w'), indent=1); json.dump(log, open(lj, 'w'), indent=1)
