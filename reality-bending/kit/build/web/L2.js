// CHAPTER III (pendulums), IV (the mirror), V (outer intention)
const swingT = (t, amp, per = 2.6, ph = 0) => amp * Math.sin(TAU * t / per + ph);
function trailOf(PV, L, angFn, t, n = 36, dt = .02) { const o = []; for (let i = 0; i < n; i++) { const a = angFn(t - i * dt); o.push([PV[0] + Math.sin(a) * L, PV[1] + Math.cos(a) * L]); } return o; }

SC.c3_1 = (c, t, D) => {
  const tth = w('thinking', 0, 1), tp = w('pendulum', 0, 8), PV = [960, 170], R = rng(21);
  let align = 0; for (let k = 0; k < 4; k++) align = Math.max(align, .25 * (k + 1) * ap(t, w('same', k, 2 + k) - .1, .6));
  const form = io(t, tp - .2, 1.2);
  for (let i = 0; i < 46; i++) {
    const x = 220 + R() * 1480, y = 620 + R() * 300, a0 = R() * TAU, aT = Math.atan2(PV[1] - y, PV[0] - x), a = a0 + (((aT - a0 + Math.PI * 3) % TAU) - Math.PI) * align;
    star(c, x, y, ap(t, i * .02, .4) * .9, 2.2, ICE);
    const L = 60 + 380 * align * align; gl(c, [[x, y], [x + Math.cos(a) * L, y + Math.sin(a) * L]], ap(t, tth + i * .01, .5), DIM, .9, .35 * (1 - form * .7));
    if (form > 0) gl(c, [[x, y], PV], form, '200,160,255', .7, .25);
  }
  const ang = t => swingT(t, .45 * form); const tr = trailOf(PV, 420 * form, ang, t);
  if (form > 0) pendulum(c, PV, 420 * form, ang(t), form, { trail: tr, r: 18 });
};
SC.c3_2 = (c, t, D) => {
  const PV = [960, 140], cues = ['companies', 'parties', 'movements', 'fandoms', 'crazes', 'pileons'], bobs = ['hex', 'flag', 'arrowUp', 'heart', 'swirl', 'bolt'];
  const big = 1 - io(t, w('companies', 0, 4) - .3, .9) * .75, to = w('organism', 0, 2);
  const ang = u => swingT(u, .4); const b = pendulum(c, PV, 360 * big + 60, ang(t), ap(t, 0, .6) * Math.max(.25, big), { trail: trailOf(PV, 360 * big + 60, ang, t), r: 20 * big + 6 });
  if (t > to && big > .3) for (let k = 0; k < 3; k++) ring(c, b[0], b[1], 30 + k * 18 + 6 * Math.sin(t * 3 + k), ap(t, to, .6) * big, VIO, .5);
  gl(c, circlePts(960, -340, 640, 60, Math.PI * .22, Math.PI * .78).map(p => [p[0], p[1] + 400]), io(t, w('companies', 0, 4) - .5, 1), ICE, 1, .35);
  const tf = w('feed', 0, 14), th = w('harder', 0, 16);
  cues.forEach((cw, i) => {
    const p = ap(t, w(cw, 0, 5 + i * .6) - .15, .6); if (p <= 0) return;
    const x = 440 + i * 208, piv = [x, 160 + 40 * Math.cos((x - 960) / 640 * 1.2) - 40], amp = (.3 + .06 * i) * (i === 2 ? 1 + 1.1 * io(t, th - .4, 1.2) : 1);
    const an = u => swingT(u, amp, 2.2 + i * .23, i); pendulum(c, piv, 300, an(t), p, { bob: bobs[i], r: 13, trail: trailOf(piv, 300, an, t, 20) });
    if (i === 2 && t > tf - .3) { const bb = [piv[0] + Math.sin(an(t)) * 300, piv[1] + Math.cos(an(t)) * 300]; for (let k = 0; k < 14; k++) { const u = ((t - tf) * .7 + k / 14) % 1, sx = 700 + (k * 97) % 560; star(c, lerp(sx, bb[0], u), lerp(980, bb[1], u), .8 * (1 - u) * ap(t, tf - .3, .4), 1.8, ICE); } }
  });
};
SC.c3_3 = (c, t, D) => {
  const PV = [960, 110], te = w('energy', 0, 1), tch = w('cheering', 0, 6.5), tra = w('raging', 0, 8), trh = w('rhythm', 0, 11), tpay = w('paying', 0, 12.5);
  const glow = 1 + .5 * ap(t, tch, 1) + .6 * ap(t, tra, 1); const ang = u => swingT(u, .38);
  const b = pendulum(c, PV, 430, ang(t), 1, { trail: trailOf(PV, 430, ang, t), r: 16 * glow });
  G(c, b[0], b[1], 120 * glow, '255,200,130', .25 * glow);
  const sync = io(t, trh - .3, 1.2), N = [960 + Math.sin(ang(t - .25)) * 260 * sync, 860], drain = ap(t, tpay - .2, 2);
  node(c, N[0], N[1], 1 - .55 * drain, .9 - .25 * drain);
  gl(c, [N, b], ap(t, te - .2, .8), DIM, .8, .35);
  const stream = (t0, col, side) => { if (t < t0) return; for (let k = 0; k < 16; k++) { const u = ((t - t0) * .9 + k / 16) % 1, x = lerp(N[0] + side * 30, b[0], u) + side * Math.sin(u * Math.PI) * 120; star(c, x, lerp(N[1], b[1], u), .9 * (1 - u * .5) * ap(t, t0, .4), 2, col); } };
  stream(tch - .2, WARM, -1); stream(tra - .2, RED, 1);
  ['love', 'hate'].forEach((cw, i) => glyph(c, i ? 'bolt' : 'heart', 700 + i * 520, 620, .55, ap(t, w(cw, 0, 3 + i) - .1, .5), i ? RED : WARM, 1.6, 1 - ap(t, tch - .5, .6) * .8));
};
SC.c3_4 = (c, t, D) => {
  const th = w('hook', 0, .3), tb = w('bite', 0, 9.5), tl = w('line', 0, 11), land = io(t, th - .3, 1.4);
  const yank = io(t, tl - .4, .6), hy = lerp(-120, 470, land) - 60 * yank;
  gl(c, [[960, 0], [960, hy - 80]], 1, '220,230,255', 1.3, .8); glyph(c, 'hook', 960, hy, 1.2, 1, '230,235,255', 1.8);
  const bait = [['fear', 'eye'], ['guilt', 'cross'], ['outrage', 'bolt']];
  bait.forEach(([cw, g], i) => { const p = ap(t, w(cw, 0, 1 + i) - .1, .5) * (1 - ap(t, tb - .3, .5)); const a = -Math.PI / 2 + (i - 1) * .9 + .1 * Math.sin(t * 1.5 + i); const x = 960 + Math.cos(a + Math.PI) * 0 + (i - 1) * 260, y = hy + 40 + (i === 1 ? 120 : 30); glyph(c, g, x, y, .6, p, '255,130,145', 1.8); G(c, x, y, 90, RED, .35 * p); });
  ['have', 'how', 'act'].forEach((cw, i) => { const t0 = w(cw, 0, 4 + i * 1.5); if (t < t0 - .1) return; const u = clamp((t - t0) / 1.4); ring(c, 960, hy + 30, 50 + u * 360, 1, RED, .6 * (1 - u), 2); });
  const rise = io(t, tb - .5, .7), N = [960, lerp(900, hy + 52, rise) - 60 * yank];
  node(c, N[0], N[1], 1, .85, rise > .9 ? '255,190,170' : WARM);
  if (yank > 0) for (let k = 0; k < 6; k++) gl(c, [[960 + (k - 2.5) * 22, N[1] + 50], [960 + (k - 2.5) * 30, N[1] + 100 + 30 * yank]], yank, RED, 1, .4);
};
SC.c3_5 = (c, t, D) => {
  const ti = w('induced', 0, 3), tpn = w('panic', 0, 6.5), ttu = w('tuning', 0, 10), tdr = w('drift', 0, 13), tr0 = w('react', 0, 20), tr1 = w('react', 1, 22), tsp = w('spiral', 0, 24);
  const fun = io(t, ti - .5, 1.6), C0 = [960, 300];
  for (let k = 0; k < 11; k++) { const u = k / 10, r = lerp(620, 50, Math.pow(u, .8)), y = C0[1] + 40 + u * 560; ell(c, 960, y, r, r * .22, clamp(fun * 1.6 - u * .6), k > 6 ? '255,130,150' : DIM, .5 - u * .2, 1.2, t * (.2 + u)); }
  for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + t * .2, pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20, r = lerp(620, 50, Math.pow(u, .8)); pts.push([960 + Math.cos(a + u * 2) * r, C0[1] + 40 + u * 560 + Math.sin(a + u * 2) * r * .22]); } gl(c, pts, fun, DIM, .8, .2); }
  if (t > tpn - .2) for (let k = 0; k < 3; k++) { const u = ((t - tpn) * .5 + k / 3) % 1; const pts = []; for (let x = 160; x <= 1760; x += 20) pts.push([x, 160 + u * 160 + 26 * Math.sin(x / 60 - t * 5)]); gl(c, pts, 1, RED, 1, .5 * (1 - u) * ap(t, tpn - .2, .4) * (1 - ap(t, tdr, 2) * .7)); }
  let s = io(t, tdr - .3, tr0 - tdr + .3) * .45; s += .3 * io(t, tr0, 1) + .25 * io(t, tr1, D - tr1);
  const a = s * TAU * 3.2, u = s, r = lerp(620, 50, Math.pow(u, .8)), N = [960 + Math.cos(a) * r, C0[1] + 40 + u * 560 + Math.sin(a) * r * .22 - 30];
  const reddish = ap(t, ttu - .2, 1);
  if (s > 0) { const trl = []; for (let i = 0; i <= 50; i++) { const s2 = s * i / 50, a2 = s2 * TAU * 3.2, r2 = lerp(620, 50, Math.pow(s2, .8)); trl.push([960 + Math.cos(a2) * r2, C0[1] + 40 + s2 * 560 + Math.sin(a2) * r2 * .22 - 30]); } gl(c, trl, 1, t > tsp ? GOLD : '255,150,150', t > tsp ? 2 : 1.2, .55 + .3 * ap(t, tsp, .5)); }
  node(c, N[0], N[1], 1, .8, reddish > .5 ? '255,180,170' : WARM);
  if (t > ttu) for (let k = 0; k < 3; k++) { const v = ((t - ttu) * .8 + k / 3) % 1; ring(c, N[0], N[1], 30 + v * 120, reddish, RED, .6 * (1 - v)); }
  [tr0, tr1].forEach(tt => { if (t > tt) ring(c, N[0], N[1], 20 + (t - tt) * 260, 1, RED, .8 * (1 - clamp((t - tt) / .9)), 2.4); });
};
SC.c3_6 = (c, t, D) => {
  const tf = w('fighting', 0, 2), te = w('energy', 0, 5), ttw = w('two', 0, 7.5), PV = [960, 120];
  const grow = 1 + .7 * io(t, tf, te - tf + 1); const ang = u => swingT(u, .3 * grow, 2.4);
  const b = pendulum(c, PV, 420, ang(t), 1, { trail: trailOf(PV, 420, ang, t), r: 15 * grow });
  G(c, b[0], b[1], 110 * grow, '255,200,130', .25);
  const N = [960, 900]; node(c, N[0], N[1], 1, .85, t > tf ? '255,190,170' : WARM);
  if (t > tf - .2 && t < ttw) for (let k = 0; k < 6; k++) { const u = ((t - tf) * 1.3 + k / 6) % 1, q = lerp2([N[0], N[1] - 30], b, u); glyph(c, 'bolt', q[0], q[1], .28, 1, RED, 1.4, (1 - u) * ap(t, tf - .2, .3)); }
  const p2 = ap(t, ttw - .1, .6); [-1, 1].forEach((s, i) => { ring(c, N[0] + s * 170, N[1] - 20, 26, ap(t, ttw + i * .25, .5), GOLD, .8 * p2, 1.6); label(c, i ? 'II' : 'I', N[0] + s * 170, N[1] - 11, ap(t, ttw + i * .25, .5), 22, '255,226,170', 2); });
};
SC.c3_7 = (c, t, D) => {
  const tn = w('notice', 0, 1.5), tpst = w('past', 0, 5), tcl = w('clenched', 0, 7.5), tind = w('indifference', 0, 9.5), tlo = w('loses', 0, 12.5), PV = [960, 140], L = 560;
  const decay = Math.exp(-Math.max(0, t - tlo + .5) * .9), ang = u => swingT(u, .55 * (u > tlo - .5 ? Math.exp(-(u - tlo + .5) * .9) : 1), 2.8);
  const b = pendulum(c, PV, L, ang(t), 1, { trail: trailOf(PV, L, ang, t, 30), r: 17 });
  G(c, b[0], b[1], 120, '255,200,130', .25 * decay);
  gl(c, circlePts(PV[0], PV[1], L, 40, Math.PI / 2 - .6, Math.PI / 2 + .6), 1, DIM, 1, .2 * decay);
  const step = io(t, tpst - .8, 1), N = [960 + 330 * step, PV[1] + L + 20 + 150 * step];
  const tense = ap(t, tcl - .1, .3) * (1 - ap(t, tind - .2, .6));
  node(c, N[0] + Math.sin(t * 40) * 5 * tense, N[1], 1, .85, tense > .3 ? '255,180,170' : WARM);
  ring(c, N[0], N[1], 60, ap(t, tn - .1, .6), ICE, .6, 1.2, -Math.PI / 2);
  if (tense > 0) for (let k = 0; k < 3; k++) ring(c, N[0], N[1], 40 + k * 10, 1, RED, .5 * tense);
};
SC.c3_8 = (c, t, D) => {
  const tex = w('expecting', 0, 2), tun = w('unexpected', 0, 6.5), tab = w('absurd', 0, 8), tcu = w('curiosity', 0, 14), tla = w('land', 0, 16), tbr = w('breaks', 0, 17.5);
  const N = [1400, 540], hit = clamp((t - tla + .3) / 1.2), flat = ap(t, tbr - .2, 1.2);
  const ampAt = x => 90 * (1 - flat) * (x > N[0] - 200 ? (1 - hit) : 1);
  const pts = []; for (let x = 160; x <= N[0] - 110; x += 8) pts.push([x, 540 + ampAt(x) * Math.sin(x / 55 - t * 4)]);
  gl(c, pts, io(t, 0, 1.2), RED, 1.8, .85); const ang = u => swingT(u, .42, 2.2); pendulum(c, [300, 120], 260, ang(t), 1, { r: 11, trail: trailOf([300, 120], 260, ang, t, 18) });
  node(c, N[0], N[1], 1, .9);
  const mirror = ap(t, tex, .6) * (1 - ap(t, tun - .6, .4)); if (mirror > 0) { const p2 = []; for (let x = N[0] - 60; x >= N[0] - 320; x -= 8) p2.push([x, 540 + 70 * Math.sin(x / 55 - t * 4)]); gl(c, p2, mirror, '255,170,160', 1.2, .5 * mirror); }
  const fl = ap(t, tun - .3, .8), bloom = 1 + .5 * ap(t, tab - .2, .8) + .2 * Math.sin(t * 2);
  if (fl > 0) { c.save(); c.translate(N[0] - 150, 540); c.rotate(t * .6); for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * TAU / 8); gl(c, circlePts(46 * bloom, 0, 46 * bloom, 26), fl, GOLD, 1.3, .7); c.restore(); } c.restore(); G(c, N[0] - 150, 540, 140 * bloom, WARM, .3 * fl); }
  glyph(c, 'q', N[0], 340, .9, ap(t, tcu - .2, .6), GOLD, 2);
  if (t > tla - .3) for (let i = 0; i < 18; i++) { const R = rng(i + 3), u = clamp((t - tla + .3) / 1.6), a = R() * TAU; star(c, N[0] - 220 + Math.cos(a) * 200 * u, 540 + Math.sin(a) * 160 * u, (1 - u) * .9, 1.8, i % 2 ? RED : WARM); }
};
SC.c3_9 = (c, t, D) => {
  const tb = w('battery', 0, 1.5), tl = w('leaking', 0, 4), ty = w('yours', 0, 6), N = [960, 540];
  const bat = ap(t, tb - .5, .6) * (1 - ap(t, tl - .6, .5)); glyph(c, 'battery', N[0], N[1], 2.6, bat, ICE, 2, bat);
  for (let k = 0; k < 4; k++) frameRect(c, N[0] - 120 + k * 64, N[1], 50, 120, bat, k < 3 - Math.floor(clamp(t / tl) * 3) ? GOLD : '90,90,120', bat * .8, 1.6);
  const back = io(t, tl - .3, 1.6); for (let i = 0; i < 20; i++) { const a = i * TAU / 20 + .3, R0 = 700, u = (((t - tl) * .6 + i / 20) % 1); const r = back > 0 ? R0 * (1 - u) : 0; if (back > 0) star(c, N[0] + Math.cos(a) * r, N[1] + Math.sin(a) * r * .6, back * .8 * u, 2, WARM); }
  node(c, N[0], N[1], ap(t, tl - .4, .5), .8 + .6 * ap(t, ty - .2, .8)); ring(c, N[0], N[1], 90, ap(t, ty - .1, .9), GOLD, .8, 1.6, -Math.PI / 2);
};

