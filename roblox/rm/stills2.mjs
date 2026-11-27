// Stills from the bundle the renderer uses (no second bundle):   node stills2.mjs list.json   with list = [[comp, frame, out.jpg], ...]
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer'; import fs from 'fs';
const B = process.env.RB_BUNDLE || '/workspace/tg/roblox/bundle'; const GL = {gl: process.env.GL || 'swangle'}; const list = JSON.parse(fs.readFileSync(process.argv[2])); const comps = {};
const browser = await openBrowser('chrome', {chromiumOptions: GL});
for (const [id, frame, out] of list) {
  comps[id] = comps[id] || await selectComposition({serveUrl: B, id, puppeteerInstance: browser, chromiumOptions: GL});
  try { await renderStill({serveUrl: B, composition: comps[id], frame: Math.min(frame, comps[id].durationInFrames - 1), output: out, imageFormat: 'jpeg', jpegQuality: 78, scale: +(process.env.SCALE || 0.25), puppeteerInstance: browser, chromiumOptions: GL, timeoutInMilliseconds: 120000}); console.log('still', id, frame); }
  catch (e) { console.log('FAILED', id, frame, String(e).slice(0, 300)); }
}
await browser.close({silent: true}); process.exit(0);
