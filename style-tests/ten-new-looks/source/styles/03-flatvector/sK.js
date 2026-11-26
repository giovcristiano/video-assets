// ===== Scenes Q (why?), I (schedule board), J (LAZY stamp), K (two forces -> START) + thumbnail =====
function softBG(ctx, a, b, gx_, gy_, gc, ga) {
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  if (gc) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, gx_, gy_, 1000, gc, ga); ctx.restore(); }
}
function floorEllipse(ctx, x, y, w, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, w, w * .12, 0, 0, TAU); ctx.fill(); }
function qmark(ctx, t, x, y, size, t0, col) {
  const k = H.pop(t, t0, .5); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin((t - t0) * 5) * .12 * Math.exp(-(t - t0) * 1.5) + .08); ctx.scale(k, k);
  big(ctx, t, '?', 0, 0, { size, fill: col, fill2: mix(col, '#FF8A3D', .5), sh: '#1A0F4A', nopop: true, shN: 14 });
  ctx.restore();
}
// ---------- Q ----------
const YQ = 1000 - FOOT * 1.4;
const TQ = K([
  [42.84, { x: 860, y: YQ, s: 1.4, face: .4, ly: -.6, lx: .6, bq: 1, ba: -.25, sm: -.15, ht: -.12, mw: .7 }],
  [43.6, { ht: -.08, lx: .8 }],
  [43.95, { aB: -.55, eB: -1.05, sq: 1.04, y: YQ - 6, mo: .25, sm: -.3, br: .7, bq: .4, lx: 0, ly: -.2, ht: .08, face: .2 }, 'back'],
  [44.6, { sq: 1.0, y: YQ }],
]);
function sceneQ(ctx, t) {
  LIGHT = { x: .7, y: -.7 };
  softBG(ctx, '#241E58', '#4B3A8E', 1300, 380, '#FFB86B', .2);
  const z = 1 + .08 * H.tw(t, 42.6, 44.9, 'lin'); const c = { x: 960, y: 540, z };
  layer(ctx, c, .35, () => { for (let i = 0; i < 10; i++) { ctx.save(); ctx.translate(H.hash(i) * 1920, ((H.hash(i + 2) * 1200 - t * 30) % 1200 + 1200) % 1200 - 60); ctx.rotate(Math.sin(t + i) * .3); ctx.font = '900 110px Outfit'; ctx.fillStyle = 'rgba(160,140,255,.13)'; ctx.fillText('?', 0, 0); ctx.restore(); } });
  ctx.save(); cam(ctx, c);
  floorEllipse(ctx, 900, 1000, 520, 'rgba(10,5,40,.28)');
  const p = track(t, TQ);
  const J = joints(p); ik(p, 'F', J.head.x + J.f * 46 * p.s + Math.sin(t * 22) * 6, J.head.y - 46 * p.s + Math.cos(t * 22) * 4, 1);
  guy(ctx, p, t, { ground: 1000, seed: 11 });
  ctx.restore();
  qmark(ctx, t, 1330, 420, 380, 42.99, '#FFE45C');
  qmark(ctx, t, 1640, 600, 220, 43.91, '#FF8FB1');
  big(ctx, t, 'WHY?', 400, 300, { t0: 42.99, size: 170, fill: '#FFFFFF', fill2: '#C8D4FF', sh: '#1A0F4A' });
}
// ---------- I: schedule board ----------
const ALPH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function flapRow(ctx, t, str, x, y, tStart, tLand, col) {
  for (let i = 0; i < str.length; i++) {
    const cx = x + i * 88;
    ctx.fillStyle = '#0C0A1E'; rr(ctx, cx, y - 64, 80, 128, 10); ctx.fill();
    ctx.fillStyle = '#17142E'; rr(ctx, cx + 3, y - 61, 74, 59, 8); ctx.fill();
    const land = tLand + i * .07; let ch = ' ';
    if (t >= land) ch = str[i];
    else if (t > tStart + i * .03) ch = ALPH[Math.floor(H.hash(Math.floor(t * 20) + i * 13) * ALPH.length)];
    if (ch !== ' ') { const flip = t < land + .08 ? 1 : 0; txt(ctx, ch, cx + 40, y + 4, 96, t >= land ? col : rgba(col, .6), { w: 800 }); if (flip) { ctx.fillStyle = 'rgba(12,10,30,.6)'; ctx.fillRect(cx, y - 64, 80, 64); } }
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(cx, y - 2, 80, 4);
  }
}
const YI = 1010 - FOOT * 1.2;
const TI = K([
  [44.91, { x: 900, y: YI, s: 1.2, face: .2, ly: -.7, lx: .2, ht: -.14, sm: .3 }],
  [45.45, { ly: -.2, lx: 0, ht: -.04 }],
  [45.95, { aF: 1.6, eF: 2.35, aB: -1.6, eB: -2.35, sm: 1, mo: .3, ba: .45, sq: 1.06, es: 1.1, ly: 0, ht: 0 }, 'back'],
  [46.75, { sq: 1.05 }],
  [47.1, { aF: .05, eF: .05, aB: -.05, eB: .05, lean: .22, ht: .3, ly: .55, sm: -.65, mo: 0, ba: -.85, sq: .92, y: YI + 10, es: 1 }, 'out'],
  [48.15, { lean: .04, ht: .05, ly: 0, sq: 1, y: YI, ba: -.3, sm: -.2 }],
  [48.5, { aF: 1.35, eF: 1.45, ht: .28, ly: .6, lx: .7, ba: 0, sm: -.1 }],
  [48.95, { ht: 0, ly: 0, lx: -.2, face: .02, sm: -.05, ba: .45, br: -.3, aF: .3, eF: .5 }],
  [49.8, { ba: .5 }],
]);
function sceneI(ctx, t) {
  LIGHT = { x: -.5, y: -.85 };
  softBG(ctx, '#0E2440', '#1F4F6E', 960, 300, '#FFB24A', .16);
  const z = 1 + .05 * H.tw(t, 44.9, 49.7, 'lin') + .06 * H.tw(t, 48.5, 48.9, 'out'); const c = { x: 960, y: 520, z };
  // station arches far
  layer(ctx, c, .4, () => { ctx.fillStyle = '#163552'; for (let i = -1; i < 6; i++) { const x = i * 420; ctx.beginPath(); ctx.moveTo(x, 1080); ctx.lineTo(x, 520); ctx.arc(x + 180, 520, 180, PI, 0); ctx.lineTo(x + 360, 1080); ctx.fill(); } ctx.fillStyle = '#0F2A44'; ctx.fillRect(-200, 860, 2400, 300); });
  ctx.save(); cam(ctx, c);
  // floor
  ctx.fillStyle = '#132D47'; ctx.fillRect(-200, 1010, 2400, 300); ctx.fillStyle = '#FFC24A'; ctx.fillRect(-200, 1004, 2400, 8);
  // clock pillar
  ctx.fillStyle = '#0B1E33'; ctx.fillRect(170, 380, 34, 640);
  ctx.fillStyle = '#F4F2FA'; ctx.beginPath(); ctx.arc(187, 360, 80, 0, TAU); ctx.fill(); ctx.strokeStyle = '#0B1E33'; ctx.lineWidth = 12; ctx.stroke();
  ctx.lineCap = 'round'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(187, 360); ctx.lineTo(187 + Math.sin(t * 1.5) * 52, 360 - Math.cos(t * 1.5) * 52); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(187, 360); ctx.lineTo(187 + 34, 360 + 10); ctx.stroke();
  // board
  ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, 330 + 26, 70 + 32, 1290, 450, 30); ctx.fill();
  ctx.fillStyle = '#1C1838'; rr(ctx, 330, 70, 1290, 450, 30); ctx.fill();
  ctx.fillStyle = '#2B2650'; rr(ctx, 330, 70, 1290, 20, [30, 30, 0, 0]); ctx.fill();
  for (const hx of [520, 1430]) { ctx.fillStyle = '#0B1E33'; ctx.fillRect(hx, -100, 14, 172); }
  flapRow(ctx, t, 'START', 380, 200, 44.95, 45.49, '#7CFFB2');
  flapRow(ctx, t, 'JAN 1', 900, 200, 45.0, 45.7, '#FFC24A');
  flapRow(ctx, t, 'QUIT', 380, 390, 46.6, 46.99, '#FF6B7E');
  flapRow(ctx, t, 'MID-JAN', 900, 390, 46.65, 47.25, '#FFC24A');
  // character
  const p = track(t, TI);
  guy(ctx, p, t, { ground: 1010, seed: 12, top: (ctx, J) => { const wx = lerp(J.elF.x, J.hF.x, .78), wy = lerp(J.elF.y, J.hF.y, .78); ctx.fillStyle = '#2A1B3D'; ctx.beginPath(); ctx.arc(wx, wy, 13 * p.s, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFE45C'; ctx.beginPath(); ctx.arc(wx, wy, 8 * p.s, 0, TAU); ctx.fill(); } });
  ctx.restore();
  // ON TIME stamp
  const k = H.pop(t, 48.55, .35);
  if (k > 0) { ctx.save(); ctx.translate(1420, 650); ctx.rotate(-.12); ctx.scale(k * (1 + .5 * (1 - Math.min(1, k))), k); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 0, 0, 300, '#22C28A', .35); ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = '#7CFFB2'; ctx.lineWidth = 12; rr(ctx, -250, -70, 500, 140, 30); ctx.stroke(); txt(ctx, 'ON TIME', 0, 6, 96, '#7CFFB2', { w: 900 }); ctx.restore(); }
}
// ---------- J: LAZY ----------
const YJ = 1000 - FOOT * 1.35;
const TJ = K([
  [49.73, { x: 960, y: YJ, s: 1.35, face: .15, sm: .7, br: .4, aF: .7, eF: .9, aB: -.7, eB: -.9, blush: .55, eh: 1 }],
  [50.3, { eh: 0, sm: .5 }],
  [50.62, { ly: -.9, ht: -.16, es: 1.25, sm: -.1, mo: .3, br: .9, aF: .4, aB: -.4 }],
  [50.89, { sq: .74, y: YJ + 40, bl: 1, mo: 0, sm: -.6, ht: 0, ly: 0, br: 0 }, 'in'],
  [51.05, { sq: 1.04, y: YJ, bl: 0, ba: .95, sm: -.55, es: 1 }, 'back'],
  [51.2, { sq: 1 }],
  [51.4, { ba: 0, sm: .8, br: .6, eh: 1, aF: 2.6, eF: .4 }, 'back'],
]);
let LAZYC = null;
function lazyCanvas() {
  if (LAZYC) return LAZYC; const c = H.canvas(720, 300), g = c.getContext('2d'); g.translate(360, 150);
  g.strokeStyle = '#FF2E4D'; g.lineWidth = 16; rr(g, -330, -120, 660, 240, 24); g.stroke(); txt(g, 'LAZY', 0, 10, 210, '#FF2E4D', { w: 900 });
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (let i = 0; i < 45; i++) { g.beginPath(); g.arc(-330 + H.hash(i) * 660, -120 + H.hash(i + 50) * 240, 1.2 + H.hash(i + 9) * 3, 0, TAU); g.fill(); }
  return (LAZYC = c);
}
function lazyStamp(ctx, t, x, y, a, broke) {
  const L = lazyCanvas();
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.1); ctx.globalAlpha = a;
  if (!broke) ctx.drawImage(L, -360, -150);
  else {
    const k = broke;
    for (let q = 0; q < 4; q++) { const sx = q % 2 ? 1 : -1, sy = q > 1 ? 1 : -1; ctx.save(); ctx.translate(sx * k * 500, sy * k * 300 + k * k * 400); ctx.rotate(sx * k * 1.2); ctx.globalAlpha = a * (1 - k); ctx.drawImage(L, sx > 0 ? 360 : 0, sy > 0 ? 150 : 0, 360, 150, sx > 0 ? 0 : -360, sy > 0 ? 0 : -150, 360, 150); ctx.restore(); }
  }
  ctx.restore();
}
function sceneJ(ctx, t) {
  LIGHT = { x: .2, y: -1 };
  softBG(ctx, '#2A1446', '#5A2A78', 960, 200, '#FF7FB0', .2);
  // spotlight
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,220,255,.07)'; ctx.beginPath(); ctx.moveTo(760, 0); ctx.lineTo(1160, 0); ctx.lineTo(1400, 1080); ctx.lineTo(520, 1080); ctx.fill(); ctx.restore();
  const sh = H.shake(t, 50.89, .4, 20); const c = { x: 960 + sh[0], y: 540 + sh[1], z: 1.03 + .04 * H.tw(t, 49.7, 51.5) };
  ctx.save(); cam(ctx, c);
  floorEllipse(ctx, 960, 1000, 420, 'rgba(255,200,255,.12)');
  const p = track(t, TJ);
  guy(ctx, p, t, { ground: 1000, seed: 13 });
  // giant stamp
  let sy;
  if (t < 50.89) sy = lerp(-400, 470, H.tw(t, 50.45, 50.89, 'in')); else if (t < 51.02) sy = 470; else sy = lerp(470, -500, H.tw(t, 51.02, 51.35, 'in'));
  if (sy > -380) {
    ctx.fillStyle = 'rgba(20,5,40,.3)'; rr(ctx, 680 + 24, sy - 60 + 30, 560, 90, 20); ctx.fill();
    ctx.fillStyle = '#B23A2E'; rr(ctx, 680, sy - 60, 560, 90, 20); ctx.fill();
    ctx.fillStyle = '#E0A060'; rr(ctx, 720, sy - 110, 480, 56, 16); ctx.fill();
    ctx.fillStyle = '#C8844A'; rr(ctx, 905, sy - 330, 110, 230, 40); ctx.fill(); ctx.beginPath(); ctx.arc(960, sy - 350, 90, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(930, sy - 380, 30, 0, TAU); ctx.fill();
  }
  ctx.restore();
  if (t >= 50.89) {
    const br = H.seg(t, 51.38, 51.6);
    const pk = H.pop(t, 50.89, .25);
    ctx.save(); ctx.translate(960, 640); ctx.scale(pk, pk); ctx.translate(-960, -640);
    lazyStamp(ctx, t, 960, 640, .95, br > 0 ? br : 0);
    ctx.restore();
    const sk = H.tw(t, 51.12, 51.26, 'out');
    if (sk > 0 && br < 1) { ctx.save(); ctx.globalAlpha = 1 - br; ctx.strokeStyle = '#FFE45C'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(600, 760); ctx.lineTo(lerp(600, 1330, sk), lerp(760, 500, sk)); ctx.stroke(); ctx.restore(); }
  }
  big(ctx, t, 'NOT', 960, 190, { t0: 49.97, t1: 50.75, size: 150, fill: '#FFFFFF', fill2: '#FFD0E8', sh: '#2A0A3A' });
}
// ---------- K: two forces ----------
function orb(ctx, t, x, y, r, kind, pulse, a = 1, mode = 0) {
  if (r <= 0) return;
  const warm = kind === 'S', c1 = warm ? '#FFE45C' : '#B9A8FF', c2 = warm ? '#FF6A2B' : '#5A3FD0', gc = warm ? '#FFB24A' : '#7A5CFF';
  ctx.save(); ctx.globalAlpha = a;
  if (mode !== 2) { ctx.globalCompositeOperation = 'lighter'; glow(ctx, x, y, r * (3.4 + pulse * 1.5), gc, .45 + .3 * pulse); ctx.globalCompositeOperation = 'source-over'; }
  if (mode === 1) { ctx.restore(); return; }
  ctx.translate(x, y);
  if (warm) { ctx.save(); ctx.rotate(t * .6); ctx.fillStyle = rgba('#FFE45C', .35 + .3 * pulse); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(r * .9, -r * .14); ctx.lineTo(r * (1.55 + .2 * Math.sin(t * 6 + i) + pulse * .3), 0); ctx.lineTo(r * .9, r * .14); ctx.fill(); } ctx.restore(); }
  else { ctx.save(); ctx.rotate(-t * 1.2); ctx.strokeStyle = rgba('#B9A8FF', .45 + .3 * pulse); ctx.lineWidth = r * .08; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 4); ctx.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20, rr2 = r * (1.6 - u * .6), aa = u * 2.2; j ? ctx.lineTo(Math.cos(aa) * rr2, Math.sin(aa) * rr2) : ctx.moveTo(Math.cos(aa) * rr2, Math.sin(aa) * rr2); } ctx.stroke(); } ctx.restore(); }
  const g = ctx.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.35, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * (1 + pulse * .08), 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-r * .35, -r * .4, r * .25, r * .14, -.6, 0, TAU); ctx.fill();
  // icon
  ctx.fillStyle = warm ? '#7A2A10' : '#2A1A6A'; ctx.globalAlpha = a * .8;
  if (warm) { ctx.beginPath(); ctx.moveTo(-r * .22, -r * .35); ctx.lineTo(r * .38, 0); ctx.lineTo(-r * .22, r * .35); ctx.fill(); }
  else { rr(ctx, -r * .3, -r * .3, r * .6, r * .6, r * .08); ctx.fill(); }
  ctx.restore();
}
function rope(ctx, ax, ay, bx, by, col, t, tight) {
  const mx = (ax + bx) / 2, my = (ay + by) / 2 + (1 - tight) * 80 + Math.sin(t * 7) * 6 * (1 - tight);
  ctx.save(); ctx.lineCap = 'round';
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .35); ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, bx, by); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = mix(col, '#ffffff', .4); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, bx, by); ctx.stroke();
  ctx.restore();
}
const YK = 1000 - FOOT * 1.25;
function kState(t) {
  // orb positions, sizes, pulses
  const out = H.tw(t, 53.95, 54.6, 'inOut');
  const pull = H.tw(t, 59.16, 59.95, 'inOut');
  const lift = H.tw(t, 62.5, 63.3, 'inOut');
  const S = { x: lerp(330, 660, pull), y: lerp(430, 360, pull), r: lerp(120, 95, pull) };
  const Q = { x: lerp(1590, 1260, pull), y: lerp(430, 360, pull), r: lerp(120, 95, pull) };
  S.x = lerp(S.x, 960, lift); S.y = lerp(S.y, 320, lift); S.r = lerp(S.r, 120, lift);
  Q.x = lerp(Q.x, 2300, H.tw(t, 62.4, 63.6, 'in')); Q.y = lerp(Q.y, 200, H.tw(t, 62.4, 63.6, 'in'));
  const pS = Math.exp(-Math.max(0, t - 55.18) * 3) * (t > 55.18 ? 1 : 0) + Math.exp(-Math.max(0, t - 63.32) * 2) * (t > 63.32 ? 1 : 0);
  const pQ = Math.exp(-Math.max(0, t - 56.97) * 3) * (t > 56.97 ? 1 : 0);
  return { S, Q, out, pull, lift, pS, pQ };
}
const TK = K([
  [51.5, { x: 960, y: YK, s: 1.25, face: .12, sm: .3, ly: -.3, ht: -.05 }],
  [52.4, { ly: -.7, lx: 0, es: 1.2, br: .8, sm: .1, mo: .2 }],
  [53.62, { es: 1.3, br: 1, mo: .35 }],
  [54.2, { ly: 0, es: 1.1, mo: 0, sm: 0, br: .4, ba: -.1 }],
  [55.0, { sm: .1 }],
  [55.3, { x: 890, lean: -.18, ly: -.1, lx: -.7, sm: .7, br: .5, ba: 0, eh: 0 }, 'back'],
  [56.8, { x: 905, lean: -.1 }],
  [57.15, { x: 1050, lean: .22, lx: .8, sm: -.5, ba: -.6, br: .2, sw: .8 }, 'back'],
  [57.9, { x: 1035, lean: .15 }],
  [58.6, { x: 960, lean: 0, lx: 0, ly: 0, y: YK + 14, lF: .4, kF: -.55, lB: -.4, kB: -.45, ba: .8, sm: .1, br: 0, sw: 0 }],
  [59.2, { y: YK + 18, lean: 0, ba: .9, mo: .2, sm: 0 }],
  [59.95, { y: YK, lF: .15, kF: -.1, lB: -.15, kB: -.1, ba: .3, mo: 0, sm: .8, br: .4, ly: -.3 }, 'back'],
  [60.85, { sm: 1, eh: 1, br: .6, ht: -.05 }],
  [61.6, { eh: 0, sm: .8 }],
  [62.6, { ly: -.8, ht: -.15, es: 1.15, sm: .9, mo: .25 }],
  [63.4, { eh: 1, mo: .35, sm: 1 }],
]);
function sceneK(ctx, t) {
  LIGHT = { x: -.3, y: -.95 };
  const st = kState(t);
  softBG(ctx, '#0D1638', '#24124F');
  const vis = clamp(st.out);
  // split lighting from orbs
  if (vis > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, st.S.x, st.S.y, 850, '#FF8A3D', .3 * vis); glow(ctx, st.Q.x, st.Q.y, 850, '#6A4BFF', .3 * vis * (1 - H.tw(t, 62.4, 63.4))); ctx.restore(); }
  // camera
  const p = track(t, TK);
  const J0 = joints(p);
  const zi = H.tw(t, 51.6, 52.7, 'inOut') * (1 - H.tw(t, 53.9, 54.5, 'inOut'));
  const zf = H.tw(t, 62.9, 64.9, 'inOut');
  const c = { x: lerp(lerp(960, J0.head.x, zi), st.S.x, zf), y: lerp(lerp(540, J0.head.y + 10, zi), st.S.y + 105, zf), z: lerp(lerp(1, 2.5, zi), 1.75, zf) };
  const shk = H.shake(t, 57.0, .35, 10); c.x += shk[0]; c.y += shk[1];
  layer(ctx, c, .3, () => { for (let i = 0; i < 40; i++) { ctx.fillStyle = rgba('#B9C4FF', .2 + .3 * Math.sin(t * 2 + i)); ctx.beginPath(); ctx.arc(H.hash(i) * 2400 - 240, H.hash(i + 30) * 900, 2 + H.hash(i + 3) * 2, 0, TAU); ctx.fill(); } });
  ctx.save(); cam(ctx, c);
  // floor
  const fg = ctx.createRadialGradient(960, 1000, 0, 960, 1000, 900); fg.addColorStop(0, 'rgba(140,120,255,.25)'); fg.addColorStop(1, 'rgba(140,120,255,0)'); ctx.fillStyle = fg; ctx.save(); ctx.translate(960, 1000); ctx.scale(1, .14); ctx.translate(-960, -1000); ctx.beginPath(); ctx.arc(960, 1000, 900, 0, TAU); ctx.fill(); ctx.restore();
  // arms to orbs
  const f = J0.f;
  let hS = null, hQ = null;
  if (vis > 0) {
    // back hand (left) reaches START, front hand (right) reaches QUIT
    const reachS = { x: st.S.x + 0 * st.S.r, y: st.S.y + st.S.r * .9 }, reachQ = { x: st.Q.x, y: st.Q.y + st.Q.r * .9 };
    const a = Object.assign({}, p);
    const Jt = joints(p);
    // before pull: hands stretch toward the orbs (clamped by reach), ropes connect
    const tgtS = st.pull < 1 ? { x: lerp(Jt.shB.x - 200, reachS.x, st.pull), y: lerp(Jt.shB.y + 20, reachS.y, st.pull) } : reachS;
    let tgtQ = st.pull < 1 ? { x: lerp(Jt.shF.x + 200, reachQ.x, st.pull), y: lerp(Jt.shF.y + 20, reachQ.y, st.pull) } : reachQ;
    if (st.lift > 0) { tgtQ = { x: lerp(tgtQ.x, st.S.x + 40, st.lift), y: lerp(tgtQ.y, st.S.y + st.S.r * .9, st.lift) }; }
    const tS = { x: lerp(tgtS.x, st.lift > 0 ? st.S.x - 40 : tgtS.x, st.lift), y: tgtS.y };
    ik(a, 'B', tS.x, tS.y, -1); ik(a, 'F', tgtQ.x, tgtQ.y, 1);
    const w = vis; for (const q of ['aF', 'eF', 'aB', 'eB']) p[q] = lerp(p[q], a[q], w);
  }
  // orbs fly out of head
  const bS = { x: J0.head.x - 22 * p.s, y: J0.head.y - 20 * p.s }, bQ = { x: J0.head.x + 22 * p.s, y: J0.head.y - 20 * p.s };
  const S = { x: lerp(bS.x, st.S.x, st.out), y: lerp(bS.y, st.S.y, st.out) - Math.sin(st.out * PI) * 120, r: lerp(10, st.S.r, st.out) };
  const Q = { x: lerp(bQ.x, st.Q.x, st.out), y: lerp(bQ.y, st.Q.y, st.out) - Math.sin(st.out * PI) * 120, r: lerp(10, st.Q.r, st.out) };
  const xr = H.tw(t, 52.1, 52.5) * (1 - H.tw(t, 54.0, 54.4));
  if (st.out > 0) { orb(ctx, t, Q.x, Q.y, Q.r, 'Q', st.pQ, 1 - .6 * H.tw(t, 62.4, 63.2), 1); orb(ctx, t, S.x, S.y, S.r, 'S', st.pS + .4 * st.lift, 1, 1); }
  guy(ctx, p, t, {
    ground: 1000, seed: 14,
    mid: (ctx, J) => {
      if (xr > 0) { // x-ray brain
        ctx.save(); ctx.beginPath(); ctx.arc(J.head.x, J.head.y, 64 * p.s, 0, TAU); ctx.clip();
        ctx.fillStyle = rgba('#1A1450', .88 * xr); ctx.fillRect(J.head.x - 100 * p.s, J.head.y - 100 * p.s, 200 * p.s, 200 * p.s);
        ctx.globalAlpha = xr; ctx.translate(J.head.x, J.head.y - 6 * p.s); ctx.scale(p.s * (1 + .06 * Math.max(0, Math.sin(H.seg(t, 53.62, 53.9) * PI))), p.s);
        ctx.fillStyle = '#FF8FB1'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 22, -4, 26, 34, sx * .2, 0, TAU); ctx.fill(); }
        ctx.strokeStyle = '#D9577F'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
        for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 10, -26); ctx.quadraticCurveTo(sx * 30, -18, sx * 22, -6); ctx.moveTo(sx * 36, 0); ctx.quadraticCurveTo(sx * 18, 6, sx * 26, 20); ctx.stroke(); }
        ctx.restore();
      }
    },
    top: (ctx, J) => { hS = J.hB; hQ = J.hF; }
  });
  // spots / orbs
  if (t > 52.4 && st.out <= 0) {
    const k1 = H.pop(t, 52.49, .35), k2 = H.pop(t, 52.73, .35), pul = 1 + .15 * Math.sin(t * 8);
    orb(ctx, t, bS.x, bS.y, 9 * k1 * pul, 'S', 0); orb(ctx, t, bQ.x, bQ.y, 9 * k2 * pul, 'Q', 0);
  }
  if (st.out > 0) {
    if (hS && st.out >= 1 && st.lift < .3) rope(ctx, hS.x, hS.y, S.x, S.y + S.r * .5, '#FFB24A', t, st.pull > .9 ? 1 : .2 + st.pS * .8);
    if (hQ && st.out >= 1 && st.lift < .5) rope(ctx, hQ.x, hQ.y, Q.x, Q.y + Q.r * .5, '#8A6BFF', t, st.pull > .9 ? 1 : .2 + st.pQ * .8);
    orb(ctx, t, Q.x, Q.y, Q.r, 'Q', st.pQ, 1 - .6 * H.tw(t, 62.4, 63.2), 2);
    orb(ctx, t, S.x, S.y, S.r, 'S', st.pS + .4 * st.lift, 1, 2);
  }
  ctx.restore();
  big(ctx, t, 'TWO FORCES', 960, 170, { t0: 52.73, t1: 53.9, size: 130, fill: '#FFFFFF', fill2: '#D8D0FF', sh: '#0D0830' });
  big(ctx, t, 'START', 330, 700, { t0: 55.18, t1: 57.84, size: 120, fill: '#FFE45C', fill2: '#FF8A3D', sh: '#4A1A08' });
  big(ctx, t, 'QUIT', 1590, 700, { t0: 56.97, t1: 57.84, size: 120, fill: '#D0C4FF', fill2: '#7A5CFF', sh: '#120A40' });
  big(ctx, t, 'USE BOTH', 960, 160, { t0: 59.92, t1: 62.2, size: 140, fill: '#FFFFFF', fill2: '#FFE7A8', sh: '#0D0830' });
  // final push
  if (t > 63.0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 960, 300, 900, '#FFB24A', .16 * H.tw(t, 63.0, 64.6)); ctx.restore(); }
  big(ctx, t, 'START', 960, 1010, { t0: 63.32, size: 170, fill: '#FFFFFF', fill2: '#FFE45C', sh: '#7A2A08', shN: 14, stag: .05 });
}

