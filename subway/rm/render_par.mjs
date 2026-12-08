// Parallel chunk renderer for a many-core machine: one bundle, then one process per chunk.
//   node render_par.mjs bundle                      -> builds /tmp/rb-bundle
//   node render_par.mjs chunk <comp> <dir> <i> [chunkFrames=600]   -> <dir>/cNN.mp4
import {bundle} from '@remotion/bundler'; import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const B = process.env.BUNDLE || '/home/user/sscache/bundle'; const [cmd, ID, DIR, I, CHS] = process.argv.slice(2); const GL = {gl: process.env.GL || 'swangle'};
if (cmd === 'bundle') { fs.rmSync(B, {recursive: true, force: true}); await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false, outDir: B}); console.log('bundled'); process.exit(0); }
const HS_D = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'; const HS = process.env.CHROME_HS || (fs.existsSync(HS_D) ? HS_D : undefined);
const CH = +(CHS || 600), i = +I; fs.mkdirSync(DIR, {recursive: true});
const browser = await openBrowser('chrome', {browserExecutable: HS, chromiumOptions: GL});
const composition = await selectComposition({serveUrl: B, id: ID, puppeteerInstance: browser, browserExecutable: HS, chromiumOptions: GL});
const n = composition.durationInFrames, a = i * CH; if (a >= n) { console.log('past end'); await browser.close({silent: true}); process.exit(0); }
const b = Math.min(n - 1, a + CH - 1), f = `${DIR}/c${String(i).padStart(2, '0')}.mp4`, t0 = Date.now();
await renderMedia({serveUrl: B, composition, codec: 'h264', crf: 18, frameRange: [a, b], outputLocation: f + '.tmp.mp4', concurrency: +(process.env.CONC || 8), chromiumOptions: GL, browserExecutable: HS, puppeteerInstance: browser, muted: true, scale: +(process.env.SCALE || 4 / 3), x264Preset: 'veryfast', timeoutInMilliseconds: 120000});
fs.renameSync(f + '.tmp.mp4', f); console.log('chunk', i, a, b, ((b - a + 1) / ((Date.now() - t0) / 1000)).toFixed(2), 'fps');
await browser.close({silent: true}); process.exit(0);
