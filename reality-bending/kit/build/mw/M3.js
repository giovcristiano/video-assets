// VI THE COUNT (e6), VII THE OTHER MULTIVERSES (e11), VIII THE CHOICE (e7)

// ---------- VI. THE COUNT
SC.e6_1 = (c, t, D) => {
  const tm = w('many', 0, .6), tt = w('there', 0, 1.6);
  lattice(c, t, io(t, tm - .3, 2.2), { nx: 4, ny: 2, nz: 4, sp: 130, hl: [[0, 0, 0]], hlA: ap(t, 0, .6), col: '150,180,255' });
  G(c, 960, 520, 180, WARM, .12 * ap(t, tt, 1));
};
function bodyPts(cx, cy, s) { return [circlePts(cx, cy - 60 * s, 46 * s, 40), [[cx - 150 * s, cy + 200 * s], ...circlePts(cx, cy + 200 * s, 150 * s, 36, Math.PI, TAU).slice(1), [cx + 150 * s, cy + 200 * s]]]; }
function inBody(R, cx, cy, s) { if (R() < .2) { const a = R() * TAU, r = Math.sqrt(R()) * 40 * s; return [cx + Math.cos(a) * r, cy - 60 * s + Math.sin(a) * r]; } for (;;) { const x = (R() - .5) * 280 * s, y = 200 * s - R() * 140 * s; if (Math.hypot(x, y - 200 * s) < 140 * s) return [cx + x, cy + y]; } }
SC.e6_2 = (c, t, D) => {
  const tb = w('body', 0, 1.6), tr = w('radioactive', 0, 3.2), tp = w('potassium', 0, 4.6), tth = w('thousands', 0, 7.2), tq = w('quantum', 0, 12.2), tc = w('cells', 0, 14.6);
  const s = 1.3, cx = 960, cy = 380, pb = ap(t, 0, 1.2);
  bodyPts(cx, cy, s).forEach(P => gl(c, P, pb, ICE, 1.3, .6));
  if (t > tr - .3) { const rate = lerp(2, 14, ap(t, tth - .3, 1.5)), n = Math.floor((t - tr + .3) * rate);
    for (let k = Math.max(0, n - 30); k < n; k++) { const R = rng(k * 7 + 1), q = inBody(R, cx, cy, s), st = tr - .3 + k / rate, u = (t - st) / 1.1; if (u < 0 || u > 1) continue; star(c, q[0], q[1], (1 - u) * .9, 2.2, WARM); ring(c, q[0], q[1], 4 + 26 * u, 1, GOLD, .45 * (1 - u), 1); } }
  const pq = ap(t, tq - .3, .8); if (pq > 0) G(c, cx, cy + 60, 260, VIO, .08 * pq);
  const pc = ap(t, tc - .4, .9); for (let k = 0; k < 7; k++) { const an = k * TAU / 6, r = k ? 46 : 0; glyph(c, 'hex', 1420 + Math.cos(an) * r * 1.0, 520 + Math.sin(an) * r, .45, clamp(pc * 1.4 - k * .08), ICE, 1, .5); }
  if (pc > 0) { star(c, 1420, 520, pc * (.6 + .4 * Math.sin(t * 6)), 3, WARM); gl(c, [[cx + 110, cy + 200], [1370, 520]], pc, DIM, 1, .3); }
};
SC.e6_3 = (c, t, D) => {
  const tbr = w('branch', 0, 2.4), tl = w('lab', 0, 3.8), ti = w('inside', 0, 4.6), tco = w('constantly', 0, 5.4), tn = w('number', 0, 7.2), tbe = w('beyond', 0, 12.6);
  const s = .85, cx = 500, cy = 400; bodyPts(cx, cy, s).forEach(P => gl(c, P, ap(t, 0, .8), ICE, 1.2, .5));
  glyph(c, 'flask', 340, 760, .45, ap(t, tl - .3, .6) * (1 - ap(t, ti, .8)), DIM, 1.2, .6);
  if (t > tbr - .4) for (let k = 0; k < 10; k++) { const R = rng(k * 13 + 5), q = inBody(R, cx, cy, s), u = ((t - tbr + .4) * .5 + k * .1) % 1; star(c, q[0], q[1], .8 * (1 - u), 2, WARM); gl(c, [q, [q[0] + 30 * u + 10, q[1] - 22 * u]], u * 2, GOLD, 1, .6 * (1 - u)); gl(c, [q, [q[0] + 30 * u + 10, q[1] + 22 * u]], u * 2, GOLD, 1, .6 * (1 - u)); }
  const dep = 1 + 7 * io(t, tn - .4, tbe - tn + 1.4), C0 = [1230, 540], RM = 360;
  let lvl = [[C0[0], C0[1], 0]];
  for (let d = 0; d < Math.ceil(dep); d++) { const g = clamp(dep - d), nxt = [], r1 = RM * Math.pow((d + 1) / 8, .75), da = TAU / Math.pow(2, d + 2);
    for (const q of lvl) for (const sg of (d === 0 ? [0, 1, 2, 3] : [-1, 1])) { const an = d === 0 ? sg * TAU / 4 + .4 : q[2] + sg * da * .5, e = [C0[0] + Math.cos(an) * r1, C0[1] + Math.sin(an) * r1 * .92, an]; gl(c, [[q[0], q[1]], lerp2(q, e, g)], 1, d > 4 ? DIM : ICE, Math.max(.6, 1.3 - d * .12), .55 * Math.pow(.84, d)); if (d >= 6 && g > .9) star(c, e[0], e[1], .35, 1, '200,215,255'); nxt.push(e); }
    lvl = nxt; }
  node(c, C0[0], C0[1], ap(t, tn - .4, .6), .55);
  const hz = ap(t, tbe - .3, 1.5); if (hz > 0) G(c, 1230, 540, 420, '150,180,255', .14 * hz);
};
SC.e6_4 = (c, t, D) => {
  const tst = w('strangest', 0, 1), tco = w('count', 0, 5.6), tne = w('neat', 0, 8.6), ttr = w('tree', 0, 10.2), ttw = w('twigs', 0, 12), tde = w('delta', 0, 14.6), tch = w('channels', 0, 15.6), tno = w('now', 0, 21);
  const fade = io(t, tde - .4, 1.6), pn = io(t, tne - .6, 1.6), O = [440, 540], wf = ap(t, 0, 1) * (1 - ap(t, tne - .8, .8));
  for (let k = 0; k < 26; k++) { const R = rng(k + 515), x = 420 + R() * 1080 + 30 * Math.sin(t * .3 + k), y = 240 + R() * 600 + 20 * Math.cos(t * .25 + k); orb(c, x, y, 8 + R() * 8, wf * (.5 + .5 * R())); if (t > tco - .3 && k < 6) G(c, x, y, 30, WARM, .4 * wf * ap(t, tco - .3 + k * .25, .4)); }
  let lvl = [O]; const ends = [];
  for (let d = 0; d < 4; d++) { const nxt = [], dx = 230, dy = 340 / Math.pow(2, d + .3); for (const q of lvl) for (const sg of [-1, 1]) { const e = [q[0] + dx, q[1] + sg * dy]; gl(c, [q, e], clamp(pn * 4 - d), ICE, 1.3, .7 * (1 - fade)); nxt.push(e); } lvl = nxt; }
  lvl.forEach((q, i) => { star(c, q[0], q[1], ap(t, ttw - .3 + i * .06, .4) * (1 - fade), 2.6, WARM); });
  const ptc = ap(t, tco - .3, .7) * (1 - ap(t, tne - .4, .6)); for (let k = 0; k < 5; k++) gl(c, k < 4 ? [[880 + k * 26, 470], [880 + k * 26, 610]] : [[860, 600], [990, 480]], clamp(ptc * 5 - k), DIM, 1.4, .6);
  const dl = deltaGen(29, O, 0, 220, 6, .7); if (fade > 0) drawDelta(c, dl, Math.max(0, t - tde + .4) * 1.3, 1, .85 * fade, ICE, fade);
  glyph(c, 'q', 1500, 300, .6, ap(t, tno - .4, .8), GOLD, 1.4, .8);
};
SC.e6_5 = (c, t, D) => {
  const td = w('dodge', 0, 1), th = w('honest', 0, 2.6), tm = w('maths', 0, 3.8), tw = w('weight', 0, 8.6), thc = w('headcount', 0, 11.6);
  const O = [620, 540], E0 = [[1360, 260], [1380, 400], [1400, 540], [1380, 680], [1360, 820]], W0 = [.2, .2, .2, .2, .2], W1 = [.05, .3, .45, .14, .06];
  const g = io(t, tw - .6, 1.6), wt2 = W0.map((x, i) => lerp(x, W1[i] * (1 + .12 * Math.sin(t * 1.3 + i)), g));
  fork(c, O, E0, wt2, ap(t, tm - .5, 1.2), ICE, .85);
  E0.forEach((e, i) => { orb(c, e[0] + 40, e[1], 8 + 26 * wt2[i], ap(t, tm + i * .1, .7) * .9); });
  node(c, O[0], O[1], ap(t, 0, .6), .8);
  const tp = ap(t, thc - .4, .7), x0 = 820; for (let k = 0; k < 5; k++) gl(c, k < 4 ? [[x0 + k * 26, 840], [x0 + k * 26, 940 - 20]] : [[x0 - 18, 900], [x0 + 100, 852]], clamp(tp * 5 - k), DIM, 1.3, .6 * (1 - ap(t, thc + .9, .8)));
  glyph(c, 'cross', x0 + 40, 880, .5, ap(t, thc + .7, .4), RED, 1.2, .5 * (1 - ap(t, thc + 1.8, .8)));
};
SC.e6_6 = (c, t, D) => {
  const tb = w('branch', 0, 1.8), tch = w('channel', 0, 4.4), tv = w('vast', 0, 6.4), tob = w('observable', 0, 7.6), tr = w('rounding', 0, 9), tev = w('everywhere', 0, 12), tbi = w('billions', 0, 13.2);
  const zo = io(t, tch - .2, tv - tch + 1.2), sc = lerp(1.5, .8, io(t, tch, tr - tch + 1.5));
  channelClose(c, t, 1 - zo, ap(t, tb - .5, .8), GOLD);
  if (zo > 0) { c.save(); c.translate(960, 540); c.scale(sc, sc); c.translate(-960, -540);
    const dls = [0, 1, 2, 3, 4, 5].map(k => deltaGen(50 + k, [960, 540], k * TAU / 6 + .3, 150, 5, .6)), P = dls[0].paths[5], F = pointAt(P.pth, .55, P.cum);
    dls.forEach((dl, k) => drawDelta(c, dl, Math.max(0, t - tch) * 1.3 + (k ? 0 : 3), 1, (k === 0 ? .8 : .55) * zo, k === 0 ? ICE : DIM, zo, 1 / sc));
    gl(c, P.pth, 1, GOLD, 1.4 / sc, .7 * zo, P.cum); node(c, F[0], F[1], zo, .4); ring(c, F[0], F[1], 10, ap(t, tob - .3, .6), GOLD, .9, 1); c.restore(); }
  const pe = ap(t, tev - .3, 2); if (pe > 0) for (let k = 0; k < 40; k++) { const R = rng(k + 90), x = 960 + (R() - .5) * 1500, y = 540 + (R() - .5) * 760, u = ((t - tev) * .4 + R()) % 1; star(c, x, y, pe * .5 * Math.sin(Math.PI * u), 1.5, '200,215,255'); }
  if (t > tbi - .3) G(c, 960, 540, 520, '140,170,255', .07 * ap(t, tbi - .3, 1));
};

