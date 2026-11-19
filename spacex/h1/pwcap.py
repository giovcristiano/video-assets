"""Real captures with the pre-installed headless Chromium (no bot-check bypass: a page that blocks or walls is skipped and reported).
  python3 h1/pwcap.py [name ...]        specs live in h1/caps_spec.py (CAPS); results: rm/public/a/shots/<name>.png, h1/caps.json (highlight boxes in image pixels), h1/caps_log.json
A spec: dict(name, url, blocks=[css selector or text phrase, ...], hl={key: phrase}, pad=28, width=1500, keep_img=False, wait=1500, minw=0)
The clip is the union of the blocks (a phrase stands for the paragraph or heading that contains it). Images, video and fixed overlays are hidden unless keep_img."""
import json, os, sys, time, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/rm/public/a/shots'; os.makedirs(OUT, exist_ok=True)
JS = r"""
(spec) => {
  const hide = spec.keep_img ? 'iframe,video,[class*="cookie" i],[id*="cookie" i],[class*="consent" i],[id*="consent" i],[class*="newsletter" i]' : 'img,picture,figure,video,iframe,svg image,[class*="cookie" i],[id*="cookie" i],[class*="consent" i],[id*="consent" i],[class*="newsletter" i],[class*="avatar" i],[class*="author-image" i]';
  if (!spec.keep_all) { document.querySelectorAll(hide).forEach(e => { e.style.setProperty('visibility', 'hidden', 'important'); });
    document.querySelectorAll('*').forEach(e => { const p = getComputedStyle(e).position; if ((p === 'fixed' || p === 'sticky') && !(spec.keep_fixed)) e.style.setProperty('display', 'none', 'important'); }); }
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const findRange = (phrase) => {              // first visible occurrence of the phrase, across inline elements
    const want = norm(phrase).toLowerCase(); const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: n => { const p = n.parentElement; if (!p) return NodeFilter.FILTER_REJECT; const tn = p.tagName; if (tn === 'SCRIPT' || tn === 'STYLE' || tn === 'NOSCRIPT') return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT; }});
    const nodes = []; let n; let buf = ''; const map = [];
    while ((n = tw.nextNode())) { const txt = n.nodeValue; for (let i = 0; i < txt.length; i++) { const ch = txt[i]; const isWs = /\s/.test(ch); if (isWs) { if (buf.length && buf[buf.length - 1] !== ' ') { buf += ' '; map.push([n, i]); } } else { buf += ch.toLowerCase(); map.push([n, i]); } } if (buf.length && buf[buf.length - 1] !== ' ') { /* element boundary may or may not be a space: try both below */ } }
    let from = 0; while (true) { const idx = buf.indexOf(want, from); if (idx < 0) return null; const a = map[idx], b = map[idx + want.length - 1]; const r = document.createRange(); r.setStart(a[0], a[1]); r.setEnd(b[0], b[1] + 1);
      const rects = [...r.getClientRects()].filter(q => q.width > 1 && q.height > 1); if (rects.length) return r; from = idx + 1; } };
  const lineBoxes = (r) => { const rs = [...r.getClientRects()].filter(q => q.width > 1 && q.height > 4).map(q => ({x: q.left + scrollX, y: q.top + scrollY, w: q.width, h: q.height})); rs.sort((a, b) => a.y - b.y || a.x - b.x); const out = [];
    for (const q of rs) { const l = out[out.length - 1]; if (l && Math.abs(l.y - q.y) < q.h * .6) { const x1 = Math.max(l.x + l.w, q.x + q.w); l.x = Math.min(l.x, q.x); l.w = x1 - l.x; l.h = Math.max(l.h, q.h); } else out.push({...q}); } return out; };
  const blockOf = (el) => el.closest('p,li,h1,h2,h3,h4,h5,blockquote,td,th,dd,dt,figcaption,article header,pre') || el.parentElement;
  let box = null; const missing = []; const add = (r) => { const q = {x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height}; if (q.w < 2 || q.h < 2) return; if (!box) box = {x0: q.x, y0: q.y, x1: q.x + q.w, y1: q.y + q.h}; else { box.x0 = Math.min(box.x0, q.x); box.y0 = Math.min(box.y0, q.y); box.x1 = Math.max(box.x1, q.x + q.w); box.y1 = Math.max(box.y1, q.y + q.h); } };
  const els = [];
  for (const b of spec.blocks) { let el = null; if (/^[#.\[]|^[a-z0-9]+(\s|$|[.#\[>:])/.test(b) && !/\s[A-Za-z]{3,}\s[A-Za-z]{3,}\s/.test(b)) { try { el = document.querySelector(b); } catch (e) {} }
    if (!el) { const r = findRange(b); if (r) el = blockOf(r.startContainer.parentElement); else missing.push(b); }
    if (el) els.push(el); }
  if (!spec.keep_all && els.length) document.body.querySelectorAll('*').forEach(e => { if (!els.some(b => b === e || b.contains(e) || e.contains(b))) if (e.style.visibility !== 'hidden') { e.style.setProperty('visibility', 'hidden', 'important'); e.setAttribute('data-pwh', '1'); } });   // only the chosen blocks stay visible: the margin around them is clean page
  for (const el of els) { add(el.getBoundingClientRect()); const rr = document.createRange(); rr.selectNodeContents(el); [...rr.getClientRects()].forEach(q => { if (q.width > 1 && q.height > 1) add(q); }); }
  if (!box) return {error: 'no block found', missing, title: document.title, text: norm(document.body.innerText).slice(0, 300)};
  const pad = spec.pad ?? 28; const padx = spec.padx ?? pad; let x0 = Math.max(0, box.x0 - padx), y0 = Math.max(0, box.y0 - pad), x1 = box.x1 + padx, y1 = box.y1 + pad + (spec.padb || 0); if (spec.minw && x1 - x0 < spec.minw) x1 = x0 + spec.minw;
  const hl = {}; for (const [k, ph] of Object.entries(spec.hl || {})) { const r = findRange(ph); if (!r) { missing.push('hl:' + k); continue; } hl[k] = lineBoxes(r).map(q => [q.x - x0, q.y - y0, q.w, q.h]); }
  return {clip: {x: x0, y: y0, width: x1 - x0, height: y1 - y0}, hl, missing, title: document.title, bg: getComputedStyle(document.body).backgroundColor};
}
"""
def run(names=None):
    from caps_spec import CAPS
    caps = json.load(open(f'{ROOT}/h1/caps.json')) if os.path.exists(f'{ROOT}/h1/caps.json') else {}
    log = json.load(open(f'{ROOT}/h1/caps_log.json')) if os.path.exists(f'{ROOT}/h1/caps_log.json') else {}
    todo = [c for c in CAPS if (names and c['name'] in names) or (not names and c['name'] not in caps)]
    with sync_playwright() as p:
        br = p.chromium.launch(); pages = {}
        for c in todo:
            key = (c['url'], c.get('width', 1500))
            try:
                if key not in pages:
                    for _pg, _st in pages.values():
                        try: _pg.context.close()
                        except Exception: pass
                    pages.clear()
                    ctx = br.new_context(viewport={'width': c.get('width', 1500), 'height': 1400}, device_scale_factor=c.get('dpr', 2), locale='en-US'); pg = ctx.new_page()
                    resp = pg.goto(c['url'], wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(c.get('wait', 1800)); pages[key] = (pg, resp.status if resp else 0)
                pg, status = pages[key]
                if status >= 400: print(f"SKIP {c['name']}: HTTP {status}", flush=True); continue
                r = pg.evaluate(JS, c)
                if r.get('error'): print(f"MISS {c['name']}: {r['error']} missing={r['missing']} title={r['title']!r} text={r['text'][:160]!r}", flush=True); continue
                clip = r['clip']; dpr = c.get('dpr', 2)
                if clip['height'] > 2600: print(f"MISS {c['name']}: clip too tall ({clip['height']:.0f}px), blocks too far apart", flush=True); continue
                pg.screenshot(path=f"{OUT}/{c['name']}.png", clip=clip, full_page=True)
                pg.evaluate("() => document.querySelectorAll('[data-pwh]').forEach(e => { e.style.removeProperty('visibility'); e.removeAttribute('data-pwh'); })")
                caps[c['name']] = dict(hl={k: [[round(v * dpr) for v in b] for b in bs] for k, bs in r['hl'].items()}, w=round(clip['width'] * dpr), h=round(clip['height'] * dpr))
                log[c['name']] = dict(url=c['url'], title=r['title'], captured=datetime.datetime.utcnow().strftime('%Y-%m-%d %H:%M UTC'), note=c.get('note', ''))
                json.dump(caps, open(f'{ROOT}/h1/caps.json', 'w'), indent=1); json.dump(log, open(f'{ROOT}/h1/caps_log.json', 'w'), indent=1)
                print(f"OK   {c['name']}: {caps[c['name']]['w']}x{caps[c['name']]['h']} hl={ {k: len(v) for k, v in r['hl'].items()} } missing={r['missing']}", flush=True)
            except Exception as e: print(f"FAIL {c['name']}: {type(e).__name__}: {str(e)[:200]}", flush=True)
        br.close()
    json.dump(caps, open(f'{ROOT}/h1/caps.json', 'w'), indent=1); json.dump(log, open(f'{ROOT}/h1/caps_log.json', 'w'), indent=1)
if __name__ == '__main__': run(sys.argv[1:] or None)
