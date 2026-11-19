// IX THE PROBLEMS (e8), X CAN WE TEST IT? (e12), XI THE CHIP (e9), XII THIS BRANCH (e10)

// ---------- IX. THE PROBLEMS
SC.e8_1 = (c, t, D) => {
  const tc = w('convinced', 0, 1.2), tp = w('problems', 0, 3), tt = w('three', 0, 4.6);
  const tr = treeGen(12, [860, 540], 60, 3, [1060, 540]), sm = 1 - ap(t, tt - .5, .8);
  drawTree(c, tr, t * 2, 1, .8 * sm, 0); node(c, 860, 540, ap(t, 0, .6) * sm, .6);
  if (t > tp - .3) for (let k = 0; k < 2; k++) { const u = clamp((t - tp + .3 - k * .4) / 1.2); ring(c, 960, 540, 60 + 180 * u, 1, RED, .35 * (1 - u) * sm, 1.1); }
  [['scales', 600], ['lens', 960], ['orbs', 1320]].forEach(([g, x], i) => { const p = ap(t, tt - .2 + i * .2, .7); ring(c, x, 540, 110, p, i === 1 ? GOLD : ICE, .55, 1.3, -Math.PI / 2); label(c, ROMAN[i + 1], x, 400, p * .7, 20, '230,220,200', 3);
    if (g === 'orbs') for (let k = 0; k < 7; k++) { const an = k * TAU / 7 + t * .3; orb(c, x + Math.cos(an) * 46, 540 + Math.sin(an) * 46, 9, p * .9); } else glyph(c, g, x, 540, .7, p, GOLD, 1.4); });
};
SC.e8_2 = (c, t, D) => {
  const tpr = w('probability', 0, .8), to = w('odds', 0, 4), t70 = w('70', 0, 6.4), t30 = w('30', 0, 8), tex = w('experiments', 0, 9.4), tev = w('every', 0, 12.6), tb = w('both', 0, 16.4), tdf = w('defenders', 0, 17.4), tw = w('weights', 0, 23), tcr = w('critics', 0, 25), tsn = w('sneak', 0, 26.6), tf = w('fight', 0, 30.4);
  const O = [520, 470], E1 = [1180, 300], E2 = [1180, 640], pf = io(t, to - .5, 1.4), eq = io(t, tb - .4, 1) * (1 - io(t, tdf + 1.2, 1.4));
  fork(c, O, [E1, E2], [lerp(.7, .5, eq), lerp(.3, .5, eq)], pf, GOLD, .9); node(c, O[0], O[1], ap(t, tpr - .5, .7), .8);
  tag(c, '70%', E1[0] + 110, E1[1] + 8, ap(t, t70 - .2, .5) * .85, '255,226,170', 24); tag(c, '30%', E2[0] + 110, E2[1] + 8, ap(t, t30 - .2, .5) * .85, '210,222,255', 24);
  orb(c, E1[0], E1[1], lerp(26, 20, eq), pf); orb(c, E2[0], E2[1], lerp(14, 20, eq), pf);
  const pb = ap(t, tex - .3, .8) * (1 - ap(t, tev - .3, .8)); [[.7, GOLD], [.3, ICE]].forEach(([h, col], i) => { const x = 1460 + i * 60; gl(c, [[x, 760], [x, 760 - 260 * h * io(t, tex - .2 + i * .2, .8)]], pb, col, 8, .7); });
  if (t > tev - .3) { const u = ap(t, tev - .3, .8); glyph(c, 'q', 1500, 470, .55, u * (1 - ap(t, tdf, .8)), GOLD, 1.4); }
  const ps = ap(t, tdf - .3, .9), tilt = .18 * Math.sin(t * (t > tf ? 1.6 : .7)) * (t > tcr ? 1 : .4);
  if (ps > 0) { const P = [960, 760]; gl(c, [[P[0], P[1] + 90], P], ps, ICE, 1.4, .7); const L = [P[0] - 150 * Math.cos(tilt), P[1] - 150 * Math.sin(tilt)], R = [P[0] + 150 * Math.cos(tilt), P[1] + 150 * Math.sin(tilt)]; gl(c, [L, R], ps, ICE, 1.6, .8); for (const q of [L, R]) { gl(c, [q, [q[0] - 30, q[1] + 50], [q[0] + 30, q[1] + 50], q], ps, ICE, 1, .6); } }
  if (t > tsn - .4) { const u = io(t, tsn - .4, 1.4); gl(c, bez([1560, 900], [1400, 900], [1200, 880], [1110, 810], 24), u, RED, 1, .55 * (1 - ap(t, tf, 1))); }
  if (t > tw - .3) G(c, 960, 700, 120, WARM, .15 * ap(t, tw - .3, 1));
};
SC.e8_3 = (c, t, D) => {
  const tt = w('tested', 0, 1), ty = w('yet', 0, 2.6), tp = w('predictions', 0, 5.2), ts = w('standard', 0, 6.4), tb = w('branches', 0, 9.8), tr = w('reach', 0, 12), tpv = w('proves', 0, 14.4), tu = w('uncomfortable', 0, 18.6);
  const f = x => 90 * pk(x, 760, 120) * Math.cos((x - 760) / 24 - t * 1.5);
  gl(c, psiPts(460, 1060, 330, f), ap(t, tp - .4, 1), GOLD, 1.6, .8); gl(c, psiPts(460, 1060, 330, f), ap(t, ts - .4, 1), ICE, 1, .9);
  glyph(c, 'check', 1120, 300, .4, ap(t, ts + .4, .5), GOLD, 1.4);
  const WX = 1180, pw = ap(t, tb - .5, .9); gl(c, [[WX, 470], [WX, 900]], pw, ICE, 2, .7);
  const tr2 = treeGen(33, [WX + 30, 690], 70, 3, [1600, 690]); drawTree(c, tr2, Math.max(0, t - tb + .3) * 2, 1, .35 * pw, 0);
  frameRect(c, 760, 690, 520, 300, ap(t, 0, 1.2), WARM, .3, 1); node(c, 620, 690, ap(t, .1, .8) * .8, .5);
  const lx = lerp(760, WX - 60, io(t, tr - 1.4, 1.2) * (1 - .25 * Math.max(0, Math.sin((t - tr) * 4)) * ap(t, tr, .5))); glyph(c, 'lens', lx, 690, .5, ap(t, tb - .2, .7), GOLD, 1.4);
  if (t > tr - .2) for (let k = 0; k < 3; k++) { const u = ((t - tr + .2) * .7 + k / 3) % 1; ell(c, WX, 690, 10 + 30 * u, 40 + 90 * u, 1, ICE, .45 * (1 - u) * (1 - ap(t, tu, 1) * .5), 1); }
  glyph(c, 'cross', 940, 520, .4, ap(t, tpv - .2, .5) * (1 - ap(t, tu, .8)), RED, 1.3, .5);
  if (t > ty - .3) glyph(c, 'hourglass', 1500, 300, .4, ap(t, ty - .3, .6), DIM, 1.2, .7);
};
SC.e8_4 = (c, t, D) => {
  const tx = w('extravagant', 0, 1), ten = w('endless', 0, 3.4), tre = w('really', 0, 5.4), tsi = w('simple', 0, 6.6), tru = w('rules', 0, 11), tsz = w('size', 0, 13.4), teq = w('equation', 0, 15.4), tco = w('collapse', 0, 17), tch = w('cheap', 0, 18.8), tex = w('expensive', 0, 20.6);
  const P = [960, 380], ps = ap(t, tru - .8, 1), tilt = lerp(0, .2, io(t, tex - .3, 1.4)) * (1 + .05 * Math.sin(t * 2));
  const fl = ap(t, 0, Math.max(1.5, ten)) * (1 - ps * .6); if (fl > 0) for (let k = 0; k < 40; k++) { const R = rng(k + 300), x = 360 + R() * 1200, y = 220 + R() * 640; orb(c, x, y, 5 + R() * 9, clamp(fl * 2 - R()) * .8); }
  glyph(c, 'q', 960, 260, .5, ap(t, tre - .3, .5) * (1 - ap(t, tsi + 1, .6)), GOLD, 1.4, .7);
  if (ps > 0) { gl(c, [[P[0], 760], P], ps, ICE, 1.4, .7); const L = [P[0] - 330 * Math.cos(tilt), P[1] - 330 * Math.sin(tilt)], R = [P[0] + 330 * Math.cos(tilt), P[1] + 330 * Math.sin(tilt)]; gl(c, [L, R], ps, ICE, 1.6, .85);
    for (const [q, side] of [[L, 0], [R, 1]]) { gl(c, [q, [q[0] - 90, q[1] + 170]], ps, DIM, 1, .5); gl(c, [q, [q[0] + 90, q[1] + 170]], ps, DIM, 1, .5); gl(c, [[q[0] - 110, q[1] + 170], [q[0] + 110, q[1] + 170]], ps, ICE, 1.6, .8);
      if (side === 0) { ring(c, q[0], q[1] + 130, 30, ap(t, teq - .3, .7), GOLD, .8, 1.5); G(c, q[0], q[1] + 130, 70, WARM, .4 * ap(t, tch - .3, .8)); glyph(c, 'cross', q[0], q[1] + 60, .3, ap(t, tco - .2, .5), RED, 1.2, .5); }
      else { const n = Math.floor(28 * io(t, tsz - .3, tex - tsz + 1.5)); let k = 0; for (let r = 0; r < 7 && k < n; r++) for (let j = 0; j < 7 - r && k < n; j++, k++) orb(c, q[0] + (j - (6 - r) / 2) * 24, q[1] + 156 - r * 21, 9.5, .9); } } }
};
SC.e8_5 = (c, t, D) => {
  const tla = w('land', 0, 1.2), t25 = w('2025', 0, 2.2), tna = w('nature', 0, 6), tsu = w('survey', 0, 7.4), tel = w('eleven', 0, 10), tco = w('copenhagen', 0, 12.6), t36 = w('36', 0, 15), t15 = w('15', 0, 17.2), tot = w('other', 0, 18.2), tre = w('rest', 0, 19.6);
  tag(c, '2025', 960, 220, ap(t, t25 - .2, .6) * .85);
  const pd = (.35 + .65 * ap(t, tsu - .4, 1)) * ap(t, 0, .8) * (1 - .7 * ap(t, tco - .6, 1)), nd = Math.floor(lerp(220, 1100, io(t, tel - .5, 1.6)));
  for (let k = 0; k < nd; k++) { const x = 500 + (k % 55) * 17, y = 300 + Math.floor(k / 55) * 13; c.fillStyle = `rgba(200,215,255,${.55 * pd})`; c.fillRect(x, y, 2.4, 2.4); }
  label(c, '1,100+', 960, 590, ap(t, tel, .6) * .7 * (1 - ap(t, tco - .6, 1)), 22, '230,220,200', 4);
  const X0 = 460, Wd = 1000, Y = 700, seg = [[.36, ICE, tco], [.15, GOLD, t15 - .6], [.49, DIM, tot - .3]]; let x = X0;
  gl(c, [[X0, Y + 40], [X0 + Wd, Y + 40]], ap(t, tco - .8, 1), DIM, 1, .35);
  seg.forEach(([f, col, t0], i) => { const g = io(t, t0 - .3, 1.2), w2 = Wd * f * g; if (g > 0) { for (let k = 0; k < 7; k++) gl(c, [[x + 2, Y - 18 + k * 6], [x + Math.max(2, w2 - 4), Y - 18 + k * 6]], 1, col, 1.3, i === 2 ? .35 : .7); }
    if (i === 0) label(c, 'COPENHAGEN 36%', x + Wd * f / 2, Y - 50, ap(t, t36 - .3, .6) * .85, 20, '210,222,255', 4);
    if (i === 1) label(c, 'MANY WORLDS 15%', x + Wd * f / 2 + 40, Y + 90, ap(t, t15 - .3, .6) * .9, 20, '255,226,170', 4);
    x += Wd * f; });
  if (t > tre - .3) G(c, X0 + Wd * .51 + 245, Y, 160, '150,180,255', .1 * ap(t, tre - .3, 1));
  glyph(c, 'book', 1500, 300, .45, ap(t, tna - .3, .6) * (1 - ap(t, tel, .8)), ICE, 1.2, .7);
};
SC.e8_6 = (c, t, D) => {
  const th = w('hundred', 0, 1.6), ta0 = w('agree', 0, 5.4), tm = w('maths', 0, 6.6), ta1 = w('agree', 1, 8.4), tr = w('reality', 0, 10.6), tco = w('consensus', 0, 13), tmi = w('minority', 0, 15), ts = w('serious', 1, 16.6);
  const f = x => 70 * pk(x, 960, 90) * Math.cos((x - 960) / 16 - t * 1.6); gl(c, psiPts(820, 1100, 540, f, 80), ap(t, tm - .5, .9), GOLD, 1.6, .85); G(c, 960, 540, 90, WARM, .25 * ap(t, tm - .5, .9));
  const dv = io(t, ta1 - .3, 1.6);
  for (let k = 0; k < 16; k++) { const an = k * TAU / 16 + t * .02, P = [960 + Math.cos(an) * 430, 540 + Math.sin(an) * 300], p = ap(t, th - .5 + k * .04, .6), gm = k % 6 === 1 && t > tmi - .3;
    glyph(c, 'person', P[0], P[1], .38, Math.max(p, ap(t, k * .05, .6) * .6), gm ? WARM : ICE, 1.1, .75);
    gl(c, [P, lerp2(P, [960, 540], .72)], ap(t, ta0 - .3 + k * .03, .6) * (1 - dv), GOLD, 1, .35);
    if (dv > 0) { const off = (k * 2.39 % TAU), q = [960 + Math.cos(an + 1.6 + off * .3) * 520 * .0 + Math.cos(off) * 200, 540 + Math.sin(off) * 150]; gl(c, [P, lerp2(P, q, dv)], 1, [ICE, VIO, GOLD, DIM][k % 4], 1, .3); }
    if (gm) G(c, P[0], P[1], 50, WARM, .5 * ap(t, tmi - .3, .8)); }
  if (t > ts - .3) G(c, 960, 540, 520, WARM, .05 * ap(t, ts - .3, 1));
  glyph(c, 'cross', 960, 400, .4, ap(t, tco - .3, .5) * (1 - ap(t, tmi, .8)), DIM, 1.2, .6);
};

