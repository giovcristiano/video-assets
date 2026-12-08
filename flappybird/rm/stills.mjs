import {bundle} from '@remotion/bundler'; import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const HS_DEFAULT = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const HS = process.env.CHROME_HS || (fs.existsSync(HS_DEFAULT) ? HS_DEFAULT : undefined);   // undefined = Remotion uses its own browser
const [comp, ...times] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false, outDir: '/dev/shm/tg/flappy/bundle-stills-' + comp});   // fixed folder, no webpack cache
const GL = {gl: process.env.GL || 'swangle'};
const browser = await openBrowser('chrome', {browserExecutable: HS, chromiumOptions: GL});
const composition = await selectComposition({serveUrl, id: comp, puppeteerInstance: browser, browserExecutable: HS, chromiumOptions: GL});
for (const t of times) {
  await renderStill({serveUrl, composition, frame: Math.round(+t * composition.fps), output: `out/st/${comp}_${String(Math.round(+t * 10)).padStart(5, '0')}.jpeg`, imageFormat: 'jpeg', jpegQuality: 80,
    scale: +(process.env.SCALE || 0.5), puppeteerInstance: browser, browserExecutable: HS, chromiumOptions: GL});
  console.log('still', t);
}
await browser.close({silent: true}); try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch (e) {}