// ---------- CHAPTER IV — THE MIRROR
function mirrorPlane(c, X, t, a = 1, tint = ICE, h = 520) {
  if (a <= 0) return; const top = 540 - h / 2, bot = 540 + h / 2;
  gl(c, [[X, top], [X, bot]], a, tint, 2.2, .9); ell(c, X, top, 40, 8, a, tint, .6); ell(c, X, bot, 40, 8, a, tint, .6);
  for (let k = 0; k < 6; k++) { const y = top + ((t * 40 + k * 90) % h); gl(c, [[X - 6, y], [X + 6, y - 18]], a, WHITE, 1, .35 * Math.sin(Math.PI * (y - top) / h)); }
  G(c, X, 540, 260, tint, .08 * a);
}
const MX = 960, refl = x => 2 * MX - x;
function spiky(c, x, y, r, p, col, a = 1, rot = 0) { const pts = []; for (let i = 0; i <= 16; i++) { const an = rot + i * TAU / 16, rr = i % 2 ? r * .45 : r; pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); } gl(c, pts, p, col, 1.6, a); }
function flower(c, x, y, r, p, col, a = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); for (let k = 0; k < 6; k++) { c.save(); c.rotate(k * TAU / 6); gl(c, circlePts(r * .5, 0, r * .5, 22), p, col, 1.2, .7 * a); c.restore(); } c.restore(); }
SC.c4_1 = (c, t, D) => {
  const td = w('dual', 0, 4), tm = w('mirror', 0, 5), tu = w('useful', 0, 1), pm = io(t, tu - .2, tm - tu + .4);
  const N = [600, 560]; node(c, N[0], N[1], ap(t, 0, .6));
  mirrorPlane(c, MX, t, pm, t > td ? (Math.sin(t * 2) > 0 ? WARM : ICE) : ICE);
  node(c, refl(N[0]), N[1], pm * .6, 1, '200,215,255');
  if (t > td) { ring(c, MX, 540, 60, ap(t, td, .8), GOLD, .5, 1.2); ring(c, MX, 540, 76, ap(t, td + .2, .8), ICE, .5, 1.2); }
};
SC.c4_2 = (c, t, D) => {
  const tf = w('face', 0, .8), tat = w('attitude', 0, 2), tho = w('hostility', 0, 3.5), tig = w('ignored', 0, 7), tst = w('struggle', 0, 10.5), tag = w('agrees', 0, 14);
  mirrorPlane(c, MX, t, 1); const N = [560, 540]; node(c, N[0], N[1]); node(c, refl(N[0]), N[1], .6, 1, '200,215,255');
  let k = 0; if (t > tig - .3) k = 1; if (t > tst - .3) k = 2;
  const phaseA = (t0, t1) => ap(t, t0 - .2, .5) * (1 - ap(t, t1 - .4, .3));
  const pa = phaseA(tat, tig);
  if (pa > 0) { spiky(c, N[0], N[1] - 170, 46, pa, RED, 1, t * .5); spiky(c, refl(N[0]), N[1] - 170, 46, pa, RED, 1, -t * .5); if (t > tho) for (let i = 0; i < 5; i++) { const a = -1.2 + i * .6, x = refl(N[0]) + Math.cos(a) * 230 + 60, y = N[1] + Math.sin(a) * 230; spiky(c, x, y, 18, ap(t, tho + i * .15, .4) * pa, RED, .8, t + i); } }
  const pb = phaseA(tig, tst); if (pb > 0) for (let i = 0; i < 6; i++) { const a = -1.4 + i * .56, x = refl(N[0]) + Math.cos(a) * 240 + 40, y = N[1] + Math.sin(a) * 240, turn = ap(t, tig + .5 + i * .12, .6); star(c, x, y, pb * (1 - .65 * turn), 2.6, ICE); gl(c, [[x, y], [x + 26 * Math.cos(a + Math.PI * turn), y + 26 * Math.sin(a + Math.PI * turn)]], pb, ICE, 1, .4 * pb); }
  const pc = ap(t, tst - .2, .6); if (pc > 0) { const z = []; for (let i = 0; i <= 14; i++) z.push([220 + i * 40, 820 + (i % 2 ? -46 : 46) * (1 + .2 * Math.sin(t * 6))]); gl(c, z, pc, '255,150,150', 1.6, .8); gl(c, z.map(p => [refl(p[0]), p[1]]), clamp(pc - .15) / .85, '255,150,150', 1.6, .8); }
  if (t > tag) ring(c, refl(N[0]), N[1], 40 + (t - tag) * 160, 1, ICE, .7 * (1 - clamp((t - tag) / 1.4)), 1.6);
};
SC.c4_3 = (c, t, D) => {
  const tq = w('quirk', 0, 1), td = w('delay', 0, 3); mirrorPlane(c, MX, t, 1);
  const yAt = u => 540 + 160 * Math.sin(u * 1.6), N = [560, yAt(t)], lag = 1.2 * ap(t, tq - .3, .6);
  node(c, N[0], N[1]); node(c, refl(N[0]), yAt(t - lag), .6, 1, '200,215,255');
  if (lag > 0) { const tr = []; for (let i = 0; i < 30; i++) tr.push([refl(N[0]), yAt(t - lag * i / 29)]); gl(c, tr, 1, ICE, 1, .3); }
  const pd = ap(t, td - .2, .5); if (pd > 0) { ring(c, MX, 540, 300, pd, GOLD, .25, 1); const a = -Math.PI / 2 + (t - td) * 2; gl(c, [[MX, 540], [MX + Math.cos(a) * 280, 540 + Math.sin(a) * 280]], pd, GOLD, 1.4, .6); ring(c, MX, 540, 300, clamp((t - td) * 2 / TAU), GOLD, .8, 2, -Math.PI / 2); }
};
SC.c4_4 = (c, t, D) => {
  const tb = w('bad', 0, 2), tr0 = w('react', 0, 3.5), tl = w('later', 0, 7), tr1 = w('react', 1, 10), th = w('harder', 0, 11), tg0 = w('glaring', 0, 13), tan = w('angry', 0, 15);
  const Nx = 560, eyes = ap(t, tg0 - .3, .6); mirrorPlane(c, MX, t, 1);
  node(c, Nx, 560, 1 - eyes * .5, .9, t > tr0 ? '255,185,170' : WARM);
  const burst = (t0, x, s) => { if (t < t0) return; const u = clamp((t - t0) / 1.2); spiky(c, x, 560, 30 * s + 60 * s * u, 1, RED, 1 - u, t); };
  const tb2 = tb - .2; if (t > tb2) spiky(c, refl(Nx), 560, 34 * ap(t, tb2, .4), 1, RED, 1 - ap(t, tr0, .5) * .6, -t);
  burst(tr0, Nx, 1); if (t > tr0 + .3) { const u = clamp((t - tr0 - .3) / (tl - tr0)); const x = lerp(Nx + 60, MX, Math.min(1, u * 1.5)); if (u < .66) star(c, x, 560, .9, 4, RED); }
  if (t > tl - .4) spiky(c, refl(Nx), 560, 56 * ap(t, tl - .4, .5), 1, RED, 1 - ap(t, tg0 - .5, .4), t);
  burst(tr1, Nx, 1.5); burst(th, Nx, 2.1);
  if (eyes > 0) { glyph(c, 'eye', Nx + 70, 560, 1.2, eyes, RED, 2); glyph(c, 'eye', refl(Nx) - 70, 560, 1.2, ap(t, tg0 + .5, .6), RED, 2); if (t > tan) for (let k = 0; k < 2; k++) ring(c, k ? refl(Nx) - 70 : Nx + 70, 560, 80 + 10 * Math.sin(t * 8), ap(t, tan, .4), RED, .5); }
};
SC.c4_5 = (c, t, D) => {
  const tf = w('facts', 0, 1), tar = w('argue', 0, 4), tmo = w('motion', 0, 8), tch = w('change', 0, 11), tca = w('catch', 0, 15);
  mirrorPlane(c, MX, t, 1, ICE, 600); const N = [560, 540];
  const push = ap(t, tar - .2, .4) * (1 - ap(t, tmo - .5, .5)), nx = N[0] + 300 * push + Math.sin(t * 20) * 6 * push;
  const gold2 = io(t, tch, 1.2); node(c, nx, N[1], 1, .9, gold2 > .5 ? '255,225,170' : '255,185,170');
  if (push > 0) for (let k = 0; k < 3; k++) { const u = ((t * 1.3) + k / 3) % 1; ell(c, MX, 540, 20 + u * 70, 60 + u * 200, 1, ICE, .5 * (1 - u) * push, 1.2); }
  spiky(c, N[0], 360, 40, 1 - gold2, RED, 1 - gold2, t * .4); flower(c, N[0], 360, 90, gold2, GOLD, gold2, t * .3);
  // the reflection: a packet already on its way, then the slow catch-up
  const flip = io(t, tca - .3, D - tca + .3);
  spiky(c, refl(N[0]), 360, 40, 1, RED, 1 - flip, -t * .4); flower(c, refl(N[0]), 360, 90, flip, GOLD, flip, -t * .3);
  node(c, refl(nx), N[1], .6, 1, flip > .5 ? '255,225,170' : '255,185,170');
  if (t > tmo - .3) { const u = clamp((t - tmo + .3) / 3), x = lerp(MX + 20, refl(N[0]) + 40, u); star(c, x, 540, ap(t, tmo - .3, .3) * (1 - u), 4, RED); }
  if (flip > 0 && flip < 1) gl(c, [[MX + 20 + 520 * flip, 260], [MX + 20 + 520 * flip, 820]], 1, GOLD, 1.4, .6);
};
SC.c4_6 = (c, t, D) => {
  const tdy = w('day', 0, 1), tde = w('delay', 0, 7), tsw = w('switch', 0, 9.5), twa = w('waiting', 0, 12.5), tre = w('reflection', 0, 13.5);
  const H0 = [960, 540], pf = ap(t, 0, .8); glyph(c, 'hourglass', H0[0], H0[1], 2.2, pf, ICE, 2);
  const fall = clamp(t / D); for (let i = 0; i < 18; i++) { const u = ((t * .5 + i / 18) % 1); star(c, H0[0] + Math.sin(i * 3.1) * 3, lerp(H0[1] - 6, H0[1] + 120 - 60 * fall, u), .7 * pf, 1.3, WARM); }
  const topH = 110 * (1 - fall); for (let k = 0; k < 6; k++) gl(c, [[H0[0] - topH * .7 + k * 2, H0[1] - 20 - topH * (k / 6)], [H0[0] + topH * .7 - k * 2, H0[1] - 20 - topH * (k / 6)]], pf, WARM, 1, .3);
  ring(c, H0[0], H0[1], 220, ap(t, tde - .3, 1) * fall, GOLD, .7, 2, -Math.PI / 2);
  glyph(c, 'sun', 470, 300, .5, ap(t, tdy - .2, .5) * (1 - ap(t, tdy + 2, .6)), WARM, 1.4);
  const ps = ap(t, tsw - .2, .3) * (1 - ap(t, tsw + .9, .5)); if (ps > 0) { const a = -Math.PI / 4 + (Math.PI / 2) * ap(t, tsw, .2); gl(c, [[1440, 760], [1440 + Math.cos(a - Math.PI / 2) * 60, 760 + Math.sin(a - Math.PI / 2) * 60]], ps, ICE, 2.4, ps); ring(c, 1440, 760, 12, ps, ICE, ps); for (let i = 0; i < 6; i++) star(c, 1440 + Math.cos(i) * 50 * ap(t, tsw + .2, .5), 700 + Math.sin(i * 2) * 50 * ap(t, tsw + .2, .5), ps * .7, 1.4, ICE); }
  const done = io(t, tre - .3, 1.2); ring(c, H0[0], H0[1], 260, done, GOLD, .9, 2.4); G(c, H0[0], H0[1], 300, WARM, .25 * done);
  node(c, 480, 760, ap(t, twa - .3, .6) * 1, .7, done > .5 ? '255,225,170' : WARM); node(c, 1440, 320, ap(t, twa - .3, .6) * .6 * (.3 + .7 * done), .7, '255,225,170');
};