// ---------- X. CAN WE TEST IT?
SC.e12_1 = (c, t, D) => {
  const ts = w('second', 0, 1), tt = w('tested', 0, 3.4), te = w('end', 0, 6), tsn = w('sneaky', 0, 8.2), tp = w('pressure', 0, 9.6);
  const WX = 1180, pw = ap(t, 0, 1); gl(c, [[WX, 260], [WX, 820]], pw, ICE, 2, .7);
  const tr2 = treeGen(34, [WX + 30, 540], 80, 4, [1640, 540]); drawTree(c, tr2, 3, 1, .35 * pw, 0);
  node(c, 620, 540, pw, .8); glyph(c, 'lens', 860, 540, .5, ap(t, tt - .4, .7), GOLD, 1.4, 1 - ap(t, tsn - .4, .8) * .6);
  const sn = io(t, tsn - .4, 1.6); if (sn > 0) { const P = bez([620, 560], [700, 900], [1100, 960], [WX - 10, 820], 40); gl(c, P, sn, GOLD, 1.3, .7); }
  if (t > tp - .4) for (let k = 0; k < 4; k++) { const u = ((t - tp + .4) * .5 + k / 4) % 1; ring(c, WX, 540, 300 * (1 - u) + 20, 1, GOLD, .35 * u * ap(t, tp - .4, .6), 1.1); }
  label(c, 'II', 620, 420, ap(t, ts - .2, .6) * .6 * (1 - ap(t, tsn, .8)), 20, '230,220,200', 3);
};
SC.e12_2 = (c, t, D) => {
  const tcu = w('remember', 0, .3), tat = w('atom', 0, 3), tca = w('cat', 0, 4), tli = w('literally', 0, 8.6), tco = w('collapse', 0, 11.4), tbi = w('big', 0, 15), tth = w('theories', 0, 17.6), tpe = w('penrose', 0, 21.2), tdi = w('diosi', 0, 22.6), tg = w('gravity', 0, 23.8);
  const A = [440, 420], B = [1480, 420], up = 1 - ap(t, tpe - .5, 1) * .55;
  gl(c, [A, B], ap(t, 0, 1), DIM, 1, .4 * up); glyph(c, 'atom', A[0], A[1], .6, ap(t, tat - .4, .6), ICE, 1.3, up); glyph(c, 'cat', B[0], B[1], .85, ap(t, tca - .4, .6), WARM, 1.4, up);
  const mids = [['molecule', 700, .4], ['crystal', 960, .45], ['person', 1220, .5]]; mids.forEach(([g, x, s], i) => glyph(c, g, x, A[1], s, ap(t, tat + .3 + i * .2, .6), DIM, 1.2, .6 * up));
  const thx = 1080 + 40 * Math.sin(t * .5) * (1 - ap(t, tli, .6)), pc = ap(t, tcu - .3, .7);
  gl(c, [[thx, 300], [thx, 540]], pc, t > tco - .2 ? GOLD : DIM, t > tco - .2 ? 2 : 1, (t > tco - .2 ? .9 : .5) * up);
  if (t > tbi - .3) [1220, 1480].forEach((x, i) => glyph(c, 'cross', x, A[1] - 80, .3, ap(t, tbi - .3 + i * .2, .5), RED, 1.2, .5 * up));
  if (t > tth - .3) G(c, thx, 420, 80, GOLD, .3 * ap(t, tth - .3, .8) * up);
  glyph(c, 'person', 760, 720, .65, ap(t, tpe - .4, .7), ICE, 1.3); tag(c, 'PENROSE', 760, 820, ap(t, tpe, .6) * .6);
  glyph(c, 'person', 1000, 720, .65, ap(t, tdi - .4, .7), ICE, 1.3); tag(c, 'DIÓSI', 1000, 820, ap(t, tdi, .6) * .6);
  const pg = io(t, tg - .4, 1.6); if (pg > 0) { fabric(c, (x, z) => 150 * pg * Math.exp(-(x * x + z * z) / (2 * 140 * 140)), { cy: 560, base: 230, a: pg * .8, xs: 500, zs: 360 }); }
  if (pg > 0) { const q = [960 + 300, 690]; }
};
SC.e12_3 = (c, t, D) => {
  const tm = w('matters', 0, .8), tri = w('right', 0, 3.2), twr = w('wrong', 0, 4.6), tpr = w('pruned', 0, 6.4), tpd = w('predictions', 0, 10.4), tla = w('lab', 0, 12), tsz = w('size', 0, 14), tbr = w('breaking', 0, 16);
  const O = [360, 540], tr = treeGen(58, O, 120, 5, [840, 400]), cut = ap(t, tpr - .4, .8), Rc = 330;
  drawTree(c, tr, Math.max(0, t - tm + .3) * 1.4, 1, .7, 0); node(c, O[0], O[1], ap(t, 0, .6), .7);
  if (cut > 0) { ring(c, O[0], O[1], Rc, cut, RED, .5, 1.3, -1.2); G(c, O[0] + Rc, O[1], 60, RED, .2 * cut); }
  glyph(c, 'cross', 800, 300, .35, ap(t, twr - .3, .5) * (1 - ap(t, tpr + 1.5, .8)), RED, 1.2, .5);
  const X0 = 1040, X1 = 1600, Y0 = 760, Y1 = 330, pa = ap(t, tpd - .4, 1);
  gl(c, [[X0, Y1 - 20], [X0, Y0], [X1, Y0]], pa, DIM, 1.2, .6);
  const thr = 1360, drop = io(t, tbr - .4, 1.6), curve = []; for (let x = X0 + 10; x <= X1; x += 6) { const d = x > thr ? (1 - Math.exp(-(x - thr) / 70)) * drop : 0; curve.push([x, lerp(Y1 + 40, Y0 - 20, d)]); }
  gl(c, curve, ap(t, tsz - .4, 1), ICE, 1.5, .85);
  glyph(c, 'flask', 1320, 230, .4, ap(t, tla - .3, .6), GOLD, 1.3, .8);
  if (t > tsz - .2) gl(c, [[thr, Y0], [thr, Y1]], ap(t, tsz - .2, .6), GOLD, 1, .3);
};
SC.e12_4 = (c, t, D) => {
  const tra = w('racing', 0, 1), t19 = w('2019', 0, 4.2), tvi = w('vienna', 0, 5.6), tmo = w('molecules', 0, 6.8), tth = w('thousand', 0, 8.6), tex = w('experiment', 0, 13), tst = w('stripes', 0, 15), tbo = w('both', 0, 17.6);
  const lad = ap(t, 0, Math.max(1, tra)) * (1 - ap(t, tmo - .3, .8) * .6); [['dot', 520, 4], ['atom', 700, .4], ['molecule', 900, .45], ['molecule', 1140, .75]].forEach(([g, x, s], i) => { const p = clamp(lad * 1.6 - i * .2); if (g === 'dot') star(c, x, 260, p, 4, WARM); else glyph(c, g, x, 260, s, p, i === 3 ? GOLD : ICE, 1.2, .9); });
  tag(c, '2019', 860, 180, ap(t, t19 - .2, .6) * .8); tag(c, 'VIENNA', 1060, 180, ap(t, tvi - .2, .6) * .7);
  const GX = 940, pg = ap(t, tex - .8, 1); for (let k = -5; k <= 5; k++) gl(c, [[GX, 540 + k * 30 - 10], [GX, 540 + k * 30 + 10]], pg, ICE, 1.6, .8);
  screenLine(c, pg, 1, 1420);
  const u = clamp((t - tmo) / 3.2), mx = lerp(420, GX - 60, E.inOut(u)); if (t > tmo - .4) { glyph(c, 'molecule', mx, 540, .8, ap(t, tmo - .4, .7), GOLD, 1.3, (1 - ap(t, tex, .8)) + .0, t * .3); }
  if (t > tth - .3) label(c, '2,000 ATOMS', 520, 720, ap(t, tth - .3, .6) * .65 * (1 - ap(t, tst, .8)), 20, '230,220,200', 4);
  drawDots(c, 1420, 'wave', 900 * io(t, tst - 1.2, 2), 1, WARM, 23);
  const pb = ap(t, tbo - .4, .8); if (pb > 0) for (const s of [-1, 1]) glyph(c, 'molecule', 1180, 540 + s * 110, .5, pb, s < 0 ? GOLD : ICE, 1.2, .6 * ghostA(t, s > 0 ? 1 : 0), t * .3);
};
SC.e12_5 = (c, t, D) => {
  const t23 = w('2023', 0, .8), tz = w('zurich', 0, 3), tsa = w('sapphire', 0, 6.2), tsx = w('sixteen', 0, 7.6), tbi = w('billion', 0, 10.6), tey = w('eye', 0, 13.6), tsu = w('superposition', 0, 15.8), tvi = w('vibrating', 0, 17), top = w('opposite', 0, 18), the = w('heaviest', 0, 22.6), tca = w('cat', 0, 24);
  tag(c, '2023', 860, 200, ap(t, t23 - .2, .6) * .8); tag(c, 'ZURICH', 1060, 200, ap(t, tz - .2, .6) * .7);
  const pc = ap(t, tsa - .5, 1), vib = io(t, tvi - .4, 1), amp = 46 * vib, osc = Math.sin(t * 7);
  if (vib < 1) glyph(c, 'crystal', 960, 540, 2.2, pc, ICE, 1.6, 1 - vib);
  if (vib > 0) { glyph(c, 'crystal', 960 + amp * osc, 540, 2.2, 1, GOLD, 1.5, .75 * vib); glyph(c, 'crystal', 960 - amp * osc, 540, 2.2, 1, ICE, 1.5, .75 * vib); G(c, 960, 540, 200, VIO, .12 * vib); }
  label(c, '16 MICROGRAMS', 960, 790, ap(t, tsx - .2, .6) * .7 * (1 - ap(t, tsu - .4, .8)), 20, '230,220,200', 4);
  label(c, '~10¹⁷ ATOMS', 960, 790, ap(t, tbi - .2, .6) * .7 * (1 - ap(t, tsu - .4, .8)) * 0, 20, '230,220,200', 4);
  if (t > tbi - .3) for (let k = 0; k < 60; k++) { const R = rng(k + 600), an = R() * TAU, r = 60 + R() * 90; star(c, 960 + Math.cos(an) * r * .6, 540 + Math.sin(an) * r, ap(t, tbi - .3 + R() * .8, .5) * .5 * (1 - vib), 1.2, '200,220,255'); }
  glyph(c, 'eye', 1420, 540, .6, ap(t, tey - .3, .6) * (1 - ap(t, tsu - .3, .8)), ICE, 1.3, .7);
  if (t > top - .3) for (const s of [-1, 1]) { const p = ap(t, top - .3, .6); gl(c, [[960 + s * 230, 540], [960 + s * 300, 540]], p, s < 0 ? ICE : GOLD, 1.4, .7); gl(c, [[960 + s * 300, 540], [960 + s * 278, 522]], p, s < 0 ? ICE : GOLD, 1.4, .7); gl(c, [[960 + s * 300, 540], [960 + s * 278, 558]], p, s < 0 ? ICE : GOLD, 1.4, .7); }
  glyph(c, 'cat', 1440, 600, .7, ap(t, tca - .4, .8), WARM, 1.3, .7); if (t > the - .3) G(c, 960, 540, 260, WARM, .1 * ap(t, the - .3, 1));
};
SC.e12_6 = (c, t, D) => {
  const tw = w('wins', 0, 2.6), tco = w('collapse', 0, 3.6), tex = w('experiments', 0, 5.2), tru = w('ruled', 0, 8.6), tsi = w('simplest', 0, 9.6);
  const X0 = 460, X1 = 1460, Y0 = 800, Y1 = 300, pa = ap(t, 0, 1);
  gl(c, [[X0, Y1 - 30], [X0, Y0], [X1, Y0]], pa, DIM, 1.2, .6);
  [1000, 1200, 1400].forEach((thr, i) => { const ruled = i === 0 ? ap(t, tru - .3, 1) : 0, P = []; for (let x = X0 + 10; x <= X1; x += 8) P.push([x, lerp(Y1 + 30, Y0 - 20, x > thr ? 1 - Math.exp(-(x - thr) / 60) : 0)]); gl(c, P, ap(t, .4 + i * .3, 1), ruled > .5 ? RED : DIM, 1, .45 * (1 - ruled * .55)); if (ruled > 0) glyph(c, 'cross', thr + 60, (Y0 + Y1) / 2, .45, ruled, RED, 1.3, .6); });
  for (let k = 0; k < 8; k++) { const x = 520 + k * 90, y = Y1 + 30 + 6 * Math.sin(t * 2 + k), p = ap(t, .3 + k * .25 + (k > 4 ? tex - 2 : 0), .5); star(c, x, y, p, 3.2, t > tw - .3 ? WARM : '200,220,255'); if (t > tw - .3) G(c, x, y, 26, WARM, .4 * ap(t, tw - .3 + k * .05, .5)); }
  if (t > tco - .3) G(c, 900, Y1 + 30, 300, WARM, .06 * ap(t, tco - .3, 1));
  if (t > tsi - .3) ring(c, 1000, Y0 - 10, 30, ap(t, tsi - .3, .6), RED, .4, 1.2);
};
SC.e12_7 = (c, t, D) => {
  const tca = w('careful', 0, .8), tpv = w('prove', 0, 2.6), tco = w('copenhagen', 0, 4.8), tsv = w('survives', 0, 5.6), tin = w('interpretations', 0, 8.4), tha = w('hatch', 0, 11.6), the = w('heavier', 0, 13), tsz = w('size', 0, 17.6), teq = w('equation', 0, 20.4);
  const pt = 1 - ap(t, tha - .8, 1) * .65;
  [[GOLD, 700, tca], [ICE, 960, tco], [VIO, 1220, tin]].forEach(([col, x, t0], i) => { const p = ap(t, t0 - .3, .7); orb(c, x, 300, 26, p * pt, i === 0 ? '120,80,40' : i === 1 ? '50,70,120' : '90,50,140', '10,5,25', col); if (t > tsv - .3) G(c, x, 300, 70, col, .35 * ap(t, tsv - .3 + i * .3, .8) * pt); });
  glyph(c, 'cross', 700, 300, .4, ap(t, tpv - .2, .5) * (1 - ap(t, tco, .8)), RED, 1.3, .5);
  const gap = lerp(140, 6, io(t, tha - .3, 1.8)), WX = 1440, ph = ap(t, tha - .7, .8);
  gl(c, [[WX, 420], [WX, 640 - gap / 2]], ph, ICE, 2, .8); gl(c, [[WX, 640 + gap / 2], [WX, 880]], ph, ICE, 2, .8);
  const lad = io(t, the - .4, tsz - the + 1); [['dot', 520, 4], ['atom', 660, .35], ['molecule', 820, .45], ['crystal', 1000, .55], ['cat', 1200, .7]].forEach(([g, x, s], i) => { const p = clamp(lad * 5 - i), y = 700; if (g === 'dot') star(c, x, y, p, 3, WARM); else glyph(c, g, x, y, s, p, i < 4 ? GOLD : DIM, 1.2, .9); });
  if (lad > 0) gl(c, [[480, 800], [lerp(480, 1300, lad), 800]], 1, GOLD, 1.2, .5);
  if (t > teq - .3) { const g = ap(t, teq - .3, 1); const f = x => 40 * Math.sin((x - 960) / 30 - t * 2) * pk(x, 960, 300); gl(c, psiPts(560, 1360, 520, f), g, GOLD, 1.2, .5); }
};
SC.e12_8 = (c, t, D) => {
  const tpr = w('proposals', 0, 1), tg0 = w('gravity', 0, 2.6), tma = w('masses', 0, 6.4), tsu = w('superposition', 0, 7.4), tsd = w('side', 0, 8.6), ten = w('entangled', 0, 11.6), tnb = w("nobody's", 0, 15), two = w('works', 0, 17.4), tki = w('kills', 0, 21.4);
  const pf = ap(t, 0, Math.max(1.2, tg0)); fabric(c, (x, z) => 70 * (Math.exp(-((x + 200) * (x + 200) + z * z) / 30000) + Math.exp(-((x - 200) * (x - 200) + z * z) / 30000)), { cy: 600, base: 210, a: pf * .55, xs: 700, zs: 420 });
  const sp = io(t, tsu - .4, 1.4), ent = ap(t, ten - .4, 1), dimN = 1 - .45 * ap(t, tnb - .3, 1) * (1 - ap(t, two - .3, 1));
  const M = [[760, 470], [1160, 470]], pm = ap(t, tma - .4, .8);
  const pos = M.map(m => [[m[0], m[1] - 80 * sp], [m[0], m[1] + 80 * sp]]);
  if (ent > 0) for (const a of [0, 1]) for (const b of [0, 1]) { const A = pos[0][a], B = pos[1][b]; gl(c, bez(A, [lerp(A[0], B[0], .3), A[1] + (b - a) * 40], [lerp(A[0], B[0], .7), B[1] - (b - a) * 40], B, 24), ent, a === b ? GOLD : VIO, 1.1, .5 * dimN); }
  pos.forEach((P, i) => P.forEach((q, k) => { orb(c, q[0], q[1], 22, pm * (sp > 0 ? ghostA(t, k) * .9 + .1 : (k ? 0 : 1)) * dimN, k ? '50,70,120' : '120,80,40', '10,5,25', k ? ICE : GOLD); }));
  if (t > tsd - .3) gl(c, [[810, 470], [1110, 470]], ap(t, tsd - .3, .8), DIM, 1, .3 * dimN);
  const pk2 = ap(t, tki - .4, .8); if (pk2 > 0) { const f = x => 90 * pk(x, 1500, 12); gl(c, psiPts(1400, 1600, 300, f, 60), pk2, ICE, 1.3, .6); glyph(c, 'cross', 1500, 260, .35, ap(t, tki + .2, .5), RED, 1.2, .5); }
};
SC.e12_9 = (c, t, D) => {
  const tse = w('see', 0, 1.4), tbr = w('branches', 0, 2.4), tc0 = w('closer', 0, 4.2), tc1 = w('closer', 1, 5), tte = w('testing', 0, 5.8), tri = w('rid', 0, 8.4);
  const tr2 = treeGen(71, [560, 540], 120, 5, [1500, 300]); drawTree(c, tr2, 4, 1, .25 + .2 * ap(t, tbr - .3, 1), 0); node(c, 560, 540, ap(t, 0, .6), .8);
  const T0 = [1300, 540], close = io(t, tc0 - .3, tc1 - tc0 + 1.6);
  for (let k = 0; k < 4; k++) ring(c, T0[0], T0[1], lerp(260, 40, close) + k * lerp(40, 12, close), ap(t, tc0 - .5, .8), GOLD, .5 - k * .1, 1.2, t * .2 * (k % 2 ? -1 : 1));
  const g = io(t, tte - .4, 2.2), q = lerp2([560, 540], [T0[0] - 60, T0[1]], g); if (g > 0) { gl(c, [[560, 540], q], 1, GOLD, 1.2, .6); node(c, q[0], q[1], .9, .5); }
  if (t > tri - .3) G(c, T0[0], T0[1], 120, WARM, .35 * ap(t, tri - .3, 1));
  glyph(c, 'eye', 960, 300, .45, ap(t, tse - .3, .5) * (1 - ap(t, tbr + .5, .8)), DIM, 1.2, .6);
};

