// node probe_run.mjs <out.jsonl> [parts...] : samples every scene twice and logs text that overflows its box or the frame
import {bundle} from '@remotion/bundler'; import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const BX = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const OUT = process.argv[2]; const parts = process.argv.slice(3).length ? process.argv.slice(3) : ['1','2','3','4','5','6','7','8','9'];
const b = await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false});
const browser = await openBrowser('chrome', {browserExecutable: BX, chromiumOptions: {gl: 'swangle'}});
const inputProps = {probe: true};
for (const n of parts) { const TL = JSON.parse(fs.readFileSync(`src/rs_p${n}.json`)); const id = `RSP${n}`;
  const comp = await selectComposition({serveUrl: b, id, inputProps, puppeteerInstance: browser});
  for (const s of TL.scenes) for (const ts of [s.start + s.dur * .55, s.start + s.dur - .12]) { let logs = [];
    const f = Math.min(comp.durationInFrames - 1, Math.round(ts * 30));
    await renderStill({composition: comp, serveUrl: b, frame: f, output: '/tmp/probe.png', scale: .25, inputProps, puppeteerInstance: browser,
      onBrowserLog: l => { if (l.text.startsWith('PROBE ')) logs.push(...JSON.parse(l.text.slice(6))); }});
    fs.appendFileSync(OUT, JSON.stringify({part: n, scene: s.name, comp: s.comp, t: +ts.toFixed(2), issues: logs}) + '\n'); }
  console.log('part', n, 'done'); }
await browser.close({silent: true}); process.exit(0);
