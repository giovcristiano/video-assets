// many stills across compositions in one bundle and one browser:  node stills_multi.mjs spec.json   (spec: [{comp, t, out}], SCALE env)
import {bundle} from '@remotion/bundler'; import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const HS_DEFAULT = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const HS = process.env.CHROME_HS || (fs.existsSync(HS_DEFAULT) ? HS_DEFAULT : undefined);
const spec = JSON.parse(fs.readFileSync(process.argv[2]));
const serveUrl = await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false, outDir: process.env.RS_BUNDLE || '/dev/shm/tg/fortnite/bundle-stills'});
const GL = {gl: process.env.GL || 'swangle'};
const browser = await openBrowser('chrome', {browserExecutable: HS, chromiumOptions: GL});
const comps = {};
for (const s of spec) {
  if (fs.existsSync(s.out)) continue;
  comps[s.comp] ??= await selectComposition({serveUrl, id: s.comp, puppeteerInstance: browser, browserExecutable: HS, chromiumOptions: GL});
  const c = comps[s.comp]; const f = Math.min(c.durationInFrames - 1, Math.round(s.t * c.fps));
  await renderStill({serveUrl, composition: c, frame: f, output: s.out, imageFormat: 'jpeg', jpegQuality: 80, scale: +(process.env.SCALE || 0.25), puppeteerInstance: browser, browserExecutable: HS, chromiumOptions: GL});
}
console.log('stills done', spec.length);
await browser.close({silent: true}); try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch (e) {}
