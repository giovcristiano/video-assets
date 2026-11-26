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
        if want and sp['name'] not in want: continue
        pg = b.new_page(viewport={'width': sp['w'], 'height': 1000}, device_scale_factor=DS)
        try:
            pg.goto(sp['url'], wait_until='load', timeout=90000); pg.wait_for_timeout(2500); pg.add_style_tag(content='#wm-ipp-base,#wm-ipp,#donato,#wm-ipp-print{display:none!important}'); pg.wait_for_timeout(300)
            r = pg.evaluate(JS, sp)
            if r.get('error'): print(sp['name'], 'FAILED', r); pg.close(); continue
            pg.screenshot(path=f"{OUT}/{sp['name']}.png", full_page=True, clip=r['clip'])
            caps[sp['name']] = dict(hl={k: [[round(v * DS) for v in q] for q in qs] for k, qs in r['hl'].items()}); log[sp['name']] = dict(url=sp['url'], captured=datetime.date.today().isoformat(), size=[round(r['clip']['width'] * DS), round(r['clip']['height'] * DS)], missing=r['miss'])
            print(sp['name'], log[sp['name']]['size'], 'missing', r['miss'], flush=True)
        except Exception as e: print(sp['name'], 'FAILED', str(e)[:160], flush=True)
        pg.close()
    b.close()
json.dump(caps, open(pj, 'w'), indent=1); json.dump(log, open(lj, 'w'), indent=1)
