// III THE IDEA (e3), IV THE MAN (e4), V THE BRANCHES (e5)

// ---------- III. THE IDEA
SC.e3_1 = (c, t, D) => {
  const te = w('everett', 0, .8), tp = w('princeton', 0, 2.6), twh = w('wheeler', 0, 4.4), tl = w('legend', 0, 5.6), ta = w('argument', 0, 9.4), tb = w("bohr's", 0, 13.2);
  tag(c, 'PRINCETON', 760, 260, ap(t, tp - .2, .6) * .7);
  glyph(c, 'person', 640, 560, 1, ap(t, .1, .9), WARM, 1.5); tag(c, 'EVERETT', 640, 690, ap(t, te, .6) * .6);
  glyph(c, 'person', 880, 560, 1, ap(t, twh - .4, .8), ICE, 1.5); tag(c, 'WHEELER', 880, 690, ap(t, twh, .6) * .6);
  glyph(c, 'moon', 1320, 300, .5, ap(t, tl - .2, .8), VIO, 1.3, .7);
  const P = [[1220, 620], [1460, 620], [1340, 440]], pa = ap(t, ta - .8, .8);
  P.forEach((q, i) => { const isB = i === 2 && t > tb - .2; node(c, q[0], q[1], pa * .8, .5, isB ? '200,215,255' : WARM); if (isB) ring(c, q[0], q[1], 34, ap(t, tb - .2, .6), ICE, .6, 1.2); });
  if (pa > 0) for (let k = 0; k < 3; k++) { const A = P[k], B = P[(k + 1) % 3]; gl(c, [A, B], pa, DIM, 1, .3); const u = ((t - ta) * .8 + k * .33) % 1; if (t > ta - .3) { const q = lerp2(A, B, (k % 2 ? 1 - u : u)); G(c, q[0], q[1], 14, GOLD, .7 * Math.sin(Math.PI * u)); } }
};
SC.e3_2 = (c, t, D) => {
  const ts = w('simple', 0, .9), tc = w('collapse', 0, 4), te = w('equation', 0, 6.6), tu = w('up', 0, 8.6);
  const dis = io(t, tc - .2, 1.6), sg = lerp(14, 160, dis), hh = lerp(260, 90, dis);
  const f = x => hh * pk(x, 760, sg) * (dis > .3 ? Math.cos((x - 760) / 22 - t * 1.8) : 1);
  gl(c, psiPts(460, 1060, 640, f, 200), ap(t, ts - .6, .8), dis > .5 ? ICE : GOLD, 1.6, .85);
  if (dis > 0 && dis < 1) ring(c, 760, 640 - hh * .4, 30 + 200 * dis, 1, GOLD, .4 * (1 - dis), 1.1);
  const L = [['atom', 820, .5], ['molecule', 680, .5], ['person', 540, .6], ['circle', 400, .7], ['swirl', 260, .7]];
  const lu = io(t, te - .3, tu - te + 1.4);
  L.forEach(([g, y, s], i) => { const p = ap(t, te - .3 + i * .25, .6); glyph(c, g, 1380, y, s, p, i / 4 < lu ? GOLD : DIM, 1.3, .8); });
  if (lu > 0) { const pts = []; for (let y = 880; y >= 200; y -= 6) pts.push([1380 + 40 * Math.sin(y / 30 - t * 2) * pk(y, lerp(880, 200, lu), 120) + 0 * y, y]); gl(c, pts, lu, GOLD, 1.2, .6); }
};
SC.e3_3 = (c, t, D) => {
  const tel = w('electron', 0, 1.6), tlf = w('left', 0, 4), trt = w('right', 0, 5), tme = w('measure', 0, 6.4), tb = w('become', 0, 11.2), tl1 = w('left', 1, 15.4), tr1 = w('right', 1, 18.4);
  const E1 = [700, 330], E2 = [1220, 330];
  for (const [q, t0, k] of [[E1, tlf, 0], [E2, trt, 1]]) { const p = ap(t, Math.min(t0, tel + .6) - .4, .7); glyph(c, 'atom', q[0], q[1], .5, p, k ? ICE : WARM, 1.3, .6 + .4 * ghostA(t, k)); }
  gl(c, [E1, E2], ap(t, tel, 1), DIM, 1, .25);
  const O = [960, 760], sp = io(t, tb - .2, 1.8);
  gl(c, [[960, 700], [960, 360]], ap(t, tme - .3, .8) * (1 - sp), ICE, 1, .4);
  for (const [k, X, t1, Eq] of [[0, 700, tl1, E1], [1, 1220, tr1, E2]]) {
    const q = [lerp(O[0], X, sp), lerp(O[1], 640, sp)];
    if (sp > 0) gl(c, bez(O, [O[0], 700], [lerp(O[0], X, .5), 660], q, 24), 1, DIM, 1, .35 * sp);
    node(c, q[0], q[1], sp > 0 ? .85 : ap(t, 0, .6), sp > 0 ? .75 : 1);
    const lk = ap(t, t1 - .3, .8); if (lk > 0) gl(c, [[q[0], q[1] - 50], [Eq[0], Eq[1] + 60]], lk, GOLD, 1.2, .7);
  }
};
SC.e3_4 = (c, t, D) => {
  const tr = w('result', 0, 1.4), tw = w('writes', 0, 2.8), tsw = w('swear', 0, 5), tu = w('universe', 0, 9.6), tb = w('both', 0, 11.4), tc = w('contact', 0, 14.8);
  const sep = io(t, tc - .4, 1.6) * 60;
  for (const k of [0, 1]) { const x = (k ? 1220 : 700) + (k ? sep : -sep), p = ap(t, k * .3, 1); frameRect(c, x, 540, 380, 300, p, k ? ICE : WARM, .6, 1.4);
    node(c, x - 80, 560, p * .8, .55); const dp = ap(t, tr - .3 + k * .2, .5); star(c, x + 90, 500 + (k ? 60 : -30), dp, 3.4, k ? '200,220,255' : WARM);
    glyph(c, 'page', x + 90, 600, .45, ap(t, tw - .2 + k * .2, .6), DIM, 1.2, .7);
    if (t > tsw - .2) glyph(c, 'cross', x + 90, 500 + (k ? -30 : 60), .4, ap(t, tsw - .2, .5), RED, 1.2, .35 * (1 - ap(t, tu, .8))); }
  const up = ap(t, tu - .4, 1.2); frameRect(c, 960, 540, 1240 + sep * 2, 460, up, GOLD, .5, 1.2);
  if (t > tb - .2) { const g = ap(t, tb - .2, .6); G(c, 700 - sep + 90, 470, 60, WARM, .5 * g); G(c, 1220 + sep + 90, 560, 60, '200,220,255', .5 * g); }
  gl(c, [[960, 330], [960, 750]], ap(t, tc - .3, 1.2), DIM, 1.2, .45);
};
SC.e3_5 = (c, t, D) => {
  const tr = w('relative', 0, 1.4), tn = w('name', 0, 3.6), tm = w('many', 0, 6.4);
  const pr = ap(t, tr - .4, 1), sh = 1 - ap(t, tm - .2, .8) * .6;
  for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + t * .08, cx = 960 + Math.cos(an) * 250, cy = 540 + Math.sin(an) * 200, ex = cx + Math.cos(an + 1.2) * 70, ey = cy + Math.sin(an + 1.2) * 70, p = clamp(pr * 1.5 - k * .1);
    star(c, cx, cy, p * sh, 2.6, '200,215,255'); node(c, ex, ey, p * .6 * sh, .35); gl(c, [[cx, cy], [ex, ey]], p, GOLD, 1, .45 * sh); }
  gl(c, circlePts(960, 540, 250, 80, 0, TAU, 200), ap(t, tn - .5, 1.4), DIM, 1, .25 * sh);
  const g = io(t, tm - .3, 1.8); if (g > 0) { for (let k = 0; k < 30; k++) { const an = k * TAU / 30 - t * .1, r = lerp(40, 330 + 40 * Math.sin(k * 1.3), g); orb(c, 960 + Math.cos(an) * r * 1.25, 540 + Math.sin(an) * r * .9, 10 + 4 * Math.sin(k), g * .8); } G(c, 960, 540, 120, WARM, .3 * g); }
};
SC.e3_6 = (c, t, D) => {
  const tbk = w('backwards', 0, 4), tad = w('add', 0, 5.6), taw = w('away', 0, 8.8), tl = w('left', 0, 13), teq = w('equation', 0, 15), tcu = w('cutting', 0, 18.6);
  const X = [560, 760, 960, 1160, 1360], H = [.6, .85, 1, .75, .55], open = io(t, taw - .2, 1.6), p = ap(t, 0, 1.2);
  const f = x => 170 * X.reduce((s, cx, i) => s + H[i] * pk(x, cx, 50) * (i === 2 ? 1 : lerp(.25, 1, open)), 0) * Math.cos((x - 960) / 16 - t * 1.2);
  gl(c, psiPts(440, 1480, 620, f, 260), p, open > .5 ? GOLD : ICE, 1.5, .85);
  const fy = lerp(620, 320, open), fa = 1 - open; frameRect(c, 960, fy, 190, 380, p, GOLD, .8 * fa, 1.8);
  for (const sx of [865, 1055]) gl(c, [[sx, 860], [sx, 380]], ap(t, tbk - .3, .8) * fa, RED, 1, .25);
  const pa = ap(t, tad - .3, .7) * (1 - ap(t, taw - .6, .5)); glyph(c, 'cross', 960, 260, .5, pa, RED, 1.3, .5);
  X.forEach((x, i) => { const g = ap(t, tl - .3 + Math.abs(i - 2) * .12, .7); orb(c, x, 620 - 170 * H[i] - 50, 13, g * (i === 2 ? 1 : .9)); });
  const ge = ap(t, teq - .3, 1); if (ge > 0) ring(c, 960, 560, 470, ge, GOLD, .15, 1, t * .1);
  if (t > tcu - .3) { const g = ap(t, tcu - .3, .5) * (1 - ap(t, tcu + 1.2, .8)); for (const sx of [865, 1055]) gl(c, [[sx, 860], [sx, 380]], g, DIM, 1.2, .5); }
};
SC.e3_7 = (c, t, D) => {
  const tpr = w('price', 0, .6), tb = w('branching', 0, 4.2), tam = w('amplified', 0, 7.4), ti = w('inside', 0, 10.4), tde = w('decayed', 0, 14.6), tca = w("cat's", 0, 15.8), tv = w('video', 0, 19);
  const O = [300, 560], tr = treeGen(77, O, 205, 5, [1560, 330]);
  drawTree(c, tr, Math.max(0, t - tb + .4) * 1.15, 1, .9, 0);
  node(c, O[0], O[1], ap(t, 0, .6));
  const pi = ap(t, ti - .4, .8); glyph(c, 'person', O[0], O[1] - 6, 1.1, pi, ICE, 1.3, .6);
  if (pi > 0) for (let k = 0; k < 6; k++) { const u = ((t - ti) * .7 + k * .17) % 1, q = [O[0] + 30 * Math.sin(k * 2.3), O[1] - 20 + 40 * Math.cos(k * 1.7)]; G(c, q[0], q[1], 12 + 10 * u, WARM, .6 * pi * (1 - u)); }
  const L = tr.leaves, pick = [L[Math.floor(L.length * .15)], L[Math.floor(L.length * .5)], L[Math.floor(L.length * .85)]];
  [['atom', tde], ['cat', tca], ['play', tv]].forEach(([g, t0], i) => { const q = pick[i].pts[pick[i].pts.length - 1], p = ap(t, t0 - .3, .7); glyph(c, g, q[0] + 70, q[1], .45, p, i === 1 ? WARM : GOLD, 1.3); if (p > 0) G(c, q[0], q[1], 30, WARM, .5 * p); });
  if (t > tam - .3) { const u = clamp((t - tam + .3) / 1.4); ring(c, O[0], O[1], 30 + 300 * u, 1, GOLD, .4 * (1 - u), 1.1); }
};

