// Parallel chunk renderer for a many-core machine: one bundle, then one process per chunk.
//   node render_par.mjs bundle                      -> builds /tmp/rb-bundle
//   node render_par.mjs chunk <comp> <dir> <i> [chunkFrames=600]   -> <dir>/cNN.mp4
import {bundle} from '@remotion/bundler'; import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const B = process.env.BUNDLE || '/tmp/tr-bundle'; const [cmd, ID, DIR, I, CHS] = process.argv.slice(2); const GL = {gl: process.env.GL || 'swangle'};
if (cmd === 'bundle') { fs.rmSync(B, {recursive: true, force: true}); await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false, outDir: B}); console.log('bundled'); process.exit(0); }
const CH = +(CHS || 600), i = +I; const PORT = 23000 + (parseInt(String(ID).replace(/\D/g, '') || '0') * 50 + i) % 2000 + Math.floor(Math.random() * 20) * 2000 % 6000;   // own port per chunk: shared box, ports 3000+ collide fs.mkdirSync(DIR, {recursive: true});
const browser = await openBrowser('chrome', {chromiumOptions: GL});
const composition = await selectComposition({serveUrl: B, id: ID, puppeteerInstance: browser, chromiumOptions: GL, port: PORT});
const n = composition.durationInFrames, a = i * CH; if (a >= n) { console.log('past end'); await browser.close({silent: true}); process.exit(0); }
const b = Math.min(n - 1, a + CH - 1), f = `${DIR}/c${String(i).padStart(2, '0')}.mp4`, t0 = Date.now();
await renderMedia({port: PORT, serveUrl: B, composition, codec: 'h264', crf: 18, frameRange: [a, b], outputLocation: f + '.tmp.mp4', concurrency: +(process.env.CONC || 8), chromiumOptions: GL, puppeteerInstance: browser, muted: true, x264Preset: 'veryfast', timeoutInMilliseconds: 120000});
fs.renameSync(f + '.tmp.mp4', f); console.log('chunk', i, a, b, ((b - a + 1) / ((Date.now() - t0) / 1000)).toFixed(2), 'fps');
await browser.close({silent: true}); process.exit(0);
