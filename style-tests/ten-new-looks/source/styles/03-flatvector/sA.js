// ===== Scene A: midnight rooftop (lines 0-3) and Scene B: bedroom 2:00 (line 4) =====
const NIGHT = { skyT: '#060826', skyM: '#16206A', skyL: '#45308F', hz: '#FF5FA0' };
const FWC = ['#FFD24A', '#FF5AA8', '#5AE0FF', '#B57BFF', '#FF8A3D', '#7CFFB2'];
// fireworks: [t_burst, x, y, colIdx, R, n]
const FW_A = [[-0.3, 700, 260, 0, 230, 34], [0.35, 1500, 200, 2, 200, 30], [1.0, 380, 330, 1, 180, 28], [1.75, 1180, 150, 0, 280, 40], [2.4, 1680, 330, 3, 190, 28],
[3.1, 520, 180, 4, 220, 32], [3.62, 1350, 250, 2, 210, 30], [4.2, 900, 120, 5, 200, 30], [4.76, 1180, 210, 1, 330, 46], [4.82, 520, 260, 0, 280, 40], [4.9, 1720, 200, 2, 260, 36],
[5.3, 2100, 220, 3, 240, 32], [6.1, 2500, 180, 0, 220, 32], [6.9, 3100, 240, 2, 230, 32], [7.6, 2750, 140, 1, 200, 30], [8.3, 3300, 200, 5, 220, 30], [9.0, 2600, 250, 4, 210, 30]];
function fireworks(ctx, t, list) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let q = 0; q < list.length; q++) {
    const [t0, x, y, ci, R, n] = list[q], col = FWC[ci], dt = t - t0;
    if (dt < -.75 || dt > 2.3) continue;
    if (dt < 0) {
      const k = H.ease.out(1 + dt / .75), ry = lerp(1150, y, k), rx = x + Math.sin(q) * 40 * (1 - k);
      const g = ctx.createLinearGradient(rx, ry, rx, ry + 140); g.addColorStop(0, rgba(col, .9)); g.addColorStop(1, rgba(col, 0));
      ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - Math.sin(q) * 10, ry + 140); ctx.stroke();
      glow(ctx, rx, ry, 30, '#ffffff', .7); continue;
    }
    const fl = Math.exp(-dt * 5); glow(ctx, x, y, R * 1.9, col, .45 * fl); glow(ctx, x, y, R * .5, '#ffffff', .6 * fl);
    const fade = clamp(1 - dt / 2.1), ex = 1 - Math.exp(-dt * 3.4), ex0 = 1 - Math.exp(-Math.max(0, dt - .14) * 3.4);
    ctx.strokeStyle = rgba(col, .95 * fade); ctx.lineWidth = 7.5 * (0.6 + .4 * fade);
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU + q * 1.7, sp = .72 + .28 * H.hash(i * 3.1 + q), gy = 70 * dt * dt;
      const px = x + Math.cos(a) * R * sp * ex, py = y + Math.sin(a) * R * sp * ex + gy;
      const qx = x + Math.cos(a) * R * sp * ex0, qy = y + Math.sin(a) * R * sp * ex0 + 70 * Math.max(0, dt - .14) ** 2;
      ctx.moveTo(qx, qy); ctx.lineTo(px, py);
    }
    ctx.stroke();
    if (dt > .2) { // twinkle heads
      ctx.fillStyle = rgba('#ffffff', .8 * fade);
      for (let i = 0; i < n; i += 2) { if (Math.sin(t * 40 + i * 7) < .2) continue; const a = i / n * TAU + q * 1.7, sp = .72 + .28 * H.hash(i * 3.1 + q); ctx.beginPath(); ctx.arc(x + Math.cos(a) * R * sp * ex, y + Math.sin(a) * R * sp * ex + 70 * dt * dt, 3.2, 0, TAU); ctx.fill(); }
    }
  }
  ctx.restore();
}
// city layers precomputed
const CITY = (() => {
  const L = []; const r = H.rng(77);
  for (let li = 0; li < 3; li++) {
    const b = []; let x = -1400;
    while (x < 5200) { const w = 90 + r() * 170, h = [130, 230, 360][li] + r() * [140, 220, 260][li]; b.push({ x, w, h, ant: r() < .25, win: Array.from({ length: 30 }, () => r()) , top: r()}); x += w + (li === 0 ? 8 : 24) + r() * 40; }
    L.push(b);
  }
  const stars = Array.from({ length: 170 }, () => [r() * 2400 - 240, r() * 700, .6 + r() * 2.2, r() * 10]);
  return { L, stars };
})();
function cityLayer(ctx, li, base, col, winCol, t) {
  for (const b of CITY.L[li]) {
    const top = base - b.h;
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(b.x, top, b.w, b.h + 400, [li === 2 ? 10 : 6, li === 2 ? 10 : 6, 0, 0]); ctx.fill();
    if (b.top > .6) { ctx.beginPath(); ctx.moveTo(b.x + b.w * .2, top); ctx.lineTo(b.x + b.w * .5, top - 40); ctx.lineTo(b.x + b.w * .8, top); ctx.fill(); }
    if (b.ant) { ctx.fillRect(b.x + b.w * .5 - 3, top - 70, 6, 70); ctx.fillStyle = rgba('#FF4D6D', .6 + .4 * Math.sin(t * 4 + b.x)); ctx.beginPath(); ctx.arc(b.x + b.w * .5, top - 72, 6, 0, TAU); ctx.fill(); }
    // windows
    const cols = Math.floor(b.w / 34), rows = Math.min(8, Math.floor(b.h / 46));
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const v = b.win[(i * 7 + j * 3) % 30]; if (v < .55) continue;
      ctx.fillStyle = rgba(winCol, .25 + .5 * (v - .55)); ctx.fillRect(b.x + 12 + i * 34, top + 22 + j * 46, 14, 20);
    }
  }
}
const CITYC = [];
window.prepCity = function () {
  const specs = [[0, 930, '#2C2A80', '#FFD36B'], [1, 960, '#1D1B5E', '#FFC85A']];
  for (const [li, base, col, wc] of specs) { const c = H.canvas(6600, 1400), g = c.getContext('2d'); g.translate(1400, 1400 - (base + 300) + 0); g.translate(0, 0); cityLayer(g, li, base, col, wc, 0); CITYC[li] = { c, ox: -1400, oy: base + 300 - 1400 }; }
};
function cityImg(ctx, li) { const o = CITYC[li]; if (o) ctx.drawImage(o.c, o.ox, o.oy); }
function nightSky(ctx, t, c) {
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, NIGHT.skyT); g.addColorStop(.55, NIGHT.skyM); g.addColorStop(1, NIGHT.skyL);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  glow(ctx, 960, 1080, 1100, NIGHT.hz, .35);
  layer(ctx, c, .04, () => {
    for (const [x, y, r, ph] of CITY.stars) { ctx.fillStyle = rgba('#ffffff', .35 + .45 * (.5 + .5 * Math.sin(t * 2.2 + ph))); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
    // moon
    glow(ctx, 260, 170, 240, '#BFA8FF', .35); ctx.fillStyle = '#FFF4D6'; ctx.beginPath(); ctx.arc(260, 170, 62, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(200,180,230,.45)'; for (const [cx, cy, cr] of [[240, 150, 14], [280, 190, 10], [250, 200, 7], [285, 150, 6]]) { ctx.beginPath(); ctx.arc(cx, cy, cr, 0, TAU); ctx.fill(); }
  });
}

// ---- props ----
function calendarJan1(ctx, x, y, sc, rot, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  glow(ctx, 0, 0, 520, '#FFD24A', .28);
  // long shadow
  ctx.fillStyle = 'rgba(10,6,40,.35)'; rr(ctx, -170 + 26, -200 + 34, 340, 400, 34); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; rr(ctx, -170, -200, 340, 400, 34); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-170, -200, 340, 400, 34); ctx.clip();
  const g = ctx.createLinearGradient(0, -200, 0, -80); g.addColorStop(0, '#FF6B5E'); g.addColorStop(1, '#F23B5C'); ctx.fillStyle = g; ctx.fillRect(-170, -200, 340, 120);
  ctx.fillStyle = 'rgba(40,20,90,.08)'; ctx.fillRect(-170, 140, 340, 60);
  ctx.restore();
  txt(ctx, 'JAN', 0, -138, 84, '#fff', { w: 900 });
  txt(ctx, '1', 0, 62, 250, '#1E1A5A', { w: 900 });
  for (const sx of [-90, 90]) { ctx.fillStyle = '#C9C6E8'; rr(ctx, sx - 11, -236, 22, 64, 11); ctx.fill(); }
  ctx.restore();
}
function dumbbell(ctx, hx, hy, fa, s) {
  const bx = -fa.y, by = fa.x; // perpendicular to forearm
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(by, bx)); ctx.scale(s, s);
  ctx.fillStyle = '#C9CBE8'; rr(ctx, -62, -7, 124, 14, 7); ctx.fill();
  for (const sx of [-1, 1]) {
    ctx.fillStyle = '#353A8C'; rr(ctx, sx * 44 - 14, -40, 28, 80, 10); ctx.fill();
    ctx.fillStyle = '#4A51B8'; rr(ctx, sx * 64 - 9, -30, 18, 60, 8); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, sx * 44 - 10, -36, 7, 60, 4); ctx.fill();
  }
  ctx.restore();
}
function burger(ctx, x, y, sc, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.fillStyle = 'rgba(20,10,50,.25)'; ctx.beginPath(); ctx.ellipse(10, 92, 90, 16, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E0862F'; rr(ctx, -84, 40, 168, 40, 20); ctx.fill();
  ctx.fillStyle = '#5A2E22'; rr(ctx, -92, 8, 184, 38, 19); ctx.fill();
  ctx.fillStyle = '#FFC93A'; ctx.beginPath(); ctx.moveTo(-90, 6); ctx.lineTo(90, 6); ctx.lineTo(50, 34); ctx.lineTo(20, 10); ctx.lineTo(-30, 36); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5BD15A'; ctx.beginPath(); ctx.moveTo(-96, 0); for (let i = 0; i <= 8; i++) ctx.quadraticCurveTo(-96 + i * 24 - 12, 18, -96 + i * 24, 0); ctx.lineTo(96, -8); ctx.lineTo(-96, -8); ctx.fill();
  const g = ctx.createLinearGradient(0, -90, 0, 0); g.addColorStop(0, '#FFB24A'); g.addColorStop(1, '#E0862F');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-92, -4); ctx.bezierCurveTo(-92, -96, 92, -96, 92, -4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFF1C9'; for (const [sx, sy] of [[-40, -46], [-6, -62], [30, -44], [52, -26], [-60, -22]]) { ctx.beginPath(); ctx.ellipse(sx, sy, 7, 4, .4, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function starBurst(ctx, x, y, r, k, col) {
  if (k <= 0 || k >= 1) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = 1 - k; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 12 * (1 - k);
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * (.3 + k * .7), Math.sin(a) * r * (.3 + k * .7)); ctx.lineTo(Math.cos(a) * r * (.6 + k), Math.sin(a) * r * (.6 + k)); ctx.stroke(); }
  ctx.restore();
}
function noSign(ctx, x, y, r, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = '#FF2E4D'; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * .7, -r * .7); ctx.lineTo(r * .7, r * .7); ctx.stroke(); ctx.restore();
}

