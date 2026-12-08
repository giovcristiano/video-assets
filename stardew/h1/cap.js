// Capture a real page: the headline (news sites) or headline + a paragraph (first-party pages), at 2x, with the exact boxes of chosen phrases for the marker.
// node h1/cap.js spec.json [names]   spec: [{name, url, mode: 'head'|'para', phrases: {key: 'exact text'}, from: 'text to start at', to: 'text to end at', w}]
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = '/home/claude/amongus/rm/public/a/shots', LOG = '/home/claude/amongus/h1/caps.json';
(async () => {
  const specs = JSON.parse(fs.readFileSync(process.argv[2])); const only = process.argv[3] ? process.argv[3].split(',') : null;
  const log = fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG)) : {};
  const b = await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  for (const s of specs) {
    if (only && !only.includes(s.name)) continue;
    const ctx = await b.newContext({viewport: {width: s.w || 1280, height: 1600}, deviceScaleFactor: 2, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', colorScheme: 'light', locale: 'en-US', timezoneId: 'America/New_York'});
    const p = await ctx.newPage();
    try {
      try { await p.goto(s.url, {waitUntil: 'domcontentloaded', timeout: 90000}); } catch (e) { console.log(s.name, 'goto', e.message.slice(0, 100)); }
      await p.waitForTimeout(s.wait || 5000);
      // remove cookie banners, sticky headers, ads and overlays so the page reads cleanly (nothing is accepted or clicked)
      await p.evaluate(() => { for (const el of [...document.querySelectorAll('body *')]) { const cs = getComputedStyle(el); if ((cs.position === 'fixed' || cs.position === 'sticky') && el.offsetHeight < innerHeight * .95) el.remove(); }
        for (const sel of ['[class*=banner]', '[id*=banner]', '[class*=Banner]', '[class*=leaderboard]', '[class*=advert]', '[id*=google_ads]', '#onetrust-consent-sdk', '[id*=cookie]', '[class*=cookie]', '[id*=consent]', '[class*=consent]', 'iframe', '[class*=ad-]', '[id*=ad-]']) document.querySelectorAll(sel).forEach(e => { if (e.offsetHeight < innerHeight * .9) e.remove(); }); document.body.style.overflow = 'auto'; });
      // a promotional pop-up (spec.unveil = texts inside it): remove its fixed container and any see-through full-screen dimmer; nothing is clicked
      if (s.unveil) { await p.waitForTimeout(3000); await p.evaluate((texts) => {
        for (const txt of texts) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) if (n.textContent.includes(txt)) { let e = n.parentElement, top = null; while (e && e !== document.body) { const cs = getComputedStyle(e); if (cs.position === 'fixed' || cs.position === 'absolute' && +cs.zIndex > 100) top = e; e = e.parentElement; } if (top) top.remove(); break; } }
        for (const el of [...document.querySelectorAll('body *')]) { const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
          const m = cs.backgroundColor.match(/rgba\(\d+, \d+, \d+, ([\d.]+)\)/); if (cs.position === 'fixed' && r.width >= innerWidth * .9 && r.height >= innerHeight * .9 && m && +m[1] > 0 && +m[1] < 1) el.remove(); }
        for (const el of [document.documentElement, document.body]) { el.style.overflow = 'auto'; el.style.filter = 'none'; } }, s.unveil); }
      // the region: from the element holding `from` (default: the h1) to the element holding `to`
      const box = await p.evaluate(({from, to, mode}) => {
        const find = txt => { if (!txt) return null; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const i = n.textContent.indexOf(txt); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + txt.length); const rr = r.getBoundingClientRect(); if (rr.width > 0) return n.parentElement; } } return null; };
        const a = from ? find(from) : document.querySelector('h1'); if (!a) return null; a.scrollIntoView({block: 'start'}); window.scrollBy(0, -60);
        const z = (to ? find(to) : null) || a; const ra = a.getBoundingClientRect(), rz = z.getBoundingClientRect();
        const blk = el => { let e = el; while (e && getComputedStyle(e).display === 'inline') e = e.parentElement; return e.getBoundingClientRect(); };
        const A = blk(a), Z = blk(z); const left = Math.min(A.left, Z.left), right = Math.max(A.right, Z.right);
        return {x: Math.max(0, left - 40), y: Math.max(0, A.top - 36), w: Math.min(innerWidth, right + 40) - Math.max(0, left - 40), h: (Z.bottom + 34) - Math.max(0, A.top - 36)};
      }, {from: s.from, to: s.to, mode: s.mode});
      if (!box) { console.log(s.name, 'NO REGION'); await ctx.close(); continue; }
      const hl = await p.evaluate(({phrases, box}) => { const out = {};
        for (const [k, txt] of Object.entries(phrases || {})) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n, found = null;
          while ((n = w.nextNode())) { const i = n.textContent.indexOf(txt); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + txt.length); const rs = [...r.getClientRects()].filter(q => q.width > 2);
            if (rs.length) { found = rs.map(q => [Math.round((q.left - box.x) * 2), Math.round((q.top - box.y) * 2), Math.round(q.width * 2), Math.round(q.height * 2)]); break; } } }
          out[k] = found; }
        return out; }, {phrases: s.phrases, box});
      await p.screenshot({path: `/home/claude/amongus/h1/vp/vp_${s.name}.png`});
      log[s.name] = {url: s.url, captured: new Date().toISOString(), hl, box}; fs.writeFileSync(LOG, JSON.stringify(log, null, 1));
      console.log(s.name, 'ok', JSON.stringify(box), JSON.stringify(hl));
    } catch (e) { console.log(s.name, 'ERR', e.message.slice(0, 160)); }
    await ctx.close();
  }
  await b.close();
})();
