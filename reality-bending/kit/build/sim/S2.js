// VIDEO 4 scenes: IV The Mind (s4), V How Close We Are (s5), VI The Glitches (s6), VII The Render (s7)
const PAT4 = [[-50, -30], [-10, -70], [40, -40], [55, 20], [5, 55], [-45, 35], [-50, -30]];
SC.s4_1 = (c, t, D) => {
  const tsu = w('substrate', 0, 1.6), tpa = w('pattern', 0, 6), twe = w('wet', 0, 8.6), tco = w('copy', 0, 10), tfe = w('feelings', 0, 13.2), tpl = w('plenty', 0, 15.2), tdo = w("don't", 0, 20.5);
  const B0 = [560, 520], wet = 1 - .55 * ap(t, twe - .2, .8) * (1 - ap(t, tco + 1, 1) * .5);
  brain(c, B0[0], B0[1], .8, ap(t, .2, 1.4), ICE, .85 * wet, {});
  const pp = ap(t, tpa - .4, .9); gl(c, PAT4.map(q => [B0[0] + q[0], B0[1] + q[1]]), pp, GOLD, 1.7, .95); PAT4.slice(0, 6).forEach(q => G(c, B0[0] + q[0], B0[1] + q[1], 14, GOLD, .8 * pp));
  label(c, 'SUBSTRATE', 960, 200, ap(t, tsu - .2, .6) * .7 * (1 - ap(t, tpl - .5, .8)));
  const TG = [[1360, 300, 'chip'], [1360, 540, 'crystal'], [1360, 780, 'hex']];
  TG.forEach(([x, y, g], k) => { const q = ap(t, tco - .3 + k * .3, .8), mv = io(t, tco + k * .3, 1.8), ctr = lerp2(B0, [x, y], mv); glyph(c, g, x, y, .9, q, ICE, 1.3, .55);
    if (mv > .01) { gl(c, PAT4.map(p => [ctr[0] + p[0] * .8, ctr[1] + p[1] * .8]), 1, GOLD, 1.5, .85 * mv); }
    const hf = ap(t, tfe - .3 + k * .2, .7); glyph(c, 'heart', x + 130, y, .32, hf, WARM, 1.5, .9); G(c, x + 130, y, 30, WARM, .3 * hf); });
  for (let k = 0; k < 8; k++) { const x = 380 + k * 48, yes = k < 4, q = ap(t, (yes ? tpl : tdo) - .3 + (k % 4) * .1, .6); glyph(c, yes ? 'check' : 'cross', x, 860, .22, q, yes ? GOLD : RED, 1.6, .8); }
};
SC.s4_2 = (c, t, D) => {
  const t80 = w('1980', 0, .4), tse = w('searle', 0, 2), tro = w('room', 0, 4.4), tno = w('notes', 0, 6.6), tru = w('rules', 0, 9.8), tse2 = w('sends', 0, 10.4), tun = w('understands', 0, 12.6), tco = w('computer', 0, 19.5);
  const q = ap(t, tro - .8, 1.3); gl(c, [[610, 690], [610, 330], [1310, 330], [1310, 750], [610, 750], [610, 730]], q, ICE, 1.7, .85); gl(c, [[1310, 690], [1310, 750]], 0, ICE, 1, 0);
  label(c, '1980', 960, 230, ap(t, t80 - .2, .6) * .7); label(c, 'SEARLE', 960, 270, ap(t, tse - .2, .6) * .85, 20);
  const man = 1 - ap(t, tco - .3, 1); stick(c, 960, 600, .95, ap(t, tro - .2, 1.2), ICE, .85 * man, {});
  glyph(c, 'book', 1120, 620, .55, ap(t, tru - .6, .7), GOLD, 1.5, .9); glyph(c, 'chip', 960, 560, 1, ap(t, tco - .1, 1), GOLD, 1.5, .9);
  for (let k = 0; k < 4; k++) { const ph = (t - tno) * .22 - k * .25; if (ph < 0 || ph > 1) continue; const x = lerp(380, 820, sm(clamp(ph * 1.4))), al = Math.sin(Math.PI * clamp(ph * 1.1)); glyph(c, 'page', x, 722, .32, 1, DIM, 1.2, .85 * al); }
  for (let k = 0; k < 4; k++) { const ph = (t - tse2) * .22 - k * .25; if (ph < 0 || ph > 1) continue; const x = lerp(1180, 1560, sm(clamp(ph * 1.4))), al = Math.sin(Math.PI * clamp(ph * 1.1)); glyph(c, 'page', x, 722, .32, 1, GOLD, 1.2, .85 * al); }
  glyph(c, 'q', 960, 345 + 20, .38, ap(t, tun - .2, .6) * man, GOLD, 1.6, .9);
};
SC.s4_3 = (c, t, D) => {
  const tin = w('integrated', 0, 3), tco = w('computer', 0, 11.5), tcn = w('conscious', 0, 12.8), tan = w('ancestor', 0, 16.5), tta = w('talk', 0, 19.2), tno = w('nothing', 0, 21), tyo = w('you', 0, 22), tcu = w("couldn't", 0, 25);
  const A = 1 - ap(t, tan - .7, 1.1), B = ap(t, tan - .5, 1.1);
  if (A > 0) { const C0 = [600, 520], N = 9, P = []; for (let k = 0; k < N; k++) P.push([C0[0] + Math.cos(k * TAU / N - Math.PI / 2) * 190, C0[1] + Math.sin(k * TAU / N - Math.PI / 2) * 190]);
    const q = ap(t, .2, 1.8), gw = ap(t, tcn - .3, .9);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) gl(c, [P[i], P[j]], clamp(q * 1.6 - (i + j) / 20), gw > .05 ? WARM : ICE, .9, (.22 + .2 * gw) * A);
    P.forEach((p, k) => G(c, p[0], p[1], 14, gw > .05 ? WARM : ICE, .85 * q * A)); G(c, C0[0], C0[1], 200, WARM, .25 * gw * A);
    label(c, 'INTEGRATED', C0[0], 800, q * .7 * A);
    const qq = ap(t, tco - .6, 1.2), CX = [1230, 1380, 1530], RY = [360, 470, 580, 690];
    for (let i = 0; i < 2; i++) for (const y0 of RY) for (const y1 of RY) gl(c, [[CX[i], y0], [CX[i + 1], y1]], qq, DIM, .8, .25 * A);
    CX.forEach(x => RY.forEach(y => G(c, x, y, 11, ICE, .7 * qq * A)));
    glyph(c, 'cross', 1380, 800, .35, ap(t, tcn - .1, .7), RED, 1.8, .8 * A); }
  if (B > 0) { for (let k = 0; k < 6; k++) { const x = 420 + k * 130 + (k > 2 ? 520 : 0), y = 600; stick(c, x, y, .62, B, DIM, .7 * B, {});
      const ta = ap(t, tta - .3 + k * .15, .5); for (let r = 0; r < 2; r++) { const u = ((t * .7 + r * .5 + k * .2) % 1); gl(c, circlePts(x + 34, y - 100, 14 + u * 30, 10, -.7, .3), 1, DIM, 1, .4 * ta * Math.sin(Math.PI * u) * B); }
      ring(c, x, y - 93, 15, 1, DIM, .4 * ap(t, tno - .3, .8) * B, 1); }
    const yo = ap(t, tyo - .3, .8); node(c, 960, 560, yo * (.85 + .15 * Math.sin(t * 2.2)), .85); dashPts(c, circlePts(960, 560, 170, 90), ap(t, tcu - .3, 1.2), GOLD, 1.2, .55, 2); }
};
SC.s5_1 = (c, t, D) => {
  const tcl = w('close', 1, 1.8), tqu = w('quarks', 0, 7.4), tpr = w('proton', 0, 8.6), tsu = w('supercomputers', 0, 11), tbo = w('box', 0, 14.5), tnu = w('nucleus', 0, 17.6);
  const q = ap(t, .2, 1.4);
  for (let k = 0; k < 6; k++) { const x = 300 + k * 92; rect(c, x, 540, 66, 300, clamp(q * 1.4 - k * .08), ICE, .7, 1.3);
    for (let j = 0; j < 10; j++) { const on = .5 + .5 * Math.sin(t * (2 + (j * 7 + k * 3) % 5) + j * 1.7 + k); G(c, x - 18, 410 + j * 27, 5, (j + k) % 3 ? ICE : GOLD, .75 * on * clamp(q * 1.4 - k * .08)); gl(c, [[x - 6, 410 + j * 27], [x + 22, 410 + j * 27]], clamp(q * 1.4 - k * .08), DIM, .9, .4); } }
  arrow(c, [860, 540], [1060, 540], ap(t, tbo - .6, .8), GOLD, 1.5, .8);
  const lq = ap(t, tbo - .3, 1.2); lattice(c, t, lq, { cx: 1340, cy: 520, nx: 2, ny: 2, nz: 2, sp: 78, col: DIM });
  const pq = ap(t, tpr - .6, 1); ring(c, 1340, 520, 64, pq, ICE, .8, 1.5);
  [GOLD, ICE, VIO].forEach((col, k) => { const an = t * .9 + k * TAU / 3; G(c, 1340 + Math.cos(an) * 30, 520 + Math.sin(an) * 30, 14, col, .9 * ap(t, tqu - .3 + k * .12, .6)); });
  label(c, 'NUCLEUS-SIZED', 1340, 780, ap(t, tnu - .2, .7) * .8);
  label(c, 'NOT CLOSE', 960, 220, ap(t, tcl - .2, .6) * .6 * (1 - ap(t, tqu - .5, .8)));
};
SC.s5_2 = (c, t, D) => {
  const tco = w('cosmos', 0, 3), tst = w('stars', 0, 5.4), tga = w('games', 0, 8.4), tca = w('camera', 0, 11.2), tli = w('light', 0, 12.4), tno = w('notice', 0, 14.5), tsi = w('simulator', 0, 19.6);
  const A = 1 - ap(t, tga - .8, 1.1), B = ap(t, tga - .5, 1.1);
  if (A > 0) { const R = rng(52), BL = []; for (let k = 0; k < 13; k++) BL.push([380 + R() * 1160, 260 + R() * 560, 30 + R() * 40]);
    const q = ap(t, .2, 1.6); for (let i = 0; i < BL.length; i++) for (let j = i + 1; j < BL.length; j++) { const d = Math.hypot(BL[i][0] - BL[j][0], BL[i][1] - BL[j][1]); if (d < 330) dashed(c, BL[i], BL[j], q, DIM, 1, .35 * A, 10); }
    BL.forEach(([x, y, r], k) => { G(c, x, y, r * 1.8, k % 3 ? VIO : ICE, .4 * q * A * (.85 + .15 * Math.sin(t + k))); G(c, x, y, r * .4, WHITE, .5 * q * A); });
    const sq2 = ap(t, tst - .3, .8); for (let k = 0; k < 7; k++) star(c, 1420 + (k % 4) * 14, 760 + Math.floor(k / 4) * 14, .6 * sq2 * A, 1.1); ring(c, 1440, 768, 46, sq2, GOLD, .5 * A, 1); }
  if (B > 0) { const O = [330, 600], dir = .16 * Math.sin(t * .35), half = .3, R = rng(61);
    const fr = ap(t, tca - .5, .9); for (const s of [-1, 1]) gl(c, [O, [O[0] + Math.cos(dir + s * half) * 1400, O[1] + Math.sin(dir + s * half) * 1400]], fr, GOLD, 1.2, .5 * B);
    glyph(c, 'eye', O[0], O[1], .55, B, GOLD, 1.5, .9 * B);
    for (let k = 0; k < 34; k++) { const x = 560 + R() * 1100, y = 230 + R() * 640, an = Math.atan2(y - O[1], x - O[0]), inside = sm(clamp((half - Math.abs(an - dir)) / .08 + .5)), g = ['tri', 'hex', 'diamond', 'square'][k % 4];
      const vis = lerp(1, inside, fr); G(c, x, y, 5, DIM, .5 * B * (1 - vis * .6)); if (vis > .02) glyph(c, g, x, y, .32, 1, k % 5 ? ICE : WARM, 1.2, .8 * vis * B); }
    const lq = ap(t, tli - .3, .8); glyph(c, 'sun', 1500, 300, .5, lq, GOLD, 1.3, .8 * B); for (let k = 0; k < 3; k++) dashed(c, [1460, 330 + k * 12], [1180, 520 + k * 30], lq, GOLD, 1, .35 * B, 12);
    node(c, 1100, 600 + 200 * Math.sin(dir), ap(t, tsi - .3, .8), .6); }
};
const ROCK = [[0, -136], [40, -140], [150, -60], [160, 60], [60, 140], [0, 136]], ROCKL = [[0, -136], [-80, -130], [-150, -40], [-160, 40], [-90, 130], [0, 136]], CRACK = [[0, 136], [10, 60], [-12, 0], [8, -70], [0, -136]];
SC.s5_3 = (c, t, D) => {
  const tco = w('compute', 0, 3.4), tfo = w('fool', 0, 6.6), tsta = w('stars', 0, 9.2), tpa = w('painted', 0, 10.6), tte = w('telescope', 0, 13), tro = w('rock', 0, 14.6), tbl = w('blank', 0, 16), tcr = w('cracks', 0, 17.6);
  const A = 1 - ap(t, tsta - 1, 1.2), B = ap(t, tsta - .8, 1.2);
  if (A > 0) { const R = rng(71), fo = ap(t, tfo - .3, 1.4); for (let k = 0; k < 200; k++) { const x = 300 + R() * 1320, y = 220 + R() * 640, nearest = Math.min(...[[720, 520], [1080, 420], [1240, 680]].map(m => Math.hypot(x - m[0], y - m[1])));
      const keep = nearest < 150 ? 1 : 1 - fo; if (keep > .02) G(c, x, y, 4, ICE, .6 * keep * A * ap(t, .2 + k / 250, .6)); }
    for (const [x, y] of [[720, 520], [1080, 420], [1240, 680]]) node(c, x, y, A * ap(t, tfo - .6, .8), .45); }
  if (B > 0) { const dome = circlePts(600, 820, 420, 80, Math.PI, TAU, 420), R = rng(81), tq = ap(t, tte - .4, 1);
    dashPts(c, dome, ap(t, tpa - .8, 1.2), DIM, 1.2, .55 * B, 2);
    for (let k = 0; k < 26; k++) { const u = .04 + R() * .92, an = Math.PI + u * Math.PI, rr = 360 + R() * 50, x = 600 + Math.cos(an) * rr, y = 820 + Math.sin(an) * rr, near = Math.abs(u - .72) < .05;
      if (near && tq > 0) galaxy(c, x, y, 24, tq, .9 * B, t + k);
      G(c, x, y, 5, ICE, .7 * B * ap(t, tsta - .6 + k / 40, .6)); }
    telescope(c, 600, 700, .72, -.7, ap(t, tte - .9, 1), ICE, .9 * B);
    const RC = [1360, 560], op = io(t, tcr - .2, 1.6), dx = 90 * op, rq = ap(t, tro - .6, 1);
    gl(c, [...ROCKL, ...CRACK.slice(1)].map(p => [RC[0] + p[0] - dx, RC[1] + p[1] + 10 * op]), rq, ICE, 1.7, .9 * B);
    gl(c, [...ROCK, ...CRACK.slice(1)].map(p => [RC[0] + p[0] + dx, RC[1] + p[1] + 10 * op]), rq, ICE, 1.7, .9 * B);
    if (op > .02) for (let j = -3; j <= 3; j++) for (let i = -1; i <= 1; i++) { const x = RC[0] + i * 34 * op, y = RC[1] + j * 34; if (Math.abs(j) > 2 && i) continue; G(c, x, y, 10, GOLD, .75 * op * B); if (i < 1) gl(c, [[x, y], [x + 34 * op, y]], 1, GOLD, .8, .35 * op * B); }
    const bl = ap(t, tbl - .3, .7) * (1 - op); label(c, 'BLANK', RC[0], RC[1] + 6, bl * .5 * B, 18); }
};
SC.s6_1 = (c, t, D) => {
  const thu = w('hunting', 0, 1), tre = w('resolution', 0, 5), tpl = w('planck', 0, 8.6), tpr = w('proton', 0, 11.5), tse = w('sense', 0, 14.5), tpi = w('pixel', 0, 18.4);
  const lh = ap(t, .2, .7) * (1 - ap(t, tre - .6, .8)); glyph(c, 'lens', 960 + 260 * Math.sin(t * .7), 520 + 90 * Math.sin(t * 1.1), .9, lh, ICE, 1.6, .85 * lh);
  const P0 = [470, 540], pq = ap(t, tre - .3, 1); ring(c, P0[0], P0[1], 150, pq, ICE, .8, 1.6);
  [GOLD, ICE, VIO].forEach((col, k) => { const an = t * .5 + k * TAU / 3; G(c, P0[0] + Math.cos(an) * 66, P0[1] + Math.sin(an) * 66, 26, col, .8 * pq); });
  label(c, 'PROTON', P0[0], 760, ap(t, tpr - .3, .7) * .8);
  const BX = [[820, 150], [1080, 104], [1290, 72], [1490, 120]]; let prev = [P0[0] + 40, P0[1], 30];
  BX.forEach(([x, s], k) => { const q = ap(t, tre + .4 + k * .9, .9); rect(c, prev[0], prev[1], prev[2], prev[2], q, DIM, .5, 1); dashed(c, [prev[0] + prev[2] / 2, prev[1] - prev[2] / 2], [x - s / 2, 540 - s / 2], q, DIM, 1, .4, 8); dashed(c, [prev[0] + prev[2] / 2, prev[1] + prev[2] / 2], [x - s / 2, 540 + s / 2], q, DIM, 1, .4, 8);
    rect(c, x, 540, s, s, q, k === 3 ? GOLD : ICE, .8, 1.3); prev = [x, 540, s * .22];
    if (k < 3) G(c, x, 540, 6, ICE, .6 * q); });
  const gq = ap(t, tpl - .3, 1); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = 1490 - 45 + i * 30, y = 540 - 45 + j * 30; sq(c, x, y, 26, gq, GOLD, .55, 1); }
  const lit = ap(t, tpi - .3, .7); pix(c, 1490 - 45 + 60, 540 - 45 + 30, 24, GOLD, .7 * lit); G(c, 1505, 525, 40, GOLD, .4 * lit);
  label(c, 'PLANCK LENGTH', 1490, 760, gq * .85); label(c, '1 / 100 BILLION BILLION', 1300, 230, ap(t, tpl + 1.4, .7) * .7 * (1 - ap(t, tse, 1) * .4), 20);
};
SC.s6_2 = (c, t, D) => {
  const tli = w('light', 0, 1.4), tfa = w('faster', 0, 3), tga = w('game', 0, 4.6), tup = w('update', 0, 8.6), tqu = w('quantum', 0, 12.4), tde = w('definite', 0, 14.6), tlo = w('looks', 0, 16.6), tsc = w('screen', 0, 20.4);
  const A = 1 - ap(t, tqu - .8, 1.1), B = ap(t, tqu - .5, 1.1);
  if (A > 0) { const q = ap(t, tli - .4, .9), lim = ap(t, tfa - .3, .7); gl(c, [[360, 330], [1500, 330]], q, DIM, 1.1, .5 * A); gl(c, [[1520, 270], [1520, 390]], lim, GOLD, 2.2, .9 * A); G(c, 1520, 330, 70, GOLD, .25 * lim * A);
    const u = ((t - tli) * .4) % 1; if (t > tli) { const x = lerp(360, 1500, sm(u)); G(c, x, 330, 22, WHITE, .9 * q * A * Math.sin(Math.PI * Math.min(1, u * 1.05))); gl(c, [[x - 90, 330], [x, 330]], 1, WHITE, 2, .4 * q * A); }
    const gq = ap(t, tga - .3, 1), S = [7, 4]; for (let j = 0; j < 6; j++) for (let i = 0; i < 16; i++) { const x = 480 + i * 64, y = 520 + j * 64, d = Math.abs(i - S[0]) + Math.abs(j - S[1]), tick = Math.max(0, (t - tup) * 2.2), on = clamp(tick - d + 1) * clamp(d + 2.2 - tick);
      sq(c, x, y, 54, gq, DIM, .35 * A, 1); if (on > 0) pix(c, x, y, 46, GOLD, .45 * on * A); }
    G(c, 480 + S[0] * 64, 520 + S[1] * 64, 30, WARM, .8 * ap(t, tup - .3, .6) * A); }
  if (B > 0) { const col = ap(t, tlo - .3, 1.2), wd = lerp(260, 6, col), y0 = 560, P = [];
    for (let i = 0; i <= 160; i++) { const x = 540 + i * 5.5, d = (x - 980) / wd; P.push([x, y0 - 170 * Math.exp(-d * d) * (col > .9 ? 1 : (.7 + .3 * Math.cos(x / 14 - t * 3)))]); }
    gl(c, P, B, ICE, 1.6, .85 * B); if (col > .3) G(c, 980, y0 - 160, 40 * col, GOLD, .8 * col * B);
    eye(c, 980, 270, .6, ap(t, tde - .6, 1), ICE, .85 * B, { open: .2 + .8 * col, iris: GOLD, ir: 26 });
    const sq3 = ap(t, tsc - .5, .9); rect(c, 980, 570, 860, 420, sq3, GOLD, .55 * B, 1.3); }
};
SC.s6_3 = (c, t, D) => {
  const twr = w('wrong', 0, 2.2), tvi = w('viewer', 0, 6.4), tin = w('interaction', 0, 8.2), tph = w('photon', 0, 9.8), tmo = w('molecule', 0, 11.6), tbi = w('billions', 0, 15.6), tey = w('eyes', 0, 17.6), tau = w('audience', 0, 21);
  const ea = ap(t, .2, .9) * (1 - ap(t, tau - .4, 1)); eye(c, 360, 260, .5, ea, ICE, .8 * ea, { iris: GOLD, ir: 24 }); glyph(c, 'cross', 360, 260, .6, ap(t, tvi - .3, .6) * ea, RED, 2, .85);
  label(c, 'WRONG', 360, 380, ap(t, twr - .2, .6) * .6 * (1 - ap(t, tvi + 1, .8)), 18);
  const A = 1 - ap(t, tbi - .7, 1.1), B = ap(t, tbi - .5, 1.2), R = rng(91);
  const cloud = (cx, cy, hit, col) => { const k = E.inOut(clamp(hit)); for (let i = 0; i < 70; i++) { const an = R() * TAU, d = Math.sqrt(-2 * Math.log(R() + 1e-6)) * 60 * (1 - .93 * k); G(c, cx + Math.cos(an + t * .3) * d, cy + Math.sin(an + t * .3) * d, 5, ICE, .35 * A); } if (k > .3) { G(c, cx, cy, 40, col, .8 * k * A); G(c, cx, cy, 10, WHITE, k * A); } };
  if (A > 0) { const hp = io(t, tph - .5, 1.3), hm = io(t, tmo - .5, 1.3);
    const ph = lerp2([560, 760], [880, 540], hp); if (hp < 1 && hp > 0) { const P = []; for (let i = 0; i <= 20; i++) { const u = i / 20, q = lerp2([ph[0] - 120, ph[1] + 82], ph, u); P.push([q[0] + 8 * Math.sin(u * 14 - t * 10), q[1] + 8 * Math.sin(u * 14 - t * 10)]); } gl(c, P, 1, GOLD, 1.4, .9 * A); }
    cloud(960, 520, clamp((t - tph - .7) * 1.4), GOLD);
    const mp = io(t, tmo - .5, 1.3), M0 = lerp2([1660, 330], [1400, 450], mp); glyph(c, 'molecule', M0[0], M0[1], .45, ap(t, tmo - .9, .6), ICE, 1.3, .85 * A); cloud(1380, 520, clamp((t - tmo - .7) * 1.4), WARM);
    label(c, 'ANY INTERACTION', 1180, 820, ap(t, tin - .2, .7) * .7 * A); }
  if (B > 0) { const R2 = rng(95); for (let k = 0; k < 46; k++) { const bx = 300 + R2() * 1320, by = 220 + R2() * 640, vx = (R2() - .5) * 40, vy = (R2() - .5) * 40, ph = R2() * 7, x = bx + vx * Math.sin(t * .6 + ph), y = by + vy * Math.cos(t * .5 + ph), fl = Math.pow(Math.max(0, Math.sin(t * 1.3 + ph * 3)), 18);
      G(c, x, y, 6, ICE, .6 * B); if (fl > .05) G(c, x, y, 30, GOLD, .7 * fl * B); }
    label(c, 'NO EYES', 960, 880, ap(t, tey - .2, .7) * .6 * B, 18); }
};
SC.s6_4 = (c, t, D) => {
  const tpl = w('planck', 0, 3), tth = w('theories', 0, 7.6), tsp = w('speed', 0, 13), tru = w('rules', 0, 16.4), tsi = w('simulated', 0, 16.8), tdi = w('different', 0, 21.4), tdo = w("don't", 0, 23.2);
  const A = 1 - ap(t, tsp - .7, 1.1), B = ap(t, tsp - .5, 1.1);
  if (A > 0) { const C0 = [960, 540], q = ap(t, .2, 1.6), run = ap(t, tth - .3, 1.4);
    for (let k = -8; k <= 8; k++) for (const hz of [0, 1]) { const P = []; for (let i = -40; i <= 40; i++) { const u = i / 40 * 520; P.push(hz ? [C0[0] + u, C0[1] + k * 34] : [C0[0] + k * 54, C0[1] + u * .6]); }
      for (let i = 0; i < P.length - 1; i++) { const d = Math.hypot(P[i][0] - C0[0], (P[i][1] - C0[1]) * 1.6) / 520, al = clamp(1.25 - d * (1 + .9 * run)); if (al > .02 && (d < .55 || i % 2)) gl(c, [P[i], P[i + 1]], q, DIM, 1, .5 * al * A); } }
    label(c, 'WHERE THEORIES RUN OUT', 960, 210, run * .7 * A, 20); }
  if (B > 0) { const L = [620, 540], Rr = [1300, 540], q = ap(t, tsp - .3, 1);
    [L, Rr].forEach(([x, y], k) => { bubble(c, x, y, 210, q, k ? VIO : ICE, .85 * B, t, 3 + k); const cq = ap(t, tru - .4 + k * .3, .9); gl(c, [[x - 120, y + 110], [x, y - 10], [x + 120, y + 110]], cq, GOLD, 1.6, .85 * B); G(c, x, y - 10, 16, WHITE, .8 * cq * B); });
    label(c, 'REAL', L[0], 820, ap(t, tsi - .4, .6) * .7 * B); label(c, 'SIMULATED', Rr[0], 820, ap(t, tsi, .6) * .7 * B);
    const eq = ap(t, tsi + .4, .7); gl(c, [[930, 525], [990, 525]], eq, GOLD, 2.4, .9 * B); gl(c, [[930, 555], [990, 555]], eq, GOLD, 2.4, .9 * B); G(c, 960, 540, 50, GOLD, .25 * ap(t, tdo - .3, .8) * B);
    glyph(c, 'q', 960, 300, .45, ap(t, tdi - .3, .7), GOLD, 1.6, .85 * B); }
};
SC.s7_1 = (c, t, D) => {
  const tth = w('though', 0, 2), tbr = w('brain', 0, 6), tdi = w('directly', 0, 8.4), tda = w('dark', 0, 9.6), tsi = w('signals', 0, 11.5), tmo = w('model', 0, 13.2), tex = w('experience', 0, 17.2);
  const H0 = [1180, 560], dk = ap(t, tda - .3, 1), ex = ap(t, tex - .3, 1);
  head(c, H0[0], H0[1], 2.1, ap(t, .3, 1.6), DIM, .8, -1);
  brain(c, H0[0] + 20, H0[1] - 100, .78, ap(t, tbr - .6, 1.2), ICE, .8 - .45 * dk, {});
  planet(c, 450, 520, 120, ap(t, .4, 1.4), ICE, .85 * (1 - .65 * ex), t); glyph(c, 'sun', 450, 260, .5, ap(t, .7, 1), GOLD, 1.3, .8 * (1 - .65 * ex));
  gl(c, [[700, 280], [700, 820]], ap(t, tdi - .3, .8), RED, 1.2, .4 * (1 - ex * .5));
  for (let k = 0; k < 4; k++) { const P = bez([590, 420 + k * 60], [760, 420 + k * 60], [880, 480 + k * 20], [H0[0] - 110, H0[1] - 110 + k * 20], 30); pulses(c, P, t, { n: 3, sp: .45, col: WHITE, a: .8 * ap(t, tsi - .3, .8), r: 6, ph: k * .23 }); }
  const mq = ap(t, tmo - .5, 1.2); planet(c, H0[0] + 20, H0[1] - 100, 64, mq, GOLD, .9 * (.7 + .3 * ex), t * 1.4); G(c, H0[0] + 20, H0[1] - 100, 110, GOLD, (.15 + .25 * ex) * mq);
  label(c, 'MODEL', H0[0] + 20, H0[1] + 130, mq * .7);
};
const FIELD = (() => { const o = []; for (let j = -6; j <= 6; j++) for (let i = -9; i <= 9; i++) o.push([680 + i * 36 + (j % 2) * 18, 540 + j * 36]); return o; })();
SC.s7_2 = (c, t, D) => {
  const tbl = w('blind', 0, 1.6), tsh = w('sharp', 0, 5.6), tth = w('thumbnail', 0, 8), tfi = w('fills', 0, 10.6), til = w('illusion', 0, 12.6), tkn = w('know', 0, 14.2), tre = w('render', 0, 16.6);
  const bs = [800, 470], bq = ap(t, tbl - .3, .8) * (1 - ap(t, tfi - .3, 1.3)), fv = [600, 580], sp = ap(t, tsh - .3, .8), q = ap(t, .2, 1.2);
  for (const [x, y] of FIELD) { const d = Math.hypot(x - bs[0], y - bs[1]), hole = d < 80 ? bq : 0, df = Math.hypot(x - fv[0], y - fv[1]), sharp = df < 90 ? 1 : 0, bl = sp * (1 - sharp);
    const a = q * (1 - hole); if (a <= .02) continue; if (bl > .05) G(c, x, y, lerp(5, 16, bl), ICE, a * lerp(.7, .28, bl)); if (bl < .95) G(c, x, y, 5, ICE, .7 * a * (1 - bl)); }
  ring(c, fv[0], fv[1], 90, sp, GOLD, .6, 1.2); if (bq > .02) dashPts(c, circlePts(bs[0], bs[1], 82, 50), bq, RED, 1.1, .6, 2);
  label(c, 'BLIND SPOT', bs[0], bs[1] - 120, bq * .7, 18);
  const iq = ap(t, til - .4, 1); const ML = (y, out) => { gl(c, [[1240, y], [1560, y]], iq, ICE, 1.8, .9); for (const [x, s] of [[1240, 1], [1560, -1]]) for (const v of [-1, 1]) gl(c, [[x, y], [x + s * (out ? -40 : 40), y + v * 34]], iq, ICE, 1.6, .85); };
  ML(400, false); ML(600, true); const kq = ap(t, tkn - .3, .9); for (const x of [1240, 1560]) dashed(c, [x, 360], [x, 640], kq, GOLD, 1.1, .7, 14);
  label(c, 'RENDER', 1400, 780, ap(t, tre - .3, .7) * .8);
};
SC.s7_3 = (c, t, D) => {
  const tst = w('stranger', 0, 1.6), tba = w('base', 0, 4.6), tha = w('hardware', 0, 10), tmo = w('model', 0, 12.4), tph = w('physical', 0, 15.6), tco = w('computer', 0, 17.6);
  const H0 = [960, 700], q = ap(t, .2, 1.4); head(c, H0[0], H0[1], 1.3, q, DIM, .8, 1); planet(c, H0[0] + 10, H0[1] - 62, 40, q, GOLD, .9, t * 1.2);
  const hw = ap(t, tha - .3, .8); G(c, H0[0] + 10, H0[1] - 62, 90, WARM, .3 * hw * (.7 + .3 * Math.sin(t * 3)));
  const O = [H0[0] + 10, H0[1] - 130], L = [520, 330], R = [1400, 330], mq = ap(t, tmo - .4, 1);
  dashed(c, O, [L[0] + 90, L[1] + 60], mq, DIM, 1.1, .6, 18); dashed(c, O, [R[0] - 90, R[1] + 60], mq, DIM, 1.1, .6, 18); glyph(c, 'q', O[0], O[1] - 120, .45, mq, GOLD, 1.6, .85 * (1 - ap(t, tph, .6) * .5));
  const pq = ap(t, tph - .3, .9), cq = ap(t, tco - .3, .9); planet(c, L[0], L[1], 90, pq, ICE, .9, t); G(c, L[0], L[1], 140, ICE, .2 * pq);
  glyph(c, 'chip', R[0], R[1], 1.1, cq, GOLD, 1.4, .9); G(c, R[0], R[1], 140, GOLD, .22 * cq);
  label(c, 'BASE REALITY', 960, 210, ap(t, tba - .2, .6) * .6 * (1 - ap(t, tmo - .4, .8)), 20);
};
