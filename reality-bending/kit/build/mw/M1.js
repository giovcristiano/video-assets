// COLD OPEN (e0), I THE EXPERIMENT (e1), II THE CAT (e2)

// ---------- COLD OPEN
SC.e0_1 = (c, t, D) => {
  const O = [960, 560], tn = w('never', 0, 2.2), ta = w('another', 0, 4.2), tl = w('left', 0, 5.8), tc = w('comments', 0, 8.2);
  const T = [[560, 330, tn], [1360, 330, ta], [960, 820, tc]];
  T.forEach(([x, y, t0], i) => {
    const g = io(t, t0 - .5, 1.5); if (g <= 0) return;
    const path = bez(O, [O[0] + (x - O[0]) * .1, lerp(O[1], y, .55)], [lerp(O[0], x, .7), y + (i === 2 ? -60 : 50)], [x, y], 36), cum = cumLen(path);
    gl(c, path, g, DIM, 1, .4, cum); const q = pointAt(path, g, cum);
    let qx = q[0], qa = .6;
    if (i === 1) { const lv = io(t, tl, 2.6); qx += 260 * lv; qa *= 1 - lv; if (lv > 0) gl(c, [[x, y], [qx, y]], 1, DIM, 1, .25 * (1 - lv)); }
    node(c, qx, q[1], qa, .55, '200,215,255');
    if (i === 0) glyph(c, 'play', x, y - 120, .55, ap(t, t0 + .4, .8), DIM, 1.4, .6);
    if (i === 2) { glyph(c, 'page', x + 120, y - 10, .6, ap(t, t0 + .3, .8), ICE, 1.3, .8); for (let k = 0; k < 3; k++) gl(c, [[x + 175, y - 30 + k * 18], [x + 175 + 60 + 30 * Math.sin(k * 2.3), y - 30 + k * 18]], ap(t, t0 + .8 + k * .25, .5), DIM, 1, .4); }
  });
  node(c, O[0], O[1] + 5 * Math.sin(t * 1.5), ap(t, 0, .6));
};
SC.e0_2 = (c, t, D) => {
  const tm = w('manifestation', 0, .8), td = w('meditation', 0, 2.2), tt = w('theory', 0, 4.6), tp = w('physicists', 0, 6.8);
  const out = ap(t, tt - .2, .9);
  glyph(c, 'swirl', 720, 520, 1, ap(t, tm - .3, .8), VIO, 1.4, .7 * (1 - out)); glyph(c, 'cross', 720, 520, .9, ap(t, tm + .6, .4), RED, 1.4, .45 * (1 - out));
  glyph(c, 'moon', 1200, 520, .9, ap(t, td - .3, .8), VIO, 1.4, .7 * (1 - out)); glyph(c, 'cross', 1200, 520, .9, ap(t, td + .6, .4), RED, 1.4, .45 * (1 - out));
  const g = io(t, tt - .9, 1.6);
  if (g > 0) { const f = x => 150 * g * (pk(x, 960, 150) * Math.cos((x - 960) / 26 - t * 2)); gl(c, psiPts(560, 1360, 540, f), g, GOLD, 1.8, .9); G(c, 960, 540, 140, WARM, .25 * g); }
  for (let k = 0; k < 14; k++) { const an = -Math.PI / 2 + k * TAU / 14 + t * .05, p = ap(t, tp + k * .06, .5); glyph(c, 'person', 960 + Math.cos(an) * 360, 540 + Math.sin(an) * 280, .32, p, k % 3 ? ICE : WARM, 1.2, .55 * p); }
};
SC.e0_3 = (c, t, D) => {
  const t5 = w('1950s', 0, .8), tev = w('everett', 0, 3.2), teq = w('equation', 0, 5.4), tr = w('right', 0, 9), th = w('happens', 0, 12);
  tag(c, '1950s', 960, 230, ap(t, t5 - .2, .6) * (1 - ap(t, teq, .8)) * .8);
  glyph(c, 'person', 560, 560, .9, ap(t, tev - .4, .9), WARM, 1.5, 1); tag(c, 'EVERETT', 560, 680, ap(t, tev, .6) * .6);
  gl(c, [[640, 540], [760, 540]], ap(t, teq - .2, .6), DIM, 1, .35);
  const g = io(t, teq - .3, 1.4), lit = io(t, tr - .3, 1.2), bl = ap(t, th - .3, 1);
  const f = x => 110 * g * (pk(x, 960, 60) * .9 + pk(x, 1140, 50) * .7 + pk(x, 1310, 45) * .55) * Math.cos((x - 960) / 22 - t * 1.6);
  gl(c, psiPts(800, 1440, 540, f), g, lit > 0 ? GOLD : ICE, 1.6, .5 + .4 * lit);
  [[960, .9], [1140, .7], [1310, .55]].forEach(([x, h], i) => { star(c, x, 540 - 120 * h, bl * (.7 + .3 * Math.sin(t * 3 + i)), 3.5, WARM); if (bl > 0) G(c, x, 540 - 120 * h, 70, WARM, .4 * bl); });
};
SC.e0_4 = (c, t, D) => {
  const tp = w('picks', 0, 1.6), tb = w('branches', 0, 2.6), tw = w('world', 0, 6.2), ty = w('you', 0, 9);
  const tr = treeGen(41, [320, 560], 210, 5, [1600, 520]);
  const g0 = tb - .4; drawTree(c, tr, Math.max(0, t - g0) * 1.1, 1, .9, 0);
  node(c, 320, 560 + 4 * Math.sin(t * 1.4), ap(t, 0, .6));
  ring(c, 320, 560, 60 + 10 * Math.sin(t * 2), ap(t, tp - .2, .6) * (1 - ap(t, tb - .2, .5)), RED, .5, 1.2);
  tr.leaves.forEach((l, i) => { const q = l.pts[l.pts.length - 1], p = ap(t, tw + i * .02, .6); if (p > 0) ring(c, q[0], q[1], 9, p, '190,140,255', .6, 1); if (i % 5 === 2) node(c, q[0], q[1], ap(t, ty + i * .01, .8) * .8, .35); });
};
SC.e0_5 = (c, t, D) => {
  const td = w('dismissed', 0, .6), tw = w('walked', 0, 1.8), t82 = w('1982', 0, 4.4), tt = w('today', 0, 7.4);
  const drift = io(t, tw - .2, 4), x = lerp(760, 1180, drift), y = lerp(540, 470, drift), fade = 1 - .7 * ap(t, t82, 1.4);
  gl(c, [[760, 540], [x, y]], drift, DIM, 1, .25);
  star(c, x, y, fade * ap(t, 0, .6), 4, WARM); G(c, x, y, 80, WARM, .3 * fade);
  for (let k = 0; k < 6; k++) { const p = ap(t, td + k * .1, .5); ring(c, 760, 540, 60 + k * 28, p * (1 - ap(t, tw, 1)), DIM, .35, 1); }
  tag(c, '1982', x, y + 80, ap(t, t82 - .1, .6) * (1 - ap(t, tt - .5, .6)) * .8);
  const g = io(t, tt - .3, 2.4);
  if (g > 0) { mandala(c, 960, 520, 70, t, g, .8 * g, GOLD, 1); G(c, 960, 520, 220, WARM, .2 * g); for (let k = 0; k < 18; k++) { const an = k * TAU / 18 + t * .1; star(c, 960 + Math.cos(an) * (260 + 30 * Math.sin(k)), 520 + Math.sin(an) * (220 + 20 * Math.cos(k)), ap(t, tt + k * .05, .5) * .7, 2, '200,215,255'); } }
};
SC.e0_6 = (c, t, D) => {
  const te = w('experiment', 0, 2.6), tc = w('cat', 0, 4), tm = w('man', 0, 4.8), tb = w('branches', 0, 5.6), tv = w('version', 0, 8.4), ti = w('into', 0, 11);
  const X = [480, 800, 1120, 1440], Y = 440, ts = [te, tc, tm, tb];
  gl(c, [[X[0], Y], [X[3], Y]], io(t, te - .2, tb - te + .8), DIM, 1, .3);
  ts.forEach((t0, i) => { const p = ap(t, t0 - .25, .7), x = X[i], y = Y + 6 * Math.sin(t * 1.3 + i);
    if (i === 0) { slitWall(c, p, .9, { x: x - 30, gap: 44, sw: 14, cy: Y, h: 80, wd: 1.6 }); for (let k = 0; k < 5; k++) gl(c, [[x + 20, Y - 60 + k * 30], [x + 60, Y - 60 + k * 30]], p, GOLD, 1.2, .55); }
    if (i === 1) glyph(c, 'cat', x, y, .75, p, WARM, 1.4);
    if (i === 2) glyph(c, 'person', x, y, .9, p, ICE, 1.4);
    if (i === 3) { const tr = treeGen(5, [x - 70, Y], 50, 3, [x + 70, Y]); drawTree(c, tr, Math.max(0, t - t0 + .25) * 2, 1, .9, 0); }
    star(c, x, Y + 120, p * .6, 2, GOLD);
  });
  const pv = ap(t, tv - .3, .8), p0 = ap(t, 0, .8); node(c, 960, 720, Math.max(pv, .45 * p0), .9); gl(c, [[X[0], Y + 120], [X[3], Y + 120]], p0, DIM, 1, .25 * (1 - pv)); X.forEach((x, i) => gl(c, [[x, Y + 120], [960, 700]], pv, GOLD, 1, .25));
  if (t > ti - .4) G(c, 960, 720, 260 * io(t, ti - .4, 1.2), WARM, .3 * (1 - ap(t, ti + .8, .8)));
};

