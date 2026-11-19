// COLD OPEN (e0), I THE DARK ROOM (e1), II THE GAPS (e2), III THE BOTTLENECK (e3)
SC.e0_1 = (c, t, D) => {
  const ts = w('screen', 0, 2), tn = w('not', 0, 3.2), tp = w('picture', 0, 5), tg = w('guess', 0, 8), tc = w('colours', 0, 11), te = w('edges', 0, 12), tl = w('live', 0, 14.5);
  const EY = [470, 580], SX = 1290, SY = 540, bp = ap(t, tp - .4, 1.2);
  frameRect(c, SX, SY, 560, 330, ap(t, .15, 1), ICE, .9 * (1 - .6 * bp), 1.8);
  eye(c, EY[0], EY[1], 1.25, ap(t, .2, 1), ICE, .95, { look: [14, 0] });
  const L = [[SX - 280, SY], [EY[0] + 135, EY[1]]]; gl(c, L, ap(t, ts - .6, .9), ICE, 1.2, .5 * (1 - .7 * ap(t, tn, 1))); pulses(c, L, t, { n: 4, sp: .35, col: ICE, a: .7 * ap(t, ts - .2, .6) * (1 - ap(t, tn, 1)), r: 6 });
  glyph(c, 'cross', (L[0][0] + L[1][0]) / 2, (L[0][1] + L[1][1]) / 2, .5, ap(t, tn - .1, .5), RED, 1.5, .8 * (1 - ap(t, tp + 1, 1)));
  brain(c, 470, 330, .62, bp, GOLD, .95, { glow: .25 + .08 * Math.sin(t * 2), glowCol: GOLD });
  const P = bez([590, 320], [820, 250], [980, 380], [SX - 280, SY - 70], 30), P2 = bez([590, 350], [800, 430], [960, 580], [SX - 280, SY + 70], 30);
  dashPts(c, P, ap(t, tp + .3, 1.2), GOLD, 1.2, .6); dashPts(c, P2, ap(t, tp + .5, 1.2), GOLD, 1.2, .6);
  pulses(c, P, t, { n: 3, sp: .3, col: GOLD, a: .8 * ap(t, tp + 1, .8), r: 7 }); pulses(c, P2, t, { n: 3, sp: .3, col: GOLD, a: .8 * ap(t, tp + 1.2, .8), r: 7, ph: .4 });
  frameRect(c, SX, SY, 560, 330, ap(t, tg - .4, 1.2), GOLD, .95, 2);
  [[-150, -40, RED], [0, 40, GOLD], [150, -30, VIO]].forEach(([dx, dy, col], i) => { const q = ap(t, tc - .2 + i * .25, .7), y = SY + dy + 6 * Math.sin(t * 1.3 + i); G(c, SX + dx, y, 60, col, .45 * q); ring(c, SX + dx, y, 34, q, col, .85, 1.5); });
  frameRect(c, SX, SY, 596, 366, ap(t, te - .3, .9), WARM, .5, 1);
  if (t > tl - .3) { const u = ((t - tl + .3) % 2.2) / 2.2; ring(c, SX, SY, 60 + 240 * u, 1, GOLD, .35 * (1 - u) * ap(t, tl - .3, .5), 1.2); }
};
SC.e0_2 = (c, t, D) => {
  const th = w('hallucination', 0, 9), tm = w('machinery', 0, 10.5), tk = w('check', 0, 15.5), tey = w('eyes', 0, 16.5), ter = w('ears', 0, 17), ta = w('away', 0, 19), tpa = w('painting', 0, 22);
  const C0 = [960, 540], free = io(t, ta - .2, 1.4), EL = [420, 540], ER = [1500, 540];
  brain(c, C0[0], C0[1], .95, ap(t, .2, 1.2), ICE, .95, { glow: .12 + .2 * ap(t, th - .3, 1), glowCol: GOLD });
  const gp = ap(t, th - .6, 1.2); for (let k = 0; k < 12; k++) { const an = k * TAU / 12 + t * (.1 + .12 * free), R0 = 250, R1 = 250 + (36 + 130 * free) * (.7 + .3 * Math.sin(t * 1.1 + k)); gl(c, [[C0[0] + Math.cos(an) * R0 * 1.15, C0[1] + Math.sin(an) * R0 * .85], [C0[0] + Math.cos(an + .22) * R1 * 1.15, C0[1] + Math.sin(an + .22) * R1 * .85]], gp, GOLD, 1.3, .55); }
  ell(c, C0[0], C0[1], 236 * 1.15, 236 * .85, ap(t, tm - .3, 1.2), GOLD, .3, 1);
  const ck = ap(t, tk - 1.2, .9) * (1 - free), sa = 1 - .75 * free;
  eye(c, EL[0], EL[1], .95, ap(t, Math.min(tey, 6) - 3.5, .9), ICE, .95 * sa, { look: [16, 0] });
  for (let k = 0; k < 3; k++) gl(c, circlePts(ER[0] + 40, ER[1], 34 + k * 26, 16, Math.PI * .7, Math.PI * 1.3), ap(t, Math.min(ter, 6.4) - 3.6 + k * .12, .7), ICE, 1.5, (.9 - k * .2) * sa);
  star(c, ER[0] + 40, ER[1], ap(t, 3, .6) * sa, 3);
  const LL = [[EL[0] + 105, EL[1]], [C0[0] - 232, C0[1]]], LR = [[ER[0] - 6, ER[1]], [C0[0] + 232, C0[1]]];
  gl(c, LL, ck, ICE, 1.3, .7); gl(c, LR, ck, ICE, 1.3, .7); pulses(c, LL, t, { n: 3, sp: .4, col: ICE, a: .9 * ck, r: 7 }); pulses(c, LR, t, { n: 3, sp: .4, col: ICE, a: .9 * ck, r: 7, ph: .3 });
  if (t > tpa - .5) for (let k = 0; k < 3; k++) { const u = ((t - tpa + .5 + k * .9) % 2.7) / 2.7; ell(c, C0[0], C0[1], (250 + 200 * u) * 1.15, (250 + 200 * u) * .85, 1, GOLD, .3 * (1 - u) * ap(t, tpa - .5, .8), 1.2); }
};
SC.e0_3 = (c, t, D) => {
  const T4 = [w('receives', 0, 3.5), w('holes', 0, 5), w('experiments', 0, 8.5), w('wrong', 0, 13.5)], ti = w('into', 0, 15), X = [480, 800, 1120, 1440], Y = 520;
  gl(c, [[X[0], Y + 130], [X[3], Y + 130]], ap(t, .2, 2.2), DIM, 1, .4);
  X.forEach((x, i) => { const q = ap(t, Math.min(T4[i], 1.2 + i * 2.6) - .9, .8), y = Y + 8 * Math.sin(t * 1.1 + i * 1.4), hl = ap(t, ti - .2 + i * .1, .5), col = i === 3 ? RED : GOLD;
    ring(c, x, y, 92, q, col, .5 + .3 * hl, 1.3, t * .1 + i); G(c, x, y, 130, col, .1 * q + .12 * hl);
    if (i === 0) glyph(c, 'bolt', x, y, .8, q, WARM, 1.6);
    if (i === 1) { eye(c, x, y, .6, q, ICE, 1, {}); ring(c, x + 34, y + 6, 9, q, RED, .9, 1.4); }
    if (i === 2) glyph(c, 'flask', x, y, .8, q, ICE, 1.6);
    if (i === 3) glyph(c, 'cross', x, y, .8, q, RED, 1.6);
    star(c, x, Y + 130, q, 3); });
  const sw = io(t, ti - .3, 1.5); if (sw > 0) { gl(c, [[X[0], Y + 130], [lerp(X[0], X[3], sw), Y + 130]], 1, GOLD, 1.8, .9); node(c, lerp(X[0], X[3], sw), Y + 130, .9, .45); }
};
SC.e1_1 = (c, t, D) => {
  const tsk = w('skull', 0, 3), td = w('dark', 0, 5), tl = w('light', 0, 9), tso = w('sound', 0, 11.5), tp = w('pulses', 0, 19);
  const cx = 960, cy = 550, S = 2.15, dk = ap(t, td - .4, 1.2), B = [cx - 12, cy - 105];
  head(c, cx, cy, S, ap(t, .4, 2), DIM, .85);
  brain(c, B[0], B[1], .86, ap(t, .2, 1.4), ICE, .95 - .4 * dk * (1 - ap(t, tp - .5, 1)), { flip: true, glow: .08 + .25 * ap(t, tp, 1), glowCol: WARM });
  glyph(c, 'sun', 1570, 300, .9, ap(t, tl - 1.4, .9), GOLD, 1.5, .9);
  for (let k = 0; k < 5; k++) { const e = [1212 + k * 5, 436 + k * 30], A0 = [1500, 336 + k * 26]; gl(c, [A0, e], ap(t, tl - .9 + k * .1, .9), GOLD, 1.1, .55); pulses(c, [A0, e], t, { n: 2, sp: .5, col: GOLD, a: .6 * ap(t, tl - .3, .6), r: 5, ph: k * .2 }); gl(c, [[e[0] - 4, e[1] - 9], [e[0] - 4, e[1] + 9]], ap(t, tl + .2, .5), RED, 1.5, .7); }
  for (let k = 0; k < 4; k++) { const u = (t * .3 + k / 4) % 1, r = 60 + 330 * u; gl(c, circlePts(300, 610, r, 14, -.5, .5), 1, ICE, 1.3, .5 * ap(t, tso - 1.2, .8) * Math.sin(Math.PI * u)); }
  star(c, 300, 610, ap(t, tso - 1.2, .6), 4); gl(c, [[712, 560], [712, 660]], ap(t, tso + .1, .5), RED, 1.5, .6);
  const N = [bez([1128, 556], [1060, 560], [1010, 520], [B[0] + 60, B[1] + 30], 20), bez([930, 612], [940, 560], [960, 520], [B[0] + 10, B[1] + 40], 16), bez([905, 880], [900, 760], [915, 660], [B[0] - 50, B[1] + 110], 20)];
  N.forEach((P, i) => { gl(c, P, ap(t, tp - .8 + i * .25, .9), WARM, 1.2, .5); pulses(c, P, t, { n: 3, sp: .55, col: WARM, a: .95 * ap(t, tp - .3 + i * .25, .6), r: 7, ph: i * .21 }); });
  tag(c, 'DARK', B[0], 248, ap(t, td - .2, .6) * .6 * (1 - ap(t, tl - .6, .8)));
};
SC.e1_2 = (c, t, D) => {
  const te = w('eye', 0, 2.6), ta = w('ear', 0, 5.4), tf = w('fingertip', 0, 7), tl = w('label', 0, 9), tc = w('clicks', 0, 14.5), tm = w('millions', 0, 15.6), tca = w('causing', 0, 21);
  const Y = [370, 540, 710], X0 = 470, X1 = 1250, BR = [1460, 540], many = ap(t, tm - .3, 1.2), src = [Math.min(te, 2) - 1.4, ta - .8, tf - .8];
  brain(c, BR[0], BR[1], .74, ap(t, .3, 1.2), ICE, .95, { glow: .3 * ap(t, tca - .5, 1), glowCol: GOLD });
  Y.forEach((y, i) => { const q = ap(t, src[i], .8), P = bez([X0, y], [900, y], [1060, lerp(y, 540, .5)], [X1, lerp(y, 540, .72)], 30), cum = cumLen(P), fl = Math.exp(-Math.pow((t - tc) * 2.5, 2));
    gl(c, P, q, DIM, 1.2, .6, cum);
    const n = 4 + Math.round(9 * many); for (let k = 0; k < n; k++) { const u = (t * .3 + k / n + i * .13) % 1, pt = pointAt(P, u, cum), al = q * Math.sin(Math.PI * u); gl(c, [[pt[0], pt[1] - 11], [pt[0], pt[1] + 11]], 1, WH, 1.6, .8 * al); G(c, pt[0], pt[1], 10 + 12 * fl, WH, (.3 + .4 * fl) * al); }
    if (i === 0) eye(c, 350, y, .62, q, ICE, 1, {});
    if (i === 1) { for (let k = 0; k < 3; k++) gl(c, circlePts(318, y, 18 + k * 18, 12, -.6, .6), ap(t, src[1] + k * .1, .6), ICE, 1.4, .9 - k * .2); star(c, 312, y, q, 3); }
    if (i === 2) hand(c, 350, y + 50, .5, q, ICE, 1, {});
    const la = ap(t, tl - .5 + i * .2, .6) * (1 - ap(t, tc - .4, .8)), lx = 760 + i * 70; frameRect(c, lx, y - 46, 78, 36, la, GOLD, .7 * la, 1.1); glyph(c, 'q', lx, y - 46, .22, la, GOLD, 1.2, .8 * la); });
  glyph(c, 'q', BR[0], BR[1] - 200, .6, ap(t, tca - .6, .8), GOLD, 1.6, .9);
};
SC.e1_3 = (c, t, D) => {
  const th = w('helmholtz', 0, 5.5), ty = w('1867', 0, 7), tr = w('recording', 0, 10.5), tco = w('conclusion', 0, 12), tca = w('cause', 0, 19), ti = w('instantly', 0, 20.2), tin = w('inference', 0, 24);
  glyph(c, 'person', 430, 470, 1.15, ap(t, 1.2, 1), WARM, 1.5); tag(c, 'HELMHOLTZ', 430, 640, ap(t, th - .2, .6) * .8); tag(c, '1867', 430, 678, ap(t, ty - .2, .6) * .7, GOLD);
  const rc = ap(t, tr - .5, .6) * (1 - ap(t, tco + .6, .8)); glyph(c, 'play', 1180, 250, .5, rc, ICE, 1.4, rc); glyph(c, 'cross', 1180, 250, .62, ap(t, tr + .25, .5), RED, 1.4, .8 * rc);
  const C0 = [1180, 560], R = rng(41), n = 46, settle = .6 * ap(t, tca - .3, 1.2);
  for (let k = 0; k < n; k++) { const an = k * TAU / n, jx = (R() - .5) * 46, jy = (R() - .5) * 46; if ((k > 7 && k < 15) || (k > 27 && k < 33)) continue;
    star(c, C0[0] + Math.cos(an) * 200 + jx * (1 - settle) + 3 * Math.sin(t * 1.3 + k), C0[1] + Math.sin(an) * 200 + jy * (1 - settle) + 3 * Math.cos(t * 1.1 + k), ap(t, .4 + k * .04, .8) * (.6 + .4 * Math.sin(t * 2 + k)), 2.6); }
  gl(c, circlePts(C0[0], C0[1], 200, 90, -Math.PI / 2 + t * .04, -Math.PI / 2 + t * .04 + TAU), ap(t, tco - .4, 2.2), GOLD, 1.8, .85);
  if (t > ti - .2) { const u = clamp((t - ti + .2) / 1.4); ring(c, C0[0], C0[1], 200 + 120 * u, 1, GOLD, .5 * (1 - u), 1.3); }
  gl(c, [[560, 470], [C0[0] - 250, 520]], ap(t, 2.4, 1.2), DIM, 1, .35);
  tag(c, 'UNCONSCIOUS INFERENCE', C0[0], 860, ap(t, tin - 1.4, .8) * .8, GOLD);
};
SC.e1_4 = (c, t, D) => {
  const td = w('detective', 0, 7.5), tcl = w('clues', 0, 9.5), tw = w('wrong', 0, 12.5), tg = w('gaps', 0, 16), te = w('enormous', 0, 22.5);
  const N = 9, Y = 560, xs = k => 960 + (k - 4) * 150, gapK = [2, 5, 6], present = k => !gapK.includes(k), big = ap(t, te - 1.4, 1.6);
  const lx = lerp(330, 1590, io(t, td - .3, Math.max(4, tg - td + 1.5)));
  for (let k = 0; k < N; k++) { const x = xs(k), keep = [0, 4, 8].includes(k) ? 1 : 1 - big; if (present(k)) star(c, x, Y + 4 * Math.sin(t * 1.2 + k), ap(t, .3 + k * .12, .6) * keep, 4.2, '200,215,255');
    if (k === N - 1) continue; const x2 = xs(k + 1), seen = clamp((lx - x) / 150), solid = present(k) && present(k + 1); if (seen <= 0) continue;
    if (solid) { gl(c, [[x, Y], [x2, Y]], seen, GOLD, 1.5, .8 * (1 - big)); dashed(c, [x, Y], [x2, Y], seen, GOLD, 1.3, .7 * big, 8); }
    else { const wr = (k === 1 || k === 2) ? ap(t, tw - .3, .9) : 0, PP = quadPts([x, Y], [(x + x2) / 2, Y + lerp(-46, 76, wr)], [x2, Y], 16); dashPts(c, PP, seen, GOLD, 1.3, .75 * (1 - wr)); dashPts(c, PP, seen, RED, 1.3, .8 * wr); } }
  glyph(c, 'lens', lx, Y - 6, 1.1, ap(t, Math.min(td, 3) - 1.5, .8), WARM, 1.7, 1 - .5 * big); G(c, lx, Y, 110, WARM, .16 * ap(t, 1.6, .8));
  tag(c, 'CLUES', 960, Y + 160, ap(t, tcl - .2, .6) * .6 * (1 - ap(t, tg, 1))); tag(c, 'GUESS', 960, Y - 160, ap(t, tg - .2, .6) * .7, GOLD);
};
SC.e2_1 = (c, t, D) => {
  const th = w('hole', 0, 2.6), tn = w('nerve', 0, 6), tse = w('sensors', 0, 10.5), tma = w('mariotte', 0, 14), ty = w('1660s', 0, 16), tsm = w('small', 0, 18.5), tmo = w('moons', 0, 22.5), tne = w('never', 0, 25);
  const C0 = [700, 520], R = 235, an0 = -.16, ex = [C0[0] + Math.cos(an0) * R, C0[1] + Math.sin(an0) * R], p0 = ap(t, .2, 1.4);
  ring(c, C0[0], C0[1], R, p0, ICE, .9, 1.8, Math.PI);
  gl(c, circlePts(C0[0] - R + 16, C0[1], 70, 20, Math.PI * .62, Math.PI * 1.38, 96), p0, ICE, 1.6, .9);
  ell(c, C0[0] - R + 62, C0[1], 22, 62, clamp(p0 * 1.3 - .3), ICE, .6, 1.3);
  for (let k = 0; k < 40; k++) { const an = -1.25 + k * 2.5 / 39; if (Math.abs(an - an0) < .13) continue; star(c, C0[0] + Math.cos(an) * (R - 14), C0[1] + Math.sin(an) * (R - 14), ap(t, Math.min(tse, 5) - 3 + k * .03, .5) * (.65 + .35 * Math.sin(t * 2.2 + k)), 2.4, '255,225,170'); }
  const NV = k => bez([ex[0] - 6, ex[1] + k * 20], [ex[0] + 120, ex[1] + k * 22 + 10], [ex[0] + 230, ex[1] + 70 + k * 22], [ex[0] + 400, ex[1] + 110 + k * 22], 20);
  [-1, 1].forEach(k => gl(c, NV(k), ap(t, tn - .9, 1.2), WARM, 1.5, .8)); pulses(c, NV(0), t, { n: 4, sp: .4, col: WARM, a: .8 * ap(t, tn - .2, .8), r: 6 });
  [-.75, .4, .95].forEach((an, i) => { const L = [[C0[0] - R - 240, C0[1] + (i - 1) * 64], [C0[0] - R + 62, C0[1] + (i - 1) * 18], [C0[0] + Math.cos(an) * (R - 18), C0[1] + Math.sin(an) * (R - 18)]]; gl(c, L, ap(t, .8 + i * .2, 1.2), DIM, 1, .4); pulses(c, L, t, { n: 2, sp: .3, col: ICE, a: .5 * ap(t, 1.6, .8), r: 5, ph: i * .3 }); });
  ring(c, ex[0] - 10, ex[1], 34 + 4 * Math.sin(t * 2.4), ap(t, Math.max(th, 1.4) - .3, .8), RED, .85, 1.6);
  if (t > tne - .3) { const u = ((t - tne + .3) % 1.8) / 1.8; ring(c, ex[0] - 10, ex[1], 34 + 90 * u, 1, RED, .5 * (1 - u), 1.2); }
  tag(c, 'MARIOTTE', 1420, 290, ap(t, tma - .2, .6) * .8); tag(c, '1660s', 1420, 328, ap(t, ty - .2, .6) * .7, GOLD);
  for (let k = 0; k < 10; k++) { const x = 1150 + k * 56, q = ap(t, tmo - 1.5 + k * .1, .5); ring(c, x, 810, 22, q, WH, .75, 1.3); G(c, x, 810, 28, WH, .14 * q); }
  gl(c, [[1124, 856], [1124, 868], [1680, 868], [1680, 856]], ap(t, tsm - .2, 1.2), RED, 1.3, .7);
};
SC.e2_2 = (c, t, D) => {
  const tc = w('centre', 0, 3.5), tsh = w('sharp', 0, 5.6), tth = w('thumbnail', 0, 9), tco = w('colour', 0, 14.8), tsm = w('smear', 0, 19.5);
  const F = [960 + 30 * Math.sin(t * .35), 540 + 16 * Math.sin(t * .5)], FR = 112, names = ['hex', 'tri', 'square', 'diamond', 'circle'], cols = [GOLD, RED, VIO, WARM, ICE];
  const blur = ap(t, tc - .5, 1.6), colr = ap(t, tco - .4, 1), sm = ap(t, tsm - .6, 1.4), pos = (i, j) => [960 + (i - 4) * 130, 540 + (j - 2) * 116];
  frameRect(c, 960, 540, 1280, 660, ap(t, .2, 1.4), DIM, .6, 1.4);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const [x, y] = pos(i, j), k = i + j * 9, q = ap(t, .3 + (i + j) * .05, .6);
    glyph(c, names[k % 5], x, y, .5, q, ICE, 1.3, .8 * (1 - blur));
    if (blur > 0) { c.save(); c.translate(x, y); c.scale(1 + 1.4 * sm, 1); G(c, 0, 0, 42, DIM, .3 * blur * q * (1 - .3 * colr)); c.restore(); } }
  inCircle(c, F[0], F[1], FR, () => { for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const [x, y] = pos(i, j), k = i + j * 9; if (Math.hypot(x - F[0], y - F[1]) > FR + 60) continue; glyph(c, names[k % 5], x, y, .5, 1, GOLD, 1.6, blur * (1 - colr)); glyph(c, names[k % 5], x, y, .5, 1, cols[k % 5], 1.6, blur * colr); } });
  ring(c, F[0], F[1], FR, ap(t, tsh - .8, .9), GOLD, .8, 1.5); G(c, F[0], F[1], FR * 1.5, GOLD, .1 * blur);
  tag(c, 'SHARP', F[0], F[1] - FR - 24, ap(t, tth - .3, .6) * .7, GOLD);
};
SC.e2_3 = (c, t, D) => {
  const tj = w('jump', 0, 1.6), tt = w('three', 0, 3), tf = w('flick', 0, 7), tb = w('blur', 0, 10.5), tth = w('thousand', 0, 15.5);
  const C0 = [960, 525], S = 1.8, FIX = [[-42, -38], [42, -38], [0, 30], [0, 86], [-70, 60], [60, -100], [-36, 84], [42, -38], [0, -120], [36, 84], [-42, -38], [80, 40]].map(q => [C0[0] + q[0] * S, C0[1] + q[1] * S]);
  const T0 = Math.max(.6, tj - .5), per = .34, ph = Math.max(0, (t - T0) / per), kk = Math.floor(ph), mv = E.inOut(clamp((ph - kk - .68) / .32)), A0 = FIX[kk % FIX.length], B0 = FIX[(kk + 1) % FIX.length], F = lerp2(A0, B0, mv), moving = Math.sin(Math.PI * mv), on = ap(t, T0, .5);
  maskFace(c, C0[0], C0[1], S, 0, ap(t, .2, 1.4), DIM, .45);
  for (let j = Math.max(0, kk - 6); j <= kk; j++) { const P0 = FIX[j % FIX.length], P1 = j === kk ? F : FIX[(j + 1) % FIX.length], al = (.12 + .3 * (1 - (kk - j) / 7)) * on; gl(c, [P0, P1], 1, WARM, 1, al * .8); star(c, P0[0], P0[1], al, 2.2, WARM); }
  inCircle(c, F[0], F[1], 74, () => maskFace(c, C0[0], C0[1], S, 0, 1, GOLD, 1 - .75 * moving));
  ring(c, F[0], F[1], 74, ap(t, .5, .8), GOLD, .75 * (1 - .6 * moving), 1.4);
  gl(c, [A0, B0], 1, WH, 1.2, .25 * moving * ap(t, tf - .3, .6));
  tag(c, '3 / SEC', 960, 205, ap(t, tt - .2, .6) * .75, GOLD); tag(c, '10,000 / HR', 960, 892, ap(t, tth - .2, .6) * .8, GOLD);
  for (let j = 0; j < 40; j++) gl(c, [[420 + j * 27.7, 838], [420 + j * 27.7, 852]], ap(t, tb - .5 + j * .05, .4), RED, 1.2, .55);
};
SC.e2_4 = (c, t, D) => {
  const td = w('deliver', 0, 3), tdo = w('dot', 0, 5), tb = w('blur', 0, 8), th = w('hole', 0, 9.6), te = w('experience', 0, 14), tco = w('colour', 0, 18.5), tas = w('assembled', 0, 23);
  const L = [560, 540], Rr = [1370, 540];
  frameRect(c, L[0], L[1], 560, 400, ap(t, .2, 1.2), DIM, .8, 1.4); tag(c, 'SENT', L[0], 300, ap(t, td - .2, .6) * .7);
  const fx = L[0] + 170 * Math.sin(t * 1.9) * Math.cos(t * .7), fy = L[1] + 110 * Math.sin(t * 1.3 + 1), dq = ap(t, Math.min(tdo, 2.5) - 1.2, .6);
  G(c, fx, fy, 30, GOLD, .7 * dq); ring(c, fx, fy, 22, dq, GOLD, .9, 1.4);
  for (let k = 0; k < 14; k++) { const R = rng(k + 3), x = L[0] + (R() - .5) * 480, y = L[1] + (R() - .5) * 320; G(c, x, y, 46, DIM, .2 * ap(t, tb - .5 + k * .04, .8) * (.7 + .3 * Math.sin(t + k))); }
  ring(c, L[0] + 120, L[1] + 40, 30, ap(t, th - .3, .6), RED, .8, 1.5);
  const cut = Math.pow(Math.max(0, Math.sin(t * Math.PI * 3)), 14) * ap(t, th + 1, .5); if (cut > .01) { c.save(); c.globalCompositeOperation = 'source-over'; c.fillStyle = `rgba(3,5,12,${.5 * cut})`; c.fillRect(L[0] - 276, L[1] - 196, 552, 392); c.restore(); }
  const ep = ap(t, te - .8, 2.2), cq = ap(t, tco - .4, 1.2); frameRect(c, Rr[0], Rr[1], 620, 440, ep, GOLD, .9, 1.8); tag(c, 'SEEN', Rr[0], 280, ap(t, te, .6) * .8, GOLD);
  gl(c, [[Rr[0] - 290, Rr[1] + 100], [Rr[0] + 290, Rr[1] + 100]], clamp(ep * 1.3 - .2), ICE, 1.3, .7);
  const MT = [[Rr[0] - 250, Rr[1] + 100], [Rr[0] - 110, Rr[1] - 90], [Rr[0] - 20, Rr[1] + 30], [Rr[0] + 70, Rr[1] - 50], [Rr[0] + 200, Rr[1] + 100]]; gl(c, MT, clamp(ep * 1.3 - .3), ICE, 1.5, .9 * (1 - .6 * cq)); gl(c, MT, clamp(ep * 1.3 - .3), VIO, 1.7, .9 * cq);
  glyph(c, 'sun', Rr[0] + 190, Rr[1] - 130, .55, clamp(ep * 1.3 - .4), ICE, 1.4, 1 - cq); glyph(c, 'sun', Rr[0] + 190, Rr[1] - 130, .55, clamp(ep * 1.3 - .4), GOLD, 1.5, cq); G(c, Rr[0] + 190, Rr[1] - 130, 110, GOLD, .25 * cq);
  for (let k = 0; k < 5; k++) { const x = Rr[0] - 220 + k * 110; gl(c, quadPts([x - 30, Rr[1] + 150 + (k % 2) * 16], [x, Rr[1] + 136 + (k % 2) * 16], [x + 30, Rr[1] + 150 + (k % 2) * 16], 8), clamp(ep * 1.3 - .5), WARM, 1.1, .3 + .4 * cq); }
  if (t > tas - .8) for (let k = 0; k < 5; k++) { const P = bez([L[0] + 280, L[1] - 120 + k * 60], [860, L[1] - 160 + k * 80], [960, Rr[1] - 100 + k * 50], [Rr[0] - 310, Rr[1] - 120 + k * 60], 24), q = ap(t, tas - .8 + k * .1, 1); dashPts(c, P, q, GOLD, 1.1, .45); pulses(c, P, t, { n: 2, sp: .45, col: GOLD, a: .8 * q, r: 6, ph: k * .17 }); }
};
SC.e3_1 = (c, t, D) => {
  const ty = w('2024', 0, 3.5), tca = w('caltech', 0, 6), tbi = w('billion', 0, 12), TI = [w('reading', 0, 18.4), w('typing', 0, 19.2), w('games', 0, 20.2), w('decisions', 0, 21.2)], tt = w('ten', 0, 23);
  const Y = 500, fp = ap(t, .2, 1.6);
  gl(c, [[300, Y - 230], [820, Y - 230], [1080, Y - 16], [1500, Y - 16]], fp, ICE, 1.6, .85); gl(c, [[300, Y + 230], [820, Y + 230], [1080, Y + 16], [1500, Y + 16]], fp, ICE, 1.6, .85);
  for (let k = 0; k < 150; k++) { const R = rng(k + 7), sp = 60 + 70 * R(), x = 300 + ((t * sp + R() * 760) % 760), y0 = (R() - .5) * 430, sq = x < 820 ? 1 : Math.max(.05, 1 - (x - 820) / 250), al = clamp((1060 - x) / 60) * clamp((x - 300) / 60); star(c, x, Y + y0 * sq, .7 * fp * al * (.5 + .5 * R()), 1.8, '200,220,255'); }
  pulses(c, [[1080, Y], [1500, Y]], t, { n: 2, sp: .14, col: GOLD, a: .95 * ap(t, 2, 1), r: 9 }); pulses(c, [[1500, Y], [1680, Y]], t, { n: 1, sp: .28, col: GOLD, a: .9 * ap(t, 2.5, 1), r: 9 });
  tag(c, 'CALTECH', 520, 205, ap(t, tca - .2, .6) * .75); tag(c, '2024', 680, 205, ap(t, ty - .2, .6) * .7, GOLD);
  gold(c, '1,000,000,000', 560, Y + 330, 40, ap(t, tbi - .5, .8) * .9, 5); tag(c, 'BITS / SEC', 560, Y + 372, ap(t, tbi, .6) * .6);
  gold(c, '10', 1400, Y + 120, 48, ap(t, tt - .3, .8), 5); tag(c, 'BITS / SEC', 1400, Y + 162, ap(t, tt, .6) * .6);
  ['book', 'page', 'play', 'scales'].forEach((g, i) => glyph(c, g, 1140 + i * 120, Y - 130, .38, ap(t, TI[i] - .3, .6), WARM, 1.3, .85));
};
SC.e3_2 = (c, t, D) => {
  const tb = w('billion', 0, 3), tth = w('thinks', 0, 9.5), ts = w('straw', 0, 13.5);
  const W0 = [600, 520], Y0 = [1420, 520], R0 = 240, g = ap(t, ts - .4, .8), sp = ap(t, 1, 1.4);
  sphereWire(c, W0[0], W0[1], R0, t * .12, ap(t, .2, 1.4), DIM, .9);
  for (let k = 0; k < 110; k++) { const R = rng(k + 31), an = R() * TAU, r = Math.sqrt(R()) * (R0 - 14), tw = .5 + .5 * Math.sin(t * (1 + 2 * R()) + k); star(c, W0[0] + Math.cos(an + t * .05) * r, W0[1] + Math.sin(an + t * .05) * r * .96, ap(t, .4 + R() * 1.2, .6) * tw * (.55 + .45 * ap(t, tb - .3, .8)), 2, '200,220,255'); }
  const ST = [[W0[0] + R0 + 6, W0[1]], [Y0[0] - 60, Y0[1]]]; gl(c, ST, sp, ICE, 1.2, .8 * (1 - g)); gl(c, ST, sp, GOLD, 1.7, .9 * g);
  pulses(c, ST, t, { n: 2, sp: .16, col: GOLD, a: .95 * ap(t, 2, .8), r: 8 });
  node(c, Y0[0], Y0[1] + 5 * Math.sin(t * 1.4), ap(t, .6, .8), 1);
  gold(c, '1,000,000,000', W0[0], 850, 34, ap(t, tb - .4, .8) * .85, 5); gold(c, '10', Y0[0], 690, 44, ap(t, .8, .8), 5);
  ring(c, Y0[0], Y0[1], 76 + 6 * Math.sin(t * 2), ap(t, tth - .3, .8), WARM, .5, 1.2);
};
SC.e3_3 = (c, t, D) => {
  const ty = w('1999', 0, 3), th = w('harvard', 0, 5.5), tc = w('count', 0, 9.5), tg = w('gorilla', 0, 14), tm = w('middle', 0, 16), tth = w('thumps', 0, 18), to = w('off', 0, 20), tha = w('half', 0, 21.5);
  const C0 = [960, 500], R0 = 215, n = 6, P = k => { const an = k * TAU / n + t * .22; return [C0[0] + Math.cos(an) * R0 * 1.25, C0[1] + Math.sin(an) * R0 * .62]; };
  for (let k = 0; k < n; k++) { const q = P(k), wh = k % 2 === 0; node(c, q[0], q[1], ap(t, .3 + k * .1, .6) * (wh ? .9 : .35), .42, wh ? WH : DIM); }
  const per = 1.15, ph = Math.max(0, t - 1) / per, kk = Math.floor(ph), u = E.inOut(clamp((ph - kk) / .8)), A0 = P((kk % 3) * 2), B0 = P(((kk + 1) % 3) * 2), bq = lerp2(A0, B0, u), by = bq[1] - 60 * Math.sin(Math.PI * u);
  G(c, bq[0], by, 16, GOLD, .9 * ap(t, 1, .6)); G(c, bq[0], by, 6, WH, ap(t, 1, .6));
  gold(c, String(kk), 960, 215, 44, ap(t, tc - .3, .6) * .9, 4); tag(c, 'PASSES', 960, 256, ap(t, tc, .6) * .55);
  tag(c, 'HARVARD', 430, 215, ap(t, th - .2, .6) * .7); tag(c, '1999', 430, 252, ap(t, ty - .2, .6) * .7, GOLD);
  const gx = lerp(lerp(1700, 960, io(t, tg - .6, Math.max(1.2, tm - tg + .6))), 240, io(t, to - 1.2, 3)), ga = ap(t, tg - .6, .8) * (1 - ap(t, to + .9, 1));
  ape(c, gx, 700, 1.25, 1, VIO, .9 * ga, 5 * Math.sin(t * 6));
  for (let k = 0; k < 2; k++) { const uu = clamp((t - tth + .2 - k * .45) / .9); if (uu > 0 && uu < 1) ring(c, gx - 30, 540, 20 + 70 * uu, 1, VIO, .6 * (1 - uu) * ga, 1.4); }
  for (let k = 0; k < 10; k++) { const saw = k % 2 === 0; eye(c, 510 + k * 100, 870, .36, ap(t, tha - .6 + k * .06, .5), saw ? GOLD : DIM, saw ? .95 : .4, { iris: saw ? GOLD : DIM, pupil: saw ? 1 : 0 }); }
};
SC.e3_4 = (c, t, D) => {
  const tex = w('expecting', 0, 9), tb = w('built', 0, 12.5), tcl = w('clue', 0, 14), tbu = w('build', 0, 20);
  const L = [470, 540], M = [960, 540], Rr = [1450, 540];
  frameRect(c, L[0], L[1], 420, 380, ap(t, .2, 1), DIM, .8, 1.3); tag(c, 'WORLD', L[0], 320, ap(t, .8, .6) * .6);
  for (let k = 0; k < 5; k++) { const an = k * TAU / 5 + t * .2; node(c, L[0] + Math.cos(an) * 130, L[1] + 30 + Math.sin(an) * 70, .7 * ap(t, .4, .6), .3, WH); }
  ape(c, L[0] + 10, L[1] + 140, .85, ap(t, .5, 1.2), VIO, .9, 3 * Math.sin(t * 5));
  eye(c, M[0], M[1], 1, ap(t, .8, 1), ICE, .95, { look: [-18, 0] });
  const LN = [[L[0] + 210, L[1]], [M[0] - 105, M[1]]]; gl(c, LN, ap(t, 1.2, 1), ICE, 1.2, .6); pulses(c, LN, t, { n: 3, sp: .4, col: ICE, a: .8 * ap(t, 1.6, .6), r: 6 });
  const bp = ap(t, tex - 1.6, 1.2); brain(c, Rr[0], 270, .42, bp, GOLD, .9, { glow: .2, glowCol: GOLD });
  frameRect(c, Rr[0], Rr[1] + 40, 420, 320, bp, GOLD, .9, 1.6); tag(c, 'BUILT', Rr[0], 770, ap(t, tb - .2, .6) * .7, GOLD);
  for (let k = 0; k < 5; k++) { const an = k * TAU / 5 + t * .2; node(c, Rr[0] + Math.cos(an) * 130, Rr[1] + 60 + Math.sin(an) * 60, .8 * ap(t, tex - .8, .8), .3, WARM); }
  const gh = ap(t, tb - .5, .8); for (let k = 0; k < 20; k += 2) { const a0 = k * TAU / 20 + t * .1; gl(c, circlePts(Rr[0] + 10, Rr[1] + 60, 62, 5, a0, a0 + TAU / 20), gh, RED, 1.2, .6); }
  dashed(c, [M[0] + 105, M[1]], [Rr[0] - 215, Rr[1] + 40], ap(t, tex - 1.2, 1), GOLD, 1.2, .5, 12);
  if (t > tbu - .4) { const u = ((t - tbu + .4) % 2) / 2; frameRect(c, Rr[0], Rr[1] + 40, 420 + 60 * u, 320 + 60 * u, 1, GOLD, .4 * (1 - u) * ap(t, tbu - .4, .4), 1); }
  glyph(c, 'q', M[0], 330, .5, ap(t, tcl - .3, .6), WARM, 1.4, .8 * (1 - ap(t, tbu, 1)));
};
