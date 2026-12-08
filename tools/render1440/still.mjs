// stills of chosen frames:  node still.mjs jobs.json    jobs = [{part, frame, out}]
import {bundle} from '@remotion/bundler'; import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const serveUrl = await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false, outDir: process.env.BUNDLE_DIR || '/dev/shm/tycoon/bundles/still'});
const GL = {gl: process.env.GL || 'swangle'}; const browser = await openBrowser('chrome', {chromiumOptions: GL}); const comps = {};
const one = async j => { const id = 'RSP' + j.part; comps[id] = comps[id] || selectComposition({serveUrl, id, puppeteerInstance: browser, chromiumOptions: GL});
  await renderStill({composition: await comps[id], serveUrl, output: j.out, frame: j.frame, imageFormat: 'jpeg', jpegQuality: 86, puppeteerInstance: browser, chromiumOptions: GL, scale: +(process.env.SCALE || .5)}); };
const N = +(process.env.PAR || 8); let i = 0; await Promise.all(Array.from({length: N}, async () => { while (i < jobs.length) { const j = jobs[i++]; try { await one(j); } catch (e) { console.log('FAILED', j.out, String(e).slice(0, 600)); } } }));
await browser.close({silent: true}); console.log('done', jobs.length);