// ---------- I. THE EXPERIMENT
SC.e1_1 = (c, t, D) => {
  const tw = w('wall', 0, .6), ts = w('screen', 0, 2.6), tf = w('fire', 0, 3.8), td = w('dot', 0, 9);
  slitWall(c, ap(t, tw - .2, 1), 1); screenLine(c, ap(t, ts - .2, 1));
  const p0 = ap(t, tf - .4, .6); G(c, SL.src, 540, 40, ICE, .6 * p0); ring(c, SL.src, 540, 22, p0, ICE, .6, 1.2);
  const D0 = dotSet('wave'); let hits = 0;
  for (let k = 0; k < 12; k++) {
    const t0 = tf + .3 + k * .62, u = (t - t0) / 1.05; if (u < 0) continue;
    const tgt = D0[k]; if (u >= 1) { hits++; continue; }
    const yy = u < .42 ? 540 + (k % 2 ? -1 : 1) * SL.gap / 2 * (u / .42) : lerp(540 + (k % 2 ? -1 : 1) * SL.gap / 2, tgt[1], (u - .42) / .58);
    const xx = lerp(SL.src, SL.scr, u); star(c, xx, yy, .9, 2.4, WARM);
  }
  drawDots(c, SL.scr, 'wave', hits, 1);
  if (t > td - .3 && hits > 0) G(c, SL.scr + D0[hits - 1][0], D0[hits - 1][1], 30, WARM, .6 * (1 - ap(t, td + .4, .6)));
};
SC.e1_2 = (c, t, D) => {
  const tx = w('expect', 0, .5), tn = w('not', 0, 2.8), te = w('enough', 0, 4.4), tp = w('pattern', 0, 7.2), tr = w('ripples', 0, 10);
  slitWall(c, 1, 1); screenLine(c, 1);
  const ex = ap(t, tx, .8) * (1 - ap(t, tn + .5, 1));
  for (const yc of [470, 610]) { const pts = []; for (let y = 380; y <= 700; y += 8) pts.push([SL.scr + 30 + 70 * Math.exp(-Math.pow((y - yc) / 38, 2)), y]); gl(c, pts, ex, DIM, 1.2, .7); }
  const n = 14 + 880 * E.inOut(inv(te - .3, tp + .8, t));
  drawDots(c, SL.scr, 'wave', n, 1);
  const pb = ap(t, tp - .2, 1); if (pb > 0) { const pts = []; for (let y = 240; y <= 840; y += 4) pts.push([SL.scr + 40 + 110 * Math.pow(Math.cos((y - 540) / 30), 2) * Math.exp(-Math.pow((y - 540) / 190, 2)), y]); gl(c, pts, pb, GOLD, 1.3, .8); }
  const rp = ap(t, tr - .4, 1); ripples(c, SL.x, 540 - SL.gap / 2, t, rp, { maxR: 560 }); ripples(c, SL.x, 540 + SL.gap / 2, t + .4, rp, { maxR: 560 });
  ripples(c, SL.src, 540, t, rp * .7, { maxR: 440, col: DIM });
};
SC.e1_3 = (c, t, D) => {
  const to = w('one', 0, .8), ti = w('itself', 0, 4.6), tb = w('both', 0, 8);
  slitWall(c, 1, 1); screenLine(c, 1); drawDots(c, SL.scr, 'wave', 900, .35);
  const cyc = 2.8, k = Math.floor(Math.max(0, t - to) / cyc), u = ((Math.max(0, t - to)) % cyc) / cyc, lit = ap(t, tb - .3, 1);
  if (t > to - .2) {
    const y1 = 540 - SL.gap / 2, y2 = 540 + SL.gap / 2, tgt = dotSet('wave')[(k * 37) % 900];
    if (u < .45) { const x = lerp(SL.src, SL.x, u / .45); G(c, x, 540, 34 + 60 * (u / .45), ICE, .5); ring(c, x, 540, 14 + 60 * (u / .45), 1, ICE, .5, 1); }
    else { const v = (u - .45) / .55, x = lerp(SL.x, SL.scr, v);
      for (const yy of [y1, y2]) { const pts = linePts([SL.x, yy], [x, lerp(yy, tgt[1], v)], 10); gl(c, pts, 1, lit > 0 ? GOLD : ICE, 1.6, .5 + .4 * lit); }
      if (v > .95) star(c, SL.scr + tgt[0], tgt[1], 1, 3, WARM); }
  }
  const ip = ap(t, ti - .3, .8) * (1 - ap(t, tb + 2, 1)); if (ip > 0) { ring(c, SL.x + 160, 540, 120, ip, VIO, .5, 1.2); ring(c, SL.x + 160, 540, 136, ip, VIO, .3, 1); }
};
SC.e1_4 = (c, t, D) => {
  const td = w('detector', 0, 2), tv = w('vanished', 0, 6.2), tc = w('clumps', 0, 7.6), tp = w('particles', 0, 9);
  slitWall(c, 1, 1); screenLine(c, 1);
  const pd = ap(t, td - .3, .8); for (const yy of [540 - SL.gap / 2, 540 + SL.gap / 2]) { glyph(c, 'lens', SL.x - 70, yy, .32, pd, GOLD, 1.4); G(c, SL.x - 70, yy, 30, WARM, .4 * pd * (.6 + .4 * Math.sin(t * 5))); }
  const van = io(t, tv - .3, 1.2); drawDots(c, SL.scr, 'wave', 900, 1 - van);
  const cl = 900 * E.inOut(inv(tv, tc + 1.2, t)); drawDots(c, SL.scr, 'clumps', cl, 1, ICE, 17);
  const pp = ap(t, tp - .3, .8); for (const yc of [470, 610]) ring(c, SL.scr, yc, 50, pp, ICE, .45, 1.2);
};
SC.e1_5 = (c, t, D) => {
  const tk = w('knows', 0, 1.6), tdo = w("doesn't", 0, 3.4), ti = w('interaction', 0, 7.8), tph = w('photon', 0, 11.4), tin = w('information', 0, 13.8);
  const eyeA = 1 - ap(t, ti + .3, .9);
  glyph(c, 'eye', 960, 520, 1.3, ap(t, 0, 1), ICE, 1.6, eyeA * (.45 + .55 * ap(t, tk - .4, .8))); glyph(c, 'cross', 960, 520, 1.4, ap(t, tdo - .2, .5), RED, 1.5, .55 * eyeA);
  const g = ap(t, ti - .7, .8); if (g <= 0) return;
  const ex = lerp(560, 1360, clamp((t - ti + .4) / 6)), ey = 540; gl(c, [[560, 540], [ex, ey]], g, ICE, 1.2, .5); star(c, ex, ey, g, 3.2, WARM);
  const hitT = tph - .2, hx = lerp(560, 1360, clamp((hitT - ti + .4) / 6));
  const phU = clamp((t - (hitT - 1.2)) / 1.2), pts = []; for (let i = 0; i <= 40; i++) { const v = i / 40 * phU; pts.push([lerp(hx - 380, hx, v), lerp(240, ey, v) + 14 * Math.sin(v * 40)]); } if (phU > 0) gl(c, pts, 1, GOLD, 1.2, .8 * (1 - ap(t, hitT + 1.2, .8)));
  if (t > hitT) { const v = t - hitT; for (let k = 0; k < 4; k++) { const r = (v * 220 + k * 140) % 900; ring(c, hx, ey, r, 1, GOLD, .45 * (1 - r / 900) * ap(t, tin - .5, 1.5 + 0) + .25 * (1 - r / 900), 1.1); } }
};
SC.e1_6 = (c, t, D) => {
  const tw = w('function', 0, 1.2), te = w('every', 0, 2.4), twt = w('weight', 0, 4.4), tc = w('changes', 0, 5.6), teq = w('equation', 0, 8);
  const g = io(t, 0, Math.max(1.6, tw)), H = [.9, .55, 1, .4, .7], X = [600, 780, 960, 1140, 1320];
  const f = x => 150 * g * X.reduce((s, cx, i) => s + H[i] * pk(x, cx + 20 * Math.sin(t * .6 + i), 55), 0) * Math.cos((x - 960) / 18 - (t > tc ? (t - tc) * 3 : 0));
  gl(c, psiPts(460, 1460, 500, f, 220), g, ICE, 1.5, .85);
  X.forEach((x, i) => { const p = ap(t, te + i * .15, .6); star(c, x, 500 - 150 * H[i] * g, p * .8, 2.6, WARM); const pb = io(t, twt - .2 + i * .1, .8); gl(c, [[x, 800], [x, 800 - 160 * H[i] * pb]], pb, GOLD, 3, .7); });
  gl(c, [[520, 800], [1400, 800]], ap(t, twt - .4, .8), DIM, 1, .4);
  const pe = ap(t, teq - .3, 1); if (pe > 0) { ring(c, 960, 500, 330, pe, GOLD, .25, 1, t * .2); ring(c, 960, 500, 346, pe, GOLD, .15, 1, -t * .15); }
};
SC.e1_7 = (c, t, D) => {
  const tm = w('measure', 0, 1.4), ts = w('smear', 0, 3), tr = w('result', 0, 4.8), tdi = w('disappears', 0, 11.6), tco = w('collapse', 0, 13.6);
  const cg = io(t, tdi - .5, 1.3), sg = lerp(230, 14, cg), hgt = lerp(150, 300, cg);
  const f = x => hgt * pk(x, 1060, sg) * (cg > .5 ? 1 : (.75 + .25 * Math.cos((x - 960) / 20 - t * 2)));
  gl(c, psiPts(460, 1460, 640, f, 260), ap(t, ts - .5, 1), cg > .6 ? GOLD : ICE, 1.6, .9);
  gl(c, [[460, 640], [1460, 640]], ap(t, 0, 1), DIM, 1, .3);
  const pr = ap(t, tr - .2, .5); star(c, 1060, 780, pr, 4, WARM); if (pr > 0) G(c, 1060, 780, 50, WARM, .5 * pr);
  glyph(c, 'lens', 760, 780, .45, ap(t, tm - .3, .8), ICE, 1.3, .7);
  if (t > tco - .3) { const u = clamp((t - tco + .3) / 1.2); ring(c, 1060, 640 - hgt * .5, 20 + 200 * u, 1, GOLD, .7 * (1 - u), 1.4); }
};
SC.e1_8 = (c, t, D) => {
  const tn = w('nothing', 0, 2.4), tm = w('maths', 0, 5), tb = w('bolted', 0, 6.6), to = w('outside', 0, 7.6), tw = w('see', 0, 11);
  const p = ap(t, 0, 1.2); ring(c, 960, 540, 230, p, ICE, .6, 1.5, t * .3);
  for (let k = 0; k < 3; k++) { const an = t * (.5 + k * .2) + k * 2.1, r = 230; star(c, 960 + Math.cos(an) * r, 540 + Math.sin(an) * r, p * .9, 3, WARM); }
  const f = x => 60 * Math.sin((x - 960) / 40 - t * 1.5) * pk(x, 960, 180); gl(c, psiPts(760, 1160, 540, f), p * (1 - ap(t, tn - .2, 1) * .5), ICE, 1.2, .6);
  const sl = io(t, tb - .5, 1.4), bx = lerp(1700, 1190, sl);
  if (sl > 0) { frameRect(c, bx, 540, 120, 170, 1, GOLD, .9, 1.8); glyph(c, 'bolt', bx, 540, .7, sl, GOLD, 1.5); gl(c, [[bx - 60, 540], [1190 - 60 + (bx - 1190), 540]], 1, GOLD, 1, .2 * sl); }
  if (t > tb + .9) { const u = clamp((t - tb - .9) / .9); ring(c, 1190 - 60, 540, 10 + 60 * u, 1, GOLD, .6 * (1 - u), 1.2); }
  if (t > to) { gl(c, [[1340, 300], [1560, 200]], ap(t, to, .6), DIM, 1, .3); gl(c, [[1340, 780], [1560, 880]], ap(t, to, .6), DIM, 1, .3); }
};

