// node icons.js specs.json  -> work/icons/<name>.png : Gio's Claude icon as a thick glossy tile, rendered alone on a
// transparent page (keeps the heavy 3D layers out of the main composite). Layers are copies of the real icon image.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const LG = '/home/claude/thumbs3d/work/logos/', FX = '/home/claude/thumbs3d/work/fx/';
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
(async () => {
  const specs = JSON.parse(fs.readFileSync(process.argv[2])); fs.mkdirSync('/home/claude/thumbs3d/work/icons', { recursive: true });
  const icon = b64(LG + 'claude_icon.png'), star = b64(LG + 'claude_star_cream.png'), dark = b64(LG + 'claude_icon_dark.png'), crk = b64(FX + 'cracks_icon.png');
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  for (const s of specs) {
    const S = s.S || 800, pad = Math.round(S * 0.35), W = S + 2 * pad, R = S * 0.215, depth = s.depth ?? 16, gap = s.gap ?? 2.6;
    let L = '';
    for (let i = depth; i >= 1; i--) L += `<img src="${dark}" style="position:absolute;left:0;top:0;width:${S}px;height:${S}px;transform:translateZ(${(-i * gap).toFixed(1)}px);filter:brightness(${(0.55 + 0.35 * (1 - i / depth)).toFixed(2)})">`;
    L += `<img src="${icon}" style="position:absolute;left:0;top:0;width:${S}px;height:${S}px;transform:translateZ(0px)">`;
    L += `<div style="position:absolute;left:0;top:0;width:${S}px;height:${S}px;border-radius:${R}px;transform:translateZ(.4px);box-shadow:inset 0 ${S * .014}px ${S * .022}px rgba(255,255,255,.42), inset 0 -${S * .022}px ${S * .045}px rgba(0,0,0,.4), inset ${S * .012}px 0 ${S * .02}px rgba(255,255,255,.14)"></div>`;
    const sx = S * 0.1353, sy = S * 0.1338, sw = S * 0.729;
    L += `<img src="${star}" style="position:absolute;left:${sx}px;top:${sy}px;width:${sw}px;transform:translateZ(${(s.raise ?? 3)}px);filter:drop-shadow(${S * .006}px ${S * .012}px ${S * .008}px rgba(90,30,10,.55)) drop-shadow(0 0 ${S * .01}px rgba(255,255,255,.25))">`;
    if (s.cracks) L += `<img src="${crk}" style="position:absolute;left:0;top:0;width:${S}px;height:${S}px;transform:translateZ(${(s.raise ?? 3) + .5}px);-webkit-mask-image:url(${icon});-webkit-mask-size:100% 100%">`;
    L += `<div style="position:absolute;left:0;top:0;width:${S}px;height:${S}px;border-radius:${R}px;transform:translateZ(${(s.raise ?? 3) + 1}px);background:linear-gradient(160deg, rgba(255,255,255,${s.gloss ?? .4}) 0%, rgba(255,255,255,.10) 30%, rgba(255,255,255,0) 45%, rgba(0,0,0,0) 72%, rgba(0,0,0,.22) 100%)"></div>`;
    const html = `<!doctype html><html><head><style>html,body{margin:0;background:transparent}</style></head><body>
      <div id="w" style="position:relative;width:${W}px;height:${W}px"><div style="position:absolute;left:${pad}px;top:${pad}px;width:${S}px;height:${S}px;perspective:${s.persp || 2400}px">
      <div style="position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(${s.rx ?? 10}deg) rotateY(${s.ry ?? -20}deg) rotateZ(${s.rz ?? -5}deg)">${L}</div></div></div></body></html>`;
    const p = await b.newPage({ viewport: { width: W, height: W }, deviceScaleFactor: 2 });
    await p.setContent(html); await p.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
    await p.screenshot({ path: `/home/claude/thumbs3d/work/icons/${s.name}.png`, omitBackground: true, clip: { x: 0, y: 0, width: W, height: W } });
    await p.close(); console.log(s.name, W);
  }
  await b.close();
})();
