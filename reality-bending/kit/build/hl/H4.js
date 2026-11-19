// XI THE CATCH (e11), XII THE PROBLEMS (e12), XIII THIS GUESS (e13)
SC.e11_1 = (c, t, D) => {
  const tre = w('real', 0, 9.5), tno = w('nothing', 0, 10.5), tmi = w('mind', 0, 14), tnn = w('none', 0, 15.5), top = w('opposite', 0, 20);
  const X = [520, 960, 1400], Y = 540, TT = [Math.min(tre, 4) - 2.4, Math.min(tno, 5) - 2.6, Math.min(tmi, 6) - 2.8], oq = ap(t, top - .8, 1.2);
  glyph(c, 'play', 960, 240, .5, ap(t, .6, .8), ICE, 1.5, .8 * (1 - oq));
  X.forEach((x, i) => { const q = ap(t, TT[i], .8), y = Y + 8 * Math.sin(t * 1.1 + i * 2), xq = ap(t, tnn - .3 + i * .25, .5), dim = 1 - .55 * xq, hl = .5 + .5 * ap(t, [tre, tno, tmi][i] - .3, .5);
    ring(c, x, y, 130, q, DIM, .6 * dim * hl, 1.3, t * .08 + i);
    if (i === 0) sphereWire(c, x, y, 78, t * .2, q, ICE, .9 * dim * hl);
    if (i === 1) for (let k = 0; k < 16; k += 2) { const a0 = k * TAU / 16 + t * .1; gl(c, circlePts(x, y, 70, 5, a0, a0 + TAU / 16), q, ICE, 1.3, .7 * dim * hl); }
    if (i === 2) { glyph(c, 'person', x, y + 10, .7, q, WARM, 1.5, dim * hl); for (let k = 0; k < 8; k++) { const an = k * TAU / 8 + t * .2; gl(c, [[x + Math.cos(an) * 74, y + Math.sin(an) * 74], [x + Math.cos(an) * 104, y + Math.sin(an) * 104]], q, GOLD, 1.2, .6 * dim * hl); } }
    glyph(c, 'cross', x, y, 1.5, xq, RED, 2, .85); });
  arrow(c, [X[0] + 150, Y + 220], [X[2] - 150, Y + 220], oq, GOLD, 1.8, .9, 16); tag(c, 'WORLD', X[0], Y + 228, oq * .7); tag(c, 'YOU', X[2], Y + 228, oq * .7, GOLD);
};
SC.e11_2 = (c, t, D) => {
  const tco = w('controlled', 0, 2), tte = w('tested', 0, 6), twl = w('wall', 0, 16), tdo = w('door', 0, 17.5), tcr = w('correct', 0, 20), tyo = w('yours', 0, 22.5), tnt = w('not', 0, 25);
  const WX = 1300, Y = 600, hitT = tcr - .6, go = io(t, twl - 1.6, Math.max(1.5, hitT - twl + 1.6)), back = io(t, hitT, 1.2), x = lerp(lerp(440, WX - 60, go), WX - 190, back), y = Y + 5 * Math.sin(t * 1.5), hit = ap(t, hitT, .4);
  gl(c, [[WX, 300], [WX, 860]], ap(t, .3, 1.4), ICE, 2 + 1.5 * hit, .7 + .25 * hit); for (let k = 0; k < 8; k++) gl(c, [[WX, 320 + k * 70], [WX + 40, 300 + k * 70]], ap(t, .5 + k * .05, .8), DIM, 1, .4);
  gl(c, [[300, Y + 70], [WX, Y + 70]], ap(t, .3, 1.4), DIM, 1, .4);
  const dq = ap(t, tdo - 1.4, 1) * (1 - ap(t, hitT + .1, .8)); for (const [A0, B0] of [[[WX, Y - 120], [WX, Y + 70]], [[WX, Y - 120], [WX + 90, Y - 120]], [[WX + 90, Y - 120], [WX + 90, Y + 70]]]) dashed(c, A0, B0, dq, GOLD, 1.5, .85, 10); G(c, WX + 45, Y - 20, 110, GOLD, .22 * dq);
  const pg = ap(t, tte - .6, .8) * (1 - ap(t, twl - 1.2, .8)); for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1; gl(c, circlePts(x, y, 60 + 520 * u, 16, -.35, .35), 1, GOLD, 1.2, .5 * pg * Math.sin(Math.PI * u)); gl(c, circlePts(WX, y, 40 + 300 * u, 14, Math.PI - .4, Math.PI + .4), 1, ICE, 1.1, .4 * pg * Math.sin(Math.PI * u)); }
  node(c, x, y, ap(t, .4, .8), .9);
  const eu = clamp((t - hitT) / 1.5); if (eu > 0 && eu < 1) ring(c, WX, Y, 20 + 140 * eu, 1, RED, .7 * (1 - eu), 1.6);
  const ea = hit * (1 - ap(t, tyo, 1)); pulses(c, [[WX - 6, Y - 40], [x + 40, y - 40]], t, { n: 3, sp: .9, col: RED, a: .9 * ea, r: 8 }); tag(c, 'ERROR', (WX + x) / 2, Y - 80, ea * .8, RED);
  tag(c, 'CONTROLLED', 640, 215, ap(t, tco - .2, .6) * .7, GOLD);
  tag(c, 'GUESS', x, Y - 130, ap(t, tyo - .3, .6) * .7, GOLD); tag(c, 'WORLD', WX + 150, 320, ap(t, tnt - .5, .6) * .7);
};
SC.e11_3 = (c, t, D) => {
  const tev = w('evolution', 0, 7), tbd = w('badly', 0, 14), tde = w('descendants', 0, 16), tmp = w('map', 0, 24), tsv = w('survive', 0, 27.5);
  const mp = io(t, tmp - 1, 1.6), dl = deltaGen(77, [300, 540], 0, 200, 4, .5), bq = ap(t, tbd - .5, .8), PP = dl.paths[6], hq = ap(t, tde - .8, 1.6), le = PP.pth[PP.pth.length - 1];
  drawDelta(c, dl, Math.max(0, t - .3), 1.1, .85 * (1 - .8 * mp), ICE, .6, 1);
  dl.leaves.forEach((s, i) => { if (i % 3 !== 1) return; const e = s.pts[s.pts.length - 1]; glyph(c, 'cross', e[0] + 14, e[1], .16, bq, RED, 1.4, .85 * (1 - mp)); });
  gl(c, PP.pth, hq, GOLD, 2, .9 * (1 - .8 * mp), PP.cum); node(c, le[0] + 20, le[1], hq * (1 - mp), .6);
  tag(c, 'EVOLUTION', 420, 215, ap(t, tev - .2, .6) * .65 * (1 - mp));
  const C0 = [1080, 540]; for (let k = 0; k < 6; k++) { const P = []; for (let j = 0; j <= 70; j++) { const a = j * TAU / 70, r = (70 + k * 60) * (1 + .12 * Math.sin(a * 3 + k) + .07 * Math.sin(a * 5 - k * 2)); P.push([C0[0] + Math.cos(a) * r * 1.5, C0[1] + Math.sin(a) * r * .78]); } gl(c, P, clamp(mp * 1.5 - k * .1), k % 2 ? DIM : ICE, 1.1, .5); }
  dashPts(c, bez([420, 760], [700, 700], [820, 480], [1080, 540], 40), ap(t, tmp + .2, 1.6), GOLD, 1.6, .9); glyph(c, 'flag', 1090, 500, .5, ap(t, tmp + 1.4, .8), GOLD, 1.5); node(c, 420, 760, .8 * mp, .5);
  tag(c, 'MAP', 1500, 215, ap(t, tmp - .2, .6) * .7, GOLD);
  const u = clamp((t - tsv + .4) / 1.6); ring(c, 1090, 520, 40 + 90 * u, 1, GOLD, .5 * (1 - u) * (u > 0 ? 1 : 0), 1.2);
};
SC.e11_4 = (c, t, D) => {
  const tdr = w('dress', 0, 6), tsq = w('squares', 0, 10.5), twa = w('wanting', 0, 12.5), tbe = w('below', 0, 15.5), tct = w('control', 0, 17.5), ttr = w('trick', 0, 20);
  const WL = 650, dq0 = ap(t, .2, 1.2), tr = .3 * Math.pow(Math.sin(t * 2.4), 2) * ap(t, tdr, .6);
  dress(c, 600, 350, .78, dq0, WH, '255,190,90', 1, { bA: .8, bB: .55, line: GOLD });
  frameRect(c, 600, 530, 110, 40, ap(t, tdr - .4, .8), DIM, .8, 1.3); G(c, 572 + 56 * tr, 530, 16, WARM, .9 * ap(t, tdr - .4, .8));
  const sq = ap(t, tsq - .8, 1), wq = ap(t, twa - .5, .7); c.fillStyle = `rgba(${ICE},${.1 * sq})`; c.fillRect(1180, 300, 100, 100); frameRect(c, 1230, 350, 100, 100, sq, DIM, .7, 1.2); c.fillStyle = `rgba(${ICE},${.3 * sq})`; c.fillRect(1380, 300, 100, 100); frameRect(c, 1430, 350, 100, 100, sq, DIM, .7, 1.2);
  gold(c, 'A', 1230, 462, 28, sq * .9, 2); gold(c, 'B', 1430, 462, 28, sq * .9, 2);
  for (let k = 0; k < 3; k++) { const u = (t * .8 + k / 3) % 1; gl(c, circlePts(1330, 250, 20 + 50 * u, 10, .5, Math.PI - .5), 1, WARM, 1.1, .5 * wq * (1 - u)); } node(c, 1330, 250, wq * .8, .4);
  const lq = ap(t, tbe - 1, 1.4); gl(c, [[300, WL], [1620, WL]], lq, GOLD, 1.4, .7); tag(c, 'YOU', 400, WL - 22, ap(t, tct - .3, .6) * .7, GOLD); tag(c, 'BELOW', 400, WL + 40, ap(t, tbe - .2, .6) * .6);
  drawNet(c, netGen(31, 26, 960, 785, 560, 100), t, ap(t, tbe - .6, 1.6), .9, ICE, 1);
  const oq = ap(t, ttr - .6, 1), nx = 960 + 46 * Math.sin(t * 1.3) * oq, ny = 470 + 30 * Math.sin(t * 2.1) * oq; ring(c, 960, 470, 78, oq, GOLD, .7, 1.4, t * .2); node(c, nx, ny, oq * .9, .5);
};
SC.e12_1 = (c, t, D) => {
  const tbr = w('broad', 0, 6.5), tac = w('accepted', 0, 10), tst = w('strong', 0, 11.5), tev = w('everything', 0, 14), tar = w('argued', 0, 17);
  const C0 = [960, 520], sp = ap(t, Math.min(tst, 5) - 2.6, 1.6), hot = .5 + .5 * ap(t, tst - .3, .6), wob = k => 322 + 12 * Math.sin(t * 1.3 + k);
  ring(c, C0[0], C0[1], 150, ap(t, .3, 1.4), GOLD, .9, 2, t * .05); G(c, C0[0], C0[1], 190, GOLD, .16 + .1 * ap(t, tac - .4, .8)); brain(c, C0[0], C0[1], .46, ap(t, .5, 1.2), GOLD, .9, {});
  tag(c, 'BROAD IDEA', C0[0], C0[1] + 204, ap(t, tbr - .2, .6) * .75, GOLD); glyph(c, 'check', C0[0] + 150, C0[1] - 150, .3, ap(t, tac - .4, .6), GOLD, 1.6, .9);
  for (let k = 0; k < 36; k += 2) { const a0 = k * TAU / 36 + t * .06; gl(c, circlePts(C0[0], C0[1], wob(k), 6, a0, a0 + TAU / 36), sp, ICE, 1.4, (.5 + .2 * Math.sin(t * 2 + k)) * hot); }
  tag(c, 'STRONG VERSION', C0[0], C0[1] + 372, ap(t, tst - .2, .6) * .7); glyph(c, 'q', C0[0] + 290, C0[1] - 250, .4, ap(t, tev - .4, .6), ICE, 1.5, .9);
  glyph(c, 'scales', 380, 520, .7, ap(t, tar - .6, .8), WARM, 1.5, .8); glyph(c, 'scales', 1540, 520, .7, ap(t, tar - .3, .8), WARM, 1.5, .8);
};
SC.e12_2 = (c, t, D) => {
  const tfl = w('flexible', 0, 2.5), tex = w('expect', 0, 5.5), tsu = w('surprising', 0, 9.5), tan = w('any', 0, 14.5), twr = w('wrong', 0, 18), tnv = w('nervous', 0, 23.5);
  const DS = [[620, 540, tex], [900, 300, tsu], [1120, 730, tan], [1300, 370, tan + .5], [760, 720, tan + 1], [1470, 650, tan + 1.5]].sort((a, b) => a[0] - b[0]), nv = ap(t, tnv - .6, 1);
  const CP = [[340, 540]].concat(DS.map(([x, y, tt]) => [x, lerp(540, y, io(t, tt - .1, 1.1))]), [[1580, 540]]), CV = cr(CP, 12).map((p, k) => [p[0], p[1] + 4 * Math.sin(t * 1.4 + p[0] * .01) + nv * 5 * Math.sin(t * 17 + k * 3)]);
  gl(c, [[340, 540], [1580, 540]], ap(t, .3, 1.4), DIM, 1, .3);
  gl(c, CV, ap(t, .3, 1.6), GOLD, 2, .9 * (1 - .6 * nv)); gl(c, CV, nv, RED, 2, .8);
  DS.forEach(([x, y, tt]) => { const q = ap(t, tt - .5, .6); G(c, x, y, 26, WH, .5 * q); G(c, x, y, 8, WH, q); glyph(c, 'check', x + 34, y - 30, .2, ap(t, tt + .9, .5), GOLD, 1.4, .85); });
  tag(c, 'THEORY', 420, 480, ap(t, tfl - .4, .6) * .65, GOLD); tag(c, 'RESULTS', 1300, 205, ap(t, tan - .2, .6) * .6);
  glyph(c, 'q', 960, 860, .4, ap(t, twr - .4, .6), RED, 1.5, .8);
};
SC.e12_3 = (c, t, D) => {
  const ty = w('2016', 0, 2.5), tya = w('yale', 0, 4.5), tde = w('decades', 0, 7.5), tse = w('see', 0, 14.5), tno = w('none', 0, 17), tme = w('memory', 0, 22.5), tat = w('attention', 0, 23.8), tqu = w('questions', 0, 26.5);
  tag(c, 'YALE', 420, 205, ap(t, tya - .2, .6) * .75); tag(c, '2016', 420, 243, ap(t, ty - .2, .6) * .7, GOLD);
  const pos = k => [520 + (k % 6) * 176, 360 + (k / 6 | 0) * 180], lx = lerp(430, 1500, io(t, tde + .4, Math.max(4, tno - tde))), ly = 450 + 60 * Math.sin(t * .9), la = ap(t, tde - .2, .8) * (1 - ap(t, tme - .8, .8));
  for (let k = 0; k < 12; k++) { const [x, y] = pos(k), q = ap(t, .5 + k * .1, .6), mk = clamp((lx - x + 60) / 120) * ap(t, tno - .8 + k * .08, .5); glyph(c, 'page', x, y, .62, q, ICE, 1.4, .85 - .4 * mk); glyph(c, 'q', x + 34, y - 40, .16, mk, RED, 1.3, .9); }
  glyph(c, 'lens', lx, ly, 1, ap(t, tde - .2, .8), WARM, 1.7, la); G(c, lx, ly, 100, WARM, .15 * la);
  eye(c, 1500, 224, .4, ap(t, tse - .5, .6), ICE, .85, {});
  [['book', tme, 'MEMORY'], ['eye', tat, 'ATTENTION'], ['q', tqu, 'ANSWERS']].forEach(([g, tt, nm], i) => { const x = 620 + i * 340, q = ap(t, tt - .4, .7); if (g === 'eye') eye(c, x, 790, .45, q, WARM, .9, { iris: WARM }); else glyph(c, g, x, 790, .5, q, WARM, 1.5, .9); tag(c, nm, x, 880, q * .65); dashed(c, [x, 730], [x, 650], q, WARM, 1, .4, 6); });
};
SC.e12_4 = (c, t, D) => {
  const tha = w('hardest', 0, 3), tma = w('machine', 0, 8), tfe = w('feel', 0, 11), trd = w('red', 0, 15.5), tdk = w('dark', 0, 19.5), tan = w('answer', 0, 22), tyt = w('yet', 0, 23.5);
  const C0 = [960, 540], dk = ap(t, tdk - .6, 1) * (1 - ap(t, tan, 1.2)), fq = ap(t, tfe - .5, 1.2), rq = ap(t, trd - .6, 1) * (1 - .8 * dk), qq = ap(t, tha - .6, .8), yq = ap(t, tyt - .4, .8);
  brain(c, C0[0], C0[1], 1.25, ap(t, .3, 1.6), ICE, .9 * (1 - .4 * dk), {});
  inCircle(c, C0[0], C0[1] - 10, 215, () => drawNet(c, netGen(52, 24, C0[0], C0[1] - 20, 200, 130), t, ap(t, Math.min(tma, 4) - 2.4, 1.6), .8, ICE, 1));
  G(c, C0[0], C0[1] - 10, 220, WARM, .3 * fq * (.8 + .2 * Math.sin(t * 1.6)) * (1 - .7 * dk));
  G(c, 1470, 380, 120, RED, .5 * rq * (.85 + .15 * Math.sin(t * 2.2))); ring(c, 1470, 380, 60, ap(t, trd - .6, 1), RED, .9 * (1 - .8 * dk), 1.6); dashed(c, [C0[0] + 250, C0[1] - 60], [1400, 400], ap(t, trd - .2, .8), RED, 1, .4 * (1 - dk), 10);
  glyph(c, 'q', 450, 380, .9 * (1 + .04 * Math.sin(t * 1.5)), qq, GOLD, 1.8, .6 + .4 * yq); G(c, 450, 380, 150, GOLD, .15 * qq + .2 * yq);
};
SC.e13_1 = (c, t, D) => {
  const tce = w('certain', 0, 5.5), tev = w('evidence', 0, 7), tha = w('half', 0, 8), tdr = w('dress', 0, 12), tcf = w('confident', 0, 17), tri = w('right', 0, 21);
  const GA = [620, 480], TR = [1320, 480], gp = ap(t, .3, 1.4), full = io(t, 1, 2.5), an = Math.PI + Math.PI * (.12 + .82 * full) + .02 * Math.sin(t * 3), tq = ap(t, Math.min(tev, 4) - 1.8, 1);
  gl(c, circlePts(GA[0], GA[1], 170, 40, Math.PI, TAU), gp, GOLD, 2, .9); for (let k = 0; k <= 10; k++) { const a = Math.PI + k * Math.PI / 10; gl(c, [[GA[0] + Math.cos(a) * 150, GA[1] + Math.sin(a) * 150], [GA[0] + Math.cos(a) * 168, GA[1] + Math.sin(a) * 168]], gp, GOLD, 1.2, .7); }
  gl(c, [GA, [GA[0] + Math.cos(an) * 140, GA[1] + Math.sin(an) * 140]], gp, WARM, 2.4, .95); G(c, GA[0], GA[1], 20, WARM, .9 * gp); G(c, GA[0] + 150, GA[1] - 60, 110, GOLD, .25 * ap(t, tcf - .4, .8));
  tag(c, 'CONFIDENCE', GA[0], GA[1] + 70, ap(t, tce - .3, .6) * .7, GOLD);
  for (let k = 0; k < 20; k += 2) { const a0 = k * TAU / 20 + t * .1; gl(c, circlePts(TR[0], TR[1] - 60, 110, 5, a0, a0 + TAU / 20), tq, ICE, 1.5, .8); }
  glyph(c, 'check', TR[0], TR[1] - 60, .5, ap(t, tri - .5, .7), ICE, 1.6, .5 + .3 * Math.sin(t * 2)); glyph(c, 'q', TR[0] + 130, TR[1] - 190, .3, ap(t, tri - .2, .6), ICE, 1.4, .8);
  tag(c, 'TRUE', TR[0], TR[1] + 100, ap(t, tev - .2, .6) * .65);
  const LN = [[GA[0] + 190, GA[1] - 60], [TR[0] - 130, TR[1] - 60]]; dashed(c, LN[0], LN[1], ap(t, tev - .4, 1), DIM, 1.2, .5, 14); glyph(c, 'cross', (LN[0][0] + LN[1][0]) / 2, GA[1] - 60, .32, ap(t, tev + .3, .5), RED, 1.5, .85);
  for (let k = 0; k < 60; k++) { const R = rng(k + 400), left = k % 2 === 0, x = (left ? 360 : 1000) + R() * 560, y = 720 + R() * 150; star(c, x, y, ap(t, tha - .5 + R() * .8, .5) * (.7 + .3 * Math.sin(t * 2 + k)), 3, left ? '255,210,130' : '110,150,255'); }
  dress(c, 960, 800, .42, ap(t, tdr - .6, .8), '170,175,230', '150,125,90', 1, { bA: .34, bB: .3 });
};
SC.e13_2 = (c, t, D) => {
  const tnx = w('next', 0, 2.5), tmo = w('model', 0, 5), thi = w('history', 0, 7), twd = w('world', 0, 11.5), tim = w('impossible', 0, 17.5), tly = w('lying', 0, 21), tgu = w('guess', 0, 27);
  const PL = [470, 700], PR = [1450, 700], C0 = [960, 440], R = rng(88), PTS = []; for (let k = 0; k < 9; k++) PTS.push([C0[0] + (R() - .5) * 420, C0[1] + (R() - .5) * 300]);
  glyph(c, 'person', PL[0], PL[1], 1.1, ap(t, .3, 1), WARM, 1.6); glyph(c, 'person', PR[0], PR[1], 1.1, ap(t, Math.min(tnx, 2) - .8, 1), VIO, 1.6);
  dashPts(c, bez([300, 900], [240, 800], [420, 860], [PL[0] - 30, PL[1] + 90], 24), ap(t, thi - .6, 1.2), WARM, 1.1, .5); dashPts(c, bez([1640, 900], [1700, 780], [1500, 880], [PR[0] + 30, PR[1] + 90], 24), ap(t, thi - .3, 1.2), VIO, 1.1, .5);
  PTS.forEach((q, k) => star(c, q[0] + 3 * Math.sin(t + k), q[1] + 3 * Math.cos(t * 1.2 + k), ap(t, .6 + k * .1, .6) * (.7 + .3 * Math.sin(t * 2 + k)), 4, '220,230,255'));
  const cen = PTS.reduce((m, q) => [m[0] + q[0] / 9, m[1] + q[1] / 9], [0, 0]), ord = PTS.map((q, i) => [Math.atan2(q[1] - cen[1], q[0] - cen[0]), i]).sort((m, n) => m[0] - n[0]).map(v => v[1]), OB = []; for (let k = 0; k <= 9; k++) OB.push(ord[(k * 4) % 9]);
  const alt = ap(t, twd + .6, 1) * (.5 + .5 * Math.sin((t - twd) * 1.1 - 1.2));
  gl(c, ord.concat(ord[0]).map(i => PTS[i]), ap(t, tmo - .6, 2), WARM, 1.7, .85 * (1 - .72 * alt)); gl(c, OB.map(i => PTS[i]), ap(t, twd - 1.6, 2), VIO, 1.7, .85 * (.28 + .72 * alt));
  dashed(c, [PL[0] + 60, PL[1] - 90], [C0[0] - 230, C0[1] + 120], ap(t, tmo - .8, 1), WARM, 1, .4, 12); dashed(c, [PR[0] - 60, PR[1] - 90], [C0[0] + 230, C0[1] + 120], ap(t, twd - 1.8, 1), VIO, 1, .4, 12);
  const qa = 1 - ap(t, tly + 1, 1); glyph(c, 'q', PL[0] + 110, PL[1] - 150, .3, ap(t, tim - .4, .6), WARM, 1.4, .8 * qa); glyph(c, 'q', PR[0] - 110, PR[1] - 150, .3, ap(t, tim - .1, .6), VIO, 1.4, .8 * qa);
  const u = clamp((t - tgu + .5) / 1.8); ring(c, C0[0], C0[1], 250 + 70 * u, 1, GOLD, .5 * (1 - u) * (u > 0 ? 1 : 0), 1.2);
  tag(c, 'SAME EVIDENCE', C0[0], 205, ap(t, twd - .4, .6) * .6);
};
SC.e13_3 = (c, t, D) => {
  const trd = w('radiologist', 0, 5), ttu = w('tumour', 0, 6.5), tmu = w('musician', 0, 11.5), tfo = w('four', 0, 13), tpr = w('predictions', 0, 21), tse = w('see', 0, 26);
  const SCN = [560, 520], WV = [1360, 520], TM = [SCN[0] + 90, SCN[1] - 40], tq = ap(t, ttu - .6, .9), sp = io(t, tfo - .8, 1.6), X0 = WV[0] - 250, X1 = WV[0] + 250, FR = [[30, 1.7, GOLD], [17, 2.6, ICE], [48, 1.1, VIO], [11, 3.4, WARM]], pq = ap(t, tpr - .6, 1);
  frameRect(c, SCN[0], SCN[1], 480, 380, ap(t, .3, 1.2), DIM, .8, 1.4); tag(c, 'SCAN', SCN[0], 300, ap(t, trd - .2, .6) * .55);
  for (let k = 0; k < 130; k++) { const R = rng(k + 500), x = SCN[0] + (R() - .5) * 450, y = SCN[1] + (R() - .5) * 350; G(c, x + 5 * Math.sin(t * .6 + k), y + 5 * Math.cos(t * .5 + k), 14 + 16 * R(), '170,185,220', .1 * ap(t, .5 + R(), .8)); }
  for (let k = 0; k < 7; k++) { const R = rng(k + 700); G(c, TM[0] + (R() - .5) * 40, TM[1] + (R() - .5) * 40, 16, '200,210,240', .14 + .2 * tq); } ring(c, TM[0], TM[1], 48 + 3 * Math.sin(t * 2.4), tq, GOLD, .9, 1.7);
  const comp = (x, i) => 26 * Math.sin((x - X0) / FR[i][0] - t * FR[i][1]), sum = []; for (let x = X0; x <= X1; x += 6) sum.push([x, WV[1] - .5 * (comp(x, 0) + comp(x, 1) + comp(x, 2) + comp(x, 3))]);
  gl(c, sum, ap(t, Math.min(tmu, 6) - 3, 1.4), WH, 1.8, .9 * (1 - .75 * sp));
  FR.forEach((f, i) => { const y = WV[1] + (i - 1.5) * 96 * sp, P = []; for (let x = X0; x <= X1; x += 6) P.push([x, y - comp(x, i)]); gl(c, P, 1, f[2], 1.6, .9 * sp); });
  G(c, SCN[0], SCN[1], 330, GOLD, .08 * pq); G(c, WV[0], WV[1], 330, GOLD, .08 * pq);
  const u = clamp((t - tse + .5) / 1.8); ring(c, TM[0], TM[1], 48 + 80 * u, 1, GOLD, .5 * (1 - u) * (u > 0 ? 1 : 0), 1.2);
};
SC.e13_4 = (c, t, D) => {
  const tou = w('outside', 0, 4), tno = w('nobody', 0, 9.5), tlo = w('loosely', 0, 14), tck = w('checking', 0, 17), tgu = w('guess', 0, 26), tgd = w('good', 0, 28.5);
  const C0 = [960, 540], loose = io(t, tlo - 1, 2.2), R0 = 250 + 60 * loose, tryo = io(t, tou - 1.4, 1.6) * (1 - io(t, tno - .4, 1.6)), cq = ap(t, tck - .6, .8), gq = ap(t, tgu - .8, 1.6);
  const FRM = []; for (let k = 0; k <= 90; k++) { const a = k * TAU / 90, r = R0 * (1 + .03 * loose * Math.sin(a * 4 + t * 1.2)); FRM.push([C0[0] + Math.cos(a) * r * 1.35, C0[1] + Math.sin(a) * r * .92]); }
  gl(c, FRM, ap(t, .3, 2), GOLD, 2 - .6 * loose, .9 - .25 * loose);
  sphereWire(c, C0[0], C0[1], 150, t * .1, ap(t, .8, 1.6), DIM, .5 * (1 - .6 * gq));
  for (let k = 0; k < 40; k++) { const R = rng(k + 900), an = R() * TAU, r = Math.sqrt(R()) * (R0 - 30); star(c, C0[0] + Math.cos(an + t * .03) * r * 1.3, C0[1] + Math.sin(an + t * .03) * r * .88, ap(t, .5 + R() * 1.5, .8) * (.4 + .6 * Math.sin(t * (1 + R()) + k)) * .7, 2); }
  node(c, C0[0] + tryo * (R0 * 1.35 - 46), C0[1] + 6 * Math.sin(t * 1.4), ap(t, .4, .8), 1);
  const eu = (t * .9) % 1; ring(c, C0[0] + R0 * 1.35, C0[1], 10 + 50 * eu, 1, GOLD, .5 * (1 - eu) * clamp((tryo - .9) * 10), 1.2);
  for (let k = 0; k < 4; k++) { const an = k * TAU / 4 + .5, P = [[C0[0] + Math.cos(an) * 60, C0[1] + Math.sin(an) * 50], [C0[0] + Math.cos(an) * (R0 * 1.35 + 150), C0[1] + Math.sin(an) * (R0 * .92 + 110)]]; dashed(c, P[0], P[1], cq, ICE, 1, .35, 16); pulses(c, P, t, { n: 2, sp: .45, col: ICE, a: .8 * cq, r: 6, ph: k * .25 }); pulses(c, P, t, { n: 1, sp: .45, col: GOLD, a: .8 * cq, r: 6, rev: true, ph: k * .25 + .5 }); star(c, P[1][0], P[1][1], cq * .9, 4); }
  mandala(c, C0[0], C0[1], 120, t, gq, .5, GOLD, 1); G(c, C0[0], C0[1], 300, GOLD, .14 * gq + .12 * ap(t, tgd - .3, 1));
};
