// render chosen frame ranges of one part as separate clips:  node reel.mjs <part> <jobs.json>   jobs = [{part, a, b, out}]
import {bundle} from '@remotion/bundler'; import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const part = +process.argv[2]; const jobs = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')).filter(j => j.part === part); if (!jobs.length) process.exit(0);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.jsx'), enableCaching: false, outDir: `/dev/shm/tycoon/bundles/reel-${part}`});
const GL = {gl: process.env.GL || 'swangle'}; const browser = await openBrowser('chrome', {chromiumOptions: GL});
const composition = await selectComposition({serveUrl, id: 'RSP' + part, puppeteerInstance: browser, chromiumOptions: GL});
for (const j of jobs) { if (fs.existsSync(j.out)) continue;
  await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, frameRange: [j.a, Math.min(composition.durationInFrames - 1, j.b)], outputLocation: j.out + '.tmp.mp4', concurrency: +(process.env.CONC || 12), scale: +(process.env.SCALE || 1), chromiumOptions: GL, puppeteerInstance: browser, muted: true, x264Preset: 'veryfast'});
  fs.renameSync(j.out + '.tmp.mp4', j.out); console.log('clip', j.out); }
await browser.close({silent: true}); try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch (e) {} console.log('PARTDONE', part);
