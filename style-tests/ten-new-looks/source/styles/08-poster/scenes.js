// Constructivist Poster: shots
const H = window.H;
const WA = (i, w) => H.wordAt(i, w);
const shk = (t, list) => { let x = 0, y = 0; for (const [t0, d, a] of list) { const s = H.shake(t, t0, d, a); x += s[0]; y += s[1]; } return [x, y]; };
const BEAT = (t, list, d = .35) => { let k = 0; for (const t0 of list) k = Math.max(k, kick(t, t0, d)); return k; };
const fmt = n => n.toLocaleString('en-US');

// ---------- 0: the pledge ----------
function s0(ctx, t) {
  paper(ctx);
  const z = 1.0 + .07 * tw(t, 0, 3, 'out') + .07 * kick(t, 1.75, .5), sh = shk(t, [[1.75, .4, 16]]);
  cam(ctx, z, 960 - sh[0], 560 - sh[1]);
  band(ctx, 960, 620, -.5, 3400, 170, C.ink); band(ctx, 960 + 40 * Math.sin(t), 860, -.5, 3400, 40, C.red);
  target(ctx, 1330, 330, t * .5, 'rgba(201,38,27,.55)', 640, 4, 40);
  ht(ctx, 'htRed', 1330, 330, 520); circ(ctx, 1330, 330, 300 * (1 + .04 * BEAT(t, [.6, 1.75])), C.red);
  // calendar slab
  ctx.save(); ctx.translate(500, 470); ctx.rotate(-.075 + .012 * Math.sin(t * 2.1) - .03 * kick(t, 1.75, .5));
  ctx.fillStyle = C.ink; ctx.fillRect(-282, -312, 600, 660);
  ctx.fillStyle = C.cr; ctx.fillRect(-300, -330, 600, 660); patFill(ctx, 'dotInk', () => { ctx.beginPath(); ctx.rect(-300, 230, 600, 100); });
  ctx.fillStyle = C.ink; ctx.fillRect(-300, -330, 600, 170);
  for (const x of [-180, 180]) { circ(ctx, x, -330, 26, C.red); }
  TX(ctx, 'JAN', 0, -245, 130, C.cr, { ls: 20 });
  TX(ctx, '1', 0, 70, 430 * (1 + .06 * BEAT(t, [.6, 1.75])), C.red, { sh: C.ink, so: [14, 14] });
  ctx.restore();
  // citizen: oath
  const p = KEY(t, [[-.4, { aR: [1.1, 1.8] }], [.55, { aR: [2.45, .3] }, 'back'], [1.58, { aR: [2.3, .5] }], [1.78, { aR: [2.55, .15] }, 'back'], [3, { aR: [2.5, .2] }]]);
  MIX(p, { x: 1400, y: 880, s: 1.12, flip: -1, aL: [.55, 2.15], brow: .55, mc: .25, teeth: 1, neck: -.22 - .05 * kick(t, 1.75), lean: -.07, lR: [.22, -.08], lL: [-.25, -.04], sy: 1 - .04 * kick(t, 1.75, .3) });
  citizen(ctx, p, t, { seed: 1 });
  header(ctx, 'MINISTRY OF RESOLUTIONS', 110, 110);
  SLAM(ctx, t, 1.75, 'PROMISE', 620, 900, 260, C.ink, { sh: C.red, so: [12, 12], rot: -.05 });
}

