"""Crops of archived pages for the film, with highlight boxes measured in the crop's own pixels.  python3 h1/shots.py
Each spec: name, url, viewport width, the element or phrases that bound the crop, phrases to highlight. Writes rm/public/a/shots/<name>.png, h1/caps.json, h1/caps_log.json.
The page is shown as archived (images included); only the archive's toolbar is hidden."""
import os, sys, json, datetime
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/rm/public/a/shots'; os.makedirs(OUT, exist_ok=True)
WB = 'https://web.archive.org/web/'
SP = [
 dict(name='c_steam', url='https://store.steampowered.com/app/105600/Terraria/', w=1280, full=760),
 dict(name='c_steam11', url=WB + '20110520000000/http://store.steampowered.com/app/105600/', w=1100, full=760),
 dict(name='c_tonline11', url=WB + '20110601000000/http://www.terrariaonline.com/', w=1200, full=720),
 dict(name='c_fellow', url=WB + '2012/http://www.terrariaonline.com/threads/my-fellow-terrarians.81455/', w=1200, full=760),
 dict(name='c_guinness', url='https://www.guinnessworldrecords.com/world-records/98781-fastest-selling-open-world-2d-platform-videogame', w=1280, full=720),
 dict(name='c_gd200k', url='https://www.gamedeveloper.com/business/2d-word-of-mouth-hit-i-terraria-i-sells-200k-in-nine-days', w=1280, full=720),
 dict(name='c_gama200k', url=WB + '2011/http://www.gamasutra.com/view/news/34889/2D_Word_Of_Mouth_Hit_Terraria_Sells_200K_In_Nine_Days.php', w=1100, full=640),
 dict(name='c_cgm', url='https://www.cgmagonline.com/2012/03/01/the-end-of-terraria/', w=1280, full=720),
 dict(name='c_pcg_moveon', url=WB + '2012/http://www.pcgamer.com/terraria-has-received-its-last-update-we-have-decided-that-it-is-time-to-move-on-says-dev/', w=1200, full=720),
 dict(name='c_pcg_ow', url=WB + '2018/https://www.pcgamer.com/terraria-otherworld-has-been-cancelled/', w=1280, full=720),
 dict(name='c_9to5', url='https://9to5google.com/2021/02/08/stadia-port-of-terraria-cancelled-after-co-creator-is-locked-out-of-his-google-accounts/', w=1280, full=760),
 dict(name='c_tweet', url=WB + '2021/https://twitter.com/Demilogic/status/1358661840220221442', w=1000, full=760),
 dict(name='c_gd30', url='https://www.gamedeveloper.com/business/-i-terraria-i-has-sold-over-30-million-copies-across-all-platforms', w=1280, full=720),
 dict(name='c_gd58', url='https://www.gamedeveloper.com/business/re-logic-s-terraria-has-sold-58-7-million-copies-in-13-years', w=1280, full=720),
 dict(name='c_gol70', url='https://www.gamingonlinux.com/2026/05/re-logic-celebrate-15-years-of-terraria-70-million-sales-cross-play-soon-and-more-updates-to-come/', w=1280, full=760),
 dict(name='c_awards', url='https://store.steampowered.com/steamawards/2021', w=1280, full=760),
 dict(name='c_tmod', url='https://store.steampowered.com/app/1281930/tModLoader/', w=1280, full=760),
 dict(name='c_wiki', url='https://en.wikipedia.org/wiki/Terraria', w=1280, full=760),
 dict(name='c_relogic', url='https://re-logic.com/', w=1280, full=760),
 dict(name='c_terraria', url='https://terraria.org/', w=1280, full=760),
 dict(name='c_forum', url='https://forums.terraria.org/index.php', w=1280, full=760),
 dict(name='c_engadget', url='https://www.engadget.com/terraria-developer-re-logic-is-giving-100000-to-two-open-source-game-engines-amid-unity-debacle-054307544.html', w=1280, full=720),
 dict(name='c_pcgn', url='https://www.pcgamesn.com/terraria/player-count-record', w=1280, full=720),
 dict(name='c_gr1m', url='https://www.gamesradar.com/terraria-might-be-the-best-reviewed-steam-game-ever-with-over-a-million-reviews-and-a-97-positive-rating/', w=1280, full=720),
 dict(name='c_godot', url='https://godotengine.org/', w=1280, full=720),
 dict(name='c_smbx', url=WB + '2010/http://www.supermariobrothers.org/', w=1100, full=720),
 dict(name='c_xna', url=WB + '2011/http://create.msdn.com/en-US/', w=1100, full=720),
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
    b = p.chromium.launch(); DS = 2
    for sp in SP:
        if want and sp['name'] not in want and want != ['new']: continue
        if want == ['new'] and os.path.exists(f"{OUT}/{sp['name']}.png"): continue
        pg = b.new_page(viewport={'width': sp['w'], 'height': 1000}, device_scale_factor=DS, **({'user_agent': 'research-bot admin@example.com'} if 'sec.gov' in sp['url'] else {}))
        try:
            pg.goto(sp['url'], wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(4000); pg.add_style_tag(content='#wm-ipp-base,#wm-ipp,#donato,#wm-ipp-print,[id*="onetrust" i],[class*="onetrust" i],[id*="cookie" i],[class*="cookie" i],[class*="consent" i],[id*="consent" i]{display:none!important}'); pg.wait_for_timeout(300)
            r = pg.evaluate(JS, sp)
            if r.get('error'): print(sp['name'], 'FAILED', r); pg.close(); continue
            pg.screenshot(path=f"{OUT}/{sp['name']}.png", full_page=True, clip=r['clip'])
            caps[sp['name']] = dict(hl={k: [[round(v * DS) for v in q] for q in qs] for k, qs in r['hl'].items()}); log[sp['name']] = dict(url=sp['url'], captured=datetime.date.today().isoformat(), size=[round(r['clip']['width'] * DS), round(r['clip']['height'] * DS)], missing=r['miss'])
            print(sp['name'], log[sp['name']]['size'], 'missing', r['miss'], flush=True)
        except Exception as e: print(sp['name'], 'FAILED', str(e)[:160], flush=True)
        pg.close()
    b.close()
json.dump(caps, open(pj, 'w'), indent=1); json.dump(log, open(lj, 'w'), indent=1)