// ---- character tracks for A ----
const GA = 900, SA = 1.3, YA = GA - FOOT * SA;
const TA = K([
  [0, { x: 660, y: YA, s: SA, face: .7, aF: 2.72, eF: .38, ht: -.1, ly: -.55, lx: .35, ba: .3, sm: .15, lean: -.04, br: .2 }],
  [.9, { bl: .95, ht: -.16, br: 0 }], [1.62, { bl: .95 }],
  [1.85, { bl: 0, ba: .65, sm: .3, es: 1.12, ht: -.07, aF: 2.85 }, 'back'],
  [2.6, { aF: 2.8 }],
  [3.05, { aF: .3, eF: .5, face: .4, lx: 0, ly: 0, ht: 0, lean: 0, es: 1, br: .3 }],
  [3.22, { aF: -.25, eF: 2.3, sq: .95, y: YA + 8, ba: .55, sm: .4 }],
  [3.48, { aF: 2.6, eF: .9, sq: 1.04, y: YA - 6, sm: .9, mo: .35, es: 1.15, ba: .2, br: .6 }, 'back'],
  [4.1, { aF: 2.4, eF: 1.1, sm: .7, mo: .15, sq: 1 }],
  [4.48, { y: YA + 29, sq: .88, lF: .55, kF: -1.1, lB: .35, kB: -.9, aF: -.45, eF: 1.8, aB: .45, eB: 1.8, lean: .14, mo: 0, sm: .5, ba: .6, br: 0 }],
  [4.74, { y: YA - 160, sq: 1.1, lF: .25, kF: -.5, lB: -.35, kB: -.7, aF: 2.85, eF: .25, aB: -2.85, eB: -.25, lean: -.04, mo: .65, sm: 1, eh: 1, br: .8 }, 'out'],
  [5.0, { y: YA - 185, sq: 1.0 }, 'out'],
  [5.28, { y: YA + 18, sq: .88, lF: .35, kF: -.7, lB: -.2, kB: -.6 }, 'in'],
  [5.55, { y: YA, sq: 1, lF: .05, kF: 0, lB: -.05, kB: 0, aF: .35, eF: .4, aB: -.2, eB: .2, eh: 0, mo: 0, sm: .6, br: .2 }],
]);
const TA2 = K([
  [6.0, { x: 2480, y: YA, s: SA, face: .75, aF: .2, eF: .3, aB: -.2, eB: .3, ba: .55, sm: .15, lx: .2, lean: .02 }],
  [8.4, { lx: .2 }],
  [8.52, { lx: 1, es: 1.3, br: .9, sm: -.1, mo: .3, ba: 0 }, 'out'],
  [8.72, { aF: -1.35, eF: .25, lean: -.14, ba: .85, br: 0, mo: 0, sm: .1, es: 1, aB: .5, eB: .6 }],
  [8.86, { aF: 2.15, eF: .12, lean: .2, aB: -.6, eB: .4 }, 'out'],
  [9.3, { aF: 1.75, eF: .35, lean: .06, sm: .85, eh: 1, ba: .2, br: .4, lx: .3 }],
  [9.8, { aF: 1.6, eF: .4 }],
]);
const REPS = [6.62, 7.19, 7.75];
function repAmt(t) { let v = 0; for (const c of REPS) { const k = H.seg(t, c - .22, c + .28); if (k > 0 && k < 1) v = Math.max(v, Math.sin(k * PI)); } return v; }
function poseA(t) {
  if (t < 5.6) return track(t, TA);
  if (t < 6.0) { // whip dash
    const k = H.tw(t, 5.6, 6.0, 'inOut'), p = track(5.55, TA);
    set(p, { x: lerp(660, 2480, k), face: .9, eh: 0, sm: .7, ba: .5 });
    const c = cyc((t - 5.6) * TAU * 3, 1.2 * Math.sin(k * PI) + .01, 1); add(p, c); return p;
  }
  const p = track(t, TA2);
  if (t < 8.3) { const r = repAmt(t); p.eF += 2.25 * r; p.aF += .15 * r; p.sq -= .03 * r; p.ba += .2 * r; p.sw = clamp((t - 7.3) * 2) * .8; p.sm -= .2 * r; }
  return p;
}
function camA(t) {
  let x, y, z;
  if (t < 3) { const k = H.tw(t, -0.5, 3, 'out'); x = lerp(980, 925, k); y = lerp(560, 520, k); z = lerp(1.0, 1.12, k); }
  else if (t < 5.6) { const k = H.tw(t, 3, 5.4); x = 925; y = lerp(520, 470, k); z = lerp(1.12, 1.03, k); }
  else if (t < 6.05) { const k = H.tw(t, 5.6, 6.05, 'inOut'); x = lerp(925, 2700, k); y = lerp(470, 540, k); z = lerp(1.03, 1, k); }
  else { const k = H.tw(t, 6.05, 9.9, 'lin'); x = lerp(2700, 2770, k); y = 540; z = lerp(1, 1.07, k); }
  const s1 = H.shake(t, 4.76, .45, 14), s2 = H.shake(t, 8.84, .35, 16);
  return { x: x + s1[0] + s2[0], y: y + s1[1] + s2[1], z };
}
function stringLights(ctx, x0, x1, y0, sag, t, seed) {
  ctx.strokeStyle = 'rgba(10,8,40,.9)'; ctx.lineWidth = 3; ctx.beginPath();
  const n = 14; const pt = i => { const u = i / n; return [lerp(x0, x1, u), y0 + Math.sin(u * PI) * sag]; };
  for (let i = 0; i <= 40; i++) { const u = i / 40; const x = lerp(x0, x1, u), y = y0 + Math.sin(u * PI) * sag; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 1; i < n; i++) { const [x, y] = pt(i); const c = FWC[(i + seed) % 4]; const a = .7 + .3 * Math.sin(t * 3 + i * 1.7 + seed); glow(ctx, x, y + 10, 40, c, .55 * a); ctx.fillStyle = mix(c, '#ffffff', .5); ctx.beginPath(); ctx.arc(x, y + 10, 7, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function sceneA(ctx, t) {
  LIGHT = { x: .45, y: -.9 };
  const c = camA(t);
  nightSky(ctx, t, c);
  layer(ctx, c, .18, () => fireworks(ctx, t, FW_A));
  layer(ctx, c, .3, () => cityImg(ctx, 0));
  layer(ctx, c, .55, () => cityImg(ctx, 1));
  // JAN 1 monument (depth .8)
  layer(ctx, c, .8, () => { const fl = Math.sin(t * 1.6) * 10; calendarJan1(ctx, 1270, 380 + fl, 1.0 + .03 * Math.sin(t * 1.3), .06 + Math.sin(t * 1.1) * .02, t); });
  layer(ctx, c, 1, () => {
    // roof
    const g = ctx.createLinearGradient(0, GA, 0, 1300); g.addColorStop(0, '#2A2470'); g.addColorStop(.06, '#16124A'); g.addColorStop(1, '#0C0A30');
    ctx.fillStyle = g; ctx.fillRect(-1500, GA, 7000, 700);
    ctx.fillStyle = '#5B4FD0'; ctx.fillRect(-1500, GA - 3, 7000, 6);
    // roof props: water tower + vents
    ctx.fillStyle = '#100D3A';
    for (const vx of [140, 1740, 2050, 3420]) { rr(ctx, vx, GA - 90, 120, 90, [14, 14, 0, 0]); ctx.fill(); }
    ctx.fillStyle = '#4C40B8'; for (const vx of [140, 1740, 2050, 3420]) ctx.fillRect(vx + 8, GA - 90, 104, 5);
    // poles + lights
    ctx.fillStyle = '#0E0B36'; for (const px of [-60, 1650, 3300]) ctx.fillRect(px - 6, GA - 430, 12, 430);
    stringLights(ctx, -60, 1650, GA - 420, 120, t, 0); stringLights(ctx, 1650, 3300, GA - 420, 110, t, 2);
    // character
    const p = poseA(t);
    const hold = t > 5.9;
    // burger
    const hitT = 8.84; let bp = null;
    if (t > 8.3 && t < 9.9) {
      const Jh = joints(poseA(hitT)); const tgt = { x: Jh.hF.x + Jh.f * 70, y: Jh.hF.y - 30 };
      if (t < hitT) { const k = H.tw(t, 8.35, hitT, 'out'); bp = { x: lerp(3700, tgt.x, k), y: lerp(120, tgt.y, k) - Math.sin(k * PI) * 120, r: -k * 4, s: .9 }; }
      else { const k = H.seg(t, hitT, 9.6); bp = { x: tgt.x + k * 1500, y: tgt.y - k * 900 + 300 * k * k, r: k * 14, s: .9 - k * .3 }; }
    }
    if (bp) burger(ctx, bp.x, bp.y, bp.s, bp.r);
    guy(ctx, p, t, {
      ground: GA, seed: 1, top: hold ? (ctx, J) => dumbbell(ctx, J.hF.x, J.hF.y, J.faF, SA) : null,
      backHand: null,
      mid: null
    });
    if (t < 2.7) { // hand-on-heart is IK, drawn inside pose via track below
    }
    if (bp && t >= hitT) { starBurst(ctx, bp.x - (t - hitT) * 400, bp.y, 120, H.seg(t, hitT, hitT + .35), '#FFE14A'); noSign(ctx, bp.x, bp.y - 20, 120, H.pop(t, 8.9, .3) * bp.s / .9); }
  });
  // foreground railing (depth 1.35)
  layer(ctx, c, 1.35, () => {
    ctx.fillStyle = '#05041E';
    ctx.fillRect(-2000, GA + 150, 8000, 30);
    for (let x = -2000; x < 6000; x += 210) { rr(ctx, x, GA + 60, 26, 400, 8); ctx.fill(); }
  });
  // captions
  big(ctx, t, 'THIS YEAR', 1340, 690, { t0: 3.36, t1: 4.55, size: 96, fill: '#FFFFFF', fill2: '#BFD4FF', sh: '#0B0A40' });
  big(ctx, t, 'DIFFERENT.', 1290, 700, { t0: 4.76, t1: 5.65, size: 150, fill: '#FFE45C', fill2: '#FF9A3D', sh: '#4A0F4F', stag: .03 });
  // plan items (screen space)
  if (t > 6.4 && t < 8.6) {
    big(ctx, t, '5 DAYS', 1330, 330, { t0: 7.19, t1: 8.3, size: 150, fill: '#FFFFFF', fill2: '#9FE7FF', sh: '#0B0A40' });
    big(ctx, t, 'A WEEK', 1330, 480, { t0: 7.42, t1: 8.3, size: 150, fill: '#FFE45C', fill2: '#FF9A3D', sh: '#0B0A40' });
    const days = 'MTWTF';
    for (let i = 0; i < 5; i++) {
      const k = H.pop(t, 7.3 + i * .1, .35) * (1 - H.tw(t, 8.3, 8.5, 'in')); if (k <= 0) continue;
      const x = 1090 + i * 120, y = 620;
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(8,6,40,.5)'; ctx.beginPath(); ctx.arc(8, 10, 46, 0, TAU); ctx.fill();
      const g = ctx.createLinearGradient(0, -46, 0, 46); g.addColorStop(0, '#7CFFB2'); g.addColorStop(1, '#22C28A'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 46, 0, TAU); ctx.fill();
      txt(ctx, days[i], 0, 3, 48, '#0B2A3A', { w: 900 }); ctx.restore();
    }
  }
  big(ctx, t, 'NO JUNK FOOD', 1160, 300, { t0: 8.86, t1: 9.5, size: 130, fill: '#FFFFFF', fill2: '#FFC2C8', sh: '#5A0A2A', stag: .02 });
  // whip streaks
  const wk = H.seg(t, 5.62, 6.05);
  if (wk > 0 && wk < 1) { const a = Math.sin(wk * PI); ctx.save(); ctx.globalAlpha = a * .7; ctx.fillStyle = '#C9D8FF'; for (let i = 0; i < 26; i++) { const y = H.hash(i) * 1080, w = 300 + H.hash(i + 9) * 900; ctx.fillRect(((H.hash(i + 3) * 2400 - wk * 3000) % 2400 + 2400) % 2400 - 300, y, w, 3 + H.hash(i + 5) * 6); } ctx.restore(); }
}
// hand-on-heart IK applied inside track wrapper
const _poseA = poseA;
poseA = function (t) { const p = _poseA(t); if (t < 3.05) { const J = joints(p); const k = 1 - H.tw(t, 2.6, 3.05); const tx = J.Tt(J.f * 4, -96), base = joints(Object.assign({}, p)); ik(p, 'B', lerp(J.hB.x, tx.x, k), lerp(J.hB.y, tx.y, k), -1); } return p; };

// ===== Scene B: bedroom at night =====
const GB = 700;
const TB = K([
  [9.5, { x: 800, y: GB - 10, face: .85, rot: 0, lean: -.2, lF: 1.5, kF: -.05, lB: 1.42, kB: 0, ht: .3, ly: .6, lx: .4, sm: 0, ba: -.15, bag: .9, blush: .05, es: 1.05 }],
  [11.55, { ht: .34, ly: .7 }],
  [11.75, { ht: -.02, lx: 1, ly: -.1, es: 1.45, br: 1, sm: -.3, mo: .35, ba: -.2 }, 'back'],
  [12.0, { aF: 3.0, eF: 1.1, lean: -.32, mo: 0, ba: .8, br: 0, es: 1.05, sm: -.2 }],
  [12.2, { aF: 1.65, eF: .05, lean: .02, ht: -.12, ly: -.6 }, 'out'],
  [12.6, { aF: 1.1, eF: .3, lean: -.18, sm: .5, ba: .3, eh: 1, bag: .4 }],
  [13.2, { aF: .5, eF: .5 }],
]);
const PHONE_REL = 12.2;
function poseB(t) {
  const p = track(t, TB); const J = joints(p);
  const ph = { x: J.head.x + J.f * 118 * p.s, y: J.head.y + 70 * p.s };
  const q = Object.assign({}, p); ik(q, 'F', ph.x + J.f * 6, ph.y + 6, 1);
  const kh = 1 - H.tw(t, 11.8, 12.0); p.aF = lerp(p.aF, q.aF, kh); p.eF = lerp(p.eF, q.eF, kh);
  const r = Object.assign({}, p); ik(r, 'B', ph.x - J.f * 18, ph.y + 16, 1);
  const kb = 1 - H.tw(t, 11.75, 12.0); p.aB = lerp(p.aB, r.aB, kb); p.eB = lerp(p.eB, r.eB, kb);
  return p;
}
function phoneAt(t) {
  if (t < PHONE_REL) { const p = poseB(t), J = joints(p); return { x: J.hF.x, y: J.hF.y - 10, r: -.25 + (t > 11.9 ? (t - 11.9) * -3 : 0), s: 1, lit: 1 }; }
  const J = joints(poseB(PHONE_REL)); const k = H.seg(t, PHONE_REL, 12.95);
  const x = lerp(J.hF.x, 1500, H.ease.out(k)), y = lerp(J.hF.y, 250, H.ease.out(k)) - Math.sin(k * PI) * 160;
  return { x, y, r: -.25 - k * TAU * 2.2, s: 1 + k * 1.6, lit: 1 };
}
function phone(ctx, x, y, r, s, lit, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  ctx.fillStyle = '#14122E'; rr(ctx, -30, -52, 60, 104, 12); ctx.fill();
  const g = ctx.createLinearGradient(0, -46, 0, 46); g.addColorStop(0, '#9FF3FF'); g.addColorStop(1, '#4FA8FF'); ctx.fillStyle = g; rr(ctx, -25, -45, 50, 90, 8); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 4; i++) { const yy = -36 + ((i * 22 + t * 60) % 88); rr(ctx, -18, yy, 36, 14, 4); ctx.fill(); }
  ctx.restore();
}
function sceneB(ctx, t) {
  LIGHT = { x: .8, y: -.4 };
  const pz = H.tw(t, 9.6, 11.55, 'inOut');
  let z = lerp(1.12, 1.32, pz) + (t > 11.6 ? .06 * H.tw(t, 11.6, 11.75, 'back') : 0), cx = lerp(1010, 1080, pz), cy = lerp(560, 520, pz);
  if (t > 12.1) { const k = H.tw(t, 12.1, 13.0, 'inOut'); cx = lerp(cx, 1350, k); cy = lerp(cy, 330, k); z = lerp(z, 1.25, k); }
  const sh = H.shake(t, 11.6, .25, 8); const c = { x: cx + sh[0], y: cy + sh[1], z };
  // wall
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#120F3E'); g.addColorStop(1, '#231C5E'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  layer(ctx, c, 1, () => {
    // window
    ctx.save(); rr(ctx, 160, 140, 420, 360, 24); ctx.clip();
    const gw = ctx.createLinearGradient(0, 140, 0, 500); gw.addColorStop(0, '#0A0B34'); gw.addColorStop(1, '#3A2C8A'); ctx.fillStyle = gw; ctx.fillRect(160, 140, 420, 360);
    for (let i = 0; i < 30; i++) { ctx.fillStyle = rgba('#fff', .3 + .4 * Math.sin(t * 2 + i)); ctx.beginPath(); ctx.arc(170 + H.hash(i) * 400, 150 + H.hash(i + 40) * 200, 1.5 + H.hash(i + 7) * 1.5, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#FFF4D6'; glow(ctx, 470, 230, 140, '#BFA8FF', .4); ctx.beginPath(); ctx.arc(470, 230, 40, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1C1A5A'; for (let i = 0; i < 8; i++) { const bx = 160 + i * 56, bh = 60 + H.hash(i + 2) * 110; ctx.fillRect(bx, 500 - bh, 50, bh); }
    ctx.restore();
    ctx.strokeStyle = '#3A3392'; ctx.lineWidth = 18; rr(ctx, 160, 140, 420, 360, 24); ctx.stroke(); ctx.beginPath(); ctx.moveTo(370, 140); ctx.lineTo(370, 500); ctx.stroke();
    // moonlight beam
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(140,130,255,.06)'; ctx.beginPath(); ctx.moveTo(160, 140); ctx.lineTo(580, 140); ctx.lineTo(1100, 1080); ctx.lineTo(300, 1080); ctx.fill(); ctx.restore();
    // floor
    ctx.fillStyle = '#17124A'; ctx.fillRect(-400, 880, 2800, 400);
    // headboard
    const hg = ctx.createLinearGradient(0, 400, 0, 760); hg.addColorStop(0, '#5A4FD0'); hg.addColorStop(1, '#3A32A0');
    ctx.fillStyle = 'rgba(8,4,30,.4)'; rr(ctx, 560 + 24, 420 + 24, 70, 480, 30); ctx.fill();
    ctx.fillStyle = hg; rr(ctx, 560, 420, 70, 480, 30); ctx.fill();
    // nightstand + clock
    ctx.fillStyle = 'rgba(8,4,30,.45)'; rr(ctx, 1330 + 26, 640 + 26, 320, 260, 20); ctx.fill();
    ctx.fillStyle = '#3B2F8C'; rr(ctx, 1330, 640, 320, 260, 20); ctx.fill(); ctx.fillStyle = '#4C40B0'; rr(ctx, 1330, 640, 320, 26, [20, 20, 0, 0]); ctx.fill();
    ctx.fillStyle = '#2C2370'; rr(ctx, 1360, 720, 260, 70, 12); ctx.fill(); ctx.fillStyle = '#FFC85A'; rr(ctx, 1470, 748, 40, 12, 6); ctx.fill();
    const cp = H.pop(t, 11.6, .3), csc = t < 11.6 ? 1 : .85 + .15 * cp;
    ctx.save(); ctx.translate(1490, 560); ctx.scale(csc, csc);
    ctx.fillStyle = '#0A0820'; rr(ctx, -170, -80, 340, 160, 30); ctx.fill(); ctx.fillStyle = '#1A1640'; rr(ctx, -158, -68, 316, 136, 22); ctx.fill();
    const dig = t < 11.6 ? '1:59' : '2:00', dc = t < 11.6 ? '#FF6B8A' : '#FF2E5C';
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 0, 0, 260, dc, t < 11.6 ? .25 : .45); ctx.restore();
    txt(ctx, dig, 0, 6, 118, dc, { w: 800 });
    ctx.restore();
    // bed mattress
    ctx.fillStyle = 'rgba(8,4,30,.35)'; rr(ctx, 600 + 30, GB - 30 + 30, 760, 230, 40); ctx.fill();
    ctx.fillStyle = '#E8E4FF'; rr(ctx, 600, GB - 30, 760, 230, 40); ctx.fill();
    // pillow
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(700, GB - 70, 90, 50, -.3, 0, TAU); ctx.fill();
    // character
    const p = poseB(t);
    guy(ctx, p, t, { seed: 4, top: (ctx, J) => { if (t < PHONE_REL) { const ph = phoneAt(t); phone(ctx, ph.x, ph.y, ph.r, ph.s, 1, t); } } });
    // blanket over legs
    const bg = ctx.createLinearGradient(0, GB - 40, 0, GB + 200); bg.addColorStop(0, '#5B7CFF'); bg.addColorStop(1, '#3A4FD0');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(760, GB + 200); ctx.lineTo(760, GB - 6); ctx.bezierCurveTo(900, GB - 50, 1100, GB - 60, 1300, GB - 34); ctx.quadraticCurveTo(1380, GB - 20, 1380, GB + 40); ctx.lineTo(1380, GB + 200); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 10; for (const sx of [900, 1040, 1180]) { ctx.beginPath(); ctx.moveTo(sx, GB - 40); ctx.lineTo(sx + 30, GB + 200); ctx.stroke(); }
    // phone glow on face
    if (t < 12.4) {
      const ph = phoneAt(Math.min(t, PHONE_REL)); const a = t < PHONE_REL ? 1 : 1 - H.seg(t, PHONE_REL, 12.4);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, ph.x - 30, ph.y - 60, 330, '#5FD8FF', .32 * a); ctx.restore();
    }
    if (t >= PHONE_REL) { const ph = phoneAt(t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, ph.x, ph.y, 200 * ph.s, '#9FF3FF', .5); ctx.restore(); phone(ctx, ph.x, ph.y, ph.r, ph.s, 1, t); }
  });
  // dark room vignette
  const v = ctx.createRadialGradient(960, 560, 300, 960, 560, 1200); v.addColorStop(0, 'rgba(5,3,25,0)'); v.addColorStop(1, 'rgba(5,3,25,.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, 1920, 1080);
  big(ctx, t, 'NO SCROLLING', 960, 150, { t0: 10.22, t1: 11.5, size: 110, fill: '#FFFFFF', fill2: '#A8E8FF', sh: '#0B0A40', stag: .025 });
}