// ---------- CHAPTER V — OUTER INTENTION
SC.c5_1 = (c, t, D) => {
  const ti = w('inner', 0, 5.5), to = w('outer', 0, 7), tf = w('force', 0, 1);
  gl(c, [[960, 220], [960, 860]], io(t, ti - .6, .8), ICE, 1, .4);
  const tdn = w('done', 0, 2.5); glyph(c, 'q', 960, 520, 1.3, ap(t, tdn - .4, .7), ICE, 2, 1 - ap(t, ti - .8, .5));
  const pf = ap(t, tf - .2, .5); const L = [560, 540];
  node(c, L[0], L[1], pf, .85, t > ti ? '255,190,170' : WARM);
  const pi = ap(t, ti - .2, .6); for (let k = 0; k < 8; k++) { const a = k * TAU / 8, u = (t * .8 + k / 8) % 1, r = 230 - u * 170; gl(c, [[L[0] + Math.cos(a) * r, L[1] + Math.sin(a) * r], [L[0] + Math.cos(a) * (r - 40), L[1] + Math.sin(a) * (r - 40)]], pi, RED, 1.6, .7 * u); }
  const R = [1360, 540], po = ap(t, to - .2, .6); node(c, R[0], R[1], po, .85, '255,225,170');
  for (let k = 0; k < 4; k++) { const u = (t * .45 + k / 4) % 1; ring(c, R[0], R[1], 40 + u * 220, po, GOLD, .7 * (1 - u)); }
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + .2, u = (t * .3 + i * .37) % 1, r = 360 * (1 - u); star(c, R[0] + Math.cos(a) * r, R[1] + Math.sin(a) * r * .8, po * u * .8, 1.8, WARM); }
};
SC.c5_2 = (c, t, D) => {
  const cues = ['push', 'grind', 'control'], tw = w('works', 0, 8), tex = w('exhausting', 0, 11), tpb = w('pushes', 0, 15);
  const slope = (x) => 860 - (x - 300) * .42; gl(c, [[300, slope(300)], [1640, slope(1640)]], io(t, 0, 1), ICE, 1.6, .7);
  let prog = 0; cues.forEach((cw, i) => { prog += .1 * io(t, w(cw, 0, 3 + i) - .1, .6); }); prog += .06 * io(t, tw, 1); prog -= .3 * io(t, tpb - .3, 1.6);
  const bx = 760 + 900 * prog, by = slope(bx) - 120, nx = bx - 175, ny = slope(nx) - 30;
  const rot = (bx - 760) / 120; orb(c, bx, by, 110, 1, '60,70,120', '10,12,30', ICE); for (let k = 0; k < 3; k++) { const a = rot + k * TAU / 3; gl(c, [[bx + Math.cos(a) * 30, by + Math.sin(a) * 30], [bx + Math.cos(a) * 95, by + Math.sin(a) * 95]], 1, ICE, 1, .3); }
  const tired = ap(t, tex, 2); node(c, nx - 40 * io(t, tpb - .3, 1.6) * 0, ny, 1 - .5 * tired, .9 - .3 * tired, '255,190,170');
  cues.forEach((cw, i) => { const t0 = w(cw, 0, 3 + i); if (t > t0 - .1) { const u = clamp((t - t0 + .1) / .8); for (let k = 0; k < 5; k++) { const a = Math.PI + (k - 2) * .3; gl(c, [[nx + Math.cos(a) * 30, ny + Math.sin(a) * 30], [nx + Math.cos(a) * (40 + 60 * u), ny + Math.sin(a) * (40 + 60 * u)]], 1, RED, 1.3, .7 * (1 - u)); } } });
  if (t > tpb - .3) for (let k = 0; k < 3; k++) { const u = ((t - tpb) * 1 + k / 3) % 1; gl(c, [[bx - 120 - u * 80, by + 30], [bx - 150 - u * 80, by]], ap(t, tpb - .3, .3), ICE, 1.6, .6 * (1 - u)); }
};
SC.c5_3 = (c, t, D) => {
  const tc = w('choose', 0, 4.5), td = w('dragging', 0, 6), ts = w('shift', 0, 8.5), tm = w('move', 0, 11);
  const drag = ap(t, td - .2, .7) * (1 - ap(t, ts - .3, .5)), hop = io(t, ts - .1, 1), Yg = 400, Yd = 700, Nx = 760;
  const gpts = []; for (let x = 160; x <= 1760; x += 16) { const bend = drag * 180 * Math.exp(-Math.pow((x - Nx) / 260, 2)) + Math.sin(x * .2 + t * 30) * 3 * drag; gpts.push([x, Yg + bend]); }
  gl(c, gpts, io(t, 0, 1.2), drag > .3 ? '255,170,150' : GOLD, 2, .85); gl(c, [[160, Yd], [1760, Yd]], io(t, .2, 1.2), DIM, 1.1, .4);
  const N = [Nx, lerp(Yd, Yg, hop) - 24 - 130 * Math.sin(hop * Math.PI)]; node(c, N[0], N[1], 1, .9);
  if (drag > 0) gl(c, [[N[0], N[1] - 20], [Nx, Yg + 180 * drag]], drag, RED, 1.2, .7);
  ring(c, Nx, Yg - 24, 70, ap(t, tc - .2, .6) * (1 - hop), GOLD, .5, 1.2);
  const flow = ap(t, tm - .4, 1); if (flow > 0) for (let i = 0; i < 26; i++) { const R = rng(i + 50), y = 160 + R() * 760, sp = 240 + R() * 260, x = 1800 - ((t * sp + R() * 2000) % 1700); gl(c, [[x, y], [x + 60 + R() * 60, y]], flow, ICE, 1, .45 * flow); }
};
SC.c5_4 = (c, t, D) => {
  const tde = w('desire', 1, 2), twi = w('wishing', 0, 3), tdt = w('determination', 0, 5.5), tra = w('raising', 0, 9), twa = w('want', 0, 11), tho = w('hope', 0, 13), tdc = w('decide', 0, 14.5), tdr = w('drama', 0, 17), tq = w('quality', 0, 21);
  const split = 1 - io(t, tra - .4, 1);
  if (split > 0) {
    const pa = ap(t, tde - .3, .5) * split, L = [620, 540]; c.setLineDash([10, 12]); gl(c, [[L[0], L[1] + 120], [L[0] + 8 * Math.sin(t * 7), L[1] - 60 + 10 * Math.sin(t * 3)]], pa, ICE, 1.6, .7 * (.6 + .4 * Math.sin(t * 9))); c.setLineDash([]);
    if (t > twi) for (let i = 0; i < 10; i++) { const u = ((t - twi) * .7 + i / 10) % 1; star(c, L[0] + Math.sin(i * 2.3) * 70, L[1] - 80 - u * 100, (1 - u) * .7 * split, 1.5, ICE); }
    glyph(c, 'arrowUp', 1300, 540, 1.6, ap(t, tdt - .2, .7), GOLD, 2.4, split); G(c, 1300, 450, 100, WARM, .35 * ap(t, tdt, .6) * split);
  }
  const pr = 1 - split; if (pr > 0) {
    gl(c, [[960, 860], [960, 220]], pr, DIM, 1, .35); for (let k = 0; k < 9; k++) gl(c, [[945, 860 - k * 80], [975, 860 - k * 80]], pr, DIM, 1, .3);
    const up = io(t, tdc + .3, 1.6), y = lerp(820, 300, up); node(c, 960, y, pr, .9);
    const flick = (t0) => ap(t, t0 - .1, .3) * (1 - ap(t, t0 + .7, .4)); ring(c, 960, 820, 40, flick(twa), ICE, .5); ring(c, 960, 820, 52, flick(tho), ICE, .4);
    if (t > tdr - .2) ring(c, 960, y, 70 + 6 * Math.sin(t * 1.5), ap(t, tdr - .2, .8), GOLD, .6, 1.2);
    if (t > tq - .3) G(c, 960, y, 240, WARM, .3 * ap(t, tq - .3, 1));
  }
};
function wireSphere(c, x, y, r, t, p, a = 1, col = ICE) { for (let k = 0; k < 5; k++) { const rx = r * Math.abs(Math.cos(t * .6 + k * Math.PI / 5)); ell(c, x, y, Math.max(1, rx), r, p, col, .45 * a, 1.1); } for (let k = -2; k <= 2; k++) { const yy = y + k * r * .38, rr = r * Math.sqrt(1 - Math.pow(k * .38, 2)); ell(c, x, yy, rr, rr * .22, p, col, .4 * a, 1); } }
function soulOrb(c, x, y, r, t, p, a = 1) { G(c, x, y, r * 3.2, WARM, .45 * p * a); G(c, x, y, r * 1.1, '255,235,200', .8 * p * a); for (let k = 0; k < 3; k++) { const u = (t * .3 + k / 3) % 1; ring(c, x, y, r * (1 + u * 1.3), p, GOLD, .35 * (1 - u) * a, 1.2); } }
SC.c5_5 = (c, t, D) => {
  const tca = w('catch', 0, .6), tt = w('two', 0, 4), ts = w('soul', 0, 6.5), tm = w('mind', 0, 8), tag = w('agree', 0, 5.5);
  const S = [700, 540], M = [1220, 540], sp = io(t, tt - .3, 1.6);
  if (sp < 1) { node(c, 960, 540, 1 - sp, 1, '255,225,170'); for (let k = 0; k < 3; k++) { const u = (t * .45 + k / 3) % 1; ring(c, 960, 540, 40 + u * 220, 1, GOLD, .6 * (1 - u) * (1 - sp)); } }
  ell(c, 960, 540, 150, 150, ap(t, tca - .1, .6) * (1 - sp), ICE, .5, 1.2, -Math.PI / 2);
  if (sp > 0) { star(c, lerp(960, S[0], sp), 540, 1 - ap(t, ts - .2, .6), 4, WARM); star(c, lerp(960, M[0], sp), 540, 1 - ap(t, tm - .3, .6), 4, ICE); }
  soulOrb(c, S[0], S[1], 70, t, ap(t, ts - .2, .8)); wireSphere(c, M[0], M[1], 110, t, io(t, tm - .3, 1));
  c.setLineDash([6, 12]); gl(c, [[S[0] + 90, S[1]], [M[0] - 120, M[1]]], ap(t, tm + .3, .8), ICE, 1, .4); c.setLineDash([]);
  if (t > tag) ring(c, 960, 540, 380, ap(t, tag, 1.2), ICE, .2, 1);
};
SC.c5_6 = (c, t, D) => {
  const tpr = w('prestige', 0, 2), tlo = w('logic', 0, 3), tth = w('think', 0, 4), tq = w('quieter', 0, 6), tfe = w('feelings', 0, 8), tdr = w('drags', 0, 10), the = w('heaviness', 0, 14), tdi = w('discomfort', 0, 16), tsi = w('signal', 0, 19), tno = w('no', 0, 21), tse = w('seriously', 0, 23.5);
  const drag = io(t, tdr - .2, 2.4) * (1 - io(t, tse - .2, 1.2)), sink = ap(t, the - .3, 1.5) * (1 - io(t, tse - .2, 1.2));
  const T0 = [1580, 260], M = [1100 + 200 * drag, 500 - 100 * drag], S = [600 + 320 * drag, 600 + 120 * sink];
  wireSphere(c, M[0], M[1], 100, t, 1);
  ['crown', 'tri', 'eye'].forEach((g, i) => { const tc = [tpr, tlo, tth][i], a = t * .7 + i * TAU / 3; glyph(c, g, M[0] + Math.cos(a) * 170, M[1] + Math.sin(a) * 70, .38, ap(t, tc - .1, .5), ICE, 1.3); });
  soulOrb(c, S[0], S[1], 64 * (1 - .25 * sink), t * (t > tq ? .6 : 1), 1, 1 - .45 * sink);
  if (t > tfe) for (let k = 0; k < 3; k++) { const u = ((t - tfe) * .4 + k / 3) % 1; const pts = []; for (let i = 0; i <= 24; i++) { const x = S[0] - 160 + i * 14; pts.push([x, S[1] - 130 - u * 60 + 10 * Math.sin(i * .7 + t * 2)]); } gl(c, pts, ap(t, tfe, .6), WARM, 1, .4 * (1 - u) * (1 - sink)); }
  glyph(c, 'hex', T0[0], T0[1], .8, ap(t, tdr - .3, .6), ICE, 1.6); if (drag > 0) { gl(c, [M, T0], drag, ICE, 1, .4); gl(c, [S, M], drag, RED, 1.2, .6); }
  if (sink > 0) for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1; gl(c, [[S[0] - 22, S[1] + 90 + u * 60], [S[0], S[1] + 110 + u * 60], [S[0] + 22, S[1] + 90 + u * 60]], sink, '200,170,255', 1.6, .6 * (1 - u)); }
  if (t > tdi) for (let k = 0; k < 2; k++) { const u = ((t - tdi) * .45 + k / 2) % 1; ring(c, S[0], S[1], 70 + u * 90, ap(t, tdi, .5) * (1 - ap(t, tsi - .3, .3)), '200,170,255', .5 * (1 - u)); }
  if (t > tsi - .2) { const u = clamp((t - tsi + .2) / 1.4); ring(c, S[0], S[1], 70 + u * 600, 1, WARM, .9 * (1 - u), 2.4); }
  glyph(c, 'cross', T0[0], T0[1], .8, ap(t, tno - .1, .5), '255,150,160', 2.4);
};
SC.c5_7 = (c, t, D) => {
  const tsa = w('same', 0, 1.5), tsc = w('scrambling', 0, 4.5), tli = w('lining', 0, 9), tpi = w('picture', 0, 15.5);
  const m = io(t, tsa - .5, 2), a = t * .9, rad = 220 * (1 - m), C0 = [960, 440];
  const S = [C0[0] + Math.cos(a) * rad, C0[1] + Math.sin(a) * rad * .35], M = [C0[0] - Math.cos(a) * rad, C0[1] - Math.sin(a) * rad * .35];
  wireSphere(c, M[0], M[1], 90 - 20 * m, t, 1, 1 - .5 * m); soulOrb(c, S[0], S[1], 60, t, 1); if (m > .9) ring(c, C0[0], C0[1], 120, ap(t, tsa + 1.4, .8), GOLD, .7, 1.6, -Math.PI / 2);
  const clean = ap(t, tsc + .5, 1.4), pts = []; for (let x = 360; x <= 1560; x += 8) pts.push([x, 820 + 30 * Math.sin(x / 40 - t * 3) * (clean) + (1 - clean) * 40 * (noise1(x * .05 + t * 6) - .5) * 2]); gl(c, pts, ap(t, tsc - .5, .6), clean > .5 ? GOLD : ICE, 1.4, .7 * (1 - ap(t, tli + 1, .8)));
  const R = rng(9), al = io(t, tli - .2, 2.2); for (let i = 0; i < 16; i++) { const x0 = 200 + R() * 1520, y0 = 160 + R() * 760, xs = 300 + i * 85, ys = 900 - i * 34; star(c, lerp(x0, xs, al), lerp(y0, ys, al), ap(t, tli - 1, .6) * .9, 2.2, al > .9 ? WARM : ICE); }
  if (al > .95) gl(c, [[300, 900], [300 + 15 * 85, 900 - 15 * 34]], ap(t, tli + 2, .8), GOLD, 1.2, .6);
  frameRect(c, 960, 540, 560, 340, io(t, tpi - .3, 1), GOLD, 1, 2);
};
