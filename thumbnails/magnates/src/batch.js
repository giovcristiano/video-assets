// node batch.js jobs.json   — for each job: render the 3D scene (scene.html) at 3840x2160, then the 2D composite
// (compose.html) at 1920x1080 CSS px x2 = 3840x2160, saved as out/<id>.png. One browser for the whole batch.
// No HTTP server: requests to http://local.test/ are answered from an allowlist of local folders.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOTS = {
  '/thumbs3d/': '/home/claude/thumbs3d/',
  '/assets/': '/home/claude/video-assets/thumbnails/assets/',
  '/sxphotos/': '/home/claude/spacex/rm/public/a/photos/',
  '/nvphotos/': '/home/claude/nvidia/rm/public/a/photos/',
  '/anphotos/': '/home/claude/anthropic_v2/rm/public/a/photos/',
  '/work/': '/home/claude/thumbs3d/work/',
  '/ancaps/': '/home/claude/anthropic_v2/rm/public/a/shots/',
};
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };
function resolve(urlPath) {
  for (const [pre, dir] of Object.entries(ROOTS)) {
    if (urlPath.startsWith(pre)) {
      const f = path.normalize(path.join(dir, decodeURIComponent(urlPath.slice(pre.length))));
      if (f.startsWith(dir) && fs.existsSync(f) && fs.statSync(f).isFile()) return f;
    }
  }
  return null;
}
async function routeAll(p) {
  await p.route('http://local.test/**', route => {
    const u = new URL(route.request().url()); const f = resolve(u.pathname);
    if (!f) return route.fulfill({ status: 404, body: 'not found' });
    route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' } });
  });
}
(async () => {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const only = process.argv[3] ? process.argv[3].split(',') : null;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  fs.mkdirSync('/home/claude/thumbs3d/out', { recursive: true });
  for (const job of jobs) {
    if (only && !only.includes(job.id)) continue;
    const t0 = Date.now();
    if (job.scene) {
      const W = job.scene.w || 3840, H = job.scene.h || 2160;
      const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }); await routeAll(p);
      p.on('console', m => { if (m.type() === 'error') console.log(job.id, 'console:', m.text()); });
      await p.addInitScript(c => { window.CFG = c; }, job.scene);
      await p.goto('http://local.test/thumbs3d/scene.html');
      await p.waitForFunction(() => window.DONE || window.ERR, null, { timeout: 600000, polling: 500 });
      const err = await p.evaluate(() => window.ERR); if (err) { console.log(job.id, 'SCENE ERR', err); await p.close(); continue; }
      const url = await p.evaluate(() => document.querySelector('canvas').toDataURL('image/png'));
      fs.writeFileSync(`/home/claude/thumbs3d/work/${job.id}_3d.png`, Buffer.from(url.split(',')[1], 'base64'));
      await p.close();
    }
    const q = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 }); await routeAll(q);
    q.on('console', m => { if (m.type() === 'error') console.log(job.id, 'compose console:', m.text()); });
    await q.addInitScript(c => { window.JOB = c; }, job.compose);
    await q.goto('http://local.test/thumbs3d/compose.html');
    await q.waitForFunction(() => window.DONE || window.ERR, null, { timeout: 120000, polling: 200 });
    const err2 = await q.evaluate(() => window.ERR); if (err2) { console.log(job.id, 'COMPOSE ERR', err2); await q.close(); continue; }
    await q.screenshot({ path: `/home/claude/thumbs3d/out/${job.id}.png`, type: 'png' });
    await q.close();
    console.log(job.id, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  await b.close();
})();
