// VIII THE BODY (e8), IX THE INSIDE (e9), X OFF THE LEASH (e10)
SC.e8_1 = (c, t, D) => {
  const ty = w('1998', 0, 3.5), tpi = w('pittsburgh', 0, 6.5), thi = w('hidden', 0, 12), tsc = w('screen', 0, 13.5), tru = w('rubber', 0, 19), tpa = w('paintbrushes', 0, 23), tti = w('time', 0, 25);
  const TB = 770, RH = [1150, TB - 20], FH = [770, TB - 20], DV = 960;
  gl(c, [[360, TB], [1560, TB]], ap(t, .3, 1.6), DIM, 1.4, .6);
  glyph(c, 'person', 960, 300, 1.0, ap(t, .5, 1), WARM, 1.5);
  hand(c, RH[0], RH[1], 1.25, ap(t, 1, 1.2), ICE, .95, {});
  gl(c, bez([1010, 380], [1120, 450], [1150, 600], [RH[0], RH[1] + 4], 20), ap(t, 1.2, 1.2), ICE, 1.4, .5);
  const sp = ap(t, thi - .8, 1); gl(c, [[DV + 10, 440], [DV + 10, TB + 30]], sp, GOLD, 2.2, .9); gl(c, [[DV + 22, 440], [DV + 22, TB + 30]], sp, GOLD, 1, .5); tag(c, 'SCREEN', DV + 16, 414, ap(t, tsc - .2, .6) * .6);
  hand(c, FH[0], FH[1], 1.25, ap(t, tru - 1.4, 1.2), VIO, .95, {}); tag(c, 'RUBBER', FH[0], TB + 60, ap(t, tru - .2, .6) * .7, VIO); tag(c, 'REAL', RH[0], TB + 60, ap(t, tru + .3, .6) * .6);
  const bq = ap(t, tpa - .8, .8), st = Math.sin(t * 3.2); for (const H of [FH, RH]) { const bx = H[0] + 2, by = H[1] - 147 + 36 * st; gl(c, [[bx + 60, by - 90], [bx + 8, by - 8]], bq, WARM, 2.2, .9); gl(c, [[bx + 8, by - 8], [bx, by + 6]], bq, WH, 3, .9); G(c, bx, by + 6, 16, WARM, .5 * bq); }
  tag(c, 'PITTSBURGH', 480, 205, ap(t, tpi - .2, .6) * .7); tag(c, '1998', 480, 243, ap(t, ty - .2, .6) * .7, GOLD);
  if (t > tti - .4) { const u = ((t - tti + .4) % 1.96) / 1.96; for (const H of [FH, RH]) ring(c, H[0], H[1] - 120, 40 + 60 * u, 1, WARM, .35 * (1 - u) * ap(t, tti - .4, .4), 1.1); }
};
SC.e8_2 = (c, t, D) => {
  const tth = w('theirs', 0, 7), tthr = w('threaten', 0, 8.5), tre = w('reacts', 0, 10.5), tsi = w('sight', 0, 14), ten = w('ends', 0, 23.5);
  const TB = 770, RH = [1150, TB - 20], FH = [770, TB - 20], own = io(t, tth - 1.6, 2.2), st = Math.sin(t * 3.2), bx = lerp(RH[0], FH[0], own);
  gl(c, [[360, TB], [1560, TB]], 1, DIM, 1.4, .6); glyph(c, 'person', 960, 300, 1.0, 1, WARM, 1.5);
  hand(c, RH[0], RH[1], 1.25, 1, ICE, .9 * (1 - .5 * own), {}); hand(c, FH[0], FH[1], 1.25, 1, VIO, .95 * (1 - own), {}); hand(c, FH[0], FH[1], 1.25, 1, WARM, .95 * own, {});
  gl(c, [[970, 440], [970, TB + 30]], 1, GOLD, 2.2, .7);
  G(c, bx, RH[1] - 150 + 36 * st, 60, WARM, .55 * ap(t, .4, .8));
  for (const H of [FH, RH]) { const by = H[1] - 147 + 36 * st; gl(c, [[H[0] + 62, by - 90], [H[0] + 10, by - 8]], 1, WARM, 2.2, .6 * (1 - ap(t, tthr - .8, .6))); }
  dashPts(c, circlePts(bx, RH[1] - 110, 150, 60, t * .1, t * .1 + TAU, 190), ap(t, .6, 1.6), WARM, 1.4, .7, 1);
  gl(c, bez([1010 - 100 * own, 380], [lerp(1120, 800, own), 450], [lerp(1150, 770, own), 600], [bx, RH[1] + 4], 20), 1, WARM, 1.3, .45);
  const th = ap(t, tthr - .5, .6) * (1 - ap(t, tsi - .5, .8)), dy = lerp(-200, -20, io(t, tthr - .5, 1.2)); glyph(c, 'bolt', FH[0] - 170, FH[1] - 140 + dy, .7, th, RED, 1.8, th);
  for (let k = 0; k < 3; k++) { const u = clamp((t - tre + .3 - k * .35) / 1.3); if (u > 0 && u < 1) ring(c, 960, 300, 60 + 110 * u, 1, RED, .55 * (1 - u), 1.4); }
  eye(c, 560, 330, .45, ap(t, tsi - .4, .7), ICE, .9, { look: [16, 10] }); tag(c, 'SIGHT', 560, 400, ap(t, tsi - .2, .6) * .6); tag(c, 'TOUCH', 1360, 400, ap(t, tsi + .8, .6) * .6); star(c, 1360, 336, ap(t, tsi + .6, .6), 5, WARM);
  if (t > ten - .4) { const u = ((t - ten + .4) % 2) / 2; ell(c, bx, RH[1] - 110, 150 + 40 * u, 190 + 50 * u, 1, WARM, .4 * (1 - u) * ap(t, ten - .4, .4), 1.1); }
};
SC.e8_3 = (c, t, D) => {
  const tlo = w('lose', 0, 4), tfe = w('feeling', 0, 7), tyr = w('years', 0, 9), tit = w('itch', 0, 13), tcl = w('clench', 0, 14.2), thu = w('hurt', 0, 15.2), tmo = w('model', 0, 17), tpr = w('predicting', 0, 20), tsg = w('signal', 0, 23);
  const lost = io(t, tlo - .6, 1.4), F = stick(c, 800, 600, 2.3, ap(t, .2, 1.4), ICE, .9, { noFore: true }), HR = F.handR, ph = ap(t, tfe - .6, 1), fl = .6 + .25 * Math.sin(t * 2.3);
  gl(c, [F.elbow, HR], 1, ICE, 1.7, .9 * (1 - lost) * ap(t, .6, 1));
  dashed(c, F.elbow, HR, ph, VIO, 1.6, .85 * fl, 10); hand(c, HR[0], HR[1], .62, ph, VIO, .85 * fl, { rot: Math.PI, curl: .75 * ap(t, tcl - .3, .6) * (1 - ap(t, tmo, 1)) });
  G(c, HR[0], HR[1] + 60, 100, VIO, .25 * ph); glyph(c, 'cross', F.elbow[0] + 34, F.elbow[1] - 16, .2, lost, RED, 1.4, .8 * (1 - ap(t, tfe + 1, 1)));
  tag(c, 'YEARS', 1240, 300, ap(t, tyr - .2, .6) * .6);
  [[tit, GOLD], [tcl, WARM], [thu, RED]].forEach(([tt, col]) => { const u = clamp((t - tt + .2) / 1.3); if (u > 0 && u < 1) ring(c, HR[0], HR[1] + 60, 30 + 80 * u, 1, col, .7 * (1 - u), 1.5); });
  G(c, F.head[0], F.head[1], 80, GOLD, .4 * ap(t, tmo - .6, 1));
  pulses(c, [F.head, F.neck, [F.neck[0], F.neck[1] + 50], F.elbow, HR], t, { n: 3, sp: .35, col: GOLD, a: .95 * ap(t, tpr - .6, .8), r: 8 });
  const sg = ap(t, tsg - .6, .8), RP = quadPts([HR[0] + 60, HR[1] + 40], [1240, 520], [F.head[0] + 70, F.head[1] + 10], 20); dashPts(c, RP, sg, DIM, 1.1, .5); glyph(c, 'cross', 1150, 500, .3, sg, RED, 1.5, .8); tag(c, 'NO SIGNAL', 1320, 506, ap(t, tsg - .1, .6) * .65);
};
SC.e8_4 = (c, t, D) => {
  const ty = w('1990s', 0, 1.2), tra = w('ramachandran', 0, 4.5), tmi = w('mirror', 0, 9), tbk = w('back', 0, 15.5), top = w('open', 0, 19.5), tun = w('unclench', 0, 22), tpr = w('prediction', 0, 28);
  const MX = 960, HY = 760, LH = [700, HY], PH = [1220, HY], refl = ap(t, tmi - .2, 1.6), opn = io(t, top - .6, 1.6), curlL = .7 * (1 - opn), tens = 1 - io(t, tun - .4, 1.4), mp = ap(t, tmi - .8, 1.2);
  tag(c, 'RAMACHANDRAN', 960, 205, ap(t, tra - .2, .6) * .75); tag(c, '1990s', 960, 243, ap(t, ty - .2, .6) * .7, GOLD);
  hand(c, LH[0], LH[1], 1.3, ap(t, .3, 1.4), ICE, .95, { curl: curlL, flip: -1 });
  hand(c, PH[0], PH[1], 1.3, ap(t, .6, 1.4), VIO, (.5 + .2 * Math.sin(t * 2.1)) * (1 - .9 * refl), { curl: .7, wd: 1.4 });
  gl(c, [[MX, 420], [MX, HY + 50]], mp, GOLD, 2.4, .95); gl(c, [[MX + 10, 420], [MX + 10, HY + 50]], mp, GOLD, 1, .5); for (let k = 0; k < 6; k++) gl(c, [[MX + 10, 450 + k * 56], [MX + 30, 434 + k * 56]], mp, GOLD, 1, .35);
  hand(c, PH[0], PH[1], 1.3, 1, WARM, .95 * refl, { curl: curlL });
  for (let k = 0; k < 3; k++) { const u = (t * .5 + k / 3) % 1; ring(c, PH[0], PH[1] - 120, 120 + 70 * u, 1, RED, .5 * (1 - u) * tens * ap(t, 1, 1), 1.3); }
  tag(c, 'REFLECTION', PH[0], HY + 76, ap(t, tbk - .4, .6) * .6); tag(c, 'REAL', LH[0], HY + 76, ap(t, tbk - .4, .6) * .5);
  eye(c, 960, 340, .5, ap(t, tbk - .8, .7), ICE, .9, { look: [20, 12] });
  const u = clamp((t - tpr + .4) / 1.6); ring(c, PH[0], PH[1] - 120, 130 + 80 * u, 1, GOLD, .5 * (1 - u) * (u > 0 ? 1 : 0), 1.3);
  G(c, PH[0], PH[1] - 120, 200, GOLD, .14 * (1 - tens));
};
SC.e9_1 = (c, t, D) => {
  const tbd = w('body', 0, 10), tht = w('heart', 0, 11.5), tsu = w('sugar', 0, 13), tte = w('temperature', 0, 14.5), tno = w('noisy', 0, 20);
  const F = stick(c, 640, 610, 2.2, ap(t, .2, 1.4), ICE, .9, {}), HD = F.head, bd = ap(t, tbd - .8, 1), ow = 1 - .8 * ap(t, tbd - 1.2, 1.2), nz = ap(t, tno - .8, 1);
  glyph(c, 'sun', 300, 300, .7, ap(t, .6, .8), GOLD, 1.4, ow * .9); dashed(c, [370, 310], [HD[0] - 70, HD[1]], ap(t, 1, 1), DIM, 1, .5 * ow, 14);
  G(c, HD[0], HD[1], 70, GOLD, .3 * bd);
  const rows = [[tht, 'heart', RED, 'HEART'], [tsu, 'gauge', GOLD, 'SUGAR'], [tte, null, WARM, 'TEMP']], src = [[F.neck[0] + 6, F.neck[1] + 70], [F.hip[0], F.hip[1] - 60], F.handL];
  rows.forEach(([tt, g, col, nm], i) => { const y = 350 + i * 180, q = ap(t, tt - .5, .8), x0 = 1040, x1 = 1560;
    if (g === 'heart') glyph(c, 'heart', x0 - 70, y, .5 * (1 + .12 * Math.pow(Math.max(0, Math.sin(t * 5.6)), 6)), q, col, 1.6); else if (g) glyph(c, g, x0 - 70, y, .5, q, col, 1.5);
    else { gl(c, [[x0 - 70, y - 34], [x0 - 70, y + 14]], q, col, 1.6, .9); ring(c, x0 - 70, y + 26, 12, q, col, .9, 1.6); G(c, x0 - 70, y + 26, 12, col, .5 * q); }
    const P = []; for (let x = x0; x <= x1; x += 8) { const u = (x - x0) / (x1 - x0); P.push([x, y + (i === 0 ? -34 * Math.pow(Math.max(0, Math.sin(u * 22 - t * 5.6)), 10) : 14 * Math.sin(u * (8 + i * 3) - t * (1 + i * .4))) + (4 + 14 * nz) * (noise1(u * 14 + t * 2.2, i + 3) - .5) * 2]); }
    gl(c, P, q, col, 1.4, .8); tag(c, nm, x0 - 70, y + 76, q * .55);
    const S0 = src[i], PB = quadPts(S0, [S0[0] - 60 - i * 20, (S0[1] + HD[1]) / 2], [HD[0] - 20 + i * 20, HD[1] + 50], 14).map((p, k) => [p[0] + 9 * nz * Math.sin(k * 2.1 + t * 6 + i), p[1]]);
    gl(c, PB, q, col, 1.1, .55); pulses(c, PB, t, { n: 2, sp: .4, col, a: .8 * q, r: 6, ph: i * .3 }); star(c, S0[0], S0[1], q, 3.5, col); });
};
SC.e9_2 = (c, t, D) => {
  const tht = w('heart', 0, 9.5), tca = w('cause', 0, 15.5), tdg = w('danger', 0, 16.5), tex = w('excitement', 0, 17.5), tcf = w('coffee', 0, 19), tfe = w('feeling', 0, 22.5), tdi = w('disputed', 0, 26), tts = w('tested', 0, 29);
  const C0 = [960, 590], beat = Math.pow(Math.max(0, Math.sin(t * 5.4)), 6), hq = ap(t, .3, 1.2), pick = io(t, tfe - 1.6, 1.4), cols = [RED, GOLD, '200,160,120'], AN = [-2.45, -Math.PI / 2, -.69];
  glyph(c, 'heart', C0[0], C0[1], 1.5 * (1 + .1 * beat), hq, RED, 2, 1 - pick); glyph(c, 'heart', C0[0], C0[1], 1.5 * (1 + .1 * beat), hq, GOLD, 2, pick);
  for (let k = 0; k < 2; k++) { const u = (t * .86 + k * .5) % 1; ring(c, C0[0], C0[1], 110 + 90 * u, 1, RED, .3 * (1 - u) * hq * ap(t, tht - .5, .8) * (1 - .6 * pick), 1.2); }
  tag(c, 'ANIL SETH', 440, 205, ap(t, 2.2, .6) * .7);
  const R1 = 320, CA = AN.map(a => [C0[0] + Math.cos(a) * R1 * 1.3, C0[1] - 40 + Math.sin(a) * R1 * .85]), TT = [tdg, tex, tcf];
  CA.forEach((q, i) => { const a = ap(t, TT[i] - .4, .6), dim = 1 - .6 * pick * (i === 1 ? 0 : 1); ring(c, q[0], q[1], 64, a, cols[i], (.6 + .35 * (i === 1 ? pick : 0)) * dim, 1.4);
    if (i === 0) glyph(c, 'bolt', q[0], q[1], .55, a, RED, 1.6, dim); if (i === 1) glyph(c, 'sun', q[0], q[1], .55, a, GOLD, 1.5, dim);
    if (i === 2) { gl(c, [[q[0] - 26, q[1] - 14], [q[0] - 20, q[1] + 26], [q[0] + 16, q[1] + 26], [q[0] + 22, q[1] - 14], [q[0] - 26, q[1] - 14]], a, cols[2], 1.5, dim); gl(c, circlePts(q[0] + 24, q[1] + 4, 12, 10, -1.3, 1.3), a, cols[2], 1.4, dim); for (const dx of [-10, 4]) gl(c, [[q[0] + dx, q[1] - 24], [q[0] + dx + 5, q[1] - 34], [q[0] + dx, q[1] - 44]], a, cols[2], 1.1, .6 * dim); }
    tag(c, ['DANGER', 'EXCITEMENT', 'COFFEE'][i], q[0] + (i === 1 ? 190 : 0), q[1] + (i === 1 ? 8 : 100), a * .6 * dim, cols[i]); });
  const pq = ap(t, tca - .6, .7), an = lerp(-Math.PI / 2 + 1.0 * Math.sin(t * 2.6), -Math.PI / 2, pick);
  arrow(c, [C0[0] + Math.cos(an) * 150, C0[1] - 40 + Math.sin(an) * 120], [C0[0] + Math.cos(an) * 250, C0[1] - 40 + Math.sin(an) * 190], pq, WARM, 1.8, .9, 14);
  G(c, C0[0], C0[1], 240, GOLD, .18 * pick);
  glyph(c, 'scales', 1480, 790, .5, ap(t, tdi - .4, .7), DIM, 1.4, .8); tag(c, 'DISPUTED', 1480, 880, ap(t, tdi - .1, .6) * .55);
  glyph(c, 'check', 440, 800, .4, ap(t, tts - .6, .7), ICE, 1.5, .8);
};
SC.e9_3 = (c, t, D) => {
  const tcr = w('cream', 0, 4), tpk = w('painkiller', 0, 8), tls = w('less', 0, 11), tsc = w('scans', 0, 16), tqu = w('quieter', 0, 21), tpr = w('prediction', 0, 23);
  const HD = [520, 780], BR = [1340, 500], less = io(t, tls - 1, 1.6), bel = ap(t, tpk - .6, 1), sp = [HD[0] - 4, HD[1] - 70];
  hand(c, HD[0], HD[1], 1.35, ap(t, .2, 1.4), ICE, .95, {});
  G(c, sp[0], sp[1], 70 * (1 - .5 * less), RED, .55 * ap(t, .8, .8) * (1 - .5 * less) * (.8 + .2 * Math.sin(t * 4)));
  ring(c, sp[0], sp[1], 34, ap(t, tcr - .5, .8), WH, .8, 1.5); tag(c, 'CREAM', sp[0] - 170, sp[1] + 6, ap(t, tcr - .2, .6) * .6);
  brain(c, BR[0], BR[1], .78, ap(t, .4, 1.4), ICE, .95, { glow: .1, glowCol: GOLD });
  const UP = bez([HD[0] + 60, HD[1] - 110], [800, 540], [980, 640], [BR[0] - 160, BR[1] + 30], 30); gl(c, UP, ap(t, .8, 1.4), RED, 1.3, .6 * (1 - .4 * less)); pulses(c, UP, t, { n: 4, sp: .4, col: RED, a: .95 * ap(t, 1.2, .8) * (1 - .55 * less), r: 10 * (1 - .45 * less) });
  const DN = bez([BR[0] - 150, BR[1] - 40], [1000, 350], [760, 400], [HD[0] + 30, HD[1] - 280], 30); gl(c, DN, bel, GOLD, 1.3, .6); pulses(c, DN, t, { n: 3, sp: .35, col: GOLD, a: .9 * bel, r: 7 }); tag(c, 'EXPECTATION', 840, 330, ap(t, tpk, .6) * .7, GOLD);
  const sq = ap(t, tsc - .6, .8), qt = ap(t, tqu - .8, 1.2); frameRect(c, BR[0], BR[1] - 10, 400, 320, sq, DIM, .6, 1.1);
  [[-60, -30], [30, 10], [-10, 50]].forEach(([dx, dy], i) => G(c, BR[0] + dx, BR[1] + dy, 46 * (1 - .45 * qt), RED, (.55 - .38 * qt) * ap(t, 1.2, 1) * (.8 + .2 * Math.sin(t * 3 + i))));
  tag(c, 'SCAN', BR[0], BR[1] + 190, sq * .55);
  const u = clamp((t - tpr + .4) / 1.6); ring(c, BR[0], BR[1], 170 + 70 * u, 1, GOLD, .5 * (1 - u) * (u > 0 ? 1 : 0), 1.2);
};
SC.e9_4 = (c, t, D) => {
  const tmo = w('more', 0, 5), tsa = w('same', 0, 10.5), tco = w('compared', 0, 16), tin = w('inside', 0, 19.5), tmd = w('model', 0, 24.5);
  const X0 = 520, X1 = 1340, YF = 330, YS = 540, YO = 760, more = io(t, tmo - .8, 1.6);
  const mk = (y, amp, k, sp) => { const o = []; for (let x = X0; x <= X1; x += 8) o.push([x, y - amp * Math.sin((x - X0) / k - t * sp)]); return o; };
  gl(c, mk(YS, 30, 46, 2.2), ap(t, .3, 1.4), ICE, 1.7, .9); tag(c, 'SIGNAL', X0 - 130, YS + 8, ap(t, .9, .6) * .65);
  gl(c, mk(YF, 22 + 44 * more, 80, 1.4), ap(t, .6, 1.4), GOLD, 1.7, .9); tag(c, 'FORECAST', X0 - 130, YF + 8, ap(t, 1.2, .6) * .7, GOLD);
  gl(c, mk(YO, 18 + 56 * more, 46, 2.2), ap(t, 1.2, 1.4), RED, 2, .9); tag(c, 'FELT', X0 - 130, YO + 8, ap(t, 1.8, .6) * .7, RED);
  for (const x of [700, 930, 1160]) { arrow(c, [x, YF + 80], [x, YS - 50], ap(t, tco - .6, .8), GOLD, 1.1, .4, 10); arrow(c, [x, YS + 50], [x, YO - 90], ap(t, tco - .3, .8), DIM, 1.1, .4, 10); }
  const sq = ap(t, tsa - .4, .7); for (const y of [YS - 44, YS + 44]) dashed(c, [X0, y], [X1, y], sq, ICE, 1, .45, 40); tag(c, 'UNCHANGED', X1 + 150, YS + 8, sq * .6);
  const mq = ap(t, tin - .6, 1); node(c, X1 + 150, YF, mq, .7); dashed(c, [X1 + 10, YF], [X1 + 100, YF], mq, GOLD, 1.2, .6, 6); frameRect(c, (X0 + X1) / 2, YF, X1 - X0 + 60, 200, ap(t, tmd - .6, 1), GOLD, .5, 1.1);
};
SC.e10_1 = (c, t, D) => {
  const ty = w('1700s', 0, 5), tbo = w('bonnet', 0, 8.5), tct = w('cataracts', 0, 16), tpe = w('people', 0, 21.5), tbi = w('birds', 0, 22.3), tca = w('carriages', 0, 23.2), tbu = w('buildings', 0, 24.2), tsi = w('silent', 0, 26.5);
  const M = [470, 640], EYp = [M[0] + 170, M[1] - 170], ct = ap(t, tct - .8, 1.2);
  tag(c, 'BONNET', 470, 205, ap(t, tbo - .2, .6) * .75); tag(c, '1700s', 470, 243, ap(t, ty - .2, .6) * .7, GOLD);
  glyph(c, 'person', M[0], M[1], 1.5, ap(t, .4, 1.2), WARM, 1.6);
  eye(c, EYp[0], EYp[1], .6, ap(t, 1.2, 1), ICE, .9 * (1 - .5 * ct), { iris: DIM }); G(c, EYp[0], EYp[1], 60, '170,180,200', .5 * ct);
  const A = (tt, k) => ap(t, tt - .3, .9) * (.6 + .2 * Math.sin(t * 1.6 + k)), dr = k => 10 * Math.sin(t * .7 + k);
  [0, 1, 2].forEach(k => glyph(c, 'person', 900 + k * 90, 430 + dr(k), .6, ap(t, tpe - .3 + k * .1, .8), VIO, 1.3, A(tpe, k)));
  [[1240, 300], [1320, 260], [1400, 310], [1290, 350]].forEach((q, k) => bird(c, q[0] + 20 * Math.sin(t * .5 + k), q[1] + dr(k + 3), 1, Math.sin(t * 7 + k), A(tbi, k), VIO));
  const cx = 1010, cy = 720 + dr(7), ca = A(tca, 5), cp = ap(t, tca - .3, .9), wa = t * .8; frameRect(c, cx, cy, 190, 96, cp, VIO, ca, 1.4); for (const dx of [-60, 60]) { ring(c, cx + dx, cy + 62, 26, cp, VIO, ca, 1.4, wa); gl(c, [[cx + dx - 26 * Math.cos(wa), cy + 62 - 26 * Math.sin(wa)], [cx + dx + 26 * Math.cos(wa), cy + 62 + 26 * Math.sin(wa)]], cp, VIO, 1, .6 * ca); } gl(c, [[cx - 95, cy - 10], [cx - 150, cy - 30]], cp, VIO, 1.3, ca);
  const bx = 1420, by = 650 + dr(9), bp = ap(t, tbu - .3, 1), ba = A(tbu, 8); frameRect(c, bx, by, 200, 300, bp, VIO, ba, 1.4); gl(c, [[bx - 100, by - 150], [bx, by - 210], [bx + 100, by - 150]], bp, VIO, 1.4, ba); for (let k = 0; k < 6; k++) frameRect(c, bx - 50 + (k % 2) * 100, by - 90 + (k >> 1) * 80, 36, 44, clamp(bp * 1.4 - .4), VIO, .7 * ba, 1);
  dashed(c, [EYp[0] + 70, EYp[1]], [860, 450], ap(t, tpe - .6, 1), VIO, 1, .35, 14);
  tag(c, 'SILENT', 1180, 890, ap(t, tsi - .2, .6) * .5);
};
SC.e10_2 = (c, t, D) => {
  const tsy = w('syndrome', 0, 3), tth = w('thousand', 0, 10.5), tfv = w('five', 0, 15), tse = w('sending', 0, 21.5), tpr = w('predicting', 0, 25);
  tag(c, 'CHARLES BONNET SYNDROME', 960, 200, ap(t, tsy - .6, .7) * .8, GOLD);
  for (let k = 0; k < 50; k++) { const col = k % 10, row = k / 10 | 0, x = 600 + col * 80, y = 300 + row * 70, on = col % 5 === (row * 2) % 5, q = ap(t, .4 + k * .03, .5), lit = on ? ap(t, tfv - .6 + row * .12, .6) : 0;
    ring(c, x, y - 12, 9, q, on ? VIO : ICE, .55 + .4 * lit, 1.3); gl(c, [[x - 12, y + 18], [x, y + 2], [x + 12, y + 18]], q, on ? VIO : ICE, 1.3, .55 + .4 * lit); G(c, x, y, 34, VIO, .4 * lit * (.8 + .2 * Math.sin(t * 2 + k))); }
  tag(c, '2,500+ PEOPLE', 400, 446, ap(t, tth - .2, .6) * .65); gold(c, '1 IN 5', 1530, 458, 40, ap(t, tfv - .2, .7), 4);
  const EY = [600, 780], BR = [1320, 780], stop = ap(t, tse - .6, 1), LN = [[EY[0] + 90, EY[1]], [BR[0] - 130, BR[1]]], pq = ap(t, tpr - .6, .8);
  eye(c, EY[0], EY[1], .8, ap(t, 1.5, 1), ICE, .9 * (1 - .5 * stop), { iris: DIM }); G(c, EY[0], EY[1], 60, '170,180,200', .4 * ap(t, 2, 1));
  gl(c, LN, ap(t, 2, 1.2), DIM, 1.2, .5); pulses(c, LN, t, { n: 3, sp: .35, col: ICE, a: .8 * ap(t, 2.4, .8) * (1 - stop), r: 6 }); glyph(c, 'cross', (LN[0][0] + LN[1][0]) / 2, EY[1], .3, stop, RED, 1.5, .8);
  brain(c, BR[0], BR[1], .5, ap(t, 1.8, 1.2), GOLD, .9, { glow: .2 + .15 * pq, glowCol: GOLD });
  for (let k = 0; k < 3; k++) { const u = (t * .4 + k / 3) % 1; ring(c, BR[0], BR[1], 110 + 70 * u, 1, GOLD, .4 * (1 - u) * (.3 + .7 * pq) * ap(t, 2.4, 1), 1.2); }
};
SC.e10_3 = (c, t, D) => {
  const tsh = w('shut', 0, 5.5), twd = w('world', 0, 8.5), tpl = w('places', 0, 10), tfa = w('faces', 0, 10.8), tso = w('sound', 0, 11.6), tle = w('leash', 0, 21), tsn = w('senses', 0, 22.5);
  const EY = [960, 850], B0 = [960, 440], opn = io(t, tle - 1, 1.4), shut = io(t, Math.max(.6, tsh - 2.4), 1.2) * (1 - opn), wob = 1 - .75 * opn;
  eye(c, EY[0], EY[1], .8, ap(t, .2, 1), ICE, .95, { open: 1 - shut, lash: shut });
  const bp = ap(t, Math.min(twd, 4) - 2.4, 1.8), bx = B0[0] + 40 * wob * Math.sin(t * .6), by = B0[1] + 26 * wob * Math.sin(t * .9), BR = 262;
  const BL = []; for (let k = 0; k <= 80; k++) { const a = k * TAU / 80, r = BR + 16 * wob * Math.sin(a * 5 + t * 1.6) + 8 * wob * Math.sin(a * 3 - t); BL.push([bx + Math.cos(a) * r * 1.5, by + Math.sin(a) * r * .9]); } gl(c, BL, bp, VIO, 1.5, .8); G(c, bx, by, 420, VIO, .12 * bp);
  [['moon', -250, -90, tpl - .8], ['pyramid', -90, 60, tpl - .2], ['door', 80, -70, tpl + .2], ['mask', 240, 50, tfa]].forEach(([g, dx, dy, tt], i) => glyph(c, g, bx + dx + 12 * Math.sin(t * .8 + i * 2), by + dy + 10 * Math.sin(t * 1.1 + i), .6, ap(t, tt - .3, .8), i % 2 ? GOLD : ICE, 1.4, .9));
  const wv = []; for (let x = -120; x <= 120; x += 6) wv.push([bx + x, by + 160 + 14 * Math.sin(x / 14 - t * 4) * Math.exp(-Math.pow(x / 90, 2))]); gl(c, wv, ap(t, tso - .4, .8), WARM, 1.4, .8);
  for (let k = 0; k < 24; k++) { const R = rng(k + 60); star(c, bx + (R() - .5) * 700, by + (R() - .5) * 380, bp * (.4 + .6 * Math.sin(t * 2 + k)) * .7, 2); }
  const lq = ap(t, tle - .6, 1), LS = quadPts([EY[0], EY[1] - 40], [EY[0] + 60 * wob * Math.sin(t), (EY[1] + by) / 2 + 80], [bx, by + BR * .9 - 6], 20); gl(c, LS, lq, ICE, 1.8, .9); pulses(c, LS, t, { n: 3, sp: .5, col: ICE, a: .9 * ap(t, tsn - .5, .8), r: 7 });
};
SC.e10_4 = (c, t, D) => {
  const tmk = w('mask', 0, 5), ty = w('2009', 0, 6.5), tfo = w('fooled', 0, 14.5), tho = w('hollow', 1, 16.5), tsm = w('small', 0, 18.5), tex = w('expectation', 0, 22), tsg = w('signal', 0, 24), tse = w('sense', 0, 28.5);
  const PV = [960, 430], sw = io(t, tfo - .8, 2), tilt = lerp(-.2, .2, sw) + .02 * Math.sin(t * 1.4), L = 330, bp = ap(t, .3, 1.4);
  const EL = [PV[0] - Math.cos(tilt) * L, PV[1] - Math.sin(tilt) * L], ER = [PV[0] + Math.cos(tilt) * L, PV[1] + Math.sin(tilt) * L];
  gl(c, [PV, [PV[0], PV[1] + 380]], bp, DIM, 1.6, .7); gl(c, [[PV[0] - 110, PV[1] + 380], [PV[0] + 110, PV[1] + 380]], bp, DIM, 1.6, .7);
  gl(c, [EL, ER], bp, GOLD, 2, .9); G(c, PV[0], PV[1], 18, GOLD, .8 * bp);
  [[EL, GOLD, 'EXPECTATION', tex], [ER, ICE, 'SIGNAL', tsg]].forEach(([E0, col, nm, tt], i) => { const py = E0[1] + 170, heavy = i === 0 ? 1 - sw : sw; gl(c, [E0, [E0[0] - 80, py]], bp, col, 1.1, .6); gl(c, [E0, [E0[0] + 80, py]], bp, col, 1.1, .6); gl(c, quadPts([E0[0] - 90, py], [E0[0], py + 40], [E0[0] + 90, py], 12), bp, col, 1.6, .9);
    G(c, E0[0], py - 6, 40 + 40 * heavy, col, (.35 + .4 * heavy) * bp); ring(c, E0[0], py - 6, 20 + 22 * heavy, bp, col, .9, 1.5);
    tag(c, nm, E0[0], py + 90, ap(t, 2 + i, .6) * (.5 + .4 * ap(t, tt - .3, .6)), col); });
  const mk = ap(t, Math.min(tmk, 4) - 1.6, 1), hol = io(t, tho - .8, 1.2), ma = .35 * Math.sin(t * .7); maskFace(c, PV[0], 262, .5, ma, mk, GOLD, .9 * (1 - hol), 1); maskFace(c, PV[0], 262, .5, ma, 1, ICE, .9 * hol * mk, -1);
  tag(c, '2009', 500, 215, ap(t, ty - .2, .6) * .7, GOLD); tag(c, 'SMALL STUDY', 1440, 215, ap(t, tsm - .2, .6) * .6);
  const sq = ap(t, tse - 2.4, 1.6); for (let k = 0; k < 16; k++) { const R = rng(k + 200), x = 330 + R() * 1260, y = 800 + R() * 100, an = R() * TAU + t * (.2 + .3 * R()), l = 14 + 22 * R(); if (Math.abs(x - 960) < 150) continue; gl(c, [[x - Math.cos(an) * l, y - Math.sin(an) * l], [x + Math.cos(an) * l, y + Math.sin(an) * l]], sq, DIM, 1.2, .5); }
};
