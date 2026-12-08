const {chromium} = require('playwright');
const {spawn} = require('child_process');
const W = 1920, H = 1080, DUR = +process.env.DUR || 40, OUT = process.env.OUT || 'run.mp4';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({headless: false, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', `--window-size=${W},${H}`, '--window-position=0,0', '--kiosk', '--no-first-run']});
  const ctx = await b.newContext({viewport: null});
  await ctx.addInitScript(`(() => { const S = ${process.env.S || 0.1}; const pn = performance.now.bind(performance); const t0 = pn(); performance.now = () => t0 + (pn() - t0) * S;
  const dn = Date.now; const d0 = dn(); Date.now = () => d0 + (dn() - d0) * S; const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => raf(ts => cb(t0 + (ts - t0) * S)); })();`);
  const p = await ctx.newPage();
  await p.goto('https://poki.com/en/g/subway-surfers', {waitUntil: 'domcontentloaded', timeout: 60000});
  await sleep(+process.env.LOADW || 14000);
  await p.mouse.click(1263, 624); await sleep(2500);
  await p.screenshot({path: 'p4_full.png'});
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'x11grab', '-framerate', String(process.env.GF || 3), '-video_size', `${W}x${H}`, '-i', process.env.DISPLAY, '-t', String(DUR / (+process.env.S || 0.1)), '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '12', OUT]);
  let cf = null;
  for (const f of p.frames()) { try { if (await f.locator('canvas').count()) cf = f; } catch (e) {} }
  console.log('canvas frames', cf && cf.url().slice(0, 80));
  if (cf) { const cv = cf.locator('canvas').first(); const bb = await cv.boundingBox(); console.log('bb', JSON.stringify(bb)); await cv.click({position: {x: bb.width / 2, y: bb.height * .5}}); await cf.evaluate(() => { const c = document.querySelector('canvas'); c.setAttribute('tabindex', '0'); c.focus(); }); }
  else await p.mouse.click(W / 2, H * .55);
  await p.mouse.move(W - 5, H - 5);
  await sleep(300); await p.keyboard.press('Space');
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
  const t0 = Date.now(); let n = 0;
  const SC = 1 / (+process.env.S || 0.1);
  while (Date.now() - t0 < DUR * 1000 * SC) {
    await sleep((500 + Math.random() * 700) * SC);
    const r = Math.random(); const k = r < .4 ? 'ArrowUp' : r < .65 ? 'ArrowDown' : r < .83 ? 'ArrowLeft' : 'ArrowRight'; await p.keyboard.down(k); await sleep(700); await p.keyboard.up(k); n++;
    if (n % 6 === 0) { await p.keyboard.down('Space'); await sleep(700); await p.keyboard.up('Space'); }   // restart if crashed / double tap hoverboard
  }
  await new Promise(r => ff.on('close', r));
  await p.screenshot({path: (process.env.OUT || 'run') + '_end.png'});
  await b.close();
})();
