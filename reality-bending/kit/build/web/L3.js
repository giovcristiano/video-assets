// CHAPTER VI (slides), VII (the flow), VIII (your goal, your door)
function projector(c, N, F, wd, ht, p, col = WARM, a = 1) { if (p <= 0) return; const tl = [F[0] - wd / 2, F[1] - ht / 2], bl = [F[0] - wd / 2, F[1] + ht / 2]; gl(c, [N, tl], p, col, 1, .35 * a); gl(c, [N, bl], p, col, 1, .35 * a); c.save(); c.globalAlpha *= .06 * a * p; c.fillStyle = `rgb(${col})`; c.beginPath(); c.moveTo(N[0], N[1]); c.lineTo(tl[0], tl[1]); c.lineTo(bl[0], bl[1]); c.closePath(); c.fill(); c.restore(); }
function warpedFrame(c, x, y, wd, ht, p, amt, t, col, a = 1) { const pts = [], n = 18, P = (u, v) => [x + (u - .5) * wd + amt * 18 * Math.sin(v * 7 + t * 3), y + (v - .5) * ht + amt * 14 * Math.sin(u * 9 - t * 2.4)]; for (let i = 0; i <= n; i++) pts.push(P(i / n, 0)); for (let i = 0; i <= n; i++) pts.push(P(1, i / n)); for (let i = n; i >= 0; i--) pts.push(P(i / n, 1)); for (let i = n; i >= 0; i--) pts.push(P(0, i / n)); gl(c, pts, p, col, 1.8, a); }
SC.c6_1 = (c, t, D) => {
  const tb = w('boards', 0, 1), td = w('different', 0, 3.5), fly = io(t, td - .4, 1.4), R = rng(31);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const k = i * 3 + j, x0 = 780 + i * 120, y0 = 420 + j * 100, a = R() * TAU, d = 900 * E.in2(fly), x = x0 + Math.cos(a) * d, y = y0 + Math.sin(a) * d; frameRect(c, x, y, 100, 80, ap(t, tb - .6 + k * .04, .5), ICE, (1 - fly) * .8, 1.3); if (fly > 0) star(c, x, y, .8 * (1 - clamp(fly * 1.2 - .2)), 2, ICE); }
  frameRect(c, 960, 520, 560, 380, ap(t, tb - .3, .6) * 1, ICE, (1 - fly) * .6, 1.6);
  frameRect(c, 960, 520, 480, 300, io(t, td, 1.2), GOLD, 1, 2.2); G(c, 960, 520, 200, WARM, .15 * fly);
};
SC.c6_2 = (c, t, D) => {
  const tsl = w('slides', 0, 1), tpi = w('picture', 0, 3), tpr = w('project', 0, 6), tdi = w('distorted', 0, 8.5), tgl = w('glances', 0, 10), twe = w('weird', 0, 14), tno = w('nobody', 0, 15.5), tac = w('acting', 0, 18.5), tmi = w('mirror', 0, 20.5);
  const N = [380, 620], F = [1120, 460], O = [1560, 700], dist = ap(t, tdi - .2, 1.2);
  node(c, N[0] + Math.sin(t * 22) * 4 * ap(t, tac, .4), N[1], 1, .9);
  projector(c, N, F, 380, 250, ap(t, tpr - .4, .9), dist > .5 ? '255,160,160' : WARM);
  warpedFrame(c, F[0], F[1], 380, 250, ap(t, tsl - .2, .8), dist, t, dist > .5 ? '255,150,160' : GOLD, 1 - .6 * ap(t, tno, .6) * (1 - ap(t, tac, .8)));
  glyph(c, 'person', F[0], F[1] + 20, 1.1, ap(t, tpi - .2, .7), dist > .5 ? '255,150,160' : WARM, 1.6, 1 - ap(t, twe - .3, .4));
  if (t > twe - .4) { const z = []; for (let i = 0; i <= 12; i++) z.push([F[0] - 120 + i * 20, F[1] + 10 + (i % 2 ? -34 : 34) * (1 + .3 * Math.sin(t * 9 + i))]); gl(c, z, ap(t, twe - .4, .5), '255,140,150', 1.8, 1 - .6 * ap(t, tno, .6) * (1 - ap(t, tac, .8))); }
  const po = ap(t, tgl - .3, .6); node(c, O[0], O[1], po * .8, .7, '200,215,255'); glyph(c, 'eye', O[0], O[1] - 90, .55, ap(t, tgl, .5) * (1 - ap(t, tgl + 1.6, .5)), ICE, 1.4);
  if (t > tno) ring(c, O[0], O[1], 60, ap(t, tno, .6), ICE, .4, 1.2);
  if (t > tmi - .3) { gl(c, [[960, 820], [1760, 820]], ap(t, tmi - .3, .8), ICE, 1.4, .6); warpedFrame(c, F[0], 820 + (820 - F[1]) * .35, 380, -250 * .35, ap(t, tmi, .8), dist, t, '255,150,160', .35); }
};
SC.c6_3 = (c, t, D) => {
  const tng = w('negative', 0, .5), tg = w('good', 0, 4.5), tt = w('target', 0, 7), wipe = io(t, tg - .2, 1.4), F = [960, 520];
  warpedFrame(c, F[0], F[1], 640, 400, ap(t, 0, .7), 1 - wipe, t, '255,150,160', 1 - wipe);
  if (wipe > 0) { frameRect(c, F[0], F[1], 640, 400, wipe, GOLD, 1, 2.2); gl(c, [[F[0] - 320 + 640 * wipe, F[1] - 220], [F[0] - 320 + 640 * wipe, F[1] + 220]], 1, WHITE, 1.6, .7 * (1 - Math.abs(wipe - .5) * 2)); }
  for (let k = 0; k < 4; k++) ring(c, F[0], F[1], 30 + k * 34, ap(t, tt - .2 + k * .12, .6), k ? GOLD : WARM, .8 - k * .15, 1.6, -Math.PI / 2);
  if (t > tt) node(c, F[0], F[1], ap(t, tt + .4, .5), .6);
  const N = [360, 760]; node(c, N[0], N[1], 1, .8); projector(c, N, F, 640, 400, ap(t, tng - .2, .8), wipe > .5 ? WARM : '255,160,160', .8);
};
SC.c6_4 = (c, t, D) => {
  const tal = w('already', 0, 2), tmo = w('movie', 0, 4), tin = w('inside', 0, 7.5), tro = w('room', 0, 9.5), ttu = w('tuesday', 0, 12), tor = w('ordinary', 0, 15);
  const into = io(t, tin - .4, 1.6), sc = 1 + 2.6 * into, F = [960, 520];
  const fw = 560 * sc, fh = 340 * sc; frameRect(c, F[0], F[1], fw, fh, ap(t, 0, .8), GOLD, 1 - into * .9, 2.2);
  const watch = ap(t, tmo - .3, .5) * (1 - into); if (watch > 0) { node(c, 960, 900, watch, .7); gl(c, [[960, 870], [F[0] - 200, F[1] + 120]], watch, WARM, 1, .25); gl(c, [[960, 870], [F[0] + 200, F[1] + 120]], watch, WARM, 1, .25); }
  if (into < .6) node(c, F[0], F[1] + 40, ap(t, tal - .2, .6) * (1 - watch) * (1 - into / .6), .7);
  const rp = io(t, tro - .6, 1.4); if (rp > 0) {
    const B = [[700, 340], [1220, 340], [1220, 700], [700, 700]], S = [[180, 40], [1740, 40], [1740, 1040], [180, 1040]];
    gl(c, [...B, B[0]], rp, ICE, 1.4, .7); for (let k = 0; k < 4; k++) gl(c, [B[k], S[k]], rp, ICE, 1.2, .45);
    for (let k = 1; k < 6; k++) { const u = k / 6, y = lerp(700, 1040, u * u); gl(c, [[lerp(700, 180, u * u), y], [lerp(1220, 1740, u * u), y]], rp, DIM, 1, .3); }
    frameRect(c, 1060, 460, 170, 150, rp, ICE, .6, 1.2); for (let i = 0; i < 6; i++) star(c, 1000 + (i * 37) % 120, 410 + (i * 53) % 100, rp * .8, 1.5, ICE);
    for (let d = 0; d < 7; d++) { const x = 760 + d * 34; frameRect(c, x, 400, 26, 26, ap(t, ttu - .9 + d * .06, .4), d === 1 ? GOLD : DIM, d === 1 ? 1 : .5, d === 1 ? 2 : 1); if (d === 1 && t > ttu) G(c, x, 400, 50, WARM, .7 * ap(t, ttu, .5)); }
    node(c, 900, 640, rp, .7);
  }
  if (t > tor) G(c, 960, 540, 600, WARM, .12 * ap(t, tor, 1.2));
};
SC.c6_5 = (c, t, D) => {
  const tof = w('often', 0, 1), tde = w('desperately', 0, 3), tca = w('calmly', 0, 7), tvi = w('visiting', 0, 8.5), tfa = w('fantasy', 0, 12), tho = w('home', 0, 14), F = [1240, 520];
  const solid = ap(t, tvi, 4) * .6 + ap(t, tho - .3, 1) * .4, desp = ap(t, tde - .2, .4) * (1 - ap(t, tca - .3, .5));
  frameRect(c, F[0], F[1], 420, 280, ap(t, 0, .6), GOLD, .45 + .55 * solid, 1.6 + 1.4 * solid); G(c, F[0], F[1], 260, WARM, .2 * solid);
  const loop = u => [lerp(560, F[0], .5) + Math.cos(u) * 420, F[1] + Math.sin(u) * 220];
  const sp = ap(t, tof - .3, .6), u = t * (desp > .3 ? 2.6 : 1.1); const q = loop(u), jit = desp * 9;
  gl(c, Array.from({ length: 61 }, (_, i) => loop(i / 60 * TAU)), sp, DIM, 1, .25);
  node(c, q[0] + Math.sin(t * 31) * jit, q[1] + Math.cos(t * 27) * jit, sp, .8, desp > .3 ? '255,185,170' : WARM);
  if (desp > 0) gl(c, [q, [F[0] - 210, F[1]]], desp, RED, 1.4, .7 * desp);
  for (let k = 0; k < 6; k++) { const tk = tvi + k * ((D - tvi) / 6); if (t > tk) ring(c, F[0], F[1], 10 + (t - tk) * 200, 1, GOLD, .5 * (1 - clamp((t - tk) / 1.2)), 1.2); }
  glyph(c, 'door', F[0], F[1] + 10, .9, ap(t, tho - .2, .9), WARM, 1.8); c.setLineDash([4, 10]); frameRect(c, F[0], F[1], 420, 280, ap(t, tfa - .3, .6) * (1 - ap(t, tho - .3, .5)), ICE, .4, 1); c.setLineDash([]);
};
SC.c6_6 = (c, t, D) => {
  const tpr = w('process', 0, 3), tde = w('destination', 0, 5), tst = w('step', 0, 7), tm = [w('email', 0, 9.5), w('draft', 0, 11), w('call', 0, 12.5)];
  const pts = [[320, 700], [600, 640], [880, 680], [1160, 620], [1440, 560]], F = [1640, 400];
  gl(c, [...pts, F], io(t, tpr - .6, 1.6), DIM, 1.2, .5);
  frameRect(c, F[0], F[1], 180, 120, ap(t, tde - .3, .6), GOLD, .9, 1.8); G(c, F[0], F[1], 140, WARM, .3 * ap(t, tde, .6));
  node(c, pts[0][0], pts[0][1], 1, .8);
  pts.slice(1, 4).forEach((p, i) => { const pp = ap(t, tpr - .2 + i * .2, .5); ell(c, p[0], p[1], 30, 18, pp, ICE, .7, 1.6); const done = ap(t, tm[i] + .3, .5); if (done > 0) { ell(c, p[0], p[1], 30, 18, done, GOLD, 1, 2.2); G(c, p[0], p[1], 60, WARM, .6 * done); } if (i === 0 && t > tst - .2 && t < tm[0]) ring(c, p[0], p[1], 40 + 8 * Math.sin(t * 6), 1, WARM, .7); glyph(c, ['envelope', 'page', 'call'][i], p[0], p[1] - 130, .7, ap(t, tm[i] - .2, .6), ICE, 1.5); glyph(c, 'check', p[0] + 60, p[1] - 160, .6, ap(t, tm[i] + .3, .4), GOLD, 2.2); });
};
SC.c6_7 = (c, t, D) => {
  const tdi = w('direction', 0, 1.5), tmo = w('movement', 0, 3.5), tbo = w('board', 0, 6.5), tst = w('stare', 0, 8), twa = w('wait', 0, 9), tli = w('live', 0, 10.5), tne = w('next', 0, 13);
  const S = [1500, 260], pth = bez([300, 820], [800, 820], [1200, 520], S, 50), cum = cumLen(pth);
  star(c, S[0], S[1], ap(t, tdi - .3, .6), 6, WARM); G(c, S[0], S[1], 180, WARM, .35 * ap(t, tdi - .3, .6)); for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + t * .1; gl(c, [[S[0] + Math.cos(a) * 30, S[1] + Math.sin(a) * 30], [S[0] + Math.cos(a) * (k % 2 ? 60 : 90), S[1] + Math.sin(a) * (k % 2 ? 60 : 90)]], ap(t, tdi, .6), GOLD, 1.2, .6); }
  for (let i = 0; i < 30; i++) { const q = pointAt(pth, i / 30, cum); star(c, q[0], q[1], ap(t, tmo - .3 + i * .03, .3) * .55, 1.6, ICE); }
  let prog = .12 * io(t, tmo, 2) + .1 * io(t, tli + .5, 2) + .1 * io(t, tne, 1.5); const stall = ap(t, tst - .2, .4) * (1 - ap(t, tli - .2, .5));
  const q = pointAt(pth, prog, cum); node(c, q[0], q[1], 1 - .4 * stall, .8);
  if (stall > 0) gl(c, [q, S], stall, ICE, 1, .35);
  const fb = ap(t, tbo - .3, .3) * (1 - ap(t, tbo + .6, .5)); for (let i = 0; i < 3; i++) frameRect(c, 900 + i * 80, 300, 64, 50, fb, ICE, fb * .6, 1);
  frameRect(c, q[0], q[1], 150, 110, ap(t, tli - .2, .8), GOLD, .8, 1.6);
};

