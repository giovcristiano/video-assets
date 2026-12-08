import {bundle} from '@remotion/bundler'; import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const HS_DEFAULT = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const HS = process.env.CHROME_HS || (fs.existsSync(HS_DEFAULT) ? HS_DEFAULT : undefined);   // undefined = Remotion uses its own browser
const ID = process.argv[2] || 'Full', SCALE = +(process.argv[3] || 1), DIR = process.argv[4] || 'out/full', CH = +(process.argv[5] || 1800); fs.mkdirSync(DIR, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false, outDir: process.env.BUNDLE_DIR || '/tmp/rs-bundle-render'});   // fixed folder, no webpack cache: the disk allowance is small
const GL = {gl: process.env.GL || 'swangle'};
const browser = await openBrowser('chrome', {browserExecutable: HS, chromiumOptions: GL});
const composition = await selectComposition({serveUrl, id: ID, puppeteerInstance: browser, browserExecutable: HS, chromiumOptions: GL});
const n = composition.durationInFrames;
for (let a = 0, i = 0; a < n; a += CH, i++) {
  const b = Math.min(n - 1, a + CH - 1), f = `${DIR}/c${String(i).padStart(2, '0')}.mp4`;
  if (process.env.MAXCH && i >= +process.env.MAXCH) break;     // a sample: only the first MAXCH chunks
  if (fs.existsSync(f)) { console.log('skip', f); continue; }
  const t0 = Date.now();
  await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, frameRange: [a, b], outputLocation: f + '.tmp.mp4', concurrency: +(process.env.CONC || 2), scale: SCALE, chromiumOptions: GL,
    puppeteerInstance: browser, browserExecutable: HS, muted: true, x264Preset: 'veryfast'});
  fs.renameSync(f + '.tmp.mp4', f);
  console.log('chunk', i, a, b, ((b - a + 1) / ((Date.now() - t0) / 1000)).toFixed(2), 'fps', new Date().toISOString());
}
await browser.close({silent: true}); try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch (e) {} console.log('ALLDONE', n);
