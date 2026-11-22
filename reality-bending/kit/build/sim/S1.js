// VIDEO 4 scenes: cold open (s0), I The Dream (s1), II The Argument (s2), III The Numbers (s3)
const TERR = x => 640 + 62 * Math.sin(x / 120 + .6) + 26 * Math.sin(x / 41 + 2.1);
SC.s0_1 = (c, t, D) => {
  const t16 = w('2016', 0, .6), ts = w('simulation', 0, 6), tg = w('games', 0, 9.8), ti = w('indistinguishable', 0, 13.8), tr = w('reality', 0, 15), to = w('odds', 0, 16.5), tb = w('billions', 0, 23);
  const pA = 1 - ap(t, tg - .8, 1.2), zo = io(t, to - .2, 3.2), s = lerp(1, .2, zo), cx = 960, cy = 540;
  // phase A: our world, then a frame around it
  if (pA > 0) { planet(c, 960, 500, 150, ap(t, .2, 1.6), ICE, .9 * pA, t); node(c, 960, 500, .7 * pA * ap(t, .6, 1), .5);
    label(c, '2016', 960, 770, ap(t, t16, .6) * pA * .8); rect(c, 960, 500, 440, 440, ap(t, ts - .2, 1.1), GOLD, .8 * pA, 1.6); }
  // phase B: a game world whose resolution climbs until the frame disappears
  const pB = ap(t, tg - .8, 1.2); if (pB > 0) {
    c.save(); c.translate(cx, cy); c.scale(s, s); c.translate(-cx, -cy);
    const res = lerp(0, 4, io(t, tg, Math.max(1.5, ti - tg + .4))), LV = [64, 32, 16, 8, 0], fr = 1 - ap(t, tr - .2, 1.2);
    rect(c, 960, 540, 1000, 540, pB, GOLD, (.35 + .5 * fr) * pB, 1.6);
    resCurve(c, TERR, 470, 1450, res, LV, ICE, .9 * pB, 1.8);
    resCurve(c, x => TERR(x * 1.7 + 300) - 120, 470, 1450, res, LV, DIM, .5 * pB, 1.2);
    const rr = clamp(res / 4); pixRing(c, 1240, 400, 56, 16, pB, GOLD, (1 - rr) * pB); ring(c, 1240, 400, 56, pB, GOLD, .8 * rr * pB, 1.6); G(c, 1240, 400, 90, GOLD, .25 * pB);
    node(c, 760, TERR(760) - 26, pB * .8, .45);
    c.restore(); ring(c, cx, cy, 150, zo, GOLD, .5 * zo, 1.2); G(c, cx, cy, 160, WARM, .12 * zo);
    // pulled back: one world among countless others
    const many = ap(t, to + .6, 1.5), more = ap(t, tb - .5, 1.6);
    if (many > 0) for (let j = -3; j <= 3; j++) for (let i = -5; i <= 5; i++) { if (Math.abs(i) <= 1 && Math.abs(j) <= 1) continue; const d = Math.max(Math.abs(i) / 5, Math.abs(j) / 3), al = (d < .55 ? many : more) * (1 - .5 * d);
      const x = cx + i * 120, y = cy + j * 120; if (al <= .01) continue; rect(c, x, y, 200 * .45, 108 * .45, 1, (i + j) % 3 ? ICE : DIM, .45 * al, 1); gl(c, curvePts(u => y + 6 * Math.sin(u / 9 + i * 1.7 + j), x - 40, x + 40, 12), 1, DIM, .9, .4 * al); }
  }
};
SC.s0_2 = (c, t, D) => {
  const tl = w('latenight', 0, .5), tj = w('journal', 0, 4), tox = w('oxford', 0, 5.2), tp = w('physicists', 0, 6.8), t25 = w('2025', 0, 9.6), tpr = w('proven', 0, 11.5), th = w('headlines', 0, 15.5), tse = w('settled', 0, 18);
  const A = 1 - ap(t, t25 - .6, 1), B = ap(t, t25 - .4, 1);
  if (A > 0) { glyph(c, 'moon', 470, 300, .8, ap(t, tl - .3, .9), ICE, 1.5, .7 * A * (1 - ap(t, tj - .5, 1) * .6));
    glyph(c, 'page', 660, 560, 1.7, ap(t, tj - .5, 1), GOLD, 1.6, .9 * A); label(c, 'OXFORD', 660, 740, ap(t, tox, .6) * .8 * A);
    const q = ap(t, tp - .3, .9); glyph(c, 'atom', 1170, 520, .95, q, ICE, 1.4, .9 * A); glyph(c, 'atom', 1530, 520, .95, ap(t, tp, .9), ICE, 1.4, .9 * A);
    for (let k = 0; k < 3; k++) { const ph = (t * 1.3 + k / 3) % 1, x = lerp(1250, 1450, ph), y = 520 + 26 * Math.sin(ph * 9 + k); G(c, x, y, 14, k % 2 ? GOLD : WHITE, .7 * q * A * Math.sin(Math.PI * ph)); }
    gl(c, [[1260, 500], [1320, 470], [1300, 540], [1380, 510], [1440, 540]], q, GOLD, 1.3, .55 * A * (.6 + .4 * Math.sin(t * 6))); }
  if (B > 0) { const q = ap(t, tpr - .5, 1); glyph(c, 'page', 960, 520, 1.9, B, ICE, 1.6, .95 * B); label(c, '2025', 960, 300, B * .85);
    const sn = ap(t, tse - .3, .8); glyph(c, 'check', 960, 540, .9, sn, GOLD, 2.4, .95); G(c, 960, 540, 140, GOLD, .25 * sn);
    for (let k = 0; k < 8; k++) { const hk = ap(t, th - .4 + k * .18, .7), x = (k % 2 ? 1420 : 500) + (Math.floor(k / 2) % 2 ? 40 : -40), y = 300 + Math.floor(k / 2) * 150;
      if (hk <= 0) continue; rect(c, x, y, 150, 64, hk, DIM, .7 * hk, 1.1); gl(c, [[x - 58, y - 12], [x + 58, y - 12]], hk, WHITE, 3, .55 * hk); gl(c, [[x - 58, y + 10], [x + 30, y + 10]], hk, DIM, 1.4, .5 * hk); }
    gl(c, [[870, 640], [1050, 640]], q, GOLD, 1.4, .6 * B); }
};
SC.s0_3 = (c, t, D) => {
  const ti = w("isn't", 0, .2), ta = w('argument', 0, 3), tc = w('clues', 0, 4.5), tpx = w('pixels', 0, 8), tpr = w('proof', 0, 10.8), tan = w('answer', 0, 13), tin = w('into', 0, 17.5);
  const P = bez([300, 660], [700, 420], [1200, 860], [1640, 560], 120), cum = cumLen(P), st = [.08, .29, .5, .71, .92], G5 = ['door', 'lens', 'square', 'page', 'q'], T5 = [ta, tc, tpx, tpr, tan];
  const fadeQ = ap(t, ti, .8); glyph(c, 'check', 960, 290, .7, 1 - fadeQ, GOLD, 2, .9 * (1 - fadeQ)); glyph(c, 'q', 960, 290, .7, fadeQ, GOLD, 1.8, .9 * fadeQ);
  gl(c, P, ap(t, ta - 1, 2), DIM, 1.3, .55, cum);
  st.forEach((u, k) => { const q = pointAt(P, u, cum), a = ap(t, T5[k] - .3, .7); ring(c, q[0], q[1], 46, a, ICE, .6, 1.2); glyph(c, G5[k], q[0], q[1] - 112, .55, a, k === 4 ? GOLD : ICE, 1.5, .9); gl(c, [[q[0], q[1] - 54], [q[0], q[1] - 66]], a, DIM, 1, .5); G(c, q[0], q[1], 30, GOLD, .3 * a); });
  let u = .02; T5.forEach((tk, k) => { u = lerp(u, st[k], io(t, tk - .2, 1.1)); }); u = lerp(u, 1, io(t, tin - .2, 1.6));
  const q = pointAt(P, u, cum); node(c, q[0], q[1], ap(t, .3, .8), .6);
};
SC.s1_1 = (c, t, D) => {
  const tz = w('zhuangzi', 0, 6), tb = w('butterfly', 0, 9), twk = w('woke', 0, 13), td = w('decide', 0, 15), tm = w('man', 1, 21);
  const H0 = [600, 600], loop = io(t, td - .3, 2.2), dream = ap(t, tb - 1.2, 1.2) * (1 - .9 * loop);
  head(c, H0[0], H0[1], 1.7, ap(t, .3, 1.6), DIM, .85, 1); const op = ap(t, twk - .2, .6);
  gl(c, quadPts([H0[0] + 44, H0[1] - 95], [H0[0] + 60, H0[1] - 88 + 8 * (1 - op)], [H0[0] + 76, H0[1] - 95], 10), ap(t, .8, .8), ICE, 1.6, .9);
  if (op > 0) G(c, H0[0] + 60, H0[1] - 95, 8, GOLD, .9 * op);
  for (let k = 0; k < 4; k++) ring(c, lerp(H0[0] + 150, 1010, k / 3), lerp(H0[1] - 200, 380, k / 3), 7 + k * 5, dream, ICE, .55 * dream, 1.1);
  ring(c, 1260, 400, 210, dream, ICE, .5 * dream, 1.3); dashPts(c, circlePts(1260, 400, 232, 80), dream, DIM, 1, .4 * dream, 2);
  const B0 = [1260 + 60 * Math.sin(t * .5), 400 + 30 * Math.sin(t * .7)], B1 = [1380, 560], Bp = lerp2(B0, B1, loop);
  butterfly(c, Bp[0], Bp[1], 1.1, t * 3.2, ap(t, tb - .8, 1.2), GOLD, .95);
  label(c, 'ZHUANGZI', 600, 860, ap(t, tz - .2, .6) * .8 * (1 - loop));
  if (loop > 0) { const L = lemPts(990, 520, 500), cl = cumLen(L); gl(c, L, loop, DIM, 1.2, .5, cl); pulses(c, L, t, { n: 4, sp: .12, col: GOLD, a: .8 * ap(t, td + 1, 1), r: 9 }); }
};
SC.s1_2 = (c, t, D) => {
  const tpl = w('plato', 0, .2), tcv = w('cave', 0, 3), tsh = w('shadows', 0, 4.2), t16 = w('1641', 0, 8), tdm = w('demon', 0, 11.5), tsk = w('sky', 0, 14), tco = w('colours', 0, 15), tbo = w('body', 0, 16.5), tno = w('none', 0, 17.3), tte = w('tell', 0, 20);
  const A = 1 - ap(t, t16 - .5, 1.1), B = ap(t, t16 - .3, 1.1);
  if (A > 0) { const q = ap(t, tcv - 1.4, 1.6); gl(c, bez([240, 880], [300, 160], [1500, 120], [1700, 880], 60), q, DIM, 1.6, .7 * A);
    gl(c, wobble(linePts([420, 280], [420, 860], 30), 10, 1, 4), q, ICE, 1.6, .8 * A);
    const fl = .75 + .25 * Math.sin(t * 9) * Math.sin(t * 5.3); G(c, 1440, 740, 170, GOLD, .32 * A * q * fl); G(c, 1440, 750, 50, '255,235,190', .55 * A * q * fl);
    for (let k = 0; k < 3; k++) { const x = 860 + k * 130, y = 760; ring(c, x, y - 92, 20, q, ICE, .8 * A, 1.4); gl(c, [[x + 4, y - 70], [x + 24, y], [x - 30, y + 4]], q, ICE, 1.5, .8 * A); }
    dashed(c, [830, 800], [1160, 800], q, GOLD, 1, .5 * A, 18);
    const sh = ap(t, tsh - .4, .9), u = Math.sin(t * .6); glyph(c, 'cat', 1250 + 30 * u, 560, .55, sh, GOLD, 1.3, .6 * A); glyph(c, 'cat', 560 - 70 * u, 470, 1.3, sh, DIM, 2.4, .35 * A);
    label(c, 'PLATO', 960, 230, ap(t, tpl, .6) * .75 * A); }
  if (B > 0) { const HX = 960, HY = 180, sw = Math.sin(t * .9) * 10, fr = [960, 650];
    hand(c, HX, HY, .85, ap(t, tdm - .6, 1.2), VIO, .85 * B, { rot: Math.PI });
    const tips = [[-44, 128], [-20, 156], [2, 168], [22, 160]]; tips.forEach(([dx, dy], k) => gl(c, [[HX + dx, HY + dy], [fr[0] - 210 + k * 140 + sw, fr[1] - 160]], ap(t, tdm - .2 + k * .1, .8), VIO, .9, .5 * B));
    const nn = 1 - .6 * ap(t, tno - .2, .8); rect(c, fr[0] + sw, fr[1], 560, 320, B, ICE, .8 * B * nn, 1.5);
    glyph(c, 'sun', fr[0] + 150 + sw, fr[1] - 70, .55, ap(t, tsk - .3, .7), GOLD, 1.4, .85 * B * nn);
    for (let k = 0; k < 4; k++) gl(c, [[fr[0] - 250 + sw, fr[1] + 60 + k * 20], [fr[0] + 250 + sw, fr[1] + 60 + k * 20]], ap(t, tco - .3 + k * .1, .7), ['255,140,140', '140,220,180', '150,170,255', GOLD][k], 1.4, .55 * B * nn);
    glyph(c, 'person', fr[0] - 120 + sw, fr[1] - 30, .75, ap(t, tbo - .3, .8), WARM, 1.5, .9 * B * nn);
    label(c, '1641', 1500, 300, B * .8); glyph(c, 'q', 1500, 640, .55, ap(t, tte - .3, .7), GOLD, 1.6, .9 * B); }
};
SC.s1_3 = (c, t, D) => {
  const tl = w('looking', 0, 2), tte = w('test', 0, 5.5), tdr = w('dream', 0, 8), twa = w('wall', 0, 10.5), tne = w('new', 0, 14.5), tnu = w('numbers', 0, 18);
  const C0 = [960, 540], R = 300, wg = ap(t, twa - .3, .8) * (1 - .5 * ap(t, tne, 1));
  ring(c, C0[0], C0[1], R, ap(t, .2, 1.5), wg > .05 ? GOLD : ICE, .55 + .4 * wg, 1.6 + wg); G(c, C0[0], C0[1], R * 1.05, ICE, .06);
  dashPts(c, circlePts(C0[0], C0[1], R + 26, 120), ap(t, tdr - .5, 1.2), DIM, 1, .4, 2);
  node(c, C0[0], C0[1], ap(t, .4, .8), .6);
  const lp = ap(t, tl - .4, .7) * (1 - ap(t, tte - .4, .6)); glyph(c, 'lens', C0[0] + 120 * Math.cos(t * .8), C0[1] + 70 * Math.sin(t * .8), .55, lp, ICE, 1.5, .85 * lp);
  const pr = ap(t, tte - .3, .8);
  for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + .3, ph = ((t - tte) * .55 + k / 6) % 1; if (t < tte - .3) continue; const d = ph < .5 ? ph * 2 : 2 - ph * 2, r = 40 + d * (R - 50);
    G(c, C0[0] + Math.cos(an) * r, C0[1] + Math.sin(an) * r, 12, k % 2 ? GOLD : WHITE, .85 * pr * Math.sin(Math.PI * d * .5 + .2)); gl(c, [[C0[0] + Math.cos(an) * 40, C0[1] + Math.sin(an) * 40], [C0[0] + Math.cos(an) * (R - 10), C0[1] + Math.sin(an) * (R - 10)]], pr, DIM, .9, .25); }
  ['1', '2', '3'].forEach((n, k) => { const an = -Math.PI / 2 + (k - 1) * .55, q = ap(t, tnu - .4 + k * .25, .7); gold(c, n, C0[0] + Math.cos(an) * (R + 70), C0[1] + Math.sin(an) * (R + 70) + 16, 44, q, 4); });
};
SC.s2_1 = (c, t, D) => {
  const tb = w('bostrom', 0, 1), t3 = w('2003', 0, 3.4), tp = w('paper', 0, 4.6), tc = w('computers', 0, 13), tpw = w('powerful', 0, 14.6), tst = w('stop', 0, 17.6);
  glyph(c, 'page', 470, 470, 1.5, ap(t, .2, 1.2), GOLD, 1.6, .9); label(c, 'BOSTROM', 470, 680, ap(t, tb, .6) * .85); label(c, '2003', 470, 728, ap(t, t3, .6) * .7, 20);
  const C = bez([760, 840], [1100, 830], [1420, 640], [1600, 250], 80), cum = cumLen(C), gp = io(t, tc - .5, Math.max(1.4, tpw - tc + 1));
  gl(c, C, gp, DIM, 1.3, .6, cum); for (let k = 0; k < 6; k++) { const u = .05 + k * .17, q = pointAt(C, u, cum), a = clamp(gp * 1.15 - u); glyph(c, 'chip', q[0], q[1] - 40 - k * 8, .32 + k * .1, a, k > 3 ? GOLD : ICE, 1.3, .9 * a); }
  const up = ap(t, tst - .4, 1.2); dashed(c, [1600, 250], [1650, 160], up, GOLD, 1.4, .8, 6); G(c, 1600, 250, 60, GOLD, .3 * up);
};
SC.s2_2 = (c, t, D) => {
  const tci = w('civilization', 0, 1), tpl = w('planets', 0, 3.3), tan = w('ancestors', 0, 7.4), tma = w('many', 0, 9.5), tas = w('assumption', 0, 14.6), tpa = w('pattern', 0, 17.5), tsi = w('silicon', 0, 20.5), tne = w('neurons', 0, 26);
  const A = 1 - ap(t, tas - .8, 1.2), B = ap(t, tas - .5, 1.2), P0 = [700, 540];
  if (A > 0) { const q = ap(t, tpl - .8, 1.3); planet(c, P0[0], P0[1], 230, ap(t, tci - .4, 1.4), ICE, .85 * A, t); const Rg = rng(5);
    for (let k = 0; k < 30; k++) { const an = Rg() * TAU, d = Math.sqrt(Rg()) * 190, x = P0[0] + Math.cos(an) * d, y = P0[1] + Math.sin(an) * d, L = 20 + Rg() * 30, hz = Rg() < .5;
      gl(c, [[x, y], hz ? [x + L, y] : [x, y + L]], clamp(q * 1.4 - k / 60), GOLD, 1, .55 * A); G(c, x, y, 4, GOLD, .7 * A * q); }
    const nb = Math.round(4 + 16 * ap(t, tma - .4, 1.5)); for (let k = 0; k < 20; k++) { const R2 = rng(40 + k), tx = 1150 + R2() * 480, ty = 260 + R2() * 560, ba = ap(t, tan - .4 + k * .12, .8) * (k < nb ? 1 : 0) * A;
      if (ba <= 0) continue; const u = E.out(ba), x = lerp(P0[0] + 200, tx, u), y = lerp(P0[1], ty, u); bubble(c, x, y, 24 + R2() * 22, 1, ICE, .8 * ba, t, 7 + k, { stars: false }); G(c, x, y, 8, WARM, .8 * ba); } }
  if (B > 0) { const N = _nets.s22 || (_nets.s22 = netGen(22, 26, 540, 540, 210, 180)); drawNet(c, N, t, B, .8 * B, ICE, .6 + .4 * ap(t, tne - .5, 1));
    glyph(c, 'chip', 1380, 540, 2.6, ap(t, tsi - .8, 1), ICE, 1.4, .8 * B);
    const mv = io(t, tsi - .5, 2); const PAT = [[-60, -40], [0, -80], [60, -30], [30, 50], [-40, 60], [-60, -40]];
    const ctr = lerp2([540, 540], [1380, 540], mv), pp = ap(t, tpa - .4, .9); gl(c, PAT.map(q => [ctr[0] + q[0], ctr[1] + q[1]]), pp, GOLD, 1.7, .95 * B);
    PAT.slice(0, 5).forEach(q => G(c, ctr[0] + q[0], ctr[1] + q[1], 16, GOLD, .8 * pp * B)); }
};
SC.s2_3 = (c, t, D) => {
  const tth = w('three', 0, 1.6), t1 = w('one', 1, 4), t2 = w('two', 0, 9.4), t3 = w('three', 1, 15.5), tnow = w('now', 0, 20.6);
  const X = [560, 960, 1360], Y = 560, hit = [t1, t2, t3], RO = ['I', 'II', 'III'];
  X.forEach((x, k) => { const q = ap(t, .2 + k * .25, 1), on = ap(t, hit[k] - .3, .7), nxt = k < 2 ? ap(t, hit[k + 1] - .3, .7) : 0, lit = on * (1 - .55 * nxt), op = k === 2 ? io(t, t3 + .2, 1.5) : 0;
    doorway(c, x, Y, 1.25, op, q, lit > .3 ? GOLD : ICE, (.55 + .45 * lit), (k === 2 ? op * 1.2 : lit * .3));
    gold(c, RO[k], x, Y + 200, 34, q * (.5 + .5 * lit), 6);
    if (k === 0) { planet(c, x, 300, 52, on, ICE, .8 * (1 - .75 * ap(t, t1 + 2, 1.5)), t); G(c, x, 300, 60, RED, .3 * ap(t, t1 + 2, 1.2) * (1 - nxt * .6)); }
    if (k === 1) { glyph(c, 'chip', x, 300, .55, on, ICE, 1.3, .8); gl(c, [[x - 12, 286], [x - 12, 314]], on, GOLD, 2.2, .8); gl(c, [[x + 12, 286], [x + 12, 314]], on, GOLD, 2.2, .8); }
    if (k === 2) { rect(c, x, 300, 120, 80, on, GOLD, .8, 1.3); rect(c, x, 300, 70, 46, on, ICE, .6, 1.1); node(c, x, 300, on * (.6 + .4 * ap(t, tnow - .3, .6)), .35); }
  });
  if (t3 > 0) node(c, X[2], Y + 40, io(t, t3 + .6, 1.2) * .85, .55);
};
SC.s2_4 = (c, t, D) => {
  const tno = w('notice', 0, .2), tca = w("can't", 0, 5.5), tsu = w('survive', 0, 9), tde = w('descendants', 0, 11), twa = w('walked', 0, 14.6), tth = w('third', 0, 15.5);
  const V = [[600, 800], [1320, 800], [960, 250]], ctr = [960, 617], q = ap(t, tno, 1.4), lit = ap(t, tca - .3, .8);
  gl(c, [...V, V[0]], q, lit > .2 ? GOLD : ICE, 1.6, .55 + .3 * lit);
  ['I', 'II', 'III'].forEach((r, k) => { const [x, y] = V[k]; glyph(c, 'door', x, y - (k === 2 ? 40 : 30), .62, q, ICE, 1.5, .9); gold(c, r, x + (k === 0 ? -110 : k === 1 ? 110 : 0), y + (k === 2 ? -120 : 20), 28, q * .8, 4); });
  const x1 = ap(t, tsu - .2, .7), x2 = ap(t, tde + .3, .7); glyph(c, 'cross', V[0][0], V[0][1] - 30, .55, x1, RED, 2, .85); glyph(c, 'cross', V[1][0], V[1][1] - 30, .55, x2, RED, 2, .85);
  const mv = io(t, twa - .6, 1.8), p = lerp2(ctr, [V[2][0], V[2][1] + 60], mv); node(c, p[0], p[1], q, .6);
  const g = ap(t, tth - .2, 1); G(c, V[2][0], V[2][1] - 40, 160, WARM, .35 * g);
};
SC.s3_1 = (c, t, D) => {
  const tco = w('counting', 0, 2.2), tmi = w('millions', 0, 6.5), tre = w('real', 0, 11.5), thu = w('huge', 0, 13.5), tex = w('exactly', 0, 17);
  const R0 = [330, 540]; node(c, R0[0], R0[1], ap(t, .2, .8), .7); label(c, 'REAL', R0[0], R0[1] + 110, ap(t, tre - .2, .6) * .8);
  const sp = ap(t, tmi - .6, 1.5), pulse = ap(t, tex - .3, .8), pa = ap(t, tco - .2, .8);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) { const x = 620 + i * 125, y = 250 + j * 116, d = (i + j * .6) / 12, a = clamp((io(t, tmi - .4, 3.5) + ap(t, thu, 1.5) * .3) * 1.25 - d);
    if (a <= 0) continue; rect(c, x, y, 96, 72, a, DIM, .55 * a, 1); const wm = pulse * (.6 + .4 * Math.sin(t * 3 + i + j)); G(c, x, y, 20, wm > .05 ? WARM : ICE, (.5 + .3 * wm) * a); G(c, x, y, 5, WHITE, .8 * a); }
  gl(c, [[R0[0] + 90, R0[1]], [560, R0[1]]], sp, GOLD, 1.2, .45);
  xfade(c, [[tco, '1'], [tmi, '1,000'], [tmi + 2.4, '1,000,000']], t, (s, al) => gold(c, s, 1120, 196, 36, al * pa, 6));
};
const URN = (() => { const R = rng(31), o = []; while (o.length < 640) { const x = (R() * 2 - 1), y = (R() * 2 - 1); if (x * x + y * y < .92) o.push([960 + x * 330, 540 + y * 330]); } return o; })();
SC.s3_2 = (c, t, D) => {
  const tmi = w('minds', 0, 2.2), tmil = w('million', 0, 11), tra = w('random', 0, 12.5), tcop = w('copies', 0, 15.5), tnu = w('numbers', 0, 20);
  const q = ap(t, .2, 1.2), fill = io(t, tmi - .5, 2.5); ring(c, 960, 540, 350, q, ICE, .55, 1.5);
  dotsFill(c, URN.slice(0, Math.round(640 * fill)), 3.2, ICE, .55); G(c, URN[333][0], URN[333][1], 22, GOLD, .8 * fill); dotsFill(c, [URN[333]], 4.5, GOLD, .9 * fill);
  label(c, '1 : 1,000,000', 960, 182, ap(t, tmil - .2, .7) * .85);
  const sel = ap(t, tra - .5, .8), set = io(t, tcop - 1, 1.6), wx = 960 + 200 * noise1(t * .45) , wy = 540 + 180 * noise1(t * .45 + 40), tgt = URN[120], sp = lerp2([wx, wy], tgt, set);
  ring(c, sp[0], sp[1], 34, sel, GOLD, .9 * sel, 1.6); G(c, sp[0], sp[1], 40, GOLD, .2 * sel);
  if (set > .9) G(c, tgt[0], tgt[1], 18, WHITE, .8 * (set - .9) * 10);
  const st = ap(t, tnu - .4, 1); for (let k = 0; k < 6; k++) gl(c, [[1440, 760 - k * 22], [1600, 760 - k * 22]], clamp(st * 1.4 - k * .1), DIM, 2, .55);
};
SC.s3_3 = (c, t, D) => {
  const tmu = w('musk', 0, .6), tca = w('careful', 0, 6), tbo = w('bostrom', 0, 7), ttw = w('twenty', 0, 9.8), tch = w('chalmers', 0, 12), t25 = w('twentyfive', 0, 13.5), tbi = w('billions', 0, 15.5), tfi = w('five', 0, 17.5), tchal = w('challenge', 0, 20), tar = w('argument', 0, 24);
  const X = 620, LEN = 860, rows = [['MUSK', 360, tmu, .995, '≈100%'], ['BOSTROM', 540, tbo, .2, '20%'], ['CHALMERS', 720, tch, .25, '25%']], dimM = 1 - .55 * ap(t, tbi - .3, .9);
  rows.forEach(([n, y, t0, f, s], k) => { const q = ap(t, t0 - .3, .8), fl = io(t, (k === 0 ? t0 : k === 1 ? ttw : t25) - .2, 1.4), al = k === 0 ? dimM : 1;
    label(c, n, X + 120, y - 40, q * .8 * al, 22); hbar(c, X, y, LEN, f * fl, q, k ? GOLD : RED, al);
    gold(c, s, X + LEN + 110, y + 14, 30, ap(t, (k === 0 ? t0 : k === 1 ? ttw : t25) + .6, .6) * .9 * al, 3); });
  const one = ap(t, tfi - .3, .8); for (let k = 0; k < 5; k++) G(c, 1060 + k * 46, 860, 12, k === 0 ? GOLD : DIM, .8 * one);
  glyph(c, 'q', 400, 360, .45, ap(t, tchal - .3, .7), GOLD, 1.6, .9); G(c, 400, 360, 50, GOLD, .25 * ap(t, tar - .2, .8));
};
SC.s3_4 = (c, t, D) => {
  const tas = w('assumption', 0, 1.6), tco = w('computer', 0, 4), tca = w("can't", 0, 5.4), tst = w('starts', 0, 12), tno = w('nobody', 0, 13.8);
  const sw = .02 * Math.sin(t * .8) * (1 + 2 * ap(t, tca, 1)), q = ap(t, .2, 1.4), crk = ap(t, tca - .2, .8), dim = 1 - .5 * ap(t, tst - .3, 1);
  c.save(); c.translate(960, 640); c.rotate(sw); c.translate(-960, -640);
  for (let k = 0; k < 6; k++) { const wd = 220 + k * 120, y = 580 - k * 72; rect(c, 960, y, wd, 52, clamp(q * 1.3 - k * .1), k % 2 ? DIM : ICE, .6 * dim, 1.2);
    for (let i = 0; i < 3 + k * 2; i++) G(c, 960 - wd / 2 + (i + .5) * wd / (3 + k * 2), y, 7, ICE, .55 * dim * clamp(q * 1.3 - k * .1)); }
  c.restore();
  const pp = ap(t, tas - .3, 1); gl(c, [[930, 612], [930, 880]], pp, crk > .1 ? RED : GOLD, 1.6, .8 - .35 * crk); gl(c, [[990, 612], [990, 880]], pp, crk > .1 ? RED : GOLD, 1.6, .8 - .35 * crk);
  if (crk > 0) gl(c, [[930, 700], [952, 728], [944, 760], [968, 790], [990, 812]], crk, RED, 1.2, .7);
  glyph(c, 'chip', 960, 760, .4, ap(t, tco - .3, .7), ICE, 1.3, .8 * (1 - .4 * crk));
  for (const x of [470, 1450]) glyph(c, 'q', x, 520, .55, ap(t, tno - .3 + (x > 960 ? .3 : 0), .7), GOLD, 1.6, .85);
};