// ---------- XI. THE CHIP
SC.e9_1 = (c, t, D) => {
  const tde = w('december', 0, .8), tch = w('chip', 0, 3.8), twi = w('willow', 0, 4.6), tfi = w('five', 0, 8.2), tsc = w('supercomputers', 0, 12.6), tse = w('septillion', 0, 14.2), tze = w('zeros', 0, 17), tun = w('universe', 0, 20);
  const fz = 1 - ap(t, tze - .6, .8) * .5;
  glyph(c, 'chip', 600, 480, 1.7, ap(t, tch - .5, 1), GOLD, 1.5, fz); G(c, 600, 480, 150, WARM, .15 * ap(t, tch - .5, 1) * fz);
  tag(c, 'DEC 2024', 600, 260, ap(t, tde - .2, .6) * .8 * fz); tag(c, 'WILLOW', 600, 680, ap(t, twi - .2, .6) * .7 * fz);
  const pc = ap(t, tfi - .4, .7); if (pc > 0) { ring(c, 820, 330, 40, pc, ICE, .6, 1.2); const a = -Math.PI / 2 + TAU * io(t, tfi - .2, 1.6); gl(c, [[820, 330], [820 + Math.cos(a) * 32, 330 + Math.sin(a) * 32]], pc, GOLD, 1.4, .8 * fz); }
  const pr = ap(t, tsc - .5, 1); for (let k = 0; k < 6; k++) { frameRect(c, 1320, 330 + k * 56, 240, 44, clamp(pr * 2 - k * .15), ICE, .5 * fz, 1.1); for (let j = 0; j < 5; j++) star(c, 1230 + j * 22, 330 + k * 56, clamp(pr * 2 - k * .15) * (.3 + .6 * ((Math.floor(t * 3) + j + k) % 3 === 0)) * fz, 1.4, '200,215,255'); }
  const nz = Math.floor(25 * io(t, tze - .4, 2.2)); if (t > tse - .4) { gold(c, '1', 450, 832, 34, ap(t, tse - .4, .6), 2); for (let k = 0; k < nz; k++) ring(c, 490 + k * 38, 820, 12, 1, GOLD, .7, 1.3); }
  const pu = ap(t, tun - .4, 1); if (pu > 0) { gl(c, [[460, 900], [1460, 900]], pu, DIM, 1, .35); gl(c, [[460, 900], [463, 900]], pu, WARM, 3, 1); G(c, 461, 900, 16, WARM, .8 * pu); }
};
SC.e9_2 = (c, t, D) => {
  const tbu = w('buried', 0, .8), tse = w('sentence', 0, 3), tfi = w('fire', 0, 5), tne = w('neven', 0, 6.4), tcr = w('credence', 0, 11.6), tpa = w('parallel', 0, 15.6), tde = w('deutsch', 0, 19.4), tdc = w('decades', 0, 22.4);
  const pp = ap(t, tbu - .5, 1), sh = 1 - ap(t, tpa - .6, 1) * .5;
  glyph(c, 'page', 760, 540, 2.6, pp, ICE, 1.4, .8 * sh);
  const hl = io(t, tse - .3, .9); if (hl > 0) { gl(c, [[700, 557], [830, 557]], hl, GOLD, 3, .9 * sh); G(c, 765, 557, 80, WARM, .25 * hl * sh); }
  if (t > tfi - .3) for (let k = 0; k < 12; k++) { const an = k * TAU / 12 + .1, u = ((t - tfi + .3) * .5 + k * .083) % 1; star(c, 765 + Math.cos(an) * (60 + 260 * u), 557 + Math.sin(an) * (60 + 200 * u), .6 * (1 - u) * ap(t, tfi - .3, .5) * sh, 1.8, WARM); }
  tag(c, 'NEVEN', 760, 300, ap(t, tne - .2, .6) * .65 * sh);
  const pl = io(t, tpa - .4, 1.8); if (pl > 0) for (let k = 0; k < 7; k++) { const d = (k - 3) * 46 * pl; glyph(c, 'chip', 1240 + d, 540 - d * .7, .9, pl, k === 3 ? GOLD : ICE, 1.2, k === 3 ? .9 : .35); }
  const pd = ap(t, tde - .4, .8); glyph(c, 'person', 1540, 700, .6, pd, WARM, 1.3); tag(c, 'DEUTSCH', 1540, 800, pd * .6);
  if (t > tdc - .3) ring(c, 1540, 700, 70, ap(t, tdc - .3, 1.2), GOLD, .35, 1, t * .3);
};
SC.e9_3 = (c, t, D) => {
  const th = w('headlines', 0, .6), tw = w('wild', 0, 1.4), tex = w('exact', 0, 9.4), tdo = w("doesn't", 0, 11.2), tpa = w('paraphrased', 0, 14.4), tq = w('quoted', 0, 15.6), tre = w('repeated', 0, 16.8);
  const C0 = [960, 540], fo = 1 - ap(t, tex - .8, 1) * .7;
  for (let k = 0; k < 18; k++) { const R = rng(k + 77), x = 380 + R() * 1160, y = 230 + R() * 620; if (Math.hypot(x - 960, y - 540) < 180) continue; const p = ap(t, th - .3 + R() * (tw - th + 1.5), .4); frameRect(c, x, y, 120, 70, p, DIM, .5 * fo, 1); for (let j = 0; j < 3; j++) gl(c, [[x - 46, y - 18 + j * 16], [x + 30 - j * 10, y - 18 + j * 16]], p, DIM, 1, .35 * fo); }
  const pc = ap(t, tex - .5, .8); glyph(c, 'page', C0[0], C0[1], 1.6, pc, GOLD, 1.5);
  const lx = C0[0] + 50 * Math.sin((t - tex) * 1.4); glyph(c, 'lens', lx, C0[1], .5, pc * (1 - ap(t, tpa - .4, .6)), ICE, 1.3);
  glyph(c, 'cross', C0[0] + 140, C0[1] - 110, .4, ap(t, tdo - .2, .5), RED, 1.3, .55);
  [[tpa, 220, .7], [tq, 330, .45], [tre, 440, .25]].forEach(([t0, r, a]) => { const p = io(t, t0 - .3, 1); if (p <= 0) return; for (let k = 0; k < 10; k++) { const an = k * TAU / 10 + r * .01 + t * .03; const x = C0[0] + Math.cos(an) * r * 1.35 * p, y = C0[1] + Math.sin(an) * r * .85 * p; frameRect(c, x, y, 70, 46, 1, ICE, a, 1); } });
};
SC.e9_4 = (c, t, D) => {
  const tpu = w('pushed', 0, 1), tar = w('argument', 0, 2.6), two = w('work', 0, 5.4), tco = w('copenhagen', 0, 9), tma = w('many', 0, 10.6), tbu = w('build', 0, 12.4), tre = w('result', 0, 15.6), tpr = w('proves', 0, 18.4), tst = w('story', 0, 22.6), ttr = w('true', 0, 24.4);
  const L = [480, 600], R = [1440, 600], C0 = [960, 560];
  glyph(c, 'person', L[0], L[1], .9, ap(t, tco - .5, .8), ICE, 1.4); glyph(c, 'person', R[0], R[1], .9, ap(t, tma - .5, .8), GOLD, 1.4);
  if (t < tco) for (let k = 0; k < 5; k++) glyph(c, 'person', 760 + k * 100, 640, .4, ap(t, k * .12, .6) * (1 - ap(t, tco - .8, .6)), ICE, 1.1, .6);
  const pb = io(t, tbu - .4, 1.4); if (pb > 0) { gl(c, [[L[0] + 80, L[1] - 40], C0], pb, ICE, 1.2, .5); gl(c, [[R[0] - 80, R[1] - 40], C0], pb, GOLD, 1.2, .5); glyph(c, 'chip', C0[0], C0[1], 1.1, pb, '230,225,255', 1.4); }
  const pr = ap(t, tre - .4, .9); if (pr > 0) for (const s of [-1, 1]) { const P = []; for (let k = 0; k <= 40; k++) { const v = k / 40, x = lerp(C0[0] + s * 100, s < 0 ? L[0] + 60 : R[0] - 60, v); P.push([x, 380 + 18 * Math.sin(v * 14 - t * 3)]); } gl(c, P, pr, s < 0 ? ICE : GOLD, 1.2, .7); }
  if (t > tpr - .3) G(c, C0[0], C0[1], 140, WARM, .2 * ap(t, tpr - .3, 1) * (1 - ap(t, tst, 1)));
  const ps = ap(t, tst - .4, .8); if (ps > 0) { ring(c, L[0], L[1] - 200, 50, ps, ICE, .6, 1.3); glyph(c, 'circle', L[0], L[1] - 200, .4, ps, ICE, 1.1, .7); ring(c, R[0], R[1] - 200, 50, ps, GOLD, .6, 1.3); const tr2 = treeGen(5, [R[0] - 34, R[1] - 200], 22, 3, [R[0] + 34, R[1] - 200]); drawTree(c, tr2, (t - tst + .4) * 2, 1, .8, 0); }
  glyph(c, 'q', 960, 260, .5, ap(t, ttr - .3, .6), GOLD, 1.4);
  if (t > tar - .3 && t < tbu) G(c, 960, 640, 200, '150,180,255', .07 * ap(t, tar - .3, 1) * (1 - ap(t, two + 1, 1)));
};
SC.e9_5 = (c, t, D) => {
  const tpv = w('prove', 0, 1.4), tdi = w('direction', 0, 4.8), tdc = w('decades', 0, 6.2), tth = w('theology', 0, 9.4), t24 = w('2024', 0, 10.4), tla = w('labs', 0, 14), tan = w('announcement', 0, 16.4), tlo = w('long', 0, 19.6);
  const A = [480, 700], B = [1440, 420], arc = bez(A, [760, 700], [1100, 420], B, 50), cum = cumLen(arc);
  gl(c, arc, ap(t, tdi - .5, 1.4), DIM, 1, .4, cum);
  star(c, A[0], A[1], ap(t, tdc - .4, .7) * .7, 2.4, '200,215,255'); tag(c, '1957', A[0], A[1] + 70, ap(t, tdc - .2, .6) * .7);
  glyph(c, 'page', A[0], A[1] - 110, .5, ap(t, tth - .4, .7), DIM, 1.2, .6);
  const pc = ap(t, t24 - .4, .8); glyph(c, 'chip', B[0], B[1], .9, ap(t, 0, .8), GOLD, 1.4, .45 + .55 * pc); glyph(c, 'cross', B[0], B[1] - 110, .4, ap(t, tpv - .3, .5) * (1 - ap(t, tdi, .8)), RED, 1.2, .5); tag(c, '2024', B[0], B[1] + 120, ap(t, t24 - .2, .6) * .75);
  if (t > tan - .3) G(c, B[0], B[1], 150, WARM, .3 * ap(t, tan - .3, 1));
  const g = io(t, tdi - .3, tla - tdi + 1); if (g > 0) { const q = pointAt(arc, g, cum); node(c, q[0], q[1], .85, .45); }
  if (t > tlo - .3) gl(c, arc, ap(t, tlo - .3, 1.6), GOLD, 1.6, .7, cum);
  glyph(c, 'cross', 960, 260, .4, ap(t, tpv - .3, .5) * (1 - ap(t, tdi, .8)), RED, 1.2, .5);
};