// ---------- II. THE CAT
SC.e2_1 = (c, t, D) => {
  const t35 = w('1935', 0, .4), ts = w('schrodinger', 0, 1.6), tr = w('ridiculous', 0, 3.4);
  tag(c, '1935', 960, 250, ap(t, t35 - .1, .6) * .85);
  glyph(c, 'person', 700, 560, 1, ap(t, ts - .4, .9), WARM, 1.5); tag(c, 'SCHRÖDINGER', 700, 690, ap(t, ts, .6) * .6);
  box3d(c, 1160, 560, 220, io(t, tr - 1, 2), ICE, .9);
  if (t > tr - .2) glyph(c, 'q', 1160 + 46, 560 - 40, .6, ap(t, tr - .2, .6), GOLD, 1.5, .7);
};
SC.e2_2 = (c, t, D) => {
  const tc = w('cat', 0, .6), ta = w('atom', 0, 3.4), th = w('hour', 0, 5), td = w('detector', 0, 8.6), thm = w('hammer', 0, 9.6), tv = w('vial', 0, 10.6), tdi = w('dies', 0, 12.4);
  box3d(c, 960, 560, 560, ap(t, 0, 1.2), ICE, .6);
  const S = [[760, 620, 'atom', ta, ICE], [880, 450, 'gauge', td, ICE], [1000, 620, 'hammer', thm, ICE], [1060, 450, 'flask', tv, VIO]];
  glyph(c, 'cat', 1150, 600, .95, ap(t, tc - .3, .9), WARM, 1.5);
  S.forEach(([x, y, g, t0, col], i) => { const p = ap(t, t0 - .3, .7);
    if (g === 'hammer') { const an = -.9 + .9 * io(t, thm, .4) * (t < tdi ? 1 : 1); gl(c, [[x, y + 50], [x + Math.sin(an) * 80, y + 50 - Math.cos(an) * 80]], p, ICE, 2, .9); gl(c, [[x + Math.sin(an) * 80 - 18, y + 50 - Math.cos(an) * 80], [x + Math.sin(an) * 80 + 18, y + 50 - Math.cos(an) * 80]], p, ICE, 3, .9); }
    else glyph(c, g, x, y, g === 'atom' ? .7 : .55, p, col, 1.4);
    if (i < 3) { const nx = S[i + 1]; gl(c, [[x, y], [nx[0], nx[1]]], ap(t, S[i + 1][3] - .1, .5), GOLD, 1, .3); } });
  const hg = ap(t, th - .3, .7) * (1 - ap(t, td - .5, .6)); glyph(c, 'hourglass', 960, 260, .45, hg, GOLD, 1.3, .8);
  if (t > tdi - .2) ring(c, 1150, 600, 120, ap(t, tdi - .2, .6), RED, .35 * (1 - ap(t, tdi + 1, 1)), 1.2);
};
SC.e2_3 = (c, t, D) => {
  const ts = w('superposition', 0, 1.6), tde = w('decayed', 0, 2.8), tdt = w('detector', 0, 6.4), tpo = w('poison', 0, 8), tct = w('cat', 0, 9.4), tch = w('chain', 0, 13), tal = w('alive', 0, 16);
  const X = [520, 820, 1110, 1400], ts0 = [ts, tdt, tpo, tct], G0 = ['atom', 'gauge', 'flask', 'cat'];
  gl(c, [[X[0], 540], [X[3], 540]], io(t, 0, 2), DIM, 1, .25);
  X.forEach((x, i) => { const p = ap(t, (i ? ts0[i] : ts) - .3, .7), sp = io(t, (i ? ts0[i] : tde) - .1, 1.2) * (i === 3 ? (1 - ap(t, tal - .4, 1)) : 1);
    const hide = i === 3 ? 1 - ap(t, tal - .5, .5) : 1; for (const k of [0, 1]) { const dy = (k ? 1 : -1) * 70 * sp, a = sp > 0 ? ghostA(t, k) : 1; glyph(c, G0[i], x, 540 + dy, i === 3 ? .8 : .6, p, k ? ICE : WARM, 1.4, hide * a * (sp > 0 ? .8 : 1) * (k && sp <= 0 ? 0 : 1)); } });
  const pa = ap(t, tal - .3, 1); if (pa > 0) { box3d(c, 1400, 560, 300, pa, DIM, .5); glyph(c, 'cat', 1335, 545, .8, pa, WARM, 1.5, ghostA(t, 0)); glyph(c, 'cat', 1475, 620, .8, pa, ICE, 1.5, .8 * ghostA(t, 1), Math.PI / 2); G(c, 1400, 560, 160, VIO, .15 * pa); }
  if (t > tch - .3) gl(c, [[X[0], 540], [X[3], 540]], ap(t, tch - .3, 1.2), GOLD, 1.4, .5);
};
SC.e2_4 = (c, t, D) => {
  const tb = w('both', 0, 1.6), ta = w('atom', 0, 4.6), tc = w('cat', 1, 5.4), tw = w('where', 0, 10.4), twy = w('why', 0, 11.4);
  const A = [440, 560], B = [1480, 560];
  gl(c, [A, B], io(t, ta - .6, 1.4), DIM, 1, .4);
  glyph(c, 'atom', A[0], A[1], .7, ap(t, ta - .4, .7), ICE, 1.4); glyph(c, 'cat', B[0], B[1], .95, ap(t, tc - .4, .7), WARM, 1.5);
  const mids = [['molecule', 700, .45], ['circle', 960, .35], ['person', 1220, .55]]; mids.forEach(([g, x, s], i) => glyph(c, g, x, 560, s, ap(t, ta + .5 + i * .3, .7), DIM, 1.2, .5));
  const qx = 960 + 300 * Math.sin((t - tw) * 1.1) * ap(t, tw - .5, 1);
  if (t > tw - .6) { gl(c, [[qx, 400], [qx, 720]], ap(t, tw - .6, .6), GOLD, 1.2, .7); glyph(c, 'q', qx, 330, .55, ap(t, twy - .3, .6), GOLD, 1.4); }
  const bx = ap(t, 0, .8) * (1 - ap(t, ta - .8, .6)), bp = ap(t, tb - .3, .7) * bx; box3d(c, 960, 560, 300, bx, DIM, .55); glyph(c, 'cat', bp > 0 ? lerp(960, 895, bp) : 960, 545, .8, bx, WARM, 1.4, bp > 0 ? .7 * ghostA(t, 0) + .3 * (1 - bp) : .9); glyph(c, 'cat', 1035, 620, .8, bp, ICE, 1.4, .6 * ghostA(t, 1), Math.PI / 2);
};
SC.e2_5 = (c, t, D) => {
  const tm = w('measurement', 0, 1.4), tbo = w('bohr', 0, 4.8), the = w('heisenberg', 0, 5.8), t20 = w('1920s', 0, 7), tco = w('copenhagen', 0, 8.4), ta = w('ask', 0, 11.2), to = w('odds', 0, 14.6);
  const L = 1 - ap(t, ta - .6, .8), pre = ap(t, 0, .8) * (1 - ap(t, tbo - .8, .8));
  gl(c, [[520, 540], [1400, 540]], pre, DIM, 1, .35); glyph(c, 'atom', 520, 540, .5, pre, ICE, 1.2); glyph(c, 'cat', 1400, 540, .7, pre, WARM, 1.3); glyph(c, 'q', 960 + 200 * Math.sin(t * .9), 470, .5, pre, GOLD, 1.3, .8); glyph(c, 'lens', 960, 640, .4, ap(t, tm - .3, .6) * pre, ICE, 1.2, .7);
  glyph(c, 'person', 640, 540, .9, ap(t, tbo - .4, .8), ICE, 1.4, L); tag(c, 'BOHR', 640, 660, ap(t, tbo, .6) * .6 * L);
  glyph(c, 'person', 860, 540, .9, ap(t, the - .4, .8), ICE, 1.4, L); tag(c, 'HEISENBERG', 860, 660, ap(t, the, .6) * .6 * L);
  tag(c, '1920s', 750, 300, ap(t, t20 - .2, .6) * .8 * L);
  for (let k = 0; k < 9; k++) star(c, 1180 + (k % 3) * 70, 470 + Math.floor(k / 3) * 60, ap(t, tco + k * .05, .5) * .7 * L, 2.2, WARM);
  const dp = ap(t, ta - .5, .8); glyph(c, 'door', 960, 540, 1.6, dp, GOLD, 1.6); G(c, 960, 640, 120, WARM, .15 * dp * (1 - io(t, ta + .3, 1.2)));
  const pb = ap(t, to - .3, .8); [.7, .3].forEach((h, i) => { const x = 1360 + i * 70; gl(c, [[x, 720], [x, 720 - 220 * h * io(t, to - .2 + i * .2, .8)]], pb, i ? ICE : GOLD, 6, .7); }); gl(c, [[1320, 720], [1470, 720]], pb, DIM, 1, .4);
};
SC.e2_6 = (c, t, D) => {
  const tw = w('worked', 0, .6), tl = w('lasers', 0, 3.2), tt = w('transistors', 0, 4), tmr = w('mri', 0, 5.2), tph = w('phone', 0, 7.4), tc = w('calculate', 0, 11);
  const X = [480, 800, 1120, 1440], Y = 520, ts = [tl, tt, tmr, tph];
  ts.forEach((t0, i) => { const p = ap(t, t0 - .3, .7), x = X[i];
    if (i === 0) { ring(c, x - 50, Y, 16, p, GOLD, .8, 1.4); gl(c, [[x - 30, Y], [x + 90, Y]], p, RED, 2.2, .9); G(c, x + 90, Y, 30, RED, .5 * p); }
    if (i === 1) glyph(c, 'chip', x, Y, .7, p, ICE, 1.4);
    if (i === 2) { ring(c, x, Y, 70, p, ICE, .8, 2); ring(c, x, Y, 46, p, ICE, .5, 1.2); glyph(c, 'person', x, Y + 10, .45, p, WARM, 1.2); }
    if (i === 3) glyph(c, 'phone', x, Y, .9, p, ICE, 1.4);
    if (i < 3) gl(c, [[x + 110, Y], [X[i + 1] - 110, Y]], ap(t, ts[i + 1] - .2, .6), GOLD, 1, .3); });
  const pw = ap(t, tw - .3, .8); ring(c, 960, Y, 460, pw * .999, GOLD, .12, 1, t * .1);
  const pc = ap(t, tc - .5, 1); for (let k = 0; k < 24; k++) { const an = k * TAU / 24 - t * .2; star(c, 960 + Math.cos(an) * 520, Y + Math.sin(an) * 300, pc * .6, 1.8, '200,215,255'); }
};
SC.e2_7 = (c, t, D) => {
  const tw = w('worrying', 0, 1.4), ta = w('answer', 0, 3.6), td = w('door', 0, 4.8), ts = w('sign', 0, 5.6);
  const pd = ap(t, 0, 1.2); glyph(c, 'door', 960, 520, 2.4, pd, GOLD, 1.8);
  for (let k = 0; k < 6; k++) { const x = 960 - 100 + k * 40; gl(c, [[x, 690], [x + (k - 2.5) * 30, 820]], pd, WARM, 1, .18 + .08 * Math.sin(t * 2 + k)); }
  G(c, 960, 690, 200, WARM, .18 * pd);
  const sp = ap(t, ts - .4, .8); if (sp > 0) { const sw = .08 * Math.sin(t * 1.6); c.save(); c.translate(960, 420); c.rotate(sw); gl(c, [[-30, 0], [0, -40], [30, 0]], sp, ICE, 1, .6); frameRect(c, 0, 40, 160, 80, sp, ICE, .9, 1.5); c.restore(); }
  for (let k = 0; k < 3; k++) { const p = ap(t, tw - .3 + k * .15, .6); glyph(c, 'person', 560 + k * 60, 640, .4, p, ICE, 1.1, .5 * (1 - ap(t, ts + 1, 1) * .5)); }
};
