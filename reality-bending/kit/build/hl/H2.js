// IV THE GUESS (e4), V THE DELAY (e5), VI THE SHADOW (e6), VII THE DRESS (e7)
SC.e4_1 = (c, t, D) => {
  const tca = w('camera', 0, 5.5), tli = w('light', 0, 6.5), ttp = w('top', 0, 12), tot = w('other', 0, 15.5), tpr = w('predicting', 0, 20);
  const X = 960, YS = [800, 650, 500, 350], rev = io(t, tot - .4, 1.4), gp = ap(t, tot - .2, 1);
  YS.forEach((y, i) => { const wd = 560 - i * 90; gl(c, [[X - wd / 2, y], [X + wd / 2, y]], ap(t, .3 + i * .25, 1), ICE, 1.6, .8); for (let k = 0; k < 5 - i; k++) star(c, X - wd / 2 + (k + .5) * wd / (5 - i), y, ap(t, .6 + i * .25, .6) * (.6 + .4 * Math.sin(t * 2 + k + i)), 3); });
  eye(c, X, 880, .55, ap(t, .4, 1), ICE, .9, {});
  glyph(c, 'lens', 480, 500, .9, ap(t, tca - .5, .7), ICE, 1.5, .8 * (1 - rev)); tag(c, 'CAMERA', 480, 610, ap(t, tca, .6) * .6 * (1 - rev));
  for (let i = 0; i < 3; i++) for (const dx of [-90, 0, 90]) { const P = [[X + dx * (1 - i * .2), YS[i] - 8], [X + dx * (1 - (i + 1) * .2), YS[i + 1] + 8]]; gl(c, P, ap(t, tli - .2 + i * .5, .8), ICE, 1, .35 * (1 - .6 * rev)); pulses(c, P, t, { n: 2, sp: .6, col: ICE, a: .85 * ap(t, tli + i * .5, .6) * (1 - .8 * rev), r: 6, ph: i * .3 + dx * .01 }); }
  frameRect(c, X, 240, 150, 90, ap(t, ttp - .5, .8), ICE, .8 * (1 - rev), 1.4);
  for (let i = 0; i < 3; i++) for (const dx of [-150, 150]) { const P = [[X + dx * (1 - (i + 1) * .18), YS[i + 1] + 8], [X + dx * (1 - i * .18), YS[i] - 8]]; gl(c, P, gp, GOLD, 1.2, .5); pulses(c, P, t, { n: 2, sp: .55, col: GOLD, a: .95 * gp, r: 8, ph: i * .25 }); }
  brain(c, X, 232, .34, ap(t, tot - .4, 1), GOLD, .95, { glow: .3 * ap(t, tpr - .3, 1), glowCol: GOLD });
};
SC.e4_2 = (c, t, D) => {
  const ty = w('1999', 0, 1.5), tr = w('rao', 0, 5), tpd = w('predictions', 0, 13.5), tcm = w('compare', 0, 16.5), tdf = w('difference', 0, 23), ter = w('error', 0, 24.5), tsu = w('surprise', 0, 26);
  const X0 = 520, X1 = 1400, YT = 340, YM = 550, YB = 760, bx = X0 + ((t * 120) % (X1 - X0));
  tag(c, 'RAO · BALLARD', 500, 195, ap(t, tr - .3, .6) * .75); tag(c, '1999', 500, 233, ap(t, ty - .2, .6) * .7, GOLD);
  const f = x => 46 * Math.sin((x - X0) / 60 - t * 1.6) + 20 * Math.sin((x - X0) / 23 - t * 2.3), bump = x => 70 * Math.exp(-Math.pow((x - bx) / 40, 2)) * Math.sin(Math.PI * (bx - X0) / (X1 - X0));
  const mk = (y, fn) => { const o = []; for (let x = X0; x <= X1; x += 8) o.push([x, y - fn(x)]); return o; };
  gl(c, mk(YT, f), ap(t, tpd - 1.6, 1.4), GOLD, 1.7, .9); tag(c, 'PREDICTION', 1400, YT - 96, ap(t, tpd - .3, .6) * .7, GOLD);
  gl(c, mk(YB, x => f(x) + bump(x)), ap(t, .3, 1.6), ICE, 1.7, .9); eye(c, 360, YB, .55, ap(t, .3, 1), ICE, .9, { look: [14, 0] }); tag(c, 'REPORT', 1400, YB + 100, ap(t, tcm - .2, .6) * .6);
  const cp = ap(t, tcm - .6, 1.2); gl(c, [[X0, YM], [X1, YM]], cp, DIM, 1, .35); gl(c, mk(YM, bump), ap(t, tdf - 1.2, 1.4), RED, 2, .95);
  for (const x of [700, 960, 1220]) { arrow(c, [x, YT + 76], [x, YM - 84], ap(t, tpd - .2, .8), GOLD, 1.1, .4, 10); arrow(c, [x, YB - 84], [x, YM + 30], cp, ICE, 1.1, .4, 10); }
  tag(c, 'ERROR', X0 - 110, YM + 8, ap(t, ter - .2, .6) * .85, RED);
  G(c, bx, YM - 60, 54, RED, .35 * ap(t, tsu - .4, .8) * Math.sin(Math.PI * (bx - X0) / (X1 - X0)));
};
SC.e4_3 = (c, t, D) => {
  const tex = w('expected', 0, 6.5), tno = w('nothing', 0, 7.5), tun = w('unexpected', 0, 12.5), tfo = w('forecast', 0, 22.5);
  const X0 = 440, Y0 = 280, CW = 130, CH = 84, nx = 8, ny = 6, match = ap(t, tex - 1.6, 1.6), quiet = ap(t, tno - .3, 1.2), fc = ap(t, tfo - .6, 1.2);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const off = j % 2 ? CW / 2 : 0, x = X0 + i * CW + off, y = Y0 + j * CH; if (i === nx - 1 && j % 2) continue; const q = ap(t, .2 + (i + j) * .06, .7);
    frameRect(c, x + CW / 2, y + CH / 2, CW - 8, CH - 8, q, ICE, .55 * (1 - .75 * quiet), 1.2);
    frameRect(c, x + CW / 2, y + CH / 2, CW - 8, CH - 8, match * q, GOLD, .5 * (1 - quiet) + .24 + .45 * fc, 1.2); }
  const up = ap(t, tun - .5, .8), fx = 960 + 300 * Math.sin(t * .7), fy = 540 + 150 * Math.sin(t * 1.1 + 1), P = [[fx, fy], [fx, 190]];
  G(c, fx, fy, 40, RED, .6 * up); G(c, fx, fy, 10, WH, .9 * up); gl(c, P, up, RED, 1.2, .5); pulses(c, P, t, { n: 2, sp: .7, col: RED, a: .9 * up, r: 7 });
  tag(c, 'MATCH', 960, 870, ap(t, tno - .2, .6) * .65 * (1 - ap(t, tun - .6, .6)));
  tag(c, 'FORECAST', 960, 870, ap(t, tfo - .2, .6) * .8, GOLD);
};
SC.e4_4 = (c, t, D) => {
  const trl = w('relay', 0, 9), tct = w('count', 0, 12.5), ton = w('one', 0, 16), tte = w('ten', 0, 16.6), trs = w('rest', 0, 19), tbk = w('backwards', 0, 23.5);
  const EY = [360, 540], RL = [900, 540], CX = [1500, 540], hl = ap(t, ton - .3, .6);
  eye(c, EY[0], EY[1], .9, ap(t, .3, 1), ICE, .95, { look: [14, 0] });
  brain(c, CX[0], CX[1], .62, ap(t, 1, 1.2), GOLD, .9, { flip: true, glow: .15, glowCol: GOLD });
  ring(c, RL[0], RL[1], 46, ap(t, 1.8, .9), WARM, .9, 1.6, t * .2); G(c, RL[0], RL[1], 80, WARM, .3 * ap(t, 2.4, .8)); tag(c, 'RELAY', RL[0], RL[1] + 250, ap(t, trl - .2, .6) * .6);
  const F = [[EY[0] + 100, EY[1]], [RL[0] - 50, RL[1]]];
  gl(c, F, ap(t, 1, 1.2), ICE, 1.6 + hl, .8); pulses(c, F, t, { n: 3, sp: .4, col: ICE, a: .9 * ap(t, 1.6, .8), r: 7 });
  for (let k = 0; k < 9; k++) { const dy = (k - 4) * 44, P = bez([CX[0] - 125, CX[1] + dy * .55], [1250, CX[1] + dy * 1.5], [1090, RL[1] + dy * 1.4], [RL[0] + 44, RL[1] + dy * .16], 28), q = ap(t, tct - .6 + k * .14, 1); gl(c, P, q, GOLD, 1.2, .6); pulses(c, P, t, { n: 2, sp: .35, col: GOLD, a: .85 * q * (.5 + .5 * ap(t, tbk - .4, .8)), r: 6, ph: k * .11 }); }
  gold(c, '1', 630, 480, 46, ap(t, ton - .2, .6), 2); gold(c, '9', 1200, 290, 46, ap(t, trs - .2, .6), 2); tag(c, 'OF 10', 630, 620, ap(t, tte, .6) * .6);
};
SC.e4_5 = (c, t, D) => {
  const tse = w('seth', 0, 2), tco = w('controlled', 0, 6.2), tsn = w('senses', 0, 11.5), tho = w('honest', 0, 14.2);
  const C0 = [960, 520], R0 = 290, gen = ap(t, .3, 1.6), ctl = ap(t, tco - .6, 1);
  brain(c, C0[0], C0[1], .62, gen, GOLD, .95, { glow: .22 + .08 * Math.sin(t * 1.7), glowCol: GOLD });
  for (let k = 0; k < 16; k++) { const an = k * TAU / 16 + t * .14, wob = (1 - .7 * ctl) * 46 * Math.sin(t * 1.9 + k * 2.1), r1 = R0 - 30 + wob, e = [C0[0] + Math.cos(an + .16) * r1, C0[1] + Math.sin(an + .16) * r1 * .86]; gl(c, [[C0[0] + Math.cos(an) * 150, C0[1] + Math.sin(an) * 118], e], gen, GOLD, 1.2, .5); G(c, e[0], e[1], 8, GOLD, .7 * gen); }
  ell(c, C0[0], C0[1], R0, R0 * .86, ctl, ICE, .8, 1.6, t * .05);
  [-1, 1].forEach((sx, i) => { const x = C0[0] + sx * 560, q = ap(t, tsn - 1.2 + i * .2, .8); if (i === 0) eye(c, x, C0[1], .7, q, ICE, .95, { look: [14, 0] }); else { for (let k = 0; k < 3; k++) gl(c, circlePts(x + 30, C0[1], 26 + k * 22, 14, Math.PI * .7, Math.PI * 1.3), q, ICE, 1.4, .9 - k * .2); star(c, x + 30, C0[1], q, 3); }
    const P = [[x - sx * 90, C0[1]], [C0[0] + sx * (R0 + 4), C0[1]]]; gl(c, P, q, ICE, 1.2, .6); pulses(c, P, t, { n: 3, sp: .45, col: ICE, a: .9 * q, r: 6, ph: i * .3 }); });
  tag(c, 'ANIL SETH', 960, 190, ap(t, tse - .2, .6) * .75); tag(c, 'CONTROLLED HALLUCINATION', 960, 880, ap(t, tco + .4, .7) * .85, GOLD);
  glyph(c, 'check', 960, 815, .3, ap(t, tho - .3, .6), ICE, 1.5, .8);
};
SC.e5_1 = (c, t, D) => {
  const tti = w('time', 0, 3.5), tli = w('light', 0, 7), tey = w('eye', 0, 10), tnv = w('nerve', 0, 12), tla = w('layer', 0, 14.5), tte = w('tenth', 0, 20);
  const Y = 620, X = [340, 640, 940, 1240, 1560], run = clamp((t - tli + .5) / Math.max(4, tte - tli + .4)), gone = 1 - ap(t, tte + .6, .8);
  gl(c, [[X[0], Y], [X[4], Y]], ap(t, .3, 1.8), DIM, 1.2, .5);
  glyph(c, 'sun', X[0], Y, .7, ap(t, .4, .9), GOLD, 1.5); eye(c, X[1], Y, .6, ap(t, .8, .9), ICE, .95, { look: [-10, 0] });
  for (const k of [-1, 1]) gl(c, [[X[1] + 70, Y + k * 9], [X[2] + 120, Y + k * 9]], ap(t, 1.2, 1), WARM, 1.3, .7);
  for (let k = 0; k < 3; k++) ring(c, X[3] - 70 + k * 70, Y, 26, ap(t, 1.6 + k * .2, .7), ICE, .8, 1.4);
  node(c, X[4], Y, ap(t, 2.2, .8) * (.5 + .5 * ap(t, tte - .2, .6)), .9);
  const px = lerp(X[0], X[4], E.inOut(run)), pa = ap(t, tli - .5, .5) * gone; G(c, px, Y, 26, WH, .8 * pa); G(c, px, Y, 70, GOLD, .3 * pa);
  const C0 = [960, 340], cp = ap(t, 1, 1); ring(c, C0[0], C0[1], 84, cp, GOLD, .85, 1.6); for (let k = 0; k < 12; k++) { const an = k * TAU / 12; gl(c, [[C0[0] + Math.cos(an) * 70, C0[1] + Math.sin(an) * 70], [C0[0] + Math.cos(an) * 78, C0[1] + Math.sin(an) * 78]], cp, GOLD, 1.1, .6); }
  const ha = -Math.PI / 2 + TAU * .32 * E.inOut(run) + .02 * Math.sin(t * 3); gl(c, [C0, [C0[0] + Math.cos(ha) * 62, C0[1] + Math.sin(ha) * 62]], cp, WARM, 1.8, .95); gl(c, [[C0[0] - 12, C0[1] - 96], [C0[0] + 12, C0[1] - 96]], cp, GOLD, 1.6, .8);
  gold(c, '0.1 S', C0[0] + 200, C0[1] + 12, 36, ap(t, tte - .3, .7), 5); tag(c, 'TIME', C0[0] - 180, C0[1] + 6, ap(t, tti - .2, .6) * .5);
  tag(c, 'LIGHT', X[0], Y + 96, ap(t, tli - .2, .6) * .55); tag(c, 'EYE', X[1], Y + 96, ap(t, tey - .2, .6) * .55); tag(c, 'NERVE', X[2] - 40, Y + 96, ap(t, tnv - .2, .6) * .55); tag(c, 'LAYERS', X[3], Y + 96, ap(t, tla - .2, .6) * .55);
};
SC.e5_2 = (c, t, D) => {
  const tfi = w('fifty', 0, 10), tt2 = w('tenth', 1, 12.5), tfo = w('four', 0, 16), trp = w('reported', 0, 21), tcl = w('closer', 0, 25);
  const GY = 760, BX = 400, TX = 1500, per = 3.4, u = (Math.max(0, t - 2) / per) % 1, fly = clamp(u / .62), fade = Math.min(1, u * 8) * clamp((1 - u) * 5);
  gl(c, [[260, GY], [1660, GY]], ap(t, .3, 1.6), DIM, 1.3, .6);
  for (const x of [BX + 70, TX - 40]) for (let k = -1; k <= 1; k++) gl(c, [[x + k * 9, GY], [x + k * 9, GY - 74]], ap(t, 1.4, .8), WARM, 1.3, .7);
  glyph(c, 'person', BX - 40, GY - 96, .95, ap(t, .5, 1), ICE, 1.5); glyph(c, 'person', TX + 60, GY - 96, .95, ap(t, .8, 1), ICE, 1.5);
  gl(c, [[TX + 30, GY - 100], [TX - 18, GY - 20]], ap(t, 1.2, .8), WARM, 2.2, .9);
  const path = bez([BX + 10, GY - 250], [820, GY - 300], [1080, GY - 40], [1150, GY - 8], 40).concat(bez([1150, GY - 8], [1260, GY - 90], [1380, GY - 110], [TX - 30, GY - 70], 20)), cum = cumLen(path), tot = cum[cum.length - 1];
  dashPts(c, path, ap(t, 1.6, 1.4), DIM, 1, .35);
  const lag = ap(t, tt2 - .6, 1) * 215 / tot, real = pointAt(path, fly, cum), seen = pointAt(path, Math.max(0, fly - lag), cum), ba = fade * ap(t, 2, .6), la = clamp(lag * 30);
  ring(c, seen[0], seen[1], 15, 1, DIM, .8 * ba * la, 1.5); G(c, seen[0], seen[1], 30, DIM, .3 * ba * la);
  G(c, real[0], real[1], 34, GOLD, .7 * ba); G(c, real[0], real[1], 9, WH, ba);
  const a4 = ba * ap(t, tfo - .4, .6) * clamp((fly - lag) * 20) * clamp((.98 - fly) * 20); gl(c, [[seen[0], seen[1] + 34], [seen[0], seen[1] + 46], [real[0], real[1] + 46], [real[0], real[1] + 34]], 1, RED, 1.2, .7 * a4); tag(c, '4 M', clamp((seen[0] + real[0]) / 2, 300, 1620), Math.max(seen[1], real[1]) + 78, a4 * .85, RED);
  tag(c, '150 KM/H', BX + 40, 300, ap(t, tfi - .5, .6) * .8, GOLD); tag(c, '0.1 S', 960, 215, ap(t, tt2 - .2, .6) * .8, GOLD);
  const lg = ap(t, trp - .2, .6); ring(c, 640, 873, 10, lg, DIM, .8, 1.4); tag(c, 'SEEN', 710, 880, lg * .6); const lg2 = ap(t, tcl - .4, .6); G(c, 1010, 873, 14, GOLD, .9 * lg2); tag(c, 'ACTUAL', 1100, 880, lg2 * .7, GOLD);
};
SC.e5_3 = (c, t, D) => {
  const twa = w('was', 0, 7.5), tsh = w('should', 0, 10.5), tpn = w('present', 0, 14), tpr = w('prediction', 0, 16.5), tda = w('date', 0, 21);
  const P = bez([330, 330], [700, 260], [1050, 420], [1420, 640], 60), cum = cumLen(P), per = 3.6, u = (Math.max(0, t - .6) / per) % 1, fly = clamp(u / .7), fade = Math.min(1, u * 8) * clamp((1 - u) * 6);
  dashPts(c, P, ap(t, .3, 1.4), DIM, 1, .4);
  const lag = .17, real = pointAt(P, fly, cum), old = pointAt(P, Math.max(0, fly - lag), cum), wq = ap(t, twa - .5, .8), sq = ap(t, tsh - .5, .8);
  ring(c, old[0], old[1], 16, 1, DIM, .85 * fade * wq, 1.5); tag(c, 'WAS', old[0], old[1] - 40, fade * wq * .6);
  const seg = []; for (let k = 0; k <= 12; k++) seg.push(pointAt(P, Math.max(0, fly - lag) + (fly - Math.max(0, fly - lag)) * k / 12, cum)); gl(c, seg, sq, GOLD, 1.8, .85 * fade);
  G(c, real[0], real[1], 36, GOLD, .7 * fade * (.35 + .65 * sq)); G(c, real[0], real[1], 9, WH, fade); tag(c, 'NOW', real[0], real[1] - 46, fade * sq * .8, GOLD);
  const BT = [1470, 690], sw = Math.sin(Math.PI * clamp((fly - .8) / .2)), an = -2.2 + 1.2 * sw; gl(c, [BT, [BT[0] + Math.cos(an) * 150, BT[1] + Math.sin(an) * 150]], ap(t, .5, .8), WARM, 2.4, .9);
  glyph(c, 'person', BT[0] + 80, BT[1] - 60, .9, ap(t, .4, .9), ICE, 1.5);
  const uu = clamp((u - .7) / .25); ring(c, 1420, 640, 20 + 90 * uu, 1, GOLD, .6 * (1 - uu) * (uu > 0 ? 1 : 0), 1.4);
  brain(c, 520, 720, .5, ap(t, tpn - 1.6, 1.2), GOLD, .9, { glow: .2, glowCol: GOLD }); dashed(c, [610, 680], [old[0], old[1] + 24], ap(t, tpr - .6, 1), GOLD, 1, .4 * fade, 14);
  tag(c, 'OLD DATA', 520, 860, ap(t, tda - .8, .6) * .65);
};
SC.e5_4 = (c, t, D) => {
  const tto = w('toe', 0, 5), tns = w('nose', 0, 9), ttg = w('together', 0, 17), twa = w('waits', 0, 19), tnw = w('now', 0, 23), ted = w('edited', 0, 25.5);
  const F = stick(c, 560, 600, 2.2, ap(t, .2, 1.4), ICE, .9, {}), HD = F.head, NS = [HD[0] + 58, HD[1] + 8], T0 = tto - .8, cyc = Math.max(0, t - T0) % 3.4, on = t > T0 ? 1 : 0, nq = t > tns - .9 ? 1 : 0;
  G(c, HD[0], HD[1], 60, GOLD, .25 * ap(t, 1, 1));
  const PT = [F.toe, F.hip, F.neck, HD], ut = clamp(cyc / 1.3), un = clamp(cyc / .32);
  gl(c, PT, ap(t, T0 - .4, 1), WARM, 1.1, .4); star(c, F.toe[0], F.toe[1], ap(t, T0 - .2, .5), 4, WARM); star(c, NS[0], NS[1], ap(t, tns - .9, .5), 4, WARM);
  if (on && ut < 1) { const q = pointAt(PT, ut, cumLen(PT)), a = Math.sin(Math.PI * clamp(ut * 1.04)); G(c, q[0], q[1], 22, WARM, .9 * a); G(c, q[0], q[1], 7, WH, a); }
  if (on && nq && un < 1) { const q = lerp2(NS, HD, un); G(c, q[0], q[1], 22, WARM, .9 * Math.sin(Math.PI * un)); }
  if (on && cyc < .5) { ring(c, F.toe[0], F.toe[1], 12 + 50 * cyc * 2, 1, WARM, .6 * (1 - cyc * 2), 1.3); if (nq) ring(c, NS[0], NS[1], 12 + 50 * cyc * 2, 1, WARM, .6 * (1 - cyc * 2), 1.3); }
  const AX = [1040, 1620], AY = 470, mg = io(t, twa - .3, 1.6), xn = lerp(1130, 1440, mg), xt = lerp(1330, 1440, mg), dimT = 1 - .8 * ap(t, tnw - .2, .6);
  gl(c, [[AX[0], AY], [AX[1], AY]], ap(t, 2, 1.2), DIM, 1.2, .5); tag(c, 'ARRIVES', (AX[0] + AX[1]) / 2, AY + 120, ap(t, 2.6, .6) * .5);
  gl(c, [[xn, AY - 46], [xn, AY + 46]], ap(t, tns - .5, .5), ICE, 1.8, .9 * dimT); tag(c, 'NOSE', xn, AY - 70, ap(t, tns - .3, .5) * .6 * (1 - mg));
  gl(c, [[xt, AY - 46], [xt, AY + 46]], ap(t, T0 + 1.3, .5), ICE, 1.8, .9 * dimT); tag(c, 'TOE', xt, AY - 70, ap(t, T0 + 1.4, .5) * .6 * (1 - mg));
  gl(c, [[1440, AY - 62], [1440, AY + 62]], ap(t, tnw - .3, .6), GOLD, 2.4, .95); G(c, 1440, AY, 90, GOLD, .3 * ap(t, tnw - .3, .6)); tag(c, 'NOW', 1440, AY - 90, ap(t, tnw - .1, .6) * .85, GOLD);
  const u1 = clamp((t - ted + .3) / 1.6); ring(c, 1440, AY, 40 + 110 * u1, 1, GOLD, .5 * (1 - u1) * (u1 > 0 ? 1 : 0), 1.2);
  const u2 = clamp((t - ttg + .3) / 1.2); ring(c, HD[0], HD[1], 60 + 60 * u2, 1, GOLD, .5 * (1 - u2) * (u2 > 0 ? 1 : 0), 1.2);
};
SC.e6_1 = (c, t, D) => {
  const ty = w('1995', 0, 5), tad = w('adelson', 0, 8), tcy = w('cylinder', 0, 11.5), tsh = w('shadow', 0, 13), tmk = w('marked', 0, 15.5), tsm = w('same', 0, 22.5);
  const bp = ap(t, .3, 2.4), sh = ap(t, tsh - .6, 1.2), A = ckC(0, 1), B = ckC(2, 2);
  checker(c, bp, 1, sh);
  const CY = ckC(4, 0), cp = ap(t, tcy - .6, 1); ell(c, CY[0], CY[1] - 150, 46, 17, cp, GOLD, .9, 1.6); ell(c, CY[0], CY[1], 46, 17, cp, GOLD, .5, 1.3); gl(c, [[CY[0] - 46, CY[1] - 150], [CY[0] - 46, CY[1]]], cp, GOLD, 1.6, .9); gl(c, [[CY[0] + 46, CY[1] - 150], [CY[0] + 46, CY[1]]], cp, GOLD, 1.6, .9);
  dashed(c, ckP(4, 0), ckP(0, 4), sh, DIM, 1.1, .5, 18); dashed(c, ckP(4, 2), ckP(1, 5), sh, DIM, 1.1, .5, 18);
  const mk = ap(t, tmk - .5, .8); [[A, 'A'], [B, 'B']].forEach(([q, s]) => { ring(c, q[0], q[1], 30 + 3 * Math.sin(t * 2.4), mk, GOLD, .9, 1.6); gold(c, s, q[0] + (s === 'A' ? -74 : 84), q[1] - 34, 34, mk, 2); });
  tag(c, 'ADELSON · MIT', 480, 205, ap(t, tad - .2, .6) * .75); tag(c, '1995', 480, 243, ap(t, ty - .2, .6) * .7, GOLD);
  const sq = ap(t, tsm - .5, .8); gl(c, [A, B], sq, GOLD, 1.6, .8); tag(c, 'SAME SHADE', 900, 870, sq * .85, GOLD);
};
SC.e6_2 = (c, t, D) => {
  const tpk = w('picker', 0, 4), thp = w('help', 0, 6.5), tsh = w('shadow', 0, 13.5), tcr = w('corrected', 0, 14.8), trw = w('raw', 0, 20.5);
  const A = ckC(0, 1), B = ckC(2, 2), up = io(t, Math.max(.8, tpk - 2.2), 1.6), join = io(t, tpk - .2, 1.4);
  checker(c, 1, .8, 1); [A, B].forEach(q => ring(c, q[0], q[1], 30, 1, GOLD, .8, 1.5));
  const SW = 110, TA = [lerp(1380, 1435, join), 300], TB = [lerp(1600, 1545, join), 300], sz = lerp(60, SW, up);
  [[lerp2(A, TA, up), A], [lerp2(B, TB, up), B]].forEach(([q, src]) => { dashed(c, src, q, up, GOLD, 1, .35, 18); c.fillStyle = `rgba(${ICE},${(.115 + .1 * up) * .8})`; c.fillRect(q[0] - sz / 2, q[1] - sz / 2, sz, sz); frameRect(c, q[0], q[1], sz, sz, 1, GOLD, .8 * up, 1.3); });
  gold(c, 'A', TA[0], 420, 30, up * .9, 2); gold(c, 'B', TB[0], 420, 30, up * .9, 2); gold(c, '=', 1490, 422, 34, ap(t, tpk + 1, .6), 2);
  brain(c, 1490, 640, .5, ap(t, thp - .4, 1.2), GOLD, .9, { glow: .2, glowCol: GOLD });
  dashed(c, ckP(4, 0), ckP(0, 4), ap(t, tsh - .5, 1), WARM, 1.3, .7, 18); dashed(c, ckP(4, 2), ckP(1, 5), ap(t, tsh - .3, 1), WARM, 1.3, .7, 18);
  const cq = ap(t, tcr - .4, .8); arrow(c, [B[0], B[1] - 40], [B[0], B[1] - 110], cq, GOLD, 1.6, .9, 12); G(c, B[0], B[1], 70, GOLD, .35 * cq * (.7 + .3 * Math.sin(t * 3)));
  tag(c, 'RAW', 1440, 836, ap(t, trw - .3, .6) * .6); glyph(c, 'cross', 1540, 828, .3, ap(t, trw, .5), RED, 1.4, .8);
};
SC.e6_3 = (c, t, D) => {
  const tar = w('around', 0, 4), tbk = w('back', 0, 7), tpp = w('pops', 0, 8.5), tml = w('millions', 0, 14.5), tov = w('overrules', 0, 20);
  const C0 = [960, 500], S = 1.5, rot = io(t, tar - .4, Math.max(2, tbk - tar + .6)), ang = Math.PI * rot + .25 * Math.sin(t * .8), pop = io(t, tpp - .3, .9), conv = rot < .5 ? 1 : lerp(-1, 1, pop);
  for (let k = 0; k < 16; k++) { const col = k % 8, row = k >> 3, x = (col < 4 ? 330 + col * 95 : 1305 + (col - 4) * 95), y = 380 + row * 240; maskFace(c, x, y, .3, 0, ap(t, tml - .5 + k * .05, .6), DIM, .5); }
  maskFace(c, C0[0], C0[1], S, ang, ap(t, .2, 1.4), ICE, .95 * (1 - .8 * pop), conv); maskFace(c, C0[0], C0[1], S, ang, 1, GOLD, .95 * pop, conv); G(c, C0[0], C0[1], 300, GOLD, .12 * pop);
  const yb = 850, cs = ap(t, tar - .2, 1), bulge = rot < .5 ? lerp(1, 0, clamp(rot * 2)) : lerp(0, -1, clamp(rot * 2 - 1));
  gl(c, quadPts([860, yb], [960, yb - 70 * bulge], [1060, yb], 16), cs, ICE, 1.6, .8); gl(c, quadPts([860, yb], [960, yb - 70], [1060, yb], 16), pop, GOLD, 1.4, .7);
  tag(c, 'HOLLOW', 1190, yb + 8, ap(t, tbk - .2, .6) * .6); tag(c, 'SEEN', 740, yb + 8, ap(t, tpp + .2, .6) * .75, GOLD);
  const u = clamp((t - tov + .3) / 1.4); ring(c, C0[0], C0[1], 250 + 90 * u, 1, GOLD, .5 * (1 - u) * (u > 0 ? 1 : 0), 1.3);
};
SC.e6_4 = (c, t, D) => {
  const ty = w('1976', 0, 2.5), tmg = w('mcgurk', 0, 6), tsy = w('syllable', 0, 10), tlp = w('lips', 0, 12.5), tth = w('third', 0, 16), tsh = w('shut', 0, 20), tbk = w('back', 0, 22.5), tse = w('see', 0, 26);
  const SL = [470, 380], LP = [470, 660], BR = [960, 540], OUT = [1450, 540], shut = io(t, tsh - .2, .9), bk = io(t, tbk - .3, .8);
  tag(c, 'MCGURK', 960, 205, ap(t, tmg - .2, .6) * .75); tag(c, '1976', 960, 243, ap(t, ty - .2, .6) * .7, GOLD);
  const wv = []; for (let x = -150; x <= 150; x += 6) wv.push([SL[0] + x, SL[1] + 34 * Math.sin(x / 16 - t * 5) * Math.exp(-Math.pow(x / 110, 2))]); gl(c, wv, ap(t, .6, 1), ICE, 1.7, .9); gold(c, 'BA', SL[0], SL[1] - 70, 36, ap(t, tsy - .2, .6) * .9, 4);
  const lq = ap(t, 1.4, 1) * (1 - shut), op = 14 + 26 * Math.abs(Math.sin(t * 3.2)); gl(c, circlePts(LP[0], LP[1], 96, 32, 0, TAU, op + 18), lq, WARM, 1.8, .9); gl(c, circlePts(LP[0], LP[1], 70, 28, 0, TAU, op), lq, WARM, 1.2, .6);
  gold(c, 'GA', LP[0], LP[1] + 112, 36, ap(t, tlp - .2, .6) * .9 * (1 - shut), 4);
  brain(c, BR[0], BR[1], .7, ap(t, .3, 1.4), ICE, .95, { glow: .15, glowCol: GOLD });
  const P1 = bez([SL[0] + 170, SL[1]], [700, SL[1]], [720, BR[1] - 40], [BR[0] - 140, BR[1] - 30], 24), P2 = bez([LP[0] + 110, LP[1]], [700, LP[1]], [720, BR[1] + 40], [BR[0] - 140, BR[1] + 30], 24);
  gl(c, P1, ap(t, 2, 1.2), ICE, 1.2, .6); pulses(c, P1, t, { n: 3, sp: .4, col: ICE, a: .85 * ap(t, 2.6, .8), r: 6 });
  gl(c, P2, ap(t, 2.8, 1.2) * (1 - shut), WARM, 1.2, .6); pulses(c, P2, t, { n: 3, sp: .4, col: WARM, a: .85 * ap(t, 3.4, .8) * (1 - shut), r: 6, ph: .3 });
  const PO = [[BR[0] + 150, BR[1]], [OUT[0] - 110, OUT[1]]]; gl(c, PO, ap(t, tth - 1.2, 1), GOLD, 1.4, .7); pulses(c, PO, t, { n: 2, sp: .45, col: GOLD, a: .9 * ap(t, tth - .6, .8), r: 7 });
  ring(c, OUT[0], OUT[1], 92, ap(t, tth - .8, .9), GOLD, .8, 1.5, t * .1);
  gold(c, 'DA', OUT[0], OUT[1] + 18, 52, ap(t, tth - .3, .7) * (1 - bk), 4); gold(c, 'BA', OUT[0], OUT[1] + 18, 52, bk, 4); tag(c, 'HEARD', OUT[0], OUT[1] + 150, ap(t, tth, .6) * .6);
  eye(c, LP[0], LP[1], .8, 1, ICE, .9 * shut, { open: .04, lash: 1 }); tag(c, 'EYES SHUT', LP[0], LP[1] + 90, shut * .55);
  const u = clamp((t - tse + .4) / 1.6); ring(c, OUT[0], OUT[1], 92 + 80 * u, 1, GOLD, .5 * (1 - u) * (u > 0 ? 1 : 0), 1.2);
};
SC.e7_1 = (c, t, D) => {
  const ty = w('2015', 0, 1.5), tml = w('millions', 0, 9), twh = w('white', 0, 15.5), tbl = w('blue', 0, 18), tun = w('understand', 0, 23);
  const C0 = [960, 490], split = io(t, twh - .8, 1.6), LX = 560, RX = 1360;
  frameRect(c, C0[0], C0[1], 300, 430, ap(t, .3, 1.2), DIM, .7 * (1 - split), 1.3);
  dress(c, C0[0], C0[1] + 10, 1.15, ap(t, .5, 1.4), '170,175,230', '150,125,90', 1 - split, { bA: .32, bB: .3 });
  tag(c, '2015', C0[0], 225, ap(t, ty - .2, .6) * .75 * (1 - split), GOLD);
  dress(c, lerp(C0[0], LX, split), C0[1] + 10, 1.15, 1, WH, '255,190,90', split * ap(t, twh - .8, .8), { bA: .8, bB: .55, line: GOLD });
  dress(c, lerp(C0[0], RX, split), C0[1] + 10, 1.15, 1, BLUE, DK, split * ap(t, tbl - .8, .8), { bA: .55, bB: .35, line: BLUE });
  for (let k = 0; k < 60; k++) { const R = rng(k + 90), left = k % 2 === 0, x = (left ? 300 : 1100) + R() * 520, y = 790 + R() * 110, q = ap(t, tml - .6 + R() * 1.2, .6), tw = left ? ap(t, twh - .3, .8) : ap(t, tbl - .3, .8), tk = .7 + .3 * Math.sin(t * 2 + k); star(c, x, y, q * (1 - tw) * .7 * tk, 2.6, '200,215,255'); star(c, x, y, q * tw * .9 * tk, 3, left ? '255,210,130' : '110,150,255'); }
  const Z = []; for (let k = 0; k <= 10; k++) Z.push([960 + (k % 2 ? 18 : -18), 230 + k * 62]); gl(c, Z, ap(t, tun - .6, .8), RED, 1.4, .7);
};
SC.e7_2 = (c, t, D) => {
  const tbk = w('black', 0, 2), tov = w('overexposed', 0, 5.5), tli = w('light', 0, 10), tlg = w('lighting', 0, 16.5), tgu = w('guessed', 0, 18.5), tbf = w('before', 0, 21.5);
  const C0 = [960, 560], ov = ap(t, tov - .5, 1.2), LQ = ap(t, tli - 1.4, 1), SUNP = [520, 330], LMP = [1400, 330], gq = ap(t, tlg - .4, .6);
  dress(c, C0[0], C0[1], 1.2, ap(t, .2, 1.2), BLUE, DK, 1 - .75 * ov, { bA: .55, bB: .35, line: BLUE });
  dress(c, C0[0], C0[1], 1.2, 1, '170,175,230', '150,125,90', ov, { bA: .34, bB: .3 });
  glyph(c, 'check', C0[0] + 190, C0[1] - 150, .3, ap(t, tbk - .2, .6), BLUE, 1.5, .9 * (1 - ov));
  G(c, C0[0], C0[1], 420, WH, .16 * ov * (.8 + .2 * Math.sin(t * 2)));
  glyph(c, 'sun', SUNP[0], SUNP[1], .8, LQ, '150,190,255', 1.5); tag(c, 'SHADE', SUNP[0], SUNP[1] + 100, LQ * .6);
  ring(c, LMP[0], LMP[1], 34, LQ, GOLD, .9, 1.6); gl(c, [[LMP[0] - 16, LMP[1] + 40], [LMP[0] + 16, LMP[1] + 40]], LQ, GOLD, 1.5, .9); gl(c, [[LMP[0] - 10, LMP[1] + 50], [LMP[0] + 10, LMP[1] + 50]], LQ, GOLD, 1.5, .9); G(c, LMP[0], LMP[1], 90, GOLD, .3 * LQ); tag(c, 'LAMP', LMP[0], LMP[1] + 100, LQ * .6);
  dashed(c, [SUNP[0] + 70, SUNP[1] + 40], [C0[0] - 110, C0[1] - 120], LQ, '150,190,255', 1.1, .5, 14); dashed(c, [LMP[0] - 70, LMP[1] + 40], [C0[0] + 110, C0[1] - 120], LQ, GOLD, 1.1, .5, 14);
  glyph(c, 'q', C0[0], 250, .42, ap(t, tlg - .8, .6), WARM, 1.5, .9 * (1 - ap(t, tgu + .4, .8)));
  const sw = io(t, tgu - .3, 1.6), an = -Math.PI / 2 - .95 * sw + .5 * Math.sin(t * 5) * (1 - sw);
  gl(c, [[C0[0], 330], [C0[0] + Math.cos(an) * 110, 330 + Math.sin(an) * 110]], gq, GOLD, 2, .9); G(c, C0[0], 330, 16, GOLD, .7 * gq);
  ring(c, SUNP[0], SUNP[1], 84, ap(t, tgu + .8, .8), GOLD, .7, 1.4);
  brain(c, C0[0], 830, .3, ap(t, tbf - 1.6, 1), GOLD, .8, {});
};
SC.e7_3 = (c, t, D) => {
  const tsh = w('shadow', 0, 2.5), tbs = w('bluish', 0, 5), twh = w('white', 0, 8), twm = w('warm', 0, 11), tyl = w('yellow', 0, 14), tbl = w('blue', 0, 16), tpx = w('pixels', 0, 20), tgs = w('guesses', 0, 22);
  const T0 = [960, 330], LD = [520, 680], RD = [1400, 680], lq = ap(t, tsh - 1.2, 1.2), rq = ap(t, twm - .8, 1.2);
  dress(c, T0[0], T0[1], .78, ap(t, .2, 1.2), '170,175,230', '150,125,90', 1, { bA: .34, bB: .3 }); tag(c, 'PHOTO', T0[0], 192, ap(t, .8, .6) * .55);
  const PL = bez([T0[0] - 80, T0[1] + 40], [760, 420], [640, 440], [LD[0] + 60, LD[1] - 170], 24), PR = bez([T0[0] + 80, T0[1] + 40], [1160, 420], [1280, 440], [RD[0] - 60, RD[1] - 170], 24);
  gl(c, PL, lq, DIM, 1.2, .6); gl(c, PR, rq, DIM, 1.2, .6);
  const FL = pointAt(PL, .5, cumLen(PL)), FR = pointAt(PR, .5, cumLen(PR));
  ring(c, FL[0], FL[1], 44, ap(t, tbs - .6, .8), BLUE, .9, 1.6); G(c, FL[0], FL[1], 60, BLUE, .3 * ap(t, tbs - .6, .8)); tag(c, 'MINUS BLUE', FL[0] - 170, FL[1] + 4, ap(t, tbs - .2, .6) * .8, '130,160,255');
  ring(c, FR[0], FR[1], 44, ap(t, tyl - .6, .8), GOLD, .9, 1.6); G(c, FR[0], FR[1], 60, GOLD, .3 * ap(t, tyl - .6, .8)); tag(c, 'MINUS YELLOW', FR[0] + 190, FR[1] + 4, ap(t, tyl - .2, .6) * .8, GOLD);
  pulses(c, PL, t, { n: 3, sp: .3, col: WH, a: .7 * lq, r: 6 }); pulses(c, PR, t, { n: 3, sp: .3, col: WH, a: .7 * rq, r: 6, ph: .4 });
  dress(c, LD[0], LD[1], 1, ap(t, twh - 1, 1.2), WH, '255,190,90', 1, { bA: .8, bB: .55, line: GOLD });
  dress(c, RD[0], RD[1], 1, ap(t, tbl - 1, 1.2), BLUE, DK, 1, { bA: .55, bB: .35, line: BLUE });
  const eq = ap(t, tpx - .4, .8); gl(c, [[LD[0] + 130, LD[1]], [RD[0] - 130, RD[1]]], eq, DIM, 1, .4); tag(c, 'SAME PIXELS', 960, LD[1] - 16, eq * .7); tag(c, '2 GUESSES', 960, LD[1] + 44, ap(t, tgs - .3, .6) * .8, GOLD);
};
SC.e7_4 = (c, t, D) => {
  const tth = w('thirteen', 0, 5), trs = w('risers', 0, 8.5), tdy = w('daylight', 0, 12), tow = w('owls', 0, 17.5), thi = w('history', 0, 21), tch = w('chose', 0, 24.5), tsw = w('switch', 0, 26.5);
  const L = [560, 400], Rr = [1360, 400], lq = ap(t, .2, 1.2), rise = io(t, .4, 4), rq = ap(t, Math.min(tow, 5) - 2.4, 1.2);
  tag(c, '13,000+', 960, 205, ap(t, tth - .2, .6) * .85, GOLD);
  gl(c, [[L[0] - 220, L[1] + 60], [L[0] + 220, L[1] + 60]], lq, DIM, 1.2, .6); glyph(c, 'sun', L[0], L[1] + 60 - 110 * rise, .85, lq, GOLD, 1.5); G(c, L[0], L[1] + 60 - 110 * rise, 150, GOLD, .22 * lq * ap(t, tdy - .4, 1)); tag(c, 'LARKS', L[0], L[1] + 110, ap(t, trs - .2, .6) * .6);
  gl(c, [[Rr[0] - 220, Rr[1] + 60], [Rr[0] + 220, Rr[1] + 60]], rq, DIM, 1.2, .6); glyph(c, 'moon', Rr[0], Rr[1] - 50, .8, rq, '150,180,255', 1.5); for (let k = 0; k < 8; k++) { const R = rng(k + 5); star(c, Rr[0] - 200 + R() * 400, Rr[1] - 150 + R() * 150, rq * (.5 + .5 * Math.sin(t * 2 + k)), 2); } tag(c, 'OWLS', Rr[0], Rr[1] + 110, ap(t, tow - .2, .6) * .6);
  for (let k = 0; k < 40; k++) { const col = k % 10, row = k / 10 | 0; for (const [C0, gn, t0] of [[L, 26, trs], [Rr, 14, tow]]) { const isG = ((k * 7) % 40) < gn; star(c, C0[0] - 180 + col * 40, C0[1] + 190 + row * 40, ap(t, t0 + .4 + k * .03, .5) * .95 * (.75 + .25 * Math.sin(t * 1.7 + k)), 3.2, isG ? '255,205,120' : '110,150,255'); } }
  glyph(c, 'gauge', 960, 470, .8, ap(t, thi - .6, .8), WARM, 1.5, .9); tag(c, 'TUNED', 960, 570, ap(t, thi, .6) * .6);
  const sq = ap(t, tch - .5, .8), tr = .35 * Math.pow(Math.sin(t * 2.2), 2) * ap(t, tsw - .6, .6); frameRect(c, 960, 740, 120, 46, sq, DIM, .8, 1.4); G(c, 930 + 60 * tr, 740, 18, WARM, .9 * sq); ring(c, 930 + 60 * tr, 740, 15, sq, WARM, .9, 1.4);
};