// ---------- VII. THE OTHER MULTIVERSES
const LV = [90, 170, 250, 330];
function levelRings(c, t, p, bright = [1, 1, 1, 1], cols = [ICE, ICE, GOLD, VIO], labA = 1, cx = 960, cy = 540) {
  LV.forEach((r, i) => { const pi = clamp(p * 4 - i); ring(c, cx, cy, r, pi, cols[i], .55 * bright[i], 1.3, -Math.PI / 2 + t * .03 * (i % 2 ? -1 : 1)); if (pi > .9) label(c, ROMAN[i + 1], cx, cy - r - 14, labA * bright[i] * .7, 18, '230,220,200', 3); });
}
SC.e11_1 = (c, t, D) => {
  const to = w('only', 0, 2.4), tmv = w('multiverse', 0, 3.6), t03 = w('2003', 0, 6.2), tte = w('tegmark', 0, 8), tf = w('four', 0, 11.4), ts = w('stranger', 0, 13.6);
  const tr = treeGen(3, [880, 540], 45, 3, [1040, 540]); const sm = 1 - ap(t, tf - .6, .8);
  drawTree(c, tr, Math.max(0, t - to + .5) * 2, 1, .8 * sm, 0); node(c, 880, 540, ap(t, 0, .6) * sm, .5);
  tag(c, '2003', 960, 200, ap(t, t03 - .2, .6) * .8); tag(c, 'TEGMARK', 960, 880, ap(t, tte - .2, .6) * .6);
  levelRings(c, t, io(t, tf - .3, 1.8));
  if (t > ts - .3) LV.forEach((r, i) => { const u = ap(t, ts - .3 + i * .25, .8); G(c, 960, 540 - r, 30, [ICE, ICE, GOLD, VIO][i], .5 * u); });
  if (t > tmv - .3) for (let k = 0; k < 8; k++) { const an = k * TAU / 8 + t * .1; star(c, 960 + Math.cos(an) * 400, 540 + Math.sin(an) * 330, ap(t, tmv - .3 + k * .05, .5) * .4 * sm, 1.6, '200,215,255'); }
};
SC.e11_2 = (c, t, D) => {
  const tu = w('universe', 0, 3), te = w('edge', 0, 4.4), tl = w('light', 0, 5.8), tb = w('bang', 0, 9.2), tst = w('stops', 0, 12.4), tf = w('forever', 0, 15), tm = w('matter', 0, 16), tsr = w('strange', 0, 19.6);
  const C0 = [960, 540], R0 = 220, pe = io(t, te - .5, 1.2);
  node(c, C0[0], C0[1], ap(t, 0, .6), .6); ring(c, C0[0], C0[1], R0, pe, GOLD, .7, 1.5);
  const pin = ap(t, tu - .3, 1.2); for (let k = 0; k < 40; k++) { const R = rng(k + 400), an = R() * TAU, r = Math.sqrt(R()) * (R0 - 15); star(c, C0[0] + Math.cos(an) * r, C0[1] + Math.sin(an) * r, pin * (.3 + .4 * R()), 1.4, '200,215,255'); }
  if (t > tl - .3) for (let k = 0; k < 10; k++) { const an = k * TAU / 10 + .2, u = ((t - tl + .3) * .35 + k * .1) % 1; const q = [C0[0] + Math.cos(an) * R0 * (1 - u), C0[1] + Math.sin(an) * R0 * (1 - u)]; G(c, q[0], q[1], 10, WARM, .7 * ap(t, tl - .3, .6) * (1 - ap(t, tst, 1)) * Math.sin(Math.PI * u)); }
  const pb = ap(t, tst - .3, 1.6); if (pb > 0) for (let k = 0; k < 60; k++) { const R = rng(k + 700), an = R() * TAU, r = R0 + 30 + R() * 520; const x = C0[0] + Math.cos(an) * r * 1.4, y = C0[1] + Math.sin(an) * r * .8; if (y < 170 || y > 910) continue; star(c, x, y, clamp(pb * 2 - r / 520) * (.3 + .4 * R()), 1.5, '200,215,255'); }
  const pf = ap(t, tf - .4, 1.8); if (pf > 0) for (let k = 0; k < 6; k++) { const an = k * TAU / 6, q = [C0[0] + Math.cos(an) * R0 * 2.05, C0[1] + Math.sin(an) * R0 * 2.05]; ring(c, q[0], q[1], R0, clamp(pf * 1.5 - k * .08), DIM, .35, 1); if (t > tm - .3) G(c, q[0], q[1], 90, '150,180,255', .12 * ap(t, tm - .3, 1)); }
  if (t > tsr - .3) G(c, C0[0], C0[1], 160, WARM, .2 * ap(t, tsr - .3, 1));
};
const PAT = [[[.2, .3], [.7, .2], [.5, .6], [.3, .8], [.8, .7]], [[.3, .2], [.8, .4], [.2, .6], [.6, .8], [.5, .4]], [[.5, .2], [.2, .4], [.8, .5], [.4, .7], [.7, .8]], [[.2, .2], [.5, .5], [.8, .2], [.3, .8], [.7, .7]]];
SC.e11_3 = (c, t, D) => {
  const tar = w('arrange', 0, 2.6), tre = w('repeating', 0, 7), tco = w('copy', 0, 11.2), tten = w('ten', 0, 12.2), tdi = w('digits', 0, 17.4), tbo = w('body', 0, 25);
  const gf = 1 - ap(t, tdi + .4, 1.2), X0 = 470, Y0 = 380, S = 120, cells = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) cells.push([X0 + i * S, Y0 + j * S, (i * 3 + j * 5 + (i * j) % 3) % 4]);
  cells.forEach(([x, y, k], n) => { const p = ap(t, .1 + n * .04, .6) * gf; if (p <= 0) return; const rep = io(t, tre - .3 + k * .25, .8);
    frameRect(c, x, y, S - 16, S - 16, p, rep > 0 ? [ICE, GOLD, VIO, '200,215,255'][k] : DIM, .3 + .25 * rep, 1);
    PAT[k].forEach(([u, v]) => star(c, x - 48 + u * 96, y - 48 + v * 96, p * .8, 1.8, rep > 0 ? WARM : '200,215,255')); });
  const A = cells[0], B = cells[27], pc = ap(t, tco - .4, 1) * gf;
  if (pc > 0) { const arc = bez([A[0], A[1] - 60], [A[0] + 200, 200], [B[0] - 200, 200], [B[0], B[1] - 60], 40); gl(c, arc, pc, GOLD, 1.4, .8); node(c, A[0], A[1], pc * .7, .45); node(c, B[0], B[1], pc * .7, .45); }
  const pn = ap(t, tten - .3, 1); if (pn > 0) { const x = 860, y = 250; gold(c, '10', x, y, 60, pn, 4); gold(c, '10', x + 82, y - 38, 36, pn, 3); gold(c, '28', x + 136, y - 64, 24, pn, 2); label(c, 'METRES', x + 250, y - 6, pn * .65, 20, '230,220,200', 5); }
  const ps = ap(t, tdi - .3, 1); if (ps > 0) { const n = Math.floor(160 * ap(t, tdi - .5, 4)); for (let k = 0; k < n; k++) { const x = 300 + k * 7.2, y = 620 + 26 * Math.sin(k * .21 + t); star(c, x, y, ps * .7 * (1 - k / 220), 1.3, WARM); } }
  const pbo = ap(t, tbo - .6, 1); if (pbo > 0) { bodyPts(1520, 520, .62).forEach(P => gl(c, P, pbo, ICE, 1.2, .6)); G(c, 1520, 600, 140, WARM, .2 * pbo); }
};
SC.e11_4 = (c, t, D) => {
  const tl = w('laws', 0, .6), th = w('history', 0, 1.6), ttw = w('twin', 0, 2.6), tdi = w('different', 0, 8.4), tin = w('infinite', 0, 11), tco = w('copies', 0, 14), tth = w('there', 0, 18.4);
  const sh = io(t, tin - .3, 2), sc = lerp(1, .55, sh), u = clamp((t - ttw + .5) / 9);
  const path = (x0, div) => { const o = []; for (let k = 0; k <= 60; k++) { const v = k / 60, dv = Math.max(0, v - .62) * div; o.push([x0 - 180 + 360 * v, 540 + 70 * Math.sin(v * 9) * (1 - dv * 1.5) - 260 * dv * dv * 4]); } return o; };
  const dg = ap(t, tdi - .4, 1.2);
  [[560, 0], [1360, dg]].forEach(([x0, dv], k) => { const xc = lerp(x0, 960 + (k ? 1 : -1) * 230, sh); c.save(); c.translate(xc, 540); c.scale(sc, sc); c.translate(-x0, -540);
    frameRect(c, x0, 540, 420, 360, ap(t, tl - .4 + k * .2, .8), k ? ICE : WARM, .5, 1.3);
    const P = path(x0, dv), cum = cumLen(P); gl(c, P, u, k && dv > 0 ? VIO : GOLD, 1.3, .7, cum); const q = pointAt(P, Math.max(.001, u), cum); node(c, q[0], q[1], ap(t, th - .4, .7) * .9, .45);
    c.restore(); });
  const pc = ap(t, tco - .4, 1.5); if (pc > 0) for (let k = 0; k < 12; k++) { const an = k * TAU / 12 + .2, r = 520 + 40 * (k % 2); const x = 960 + Math.cos(an) * r * 1.1, y = 540 + Math.sin(an) * r * .62; frameRect(c, x, y, 110, 90, clamp(pc * 2 - k * .1), DIM, .35, 1); node(c, x, y, clamp(pc * 2 - k * .1) * .4, .25, '200,215,255'); }
  if (t > tth - .3) G(c, 960, 540, 600, '140,170,255', .08 * ap(t, tth - .3, 1));
};
const BUB = (() => { const R = rng(808), o = []; for (let k = 0; k < 15; k++) o.push([360 + R() * 1200, 260 + R() * 560, 60 + R() * 70, R() * 6, k % 4]); o[6] = [1180, 560, 120, 2.2, 0]; return o; })();
SC.e11_5 = (c, t, D) => {
  const tin = w('inflation', 0, 6), tst = w('stops', 0, 9.4), tsp = w('spawning', 0, 11), tbu = w('bubble', 0, 12.8), tco = w('constants', 0, 17), tde = w('dead', 0, 23.4), tra = w('rare', 0, 24.6), tpe = w('people', 0, 29);
  const pg = ap(t, 0, 1.2), ex = 1 + .15 * Math.sin(t * .2) + .2 * io(t, tin - .3, 4);
  for (let k = -6; k <= 6; k++) { gl(c, [[960 + k * 110 * ex, 180], [960 + k * 110 * ex, 900]], pg, DIM, .8, .12); }
  for (let k = -3; k <= 3; k++) gl(c, [[300, 540 + k * 110 * ex], [1620, 540 + k * 110 * ex]], pg, DIM, .8, .12);
  BUB.forEach(([x, y, r, d0, ty], i) => {
    const st = tsp - .5 + d0 * .7 * (tco - tsp + 2) / 4.2, g = io(t, st, 1.6); if (g <= 0) return;
    const dead = i !== 6 ? ap(t, tde - .4 + i * .03, 1) : 0, live = i === 6 ? ap(t, tra - .4, 1) : 0, a = 1 - .7 * dead, rr = r * g;
    ring(c, x, y, rr, g, i === 6 && live > 0 ? GOLD : (ty === 2 ? VIO : ICE), .55 * a, 1.2);
    if (ty === 0) for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + t * .3; star(c, x + Math.cos(an) * rr * .5, y + Math.sin(an) * rr * .5, g * a * .6, 1.6, '200,215,255'); }
    if (ty === 1) ring(c, x, y, rr * .5, g, ICE, .4 * a, 1, t);
    if (ty === 2) gl(c, psiPts(x - rr * .7, x + rr * .7, y, xx => rr * .25 * Math.sin((xx - x) / 8 + t * 2), 30), g, VIO, 1, .5 * a);
    if (ty === 3) G(c, x, y, rr * .7, VIO, .15 * a);
    if (live > 0) { G(c, x, y, rr * 1.4, WARM, .25 * live); for (let k = 0; k < 9; k++) { const an = k * 2.4, rr2 = rr * (.2 + .6 * ((k * .37) % 1)); star(c, x + Math.cos(an) * rr2, y + Math.sin(an) * rr2, live * .9, 2, WARM); } glyph(c, 'person', x, y + 8, .4, ap(t, tpe - .4, .8), WARM, 1.2); }
  });
};
SC.e11_6 = (c, t, D) => {
  const tth = w('three', 0, .6), tmw = w('many', 0, 3.4), tbr = w('branches', 0, 8), tva = w('variety', 0, 10.4), tsa = w('same', 0, 12), tar = w('arranged', 0, 16);
  const tr = treeGen(64, [300, 540], 140, 5, [860, 540]); drawTree(c, tr, Math.max(0, t - tth + .4) * 1.4, 1, .85, 0);
  label(c, 'III', 300, 440, ap(t, tth - .2, .6) * .7, 20, '230,220,200', 3);
  const cells = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) cells.push([1160 + i * 120, 400 + j * 140, (i + j * 2) % 4]);
  const sh = io(t, tar - .3, 2.4);
  cells.forEach(([x, y, k], n) => { const p = ap(t, tbr - .4 + n * .05, .6), xx = x + 18 * Math.sin(n * 2.1) * sh, yy = y + 16 * Math.cos(n * 1.3) * sh; frameRect(c, xx, yy, 96, 96, p, DIM, .4, 1); PAT[k].forEach(([u, v]) => star(c, xx - 38 + u * 76, yy - 38 + v * 76, p * .7, 1.6, '200,215,255')); });
  label(c, 'I', 1340, 300, ap(t, tbr - .2, .6) * .7, 20, '230,220,200', 3);
  const L = tr.leaves, pl = io(t, tsa - .4, 1.4);
  [0, 3, 6, 9].forEach((ci, i) => { const lf = L[Math.floor((i + .5) * L.length / 4)], q = lf.pts[lf.pts.length - 1], cl = cells[ci]; gl(c, bez(q, [q[0] + 150, q[1]], [cl[0] - 200, cl[1]], [cl[0] - 50, cl[1]], 24), clamp(pl * 1.3 - i * .1), GOLD, 1, .5); G(c, q[0], q[1], 24, WARM, .5 * pl); });
};
SC.e11_7 = (c, t, D) => {
  const tf = w('four', 0, .8), tde = w('deep', 0, 3.2), tmt = w('mathematical', 0, 7.2), tre = w('reality', 0, 9.6), tla = w('laws', 0, 14.4), tph = w('philosophy', 0, 18.2);
  const dim = ap(t, tph - .3, 1.4), col = k => dim > .5 ? DIM : [GOLD, ICE, VIO, WARM, ICE, GOLD, VIO][k];
  const sp = ap(t, tf - .4, 1) * (1 - ap(t, tmt - .5, 1)); if (sp > 0) { const o = []; for (let a = 0; a < TAU * 3; a += .1) { const r = 6 + a * 22 * (1 + .1 * Math.sin(t)); o.push([960 + Math.cos(a + t * .4) * r, 540 + Math.sin(a + t * .4) * r * .6]); } gl(c, o, sp * io(t, tf - .4, 2.6), VIO, 1, .5); }
  node(c, 960, 540, ap(t, tmt - .3, .8) * (1 - .5 * dim), .5);
  for (let k = 0; k < 7; k++) { const an = -Math.PI / 2 + k * TAU / 7 + t * .03, x = 960 + Math.cos(an) * 400, y = 540 + Math.sin(an) * 280, p = io(t, tmt - .3 + k * .35, 1.2), a = 1 - .55 * dim; if (p <= 0) continue;
    if (k === 0) mandala(c, x, y, 26, t, p, a, col(0), 1);
    if (k === 1) lattice(c, t, p * a, { cx: x, cy: y, nx: 1, ny: 1, nz: 1, sp: 40, zoff: 300, f: 300 });
    if (k === 2) sphereWire(c, x, y, 60, t * .5, p, col(2), a);
    if (k === 3) glyph(c, 'swirl', x, y, .9, p, col(3), 1.2, a, t * .4);
    if (k === 4) for (let j = 0; j < 3; j++) glyph(c, 'hex', x, y, .45 + j * .35, p, col(4), 1.1, a * (.8 - j * .2), t * .2 * (j % 2 ? -1 : 1));
    if (k === 5) glyph(c, 'pentagon', x, y, 1, p, col(5), 1.2, a, -t * .25);
    if (k === 6) { const o = []; for (let j = 0; j <= 7; j++) { const aa = -Math.PI / 2 + j * TAU * 3 / 7 + t * .2; o.push([x + Math.cos(aa) * 62, y + Math.sin(aa) * 62]); } gl(c, o, p, col(6), 1.2, a); }
    if (t > tre - .2) gl(c, [[960, 540], [x, y]], ap(t, tre - .2 + k * .08, .6), DIM, 1, .2 * a); }
  if (t > tla - .3) ring(c, 960, 540, 470, ap(t, tla - .3, 1.2), DIM, .2 * (1 - dim * .5), 1, t * .05);
};
SC.e11_8 = (c, t, D) => {
  const tmv = w('multiverse', 0, 1.4), twh = w('which', 0, 2.6), tcl = w('claims', 0, 5), tev = w('evidence', 0, 6.6), tf1 = w('four', 1, 8.6), tbet = w('bet', 0, 10), tcos = w('cosmology', 0, 12.4), tfo = w('forever', 0, 15.6), tbw = w('between', 0, 18.6), teq = w('equation', 0, 21), tte = w('test', 0, 23.4);
  const d4 = ap(t, tf1 - .3, 1), b1 = ap(t, tcos - .3, 1), b3 = ap(t, tbw - .3, 1), ev = ap(t, tev - .3, 1.2);
  const br = [lerp(.8, .5 + .7 * b1, ev), lerp(.8, .55, ev), lerp(.8, .6 + .6 * b3, ev), lerp(.8, .45, ev) * (1 - .55 * d4)];
  levelRings(c, t, io(t, 0, Math.max(1.6, tmv)), br, [ICE, ICE, GOLD, VIO]);
  glyph(c, 'q', 960, 540, .5, ap(t, twh - .3, .6) * (1 - ap(t, tcl, .8)), GOLD, 1.4);
  glyph(c, 'q', 960, 540 - 330, .32, ap(t, tbet - .3, .6) * (1 - ap(t, tcos, .8)), VIO, 1.3, .8);
  if (t > tfo - .3) G(c, 960, 450, 60, ICE, .5 * ap(t, tfo - .3, .8) * (1 - ap(t, tbw, 1)));
  if (t > teq - .3) { const u = (t * .25) % 1, an = -Math.PI / 2 + u * TAU; G(c, 960 + Math.cos(an) * 250, 540 + Math.sin(an) * 250, 30, WARM, .8 * ap(t, teq - .3, .6)); const o = []; for (let k = 0; k <= 80; k++) { const a = an - k * .02; o.push([960 + Math.cos(a) * (250 + 10 * Math.sin(k * .6)), 540 + Math.sin(a) * (250 + 10 * Math.sin(k * .6))]); } gl(c, o, ap(t, teq - .3, .6), GOLD, 1.2, .6); }
  if (t > tte - .3) for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + .3; glyph(c, 'check', 960 + Math.cos(an) * 290, 540 + Math.sin(an) * 290, .28, ap(t, tte - .3 + k * .08, .5), GOLD, 1.4); }
};

