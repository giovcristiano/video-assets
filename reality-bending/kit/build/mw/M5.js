// XI THE IMMORTAL (e13) — the quantum-immortality thought experiment, and why it fails
function lemPts(cx, cy, a, n = 120) { const o = []; for (let i = 0; i <= n; i++) { const u = i / n * TAU, d = 1 + Math.sin(u) * Math.sin(u); o.push([cx + a * Math.cos(u) / d, cy + a * Math.sin(u) * Math.cos(u) / d]); } return o; }
const COMB = { x0: 380, y: 470, dx: 150, n: 7 };
function comb(c, t, grow, a = 1, o = {}) {
  const { stub = 1, gold = 1 } = o, { x0, y, dx, n } = COMB;
  for (let k = 0; k < n; k++) { const g = clamp(grow - k); if (g <= 0) break; const A0 = [x0 + k * dx, y], B = [x0 + (k + 1) * dx, y];
    gl(c, [A0, lerp2(A0, B, g)], 1, GOLD, 1.5, .8 * a * gold);
    const S0 = lerp2(A0, B, .5); if (g > .5) { const gs = clamp((g - .5) * 2), e = [S0[0] + 55, S0[1] + 150]; gl(c, bez(S0, [S0[0] + 30, S0[1] + 20], [e[0], e[1] - 70], e, 14), gs, RED, 1, .45 * a * stub); if (gs > .95) ring(c, e[0], e[1] + 12, 9, 1, DIM, .5 * a * stub, 1); } }
}
SC.e13_1 = (c, t, D) => {
  const te = w('experiment', 0, 1.6), tp = w('person', 0, 6.4), tw = w('worst', 0, 8.4), tt = w('thought', 0, 14.4), ts = w('should', 0, 19);
  const C0 = [960, 540], th = ap(t, tt - .4, 1);
  glyph(c, 'flask', C0[0], C0[1], 1.1, ap(t, Math.min(te, 1) - .4, .9), GOLD, 1.5);
  for (let k = 0; k < 12; k++) { const an = -Math.PI / 2 + k * TAU / 12, x = C0[0] + Math.cos(an) * 430, y = C0[1] + Math.sin(an) * 290, one = k === 3 && t > tp - .3;
    glyph(c, 'person', x, y, .42, ap(t, .2 + k * .06, .6), one ? WARM : ICE, 1.2, one ? 1 : .45 * (1 - .4 * ap(t, tp - .3, .8)));
    if (one) { G(c, x, y, 60, WARM, .5 * ap(t, tp - .3, .6)); gl(c, [[x, y], lerp2([x, y], C0, .72)], ap(t, tp - .3, .8), GOLD, 1, .4); } }
  if (t > tw - .3) for (let k = 0; k < 2; k++) { const u = clamp((t - tw + .3 - k * .5) / 1.4); ring(c, C0[0], C0[1], 90 + 120 * u, 1, RED, .4 * (1 - u), 1.2); }
  if (th > 0) { for (let k = 0; k < 28; k += 2) { const a0 = k * TAU / 28 + t * .05; gl(c, circlePts(C0[0], C0[1], 150, 6, a0, a0 + TAU / 28), th, ICE, 1.2, .6); } [[150, 26], [185, 14], [210, 8]].forEach(([d, r], i) => ring(c, C0[0] - d * .8 - 40, C0[1] + d * .7 + 20, r, clamp(th * 3 - i), ICE, .5, 1.1)); }
  glyph(c, 'cross', C0[0], C0[1], 1.5, ap(t, ts - .3, .6), RED, 1.5, .5);
};
SC.e13_2 = (c, t, D) => {
  const t80 = w('1980s', 0, 3), t98 = w('1998', 0, 5), tte = w('tegmark', 0, 6.4), tfo = w('four', 0, 9), tm = w('machine', 0, 12.6), tq = w('quantum', 0, 14.4), tff = w('fiftyfifty', 0, 16), tcl = w('clicks', 0, 18.6), tk = w('kills', 0, 20.4);
  const hist = 1 - ap(t, tm - .6, .9);
  [520, 600, 680].forEach((x, i) => star(c, x, 330, ap(t, .3 + i * .3, .6) * hist, 3, '200,215,255'));
  tag(c, '1980s', 600, 400, ap(t, t80 - .2, .6) * .8 * hist);
  gl(c, [[730, 330], [1090, 330]], ap(t, t98 - .5, .8), DIM, 1, .35 * hist);
  glyph(c, 'person', 1180, 330, .6, ap(t, tte - .4, .7), WARM, 1.3, hist); tag(c, 'TEGMARK', 1180, 420, ap(t, tte, .6) * .6 * hist); tag(c, '1998', 1180, 250, ap(t, t98 - .2, .6) * .8 * hist);
  if (hist > 0 && t > tfo - .4) LV.forEach((r, i) => ring(c, 1400, 330, r * .22, ap(t, tfo - .4 + i * .12, .6), [ICE, ICE, GOLD, VIO][i], .6 * hist, 1.1));
  const pm = ap(t, tm - .5, 1), MX = 700, PX = 1240, Y = 560, dead = io(t, tk - .1, .9);
  if (pm > 0) { frameRect(c, MX, Y, 190, 150, pm, ICE, .9, 1.6); gl(c, circlePts(MX, Y, Math.max(1.5, 36 * Math.abs(Math.cos(t * 2.4))), 40, 0, TAU, 36), ap(t, tq - .4, .7), GOLD, 1.5, .85);
    gl(c, [[MX + 95, Y], [PX - 70, Y]], ap(t, tm, 1), dead > .05 ? RED : DIM, 1.2, .45 + .3 * dead * (1 - ap(t, tk + 1.2, 1)));
    glyph(c, 'person', PX, Y, 1, ap(t, tm + .5, .8), WARM, 1.5, 1 - .8 * dead); }
  if (t > tff - .3) for (const s of [-1, 1]) gl(c, [[MX, Y - 75 * s], [MX, Y - 120 * s]], ap(t, tff - .3, .5), s > 0 ? GOLD : RED, 1.2, .5);
  if (t > tcl - .2) { const u = clamp((t - tcl + .2) / 1.1); ring(c, MX, Y, 40 + 90 * u, 1, GOLD, .6 * (1 - u), 1.3); }
  if (dead > 0) ring(c, PX, Y, 80, dead, RED, .35 * dead, 1.2);
};
SC.e13_3 = (c, t, D) => {
  const to = w('once', 0, .8), tten = w('ten', 0, 3.6), tth = w('thousand', 0, 9.6), ttw = w('twenty', 0, 10.6), tmi = w('million', 0, 12.2), tl = w('luck', 0, 13.4);
  const X0 = 420, X1 = 1500, YB = 760, H = 420, n = 20, dx = (X1 - X0) / n;
  const prog = t < tten - .3 ? io(t, to - .3, .8) : t < ttw - .3 ? lerp(1, 10, io(t, tten - .3, Math.max(1, tth - tten))) : lerp(10, 20, io(t, ttw - .3, Math.max(1, tmi - ttw + .3)));
  gl(c, [[X0, YB - H - 30], [X0, YB], [X1 + 20, YB]], ap(t, 0, 1), DIM, 1.2, .6);
  const K = Math.floor(prog), pts = [[X0, YB - H]]; for (let k = 1; k <= K; k++) pts.push([X0 + k * dx, YB - H * Math.pow(.5, k - 1)], [X0 + k * dx, YB - H * Math.pow(.5, k)]);
  if (prog > K && K < n) pts.push([X0 + prog * dx, YB - H * Math.pow(.5, K)]);
  if (pts.length > 1) gl(c, pts, 1, GOLD, 1.6, .9);
  for (let k = 1; k <= n; k++) { gl(c, [[X0 + k * dx, YB], [X0 + k * dx, YB + 10]], ap(t, .2 + k * .03, .4), DIM, 1, .5); if (k <= K) star(c, X0 + k * dx, YB - H * Math.pow(.5, k), .8, 2.2, WARM); }
  node(c, X0 + prog * dx, YB - H * Math.pow(.5, K) - 2, ap(t, 0, .6) * Math.max(.25, Math.pow(.5, prog * .3)), .5);
  label(c, '1 IN 1,000', X0 + 10 * dx, YB - 90, ap(t, tth - .5, .6) * .8, 20, '255,226,170', 4);
  label(c, '1 IN 1,000,000', X0 + 20 * dx - 80, YB - 150, ap(t, tmi - .5, .6) * .8, 20, '255,226,170', 4);
  if (t > tl - .3) { const u = clamp((t - tl + .3) / 1.5); ring(c, X0 + 20 * dx, YB, 20 + 80 * u, 1, RED, .4 * (1 - u), 1.1); }
};
SC.e13_4 = (c, t, D) => {
  const tsp = w('splits', 0, 3), tcs = w('clicks', 0, 9), tno = w('notice', 0, 16.4), tk0 = w('click', 0, 20.6), tk1 = w('click', 1, 21.4), tk2 = w('click', 2, 22.2), tfo = w('forever', 0, 23.2), tim = w('immortality', 0, 27);
  const { x0, y, dx, n } = COMB;
  const grow = io(t, tsp - .4, Math.max(1, tcs - tsp + .8)) + io(t, tk0 - .2, .6) + io(t, tk1 - .2, .6) + io(t, tk2 - .2, .6) + 3 * io(t, tfo - .2, 2.4);
  comb(c, t, grow, 1);
  const hx = x0 + Math.min(grow, n) * dx; node(c, hx, y, ap(t, 0, .6), .6);
  [tk0, tk1, tk2].forEach((tc, i) => { if (t > tc - .1) { const u = clamp((t - tc + .1) / 1); ring(c, x0 + (i + 1.5) * dx, y, 16 + 50 * u, 1, GOLD, .7 * (1 - u), 1.3); } });
  if (t > tfo + 2) gl(c, [[x0 + n * dx, y], [x0 + n * dx + 110 * ap(t, tfo + 2, 1.5), y]], 1, GOLD, 1.2, .5);
  if (t > tno - .4) G(c, hx, y, 110, WARM, .25 * ap(t, tno - .4, .8));
  gl(c, lemPts(960, 250, 110), io(t, tim - 1.6, 1.5), GOLD, 1.5, .85);
};
SC.e13_5 = (c, t, D) => {
  const tch = w('chair', 0, 3.4), tev = w('everyone', 0, 4.4), tod = w('odds', 0, 10.4), tal = w('almost', 0, 12.4), tgr = w('grieving', 0, 16.6), tnt = w('nothing', 0, 19.4);
  const { x0, y, dx, n } = COMB, out = io(t, tev - .4, 1.6), hx = x0 + n * dx;
  comb(c, t, n, 1, { stub: 1, gold: 1 - .6 * out });
  node(c, hx, y, 1 - .55 * out, .6 - .2 * out);
  if (t > tch - .3) ring(c, hx, y, 40, ap(t, tch - .3, .6), GOLD, .5 * (1 - out), 1.2);
  for (let k = 0; k < n; k++) { const ex = x0 + (k + .5) * dx + 55, ey = y + 150, p = io(t, tev - .3 + k * .18, .9), lit = ap(t, tal - .3 + k * .12, .7); if (p <= 0) continue;
    frameRect(c, ex, ey + 95, 120, 110, p, ICE, .35 + .35 * lit, 1.1);
    for (let j = 0; j < 3; j++) glyph(c, 'person', ex - 34 + j * 34, ey + 105, .26, p, ICE, 1, .5 + .3 * lit); }
  if (t > tgr - .4) for (let k = 0; k < n; k++) G(c, x0 + (k + .5) * dx + 55, y + 245, 80, '140,170,255', .16 * ap(t, tgr - .4 + k * .06, 1));
  label(c, '1 IN 128', hx - 40, y - 70, ap(t, tod - .4, .8) * (1 - ap(t, tal + .5, .8)) * .7, 18, '230,220,200', 4);
  const pn = ap(t, tnt - .4, .7); glyph(c, 'flask', 560, 250, .5, pn, DIM, 1.2, .7); glyph(c, 'cross', 560, 250, .5, ap(t, tnt, .5), RED, 1.3, .5);
};
SC.e13_6 = (c, t, D) => {
  const tho = w('holes', 0, 1.6), tte = w('tegmark', 0, 2.4), tin = w('instant', 0, 8), tcl = w('clean', 0, 11), tre = w('real', 0, 13), tsw = w('switch', 0, 16.4), tfa = w('fade', 0, 18), twe = w('well', 0, 24.6);
  const lem = lemPts(960, 250, 110), lp = 1 - ap(t, tin - .8, .8);
  for (let k = 0; k < 12; k++) { const hole = (k === 2 || k === 7 || k === 10) ? ap(t, tho - .2 + k * .03, .5) : 0; gl(c, lem.slice(k * 10, k * 10 + 11), ap(t, 0, .8), GOLD, 1.5, .8 * lp * (1 - hole)); }
  tag(c, 'TEGMARK', 960, 380, ap(t, tte - .2, .6) * .6 * lp);
  const X0 = 460, X1 = 1460, YT = 470, YB = 780, sm = io(t, tre - .3, Math.max(1.5, tfa - tre + 1.2)), s = lerp(3, 150, sm), xm = lerp(900, 960, sm);
  const F = x => 1 / (1 + Math.exp((x - xm) / s)), pg = ap(t, tin - .6, 1);
  gl(c, [[X0, YT - 30], [X0, YB], [X1, YB]], pg, DIM, 1.2, .5);
  const P = []; for (let x = X0; x <= X1; x += 5) P.push([x, YB - (YB - YT) * F(x)]); gl(c, P, pg, sm > .5 ? GOLD : ICE, 1.6, .9);
  if (t > tcl - .3 && sm < .5) { const u = clamp((t - tcl + .3) / 1.2); ring(c, 900, (YT + YB) / 2, 20 + 70 * u, 1, GOLD, .5 * (1 - u), 1.2); }
  if (pg > 0) { const u = clamp((t - tin) / Math.max(4, D - tin - .6)), x = lerp(X0 + 20, X1 - 20, E.inOut(u)), v = F(x); node(c, x, YB - (YB - YT) * v - 14, pg * (.15 + .85 * v), .35 + .3 * v, v > .4 ? WARM : '255,170,150'); }
  if (t > tsw - .3 && sm < .9) glyph(c, 'cross', 900, YT - 40, .35, ap(t, tsw - .3, .5), RED, 1.2, .5 * (1 - sm));
  if (t > twe - .4) G(c, X1 - 60, YB - 20, 90, RED, .18 * ap(t, twe - .4, 1));
};
SC.e13_7 = (c, t, D) => {
  const tle = w('lewis', 0, 2), t01 = w('2001', 0, 7), tgi = w('gift', 0, 12.6), tgo = w('going', 0, 14.4), two = w('worse', 0, 15.6), tou = w('out', 0, 18.4), tte = w('terrifying', 0, 21);
  const up = 1 - ap(t, tgo - .6, 1) * .6;
  glyph(c, 'person', 520, 330, .7, ap(t, Math.min(tle, 1.2) - .4, .7), ICE, 1.3, up); tag(c, 'LEWIS', 520, 430, ap(t, tle, .6) * .6 * up); tag(c, '2001', 700, 330, ap(t, t01 - .2, .6) * .8 * up);
  const pg = ap(t, tgi - .4, .7) * (1 - ap(t, tgo, .8)); glyph(c, 'diamond', 960, 330, .7, pg, GOLD, 1.4); glyph(c, 'cross', 960, 330, .6, ap(t, tgi + .3, .5), RED, 1.3, .5 * pg);
  const X0 = 420, X1 = 1500, YT = 500, YF = 820, Y = x => YF - 26 - (YF - 26 - YT) * Math.exp(-(x - X0) / 300);
  const g = io(t, tgo - .5, Math.max(4, D - tgo)), P = []; for (let x = X0; x <= X1; x += 8) P.push([x, Y(x)]);
  for (let x = X0; x < X1; x += 36) gl(c, [[x, YF], [x + 18, YF]], ap(t, tgo - .6, .8), RED, 1, .4);
  gl(c, P, g, GOLD, 1.5, .8); if (g > 0) { const q = pointAt(P, g), v = 1 - g; node(c, q[0], q[1], .25 + .65 * v, .35 + .3 * v, v > .45 ? WARM : '255,160,140'); }
  if (t > two - .3) G(c, lerp(X0, X1, .6), YF - 40, 200, RED, .07 * ap(t, two - .3, 1));
  const po = ap(t, tou - .4, .7); glyph(c, 'door', 1560, 690, .5, po, DIM, 1.2, .6); glyph(c, 'cross', 1560, 690, .45, ap(t, tou, .5), RED, 1.3, .5);
  if (t > tte - .3) for (let k = 0; k < 2; k++) { const u = clamp((t - tte + .3 - k * .5) / 1.6); ring(c, 960, 660, 120 + 260 * u, 1, RED, .3 * (1 - u), 1.1); }
};
SC.e13_8 = (c, t, D) => {
  const tde = w('defenders', 0, 1.2), tca = w('carroll', 0, 7.4), tma = w('mattering', 0, 16.4), tre = w('real', 0, 23), tev = w('everything', 0, 25.6), tig = w('ignore', 0, 27.6);
  const dl = deltaGen(131, [420, 560], 0, 185, 5, .64), P0 = dl.paths[4];
  drawDelta(c, dl, t * 1.2 + .5, 1, .5, ICE, .4);
  gl(c, P0.pth, ap(t, tde - .3, 1.4), GOLD, 1.6, .85, P0.cum); node(c, 420, 560, ap(t, 0, .6), .7);
  glyph(c, 'person', 420, 250, .6, ap(t, tca - .4, .7), WARM, 1.3); tag(c, 'CARROLL', 420, 340, ap(t, tca, .6) * .6);
  dl.paths.forEach((P, i) => { const e = P.pth[P.pth.length - 1], m = io(t, tma - .4 + (i % 8) * .22, 1), r = ap(t, tre - .3, 1);
    if (i === 4) { star(c, e[0], e[1], ap(t, tde + .8, .6), 3, WARM); return; }
    if (m > 0) { gl(c, P.pth, m, WARM, 1, .35 + .25 * r, P.cum); star(c, e[0], e[1], m * (.6 + .4 * r), 2.4, WARM); } });
  if (t > tev - .3) G(c, 1100, 560, 460, WARM, .06 * ap(t, tev - .3, 1));
  const pi = ap(t, tig - .4, .6); glyph(c, 'eye', 960, 230, .5, pi, DIM, 1.2, .6); glyph(c, 'cross', 960, 230, .45, ap(t, tig, .5), RED, 1.3, .5);
};
SC.e13_9 = (c, t, D) => {
  const tim = w('immortal', 0, 3), tlo = w('loophole', 0, 5.4), top = w('opposite', 0, 8.4), tco = w('counts', 0, 11.6), twa = w('want', 0, 14), taf = w('after', 0, 17.4), tse = w('see', 0, 20);
  const lo = 1 - ap(t, top - .5, .9);
  gl(c, lemPts(960, 430, 150), ap(t, 0, 1.2), GOLD, 1.6, .85 * lo); glyph(c, 'cross', 960, 430, 1.3, ap(t, tim - .2, .5), RED, 1.5, .55 * lo);
  if (t > tlo - .3 && lo > 0) ring(c, 960, 430, 190, ap(t, tlo - .3, .8), DIM, .35 * lo, 1, t * .2);
  const g = io(t, top - .4, 1.6), dl = deltaGen(77, [420, 560], 0, 185, 5, .62), keep = io(t, taf - .5, 1.6), P0 = dl.paths[14];
  if (g > 0) { drawDelta(c, dl, (t - top + .4) * 1.4, 1, .75 * g * (1 - .6 * keep), ICE, g * (1 - keep));
    dl.paths.forEach((P, i) => { const e = P.pth[P.pth.length - 1], bad = i % 3 === 1 && t > twa - .2; star(c, e[0], e[1], ap(t, tco - .3 + i * .03, .5) * (1 - .6 * keep) * (bad ? .5 : 1), 2.2, bad ? '255,150,150' : WARM); });
    node(c, 420, 560, g, .7); }
  if (keep > 0) { gl(c, P0.pth, keep, GOLD, 1.8, .9, P0.cum); const q = pointAt(P0.pth, keep, P0.cum); node(c, q[0], q[1], keep, .6); const pr = ap(t, tse - .4, 1); ring(c, q[0], q[1], 46 + 5 * Math.sin(t * 2), pr, GOLD, .6, 1.3); ring(c, q[0], q[1], 64, pr, GOLD, .3, 1, t * .3); }
};