// ---------- CHAPTER VII — THE FLOW
const _flows = {};
function flowLines(key, rocks, n = 22, y0 = 200, y1 = 900) {
  if (_flows[key]) return _flows[key]; const lines = [];
  const vel = (x, y) => { let u = 1, v = 0; for (const [cx, cy, R] of rocks) { const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy, r4 = r2 * r2 + 1e-6, R2 = R * R; u -= R2 * (dx * dx - dy * dy) / r4; v -= 2 * R2 * dx * dy / r4; } return [u, v]; };
  for (let i = 0; i < n; i++) { let x = 100, y = lerp(y0, y1, i / (n - 1)); const pts = [[x, y]]; for (let k = 0; k < 400 && x < 1840; k++) { const [u, v] = vel(x, y), m = Math.hypot(u, v) + 1e-6; x += 8 * u / m; y += 8 * v / m; pts.push([x, y]); } lines.push({ pts, cum: cumLen(pts) }); }
  _flows[key] = lines; return lines;
}
function drawFlow(c, lines, t, p, a = 1, speed = 160, col = DIM, hi = -1) { lines.forEach((L, i) => { gl(c, L.pts, p, i === hi ? GOLD : col, i === hi ? 2 : 1, (i === hi ? 1 : .3) * a, L.cum); const tot = L.cum[L.cum.length - 1]; for (let k = 0; k < 6; k++) { const d = (t * speed + k * tot / 6 + i * 53) % tot; const q = pointAt(L.pts, d / tot, L.cum); if (d / tot < p) G(c, q[0], q[1], 10, i === hi ? WARM : ICE, .5 * a); } }); }
SC.c7_1 = (c, t, D) => {
  const tf = w('fight', 0, 3.5), tc = w('current', 0, 5), lines = flowLines('plain', [], 16, 220, 880);
  drawFlow(c, lines, t, io(t, 0, 1.2), 1, 220);
  const fight = ap(t, tf - .3, .5), x = 1200 - 120 * fight * (t - tf) / 3 + Math.sin(t * 25) * 5 * fight, y = 540;
  node(c, x, y, 1, .9, fight > .3 ? '255,190,170' : WARM);
  if (fight > 0) for (let k = 0; k < 5; k++) { const a = Math.PI + (k - 2) * .35; gl(c, [[x + Math.cos(a) * 40, y + Math.sin(a) * 40], [x + Math.cos(a) * 80 + 30, y + Math.sin(a) * 80]], fight, '255,170,160', 1.2, .6); }
  if (t > tc) for (let k = 0; k < 3; k++) { const u = ((t - tc) * 1.2 + k / 3) % 1; gl(c, circlePts(x, y, 50 + u * 60, 16, -.9, .9), 1, ICE, 1.4, .6 * (1 - u)); }
};
const ROCKS = [[620, 430, 80], [900, 690, 95], [1240, 470, 85], [1500, 720, 70]];
SC.c7_2 = (c, t, D) => {
  const twa = w('water', 0, 2), tle = w('least', 0, 6.5), tmi = w('mind', 0, 9.5), tlo = w('locked', 0, 12.5), tdi = w('disaster', 0, 15);
  const lines = flowLines('rocks', ROCKS, 22, 160, 920); drawFlow(c, lines, t, io(t, twa - .8, 1.6), 1, 170, DIM, t > tle - .2 ? 9 : -1);
  ROCKS.forEach(([x, y, r], i) => { ring(c, x, y, r * .8, ap(t, .2 + i * .1, .6), ICE, .7, 1.6); for (let k = 0; k < 4; k++) gl(c, [[x - r * .5 + k * r * .3, y - r * .3 + (k % 2) * 20], [x - r * .3 + k * r * .3, y + r * .2]], ap(t, .4 + i * .1, .6), ICE, .8, .25); });
  const pr = io(t, tmi - .2, 1.8); c.setLineDash([10, 10]); gl(c, [[200, 560], [1720, 560]], pr, RED, 1.6, .8); c.setLineDash([]);
  if (t > tlo - .2) [400, 760, 1080, 1380].forEach((x, i) => frameRect(c, x, 560, 22, 22, ap(t, tlo - .2 + i * .15, .4), RED, .8, 1.4));
  if (t > tdi - .3) for (const [x, y, r] of ROCKS.filter(R0 => Math.abs(R0[1] - 560) < R0[2] + 40)) { const u = clamp((t - tdi + .3) / 1.4); spiky(c, x - r, 560, 30 + 60 * u, 1, RED, 1 - u, t); }
};
SC.c7_3 = (c, t, D) => {
  const tlo = w('loosen', 0, 2), tgo = w('going', 0, 4), tmi = w('micromanaging', 0, 6), tun = w('unfold', 0, 8.5), top = w('opening', 0, 10.5), tro = w('rock', 0, 12.5);
  const loose = io(t, tlo - .2, 1.5), N0 = [420, 540];
  for (let k = 0; k < 5; k++) ring(c, N0[0], N0[1], (22 + k * 9) * (1 + 1.8 * loose), 1 - .6 * ap(t, tun, 1), k % 2 ? RED : '255,170,150', .6 * (1 - loose) + .15, 1.4, t * (k % 2 ? 1 : -1));
  const S = [1560, 540]; star(c, S[0], S[1], ap(t, tgo - .2, .6), 5, WARM); G(c, S[0], S[1], 140, WARM, .35 * ap(t, tgo, .6));
  const mm = ap(t, tmi - .2, .5) * (1 - ap(t, tun - .3, .8)), R = rng(12); if (mm > 0) for (let i = 0; i < 9; i++) { const pts = [[N0[0] + 60, N0[1]]]; let x = N0[0] + 60, y = N0[1]; for (let k = 0; k < 10; k++) { x += 40 + R() * 70; y += (R() - .5) * 140; pts.push([x, y]); } gl(c, pts, mm, '255,170,160', .9, .5 * mm); }
  const rocks = [[960, 380, 110], [960, 720, 110]]; rocks.forEach(([x, y, r]) => ring(c, x, y, r, ap(t, tun - .6, .8), ICE, .7, 1.6));
  const path = bez([N0[0] + 40, N0[1]], [760, 540], [1100, 540], S, 50), up = io(t, tun - .2, 1.6); gl(c, path, up, GOLD, 1.8, .8);
  G(c, 960, 550, 120, WARM, .4 * ap(t, top - .2, .6)); const ride = io(t, top + .3, D - top - .3), q = pointAt(path, ride * .95);
  node(c, q[0], q[1], 1, .8); if (t > tro - .3) for (let k = 0; k < 2; k++) gl(c, circlePts(960, rocks[k][1], 130, 20, k ? -2.4 : .7, k ? -.7 : 2.4), ap(t, tro - .3, .6), ICE, 1.2, .4);
};
SC.c7_4 = (c, t, D) => {
  const tco = w('coordinating', 0, 2.5), tne = w('negative', 0, 7), tde = w('decide', 0, 8.5), tpo = w('positive', 0, 9.5), ttu = w('turn', 0, 12.5), C0 = [960, 520];
  const al = io(t, tco - .2, 2); [0, 1].forEach(k => { c.save(); c.translate(C0[0], C0[1] - 260 * (1 - ap(t, tne - .4, .1) * 0)); const r = k ? 150 : 120, sp = k ? -1 : 1; c.rotate(sp * (1 - al) * (2 + t * .5)); c.lineWidth = 1.4; c.strokeStyle = `rgba(${k ? ICE : GOLD},${.6 * ap(t, tco - .4, .6) * (1 - ap(t, tne - .6, .6) * .7)})`; for (let i = 0; i < 24; i++) { const a = i * TAU / 24; c.beginPath(); c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a) * (r + (k ? 16 : -16)), Math.sin(a) * (r + (k ? 16 : -16))); c.stroke(); } c.restore(); });
  const m = io(t, tpo - .2, 1.6), E0 = [1180, 600];
  spiky(c, E0[0], E0[1], 70, ap(t, tne - .3, .6), RED, 1 - m, t * .3);
  if (m > 0) { const tri = off => [0, 1, 2, 0].map(i => [E0[0] + Math.cos(off - Math.PI / 2 + i * TAU / 3) * 80, E0[1] + Math.sin(off - Math.PI / 2 + i * TAU / 3) * 80]); gl(c, tri(t * .2), m, GOLD, 2, 1); gl(c, tri(Math.PI + t * .2), m, GOLD, 2, 1); G(c, E0[0], E0[1], 200, WARM, .4 * m); }
  const N = [640, 600]; node(c, N[0], N[1], ap(t, tne - .6, .6), .9); gl(c, [[N[0] + 40, N[1]], [E0[0] - 90, E0[1]]], ap(t, tde - .2, .6), GOLD, 1.4, .7);
  if (t > ttu) ring(c, E0[0], E0[1], 110, ap(t, ttu, 1), GOLD, .7, 1.6, -Math.PI / 2);
};
SC.c7_5 = (c, t, D) => {
  const ttr = w('train', 0, .5), tbe = w("better's", 0, 2), tde = w('deal', 0, 4), tfe = w('fell', 0, 5), tme = w('mess', 0, 7.5), tsu = w('sunshine', 0, 10), tch = w('choosing', 0, 11.5), tmi = w('mirror', 0, 14);
  const A1 = 1 - ap(t, tde - .5, .5), A2 = ap(t, tde - .5, .5) * (1 - ap(t, tsu - .6, .5)), A3 = ap(t, tsu - .6, .5);
  if (A1 > 0) { gl(c, [[200, 640], [1720, 640]], 1, DIM, 1.2, .5 * A1); const tx = 900 + 900 * E.in2(clamp((t - ttr) / 2)); glyph(c, 'train', tx, 600, 1.4, A1, ICE, 1.6); node(c, 520, 610, A1, .8); const g = ap(t, tbe - .3, 1) * A1; gl(c, bez([520, 590], [800, 400], [1100, 380], [1700, 380], 40), g, GOLD, 2, .9); if (g > .5) glyph(c, 'train', 1100 + 300 * clamp((t - tbe - .8) / 2), 340, 1.4, g, GOLD, 1.8); }
  if (A2 > 0) { const j = io(t, tde, .9) * (1 - io(t, tfe, .8)), sep = 1 - j; glyph(c, 'hex', 960 - 60 - 220 * sep, 520, 1.2, A2, ICE, 1.8, A2); glyph(c, 'diamond', 960 + 60 + 220 * sep, 520, 1.2, A2, ICE, 1.8, A2); const cr = ap(t, tme - .3, .5) * A2; if (cr > 0) { const z = []; for (let i = 0; i <= 8; i++) z.push([960 + (i % 2 ? 14 : -14), 440 + i * 20]); gl(c, z, cr, RED, 2, cr); } node(c, 960, 820, A2, .7); }
  if (A3 > 0) { glyph(c, 'sun', 1460, 300, .7, A3, WARM, 1.4, A3 * (1 - ap(t, tch, .6) * .7)); const N = [700, 540]; node(c, N[0], N[1], A3, .9); const ev = [N[0] + 150, N[1]]; ring(c, ev[0], ev[1], 34, ap(t, tch - .2, .5) * A3, GOLD, .9, 1.8); gl(c, [[960, 300], [960, 780]], ap(t, tmi - .3, .6) * A3, ICE, 1.8, .8); ring(c, refl(ev[0]), ev[1], 34, ap(t, tmi + .2, .5) * A3, GOLD, .9, 1.8); node(c, refl(N[0]), N[1], ap(t, tmi + .2, .5) * A3 * .6, .9); }
};
SC.c7_6 = (c, t, D) => {
  const tsp = w('spiral', 0, .5), tb = [w('bad', 0, 1.5), w('bad', 1, 2.3), w('worse', 0, 3.2)], tbr = w('break', 0, 5.5);
  const pos = [[640, 360], [960, 560], [1220, 760]], snap = clamp((t - tbr) / 1.1);
  const sp = []; for (let i = 0; i <= 80; i++) { const u = i / 80, a = u * TAU * 2.2, r = 260 * (1 - u * .7); sp.push([960 + Math.cos(a) * r, 560 + Math.sin(a) * r * .55]); } gl(c, sp, ap(t, tsp - .3, 1.2), '255,140,150', 1, .3 * (1 - snap));
  pos.forEach((p, i) => { const pp = ap(t, tb[i] - .2, .5) * (1 - snap); if (i) gl(c, [pos[i - 1], p], pp, RED, 1.4, .6); ell(c, p[0], p[1], 46 + i * 8, 26 + i * 4, pp, RED, .9, 2); G(c, p[0], p[1], 90 + i * 30, RED, .3 * pp); });
  if (snap > 0) { const p = pos[0], o = 40 * E.out(snap); ell(c, p[0] - o, p[1] - o * .3, 46, 26, 1 - snap, GOLD, .9, 2.4, Math.PI * .5); ell(c, p[0] + o, p[1] + o * .3, 46, 26, 1 - snap, GOLD, .9, 2.4, -Math.PI * .5); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; star(c, p[0] + Math.cos(a) * 140 * snap, p[1] + Math.sin(a) * 90 * snap, (1 - snap) * .9, 2, WARM); } node(c, 960, 560, ap(t, tbr + .5, .8), .9); ring(c, 960, 560, 70, ap(t, tbr + .8, 1), GOLD, .7, 1.4, -Math.PI / 2); }
};
SC.c7_7 = (c, t, D) => {
  const tgo = w('good', 0, 1), tbr = w('brace', 0, 4), tdr = w('drop', 0, 6), twa = w('waves', 0, 8), tru = w('runs', 0, 11.5), tst = w('steady', 0, 14), tri = w('ride', 0, 15.5);
  const amp = 60 + 50 * io(t, twa - .3, 1.5), ph = t * (1.2 + .8 * ap(t, tri - .3, 1));
  for (let k = 0; k < 5; k++) { const pts = []; for (let x = -40; x <= W + 40; x += 20) pts.push([x, wave(x, ph + k * .5, amp + k * 12, 170, 620)]); gl(c, pts, io(t, k * .08, 1), k === 2 ? GOLD : DIM, k === 2 ? 2.4 : 1.1, k === 2 ? 1 : .45); }
  const x0 = 760 + 320 * io(t, tri - .3, D - tri), y = wave(x0, ph + 1, amp + 24, 170, 620) - 24, brace = ap(t, tbr - .2, .4) * (1 - ap(t, twa - .5, .6));
  node(c, x0, y, 1, .9 - .2 * brace); if (brace > 0) for (let k = 0; k < 3; k++) ring(c, x0, y, 50 - k * 8, 1, ICE, .5 * brace);
  const sh = ap(t, tbr, .5) * (1 - ap(t, tdr + .5, .8)); orb(c, x0, 220, 30, sh, '70,60,100', '15,12,25', '170,160,220');
  if (t > tru - .4) for (let i = 0; i < 6; i++) { const xx = x0 + 180 + i * 190, yy = wave(xx, ph + 1, amp + 24, 170, 620); star(c, xx, yy - 34, ap(t, tru - .4 + i * .18, .4) * .9, 3, WARM); }
  if (t > tst) ring(c, x0, y, 70, ap(t, tst, .6), GOLD, .5, 1.2);
  for (let i = 1; i < 26; i++) { const xx = x0 - i * 14; G(c, xx, wave(xx, ph + 1, amp + 24, 170, 620) - 24, 30 * (1 - i / 26), WARM, .25 * (1 - i / 26)); }
  if (tgo) G(c, x0, y, 200, WARM, .2 * ap(t, tgo, .8));
};