// ---------- VIII. THE CHOICE
SC.e7_1 = (c, t, D) => {
  const tev = w('every', 0, 1.6), tv = w('video', 0, 2), tw = w('wrong', 0, 3.8), ti = w('interesting', 0, 6);
  const dm = 1 - ap(t, ti - .3, 1) * .7;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const x = 640 + i * 160, y = 400 + j * 140, p = ap(t, .1 + (i + j) * .08, .5); glyph(c, 'play', x, y, .42, p, DIM, 1.1, .6 * dm); gl(c, [[x + 34, y], [x + 60, y - 18]], p, DIM, 1, .4 * dm); gl(c, [[x + 34, y], [x + 60, y + 18]], p, DIM, 1, .4 * dm); glyph(c, 'cross', x + 52, y - 36, .2, ap(t, tw - .2 + (i + j) * .03, .4), RED, 1.2, .5 * dm); }
  const pi = ap(t, ti - .3, .8); node(c, 960, 540, pi, 1); if (pi > 0) ring(c, 960, 540, 70 + 8 * Math.sin(t * 2), pi, GOLD, .6, 1.3);
};
const FORK = { O: [520, 540], E: [[1320, 280], [1340, 450], [1340, 630], [1320, 800]] };
SC.e7_2 = (c, t, D) => {
  const tp = w('pop', 0, .6), tch = w('choice', 0, 4), tsp = w('splits', 0, 5), tj = w('job', 0, 8), tex = w('ex', 0, 9.6), tja = w('japan', 0, 11), tro = w('road', 0, 12.6), tt1 = w('taken', 1, 14.4);
  const g = io(t, tsp - .4, 1.4); node(c, FORK.O[0], FORK.O[1], ap(t, 0, .6), .9);
  if (t > tch - .3) ring(c, FORK.O[0], FORK.O[1], 60, ap(t, tch - .3, .6), GOLD, .5 * (1 - ap(t, tsp, .8)), 1.3);
  const all = ap(t, tro - .3, 1);
  FORK.E.forEach((e, i) => { const pts = bez(FORK.O, [800, FORK.O[1]], [900, e[1]], e, 30); gl(c, pts, g, i === 0 || all > 0 ? GOLD : ICE, 1.3, .5 + .4 * all); const q = pointAt(pts, g); node(c, q[0], q[1], g * .6, .4, '200,215,255'); });
  [['briefcase', tj], ['heart', tex], ['sun', tja]].forEach(([gn, t0], i) => glyph(c, gn, FORK.E[i][0] + 110, FORK.E[i][1], .5, ap(t, t0 - .3, .7), WARM, 1.3));
  glyph(c, 'q', FORK.E[3][0] + 110, FORK.E[3][1], .45, ap(t, tro - .3, .7), DIM, 1.3, .7);
  if (t > tt1 - .3) FORK.E.forEach((e, i) => G(c, e[0], e[1], 40, WARM, .5 * ap(t, tt1 - .3 + i * .08, .6)));
};
SC.e7_3 = (c, t, D) => {
  const tq = w('quite', 0, .5), tth = w('theory', 0, 1.4);
  const r = io(t, tq - .3, 1.8); node(c, FORK.O[0], FORK.O[1], 1, .9);
  FORK.E.forEach((e, i) => { const pts = bez(FORK.O, [800, FORK.O[1]], [900, e[1]], e, 30); gl(c, pts, 1 - r * (i === 1 ? .0 : 1), i === 1 ? GOLD : ICE, 1.3, i === 1 ? .8 : .5 * (1 - r)); });
  glyph(c, 'briefcase', FORK.E[0][0] + 110, FORK.E[0][1], .5, 1, WARM, 1.3, 1 - r); glyph(c, 'heart', FORK.E[1][0] + 110, FORK.E[1][1], .5, 1, WARM, 1.3, 1 - r * .2); glyph(c, 'sun', FORK.E[2][0] + 110, FORK.E[2][1], .5, 1, WARM, 1.3, 1 - r);
  glyph(c, 'q', 960, 300, .55, ap(t, tth - .3, .6), GOLD, 1.4, .8);
};
SC.e7_4 = (c, t, D) => {
  const tq = w('quantum', 0, 1), tpa = w('particle', 0, 3), tat = w('atom', 0, 5.8), tde = w('decisions', 0, 8.4), tbr = w('brain', 0, 9.6), tco = w('coin', 0, 15.2), tbi = w('billions', 0, 16.4), tor = w('ordinary', 0, 21), tin = w('inputs', 0, 23.4), tan = w('answer', 0, 28.6);
  const lf = 1 - ap(t, tbr + .5, 1) * .55;
  const pp = io(t, 0, Math.max(1.2, tpa)); gl(c, [[300, 400], [420, 400]], pp, ICE, 1.2, .7 * lf); for (const s of [-1, 1]) gl(c, bez([420, 400], [480, 400], [500, 400 + s * 60], [560, 400 + s * 60], 16), pp, ICE, 1.2, .7 * lf); star(c, lerp(300, 420, pp), 400, pp * lf, 2.6, WARM);
  const pa = ap(t, tat - .3, .7); glyph(c, 'atom', 430, 640, .6, pa, WARM, 1.3, lf * ghostA(t, 0)); glyph(c, 'atom', 430, 660, .6, pa, ICE, 1.3, lf * .6 * ghostA(t, 1), .6);
  const net = netGen(17, 34, 1180, 540, 300, 220), pn = ap(t, tbr - .5, 2); drawNet(c, net, t, pn, .9, ICE, ap(t, tbi - .3, 1));
  const pc = ap(t, tco - .3, .6) * (1 - ap(t, tco + 1.5, .8)); if (pc > 0) { gl(c, circlePts(1180, 230, Math.max(1.5, 40 * Math.abs(Math.cos(t * 5))), 40, 0, TAU, 40), 1, GOLD, 1.4, .8 * pc); glyph(c, 'cross', 1180, 230, .5, ap(t, tco + .6, .4), RED, 1.3, .5 * pc); }
  if (t > tin - .4) { const g = ap(t, tin - .4, 1); [380, 540, 700].forEach((y, i) => { gl(c, [[760, y], [880, 540]], g, GOLD, 1.2, .55); const u = ((t - tin) * .6 + i * .3) % 1; const q = lerp2([760, y], [880, 540], u); G(c, q[0], q[1], 10, WARM, .7 * g); }); }
  const pa2 = ap(t, tan - .4, .8); if (pa2 > 0) { gl(c, [[1480, 540], [1600, 540]], pa2, GOLD, 1.6, .8); node(c, 1630, 540, pa2, .5); }
  if (t > tor - .3) G(c, 1180, 540, 260, '150,180,255', .08 * ap(t, tor - .3, 1));
};
SC.e7_5 = (c, t, D) => {
  const tj = w('job', 0, 1.6), tn0 = w('no', 0, 4.2), tma = w('majority', 0, 6.6), tn1 = w('no', 1, 8.6), ty = w('yes', 0, 11), tim = w('imagined', 0, 14.6);
  const tr = treeGen(91, [380, 540], 190, 5, [1500, 300]); drawTree(c, tr, Math.max(0, t - tn0 + .6) * 1.25, 1, .75, 0);
  node(c, 380, 540, ap(t, 0, .6), .8); glyph(c, 'briefcase', 380, 400, .45, ap(t, tj - .3, .7), WARM, 1.3, .8);
  const L = tr.leaves, gi = Math.floor(L.length * .2);
  L.forEach((l, i) => { const q = l.pts[l.pts.length - 1]; if (i === gi) { const p = ap(t, ty - .3, .8); star(c, q[0], q[1], p, 3, WARM); if (p > 0) ring(c, q[0], q[1], 18 + 4 * Math.sin(t * 3), p, GOLD, .6, 1.2); } else { const p = ap(t, tma - .3 + i * .015, .5); ring(c, q[0], q[1], 6, p, ICE, .7, 1.2); } });
  if (t > tn1 - .3) G(c, 1200, 540, 380, '150,180,255', .1 * ap(t, tn1 - .3, 1));
  const pim = ap(t, tim - .3, 1); if (pim > 0) { const pts = bez([380, 540], [700, 760], [1100, 860], [1500, 820], 30); gl(c, pts, pim, DIM, 1, .35 * (1 - ap(t, tim + 1.2, 1))); orb(c, 1500, 820, 14, pim * .5 * (1 - ap(t, tim + 1.2, 1))); }
};
SC.e7_6 = (c, t, D) => {
  const ttn = w('tiny', 0, 3), tno = w('noisy', 0, 6.4), tch = w('chaotic', 0, 8.2), tbl = w('blows', 0, 11.4), tat = w('atmosphere', 0, 15), tst = w('storm', 0, 18.6);
  const u = clamp((t - .2) / Math.max(4, D - .5)), n = Math.floor(2500 * E.inOut(u));
  if (n > 2) for (const [x0, col] of [[1, GOLD], [1.0004, ICE]]) { const P = lorenzPath(x0).slice(Math.max(0, n - 900), n).map(q => lzP(q, 960, 560, 13)); gl(c, P, 1, col, 1.2, .7); const h = P[P.length - 1]; star(c, h[0], h[1], .9, 3, col === GOLD ? WARM : '200,220,255'); }
  const pn = ap(t, tno - .3, .8) * (1 - ap(t, tbl, 1)); if (pn > 0) for (let k = 0; k < 20; k++) { const R = rng(k + Math.floor(t * 8)); star(c, 960 + (R() - .5) * 900, 560 + (R() - .5) * 600, pn * .25, 1.2, '200,215,255'); }
  const pS = ap(t, tst - .4, .9); glyph(c, 'swirl', 1520, 300, .9, pS, ICE, 1.3, .8, t * .6);
  if (n < 60) { const q0 = lzP(lorenzPath(1)[0], 960, 560, 13); star(c, q0[0], q0[1], ap(t, 0, .6), 3, WARM); G(c, q0[0], q0[1], 50, WARM, .4 * ap(t, 0, .6)); }
};
SC.e7_7 = (c, t, D) => {
  const ts = w('seconds', 0, 1), ty = w('years', 0, 3.6), tl = w('lifetime', 0, 5.2), tap = w('apart', 0, 7.8), tdr = w('dramatic', 0, 15.6), tth = w('thousand', 0, 18.4), tti = w('tipped', 0, 19.6);
  const O = [360, 540], grow = io(t, ts - .6, tl - ts + 2.6), spread = lerp(.05, 1, io(t, ty - .3, tap - ty + 1.2));
  for (let k = 0; k < 9; k++) { const R = rng(k + 200), s = (k - 4) / 4, off = [0, 1, 2, 3, 4, 5].map(() => (R() - .5) * 60), pts = []; for (let i = 0; i <= 60; i++) { const v = i / 60; let y = O[1] + s * 330 * Math.pow(v, 1.8) * spread; for (let j = 1; j < 6; j++) y += off[j] * spread * E.inOut(clamp(v * 6 - j)); pts.push([O[0] + 1180 * v, y]); }
    gl(c, pts, grow, k === 4 ? GOLD : ICE, 1.1, k === 4 ? .8 : .45);
    if (t > tth - .3) for (let j = 1; j < 6; j++) { const q = pts[j * 10]; star(c, q[0], q[1], ap(t, tth - .3 + j * .1 + k * .02, .4) * .6, 1.8, WARM); } }
  node(c, O[0], O[1], ap(t, 0, .6), .8);
  const pd = ap(t, tdr - .4, .7) * (1 - ap(t, tdr + 1.2, .6)); if (pd > 0) { fork(c, [880, 230], [[1060, 180], [1060, 280]], [.5, .5], pd, VIO, .8); glyph(c, 'cross', 980, 230, .5, ap(t, tdr + .3, .4), RED, 1.3, .5 * pd); }
  if (t > tti - .3) G(c, 960, 540, 420, WARM, .06 * ap(t, tti - .3, 1));
};
SC.e7_8 = (c, t, D) => {
  const tw = w('twist', 0, .8), tme = w('meaningless', 0, 3.6), tca = w('carefully', 0, 7.4), tha = w('hat', 0, 10.4), tmo = w('most', 0, 12.4), tfo = w('forward', 0, 14.6), tdf = w('defenders', 0, 17), tchg = w('change', 0, 21.8);
  const O = [600, 540], E0 = [[1380, 260], [1400, 400], [1410, 540], [1400, 680], [1380, 820]], W0 = [.2, .2, .2, .2, .2], W1 = [.04, .1, .62, .16, .08], W2 = [.06, .52, .22, .12, .08];
  const g = io(t, tmo - .5, 1.6), sw = t > tchg - .3 ? .5 + .5 * Math.sin((t - tchg) * .9 - Math.PI / 2) : 0;
  const ws = W0.map((x, i) => lerp(x, lerp(W1[i], W2[i], sw), g));
  fork(c, O, E0, ws, ap(t, tme - .6, 1.2), GOLD, .9);
  node(c, O[0], O[1], ap(t, 0, .6), 1);
  if (t > tca - .3) for (let k = 0; k < 3; k++) { const u = ((t - tca + .3) * .5 + k / 3) % 1; ring(c, O[0], O[1], 30 + 70 * u, 1, GOLD, .5 * (1 - u) * ap(t, tca - .3, .6), 1.2); }
  const ph = ap(t, tha - .3, .6) * (1 - ap(t, tmo - .3, .6)); if (ph > 0) { for (let k = 0; k < 5; k++) { const R = rng(k + Math.floor(t * 3)); star(c, 1000 + (R() - .5) * 200, 540 + (R() - .5) * 300, ph * .6, 2, '200,215,255'); } }
  E0.forEach((e, i) => orb(c, e[0] + 50, e[1], 8 + 34 * ws[i], ap(t, tme + i * .1, .6) * .9));
  if (t > tfo - .3) G(c, 1460, lerp(540, lerp(540, 400, sw), 1), 120, WARM, .2 * ap(t, tfo - .3, 1));
};
SC.e7_9 = (c, t, D) => {
  const tca = w('careful', 0, .5), tcn = w('cancelled', 0, 2), tst = w('steer', 0, 4.6), tbu = w('bulk', 0, 5.6);
  const bend = io(t, tst - .5, 2), path = x => 540 + 170 * Math.sin((x - 300) / 300) * (1 - bend) - 200 * bend * Math.sin((x - 300) / 1300 * Math.PI) + 40 * Math.sin(t * .6 + x / 200);
  const P = []; for (let x = 300; x <= 1620; x += 12) P.push([x, path(x)]); gl(c, P, ap(t, tca - .4, 1), GOLD, 1.5, .7);
  for (let k = 0; k < 44; k++) { const R = rng(k + 50), x = 380 + ((t * 60 + R() * 1200) % 1200), lag = path(x - 60 - R() * 60), y = lag + (R() - .5) * 110 * (1 - .4 * ap(t, tbu - .3, 1)); star(c, x, y, ap(t, R() * .8, .5) * .7 * Math.sin(Math.PI * (x - 380) / 1200), 2, k % 5 ? '200,215,255' : WARM); }
  const pc = ap(t, tcn - .3, .6) * (1 - ap(t, tcn + 1.4, .8)); glyph(c, 'cross', 960, 260, .5, pc, RED, 1.2, .35);
};
