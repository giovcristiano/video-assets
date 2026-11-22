// VIDEO 4 scenes: XI The Believer (s11), XII The Loop (s12), XIII The Limit (s13), XIV This Level (s14)
function virus(c, x, y, s, p, col = VIO, a = 1, t = 0) { gl(c, circlePts(x, y, 50 * s, 6, t * .2, t * .2 + TAU), p, col, 1.6, a); gl(c, circlePts(x, y, 30 * s, 6, t * .2 + .5, t * .2 + .5 + TAU), p, col, 1.1, .6 * a);
  for (let k = 0; k < 6; k++) { const an = t * .2 + k * TAU / 6, e = [x + Math.cos(an) * 78 * s, y + Math.sin(an) * 78 * s]; gl(c, [[x + Math.cos(an) * 50 * s, y + Math.sin(an) * 50 * s], e], p, col, 1.2, .8 * a); G(c, e[0], e[1], 6 * s, col, .8 * a * p); } }
function pillar(c, x, y, h, p, col = ICE, a = 1) { gl(c, [[x - 60, y], [x + 60, y]], p, col, 1.6, a); gl(c, [[x - 70, y - h], [x + 70, y - h]], p, col, 1.6, a); gl(c, [[x - 50, y - h - 22], [x, y - h - 52], [x + 50, y - h - 22], [x - 50, y - h - 22]], p, col, 1.4, .8 * a); for (const dx of [-40, -14, 14, 40]) gl(c, [[x + dx, y - 4], [x + dx, y - h + 4]], p, col, 1.2, .7 * a); }
SC.s11_1 = (c, t, D) => {
  const tvo = w('vopson', 0, 1.6), tpo = w('portsmouth', 0, 5), tle = w('leans', 0, 7.6), t22 = w('2022', 0, 10.4), tin = w('infodynamics', 0, 13.4), ten = w('entropy', 0, 16), tgr = w('grow', 0, 17.2), top = w('opposite', 0, 22), tsh = w('shrinks', 0, 23.4), tsa = w('same', 0, 25);
  const A = 1 - ap(t, t22 - .5, 1.1), B = ap(t, t22 - .3, 1.1);
  label(c, 'VOPSON', 960, 200, ap(t, tvo - .2, .6) * .8); label(c, 'PORTSMOUTH', 960, 238, ap(t, tpo - .2, .6) * .55 * A, 18);
  if (A > 0) { const tilt = -.22 * io(t, tle - .3, 1.4), q = ap(t, .3, 1.2), C0 = [960, 560]; gl(c, [[C0[0], C0[1] - 160], [C0[0], C0[1] + 200]], q, ICE, 1.6, .85 * A); gl(c, [[C0[0] - 90, C0[1] + 200], [C0[0] + 90, C0[1] + 200]], q, ICE, 1.6, .85 * A);
    const L = rotP([-300, 0], tilt), R = rotP([300, 0], tilt); gl(c, [[C0[0] + L[0], C0[1] - 150 + L[1]], [C0[0] + R[0], C0[1] - 150 + R[1]]], q, GOLD, 1.6, .9 * A);
    for (const [P, g] of [[L, 'atom'], [R, 'chip']]) { const x = C0[0] + P[0], y = C0[1] - 150 + P[1]; gl(c, [[x, y], [x - 70, y + 120], [x + 70, y + 120], [x, y]], q, GOLD, 1.1, .6 * A); glyph(c, g, x, y + 160, .45, q, ICE, 1.3, .85 * A); } }
  if (B > 0) { const O = [520, 800], q = ap(t, t22, 1); arrow(c, O, [1460, 800], q, DIM, 1.3, .7); arrow(c, O, [520, 290], q, DIM, 1.3, .7); label(c, '2022', 1300, 860, q * .6 * B, 18); label(c, 'INFODYNAMICS', 960, 238, ap(t, tin - .2, .6) * .55 * B, 18);
    const e = io(t, ten - .4, Math.max(1.5, tgr - ten + 1.2)); gl(c, curvePts(x => 760 - 380 * Math.pow((x - 540) / 900, .7), 540, 1420, 80), e, ICE, 1.8, .85 * B); label(c, 'ENTROPY', 1420, 340, ap(t, tgr, .6) * .7 * B, 18);
    const f = io(t, top - .4, Math.max(1.5, tsa - top + .8)), shr = ap(t, tsh - .3, 1.4); gl(c, curvePts(x => 470 + 210 * shr * (1 - Math.exp(-(x - 540) / 260)) , 540, 1420, 80), f, GOLD, 1.8, .9 * B); label(c, 'INFORMATION', 1420, 720, ap(t, tsa - .2, .7) * .7 * B, 18); }
};
const MESS = (() => { const R = rng(111), o = []; for (let k = 0; k < 64; k++) o.push([[620 + R() * 680, 520 + R() * 320], [800 + (k % 8) * 40, 560 + Math.floor(k / 8) * 34]]); return o; })();
SC.s11_2 = (c, t, D) => {
  const tdi = w('digital', 0, 2), tvi = w('virus', 0, 4.4), tat = w('atoms', 0, 7), tti = w('tidying', 0, 9.6), tco = w('compressing', 0, 12.4), tme = w('memory', 0, 15), tpo = w('power', 0, 15.6), ton = w('one', 0, 19.6);
  const q1 = ap(t, tdi - .4, .8), q2 = ap(t, tvi - .4, .8), q3 = ap(t, tat - .4, .8), up = 1 - .5 * ap(t, tti - .4, 1);
  glyph(c, 'chip', 560, 300, .6, q1, ICE, 1.4, .9 * up); virus(c, 960, 300, 1, q2, VIO, .9 * up, t); glyph(c, 'atom', 1360, 300, .75, q3, ICE, 1.4, .9 * up);
  const sh = io(t, tco - .3, 2.2), ap0 = ap(t, tti - .6, 1); MESS.forEach(([m, g], k) => { const p = lerp2(m, g, sh); G(c, p[0], p[1], lerp(9, 7, sh), sh > .5 ? GOLD : ICE, .75 * ap0); });
  if (sh > .6) rect(c, 940, 679, 340, 300, (sh - .6) * 2.5, GOLD, .5, 1.1);
  glyph(c, 'chip', 1500, 680, .4, ap(t, tme - .3, .7), GOLD, 1.3, .8); glyph(c, 'battery', 1500, 820, .38, ap(t, tpo - .3, .7), GOLD, 1.3, .8);
  G(c, 940, 679, 220, GOLD, .12 * ap(t, ton - .4, 1));
};
SC.s11_3 = (c, t, D) => {
  const tbo = w('bold', 0, .6), tow = w('own', 0, 3.6), tte = w('testing', 0, 7.2), ttr = w('travelled', 0, 9.6), tph = w('philosophy', 0, 12), tjo = w('journals', 0, 17.2);
  const A = 1 - ap(t, ttr - .8, 1.1), B = ap(t, ttr - .5, 1.1);
  if (A > 0) { const q = ap(t, tbo - .3, 1); gl(c, [[960, 260], [1220, 620], [700, 620], [960, 260]], q, GOLD, 1.7, .85 * A); G(c, 960, 480, 120, GOLD, .15 * q * A);
    const oq = ap(t, tow - .4, .9); for (let k = 0; k < 3; k++) glyph(c, 'page', 960 + (k - 1) * 46, 700, .4, clamp(oq * 1.4 - k * .2), ICE, 1.2, .8 * A); label(c, 'HIS OWN WORK', 960, 810, oq * .7 * A, 18);
    const fq = ap(t, tte - .4, .8); glyph(c, 'flask', 1420, 560, .7, fq, ICE, 1.5, .85 * A); G(c, 1420, 560, 70, ICE, .2 * fq * A); }
  if (B > 0) { pillar(c, 480, 720, 300, ap(t, tph - .8, 1.2), ICE, .85 * B); glyph(c, 'page', 1440, 560, 1.4, ap(t, tjo - 1.2, 1), GOLD, 1.5, .9 * B); glyph(c, 'atom', 1440, 560, .42, ap(t, tjo - .6, .9), ICE, 1.3, .85 * B);
    const P = bez([600, 560], [900, 360], [1100, 760], [1340, 560], 60), cum = cumLen(P); dashPts(c, P, ap(t, ttr - .3, 1.4), DIM, 1.2, .6 * B, 2);
    const u = io(t, tph + .3, Math.max(1.5, tjo - tph)), p = pointAt(P, u, cum); node(c, p[0], p[1], B * ap(t, ttr, .8), .5); }
};
SC.s12_1 = (c, t, D) => {
  const t25 = w('2025', 0, .6), two = w('wolpert', 0, 2), tsa = w('santa', 0, 3.4), tma = w('mathematics', 0, 8.8), tsi = w('simulate', 0, 11.6), tco = w('computer', 0, 15.6), tru = w('rules', 0, 18.4), tcm = w('computation', 0, 19.4);
  label(c, 'WOLPERT', 960, 200, ap(t, two - .2, .6) * .8); label(c, 'SANTA FE · 2025', 960, 238, ap(t, tsa - .2, .6) * .55, 18);
  const L = [620, 560], R = [1300, 560], q = ap(t, .2, 1.2); bubble(c, L[0], L[1], 190, q, ICE, .85, t, 21); bubble(c, R[0], R[1], 190, ap(t, tsi - .6, 1), VIO, .85, t, 22);
  const sq3 = io(t, tsi - .2, 1.6); for (let k = 0; k < 5; k++) { const P0 = [L[0] + 60 + k * 10, L[1] - 40 + k * 20], P1 = [R[0] - 60 + k * 10, R[1] - 40 + k * 20], p = lerp2(P0, P1, sq3); G(c, p[0], p[1], 10, GOLD, .8 * ap(t, tsi - .3, .6)); }
  arrow(c, [L[0] + 200, L[1] - 120], [R[0] - 200, R[1] - 120], ap(t, tsi, .9), GOLD, 1.5, .8);
  const cq = ap(t, tco - .4, .9); glyph(c, 'chip', L[0], L[1], .6, cq, GOLD, 1.3, .8); glyph(c, 'chip', R[0], R[1], .6, ap(t, tco - .1, .9), GOLD, 1.3, .8);
  const rq = ap(t, tru - .4, .8); glyph(c, 'book', 960, 760, .5, rq, ICE, 1.4, .85); G(c, 960, 760, 60, ICE, .2 * ap(t, tcm - .3, .8));
};
SC.s12_2 = (c, t, D) => {
  const tst = w('strange', 0, 1), tpe = w('perfectly', 0, 3.6), tba = w('back', 0, 7.6), tap = w('apart', 0, 11.4), tto = w('top', 0, 13.6), tup = w('upstairs', 0, 17.4), tap2 = w('apart', 1, 21.6);
  const sym = io(t, tap - .6, 2.2), spin = sym * (t - tap) * .35, C0 = [800, 540], Rr = 230;
  const pA = [C0[0] + Math.sin(spin) * Rr * sym, C0[1] - Math.cos(spin) * Rr], pB = [C0[0] - Math.sin(spin) * Rr * sym, C0[1] + Math.cos(spin) * Rr];
  const q = ap(t, .2, 1); bubble(c, pA[0], pA[1], 130, q, sym > .5 ? ICE : VIO, .85, t, 31); bubble(c, pB[0], pB[1], 130, q, ICE, .85, t, 31);
  const dn = ap(t, tpe - .3, .8), upq = ap(t, tba - .3, .8), mid = lerp2(pA, pB, .5), dv = [pB[0] - pA[0], pB[1] - pA[1]], L = Math.hypot(...dv), ux = [dv[0] / L, dv[1] / L], nx = [-ux[1], ux[0]];
  arrow(c, [pA[0] + ux[0] * 145 + nx[0] * 30, pA[1] + ux[1] * 145 + nx[1] * 30], [pB[0] - ux[0] * 145 + nx[0] * 30, pB[1] - ux[1] * 145 + nx[1] * 30], dn, GOLD, 1.5, .85);
  arrow(c, [pB[0] - ux[0] * 145 - nx[0] * 30, pB[1] - ux[1] * 145 - nx[1] * 30], [pA[0] + ux[0] * 145 - nx[0] * 30, pA[1] + ux[1] * 145 - nx[1] * 30], upq, GOLD, 1.5, .85);
  label(c, 'TOP?', C0[0], 200, ap(t, tto - .3, .6) * .6 * (1 - ap(t, tup - .5, .8)), 18);
  const sq3 = ap(t, tup - .5, 1), br = io(t, tap2 - .4, 2); [[1460, 330, 220, 110], [1460, 540, 170, 85], [1460, 730, 120, 60]].forEach(([x, y, wd, ht], k) => { const dx = (k - 1) * 60 * br, an = (k - 1) * .18 * br; c.save(); c.translate(x + dx, y + (k - 1) * 30 * br); c.rotate(an); rect(c, 0, 0, wd, ht, sq3, k ? DIM : GOLD, .7 * (1 - .4 * br), 1.3); c.restore(); });
  for (let k = 0; k < 2; k++) gl(c, [[1460, 385 + k * 190], [1460, 498 + k * 190 - (k ? 45 : 0)]], sq3 * (1 - br), DIM, 1, .5);
};
SC.s12_3 = (c, t, D) => {
  const tod = w('odder', 0, .6), twe = w('weaker', 0, 4), tst = w('stop', 0, 7), tdo = w("doesn't", 0, 10), ten = w('endless', 0, 11.4), tlo = w('loops', 0, 13.4), tci = w('circle', 0, 16), tco = w('copies', 0, 18.8), tyo = w('you', 1, 24.6);
  const ring6 = io(t, tlo - .4, 2.4), N = 6, q = ap(t, .2, 1), wall = ap(t, tst - .3, .7) * (1 - ap(t, tdo - .2, 1)), more = ap(t, ten - .4, 1.4);
  for (let k = 0; k < 9; k++) { const chainP = [330 + 200 * (1 - Math.pow(.8, k)) / .2 * .86, 540], rC = 120 * Math.pow(.72, k), an = -Math.PI / 2 + k * TAU / N, ringP = [960 + Math.cos(an) * 300, 540 + Math.sin(an) * 300];
    const vis = (k < 5 ? clamp(q * 1.5 - k * .1) * ap(t, .2 + k * .3, .6) : more) * (k < N ? 1 : 1 - ring6); if (vis <= .01) continue;
    const p = k < N ? lerp2(chainP, ringP, ring6) : chainP, r = k < N ? lerp(rC, 90, ring6) : rC;
    bubble(c, p[0], p[1], r, 1, k % 2 ? VIO : ICE, .85 * vis, t, 40 + k, { stars: r > 30 });
    const cp = ap(t, tco - .3 + k * .12, .7) * (k < N ? 1 : 0); node(c, p[0], p[1], cp * vis * (.7 + .3 * Math.sin(t * 2 + k)), .32); }
  if (ring6 > .02) { const P = circlePts(960, 540, 300, 120); pulses(c, P, t, { n: 6, sp: .1, col: GOLD, a: .8 * ap(t, tci - .3, 1), r: 8 }); for (let k = 0; k < N; k++) { const a0 = -Math.PI / 2 + k * TAU / N + .38, a1 = a0 + TAU / N - .76; gl(c, circlePts(960, 540, 300, 20, a0, a1), ring6, GOLD, 1.2, .6); } }
  gl(c, [[1500, 420], [1500, 660]], wall, GOLD, 2.4, .9 * wall * (1 - ring6)); G(c, 1500, 540, 60, RED, .25 * wall * (1 - ring6));
  G(c, 960, 540, 160, WARM, .15 * ap(t, tyo - .3, 1));
};
SC.s12_4 = (c, t, D) => {
  const tfr = w('framework', 0, 2), tex = w('experiment', 0, 3.6), tre = w('real', 0, 8), tcl = w('clean', 0, 9.6);
  const q = ap(t, .1, 1.2); rect(c, 960, 540, 800, 520, q, DIM, .5, 1.2); gridLevels(c, 960, 540, 800, 520, 1, [80, 80], DIM, .25 * q);
  ring(c, 960, 540, 200, q, ICE, .6, 1.2); gl(c, [[760, 540], [1160, 540]], q, ICE, 1, .4); gl(c, [[960, 340], [960, 740]], q, ICE, 1, .4); gl(c, [[818, 398], [1102, 682]], q, DIM, 1, .35);
  const xq = ap(t, tex - .3, .7); glyph(c, 'flask', 1500, 300, .45, xq, ICE, 1.3, .6); glyph(c, 'cross', 1500, 300, .5, ap(t, tex + .2, .6), RED, 1.8, .8);
  const rq = ap(t, tre - .3, .8); G(c, 860, 540, 26, ICE, .8 * rq); G(c, 1060, 540, 26, VIO, .8 * rq); glyph(c, 'q', 960, 470, .35, rq, GOLD, 1.5, .85);
  const cq = ap(t, tcl - .3, 1); gl(c, curvePts(x => 820 + 30 * Math.sin(x / 40 + t * 2) * cq, 600, 1320, 80), ap(t, tcl - .6, .8), GOLD, 1.4, .6);
};
SC.s13_1 = (c, t, D) => {
  const tan = w('answered', 0, 1), tev = w('evidence', 0, 4.4), tgl = w('glitch', 0, 6.6), tgl2 = w('glitch', 1, 10.4), tjo = w('job', 0, 14.2), tfo = w('fool', 0, 16.4), tde = w('design', 0, 19.8);
  const BX = [960, 540], q = ap(t, .2, 1.2); rect(c, BX[0], BX[1], 220, 220, q, ICE, .85, 1.7); glyph(c, 'q', BX[0], BX[1], .6, q, GOLD, 1.7, .9);
  const g1 = ap(t, tgl - .4, 1), g2 = ap(t, tgl2 - .4, 1);
  gl(c, curvePts(x => 330 + (((x / 18 | 0) % 3) ? 26 * Math.sin(x / 20 + t * 3) : -40), 300, 740, 90), g1, RED, 1.6, .85); arrow(c, [700, 360], [840, 470], g1, RED, 1.4, .7);
  gl(c, curvePts(x => 750 + 26 * Math.sin(x / 34 + t * 2), 300, 740, 90), g2, ICE, 1.6, .85); arrow(c, [700, 720], [840, 610], g2, ICE, 1.4, .7);
  label(c, 'GLITCH', 520, 260, g1 * .7, 18); label(c, 'NO GLITCH', 520, 840, g2 * .7, 18);
  const oq = ap(t, tjo - .3, 1); arrow(c, [1080, 540], [1300, 540], oq, GOLD, 1.6, .85); bubble(c, 1460, 540, 120, oq, GOLD, .85, t, 51);
  const dq = ap(t, tde - .3, 1); ring(c, 1460, 540, 140, dq, GOLD, .7, 2); G(c, 1460, 540, 180, GOLD, .15 * ap(t, tfo - .3, 1));
};
SC.s13_2 = (c, t, D) => {
  const tho = w('hossenfelder', 0, 2.2), tps = w('pseudoscience', 0, 5.6), tcr = w('crazy', 0, 7.6), tte = w('test', 0, 10.2), tab = w('absorb', 0, 12.4), tst = w('stops', 0, 13.6), two = w('world', 0, 16);
  label(c, 'HOSSENFELDER', 960, 200, ap(t, tho - .2, .6) * .8); label(c, 'PSEUDOSCIENCE', 960, 238, ap(t, tps - .2, .6) * .55, 18);
  const g = ap(t, tab - .4, 2), r = 130 + 40 * g, q = ap(t, .2, 1); orb(c, 960, 560, r, q * .9);
  const R = rng(61); for (let k = 0; k < 18; k++) { const an = R() * TAU, ph = ((t * .32 + R()) % 1), d = lerp(520, r, sm(ph)); if (t < tab - .6) continue; G(c, 960 + Math.cos(an) * d, 560 + Math.sin(an) * d, 9, k % 3 ? ICE : RED, .8 * Math.sin(Math.PI * ph) * g); }
  const tq = ap(t, tte - .4, .8); glyph(c, 'flask', 1460, 330, .5, tq, ICE, 1.4, .8); glyph(c, 'cross', 1460, 330, .55, ap(t, tte + .3, .6), RED, 1.8, .85);
  dashed(c, [960 + r + 30, 560], [1500, 700], ap(t, tst - .4, 1), DIM, 1.2, .5, 16); ring(c, 1530, 720, 30, ap(t, tst, .8), DIM, .4, 1.1); glyph(c, 'q', 1530, 720, .25, ap(t, two - .3, .6), DIM, 1.2, .5);
  label(c, 'NOT CRAZY', 460, 330, ap(t, tcr - .3, .6) * .5 * (1 - ap(t, tte - .5, .8)), 18);
};
const POSS = (() => { const R = rng(131), o = []; while (o.length < 260) { const x = R() * 2 - 1, y = R() * 2 - 1; if (x * x + y * y < .95) o.push([960 + x * 340, 540 + y * 300]); } return o; })();
SC.s13_3 = (c, t, D) => {
  const tho = w('hopeless', 0, 1.4), tgr = w('grid', 0, 2.8), ten = w('energy', 0, 5.6), tna = w('narrows', 0, 10), tcl = w('close', 0, 12.4), tpe = w('perfect', 0, 15.6), tre = w('real', 0, 20.6);
  const cg = io(t, tgr - .3, 1.8), ce = io(t, ten - .3, 1.8), cn = io(t, tna - .3, 1.8), xR = lerp(1310, 1190, cg) - 45 * cn, xL = lerp(610, 730, ce) + 45 * cn, q = ap(t, .2, 1.2);
  c.save(); c.beginPath(); c.rect(xL, 150, xR - xL, 780); c.clip();
  gl(c, circlePts(960, 540, 340, 120, 0, TAU, 300), q, ICE, 1.6, .75); dotsFill(c, POSS, 3, ICE, .5 * q); c.restore();
  dotsFill(c, POSS.filter(p => p[0] < xL || p[0] > xR), 2.4, DIM, .12 * q);
  gl(c, [[xR, 220], [xR, 860]], ap(t, tgr - .4, .7), GOLD, 1.8, .85); gl(c, [[xL, 220], [xL, 860]], ap(t, ten - .4, .7), GOLD, 1.8, .85);
  glyph(c, 'square', xR + 90, 250, .3, ap(t, tgr - .2, .6), GOLD, 1.3, .7); glyph(c, 'bolt', xL - 90, 250, .35, ap(t, ten - .2, .6), GOLD, 1.3, .7);
  const lq = ap(t, tcl - .3, 1); G(c, 960, 540, 140, GOLD, .2 * lq); node(c, 960, 540, ap(t, tpe - .3, .9) * .8, .45);
  label(c, 'NOT HOPELESS', 960, 200, ap(t, tho - .2, .6) * .5 * (1 - ap(t, tna, .8)), 18); G(c, 960, 540, 60, WHITE, .2 * ap(t, tre - .3, .8));
};
SC.s13_4 = (c, t, D) => {
  const tsc = w('scorecard', 0, 1.2), tar = w('argument', 0, 2), tcl = w('clues', 0, 5), tex = w('experiment', 0, 8.2), tpr = w('proofs', 0, 10.6), tno = w('nobody', 0, 15);
  const rows = [['scales', 'check', tar + .8], ['lens', 'cross', tcl + .8], ['flask', 'dash', tex + .6], ['page', 'cross', tpr + 1.2], ['q', 'q', tno + .4, GOLD]];
  scorecard(c, rows, 760, 300, 128, t, ap(t, .1, .8));
  ['ARGUMENT', 'CLUES', 'EXPERIMENTS', 'PROOFS', 'ANSWER'].forEach((n, k) => label(c, n, 520, 308 + k * 128, ap(t, .3 + k * .25, .6) * .7, 18));
};
SC.s14_1 = (c, t, D) => {
  const tch = w('chalmers', 0, 3.6), tmu = w('much', 0, 7), tta = w('table', 0, 9), tbi = w('bits', 0, 12), tco = w('coffee', 0, 15.6), tfa = w('fake', 0, 18.6), tre = w('real', 0, 19.6);
  label(c, 'CHALMERS', 960, 200, ap(t, tch - .2, .6) * .8);
  const q = ap(t, .2, 1.8), rq = ap(t, tre - .3, 1); table(c, 860, 640, 1.05, q, rq > .1 ? WARM : ICE, .85); G(c, 860, 610, 300, WARM, .14 * rq);
  cup(c, 780, 594, .9, ap(t, tco - .5, .9), WARM, .9, t);
  const iq = ap(t, tbi - .6, 1), sw = io(t, tbi, 1.4), C0 = [1440, 420]; ring(c, C0[0], C0[1], 130, iq, GOLD, .7, 1.4); dashed(c, [1180, 600], [C0[0] - 100, C0[1] + 85], iq, DIM, 1, .5, 12);
  glyph(c, 'atom', C0[0], C0[1], .9, iq, ICE, 1.3, .8 * (1 - sw)); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const on = (i * 3 + j * 5 + 20) % 3 === 0; sq(c, C0[0] + i * 34, C0[1] + j * 34, 28, sw, ICE, .5, 1); if (on) pix(c, C0[0] + i * 34, C0[1] + j * 34, 22, GOLD, .5 * sw); }
  label(c, 'NOT MUCH', 960, 238, ap(t, tmu - .2, .6) * .5 * (1 - ap(t, tta, .8)), 18);
};
SC.s14_2 = (c, t, D) => {
  const tbo = w('bostrom', 0, .3), tli = w('live', 0, 5.4), tlo = w('love', 0, 8.6), tre = w('react', 0, 9.4), tch = w('choices', 0, 11.4), tpa = w('pain', 0, 16.2), tki = w('kindness', 0, 17.6);
  const C0 = [960, 560], q = ap(t, .2, 1), PP = []; for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + k * TAU / 6 + .3; PP.push([C0[0] + Math.cos(an) * 320, C0[1] + Math.sin(an) * 250]); }
  label(c, 'BOSTROM', 960, 200, ap(t, tbo, .6) * .7 * (1 - ap(t, tlo - .5, .8)));
  node(c, C0[0], C0[1], q * ap(t, tli - .4, 1) * .4 + q * .5, .7);
  const lq = ap(t, tlo - .4, .9); PP.forEach((p, k) => { gl(c, [C0, p], lq, DIM, 1, .35); G(c, p[0], p[1], 26, ICE, .7 * lq); G(c, p[0], p[1], 6, WHITE, .9 * lq); });
  const rq = ap(t, tre - .3, .6); for (let r = 0; r < 3; r++) { const u = ((t - tre) * .4 + r / 3) % 1; if (t > tre - .3) ring(c, C0[0], C0[1], 60 + u * 280, 1, WARM, .4 * rq * Math.sin(Math.PI * u), 1.2); }
  const cq = ap(t, tch - .4, 1); for (let k = 0; k < 3; k++) { const e = [C0[0] + 140 + k * 10, C0[1] + 200 - k * 30]; gl(c, bez(C0, [C0[0] + 60, C0[1] + 40], [e[0] - 60, e[1]], [e[0] + 100, e[1] + (k - 1) * 70], 30), cq, k === 1 ? GOLD : DIM, 1.2, k === 1 ? .8 : .4); }
  const pq = ap(t, tpa - .2, .5) * (1 - ap(t, tki - .4, .8)); G(c, PP[4][0], PP[4][1], 60, RED, .45 * pq);
  const kq = io(t, tki - .1, 1.4), hp = lerp2(C0, PP[1], kq); glyph(c, 'heart', hp[0], hp[1] - 4, .32, ap(t, tki - .4, .6), WARM, 1.6, .9); G(c, PP[1][0], PP[1][1], 60, WARM, .5 * clamp(kq * 2 - 1));
};
SC.s14_3 = (c, t, D) => {
  const tpo = w('point', 0, 1), tbo = w('bottom', 0, 3), tac = w('access', 0, 6.6), tle = w('level', 0, 9.4), tco = w('coffee', 0, 11.2), tpe = w('people', 0, 12.4), tme = w('meaning', 0, 14);
  const L = (y, s, p, col, a) => gl(c, [[960 - 520 * s, y], [960 + 380 * s, y], [960 + 520 * s, y + 90 * s], [960 - 380 * s, y + 90 * s], [960 - 520 * s, y]], p, col, 1.4, a);
  const q = ap(t, .2, 1.4), bq = ap(t, tbo - .4, 1); for (let k = 1; k <= 3; k++) L(400 + k * 140, 1 - k * .12, bq, DIM, .45 - k * .08);
  glyph(c, 'atom', 640, 770, .35, bq, DIM, 1.2, .45); glyph(c, 'chip', 1280, 770, .35, bq, DIM, 1.2, .45); glyph(c, 'q', 960, 690, .3, bq, DIM, 1.2, .5);
  const aq = ap(t, tac - .4, .9); dashed(c, [960, 470], [960, 640], aq, DIM, 1.1, .5, 10); glyph(c, 'cross', 960, 560, .3, ap(t, tac + .3, .6), RED, 1.6, .7);
  const tq = ap(t, tle - .5, 1); L(320, 1, q, tq > .1 ? GOLD : ICE, .8); G(c, 960, 360, 300, WARM, .12 * tq);
  node(c, 960, 360, q * .9, .5); cup(c, 720, 380, .4, ap(t, tco - .4, .8), WARM, .9, t);
  for (let k = 0; k < 3; k++) { const x = 1140 + k * 70, pq = ap(t, tpe - .3 + k * .12, .6); G(c, x, 356, 20, ICE, .7 * pq); G(c, x, 356, 5, WHITE, .9 * pq); }
  const mq = ap(t, tme - .3, .8); glyph(c, 'flag', 1420, 330, .32, mq, GOLD, 1.4, .85);
  label(c, 'THIS LEVEL', 960, 200, tq * .6, 20);
};
SC.s14_4 = (c, t, D) => {
  const tba = w('base', 0, .2), tpl = w('play', 0, 2.8), tpl2 = w('play', 1, 4.6), twe = w('well', 0, 5.4);
  const q = ap(t, tba - .3, 1); nestFrames(c, 960, 540, t, .5 * q, { w0: 1100, h0: 620, k: .62, sp: .12 });
  node(c, 960, 540, q * (.85 + .15 * Math.sin(t * 2)), .9);
  const pq = ap(t, tpl - .4, 1); glyph(c, 'play', 960, 540, 1.6, pq, GOLD, 1.6, .55 * pq);
  const wq = io(t, tpl2, Math.max(1.2, twe - tpl2 + .9)); ring(c, 960, 540, 190, wq, GOLD, .85, 1.8, -Math.PI / 2); G(c, 960, 540, 240, WARM, .18 * ap(t, twe, 1.5));
};