// ---------- IV. THE MAN
SC.e4_1 = (c, t, D) => {
  const tf = w('famous', 0, 2.4), to = w('opposite', 0, 3.6);
  const up = io(t, tf - .8, 1.2), dn = io(t, to - .3, 1.4), s = up * (1 - dn * .85);
  star(c, 960, 540, ap(t, 0, .5), 3 + 4 * s, WARM); G(c, 960, 540, 60 + 200 * s, WARM, .35 * s + .1);
  for (let k = 0; k < 16; k++) { const an = k * TAU / 16 + t * .05, r0 = 70, r1 = 70 + 260 * s * (k % 2 ? .6 : 1); gl(c, [[960 + Math.cos(an) * r0, 540 + Math.sin(an) * r0], [960 + Math.cos(an) * r1, 540 + Math.sin(an) * r1]], s > .02 ? 1 : 0, GOLD, 1, .5 * s); }
  ring(c, 960, 540, 140 - 60 * dn, dn, DIM, .4, 1);
};
SC.e4_2 = (c, t, D) => {
  const tw = w('wheeler', 0, 1.4), tn = w('nervous', 0, 3.2), tb = w('bohr', 0, 5.6), t56 = w('1956', 0, 8.6), tc = w('copenhagen', 0, 10.4), tbl = w('blessing', 0, 12.6), twl = w('well', 0, 15.6);
  const A = [520, 640], B = [1400, 470], arc = bez(A, [760, 330], [1180, 260], B, 40), cum = cumLen(arc);
  star(c, A[0], A[1], ap(t, 0, .6), 3, WARM); tag(c, 'PRINCETON', A[0], A[1] + 70, ap(t, .3, .6) * .6);
  glyph(c, 'person', A[0], A[1] - 90, .55, ap(t, tw - .4, .7), WARM, 1.3, 1);
  if (t > tn - .2) for (let k = 0; k < 3; k++) { const u = ((t - tn) * .9 + k / 3) % 1; ring(c, A[0], A[1] - 90, 30 + 30 * u, 1, WARM, .3 * (1 - u) * (1 - ap(t, t56, .8)), 1); }
  const pb = ap(t, tb - .4, .8); star(c, B[0], B[1], pb, 3.4, '200,215,255'); glyph(c, 'person', B[0], B[1] - 100, .65, pb, ICE, 1.4); ring(c, B[0], B[1] - 100, 70, pb, ICE, .35, 1.2, t * .3); tag(c, 'BOHR', B[0], B[1] - 190, pb * .6);
  tag(c, 'COPENHAGEN', B[0], B[1] + 70, ap(t, tc - .2, .6) * .6); tag(c, '1956', 960, 220, ap(t, t56 - .2, .6) * .8);
  gl(c, arc, ap(t, tc - .4, 1.2), DIM, 1, .35, cum);
  const go = io(t, tc - .2, tbl - tc + .9), back = io(t, twl + .2, 1.8) * .55, u = go - back;
  if (go > 0) { const q = pointAt(arc, u, cum); node(c, q[0], q[1], .8, .45); }
  if (t > twl - .2) { const v = clamp((t - twl + .2) / 1.2); ring(c, B[0], B[1] - 100, 60 + 90 * v, 1, RED, .45 * (1 - v), 1.2); }
};
SC.e4_3 = (c, t, D) => {
  const tth = w('thesis', 0, 2.4), tq = w('quarter', 0, 4.6), tj = w('javelin', 0, 10), t57 = w('1957', 0, 13), ts = w('sank', 0, 16.4), tt = w('theology', 0, 21);
  const keep = 1 - ap(t, tq - .2, 1.2), sink = io(t, ts - .3, 2.4), py = 540 + 170 * sink, pa = 1 - .75 * sink;
  for (let k = 3; k >= 1; k--) glyph(c, 'page', 720 + k * 26 + 120 * (1 - keep) * k, 520 - k * 22, .9, ap(t, k * .12, .8), ICE, 1.3, .7 * keep);
  glyph(c, 'page', 720, py, .9, ap(t, 0, .8), GOLD, 1.5, pa);
  const sp = ap(t, tj - .5, .7) * (1 - ap(t, ts - .8, .8)); glyph(c, 'shield', 1220, 520, 1.2, sp, GOLD, 1.6);
  if (t > tj - .2 && sp > 0) { const u = clamp((t - tj + .2) / 1.1); const hx = lerp(1640, 1270, Math.min(1, u * 1.6)), hy = 520 - (u > .62 ? (u - .62) * 500 : 0), bx = u > .62 ? hx + (u - .62) * 600 : hx; gl(c, [[bx, hy], [bx + 150, hy - (u > .62 ? 60 : 0)]], 1, ICE, 1.6, .9 * sp); if (u > .6 && u < .9) G(c, 1290, 520, 60, GOLD, .6); }
  tag(c, '1957', 720, 330, ap(t, t57 - .2, .6) * .8 * (1 - ap(t, ts, .8)));
  const wl = ap(t, ts - .6, .8); gl(c, [[440, 680], [1000, 680]], wl, ICE, 1, .35);
  if (t > ts) for (let k = 0; k < 3; k++) { const u = ((t - ts) * .5 + k / 3) % 1; ell(c, 720, 680, 30 + 260 * u, 10 + 60 * u, 1, ICE, .7 * (1 - u), 1.2); }
  if (t > ts + .8) { glyph(c, 'page', 720, py, .9, 1, DIM, 1.2, .25 * (1 - ap(t, tt + 1, 2))); for (let k = 0; k < 8; k++) star(c, 720 + 40 * Math.sin(k * 1.9), 760 - ((t - ts) * 30 + k * 40) % 220, .35, 1.4, '200,220,255'); }
};
SC.e4_4 = (c, t, D) => {
  const tl = w('left', 0, 1.4), tp = w('pentagon', 0, 9), t59 = w('1959', 0, 10.4), tm = w('meet', 0, 12.2), th = w('hell', 0, 19);
  const go = io(t, tl - .3, 3), ex = lerp(420, 700, go), ac = 1 - ap(t, tp - 1, 1);
  glyph(c, 'book', 380, 540, .9, ap(t, 0, .8), ICE, 1.3, .55 * ac); for (let k = 0; k < 4; k++) gl(c, [[300 + k * 54, 650], [300 + k * 54, 460]], ap(t, .2, .8), DIM, 1, .3 * ac * (1 - go * .5)); gl(c, [[280, 440], [470, 440]], ap(t, .2, .8), DIM, 1, .3 * ac);
  if (go > 0) gl(c, [[440, 600], [ex, 600]], go, GOLD, 1, .35 * ac);
  glyph(c, 'person', ex, 560, .8, ap(t, 0, .7), WARM, 1.4, 1 - ap(t, t59 - .5, .8) * .6);
  const pp = io(t, tp - .5, 1.6); for (let k = 0; k < 3; k++) glyph(c, 'pentagon', 760, 520, 1.4 + k * .9, clamp(pp * 1.4 - k * .2), ICE, 1.2, .55 - k * .12, t * .02 * (k % 2 ? -1 : 1));
  tag(c, '1959', 1340, 300, ap(t, t59 - .2, .6) * .8);
  const mg = io(t, tm - .3, 1.8), sep = io(t, th + .2, 2.2), a1 = ap(t, t59 - .3, .8);
  const L = [lerp(1160, 1290, mg) - 90 * sep, 560], R = [lerp(1560, 1430, mg) + 90 * sep, 560];
  node(c, L[0], L[1], a1 * .8, .55); node(c, R[0], R[1], a1 * .8, .6, '200,215,255'); tag(c, 'BOHR', R[0], R[1] + 80, a1 * .5);
  if (t > th - .2) { const u = clamp((t - th + .2) / 1.3); ring(c, 1360, 560, 30 + 120 * u, 1, RED, .5 * (1 - u), 1.3); }
};
SC.e4_5 = (c, t, D) => {
  const tn = w('never', 0, .4), td = w('defence', 0, 3.4), tco = w('companies', 0, 6.4), tcm = w('computers', 0, 7.6), to = w('optimisation', 0, 8.8), tcw = w('cold', 0, 11);
  const pg = ap(t, td - .5, 1), cool = ap(t, tcw - .3, 1);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = 520 + i * 110, y = 420 + j * 120, p = clamp(pg * 1.6 - (i + j) * .1); frameRect(c, x, y, 86, 90, p, cool > .5 ? ICE : DIM, .6, 1);
    for (let k = 0; k < 3; k++) { const on = (Math.floor(t * 2 + i * 3 + j * 5 + k) % 4) === 0 && t > tcm - .3; star(c, x - 24 + k * 24, y + 20, p * (on ? .9 : .25), 1.6, WARM); } }
  const pc = ap(t, to - .4, .9); const f = x => 120 * Math.cos((x - 1200) / 90) * pk(x, 1300, 260) + 60 * pk(x, 1460, 40);
  const curve = []; for (let x = 1040; x <= 1560; x += 6) curve.push([x, 620 + f(x)]); gl(c, curve, pc, GOLD, 1.4, .7);
  if (pc > 0) { const u = E.inOut(clamp((t - to) / 3)), bx = lerp(1060, 1295, u), by = 620 + f(bx) - 14; star(c, bx, by, pc, 4, WARM); G(c, bx, by, 40, WARM, .5 * pc); }
  const th0 = ap(t, 0, .8) * (1 - ap(t, td + .3, .8)); glyph(c, 'atom', 960, 420, .9, th0, ICE, 1.4, .8); glyph(c, 'person', 760, 470, .8, th0, WARM, 1.4); gl(c, [[810, 470], [880, 440]], th0, DIM, 1, .4); glyph(c, 'cross', 960, 420, .6, ap(t, tn - .2, .5) * th0, RED, 1.3, .55);
};
SC.e4_6 = (c, t, D) => {
  const t70 = w('1970', 0, .6), tdw = w('dewitt', 0, 3.4), tcr = w('critique', 0, 6.6), tmi = w('mind', 0, 9.8), tar = w('article', 0, 11.4), tna = w('name', 0, 14.4), tag2 = w('arguing', 0, 18.6);
  tag(c, '1970', 960, 220, ap(t, t70 - .2, .6) * .8);
  const L = 1 - ap(t, tar - .6, 1) * .5;
  glyph(c, 'person', 560, 560, .9, ap(t, tdw - .4, .8), ICE, 1.4, L); tag(c, 'DEWITT', 560, 680, ap(t, tdw, .6) * .6 * L);
  const cp = ap(t, tcr - .3, .7); glyph(c, 'page', 720, 470, .5, cp, DIM, 1.2, .7 * L); glyph(c, 'cross', 720, 470, .45, cp * (1 - ap(t, tmi - .2, .6)), RED, 1.3, .6); glyph(c, 'check', 720, 470, .5, ap(t, tmi - .1, .6), GOLD, 1.5, L);
  const ap2 = ap(t, tar - .4, .8); glyph(c, 'page', 960, 540, 1.6, ap2, GOLD, 1.5, 1 - ap(t, tag2 - .4, 1) * .4);
  mandala(c, 960, 540, 26, t, ap(t, tna - .4, 1.2) * (1 - ap(t, tag2 - .4, 1) * .4), .8, GOLD, 1);
  const net = netGen(9, 26, 960, 540, 620, 320); const pn = ap(t, tag2 - .5, 2); if (pn > 0) drawNet(c, net, t, pn, .9, DIM, pn);
};
SC.e4_7 = (c, t, D) => {
  const ta = w('argument', 0, 2.4), t82 = w('1982', 0, 4.8), tas = w('ashes', 0, 7.6), ts = w('story', 0, 11.6);
  const dim = 1 - .75 * ap(t, t82 - .3, 2.2); node(c, 960, 560, ap(t, 0, .6) * dim, .9);
  ring(c, 960, 560, 120, ap(t, 0, 1) * dim, DIM, .3, 1, t * .2);
  tag(c, '1982', 960, 300, ap(t, t82 - .2, .6) * .7 * (1 - ap(t, tas + 1.5, 1)));
  const tp = ap(t, ta - .4, .8) * (1 - ap(t, t82, 1)); for (let k = 0; k < 5; k++) { const an = k * TAU / 5 + t * .2; gl(c, [[960 + Math.cos(an) * 150, 560 + Math.sin(an) * 150], [960 + Math.cos(an) * 230, 560 + Math.sin(an) * 230]], tp, DIM, 1, .35); }
  if (t > tas - .4) for (let k = 0; k < 40; k++) { const st = tas - .4 + k * .12, u = (t - st) / 7; if (u < 0 || u > 1) continue; const R = rng(k + 3), x = 960 + (R() - .5) * 60 + 380 * u * (R() - .2), y = 560 - 380 * u * (.5 + R() * .6) + 20 * Math.sin(u * 8 + k); star(c, x, y, .7 * Math.sin(Math.PI * u), 1.6, WARM); }
};
SC.e4_8 = (c, t, D) => {
  const tm = w('mark', 0, .6), tmu = w('musician', 0, 1.8), te = w('eels', 0, 4.2), ti = w('idea', 0, 5.6), tt = w('taught', 0, 9.6), tdb = w('debated', 0, 10.4), tdf = w('defended', 0, 11.2), tw = w('world', 0, 13.6);
  const fm = 1 - ap(t, ti + .4, 1) * .65, pm = ap(t, tmu - .4, .8);
  node(c, 560, 560, ap(t, tm - .4, .7) * .7 * fm, .5);
  for (let k = 0; k < 22; k++) { const x = 420 + k * 14, h = 20 + 70 * Math.abs(Math.sin(t * 3.1 + k * .7) * Math.sin(k * .35 + t * .9)); gl(c, [[x, 680 - h], [x, 680 + h]], pm, k % 4 ? ICE : GOLD, 1, .55 * fm); }
  const pg = ap(t, ti - .3, 1.2); sphereWire(c, 1260, 520, 230, t * .25, pg, DIM, .9);
  const R = rng(4); for (let k = 0; k < 26; k++) { const la = (R() - .5) * 2.4, lo = R() * TAU, t0 = [tt, tdb, tdf][k % 3] + (k / 26) * 2.2; const x = Math.cos(lo + t * .25) * Math.cos(la), z = Math.sin(lo + t * .25) * Math.cos(la); if (z < -.1) continue; const p = ap(t, t0 - .3, .6); star(c, 1260 + x * 230, 520 + Math.sin(la) * 230, p * (.4 + .6 * z) * (1 + .3 * ap(t, tw - .3, 1)), 2.2, WARM); }
};