// ---------- XII. THIS BRANCH
SC.e10_1 = (c, t, D) => {
  const tr = w('transurfing', 0, 2.6), tze = w("zeland's", 0, 6), tva = w('variants', 0, 8), tli = w('library', 0, 9.6), tlf = w('life', 0, 12.6), tth = w('this', 0, 14.8);
  const O = [440, 540], ends = []; for (let k = 0; k < 7; k++) ends.push([1460, 240 + k * 100]);
  const tk = tracksFrom(O, ends, .5), pt = io(t, tva - .6, 1.6), tb = io(t, tth - .4, 1.6);
  tk.forEach((P, k) => { gl(c, P, pt, k === 3 ? GOLD : DIM, k === 3 ? 1.4 : 1, (k === 3 ? .7 : .4) * (1 - tb * .6)); });
  const pl = ap(t, tli - .3, 1); ends.forEach((e, k) => { frameRect(c, e[0] + 60, e[1], 70, 60, clamp(pl * 2 - k * .1), ICE, .45 * (1 - tb * .6), 1); });
  node(c, O[0], O[1], ap(t, 0, .8), .9); label(c, 'TRANSURFING', O[0], O[1] - 120, ap(t, tr - .2, .6) * .55 * (1 - ap(t, tva, 1)), 18, '210,222,255', 5);
  if (tb > 0) { const tr2 = treeGen(23, O, 200, 4, [1460, 540]); drawTree(c, tr2, (t - tth + .4) * 1.5, 1, .9 * tb, 0); }
  if (t > tlf - .3) { const q = pointAt(tk[3], .5 + .45 * Math.sin(t * .3) * .0); G(c, q[0], q[1], 40, WARM, .35 * ap(t, tlf - .3, .8)); }
};
SC.e10_2 = (c, t, D) => {
  const tdf = w('difference', 0, 1.4), tmo = w('model', 0, 5.4), tmv = w('move', 0, 6.4), ttk = w('tracks', 0, 7.4), tnb = w('nobody', 0, 9.4), tbr = w('branch', 0, 11), tho = w('hop', 0, 16.2), tri = w('rich', 0, 19.6), tpa = w('path', 0, 22.4), tdo = w('door', 0, 25), trv = w('river', 0, 26.6);
  gl(c, [[960, 240], [960, 860]], ap(t, tdf - .4, 1), DIM, 1, .3);
  const LY = [360, 480, 600, 720], pl = ap(t, tmo - .5, 1);
  LY.forEach(y => gl(c, [[300, y], [880, y]], pl, ICE, 1, .45));
  const hopT = Math.max(0, t - tmv + .2), seq = [0, 1, 3, 2, 1], idx = Math.min(seq.length - 2, Math.floor(hopT / 1.6)), fr = E.inOut(clamp((hopT - idx * 1.6) / 1.1));
  if (t > tmv - .5) { const y = lerp(LY[seq[idx]], LY[seq[idx + 1]], fr), x = 380 + ((t * 40) % 440); node(c, x, y, ap(t, tmv - .5, .6) * .9, .55); }
  const pr = ap(t, tbr - .5, 1), O = [1040, 540];
  for (let k = 0; k < 4; k++) { const e = [1600, 300 + k * 160]; const P = bez(O, [1200, 540], [1300, e[1]], e, 30); gl(c, P, pr, k === 1 ? GOLD : ICE, 1.2, .55); const q = pointAt(P, .78); node(c, q[0], q[1], pr * .75, .4, k === 1 ? WARM : '200,215,255'); }
  node(c, O[0], O[1], ap(t, tnb - .4, .7) * .6, .5);
  if (t > tho - .4) { const u = clamp((t - tho + .4) / 1.6), b = Math.sin(Math.PI * u), P1 = pointAt(bez(O, [1200, 540], [1300, 460], [1600, 460], 30), .78); G(c, P1[0], P1[1] - 70 * b, 26, WARM, .7 * b); ring(c, P1[0], P1[1] - 75, 22, b > .9 ? 1 : 0, RED, .5 * b, 1.1); }
  glyph(c, 'crown', 1660, 300, .35, ap(t, tri - .3, .5) * (1 - ap(t, tpa + 1, .8)), DIM, 1.2, .6);
  const pd = ap(t, tdo - .4, .7); glyph(c, 'door', 960, 540, .9, pd, DIM, 1.3, .6); glyph(c, 'cross', 960, 540, .55, ap(t, tdo + .2, .5), RED, 1.3, .5);
  if (t > trv - .3) G(c, 1300, 540, 300, '150,180,255', .08 * ap(t, trv - .3, 1));
};
SC.e10_3 = (c, t, D) => {
  const tsi = w('simpler', 0, 1.2), ton = w('only', 0, 4.4), tbr = w('branch', 0, 9), tco = w('competitors', 0, 11.4), tbe = w('better', 0, 13.2), tel = w('elsewhere', 0, 17.2), tli = w('living', 0, 18.4), tha = w('hand', 0, 20.4);
  const O = [480, 540], N = 7, el = io(t, tel - .3, 2.4);
  for (let k = 0; k < N; k++) { const me = k === 3, e = [1460 + (me ? 0 : 60 * el), 220 + k * 107 + (me ? 0 : (k - 3) * 22 * el)], P = bez(O, [800, 540], [1000, e[1]], e, 30);
    gl(c, P, ap(t, 0, 1.4), me ? GOLD : ICE, me ? 1.8 : 1, me ? .85 : .45 * (1 - .45 * el));
    const q = pointAt(P, .82); const bb = k === 5 ? ap(t, tbe - .3, .5) * (1 - ap(t, tbe + 1, .8)) : 0;
    node(c, q[0], q[1], (me ? ap(t, ton - .4, .8) : .55 * (1 - .4 * el)) + bb * .5, me ? .7 : .38, me ? WARM : '200,215,255');
    if (!me && t > tco - .3) ring(c, q[0], q[1], 28, ap(t, tco - .3 + k * .05, .6), DIM, .35 * (1 - el), 1); }
  node(c, O[0], O[1], ap(t, 0, .6), .8);
  if (t > tbr - .3) G(c, 1460, 541, 120, WARM, .25 * ap(t, tbr - .3, 1));
  if (t > tha - .3) G(c, 960, 540, 520, '150,180,255', .05 * ap(t, tha - .3, 1));
  if (t > tsi - .3) ring(c, O[0], O[1], 60, ap(t, tsi - .3, .8), GOLD, .3 * (1 - ap(t, ton, .8)), 1);
};
SC.e10_4 = (c, t, D) => {
  const twe = w('weight', 0, 1.6), tch = w('choices', 0, 4.4), tmy = w('mystical', 0, 6.2), tph = w('physics', 0, 8.4), tca = w('carefully', 0, 9.8), tfu = w('future', 0, 11.6), tde = w('decided', 0, 13.8);
  const dl = deltaGen(88, [360, 540], 0, 200, 5, .66); drawDelta(c, dl, 8, 1, .5, ICE, .6);
  const sel = dl.paths.map((P, i) => i).filter(i => i % 32 < 12), g = io(t, tca - .4, tfu - tca + 1.4);
  sel.forEach((i, k) => gl(c, dl.paths[i].pth, clamp(g * 1.4 - k * .03), GOLD, 1.3, .55, dl.paths[i].cum));
  node(c, 360, 540, ap(t, tch - .5, .8), .9); if (t > tch - .3) for (let k = 0; k < 2; k++) { const u = ((t - tch + .3) * .5 + k * .5) % 1; ring(c, 360, 540, 30 + 70 * u, 1, GOLD, .45 * (1 - u), 1.2); }
  const pm = ap(t, tmy - .3, .6) * (1 - ap(t, tph, .8)); glyph(c, 'swirl', 960, 250, .6, pm, VIO, 1.2, .7); glyph(c, 'cross', 960, 250, .55, ap(t, tmy + .5, .4), RED, 1.2, .5 * pm);
  if (t > twe - .3 && t < tch) G(c, 360, 540, 160, WARM, .2 * ap(t, twe - .3, .8));
  if (t > tde - .3) G(c, 1300, 360, 260, WARM, .12 * ap(t, tde - .3, 1));
};
SC.e10_5 = (c, t, D) => {
  const ttr = w('true', 0, .8), tnb = w('nobody', 0, 2), tha = w('handful', 0, 4.6), tte = w('testable', 0, 9.4), tri = w('right', 0, 12.2), twr = w('wrong', 0, 13.8), tmy = w('mysticism', 0, 16), teq = w('equation', 0, 20), tli = w('literally', 0, 22.4), tcu = w('cut', 0, 24.4);
  const ph = 1 - ap(t, teq - .8, 1) * .75;
  glyph(c, 'q', 960, 300, .7, ap(t, ttr - .3, .6) * (1 - ap(t, tha - .4, .6)), GOLD, 1.5);
  for (let k = 0; k < 5; k++) { const an = Math.PI + (k + .5) * Math.PI / 5, x = 960 + Math.cos(an) * 360, y = 520 + Math.sin(an) * 230; orb(c, x, y, 18, ap(t, tha - .3 + k * .12, .6) * ph, k === 2 ? '120,80,40' : '50,70,120', '10,5,25', k === 2 ? GOLD : ICE); }
  const pb = ap(t, tri - .6, .8) * ph, tilt = .14 * Math.sin((t - tri) * 1.6) * ap(t, tri, 1); if (pb > 0) { const P = [960, 640]; gl(c, [[P[0], P[1] + 140], P], pb, ICE, 1.3, .7); const L = [P[0] - 200 * Math.cos(tilt), P[1] - 200 * Math.sin(tilt)], R = [P[0] + 200 * Math.cos(tilt), P[1] + 200 * Math.sin(tilt)]; gl(c, [L, R], pb, ICE, 1.6, .85); star(c, L[0], L[1] + 30, pb, 3, GOLD); star(c, R[0], R[1] + 30, pb, 3, RED); }
  const pm = ap(t, tmy - .3, .6) * (1 - ap(t, teq - .6, .8)); glyph(c, 'swirl', 1440, 300, .55, pm, VIO, 1.2, .7); glyph(c, 'cross', 1440, 300, .5, ap(t, tmy + .4, .4), RED, 1.2, .5 * pm);
  const pe = io(t, teq - .4, 1.4); if (pe > 0) { const X = [640, 800, 960, 1120, 1280]; const f = x => 150 * pe * X.reduce((s, cx, i) => s + [.6, .85, 1, .8, .55][i] * pk(x, cx, 48), 0) * Math.cos((x - 960) / 15 - t * 1.4); gl(c, psiPts(500, 1420, 600, f, 240), pe, GOLD, 1.5, .85);
    if (t > tli - .3) X.forEach((x, i) => orb(c, x, 600 - 150 * [.6, .85, 1, .8, .55][i] - 50, 11, ap(t, tli - .3 + Math.abs(i - 2) * .12, .7) * .9)); }
  if (t > tcu - .3) for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + (k - 4.5) * .2; gl(c, [[960 + Math.cos(an) * 340, 600 + Math.sin(an) * 340], [960 + Math.cos(an) * 420, 600 + Math.sin(an) * 420]], ap(t, tcu - .3 + k * .04, .6), GOLD, 1, .4); }
  if (tnb > 0 && t > tnb - .3 && t < tha) G(c, 960, 300, 120, '150,180,255', .1);
};
SC.e10_6 = (c, t, D) => {
  const tst = w('strangest', 0, 1.6), twi = w('wildest', 0, 4.4), tgu = w('guru', 0, 7.6), tbo = w('book', 0, 8.6), tma = w('manifestation', 0, 9.8), tsu = w('student', 0, 12.6), tdr = w('drinks', 0, 14), tde = w('decision', 0, 15.4), tmt = w('maths', 0, 17.4);
  const out = ap(t, tsu - .8, .8);
  glyph(c, 'person', 640, 520, .7, ap(t, tgu - .3, .6), VIO, 1.2, .6 * (1 - out)); glyph(c, 'book', 960, 520, .8, ap(t, tbo - .3, .6), VIO, 1.2, .6 * (1 - out)); glyph(c, 'swirl', 1280, 520, .7, ap(t, tma - .3, .6), VIO, 1.2, .6 * (1 - out));
  [640, 960, 1280].forEach((x, i) => glyph(c, 'cross', x, 520, .5, ap(t, [tgu, tbo, tma][i] + .5, .4), RED, 1.2, .4 * (1 - out)));
  if (t < tsu) for (let k = 0; k < 12; k++) { const an = k * TAU / 12 + t * .1; star(c, 960 + Math.cos(an) * 440, 520 + Math.sin(an) * 260, ap(t, twi - .3 + k * .05, .5) * .5 * (1 - out), 1.8, WARM); }
  const ps = ap(t, tsu - .4, .8); glyph(c, 'person', 520, 560, .9, ps, WARM, 1.4); glyph(c, 'moon', 520, 300, .45, ps, VIO, 1.2, .6);
  for (let k = 0; k < 3; k++) glyph(c, 'glass', 720 + k * 70, 640, .5, ap(t, tdr - .3 + k * .15, .5), ICE, 1.1, .7);
  const pm = io(t, tde - .3, 2); if (pm > 0) { const f = x => 160 * pm * (pk(x, 1200, 70) * .9 + pk(x, 1380, 60) * .7) * Math.cos((x - 1200) / 20 - t * 1.6); gl(c, psiPts(960, 1560, 540, f, 180), pm, GOLD, 1.6, .9); }
  if (t > tmt - .3) G(c, 1260, 520, 260, WARM, .18 * ap(t, tmt - .3, 1));
  if (t < tgu) ring(c, 960, 520, 300, ap(t, 0, 1.2) * (1 - ap(t, tgu - .5, .6)), GOLD, .18, 1, t * .1);
};
SC.e10_7 = (c, t, D) => {
  const tso = w('somewhere', 0, .8), tcl = w('closed', 0, 3.4), tne = w('never', 0, 6.6), tdo = w('do', 0, 9.2), tbr = w('branch', 0, 11.2), tgo = w('good', 0, 12);
  const O = [760, 540];
  const lv = io(t, tcl - .5, 3), gp = bez(O, [700, 420], [560, 330], [380, 280], 30), q = pointAt(gp, lv);
  if (t > tso - .4) { gl(c, gp, lv, DIM, 1, .35 * (1 - ap(t, tne, 1.2))); node(c, q[0], q[1], .55 * ap(t, tso - .4, .6) * (1 - ap(t, tne - .2, 1.6)), .5, '200,215,255'); }
  const br = ap(t, tdo - .4, .8); node(c, O[0], O[1], ap(t, 0, .6) * (1 + .4 * br), .9 + .3 * br);
  const ext = io(t, tbr - .5, 2.2); if (ext > 0) { const P = bez(O, [1000, 540], [1200, 500], [1560, 470], 40); gl(c, P, ext, GOLD, 1.8, .85); const h = pointAt(P, ext); G(c, h[0], h[1], 40, WARM, .6); }
  if (t > tgo - .2) { mandala(c, O[0], O[1], 40, t, io(t, tgo - .2, 2.4), .5, GOLD, 1); G(c, O[0], O[1], 260, WARM, .15 * ap(t, tgo - .2, 1.5)); }
};