// ---------- CHAPTER VIII — YOUR GOAL, YOUR DOOR
SC.c8_1 = (c, t, D) => {
  const tq = w('question', 0, 1.5), tc = w('choose', 0, 4), tg = w('goal', 0, 6), td = w('door', 0, 7), N = [360, 540];
  node(c, N[0], N[1]);
  for (let i = 0; i < 11; i++) { const ey = 160 + i * 76, tr = bez(N, [700, N[1]], [900, ey], [1760, ey], 40), flick = t > tc - .2 && t < tg ? .4 + .6 * Math.abs(Math.sin(t * 6 + i)) : 1; gl(c, tr, io(t, tq - .4 + i * .05, 1), DIM, 1, .35 * flick * (1 - .5 * ap(t, td, .8))); }
  const S = [1560, 420]; star(c, S[0], S[1], ap(t, tg - .2, .6), 6, WARM); G(c, S[0], S[1], 200, WARM, .4 * ap(t, tg - .2, .6));
  glyph(c, 'door', 1040, 560, 1.2, ap(t, td - .3, 1), GOLD, 2); G(c, 1040, 550, 140, WARM, .35 * ap(t, td, .8));
  gl(c, bez([N[0] + 30, N[1]], [800, 560], [980, 600], [1040, 600], 30).concat(bez([1040, 600], [1200, 600], [1400, 450], S, 30)), io(t, td + .2, 1.5), GOLD, 1.6, .7);
};
SC.c8_2 = (c, t, D) => {
  const tch = w('chasing', 0, 3), tpr = w('prestigious', 0, 6.5), tse = w('sensible', 0, 7.5), tim = w('impress', 0, 9), tev = w('everyone', 0, 10.5), tpe = w('pendulums', 0, 14), tge = w('get', 0, 16.5), tno = w('nothing', 0, 18);
  const targets = [['crown', 1420, 300, tpr], ['square', 1180, 470, tse], ['sun', 1560, 560, tim]], hang = ap(t, tpe - .3, .8);
  targets.forEach(([g, x, y, t0], i) => { const sw = hang * .25 * Math.sin(t * 1.8 + i), px = x, py = y - 260; if (hang > 0) gl(c, [[px, py], [x + Math.sin(sw) * 260, py + Math.cos(sw) * 260 - 50]], hang, '220,230,255', 1, .5); const gx = x + Math.sin(sw) * 260 * hang, hol = i === 0 ? ap(t, tno - .3, 1) : 0; glyph(c, g, gx, y, .9, ap(t, t0 - .2, .6), hol > .5 ? '140,140,160' : GOLD, 1.8, 1 - .6 * hol); });
  const R = rng(15), crowd = ap(t, tev - .3, .8); for (let i = 0; i < 26; i++) { const x0 = 200 + R() * 700, y0 = 300 + R() * 600, u = clamp((t - tev) * .12 + R() * .2); star(c, lerp(x0, 1300, u * .5), lerp(y0, 450, u * .5), crowd * .6, 1.8, ICE); }
  const go = io(t, tch - .2, tge - tch + .4), N = lerp2([480, 760], [1420, 400], go), dim = ap(t, tno - .3, 1.2);
  node(c, N[0], N[1], 1 - .55 * dim, .85 - .25 * dim); if (go > 0) gl(c, bez([480, 760], [900, 760], [1200, 600], [1420, 400], 40), go, ICE, 1, .35);
};
SC.c8_3 = (c, t, D) => {
  const ts = w('soul', 0, 1.5), th = w('holiday', 0, 6), tdu = w('duty', 0, 7.5), ttr = w('trophy', 0, 8.5), twa = w('wake', 0, 11), C0 = [960, 480];
  const rise = io(t, twa - 1, 2.5); soulOrb(c, C0[0], C0[1] - 60 * rise, 70, t, ap(t, ts - .4, .8));
  if (t > th - .2) for (let k = 0; k < 7; k++) { const t0 = th - .2 + k * .55, u = clamp((t - t0) / 1.6); if (u <= 0 || u >= 1) continue; const R = rng(k + 70), x = 560 + R() * 800, y = 240 + R() * 300; for (let i = 0; i < 10; i++) { const a = i * TAU / 10; star(c, x + Math.cos(a) * 70 * E.out(u), y + Math.sin(a) * 70 * E.out(u), (1 - u) * .8, 1.6, k % 2 ? WARM : '255,235,200'); } }
  const fade = (t0) => ap(t, t0 - .2, .4) * (1 - ap(t, t0 + .8, .6)); glyph(c, 'square', 620, 760, .9, fade(tdu), ICE, 1.6, fade(tdu)); glyph(c, 'crown', 1300, 760, .9, fade(ttr), ICE, 1.6, fade(ttr)); if (fade(tdu) > 0) glyph(c, 'cross', 620, 760, .9, ap(t, tdu + .3, .3), RED, 2, fade(tdu)); if (fade(ttr) > 0) glyph(c, 'cross', 1300, 760, .9, ap(t, ttr + .3, .3), RED, 2, fade(ttr));
  if (rise > 0) { gl(c, circlePts(960, 2200, 1500, 80, -Math.PI * .72, -Math.PI * .28), rise, WARM, 1.6, .7); const sy = lerp(980, 800, rise); for (let k = 0; k < 14; k++) { const a = -Math.PI + k * Math.PI / 13; gl(c, [[960 + Math.cos(a) * 120, sy + Math.sin(a) * 120], [960 + Math.cos(a) * (180 + 40 * (k % 2)), sy + Math.sin(a) * (180 + 40 * (k % 2))]], rise, GOLD, 1.2, .6 * rise); } G(c, 960, sy, 400, WARM, .35 * rise); }
};
SC.c8_4 = (c, t, D) => {
  const tq = [w('realistic', 0, 3), w('how', 0, 4.5), w('impress', 0, 6.5)], tk = w('kill', 0, 8), tin = w('instead', 0, 11), tim = w('imagine', 0, 12), tli = w('light', 0, 15), the = w('heaviness', 0, 17), C0 = [960, 520];
  const choke = ap(t, tk - .2, .8) * (1 - ap(t, tin - .2, .6)), grow = io(t, tim, 2.5), flare = ap(t, tli - .2, .6) * (1 - ap(t, the - .3, .6) * .5);
  star(c, C0[0], C0[1], (.6 - .4 * choke + .4 * grow) * (.8 + .2 * Math.sin(t * (choke > .3 ? 14 : 2))), 3 + 4 * grow, WARM); G(c, C0[0], C0[1], 80 + 260 * grow + 200 * flare, WARM, .3 + .4 * flare);
  tq.forEach((t0, i) => { const a = t * .7 + i * TAU / 3, r = 260 - 170 * choke, gone = ap(t, tin - .3, .8); glyph(c, 'q', C0[0] + Math.cos(a) * r, C0[1] + Math.sin(a) * r * .7, .9, ap(t, t0 - .2, .6), ICE, 1.8, 1 - gone); if (gone > 0 && gone < 1) for (let k = 0; k < 6; k++) star(c, C0[0] + Math.cos(a) * r + Math.cos(k) * 80 * gone, C0[1] + Math.sin(a) * r * .7 + Math.sin(k * 2) * 80 * gone, 1 - gone, 1.4, ICE); });
  if (choke > 0) ring(c, C0[0], C0[1], 90, choke, RED, .5, 1.2);
  if (flare > 0) for (let k = 0; k < 12; k++) { const a = k * TAU / 12 + t * .1; gl(c, [[C0[0] + Math.cos(a) * 70, C0[1] + Math.sin(a) * 70], [C0[0] + Math.cos(a) * (130 + 40 * (k % 2)), C0[1] + Math.sin(a) * (130 + 40 * (k % 2))]], flare, GOLD, 1.3, .7); }
  const hv = ap(t, the - .3, .6); if (hv > 0) { const G2 = [1440, 640]; orb(c, G2[0], G2[1] + 30 * hv, 46, hv * .8, '70,60,100', '15,12,25', '170,160,220'); for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1; gl(c, [[G2[0] - 20, G2[1] + 90 + u * 50], [G2[0], G2[1] + 108 + u * 50], [G2[0] + 20, G2[1] + 90 + u * 50]], hv, '200,170,255', 1.4, .6 * (1 - u)); } }
};
SC.c8_5 = (c, t, D) => {
  const tdo = w('door', 0, .5), tpa = w('path', 0, 2.5), tfi = w('fits', 0, 3.5), tdr = w('drain', 0, 5.5), tti = w('time', 0, 8.5), tdi = w('disappears', 0, 9.5), C0 = [1080, 560];
  glyph(c, 'door', C0[0], C0[1], 2.6, io(t, tdo - .3, 1.2), GOLD, 2.2); G(c, C0[0], C0[1] - 40, 260, WARM, .3 * ap(t, tdo, 1));
  const pth = bez([260, 900], [600, 900], [900, 760], [C0[0], C0[1] + 150], 40); gl(c, pth, io(t, tpa - .3, 1), GOLD, 1.6, .7);
  const q = pointAt(pth, .3 + .55 * io(t, tpa, D - tpa)); node(c, q[0], q[1], 1, .8); if (t > tfi) { gl(c, GL('door', q[0], q[1] - 6, .45)[0], ap(t, tfi - .1, .6), WARM, 1.4, .8); }
  if (t > tdr - .2) for (let k = 0; k < 10; k++) { const u = ((t - tdr) * .7 + k / 10) % 1, a = k * TAU / 10; star(c, q[0] + Math.cos(a) * 200 * (1 - u), q[1] + Math.sin(a) * 160 * (1 - u), ap(t, tdr - .2, .5) * u * .8, 1.6, WARM); }
  const cl = ap(t, tti - .3, .5) * (1 - ap(t, tdi, 1.4)); if (cl > 0) { ring(c, C0[0], C0[1] - 40, 300, cl, ICE, .5 * cl, 1.2); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; gl(c, [[C0[0] + Math.cos(a) * 280, C0[1] - 40 + Math.sin(a) * 280], [C0[0] + Math.cos(a) * 300, C0[1] - 40 + Math.sin(a) * 300]], cl, ICE, 1.2, .5 * cl); } const ha = -Math.PI / 2 + t * 1.5; gl(c, [[C0[0], C0[1] - 40], [C0[0] + Math.cos(ha) * 230, C0[1] - 40 + Math.sin(ha) * 230]], cl, ICE, 1.4, .6 * cl); }
};
SC.c8_6 = (c, t, D) => {
  const tgo = w('goal', 0, 4), tdo = w('door', 0, 5.5), tm = [w('money', 0, 9), w('recognition', 0, 10), w('people', 0, 11.5)], tsi = w('side', 0, 14), ttr = w('track', 0, 16);
  const pth = bez([220, 760], [700, 760], [1100, 400], [1700, 340], 60), cum = cumLen(pth); gl(c, pth, io(t, .2, 1.4), GOLD, 1.8, .7, cum);
  const S = pth[pth.length - 1]; star(c, S[0], S[1], ap(t, tgo - .3, .6), 6, WARM); G(c, S[0], S[1], 180, WARM, .4 * ap(t, tgo, .6));
  const dq = pointAt(pth, .42, cum); glyph(c, 'door', dq[0], dq[1] - 30, .9, ap(t, tdo - .3, .8), GOLD, 1.8);
  const prog = .12 + .7 * io(t, tdo, D - tdo), N = pointAt(pth, prog, cum); node(c, N[0], N[1], 1, .9);
  const sats = [['dollar', WARM], ['sun', GOLD], ['person', ICE]]; sats.forEach(([g, col], i) => { const p = ap(t, tm[i] - .2, .6); if (p <= 0) return; const a = t * 1.1 + i * TAU / 3, trail = ap(t, tsi - .3, 1), back = pointAt(pth, Math.max(0, prog - .06 * (i + 1)), cum); const orbit = [N[0] + Math.cos(a) * 110, N[1] + Math.sin(a) * 70]; const q = lerp2(orbit, back, trail * .7); glyph(c, g, q[0], q[1], .4, p, col, 1.5); if (g === 'person') for (let k = 0; k < 3; k++) star(c, q[0] + (k - 1) * 30, q[1] + 40, p * .7, 1.6, ICE); });
  if (t > ttr) gl(c, pth, ap(t, ttr - .2, 1), WARM, 3, .4, cum);
};
SC.c8_7 = (c, t, D) => {
  const tch = w('chase', 0, 1), tfl = w('flips', 0, 5), tth = w('theory', 0, 10.5), tte = w('test', 0, 13), fl = io(t, tfl - .2, 1.2), k = Math.cos(Math.PI * fl), cond = io(t, tth - .6, 1.2);
  c.save(); c.translate(960, 0); c.scale(Math.max(.03, Math.abs(k)) * (1 - .8 * cond), 1); c.translate(-960, 0);
  const a = 1 - cond;
  if (fl < .5) { const N = [560 + 200 * clamp(t / 4), 540]; node(c, N[0], N[1], a, .9); [['dollar', WARM], ['sun', GOLD]].forEach(([g, col], i) => { const x = N[0] + 240 + 80 * Math.sin(t * 1.3 + i) + 60 * t, y = 420 + i * 240; glyph(c, g, Math.min(1700, x), y, .55, ap(t, tch - .2 + i * .2, .5), col, 1.5, a); gl(c, [N, [Math.min(1700, x) - 50, y]], ap(t, tch, .5), RED, 1, .3 * a); }); star(c, 1500, 260, .25 * a, 3, ICE); }
  else { const N = [760, 600], S = [1460, 380]; node(c, N[0], N[1], a, .9); star(c, S[0], S[1], a, 6, WARM); G(c, S[0], S[1], 160, WARM, .4 * a); gl(c, [N, S], 1, GOLD, 1.6, .6 * a); [['dollar', WARM], ['sun', GOLD], ['person', ICE]].forEach(([g, col], i) => { const ang = t * 1.1 + i * TAU / 3; glyph(c, g, N[0] - 120 - i * 70 + Math.cos(ang) * 20, N[1] + 60 + Math.sin(ang) * 30, .4, 1, col, 1.4, a); }); }
  c.restore();
  if (cond > 0) { mandala(c, 960, 480, 55, t, cond, .8 * (1 - ap(t, tte - .3, .4) * .5)); glyph(c, 'flask', 960, 500, 1.2, ap(t, tte - .3, .8), ICE, 2); }
};