// ---------- 1: midnight, this year is different ----------
function s1(ctx, t) {
  fill(ctx, C.ink);
  const z = 1.02 + .02 * tw(t, 3, 5.9) + .09 * kick(t, 4.76, .6), sh = shk(t, [[4.76, .45, 22]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  patFill(ctx, 'dotCr', () => { ctx.beginPath(); ctx.rect(-200, -200, 2400, 700); });
  // clock striking midnight
  const cx = 1500, cy = 330; ring(ctx, cx, cy, 190, 26, C.cr); circ(ctx, cx, cy, 170, C.ink);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; band(ctx, cx + Math.sin(a) * 140, cy - Math.cos(a) * 140, a, 14, 34, C.cr); }
  const mA = lerp(-.55, 0, E.back(seg(t, 3.0, 3.3)));
  band(ctx, cx + Math.sin(mA) * 60, cy - Math.cos(mA) * 60, mA, 16, 130, C.red);
  band(ctx, cx, cy - 45, 0, 22, 90, C.cr); circ(ctx, cx, cy, 16, C.red);
  burst(ctx, 1080, 230, t, 3.36, C.red, 16, 260); burst(ctx, 1800, 620, t, 3.75, C.cr, 12, 170);
  burst(ctx, 960, 320, t, 4.76, C.red, 22, 520, 1.1); burst(ctx, 330, 200, t, 4.95, C.cr, 14, 230); burst(ctx, 1500, 180, t, 5.2, C.red, 14, 200);
  // rooftop
  poly(ctx, [[-200, 900], [2200, 780], [2200, 1300], [-200, 1300]], C.red);
  patFill(ctx, 'dotInk', () => { ctx.beginPath(); ctx.moveTo(-200, 900); ctx.lineTo(2200, 780); ctx.lineTo(2200, 1300); ctx.lineTo(-200, 1300); ctx.closePath(); });
  const p = KEY(t, [[3.0, { aR: [.9, 1.9], aL: [.8, 2.0], mc: .2, teeth: 1, brow: .5 }], [4.45, { aR: [1.0, 1.8], aL: [.9, 1.9], mc: .3, teeth: 1, brow: .55 }], [4.68, { aR: [.4, 1.4], aL: [.3, 1.5], sy: .9, sx: 1.06, brow: .7, mc: .1 }], [4.86, { aR: [2.45, .3], aL: [3.55, .1], mo: .8, mc: .5, brow: -.2, raise: 1, y: 630 }, 'back'], [5.25, { aR: [2.5, .25], aL: [3.45, .15], mo: .5, mc: .6, raise: .6, y: 700 }, 'bounce'], [5.9, { aR: [2.5, .25], aL: [3.5, .1], mo: .3, mc: .6 }]]);
  const yoff = p.y - 700; MIX(p, { x: 640, s: 1.05, neck: -.32, lean: -.04, lR: [.18, -.06], lL: [-.2, -.04], look: .6 });
  p.y = 0; ground(p, 935); p.y += yoff;
  citizen(ctx, p, t, { seed: 2, rim: C.cr, far: C.ink2 });
  SLAM(ctx, t, 3.06, 'THIS YEAR', 1240, 590, 170, C.cr, { sh: C.red, so: [10, 10], rot: -.06 });
  SLAM(ctx, t, 4.76, 'DIFFERENT.', 1270, 870, 250, C.cr, { sh: C.ink, so: [14, 14], rot: -.05, amt: 2 });
}

// ---------- 2: gym, 5 days a week ----------
function curl(t, reps) { let c = 0; for (const r of reps) { if (t >= r - .22 && t < r) c = Math.max(c, E.out(seg(t, r - .22, r))); else if (t >= r && t < r + .32) c = Math.max(c, 1 - E.inOut(seg(t, r, r + .32))); } return c; }
function dumbbell(ctx) { ctx.fillStyle = C.ink; ctx.fillRect(-92, 10, 184, 18); for (const s of [-1, 1]) { rr(ctx, s * 84 - 15, -40, 30, 116, 8); ctx.fillStyle = C.ink; ctx.fill(); rr(ctx, s * 112 - 12, -26, 24, 88, 8); ctx.fillStyle = C.red; ctx.fill(); ctx.fillStyle = C.ink; } }
function s2(ctx, t) {
  paper(ctx);
  const z = 1.02 + .08 * BEAT(t, [7.19], .5) + .03 * BEAT(t, [7.42, 7.75], .3), sh = shk(t, [[7.19, .35, 18], [7.75, .25, 8]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  band(ctx, 980, 560, -.42, 3200, 560, C.red);
  patFill(ctx, 'dotRed', () => { ctx.save(); ctx.translate(980, 560); ctx.rotate(-.42); ctx.beginPath(); ctx.rect(-1600, 120, 3200, 160); ctx.restore(); });
  band(ctx, 980, 560, -.42, 3200, 30, C.ink);
  // sign
  if (t >= 7.0) { const k = slam(t, 7.0, .14, .8); ctx.save(); ctx.translate(250, 160); ctx.scale(k, k); ctx.rotate(-.04); ctx.fillStyle = C.ink; ctx.fillRect(-140, -80, 280, 160); TX(ctx, 'GYM', 0, 0, 130, C.cr, { ls: 8 }); ctx.restore(); }
  SLAM(ctx, t, 7.19, '5', 1160, 520, 820, C.ink, { sh: C.cr, so: [22, 22], amt: 1.8, rot: .05 });
  SLAM(ctx, t, 7.42, 'DAYS', 1640, 360, 230, C.cr, { sh: C.ink, so: [10, 10], rot: -.42 + .42 });
  SLAM(ctx, t, 7.66, 'A WEEK', 1650, 650, 190, C.ink, { sh: C.red, so: [10, 10] });
  const reps = [6.2, 6.62, 7.19, 7.75, 8.3];
  const c = curl(t, reps);
  const p = P({ s: 1.12, aR: [.25 + .35 * c, .25 + 2.2 * c], aL: [-.12, .35], lean: -.06 * c, brow: .7, teeth: 1, mc: -.1 + .3 * c, sweat: 1, lid: .15 * c, neck: -.05 * c, lR: [.16, -.05], lL: [-.16, -.05], sy: 1 - .02 * c });
  p.x = 560; ground(p, 1065);
  citizen(ctx, p, t, { seed: 3, holdR: dumbbell });
}

// ---------- 3: no more junk food ----------
function s3(ctx, t) {
  fill(ctx, C.red);
  const z = 1.04 + .07 * BEAT(t, [8.37, 9.07], .4), sh = shk(t, [[8.37, .3, 14], [9.07, .35, 20]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  target(ctx, 1380, 560, t * .8, C.redD, 1000, 5, 60);
  ht(ctx, 'htInk', 1380, 560, 420, .35);
  const jit = t < 9.07 ? Math.sin(t * 70) * 5 : 0, sq = kick(t, 9.07, .4);
  ctx.save(); ctx.translate(1380 + jit, 640); ctx.scale(1 + .15 * sq, 1 - .2 * sq); burger(ctx, 0, 0, 1.05, -.05); ctx.restore();
  if (t >= 9.07) { const k = slam(t, 9.07, .12, 1.2); ctx.save(); ctx.translate(1380, 590); ctx.scale(k, k); band(ctx, 0, 0, .78, 640, 74, C.ink); band(ctx, 0, 0, -.78, 640, 74, C.ink); ctx.restore(); }
  const p = KEY(t, [[8.3, { aR: [.3, .6], neck: 0, lean: 0, brow: .2, mc: 0 }], [8.52, { aR: [1.25, .75], hR: 1, neck: -.22, lean: -.16, brow: .85, mc: -.85, look: -1, lid: .25 }, 'back'], [9.7, { aR: [1.3, .7], hR: 1, neck: -.26, lean: -.2, brow: .9, mc: -.9, look: -1, lid: .3 }]]);
  MIX(p, { s: 1.08, aL: [-.5, .9], lR: [.3, -.05], lL: [-.25, -.05] }); p.x = 540; ground(p, 1075);
  citizen(ctx, p, t, { seed: 4, shirt: C.cr, shirtShade: C.crD });
  SLAM(ctx, t, 8.37, 'NO', 960, 250, 340, C.cr, { sh: C.ink, so: [16, 16], amt: 1.8 });
  SLAM(ctx, t, 8.8, 'JUNK FOOD', 1400, 960, 170, C.ink, { sh: C.cr, so: [8, 8], rot: -.04 });
}

// ---------- 4: 2am scrolling, phone thrown ----------
function s4(ctx, t) {
  fill(ctx, C.ink);
  const z = 1.03 + .03 * tw(t, 9.65, 11.6) + .1 * kick(t, 11.6, .5), sh = shk(t, [[11.6, .35, 16]]);
  cam(ctx, z, 900 - sh[0], 560 - sh[1]);
  circ(ctx, 300, 200, 90, C.cr); circ(ctx, 340, 175, 82, C.ink);
  patFill(ctx, 'dotCr', () => { ctx.beginPath(); ctx.rect(-300, -200, 2600, 650); });
  // bed
  rr(ctx, 120, 470, 120, 640, 20); ctx.fillStyle = C.red; ctx.fill(); // headboard
  rr(ctx, 120, 830, 1100, 260, 10); ctx.fillStyle = C.cr; ctx.fill();
  // citizen sitting up in bed
  const thr = t >= 11.95;
  let p = P({ s: .95, lean: -.12 + .05 * Math.sin(t * 1.3), neck: .15, lR: [1.52, -.04], lL: [1.48, -.06], brow: -.25, lid: .45, mc: -.1, look: .7, aL: [.3, .9] });
  p.x = 330; p.y = 830;
  if (!thr) {
    const hp = headW(p, t); reach(p, 'R', [hp[0] + 150 * .95, hp[1] + 60 + Math.sin(t * 9) * 4], 1, t);
  } else {
    const a = KEY(t, [[11.95, { aR: [1.0, 1.5] }], [12.15, { aR: [2.9, 1.0], brow: .7, lid: 0, mc: -.5, teeth: 1, look: 0 }], [12.32, { aR: [1.75, .05], brow: .6, lid: 0, mc: .2 }, 'back'], [12.75, { aR: [1.0, .9], brow: -.1, lid: 1, mc: .6 }], [13.1, { aR: [.8, 1.0], lid: 1, mc: .6 }]]);
    MIX(p, { aR: a.aR, brow: a.brow, lid: a.lid, mc: a.mc, teeth: a.teeth, look: a.look });
  }
  const phoneItem = ctx2 => { ctx2.save(); ctx2.translate(0, 40); ctx2.rotate(.4); phone(ctx2, 52, 96, C.cr); ctx2.restore(); };
  // glow
  if (t < 12.3) { const hp = headW(p, t); const g = ctx.createRadialGradient(hp[0] + 100, hp[1] + 30, 10, hp[0] + 100, hp[1] + 30, 330); g.addColorStop(0, 'rgba(241,228,198,.35)'); g.addColorStop(1, 'rgba(241,228,198,0)'); ctx.fillStyle = g; ctx.fillRect(hp[0] - 300, hp[1] - 300, 800, 700); }
  citizen(ctx, p, t, { seed: 5, rim: C.redD, rimW: 14, holdR: t < 12.25 ? phoneItem : null });
  // blanket
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(340, 800); ctx.bezierCurveTo(500, 720, 760, 760, 930, 735); ctx.lineTo(1120, 800); ctx.lineTo(1180, 1100); ctx.lineTo(300, 1100); ctx.closePath(); ctx.fill();
  patFill(ctx, 'dotInk', () => { ctx.beginPath(); ctx.moveTo(340, 900); ctx.lineTo(1150, 880); ctx.lineTo(1180, 1100); ctx.lineTo(300, 1100); ctx.closePath(); });
  // flying phone
  if (t >= 12.25) { const dt = t - 12.25; const x0 = 690, y0 = 380; ctx.save(); ctx.translate(x0 + 2300 * dt, y0 - 1500 * dt + 2600 * dt * dt); ctx.rotate(dt * 18); phone(ctx, 60, 110, C.cr); ctx.restore(); for (let i = 1; i < 4; i++) band(ctx, x0 + 2300 * dt - i * 70, y0 - 1500 * dt + 2600 * dt * dt + i * 30, -.5, 50, 8, C.cr); }
  // scroll column
  if (t >= 10.2 && t < 11.6) {
    const k = E.out(seg(t, 10.2, 10.45)); ctx.save(); ctx.beginPath(); ctx.rect(1260, 120, 560, 840); ctx.clip();
    ctx.fillStyle = C.red; ctx.fillRect(1260 + 560 * (1 - k), 120, 560, 840);
    const off = ((t - 10.2) * 900) % 150; for (let i = -1; i < 8; i++) TX(ctx, 'SCROLL', 1540 + 560 * (1 - k), 160 + i * 150 - off, 150, i % 2 ? C.ink : C.cr, {});
    ctx.restore();
  }
  if (t >= 11.6) {
    const k = slam(t, 11.6, .14, 1.4); ctx.save(); ctx.translate(1530, 540); ctx.rotate(.06); ctx.scale(k, k);
    phone(ctx, 560, 900, C.red); TX(ctx, '2:00', 0, -20, 290, C.cr, { sh: C.ink, so: [12, 12] }); ctx.fillStyle = C.ink; ctx.fillRect(-150, 160, 300, 14); ctx.fillRect(-110, 200, 220, 14);
    ctx.restore();
  }
}

// ---------- 5: week one works ----------
function check(ctx, x, y, k, s = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.red; ctx.lineWidth = 34; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.beginPath(); const a = Math.min(1, k * 2), b = clamp(k * 2 - 1); ctx.moveTo(-70, 0); ctx.lineTo(-70 + 50 * a, 50 * a); if (b > 0) ctx.lineTo(-20 + 110 * b, 50 - 130 * b); ctx.stroke(); ctx.restore(); }
function calendarRow(ctx, t, checks, title = 'JANUARY', week = 0) {
  ctx.fillStyle = C.ink; ctx.fillRect(176, 106, 1600, 400);
  ctx.fillStyle = C.red; ctx.fillRect(160, 90, 1600, 140); TX(ctx, title, 960, 160, 110, C.cr, { ls: 30 });
  for (let i = 0; i < 7; i++) { const x = 160 + i * 228.6; ctx.fillStyle = C.cr; ctx.fillRect(x + 4, 236, 220, 250); ctx.font = '600 40px "Oswald"'; ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.fillText(String(week * 7 + i + 1), x + 18, 284); if (checks[i] != null) check(ctx, x + 125, 380, E.out(seg(t, checks[i], checks[i] + .14)), 1); }
}
function s5(ctx, t) {
  paper(ctx);
  const ck = [13.74, 14.07, 14.41, 14.58, 14.85, 15.09, 15.35];
  const z = 1 + .012 * BEAT(t, ck, .2) + .06 * kick(t, 15.09, .45), sh = shk(t, [[15.09, .3, 12]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  ht(ctx, 'htRed', 1500, 840, 520, .8);
  calendarRow(ctx, t, ck);
  SLAM(ctx, t, 13.29, 'WEEK 1', 1480, 690, 200, C.ink, { sh: C.red, so: [10, 10], rot: -.04 });
  if (t >= 15.09) stamp(ctx, [{ s: 'IT WORKS!', size: 190, y: 0, maxW: 1000 }], 1420, 900, -.1, .5 * slam(t, 15.09, .12, 1.2), C.red, { w: 1100, h: 330, gx: 50 });
  const ph = (t - 13.0) * TAU * 1.5;
  const p = walk(P({ s: .92, lean: .04, neck: -.12, brow: .35, mc: .7, teeth: 1 }), ph, 1, 1);
  armSwing(p, ph, 1.4); p.aR = [p.aR[0] * 1.2, .9 + .6 * Math.max(0, Math.sin(ph))];
  const yb = p.y - 700; p.x = lerp(80, 900, seg(t, 13.0, 15.8)); ground(p, 1060); p.y += yb;
  const bag = c2 => { c2.save(); c2.rotate(0); rr(c2, -70, 46, 140, 80, 18); c2.fillStyle = C.ink; c2.fill(); c2.fillStyle = C.red; c2.fillRect(-70, 70, 140, 18); c2.restore(); };
  citizen(ctx, p, t, { seed: 6, holdL: bag, holdBehindL: true });
}

// ---------- 6a/b/c: up early, eating clean, unstoppable ----------
function s6a(ctx, t) {
  paper(ctx);
  const z = 1.02 + .07 * kick(t, 16.28, .5), sh = shk(t, [[16.28, .3, 12]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  const sy = lerp(900, 760, E.out(seg(t, 15.84, 17.3)));
  target(ctx, 960, sy, t * .6, 'rgba(201,38,27,.6)', 820, 4, 40); ht(ctx, 'htRed', 960, sy, 620); circ(ctx, 960, sy, 300, C.red);
  ctx.fillStyle = C.ink; ctx.fillRect(-300, 860, 2600, 400);
  // alarm clock
  const ring_ = t < 16.9 ? Math.sin(t * 90) * 7 : 0; ctx.save(); ctx.translate(1580 + ring_, 700); ctx.rotate(ring_ * .01);
  circ(ctx, -70, -150, 42, C.ink); circ(ctx, 70, -150, 42, C.ink); ring(ctx, 0, 0, 150, 30, C.ink); circ(ctx, 0, 0, 136, C.cr);
  band(ctx, 0, -40, 0, 16, 90, C.ink); band(ctx, 30, 10, -1.0, 14, 80, C.red); ctx.fillStyle = C.ink; ctx.fillRect(-100, 140, 30, 30); ctx.fillRect(70, 140, 30, 30); ctx.restore();
  if (t < 16.9) for (let i = 0; i < 3; i++) { const a = -2.4 + i * .5; band(ctx, 1580 + Math.cos(a) * 230, 700 + Math.sin(a) * 230, a + PI / 2, 14, 60 + 20 * Math.sin(t * 40 + i), C.ink); }
  const p = KEY(t, [[15.8, { aR: [.2, .4], aL: [-.1, .4], lean: .2, neck: .3, lid: .7, mo: .2, brow: -.3 }], [16.12, { aR: [.1, .3], aL: [-.2, .3], lean: .25, neck: .35, lid: .8, mo: .9, sy: .95 }], [16.4, { aR: [2.5, .3], aL: [3.45, .1], lean: -.08, neck: -.2, lid: 0, mo: .5, mc: .8, brow: -.2, raise: 1 }, 'back'], [17.3, { aR: [2.55, .3], aL: [3.4, .2], lean: -.1, neck: -.25, mo: 0, mc: .9, teeth: 1, brow: .2 }]]);
  MIX(p, { s: .95, lR: [.15, -.05], lL: [-.18, -.04] }); p.x = 900; ground(p, 870);
  citizen(ctx, p, t, { seed: 7 });
  SLAM(ctx, t, 16.28, 'UP', 330, 300, 330, C.ink, { sh: C.red, so: [14, 14], rot: -.06 });
  SLAM(ctx, t, 16.47, 'EARLY', 1500, 270, 220, C.ink, { sh: C.cr, so: [10, 10], rot: .05 });
}
function carrot(len) { return c2 => { c2.save(); c2.fillStyle = C.ink; for (let i = -1; i <= 1; i++) { c2.save(); c2.rotate(i * .4 + PI); c2.fillRect(-7, 10, 14, 70); c2.restore(); } c2.fillStyle = C.red; c2.beginPath(); c2.moveTo(-26, 10); c2.lineTo(26, 10); c2.lineTo(6, 10 + len); c2.lineTo(-6, 10 + len); c2.closePath(); c2.fill(); c2.fillStyle = C.redD; for (let i = 1; i < 4; i++) c2.fillRect(-14, 10 + i * len / 4, 16, 6); c2.restore(); }; }
function s6b(ctx, t) {
  paper(ctx);
  const z = 1.06 + .04 * tw(t, 17.3, 18.7) + .06 * kick(t, 17.79, .4), sh = shk(t, [[17.79, .3, 10]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  poly(ctx, [[700, -300], [2300, -300], [2300, 1400], [1300, 1400]], C.red);
  patFill(ctx, 'dotRed', () => { ctx.beginPath(); ctx.moveTo(700, -300); ctx.lineTo(1000, -300); ctx.lineTo(1600, 1400); ctx.lineTo(1300, 1400); ctx.closePath(); });
  const bites = [17.4, 17.85, 18.3];
  let nb = 0, chew = 0; for (const b of bites) { if (t >= b) nb++; chew = Math.max(chew, kick(t, b, .25)); }
  const toMouth = BEAT(t, bites.map(b => b - .02), .45);
  const p = P({ s: 1.2, lean: .04, neck: .08 - .1 * toMouth, brow: .3, mc: .4, lR: [.12, -.04], lL: [-.12, -.04], aL: [.3, 1.6] });
  p.x = 720; ground(p, 1150);
  const hp = headW(p, t);
  reach(p, 'R', [hp[0] + 130 - 40 * toMouth, hp[1] + 230 - 60 * toMouth], 1, t);
  p.mo = clamp(toMouth * 1.3 - chew * .8); p.mc = .4;
  citizen(ctx, p, t, { seed: 8, holdR: carrot(200 - nb * 45) });
  // crumbs
  for (const b of bites) { const k = seg(t, b, b + .5); if (k > 0 && k < 1) for (let i = 0; i < 5; i++) { const a = -1.2 + i * .5; circ(ctx, hp[0] + 80 + Math.cos(a) * 160 * k, hp[1] + 20 + Math.sin(a) * 120 * k + 200 * k * k, 9 * (1 - k), C.red); } }
  SLAM(ctx, t, 17.35, 'EATING', 1470, 640, 170, C.ink, { sh: C.cr, so: [8, 8], rot: -.05 });
  SLAM(ctx, t, 17.79, 'CLEAN', 1470, 360, 300, C.cr, { sh: C.ink, so: [14, 14], rot: -.05, amt: 1.6 });
}
function s6c(ctx, t) {
  fill(ctx, C.ink);
  const z = 1.0 + .1 * E.back(seg(t, 19.06, 19.4)) + .03 * tw(t, 19.4, 20.4), sh = shk(t, [[19.06, .5, 26]]);
  cam(ctx, z, 960 - sh[0], 520 - sh[1]);
  target(ctx, 960, 520, t * (t < 19.06 ? 2.2 : .8), C.red, 1100, 6, 70); for (let i = 0; i < 9; i++) { const yy = 120 + i * 95, xx = 2200 - ((t * 3200 + i * 517) % 2800); band(ctx, xx, yy, 0, 300 + 200 * H.hash(i), 10, C.cr); }
  ht(ctx, 'htInk', 960, 520, 520, .7);
  let p;
  if (t < 19.0) { const ph = (t - 18.7) * TAU * 3; p = walk(P({ s: .9, lean: .3, neck: -.1, brow: .7, mc: .3, teeth: 1 }), ph, 1.5, .2); armSwing(p, ph, 1.6); p.aR[1] = 1.6; p.aL[1] = 1.6; const yb = p.y - 700; p.x = 880; ground(p, 960); p.y += yb; }
  else { const k = E.back(seg(t, 19.0, 19.25)); p = lerpP(P({ s: .9, lean: .3, aR: [1, 1.6], aL: [-1, 1.6], lR: [.6, -.9], lL: [-.6, -.1] }), P({ s: .95, lean: -.05, neck: -.25, aR: [2.45, .2], aL: [-.6, .5], lR: [.55, -.15], lL: [-.45, -.05], brow: .6, mc: .7, teeth: 1, mo: .0 }), k); p.x = 880; ground(p, 960); p.y -= 30 * Math.sin(seg(t, 19.0, 19.3) * PI); }
  citizen(ctx, p, t, { seed: 9, rim: C.cr });
  if (t >= 19.06) { ctx.save(); ctx.fillStyle = C.cr; ctx.translate(960, 840); ctx.rotate(-.04); ctx.fillRect(-1100, -130 * E.out(seg(t, 19.06, 19.16)), 2200, 260 * E.out(seg(t, 19.06, 19.16))); ctx.restore(); }
  SLAM(ctx, t, 19.06, 'UNSTOPPABLE', 960, 840, 230, C.red, { sh: C.ink, so: [12, 12], rot: -.04, maxW: 1700, amt: 2 });
}

// ---------- 7a: but then... week 2 ----------
function s7a(ctx, t) {
  paper(ctx);
  const z = 1.04 - .03 * tw(t, 20.38, 23.95) + .05 * kick(t, 22.41, .4), sh = shk(t, [[20.38, .2, 10], [22.41, .3, 12]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  // gym building
  ctx.fillStyle = C.ink; ctx.fillRect(1330, 240, 700, 900);
  ctx.fillStyle = C.red; ctx.fillRect(1430, 300, 150, 520); ctx.save(); ctx.translate(1505, 560); ctx.rotate(-PI / 2); TX(ctx, 'GYM', 0, 0, 130, C.cr, { ls: 14 }); ctx.restore();
  ctx.fillStyle = C.cr; ctx.fillRect(1660, 700, 200, 340); ctx.fillStyle = C.ink; ctx.fillRect(1680, 720, 160, 320);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = C.crD; ctx.fillRect(1660 + i * 0, 330 + i * 110, 200, 60); }
  ctx.fillStyle = C.ink; ctx.fillRect(-300, 1000, 2600, 300);
  // rain cloud
  if (t >= 23.0) {
    const k = E.out(seg(t, 23.0, 23.4)); const p0 = 700 + 30 * Math.sin(t);
    ctx.save(); ctx.translate(p0, lerp(-200, 190, k)); ctx.fillStyle = C.ink2; circ(ctx, -90, 10, 70, C.ink2); circ(ctx, 0, -20, 95, C.ink2); circ(ctx, 100, 15, 65, C.ink2); ctx.fillRect(-160, 10, 330, 75);
    ctx.strokeStyle = C.ink2; ctx.lineWidth = 8; for (let i = 0; i < 9; i++) { const ry = ((t * 900 + i * 137) % 520); ctx.beginPath(); ctx.moveTo(-140 + i * 34, 100 + ry); ctx.lineTo(-150 + i * 34, 140 + ry); ctx.stroke(); } ctx.restore();
  }
  // trudging walk: freeze at "but", then slower, stop
  const frozen = t < 20.7; const tt = frozen ? 20.38 : t;
  const speed = lerp(1.3, .4, seg(t, 20.7, 21.9)); const ph = 20.38 * TAU * 1.5 + (tt - 20.38) * TAU * speed;
  const walking = t < 21.9; const sad = tw(t, 20.7, 22.6);
  let p = P({ s: .95, lean: lerp(.04, .32, sad), neck: lerp(-.1, .38, sad), brow: lerp(.35, -.85, sad), mc: lerp(.6, -.7, sad), lid: .3 * sad, look: frozen ? 0 : 0, raise: frozen ? 1 : 0, mo: frozen ? .4 : 0 });
  if (walking) { walk(p, ph, lerp(1, .5, sad), lerp(1, 0, sad)); armSwing(p, ph, lerp(1.2, .3, sad)); }
  else { const st = tw(t, 21.9, 22.3); p.y -= 700; const q = walk(P({}), ph, .5, 0); p.lR = q.lR.map(v => v * (1 - st)); p.lL = q.lL.map(v => v * (1 - st)); p.aR = [.15, .1]; p.aL = [-.05, .1]; p.y += 700; }
  const yb = p.y - 700; p.x = lerp(240, 780, E.out(seg(t, 20.5, 21.95))); ground(p, 1005); p.y += yb;
  if (t >= 21.9) p.look = 1;
  const dropT = 23.2; const bagF = c2 => { rr(c2, -70, 46, 140, 80, 18); c2.fillStyle = C.ink; c2.fill(); c2.fillStyle = C.red; c2.fillRect(-70, 70, 140, 18); };
  if (t >= dropT) { const k = E.bounce(seg(t, dropT, dropT + .4)); const hw = [p.x - 40, p.y - 60]; ctx.save(); ctx.translate(p.x - 50, lerp(p.y + 60, 960, k)); ctx.rotate(.2 * k); rr(ctx, -70, -40, 140, 80, 18); ctx.fillStyle = C.ink; ctx.fill(); ctx.fillStyle = C.red; ctx.fillRect(-70, -16, 140, 18); ctx.restore(); }
  citizen(ctx, p, t, { seed: 10, holdL: t < dropT ? bagF : null, holdBehindL: true });
  if (frozen) { ctx.save(); ctx.globalAlpha = .9; TX(ctx, '!', p.x + 110, p.y - 470, 150, C.red, {}); ctx.restore(); }
  if (t >= 22.41) { const k = slam(t, 22.41, .15, 1.3); ctx.save(); ctx.translate(500, 250); ctx.rotate(-.06); ctx.scale(k, k); TX(ctx, 'WEEK', -90, 0, 220, C.ink, { sh: C.red, so: [10, 10] }); ctx.restore(); }
  if (t >= 22.87) { const k = slam(t, 22.87, .15, 2); ctx.save(); ctx.translate(820, 240); ctx.rotate(-.06 + .3 * (1 - E.out(seg(t, 22.87, 23.1)))); ctx.scale(k, k); TX(ctx, '2', 0, 0, 300, C.red, { sh: C.ink, so: [12, 12] }); ctx.restore(); }
}

// ---------- 7b: falls apart on the couch ----------
function pizza(c2) { c2.save(); c2.translate(0, 40); c2.rotate(-.5); c2.fillStyle = C.crD; c2.beginPath(); c2.moveTo(-40, 0); c2.lineTo(40, 0); c2.lineTo(0, 120); c2.closePath(); c2.fill(); c2.fillStyle = C.red; c2.beginPath(); c2.moveTo(-30, 14); c2.lineTo(30, 14); c2.lineTo(0, 105); c2.closePath(); c2.fill(); c2.fillStyle = C.ink; circ(c2, -6, 40, 8, C.ink); circ(c2, 8, 66, 7, C.ink); c2.fillStyle = C.crD; c2.fillRect(-44, -10, 88, 20); c2.restore(); }
function slumpPose(t, sink = 1, seed = 0) {
  return P({ s: 1, lean: -.32 - .1 * sink, neck: .32 + .04 * Math.sin(t * 1.4 + seed), lR: [1.5, -1.38], lL: [1.4, -1.3], brow: -.8, mc: -.65, lid: .45 + .15 * sink, aL: [.5, 1.0], aR: [.5, .9] });
}
function couchScene(ctx, t, x, y, s, seed, phoneOn = true, col = C.red, dk = C.redD) {
  couch(ctx, x, y, s, col, dk);
  const p = slumpPose(t, 1, seed); p.s = s; p.x = x - 40 * s; p.y = y - 150 * s + 4 * s * Math.sin(t * 2 + seed);
  const ph = c2 => { c2.save(); c2.translate(0, 34); c2.rotate(.3); phone(c2, 56, 100, C.cr); c2.restore(); };
  if (phoneOn) { const hp = headW(p, t); reach(p, 'R', [hp[0] + 120 * s, hp[1] + 130 * s], 1, t); }
  citizen(ctx, p, t, { seed, holdR: phoneOn ? ph : null });
  // cushion arm in front
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -390, -230, 90, 230, 30); ctx.fillStyle = col; ctx.fill(); ctx.restore();
  return p;
}
function fallLetters(ctx, t, str, cx, cy, size, col, t0, tf) {
  ctx.save(); ctx.font = `400 ${size}px "Anton"`; const ws = [...str].map(ch => ctx.measureText(ch).width); const tot = ws.reduce((a, b) => a + b, 0); ctx.restore();
  let x = cx - tot / 2; const k0 = slam(t, t0, .14, 1.2); if (k0 <= 0) return;
  [...str].forEach((ch, i) => {
    const w = ws[i]; const st = tf + H.hash(i * 3.1) * .45; const dt = Math.max(0, t - st);
    const dy = 1900 * dt * dt, dx = (H.hash(i + 9) - .5) * 300 * dt, r = (H.hash(i + 2) - .5) * 6 * dt;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k0, k0); ctx.translate(-cx, -cy);
    TX(ctx, ch, x + w / 2 + dx, cy + dy, size, col, { rot: r, sh: C.red, so: [9, 9] }); ctx.restore(); x += w;
  });
}
function s7b(ctx, t) {
  paper(ctx);
  const z = 1.08 - .05 * tw(t, 23.95, 26.4), sh = shk(t, [[24.98, .25, 8]]);
  cam(ctx, z, 960 - sh[0], 560 - sh[1]);
  ctx.fillStyle = C.ink; ctx.fillRect(-300, 960, 2600, 400);
  ht(ctx, 'htInk', 1500, 300, 380, .5);
  couchScene(ctx, t, 960, 990, 1.0, 11, true);
  // pizza box on floor
  ctx.save(); ctx.translate(1450, 990); ctx.rotate(-.04); ctx.fillStyle = C.cr; ctx.fillRect(-170, -40, 340, 40); ctx.fillStyle = C.crD; ctx.fillRect(-170, -40, 340, 10); ctx.save(); ctx.translate(-170, -40); ctx.rotate(-.5); ctx.fillStyle = C.cr; ctx.fillRect(0, -10, 340, 12); ctx.restore();
  circ(ctx, 40, -40, 0, C.red); ctx.restore();
  fallLetters(ctx, t, 'FALLS APART', 960, 240, 230, C.ink, 24.98, 25.37);
}

// ---------- 8: not alone ----------
function s8(ctx, t) {
  paper(ctx);
  const zk = E.inOut(seg(t, 26.45, 27.2)); const z = lerp(2.6, 1.0, zk) + .04 * kick(t, 26.89, .3);
  cam(ctx, z, lerp(960, 960, zk), lerp(600, 540, zk));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const x = 192 + c * 384, y = 290 + r * 330 + 70, red = (r + c) % 2 === 0;
    ctx.fillStyle = red ? C.crD : C.pap2; ctx.fillRect(x - 192, y - 330 + 30, 384, 330);
    couchScene(ctx, t, x + 10, y, .38, r * 5 + c, true, red ? C.red : C.ink2, red ? C.redD : C.ink);
  }
  if (t >= 26.89) { const k = E.out(seg(t, 26.89, 27.0)); ctx.save(); ctx.translate(960, 560); ctx.rotate(-.05); ctx.fillStyle = C.ink; ctx.fillRect(-1100 * k, -150, 2200 * k, 300); ctx.restore(); }
  SLAM(ctx, t, 26.89, 'NOT ALONE', 960, 560, 250, C.cr, { sh: C.red, so: [12, 12], rot: -.05 });
}

// ---------- 9a: strava 31,000,000+ ----------
function s9a(ctx, t) {
  paper(ctx);
  const z = 1.02 + .02 * tw(t, 27.9, 32.4) + .06 * kick(t, 31.57, .4), sh = shk(t, [[31.57, .3, 12]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  target(ctx, 1330, 560, t * .5, 'rgba(26,21,18,.1)', 1000, 5, 60);
  const pin = E.out(seg(t, 27.9, 28.25));
  ctx.save(); ctx.translate(1330, 560 + 900 * (1 - pin)); ctx.rotate(.1);
  ctx.fillStyle = C.red; rr(ctx, -270, -470, 560, 960, 70); ctx.fill();
  phone(ctx, 540, 940, C.cr);
  ctx.fillStyle = C.red; ctx.fillRect(-232, -380, 464, 130);
  if (t >= 29.17) TX(ctx, 'STRAVA', 0, -315, 96 * slam(t, 29.17, .14, .7), C.cr, { ls: 10 });
  // tiny runner on screen + graph bars
  const ph = t * TAU * 2.2; const rp_ = walk(P({ s: .32, lean: .25, brow: .5, mc: .4 }), ph, 1.4, .2); armSwing(rp_, ph, 1.5); rp_.aR[1] = 1.5; rp_.aL[1] = 1.5; const yb = rp_.y - 700; rp_.x = -20; ground(rp_, 120); rp_.y += yb * .32;
  citizen(ctx, rp_, t, { seed: 30 });
  for (let i = 0; i < 9; i++) { const h = 40 + 90 * Math.abs(Math.sin(i * 1.7 + t * 3)); ctx.fillStyle = i % 2 ? C.ink : C.red; ctx.fillRect(-200 + i * 46, 380 - h, 34, h); }
  ctx.fillStyle = C.ink; ctx.fillRect(-200, 380, 410, 8);
  ctx.restore();
  // counter band
  if (t >= 30.16) {
    const k = E.out(seg(t, 30.16, 30.3)); ctx.save(); ctx.translate(960, 640); ctx.rotate(-.06); ctx.fillStyle = C.ink; ctx.fillRect(-1300 * k, -130, 2600 * k, 260);
    const n = Math.floor(31000000 * E.out(seg(t, 30.2, 31.35))); const done = t >= 31.35;
    TX(ctx, fmt(n) + (done ? '+' : ''), done ? 0 : -25, 0, 230 * (1 + .12 * kick(t, 31.35, .3)), C.cr, { sh: C.red, so: [10, 10] });
    ctx.restore();
  }
  SLAM(ctx, t, 31.57, 'WORKOUTS', 1010, 860, 170, C.red, { sh: C.ink, so: [8, 8], rot: -.06 });
  const amaze = tw(t, 30.2, 30.5);
  const p = P({ s: 1.0, lean: -.05 * amaze, neck: -.1, brow: lerp(.2, -.4, amaze), raise: amaze, mo: amaze * (.5 + .3 * kick(t, 31.35, .4)), mc: .2, look: 1, lR: [.15, -.05], lL: [-.2, -.04], hR: 2 });
  p.x = 330; ground(p, 1100); p.y -= 20 * kick(t, 31.35, .4);
  reach(p, 'R', [lerp(700, 860, E.back(seg(t, 28.0, 28.4))), lerp(520, 420, seg(t, 28.0, 28.4)) - 40 * amaze], 1, t);
  citizen(ctx, p, t, { seed: 12 });
}

// ---------- 9b: activity chart, the drop ----------
const NB = 31, BX = 140, BS = 53, BW = 44, BASE_Y = 1010, DROP = 13;
function barH(i, t) { const grow = E.back(seg(t, 32.45 + i * .025, 32.75 + i * .025)); let h = 520 + 18 * Math.sin(i * 1.3) + 10 * Math.sin(i * 2.9); h -= i * 2.2; if (i === DROP) h = lerp(h, 70, E.in(seg(t, 34.79, 35.12))); if (i > DROP) h *= lerp(1, .96, seg(t, 34.79, 35.5)); return h * grow; }
function s9b(ctx, t) {
  paper(ctx);
  const z = 1.0 + .05 * tw(t, 32.4, 34.6) + .08 * kick(t, 35.12, .5), sh = shk(t, [[35.12, .4, 18]]);
  cam(ctx, z, lerp(960, 900, tw(t, 32.4, 34.6)) - sh[0], 540 - sh[1]);
  ctx.fillStyle = C.ink; ctx.fillRect(-300, BASE_Y, 2600, 400);
  for (let i = 0; i < NB; i++) { const h = barH(i, t); const x = BX + i * BS; ctx.fillStyle = i === DROP && t > 34.79 ? C.ink : C.red; ctx.fillRect(x, BASE_Y - h, BW, h); if (i % 7 === 0) { ctx.fillStyle = C.ink; ctx.fillRect(x, BASE_Y - h, BW, 10); } }
  SLAM(ctx, t, 33.44, 'JANUARY', 400, 200, 170, C.ink, { sh: C.red, so: [8, 8], rot: -.04 });
  // citizen walks across bar tops
  const dx = BX + DROP * BS + BW / 2;
  const xw = lerp(BX + 30, dx, E.inOut(seg(t, 32.9, 34.72)));
  const bi = clamp(Math.round((xw - BX - BW / 2) / BS), 0, NB - 1);
  let gy = BASE_Y - Math.max(barH(bi, t), barH(Math.min(NB - 1, bi + 1), t) * (bi === DROP ? 0 : 1));
  if (t >= 34.79) gy = BASE_Y - barH(DROP, t);
  const walking = t > 32.9 && t < 34.72; const ph = (t - 32.9) * TAU * 1.7;
  const fall = seg(t, 34.79, 35.12), landed = t >= 35.12;
  let p = P({ s: .5, lean: .1, brow: .3, mc: .4, look: .3 });
  if (walking) { walk(p, ph, .9, .2); armSwing(p, ph, 1); }
  if (t >= 34.79 && !landed) MIX(p, { aR: [2.6, .4], aL: [3.6, .3], lR: [.5, -1.0], lL: [-.3, -.6], raise: 1, brow: -.6, mo: .9, mc: 0, look: 0, neck: -.3 });
  if (landed) { const k = kick(t, 35.12, .4); MIX(p, { lR: [1.5, -1.4], lL: [1.4, -1.3], lean: -.2, aR: [2.3, .5], aL: [3.4, .4], raise: 1, brow: -.7, mc: -.6, mo: .3, neck: -.4, sy: 1 - .25 * k, sx: 1 + .2 * k }); }
  const yb = p.y - 700; p.x = xw; ground(p, gy); p.y += yb * .5;
  if (landed) p.y = gy - 150 * .5;
  citizen(ctx, p, t, { seed: 13 });
  if (t >= 34.79) {
    const k = slam(t, 34.79, .15, 1); ctx.save(); ctx.translate(dx, 180); ctx.scale(k, k); ctx.rotate(PI / 2); arrowShape(ctx, 300, 90, C.ink); ctx.restore();
    SLAM(ctx, t, 34.79, 'DROPS', dx + 380, 300, 220, C.red, { sh: C.ink, so: [10, 10], rot: .06 });
  }
}

// ---------- 10: QUITTER'S DAY decree ----------
const QT = 37.14;
function s10(ctx, t) {
  const hit = t >= QT;
  if (!hit) {
    fill(ctx, C.red);
    const z = 1.0 + .06 * tw(t, 36.3, QT, 'in'); cam(ctx, z, 960, 540);
    target(ctx, 960, 560, t * .7, C.redD, 1100, 5, 70);
    TX(ctx, 'THEY CALLED IT', 960, 170, 110, C.cr, { f: '"Oswald"', w: 700, ls: 10, sc: E.out(seg(t, 36.33, 36.5)) });
    const sk = tw(t, 36.55, QT, 'in'); ctx.save(); ctx.globalAlpha = .55 * sk; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(960, 560, 900 * (1.6 - .6 * sk), 330 * (1.6 - .6 * sk), -.12, 0, TAU); ctx.fill(); ctx.restore();
  } else {
    paper(ctx);
    const sh = shk(t, [[QT, .55, 34], [37.68, .25, 10]]); const z = 1.0 + .08 * kick(t, QT, .6) + .05 * seg(t, QT, 38.4);
    cam(ctx, z, 960 - sh[0], 540 - sh[1]);
    ht(ctx, 'htInk', 960, 520, 900, .08);
    // splats
    const R = H.rng(77); for (let i = 0; i < 26; i++) { const a = R() * TAU, d = 640 + R() * 380, r = 6 + R() * 26; const k = E.out(seg(t, QT, QT + .12)); circ(ctx, 960 + Math.cos(a) * d * k, 500 + Math.sin(a) * d * .55 * k, r, C.red); }
    const sc = 1 + 2.6 * (1 - E.in(seg(t, QT - .001, QT + .09))) + .03 * kick(t, 37.68, .25);
    stamp(ctx, [{ s: 'MINISTRY OF RESOLUTIONS', size: 44, y: -195, f: '"Oswald"', w: 700, ls: 12 }, { s: "QUITTER'S DAY", size: 310, y: 10, maxW: 1180 }, { s: 'OFFICIAL DECREE', size: 44, y: 205, f: '"Oswald"', w: 700, ls: 12 }], 960, 470, -.1, sc * .98, C.red, { w: 1320, h: 560, gx: 0, grunge: .16 });
  }
  // citizen (in front)
  const fl = hit ? kick(t, QT, .5) : 0; const sk = tw(t, 36.55, QT, 'in');
  const pk = tw(t, 37.6, 37.95); const p = hit ? P({ s: .75, flip: -1, aR: [lerp(2.4 - .5 * fl, 1.0, pk), lerp(1.3, 1.9, pk)], aL: [lerp(3.4, 1.1, pk), lerp(1.2, 2.0, pk)], lean: .15 * fl, neck: .2 * fl, brow: -.7, raise: 1, mo: .6 * (1 - fl * .5) + .2, mc: -.4, sy: 1 - .28 * fl, sx: 1 + .18 * fl, sweat: 1, lid: .0, look: -.5, lR: [.3, -.3], lL: [-.3, -.2] })
    : P({ s: .75, aR: [.3, .5], aL: [-.2, .5], neck: -.5 * sk, brow: -.5, raise: sk, mo: .3 * sk, mc: -.3, sweat: sk, look: 0, lean: -.1 * sk });
  p.x = 1550; ground(p, 1085);
  citizen(ctx, p, t, { seed: 14 });
}

// ---------- 11: mid-January, year after year ----------
const PAGES = [[38.84, 2019], [41.15, 2020], [41.47, 2021], [41.85, 2022], [42.15, 2023]];
function calPage(ctx, t, t0, yr, x, y, rot) {
  const k = slam(t, t0, .14, .8); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.fillStyle = C.ink; ctx.fillRect(-370, -300, 760, 640);
  ctx.fillStyle = C.cr; ctx.fillRect(-390, -320, 760, 640); ctx.fillStyle = C.ink; ctx.fillRect(-390, -320, 760, 120);
  TX(ctx, 'JANUARY ' + yr, -10, -262, 80, C.cr, { ls: 6 });
  ctx.font = '600 34px "Oswald"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let d = 0; d < 31; d++) { const c = d % 7, r = Math.floor(d / 7); const cx = -340 + c * 104 + 40, cy = -150 + r * 98; ctx.fillStyle = d === 14 ? C.red : C.ink; ctx.fillText(String(d + 1), cx, cy); }
  // circle around 15
  const ck = E.out(seg(t, t0 + .1, t0 + .45)); if (ck > 0) { const cx = -340 + 0 * 104 + 40, cy = -150 + 2 * 98; ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(cx, cy, 66, 48, -.2, -1.2, -1.2 + TAU * 1.08 * ck); ctx.stroke(); }
  ctx.restore();
}
function s11(ctx, t) {
  paper(ctx);
  const sh = shk(t, PAGES.map(p => [p[0], .2, 8])); const z = 1.0 + .02 * BEAT(t, PAGES.map(p => p[0]), .25) + .04 * kick(t, 39.93, .4);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  band(ctx, 960, 540, .5, 3000, 300, 'rgba(201,38,27,.18)');
  PAGES.forEach(([t0, yr], i) => calPage(ctx, t, t0, yr, 1280 - i * 26, 430 + i * 30, -.05 + i * .035 * (i % 2 ? -1 : 1)));
  // top page circle position
  let top = 0; PAGES.forEach((p, i) => { if (t >= p[0]) top = i; });
  const tp = PAGES[top]; const rot = -.05 + top * .035 * (top % 2 ? -1 : 1); const lc = rp(-300, 46, rot); const target = [1280 - top * 26 + lc[0], 430 + top * 30 + lc[1]];
  const p = P({ s: 1.0, hR: 2, brow: -.35, mc: -.35, lid: .25, look: .6, lR: [.15, -.05], lL: [-.18, -.04], aL: [-.1, .3], neck: .05 * Math.sin(t * 6) * tw(t, 41.1, 42.2) });
  p.x = 360; ground(p, 1090);
  const pr = E.back(seg(t, 38.95, 39.3)); const pt = [lerp(560, target[0] - 30, pr), lerp(700, target[1] + 40, pr)];
  reach(p, 'R', pt, 1, t);
  const stick = c2 => { c2.fillStyle = C.ink; c2.fillRect(-5, 20, 10, 0); };
  citizen(ctx, p, t, { seed: 15, holdR: stick });
  SLAM(ctx, t, 39.93, 'MID-JANUARY', 700, 930, 200, C.red, { sh: C.ink, so: [10, 10], rot: -.05 });
}

// ---------- 12: why? ----------
function s12(ctx, t) {
  paper(ctx);
  const z = 1.02 + .06 * kick(t, 42.99, .5), sh = shk(t, [[42.99, .3, 12]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  ht(ctx, 'htRed', 1380, 520, 560, .6);
  if (t >= 42.84) { const k = E.elastic(seg(t, 42.84, 43.6)); TX(ctx, '?', 1380, 560, 980 * k, C.red, { rot: .12 * Math.sin(t * 2.4), sh: C.ink, so: [24, 24] }); }
  const sc = Math.sin(t * 30) * 12;
  const p = P({ s: 1.12, flip: -1, brow: -.45, raise: .7, mc: -.3, look: -1, neck: .12 + .04 * Math.sin(t * 3), lean: .03, aL: [.95, -1.2], hL: 1, lR: [.12, -.04], lL: [-.15, -.04] });
  p.x = 1060; ground(p, 1090);
  const hp = headW(p, t); reach(p, 'R', [hp[0] + 70 + sc, hp[1] - 60 * 1.12], 1, t);
  citizen(ctx, p, t, { seed: 16 });
  SLAM(ctx, t, 42.99, 'WHY?', 430, 330, 330, C.ink, { sh: C.red, so: [14, 14], rot: -.07, amt: 1.6 });
}

// ---------- 13: start strong, quit, predictable ----------
const RX0 = 120, RY0 = 1000, RX1 = 1320, RY1 = 400; const RANG = Math.atan2(RY1 - RY0, RX1 - RX0);
function ramp(ctx, ox, col = C.red) { poly(ctx, [[RX0 + ox, RY0], [RX1 + ox, RY1], [RX1 + ox, 1300], [RX0 + ox, 1300]], col); }
function rampFig(t, ox, s, seed, tt) {
  // tt: local cycle time 0..2.9 (march up 0-1.95, quit 1.95-2.1, slide 2.1-2.7)
  let p; const u = tw(tt, 0, 1.95, 'lin') * .92 + .04;
  if (tt < 2.1) { const ph = tt * TAU * 1.6; p = walk(P({ s, lean: .22, neck: -.1, brow: .5, mc: .5, teeth: 1 }), tt < 1.95 ? ph : 1.95 * TAU * 1.6, tt < 1.95 ? 1 : 0, .6); armSwing(p, ph, tt < 1.95 ? 1.2 : 0); const yb = p.y - 700; const x = RX0 + ox + u * (RX1 - RX0); p.x = x; ground(p, RY0 + (x - RX0 - ox) * Math.tan(RANG) + 10); p.y += yb * s; if (tt >= 1.95) MIX(p, { brow: -.7, mc: -.6, lean: lerp(.22, -.1, seg(tt, 1.95, 2.1)), raise: 1, mo: .4 }); }
  else { const v = E.in(seg(tt, 2.1, 2.7)); const uu = lerp(.96, .04, v); const x = RX0 + ox + uu * (RX1 - RX0); p = P({ s, rot: RANG, lR: [1.55, -.1], lL: [1.45, -.15], lean: -.35, aR: [2.4, .3], aL: [3.4, .3], brow: -.8, mc: -.5, mo: .5, raise: 1, neck: -.1 }); p.x = x; p.y = RY0 + (x - RX0 - ox) * Math.tan(RANG) - 40 * s; if (tt > 2.7) MIX(p, { rot: lerp(RANG, 0, seg(tt, 2.7, 2.85)), lean: -.5, aR: [.6, .4], aL: [-.4, .4], mo: 0, lid: .5, raise: 0 }); }
  return p;
}
function s13(ctx, t) {
  paper(ctx);
  const pull = E.inOut(seg(t, 47.86, 48.7)); const z = lerp(1.0, .42, pull) + .05 * kick(t, 46.99, .4);
  const sh = shk(t, [[46.99, .3, 14], [47.6, .25, 10]]);
  cam(ctx, z, lerp(820, 760, pull) - sh[0], lerp(600, 640, pull) - sh[1]);
  const per = RX1 - RX0 + 160;
  for (let k = -4; k <= 4; k++) {
    const ox = k * per; if (k !== 0 && pull <= 0) continue; ramp(ctx, ox, k === 0 ? C.red : (k % 2 ? C.ink : C.redD));
    if (pull > 0 && k !== 0) TX(ctx, 'JAN', RX0 + ox + 220, RY0 + 120, 110, C.cr, {});
    if (k !== 0 && pull > 0) { const tt = ((t - 44.9 + Math.abs(k) * .7) % 3.3); citizen(ctx, rampFig(t, ox, .7, k, tt), t, { seed: 40 + k }); }
  }
  ctx.fillStyle = C.ink; ctx.fillRect(-4000, RY0 + 180, 8000, 2000);
  const tt = t - 44.9 < 2.95 ? (t - 45.05) : Math.min(2.9, (t - 45.05));
  const p = rampFig(t, 0, .7, 0, clamp(t - 45.04, 0, 3.0));
  citizen(ctx, p, t, { seed: 17 });
  ctx.setTransform(ctx.getTransform());
  ctx.restore(); ctx.save();
  SLAM(ctx, t, 45.49, 'START', 420, 280, 230, C.ink, { sh: C.red, so: [10, 10], rot: -.06 });
  if (t < 47.86) SLAM(ctx, t, 46.01, 'STRONG', 470, 500, 170, C.red, { sh: C.ink, so: [8, 8], rot: -.06 });
  if (t < 47.86) SLAM(ctx, t, 46.99, 'QUIT', 1560, 230, 280, C.ink, { sh: C.red, so: [12, 12], rot: .06, amt: 1.8 });
  if (t >= 47.86) { const k = E.out(seg(t, 47.86, 47.98)); ctx.fillStyle = C.ink; ctx.save(); ctx.translate(960, 900); ctx.rotate(-.03); ctx.fillRect(-1100 * k, -120, 2200 * k, 240); ctx.restore(); }
  SLAM(ctx, t, 47.86, 'PREDICTABLE', 960, 900, 200, C.cr, { sh: C.red, so: [10, 10], rot: -.03, maxW: 1600 });
}

// ---------- 14: not lazy ----------
function s14(ctx, t) {
  paper(ctx);
  const z = 1.02 + .07 * kick(t, 50.89, .45) + .05 * kick(t, 51.15, .3), sh = shk(t, [[50.89, .35, 18], [51.15, .25, 12]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  band(ctx, 960, 620, -.25, 3000, 380, C.ink);
  patFill(ctx, 'dotCr', () => { ctx.save(); ctx.translate(960, 620); ctx.rotate(-.25); ctx.beginPath(); ctx.rect(-1500, -190, 3000, 120); ctx.restore(); });
  SLAM(ctx, t, 49.97, 'NOT', 420, 220, 220, C.red, { sh: C.ink, so: [10, 10], rot: -.08 });
  if (t >= 50.89) stamp(ctx, [{ s: 'LAZY', size: 330, y: 0 }], 700, 620, -.1, .72 * (1 + 1.4 * (1 - E.out(seg(t, 50.89, 51.0)))), C.cr, { w: 820, h: 400, gx: 300 });
  if (t >= 51.15) { const k = E.out(seg(t, 51.15, 51.27)); ctx.save(); ctx.translate(700, 620); ctx.rotate(-.42); ctx.fillStyle = C.red; ctx.fillRect(-400, -40, 800 * k, 80); ctx.restore(); }
  const wag = Math.sin(t * 18);
  const p = P({ s: 1.12, flip: -1, aR: [1.0 + .1 * wag, 2.2 + .25 * wag], hR: 2, aL: [-.3, 1.4], brow: .7, mc: -.3, look: -.2, neck: .08 * wag, lean: .04, lR: [.15, -.04], lL: [-.16, -.04] });
  p.x = 1420; ground(p, 1090);
  citizen(ctx, p, t, { seed: 18 });
}

// ---------- 15a: two forces in your brain ----------
function brain(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(0, 0, r, PI / 2, PI * 1.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, r, -PI / 2, PI / 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = C.cr; ctx.lineWidth = r * .07; ctx.lineCap = 'round';
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.arc(0, 0, r * i / 4, PI * .6, PI * 1.4); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * i / 4, -PI * .4, PI * .4); ctx.stroke(); }
  ctx.fillStyle = C.cr; ctx.fillRect(-r * .03, -r, r * .06, r * 2);
  ctx.restore();
}
function s15a(ctx, t) {
  paper(ctx);
  const z = 1.0 + .04 * tw(t, 51.5, 54) + .05 * kick(t, 53.62, .4), sh = shk(t, [[52.49, .2, 8], [53.62, .3, 12]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  target(ctx, 1260, 380, t * .6, 'rgba(201,38,27,.7)', 1000, 5, 60);
  const p = P({ s: 2.3, flip: -1, brow: -.3, raise: .5, look: -.5, mc: 0, neck: -.18, aR: [.2, .3], aL: [-.1, .3] });
  p.x = 1320; p.y = 1240;
  const hp = headW(p, t);
  const bk = E.back(seg(t, 53.62, 53.95));
  if (bk > 0) { ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.setLineDash([22, 18]); ctx.beginPath(); ctx.moveTo(hp[0], hp[1] - 200); ctx.lineTo(hp[0] + 40, hp[1] - 350 * bk); ctx.stroke(); ctx.restore(); brain(ctx, hp[0] + 40, hp[1] - 470 * bk + 40, 190 * bk, .1 * Math.sin(t * 2)); }
  citizen(ctx, p, t, { seed: 19 });
  SLAM(ctx, t, 52.49, 'TWO', 400, 300, 330, C.ink, { sh: C.red, so: [14, 14], rot: -.06 });
  SLAM(ctx, t, 52.73, 'FORCES', 470, 600, 230, C.red, { sh: C.ink, so: [10, 10], rot: -.06 });
}

// ---------- 15b: tug of war ----------
function s15b(ctx, t) {
  paper(ctx);
  const ts = 55.18, tq = 56.97;
  const z = 1.02 + .05 * kick(t, ts, .4) + .06 * kick(t, tq, .4), sh = shk(t, [[ts, .3, 12], [tq, .35, 16]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  ht(ctx, 'htRed', 300, 520, 500, .5); ht(ctx, 'htInk', 1620, 520, 500, .35);
  const ps = E.out(seg(t, ts, ts + .3)), pq = E.out(seg(t, tq, tq + .3));
  const tug = (ps > 0 ? Math.sin((t - ts) * 9) * 14 * (1 - pq * .3) : 0);
  const shift = -110 * ps + 160 * pq + tug * (pq > 0 ? -1 : 1);
  const str = pq * .15 + ps * .05;
  const p = P({ s: 1.0, lean: -.32 * ps + .5 * pq * 0, sx: 1 + str, sy: 1 - str * .5, brow: lerp(-.3, .85, Math.max(ps, pq)), mc: -.4, teeth: 1, raise: ps > 0 && pq === 0 ? .6 : 0, look: pq > 0 ? 1 : -1, lR: [.35, -.1], lL: [-.4, -.05] });
  p.x = 960 + shift; ground(p, 1040);
  const handY = 520;
  // ropes & arrows
  const lx = lerp(-700, 520, ps), rx = lerp(2600, 1400, pq);
  if (ps > 0) reach(p, 'L', [lerp(p.x - 120, p.x - 330, ps), handY], -1, t); else p.aL = [-.3, .5];
  if (pq > 0) reach(p, 'R', [lerp(p.x + 120, p.x + 330, pq), handY], 1, t); else p.aR = [.3, .5];
  const hL = handW(p, 'L', t), hR = handW(p, 'R', t);
  if (ps > 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(hL[0], hL[1]); ctx.lineTo(lx, handY); ctx.stroke(); }
  if (pq > 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(hR[0], hR[1]); ctx.lineTo(rx, handY); ctx.stroke(); }
  if (ps > 0) { ctx.save(); ctx.translate(lx, handY); ctx.scale(-1, 1); arrowShape(ctx, 620, 190, C.red); ctx.restore(); TX(ctx, 'START', lx - 260, handY, 150, C.cr, { maxW: 380 }); }
  if (pq > 0) { ctx.save(); ctx.translate(rx, handY); arrowShape(ctx, 620, 190, C.ink); ctx.restore(); TX(ctx, 'QUIT', rx + 250, handY, 150, C.cr, { maxW: 380 }); }
  citizen(ctx, p, t, { seed: 20 });
  if (ps <= 0) { const k = E.back(seg(t, 54.04, 54.4)); if (k > 0) { const hp = headW(p, t); brain(ctx, hp[0], hp[1] - 260, 110 * k, Math.sin(t * 3) * .1); } }
}

// ---------- 16: grab the controls ----------
const LV = [[1200, 800, C.red], [1330, 800, C.ink]];
function s16(ctx, t) {
  paper(ctx);
  const ta = 60.85, tb = 59.16;
  const z = 1.0 + .03 * tw(t, 57.8, 62.3) + .08 * kick(t, ta, .5), sh = shk(t, [[ta, .4, 20], [tb, .2, 8]]);
  cam(ctx, z, 960 - sh[0], 540 - sh[1]);
  const spd = t < ta ? .4 : 2.2; const gr = (t - 57.8) * spd + (t > ta ? (ta - 57.8) * (.4 - 2.2) : 0);
  gear(ctx, 330, 300, 230, 12, gr, C.ink); gear(ctx, 650, 120, 140, 9, -gr * 1.6 + .2, C.red); gear(ctx, 1080, 160, 150, 10, -gr * 1.3, C.red);
  // gauge
  ctx.save(); ctx.translate(1580, 330); circ(ctx, 0, 0, 200, C.ink); circ(ctx, 0, 0, 175, C.cr);
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 175, -PI * .2, 0); ctx.closePath(); ctx.fill(); circ(ctx, 0, 0, 130, C.cr);
  for (let i = 0; i <= 8; i++) { const a = PI + i * PI / 8; band(ctx, Math.cos(a) * 150, Math.sin(a) * 150, a + PI / 2, 10, 34, C.ink); }
  const na = lerp(PI * 1.15, PI * 1.95, E.elastic(seg(t, ta, ta + .9))) + .03 * Math.sin(t * 20); band(ctx, Math.cos(na) * 70, Math.sin(na) * 70, na + PI / 2, 14, 150, C.ink); circ(ctx, 0, 0, 22, C.red);
  ctx.restore();
  // levers
  const pullK = E.back(seg(t, ta - .05, ta + .2));
  const knobs = LV.map(([x, y], i) => { const a = lerp(.45, -.55, pullK) + (t > 59.92 && t < ta ? -.12 * Math.sin((t - 59.92) * 9) : 0); return [x + Math.sin(a) * 200, y - Math.cos(a) * 200, a]; });
  LV.forEach(([x, y, col], i) => { const [kx, ky] = knobs[i]; ctx.strokeStyle = C.ink2; ctx.lineWidth = 24; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(kx, ky); ctx.stroke(); });
  // citizen
  const grab = E.out(seg(t, tb - .25, tb));
  const p = P({ s: 1.0, lean: lerp(.05, .28, grab) - .2 * pullK, neck: lerp(-.05, -.1, grab), brow: lerp(-.2, .6, grab), mc: lerp(.1, .6, pullK + .2 * grab), teeth: grab, look: .6, lR: [.25, -.08], lL: [-.3, -.04], aR: [.9, 1.8], aL: [.8, 1.9] });
  p.x = 960; ground(p, 1010);
  if (grab > 0) { const iR = IK(p, 'R', [knobs[1][0], knobs[1][1] - 10], 1, t), iL = IK(p, 'L', [knobs[0][0], knobs[0][1] - 10], 1, t); p.aR = [lerp(.9, iR[0], grab), lerp(1.8, iR[1], grab)]; p.aL = [lerp(.8, iL[0], grab), lerp(1.9, iL[1], grab)]; }
  citizen(ctx, p, t, { seed: 21 });
  knobs.forEach(([kx, ky], i) => { circ(ctx, kx, ky, 46, LV[i][2]); ring(ctx, kx, ky, 46, 8, C.ink); });
  // console
  poly(ctx, [[1080, 800], [1500, 800], [1580, 1100], [1000, 1100]], C.ink);
  ctx.fillStyle = C.red; ctx.fillRect(1090, 880, 180, 70); ctx.fillStyle = C.cr; ctx.fillRect(1290, 880, 180, 70);
  TX(ctx, 'START', 1180, 915, 50, C.cr, { ls: 4 }); TX(ctx, 'QUIT', 1380, 915, 50, C.ink, { ls: 4 });
  if (t >= tb && t < ta) SLAM(ctx, t, tb, 'BOTH', 380, 760, 260, C.red, { sh: C.ink, so: [12, 12], rot: -.06 });
  SLAM(ctx, t, ta, 'ADVANTAGE', 470, 640, 200, C.ink, { sh: C.red, so: [10, 10], rot: -.06, maxW: 820 });
  if (t >= ta) for (let i = 0; i < 8; i++) burst(ctx, 1270, 560, t, ta + i * .001, i % 2 ? C.red : C.ink, 10, 320, .8);
}

// ---------- 17: start (cliffhanger) ----------
function s17(ctx, t) {
  paper(ctx);
  const z = 1.0 + .2 * E.inOut(seg(t, 62.4, 65.4)) + .06 * kick(t, 62.63, .5), sh = shk(t, [[62.63, .4, 18]]);
  cam(ctx, z, lerp(960, 1080, seg(t, 62.4, 65.4)) - sh[0], 540 - sh[1]);
  band(ctx, 960, 900, -.3, 3400, 220, C.ink); target(ctx, 1180, 500, t * .7, C.red, 1000, 5, 60);
  ht(ctx, 'htRed', 1180, 500, 700); circ(ctx, 1180, 500, 260, C.red);
  const p = KEY(t, [[62.3, { aR: [1.0, 1.7], aL: [.9, 1.8], lean: .1, brow: .5, mc: .2 }], [63.1, { aR: [1.1, 1.6], aL: [.9, 1.8], lean: .12, brow: .6, mc: .3 }], [63.42, { aR: [2.95, .1], aL: [-.4, .7], lean: -.05, brow: .6, mc: .7, teeth: 1, neck: -.25 }, 'back'], [65.4, { aR: [3.0, .05], aL: [-.45, .7], lean: -.06, brow: .6, mc: .7, teeth: 1, neck: -.28 }]]);
  MIX(p, { s: 1.08, lR: [.45, -.12], lL: [-.35, -.05], look: .5 }); p.x = 470; ground(p, 1110);
  citizen(ctx, p, t, { seed: 22 });
  SLAM(ctx, t, 62.63, 'START', 1230, 560, 400, C.cr, { sh: C.ink, so: [18, 18], rot: -.06, amt: 2 });
  if (t >= 63.32) TX(ctx, 'FORCE Nº1', 1230, 270, 80, C.ink, { f: '"Oswald"', w: 700, ls: 14, sc: E.back(seg(t, 63.32, 63.55)), rot: -.06 });
}

const SHOTS = [[0, s0], [3.0, s1], [5.85, s2], [8.35, s3], [9.65, s4], [13.0, s5], [15.8, s6a], [17.3, s6b], [18.7, s6c], [20.35, s7a], [23.95, s7b], [26.38, s8], [27.9, s9a], [32.4, s9b], [36.3, s10], [38.35, s11], [42.8, s12], [44.88, s13], [49.7, s14], [51.5, s15a], [54.0, s15b], [57.8, s16], [62.3, s17]];
const WIPE = new Set([3.0, 5.85, 9.65, 13.0, 20.35, 27.9, 36.3, 38.35, 44.88, 51.5, 57.8, 62.3]);

window.STYLE = {
  name: 'Constructivist Poster',
  fonts: ['400 100px "Anton"', '600 40px "Oswald"', '700 40px "Oswald"'],
  setup: async (H) => { await buildTextures(H); },
  draw(ctx, t, H) {
    let si = 0; for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i][0]) si = i;
    const [t0, f] = SHOTS[si];
    ctx.save(); f(ctx, t); ctx.restore();
    // whip slab on cuts
    if (WIPE.has(t0) && t - t0 < .12) { const k = (t - t0) / .12; ctx.save(); ctx.translate(lerp(-400, 2400, k), 540); ctx.rotate(-.35); ctx.fillStyle = si % 2 ? C.red : C.ink; ctx.fillRect(-500, -1400, 700, 2800); ctx.restore(); }
    finish(ctx);
  },
  thumb(ctx, H) { thumbDraw(ctx, H); },
  sfx: [[.42, 'whoosh'], [1.75, 'thud'], [3.06, 'swish'], [3.36, 'pop'], [4.76, 'impact'], [5.87, 'swish'], [7.19, 'thud'], [7.66, 'thud'], [8.37, 'buzz'], [9.07, 'impact'], [10.22, 'swish'], [11.6, 'ding'], [12.2, 'whoosh'], [13.06, 'swish'], [13.74, 'tick'], [14.41, 'tick'], [15.09, 'thud'], [16.28, 'ding'], [17.4, 'pop'], [17.85, 'pop'], [19.06, 'impact'], [20.38, 'scratch'], [22.41, 'thud'], [23.2, 'thud'], [24.98, 'thud'], [25.4, 'slidedown'], [26.89, 'impact'], [27.94, 'whoosh'], [30.16, 'typekey'], [31.35, 'cash'], [34.79, 'slidedown'], [35.12, 'thud'], [36.4, 'riser'], [37.14, 'impact'], [38.84, 'paper'], [39.93, 'thud'], [41.15, 'paper'], [41.85, 'paper'], [42.99, 'boing'], [45.49, 'whoosh'], [46.99, 'scratch'], [47.2, 'slidedown'], [47.86, 'thud'], [49.97, 'pop'], [50.89, 'thud'], [51.15, 'buzz'], [52.49, 'whoosh'], [53.62, 'pop'], [55.18, 'whoosh'], [56.97, 'whoosh'], [59.16, 'click'], [60.85, 'impact'], [62.35, 'riser'], [62.63, 'impact']],
  fps: 30,
};

function thumbDraw(ctx, H) {
  const t = 2.0;
  ctx.save();
  paper(ctx);
  band(ctx, 960, 760, -.42, 3400, 260, C.ink);
  ht(ctx, 'htRed', 1700, 250, 520); circ(ctx, 1700, 250, 250, C.red);
  target(ctx, 1700, 250, .4, 'rgba(26,21,18,.18)', 700, 3, 30);
  const p = P({ s: 1.75, flip: -1, aR: [2.0, 1.7], aL: [2.9, 1.2], lean: -.12, neck: .05, brow: -.75, raise: 1, mo: .85, mc: -.2, sweat: 1, look: 0, lR: [.2, -.1], lL: [-.25, -.05] });
  p.x = 1500; p.y = 1000;
  citizen(ctx, p, t, { seed: 99 });
  stamp(ctx, [{ s: "QUITTER'S", size: 330, y: -150, maxW: 1080 }, { s: 'DAY', size: 330, y: 190 }], 640, 520, -.12, .92, C.red, { w: 1180, h: 760, grunge: .18, gx: 40 });
  ctx.restore();
  finish(ctx);
}