// ---------- thumbnail ----------
window.thumbDraw = function (ctx, H) {
  const t = 1.3;
  LIGHT = { x: -.6, y: -.8 };
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0E0A3A'); g.addColorStop(1, '#3A1480'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 1350, 700, 900, '#FF2E4D', .4); glow(ctx, 300, 300, 800, '#FF8A3D', .25); ctx.restore();
  // graph plateau + cliff
  const ex = 1230, ey = 560;
  const path = new Path2D(); path.moveTo(-40, ey + 30); for (let x = -40; x <= ex; x += 20) path.lineTo(x, ey + 22 * Math.sin(x / 70) * (x < ex - 60 ? 1 : 0) - (x / ex) * 10); path.lineTo(ex + 10, ey); path.lineTo(ex + 40, 1120);
  const area = new Path2D(path); area.lineTo(-40, 1120); area.closePath();
  const ag = ctx.createLinearGradient(0, ey, 0, 1080); ag.addColorStop(0, rgba('#FF6A2B', .7)); ag.addColorStop(1, rgba('#FF6A2B', .1)); ctx.fillStyle = ag; ctx.fill(area);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(255,106,43,.4)'; ctx.lineWidth = 50; ctx.stroke(path); ctx.strokeStyle = '#FFB070'; ctx.lineWidth = 18; ctx.stroke(path);
  // character hanging off the cliff edge
  const s = 1.75;
  const p = Object.assign({}, DEF, { x: ex + 150, y: ey + 395, s, face: -.25, lean: -.12, ht: .08, es: 1.55, br: 1.3, ba: -.9, sm: -.7, mo: .95, mw: 1.15, sw: 1, lx: -.2, ly: -.1, lF: .5, kF: -.9, lB: -.5, kB: -.3, blush: .2 });
  ik(p, 'F', ex + 18, ey + 2, -1);
  const Jp = joints(p); p.aB = -2.5; p.eB = -.6;
  guy(ctx, p, t, { seed: 0 });
  // grip hand on top
  ctx.fillStyle = CHAR.skin; ctx.beginPath(); ctx.arc(ex + 18, ey + 2, 16 * s, 0, TAU); ctx.fill();
  // motion lines near flailing arm
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  const hb = joints(p).hB; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(hb.x, hb.y, 50 + i * 26, -2.4, -1.6); ctx.stroke(); }
  // text
  big(ctx, 9, "QUITTER'S", 640, 250, { size: 230, fill: '#FFFFFF', fill2: '#FFE45C', sh: '#2A0640', shN: 16, nopop: true });
  big(ctx, 9, 'DAY', 640, 470, { size: 230, fill: '#FF5A6E', fill2: '#FF2E4D', sh: '#2A0640', shN: 16, nopop: true });
  // calendar chip
  ctx.save(); ctx.translate(1660, 180); ctx.rotate(.12); ctx.fillStyle = '#fff'; rr(ctx, -120, -110, 240, 230, 26); ctx.fill(); ctx.fillStyle = '#F23B5C'; rr(ctx, -120, -110, 240, 70, [26, 26, 0, 0]); ctx.fill(); txt(ctx, 'JAN', 0, -74, 54, '#fff', { w: 900 }); txt(ctx, '?', 0, 40, 130, '#1E1A5A', { w: 900 }); ctx.restore();
};
