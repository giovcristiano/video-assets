// node logo3d.js specs.json [names] -> work/logo3d/<name>.png (transparent). Requests are answered from an allowlist.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOTS = { '/thumbs3d/': '/home/claude/thumbs3d/', '/assets/': '/home/claude/video-assets/thumbnails/assets/' };
function resolve(u) { for (const [pre, dir] of Object.entries(ROOTS)) if (u.startsWith(pre)) { const f = path.normalize(path.join(dir, decodeURIComponent(u.slice(pre.length)))); if (f.startsWith(dir) && fs.existsSync(f) && fs.statSync(f).isFile()) return f; } return null; }
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
(async () => {
  const specs = JSON.parse(fs.readFileSync(process.argv[2])); const only = process.argv[3] ? process.argv[3].split(',') : null;
  fs.mkdirSync('/home/claude/thumbs3d/work/logo3d', { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  for (const s of specs) {
    if (only && !only.includes(s.name)) continue;
    const p = await b.newPage({ viewport: { width: s.w || 2400, height: s.h || 1600 }, deviceScaleFactor: 1 });
    await p.route('http://local.test/**', r => { const f = resolve(new URL(r.request().url()).pathname); if (!f) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' } }); });
    p.on('console', m => { if (m.type() === 'error') console.log(s.name, m.text()); });
    await p.addInitScript(c => { window.CFG = c; }, s);
    const t0 = Date.now(); await p.goto('http://local.test/thumbs3d/logo3d.html');
    await p.waitForFunction(() => window.DONE || window.ERR, null, { timeout: 600000, polling: 500 });
    const err = await p.evaluate(() => window.ERR); if (err) { console.log(s.name, 'ERR', err); await p.close(); continue; }
    const url = await p.evaluate(() => document.querySelector('canvas').toDataURL('image/png'));
    fs.writeFileSync(`/home/claude/thumbs3d/work/logo3d/${s.name}.png`, Buffer.from(url.split(',')[1], 'base64'));
    console.log(s.name, ((Date.now() - t0) / 1000).toFixed(1) + 's'); await p.close();
  }
  await b.close();
})();
