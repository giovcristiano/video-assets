// list the large images a page shows (natural size), after scrolling through it: node h1/imgs.js <url> [minWidth]
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2], minW = +(process.argv[3] || 1000);
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1600, height: 1000}});
  const seen = new Set();
  p.on('response', r => { const u = r.url(); if (/\.(jpe?g|png|webp)(\?|$)/i.test(u)) seen.add(u); });
  try { await p.goto(url, {waitUntil: 'domcontentloaded', timeout: 90000}); } catch (e) { console.log('goto', e.message.slice(0, 80)); }
  for (let i = 0; i < 30; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(450); }
  await p.waitForTimeout(2500);
  const imgs = await p.evaluate(min => [...document.images].filter(i => i.naturalWidth >= min).map(i => [i.naturalWidth, i.naturalHeight, i.currentSrc || i.src, (i.alt || '').slice(0, 60)]), minW);
  const seenL = [...seen];
  for (const x of imgs) console.log(x.join(' | '));
  console.log('network images:', seenL.length); for (const u of seenL.filter(u => !imgs.some(x => x[2] === u)).slice(0, 60)) console.log('net |', u);
  await b.close();
})();