// ---------- V. THE BRANCHES
SC.e5_1 = (c, t, D) => {
  const to = w('objection', 0, .9), ts0 = w('splitting', 0, 4.2), ts1 = w('splitting', 1, 6.6), tf = w('feel', 0, 8.6);
  const O = [520, 540], L1 = io(t, ts0 - .3, 1.4), L2 = io(t, ts1 - .3, 1.4), L3 = io(t, ts1 + 1, 1.4), dimA = 1 - ap(t, tf - .2, 1) * .55;
  node(c, O[0], O[1], ap(t, 0, .6) * dimA, .8);
  const lev = [[L1, 280, 200], [L2, 280, 100], [L3, 280, 50]];
  let pts = [O];
  lev.forEach(([g, dx, dy], d) => { if (g <= 0) return; const nxt = []; pts.forEach(q => [-1, 1].forEach(s => { const e = [q[0] + dx, q[1] + s * dy]; const m = lerp2(q, e, g); gl(c, bez(q, [q[0] + dx * .5, q[1]], [q[0] + dx * .5, e[1]], e, 18), g, DIM, 1, .4 * dimA); node(c, m[0], m[1], .5 * g * dimA, .35, '200,215,255'); nxt.push(e); })); pts = nxt; });
  glyph(c, 'q', 960, 260, .7, ap(t, tf - .3, .7), GOLD, 1.5);
};
SC.e5_2 = (c, t, D) => {
  const tdc = w('decades', 0, 1.6), tdh = w('decoherence', 0, 4.2), tac = w('accepted', 0, 5.8), ti = w('interpretation', 0, 8);
  const dec = io(t, tdh - .3, 2.4), pa = ap(t, 0, 1);
  for (let k = 0; k < 6; k++) { const R = rng(k + 21), ph = dec * (R() - .5) * 9, fr = 1 + dec * (R() - .5) * .25, y0 = 300 + k * 56; const pts = []; for (let x = 460; x <= 1460; x += 8) pts.push([x, y0 - 22 * Math.sin((x - 460) / 50 * fr - t * 2 + ph)]); gl(c, pts, pa, dec > .5 ? ICE : GOLD, 1.2, .55); }
  for (let k = 0; k < 5; k++) { const x = 680 + k * 140, p = ap(t, tac - .3 + k * .12, .6); glyph(c, 'person', x, 760, .5, p, ICE, 1.2, .7); glyph(c, 'check', x + 34, 720, .3, ap(t, ti - .3 + k * .1, .5), GOLD, 1.4); }
};
SC.e5_3 = (c, t, D) => {
  const tel = w('electron', 0, 2.4), ti = w('isolated', 0, 3.2), tit = w('interfere', 0, 8.6), tst = w('stripes', 0, 10.8), tto = w('touches', 0, 13.6), tph = w('photon', 0, 16), tmo = w('molecule', 0, 17.2), tde = w('detector', 0, 18.2), tey = w('eye', 0, 19), tbr = w('brain', 0, 19.8), tlk = w('leaks', 0, 23);
  const C0 = [960, 540], br = ap(t, tto - .2, 1), pe = ap(t, tel - .4, .8);
  ring(c, C0[0], C0[1], 130, ap(t, 0, 1.2), ICE, .7 * (1 - br * .75), 1.6, t * .1);
  for (const k of [0, 1]) star(c, C0[0] + (k ? 40 : -40) * Math.cos(t * 2), C0[1] + (k ? -1 : 1) * 24 * Math.sin(t * 2), Math.max(pe, ap(t, .2, .8) * .6) * ghostA(t, k), 3.4, k ? '200,220,255' : WARM);
  const ps = ap(t, tst - .4, .8) * (1 - br); for (let k = -3; k <= 3; k++) gl(c, [[C0[0] + k * 14, 600], [C0[0] + k * 14, 640]], ps, GOLD, 1.2, .6 * Math.cos(k * .4));
  const T = [[tph, 'photon', 0], [tmo, 'molecule', 1], [tde, 'gauge', 2], [tey, 'eye', 3], [tbr, 'net', 4]];
  T.forEach(([t0, g, i]) => { const an = -Math.PI / 2 + (i - 2) * .62 + (i > 2 ? .0 : 0), r = 360, x = C0[0] + Math.cos(an * 1) * r * 1.35, y = C0[1] + Math.sin(an) * r * .9 + 160, p = ap(t, t0 - .3, .6);
    if (g === 'photon') { const pts = []; for (let k = 0; k <= 30; k++) pts.push([x - 70 + k * 4.6, y + 10 * Math.sin(k * .9 - t * 6)]); gl(c, pts, p, GOLD, 1.2, .8); }
    else if (g === 'net') { const n = netGen(31, 9, x, y, 70, 50); drawNet(c, n, t, p, .8, ICE, p); }
    else glyph(c, g, x, y, .45, p, ICE, 1.3);
    const lk = io(t, tlk - .4 + i * .08, 1); if (lk > 0) { gl(c, [C0, [x, y]], lk, GOLD, 1, .4); const u = (t * .7 + i * .2) % 1; const q = lerp2(C0, [x, y], u * lk); G(c, q[0], q[1], 10, WARM, .6 * lk); } });
  const ld = ap(t, tlk, 2); if (ld > 0) for (let k = 0; k < 30; k++) { const an = k * TAU / 30 + .1, r = 420 + 60 * Math.sin(k * 2.7); star(c, C0[0] + Math.cos(an) * r * 1.3, C0[1] + Math.sin(an) * r * .85, ld * .5 * clamp(ld * 2 - k / 30), 1.6, WARM); }
};
SC.e5_4 = (c, t, D) => {
  const ti = w('interfere', 0, 2.6), tp = w('practice', 0, 4), te = w('ever', 0, 5), ts = w('separate', 0, 6.6);
  const sep = io(t, ti - .6, 4), off = 150 * sep;
  for (const k of [0, 1]) { const y0 = 540 + (k ? off : -off), cx = 960 + (k ? 1 : -1) * 260 * sep; const f = x => 110 * pk(x, cx, 120) * Math.cos((x - cx) / 20 - t * 2 + k); gl(c, psiPts(460, 1460, y0, f, 220), ap(t, 0, 1), k ? ICE : GOLD, 1.5, .85);
    gl(c, [[460, y0 + 130], [1460, y0 + 130]], ap(t, ts - .6, 1), DIM, 1, .25); }
  if (sep < .35) { const u = 1 - sep / .35; for (let x = 860; x <= 1060; x += 22) star(c, x, 540, u * .5 * Math.abs(Math.cos((x - 960) / 22)), 1.6, WARM); }
  gl(c, [[440, 540], [1480, 540]], ap(t, te - .3, 1), RED, 1, .25);
  glyph(c, 'cross', 960, 540, .4, ap(t, tp - .2, .5) * (1 - ap(t, ts, .6)), RED, 1.3, .5);
};
SC.e5_5 = (c, t, D) => {
  const tr = w('river', 0, .9), tse = w('sea', 0, 2.4), tsp = w('splits', 0, 3.2), tw = w('water', 0, 5.6), tn = w('never', 0, 12.4);
  const dl = deltaGen(13, [320, 540], 0, 190, 5, .62);
  gl(c, [[200, 540], [320, 540]], ap(t, tr - .5, .8), ICE, 2.8, .9);
  drawDelta(c, dl, Math.max(0, t - tsp + .5), 1.1, .9, ICE, ap(t, tw - .5, 1));
  const sp = ap(t, tse - .3, 1.4); for (let k = 0; k < 6; k++) { const x = 1440 + k * 40, pts = []; for (let y = 200; y <= 880; y += 10) pts.push([x + 8 * Math.sin(y / 40 + t * 1.2 + k), y]); gl(c, pts, sp, DIM, 1, .14); }
  const hl = ap(t, tn - .4, 1); if (hl > 0) [[3, GOLD], [Math.floor(dl.paths.length * .7), VIO]].forEach(([i, col]) => gl(c, dl.paths[i].pth, hl, col, 1.6, .8, dl.paths[i].cum));
};
SC.e5_6 = (c, t, D) => {
  const tb = w('branch', 0, .8), ti = w('inside', 0, 5.4), tv = w('version', 0, 8.6), tsp = w('splitting', 0, 15.4), to = w('outside', 0, 19.6), tnb = w('nobody', 0, 21.4);
  const zo = io(t, to - 1.2, 2), dl = deltaGen(13, [320, 540], 0, 190, 5, .62), P = dl.paths[3];
  channelClose(c, t, (1 - zo) * ap(t, 0, .8), ap(t, ti - .5, .8));
  if (t > tsp - .3) for (let k = 0; k < 2; k++) { const u = ((t - tsp + .3) * .45 + k * .5) % 1; ring(c, 960, 540, 40 + 160 * u, 1, GOLD, .35 * (1 - u) * (1 - zo), 1); }
  if (zo > 0) { const sc = lerp(1.35, 1, zo); c.save(); c.translate(960, 540); c.scale(sc, sc); c.translate(-960, -540);
    drawDelta(c, dl, 8, 1, .8 * zo * (1 - .7 * ap(t, tnb - .2, 1.2)), ICE, zo, 1 / sc); gl(c, P.pth, 1, GOLD, 1.4 / sc, .7 * zo, P.cum);
    const Y = pointAt(P.pth, .55 + (t * .012) % .3, P.cum); node(c, Y[0], Y[1], zo * .9, .45); c.restore();
    ring(c, 960, 540, 470, ap(t, to - .3, 1.2), GOLD, .12 * (1 - ap(t, tnb, 1)), 1, t * .05); }
};
SC.e5_7 = (c, t, D) => {
  const ts = w('somewhere', 0, 2), tu = w('up', 0, 3.4), tsd = w('sideways', 0, 4.2), tdi = w('dimension', 0, 5.6), th = w('here', 0, 7.4), tf = w('function', 0, 10.6), tt = w('touch', 0, 13);
  const gone = ap(t, th - .5, .8);
  node(c, 960, 540, ap(t, 0, .6), .9);
  [[tu, [960, 260]], [tsd, [1380, 540]], [tdi, [640, 330]]].forEach(([t0, q], i) => { const p = io(t, t0 - .3, .8); if (p <= 0) return; gl(c, [[960, 540], lerp2([960, 540], q, p)], 1, DIM, 1.2, .5 * (1 - gone)); if (i === 2) glyph(c, 'square', q[0], q[1], .5, p, VIO, 1.2, .6 * (1 - gone), .5); else orb(c, q[0], q[1], 22, p * (1 - gone)); glyph(c, 'cross', q[0], q[1], .5, ap(t, t0 + .6, .4), RED, 1.2, .4 * (1 - gone)); });
  const pl = io(t, th - .4, 1.8);
  if (pl > 0) for (let k = 0; k < 5; k++) { const an = t * (.08 + k * .025) * (k % 2 ? -1 : 1) + k; c.save(); c.translate(960, 540); c.rotate(an); const r = 200 + k * 9, col = [GOLD, ICE, VIO, '200,215,255', WARM][k];
    gl(c, circlePts(0, 0, r, 90, 0, TAU, r * (.55 + .08 * k)), pl, col, 1, .35); for (let j = 0; j < 5; j++) { const a = j * TAU / 5 + k * .4; star(c, Math.cos(a) * r * .6, Math.sin(a) * r * .35, pl * .5, 1.6, '220,230,255'); } c.restore(); }
  if (t > tf - .3) G(c, 960, 540, 260, '170,190,255', .12 * ap(t, tf - .3, 1));
  const gp = ap(t, tt - .3, 1); if (gp > 0) for (let k = 0; k < 5; k++) ring(c, 960, 540, 230 + k * 22, gp, DIM, .15, 1);
};
