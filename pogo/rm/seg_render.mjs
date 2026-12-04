// node seg_render.mjs <segs.json> <outdir> : re-render only the listed frame ranges [{id, a, b, name}] at 1440p
import {bundle} from '@remotion/bundler'; import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const BX = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const [SJ, OUT] = process.argv.slice(2); const segs = JSON.parse(fs.readFileSync(SJ)); fs.mkdirSync(OUT, {recursive: true});
const b = await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false});
const browser = await openBrowser('chrome', {browserExecutable: BX, chromiumOptions: {gl: 'swangle'}}); const comps = {};
for (const [i, s] of segs.entries()) { const f = `${OUT}/s${String(i).padStart(2, '0')}.mp4`; if (fs.existsSync(f)) continue;
  comps[s.id] = comps[s.id] || await selectComposition({serveUrl: b, id: s.id, puppeteerInstance: browser}); const t0 = Date.now();
  await renderMedia({serveUrl: b, composition: comps[s.id], codec: 'h264', crf: 14, frameRange: [s.a, s.b], outputLocation: f + '.tmp.mp4', concurrency: 4, puppeteerInstance: browser, muted: true, scale: 4 / 3, x264Preset: 'veryfast', chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds: 120000});
  fs.renameSync(f + '.tmp.mp4', f); console.log('seg', i, s.name, s.b - s.a + 1, 'frames', ((s.b - s.a + 1) / ((Date.now() - t0) / 1000)).toFixed(2), 'fps'); }
await browser.close({silent: true}); process.exit(0);
