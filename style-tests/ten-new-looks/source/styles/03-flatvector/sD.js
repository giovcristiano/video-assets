// ===== Scene D: warm dawn week 1 -> drain to grey (lines 5-7) ; Scene E: couch + building (lines 7-8) =====
const DAWN = { skyT: '#4B3FA9', skyM: '#FF7F95', skyL: '#FFC66E', sun: '#FFF6CF', sunG: '#FFD27A', cloud: '#FFE1CF', h1: '#F59A8E', h2: '#D45E8A', h3: '#8A3F80', gnd: '#4E2466', road: '#7A3486', tree: '#40195E', treeL: '#FF7FA0', line: '#FFD08A' };
const GREY = { skyT: '#3E3A55', skyM: '#625D76', skyL: '#7C7690', sun: '#A8A2B6', sunG: '#8C869C', cloud: '#77718A', h1: '#6A6580', h2: '#575270', h3: '#45405C', gnd: '#322E46', road: '#423D58', tree: '#2F2B44', treeL: '#5C5672', line: '#6A6480' };
function hillY(x, base, amp, wl, seed) { const u = x / wl; return base + H.noise(u, seed) * amp + H.noise(u * 2.3, seed + 3) * amp * .35; }
function hill(ctx, base, amp, wl, seed, col, off) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-200, 1300);
  for (let x = -200; x <= 2120; x += 30) ctx.lineTo(x, hillY(x + off, base, amp, wl, seed));
  ctx.lineTo(2120, 1300); ctx.closePath(); ctx.fill();
}
function tree(ctx, x, y, h, kind, P, sunx) {
  const lightSide = sunx > x ? 1 : -1;
  ctx.fillStyle = P.tree; ctx.fillRect(x - 5, y - h * .45, 10, h * .45 + 20);
  if (kind) { ctx.beginPath(); ctx.arc(x, y - h * .65, h * .34, 0, TAU); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(x, y - h * .65, h * .34, 0, TAU); ctx.clip(); ctx.fillStyle = rgba(P.treeL, .55); ctx.beginPath(); ctx.arc(x + lightSide * h * .22, y - h * .72, h * .3, 0, TAU); ctx.fill(); ctx.restore(); }
  else { ctx.beginPath(); ctx.moveTo(x, y - h * 1.15); ctx.lineTo(x + h * .3, y - h * .25); ctx.lineTo(x - h * .3, y - h * .25); ctx.fill(); ctx.fillStyle = rgba(P.treeL, .5); ctx.beginPath(); ctx.moveTo(x, y - h * 1.15); ctx.lineTo(x + lightSide * h * .3, y - h * .25); ctx.lineTo(x, y - h * .25); ctx.fill(); }
}
// o: {hz, off (scroll px), sun:{x,y,r}, gy, g (grey 0..1)}
function dawnBG(ctx, t, o) {
  const P = mixPal(DAWN, GREY, o.g || 0), hz = o.hz, off = o.off || 0;
  const g = ctx.createLinearGradient(0, -100, 0, hz + 120); g.addColorStop(0, P.skyT); g.addColorStop(.55, P.skyM); g.addColorStop(1, P.skyL);
  ctx.fillStyle = g; ctx.fillRect(-200, -200, 2320, 1500);
  // sun + rays
  const s = o.sun;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(ctx, s.x, s.y, s.r * 6, P.sunG, .55 * (1 - .6 * (o.g || 0)));
  ctx.translate(s.x, s.y); ctx.rotate(t * .08); ctx.fillStyle = rgba(P.sun, .07 * (1 - (o.g || 0)));
  for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1800, -120); ctx.lineTo(1800, 120); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = P.sun; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .25 * (1 - (o.g || 0))); ctx.beginPath(); ctx.arc(s.x - s.r * .2, s.y - s.r * .2, s.r * .7, 0, TAU); ctx.fill();
  // clouds
  for (let i = 0; i < 6; i++) {
    const w = 160 + H.hash(i + 2) * 200, x = ((H.hash(i) * 2600 - off * .05 - t * 12 * (1 + i % 3)) % 2600 + 2600) % 2600 - 340, y = 120 + H.hash(i + 5) * (hz - 420);
    ctx.fillStyle = rgba(P.cloud, .85); rr(ctx, x, y, w, 46, 23); ctx.fill(); ctx.beginPath(); ctx.arc(x + w * .4, y + 6, 40, 0, TAU); ctx.arc(x + w * .65, y + 14, 30, 0, TAU); ctx.fill();
  }
  hill(ctx, hz - 70, 70, 520, 1, P.h1, off * .12);
  hill(ctx, hz + 10, 55, 380, 2, P.h2, off * .3);
  // near hill with trees
  const o3 = off * .55;
  hill(ctx, hz + 95, 38, 300, 3, P.h3, o3);
  const k0 = Math.floor((o3 - 300) / 150), k1 = Math.floor((o3 + 2300) / 150);
  for (let k = k0; k <= k1; k++) { if (H.hash(k * 1.7) < .35) continue; const wx = k * 150 + H.hash(k) * 90, x = wx - o3; tree(ctx, x, hillY(wx, hz + 95, 38, 300, 3) + 8, 90 + H.hash(k + 3) * 80, H.hash(k + 9) > .5, P, s.x); }
  // ground
  const gy = o.gy; const gg = ctx.createLinearGradient(0, gy, 0, 1100); gg.addColorStop(0, P.gnd); gg.addColorStop(1, mix(P.gnd, '#000000', .35));
  ctx.fillStyle = gg; ctx.fillRect(-200, gy, 2320, 1300);
  ctx.fillStyle = rgba(P.line, .9); ctx.fillRect(-200, gy - 2, 2320, 5);
  ctx.fillStyle = P.road; ctx.fillRect(-200, gy + 40, 2320, 40);
  ctx.fillStyle = rgba(P.line, .6); for (let x = -((off) % 220) - 220; x < 2200; x += 220) { rr(ctx, x, gy + 56, 110, 8, 4); ctx.fill(); }
  return P;
}
function weekStrip(ctx, t, cx, y, t0, marks, g, label) {
  const days = 'MTWTFSS';
  for (let i = 0; i < 7; i++) {
    const k = H.pop(t, t0 + i * .04, .4); if (k <= 0) continue;
    const x = cx + (i - 3) * 128;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(40,10,60,.28)'; rr(ctx, -52 + 10, -52 + 14, 104, 104, 22); ctx.fill();
    ctx.fillStyle = mix('#FFFFFF', '#CFCAD9', g); rr(ctx, -52, -52, 104, 104, 22); ctx.fill();
    ctx.fillStyle = mix('#FF6B5E', '#8A849A', g); rr(ctx, -52, -52, 104, 30, [22, 22, 0, 0]); ctx.fill();
    txt(ctx, days[i], 0, -36, 24, '#fff', { w: 900 });
    const m = marks[i];
    if (m && t > m[0]) {
      const mk = H.pop(t, m[0], .35);
      ctx.save(); ctx.translate(0, 14); ctx.scale(mk, mk); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 15;
      if (m[1] === 'v') { ctx.strokeStyle = mix('#22C28A', '#7FA595', g); ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-8, 18); ctx.lineTo(28, -20); ctx.stroke(); }
      else { ctx.strokeStyle = '#E2425C'; ctx.beginPath(); ctx.moveTo(-22, -22); ctx.lineTo(22, 22); ctx.moveTo(22, -22); ctx.lineTo(-22, 22); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  }
}
function alarmClock(ctx, x, y, r, t, ring) {
  const sh = ring ? Math.sin(t * 70) * .12 : 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(sh);
  ctx.fillStyle = 'rgba(40,10,60,.3)'; ctx.beginPath(); ctx.ellipse(20, r * 1.15, r * 1.1, r * .18, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3A2A7A'; for (const sx of [-1, 1]) { ctx.save(); ctx.rotate(sx * .5); ctx.beginPath(); ctx.arc(0, -r * 1.05, r * .38, PI, 0); ctx.fill(); ctx.restore(); ctx.fillRect(sx * r * .7 - 6, r * .8, 12, r * .35); }
  ctx.fillStyle = '#FF5A4E'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF8EC'; ctx.beginPath(); ctx.arc(0, 0, r * .8, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A1B3D'; ctx.lineCap = 'round'; ctx.lineWidth = r * .09; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * .55); ctx.moveTo(0, 0); ctx.lineTo(0, r * .45); ctx.stroke();
  ctx.fillStyle = '#2A1B3D'; ctx.beginPath(); ctx.arc(0, 0, r * .08, 0, TAU); ctx.fill();
  ctx.restore();
  if (ring) { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { const rr2 = r * (1.4 + i * .35 + ((t * 3) % 1) * .2); ctx.globalAlpha = .8 - i * .3; ctx.beginPath(); ctx.arc(x, y, rr2, sx > 0 ? -.6 : PI - .6 + 1.2 - 1.2, sx > 0 ? .1 : PI + .6 - 1.2 + 1.2); ctx.stroke(); } ctx.globalAlpha = 1; }
}
function saladBowl(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const lv = ['#5BD15A', '#3EB84F', '#8BE36A'];
  for (let i = 0; i < 9; i++) { ctx.fillStyle = lv[i % 3]; ctx.beginPath(); ctx.ellipse(-60 + i * 15, -8 - Math.sin(i * 1.7) * 12, 26, 15, i * .7, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#FF4D5E'; for (const [sx, sy] of [[-30, -18], [20, -24], [48, -10]]) { ctx.beginPath(); ctx.arc(sx, sy, 11, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#FFE14A'; ctx.beginPath(); ctx.arc(-4, -26, 9, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(0, 0, 0, 60); g.addColorStop(0, '#5AE0FF'); g.addColorStop(1, '#2B8FD8');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-82, -4); ctx.lineTo(82, -4); ctx.quadraticCurveTo(76, 60, 0, 62); ctx.quadraticCurveTo(-76, 60, -82, -4); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, -70, 6, 40, 10, 5); ctx.fill();
  ctx.restore();
}
function fork(ctx, hx, hy, fa, s, leaf) {
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(fa.y, fa.x)); ctx.scale(s, s);
  ctx.strokeStyle = '#D8D6F0'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(60, 0); ctx.stroke();
  ctx.lineWidth = 5; for (const sy of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(60, sy * .6); ctx.lineTo(86, sy); ctx.stroke(); }
  if (leaf) { ctx.fillStyle = '#5BD15A'; ctx.beginPath(); ctx.ellipse(84, 0, 20, 12, .3, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function speedLines(ctx, t, a, col) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let i = 0; i < 22; i++) { const y = 80 + H.hash(i) * 900, w = 200 + H.hash(i + 9) * 500; const x = ((H.hash(i + 3) * 2600 - t * 3200) % 2600 + 2600) % 2600 - 400; rr(ctx, x, y, w, 5 + H.hash(i + 5) * 5, 4); ctx.fill(); }
  ctx.restore();
}
// scroll for run shots (continuous across D4 -> D5)
const vRun = t => t < 20.38 ? 1 : 1 - H.tw(t, 20.38, 22.2, 'out');
function runDist(t) { return integ(vRun, 18.6, t, 40); }
function sceneD(ctx, t) {
  t = Math.max(t, 12.9);
  LIGHT = { x: .7, y: -.7 };
  // ---------- D1: week 1 jog ----------
  if (t < 15.84) {
    const s = 1.15, gy = 900, off = (t - 12.9) * 520;
    const P = dawnBG(ctx, t, { hz: 700, off, sun: { x: 1500, y: 250 - H.tw(t, 12.9, 15.8) * 40, r: 110 }, gy });
    const c = cyc((t - 12.9) * TAU * 1.45, 1);
    const p = Object.assign({}, DEF, { x: 640, y: gy - FOOT * s, s, face: .75, sm: .85, ba: .05, br: .3, ly: -.1 }); add(p, c);
    guy(ctx, p, t, { ground: gy, seed: 2 });
    weekStrip(ctx, t, 960, 150, 13.1, [[13.74, 'v'], [14.07, 'v'], [14.41, 'v'], [14.6, 'v'], [14.85, 'v'], [15.09, 'v'], [15.3, 'v']], 0);
    big(ctx, t, 'WEEK 1', 1300, 470, { t0: 13.74, t1: 15.6, size: 150, fill: '#FFFFFF', fill2: '#FFE7A8', sh: '#8A2F6A' });
    big(ctx, t, 'IT WORKS!', 1300, 640, { t0: 15.09, t1: 15.7, size: 110, fill: '#FFE45C', fill2: '#FF9A3D', sh: '#8A2F6A', stag: .03 });
    return;
  }
  // ---------- D2: up early ----------
  if (t < 17.35) {
    const s = 1.35, gy = 1000, k = H.tw(t, 15.84, 17.2, 'out');
    dawnBG(ctx, t, { hz: 780, off: 300, sun: { x: 900, y: lerp(820, 470, k), r: 190 }, gy });
    const p = track(t, TD2);
    if (t > 16.3) { const J = joints(p), w = H.tw(t, 16.3, 16.6, 'back'); const a = Object.assign({}, p); ik(a, 'F', J.hipF.x + J.f * 55 * s, J.hipF.y - 30 * s, -1); ik(a, 'B', J.hipB.x - J.f * 55 * s, J.hipB.y - 30 * s, 1); for (const q of ['aF', 'eF', 'aB', 'eB']) p[q] = lerp(p[q], a[q], w); }
    guy(ctx, p, t, { ground: gy, seed: 3 });
    alarmClock(ctx, 1420, 860, 120, t, t < 16.47);
    big(ctx, t, 'UP EARLY', 1350, 330, { t0: 16.28, t1: 17.2, size: 150, fill: '#FFFFFF', fill2: '#FFE7A8', sh: '#8A2F6A' });
    return;
  }
  // ---------- D3: eating clean ----------
  if (t < 18.6) {
    const s = 1.6, gy = 1180;
    dawnBG(ctx, t, { hz: 820, off: 900, sun: { x: 1500, y: 360, r: 160 }, gy });
    const p = Object.assign({}, DEF, { x: 760, y: gy - FOOT * s + Math.sin(t * 3) * 3, s, face: .6, sm: .9, eh: 1, ht: -.04, br: .4 });
    const J0 = joints(p);
    const bowl = J0.Tt(J0.f * 86, -60);
    ik(p, 'B', bowl.x - J0.f * 30, bowl.y + 26, 1);
    let bite = 0; for (const c of [17.72, 18.22]) { const kk = H.seg(t, c - .3, c + .14); if (kk > 0 && kk < 1) bite = Math.max(bite, Math.sin(kk * PI)); }
    const J1 = joints(p), m = J1.mouth;
    const fx = lerp(bowl.x + J1.f * 10, m.x + J1.f * 70 * s, bite), fy = lerp(bowl.y - 30, m.y + 6, bite);
    ik(p, 'F', fx, fy, 1);
    let open = 0; for (const c of [17.72, 18.22]) open = Math.max(open, H.seg(t, c - .3, c - .08) * (1 - H.seg(t, c - .02, c + .06)));
    p.mo = open * .75 + (t > 17.8 ? .12 * Math.max(0, Math.sin(t * 22)) : 0); p.eh = open > .3 ? 0 : 1; p.es = 1 + open * .3; p.ht = -.05 - bite * .06;
    guy(ctx, p, t, { ground: null, seed: 5, top: (ctx, J) => fork(ctx, J.hF.x, J.hF.y, { x: -J.f * .4, y: -1 }, s * .9, bite < .95 || t < 17.72 || (t > 18.0 && t < 18.22)) , mid: (ctx, J) => saladBowl(ctx, bowl.x, bowl.y, s * .85, t) });
    for (let i = 0; i < 6; i++) { const ph = (t * 1.3 + i / 6) % 1; ctx.fillStyle = rgba('#FFF6B0', Math.sin(ph * PI)); const x = 1150 + H.hash(i) * 500, y = 700 - ph * 300 - H.hash(i + 2) * 200; ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x + 6, y); ctx.lineTo(x, y + 18); ctx.lineTo(x - 6, y); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 18, y); ctx.lineTo(x, y + 6); ctx.lineTo(x + 18, y); ctx.lineTo(x, y - 6); ctx.fill(); }
    big(ctx, t, 'EATING', 1400, 330, { t0: 17.35, t1: 18.45, size: 140, fill: '#FFFFFF', fill2: '#D8FFC8', sh: '#8A2F6A' });
    big(ctx, t, 'CLEAN', 1400, 480, { t0: 17.79, t1: 18.45, size: 140, fill: '#7CFFB2', fill2: '#22C28A', sh: '#1F4A3A' });
    return;
  }
  // ---------- D4/D5: unstoppable -> quietly falls apart ----------
  const s = 1.15, gy = 900;
  const dist = runDist(t), off = 900 + dist * 1500;
  const g = H.tw(t, 20.38, 22.9, 'inOut');
  const z = lerp(1, 1.2, H.tw(t, 21.8, 23.99, 'inOut'));
  ctx.save(); ctx.translate(760, 600); ctx.scale(z, z); ctx.translate(-760, -600);
  const P = dawnBG(ctx, t, { hz: 700, off, sun: { x: 1450, y: 260 + g * 420, r: 120 }, gy, g });
  // pose
  const v = vRun(t), ph = 18.6 + dist;
  const amp = clamp(v * 1.25 + .05, 0, 1.25);
  const c = cyc(ph * TAU * 1.9, amp, v);
  let p = Object.assign({}, DEF, { x: 700, y: gy - FOOT * s, s, face: .8, sm: lerp(.2, .9, v), ba: .4 * v, br: .2 }); add(p, c);
  // leap
  const lk = H.seg(t, 19.0, 20.05);
  if (lk > 0 && lk < 1) {
    const w = H.tw(t, 19.0, 19.2, 'out') * (1 - H.tw(t, 19.85, 20.05, 'in'));
    const hero = Object.assign({}, p, { aF: 2.25, eF: .05, aB: -1.3, eB: .3, lF: -.25, kF: -.5, lB: -.7, kB: -1.0, lean: .5, mo: .3, sm: 1, ba: .5, br: .4 });
    p = lp(p, hero, w); p.y -= Math.sin(lk * PI) * 230;
  }
  // slump after stopping
  if (t > 21.6) {
    const sl = H.tw(t, 21.6, 22.4, 'inOut');
    const sp = Object.assign({}, DEF, { x: 700, y: gy - FOOT * s + 6, s, face: .55, lean: .32, aF: .02, eF: .05, aB: -.02, eB: .05, ht: .32, ly: .5, ba: -.85, sm: -.65, sq: .94 - .05 * Math.max(0, Math.sin(H.seg(t, 23.1, 23.7) * PI)), br: .3, blush: .1 });
    p = lp(p, sp, sl); if (t > 23.1 && t < 23.7) p.bl = Math.max(p.bl, Math.sin(H.seg(t, 23.1, 23.7) * PI));
  }
  const hoodCol = Object.assign({}, CHAR, { hood: mix(CHAR.hood, '#9A6A7E', g * .55), hoodD: mix(CHAR.hoodD, '#7A5068', g * .55) });
  guy(ctx, p, t, { ground: gy, seed: 6, col: hoodCol });
  // rain cloud
  const ck = H.tw(t, 22.5, 23.2, 'out');
  if (ck > 0) {
    const cx = lerp(1500, 760, ck), cy = 250;
    if (t > 23.0) { ctx.strokeStyle = 'rgba(190,200,235,.6)'; ctx.lineWidth = 4; for (let i = 0; i < 16; i++) { const rx = cx - 150 + H.hash(i) * 300, ry = cy + 40 + ((t * 900 + H.hash(i + 4) * 500) % 520); ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 34); ctx.stroke(); } }
    ctx.fillStyle = '#5F5975'; rr(ctx, cx - 180, cy - 10, 360, 80, 40); ctx.fill(); ctx.beginPath(); ctx.arc(cx - 50, cy, 80, 0, TAU); ctx.arc(cx + 70, cy + 10, 60, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4A4560'; rr(ctx, cx - 180, cy + 40, 360, 30, 15); ctx.fill();
  }
  ctx.restore();
  speedLines(ctx, t, (t < 20.4 ? .6 : .6 * (1 - H.tw(t, 20.38, 21.2))), '#FFF3D6');
  big(ctx, t, 'UNSTOPPABLE', 960, 300, { t0: 19.06, t1: 20.3, size: 175, fill: '#FFE45C', fill2: '#FF7A3D', sh: '#7A1F5A', stag: .03 });
  if (t > 22.3) weekStrip(ctx, t, 960, 150, 22.35, [[22.6, 'v'], [22.87, 'x'], [23.2, 'x'], [23.4, 'x'], [23.6, 'x'], [23.75, 'x'], [23.88, 'x']], g);
  big(ctx, t, 'WEEK 2', 1340, 480, { t0: 22.41, t1: 23.9, size: 140, fill: '#E9E6F2', fill2: '#B9B3C9', sh: '#2A2540' });
}
const TD2 = K([
  [15.84, { x: 700, y: 1000 - FOOT * 1.35, s: 1.35, face: .35, aF: 2.6, eF: .5, aB: -2.6, eB: -.5, ht: -.18, bl: 1, mo: .75, sm: .3, sq: 1.02, ly: -.4, ba: -.3 }],
  [16.22, { sq: 1.1, aF: 2.95, eF: .2, aB: -2.95, eB: -.2, ht: -.24 }],
  [16.45, { bl: 0, mo: .3, sm: 1, es: 1.2, ht: .02, ly: 0, sq: 1, br: .6, ba: 0, lx: .5 }, 'back'],
  [16.9, { eh: 1, mo: .15, sm: 1, ht: -.04 }],
  [17.4, { eh: 1 }],
]);

// ===== Scene E: couch, then pull back to the building =====
const WIN = (() => { const a = []; const cols = ['#FF5A4E', '#2EC4B6', '#FFB627', '#9B7BFF', '#5BD15A', '#4D9BFF', '#FF7FB0']; let i = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { a.push({ x: 260 + c * 380, y: 150 + r * 280, hood: r === 1 && c === 1 ? '#FF5A4E' : cols[(i * 3 + 1) % cols.length], face: (i % 3) ? 1 : -1, dx: (H.hash(i) - .5) * 40, lamp: H.hash(i + 4) > .5, seed: i, main: r === 1 && c === 1 }); i++; }
  return a; })();
function roomInterior(ctx, t, w, mainT) {
  // w: window desc; local coords 0..300 x 0..200
  ctx.fillStyle = '#2E2848'; ctx.fillRect(0, 0, 300, 200);
  ctx.fillStyle = '#3A3358'; ctx.fillRect(0, 0, 300, 40);
  if (w.lamp) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 40, 70, 90, '#FFC07A', .25); ctx.restore(); ctx.fillStyle = '#FFD9A0'; ctx.beginPath(); ctx.moveTo(28, 60); ctx.lineTo(52, 60); ctx.lineTo(46, 44); ctx.lineTo(34, 44); ctx.fill(); ctx.fillStyle = '#1E1A30'; ctx.fillRect(38, 60, 4, 100); }
  ctx.fillStyle = '#231E38'; ctx.fillRect(0, 162, 300, 40);
  const cx = 150 + w.dx;
  // couch back
  ctx.fillStyle = '#6A5F8A'; rr(ctx, cx - 100, 88, 200, 62, 14); ctx.fill();
  const hc = Object.assign({}, CHAR, { hood: w.hood, hoodD: mix(w.hood, '#000000', .25) });
  const s = .22;
  const sink = w.main ? H.tw(t, 25.2, 25.7) * 4 : 0;
  const p = Object.assign({}, DEF, { x: cx, y: 128 + sink, s, face: w.face * .6, lean: -w.face * .42 - sink * .03, lF: 1.25, kF: -1.15, lB: 1.15, kB: -1.05, ht: .32 * (w.face) + .05, ly: .5, lx: .3, sm: -.35, ba: -.3, bag: .7, blush: 0 });
  if (w.main) { p.ba = -.5 - .3 * H.tw(t, 25.0, 25.5); p.sm = -.4 - .3 * H.tw(t, 25.0, 25.5); }
  const J = joints(p); const ph = { x: J.head.x + J.f * 70 * s, y: J.head.y + 60 * s };
  ik(p, 'F', ph.x, ph.y + 10 * s, 1); ik(p, 'B', ph.x - J.f * 20 * s, ph.y + 30 * s, 1);
  guy(ctx, p, t + w.seed * .7, { seed: w.seed + 10, col: hc, top: (ctx) => phone(ctx, ph.x, ph.y, -.3 * J.f, s * .9, 1, t) });
  // seat + arms
  ctx.fillStyle = '#7B6F9E'; rr(ctx, cx - 112, 140, 224, 24, 12); ctx.fill();
  ctx.fillStyle = '#5E547D'; rr(ctx, cx - 122, 108, 30, 58, 12); ctx.fill(); rr(ctx, cx + 92, 108, 30, 58, 12); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, ph.x, ph.y, 70, '#5FD8FF', .35); ctx.restore();
  if (w.main) {
    // pizza box + dusty dumbbell
    ctx.fillStyle = '#E8C9A0'; ctx.beginPath(); ctx.moveTo(206, 170); ctx.lineTo(276, 170); ctx.lineTo(268, 182); ctx.lineTo(198, 182); ctx.fill();
    ctx.fillStyle = '#D4A877'; ctx.beginPath(); ctx.moveTo(206, 170); ctx.lineTo(276, 170); ctx.lineTo(282, 150); ctx.lineTo(212, 150); ctx.fill();
    ctx.fillStyle = '#F2A33A'; ctx.beginPath(); ctx.moveTo(214, 172); ctx.lineTo(238, 172); ctx.lineTo(226, 179); ctx.fill();
    ctx.save(); ctx.translate(40, 176); ctx.scale(.28, .28); ctx.fillStyle = '#4A4570'; rr(ctx, -62, -7, 124, 14, 7); ctx.fill(); for (const sx of [-1, 1]) { rr(ctx, sx * 44 - 14, -40, 28, 80, 10); ctx.fill(); } ctx.restore();
    ctx.fillStyle = 'rgba(200,200,220,.5)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(30 + i * 7, 168 + Math.sin(t * 2 + i) * 2, 1.5, 0, TAU); ctx.fill(); }
  }
}
function sceneE(ctx, t) {
  LIGHT = { x: -.6, y: -.8 };
  const main = WIN.find(w => w.main), mx = main.x + 150, my = main.y + 100;
  const zIn = 6.7 + .35 * H.tw(t, 23.99, 26.4, 'lin');
  const k = H.tw(t, 26.41, 27.35, 'inOut');
  const z = Math.exp(lerp(Math.log(zIn), Math.log(1), k));
  const c = { x: lerp(mx, 960, k), y: lerp(my, 560, k), z };
  // sky
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#3E3A55'); g.addColorStop(1, '#6C6680'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  layer(ctx, c, .4, () => { ctx.fillStyle = '#4A4562'; for (let i = 0; i < 9; i++) { const bx = -400 + i * 330, bh = 400 + H.hash(i) * 400; ctx.fillRect(bx, 1080 - bh, 260, bh); } });
  cam(ctx, c);
  // facade
  ctx.fillStyle = 'rgba(20,15,40,.35)'; ctx.fillRect(170 + 40, 60 + 40, 1600, 1200);
  const fg = ctx.createLinearGradient(0, 60, 0, 1100); fg.addColorStop(0, '#5A5378'); fg.addColorStop(1, '#433D5E'); ctx.fillStyle = fg; ctx.fillRect(170, 60, 1600, 1200);
  ctx.fillStyle = '#6E6690'; ctx.fillRect(150, 40, 1640, 30);
  for (const w of WIN) {
    ctx.fillStyle = '#2B2640'; rr(ctx, w.x - 14, w.y - 14, 328, 228, 10); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(w.x, w.y, 300, 200); ctx.clip(); ctx.translate(w.x, w.y);
    if (w.main || z < 3) roomInterior(ctx, t, w);
    ctx.restore();
    ctx.fillStyle = '#7A729C'; ctx.fillRect(w.x - 20, w.y + 200, 340, 16);
  }
  ctx.setTransform(ctx.getTransform()); // noop
  ctx.resetTransform && null;
}
function sceneEcaps(ctx, t) {
  // FALLS APART: letters pop, then drop away one by one
  const str = 'FALLS APART', size = 150; if (t > 24.98 && t < 26.6) {
    ctx.save(); ctx.font = `900 ${size}px Outfit`; const ws = [...str].map(ch => ctx.measureText(ch).width); const tot = ws.reduce((a, b) => a + b, 0); let x = 960 - tot / 2;
    for (let i = 0; i < str.length; i++) {
      const k = H.pop(t, 24.98 + i * .03, .4), fd = t - (25.55 + H.hash(i) * .5); const ch = str[i];
      let y = 220, r = 0, a = 1; if (fd > 0) { y += 1400 * fd * fd; r = (H.hash(i + 3) - .5) * 4 * fd; }
      if (k > 0 && ch !== ' ') { ctx.save(); ctx.translate(x + ws[i] / 2, y); ctx.rotate(r); ctx.scale(k, k); for (let j = 8; j >= 1; j--) { ctx.fillStyle = rgba('#1E1A30', .9 * (1 - j / 10)); ctx.fillText(ch, -ws[i] / 2 + j * 2, size * .36 + j * 2.5); } ctx.fillStyle = '#E9E6F2'; ctx.fillText(ch, -ws[i] / 2, size * .36); ctx.restore(); }
      x += ws[i];
    }
    ctx.restore();
  }
  big(ctx, t, 'NOT ALONE.', 960, 1010, { t0: 26.89, t1: 27.8, size: 140, fill: '#FFFFFF', fill2: '#C8E6FF', sh: '#1E1A30' });
}
const _sceneE = sceneE; sceneE = function (ctx, t) { ctx.save(); _sceneE(ctx, t); ctx.restore(); sceneEcaps(ctx, t); };
