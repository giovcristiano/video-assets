// INTRO, TITLE, CARDS, CHAPTER I (space of variants), CHAPTER II (importance)
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
function cardScene(c, t, D, it) {
  const dir = it.n % 2 ? 1 : -1, p = io(t, .05, 1.6);
  mandala(c, 960, 390, 62, t + it.n, p, .85, GOLD, dir); G(c, 960, 390, 70, WARM, .45 * p);
  gold(c, ROMAN[it.n], 960, 412, 64, ap(t, .45, .6), 4);
  gold(c, it.title.toUpperCase(), 960, 760, 58, ap(t, .7, .7), 14);
  serif(c, it.line, 960, 835, ap(t, 1.2, .8) * .95, 40);
}
for (let n = 1; n <= 15; n++) SC['card_c' + n] = cardScene;

SC.title = (c, t, D) => {
  const bend = 230 * io(t, .3, 2.6);
  fabric(c, (x, z) => bend * Math.exp(-(x * x + (z - 80) * (z - 80)) / (2 * 230 * 230)), { cy: 590, base: 200, a: ap(t, 0, .8) });
  const my = 590 + 70 + 60 * io(t, .3, 2.6);
  node(c, 960, my - 40 + 10 * Math.sin(t * 2), ap(t, .1, .6), 1.1);
  gold(c, 'HOW YOU CAN BEND REALITY', 960, 300, 72, ap(t, .4, .9), 12);
  serif(c, '(no, seriously)', 960, 372, ap(t, 1.3, .8), 46);
};

// ---------- INTRO
SC.intro_1 = (c, t, D) => {
  const Y = 560, L = [560, Y], R = [1360, Y], tv = w('version', 0, 1.2), tl = w('life', 0, 3);
  gl(c, [[200, Y], [1720, Y]], io(t, 0, 1.4), DIM, 1.1, .35);
  const tr = bez([560, Y + 170], [900, Y + 170], [1000, Y], [1720, Y], 40); // a second, golden track
  gl(c, [[200, Y + 170], [1720, Y + 170]], io(t, .2, 1.4), DIM, 1, .25);
  gl(c, bez(L, [800, Y - 140], [1120, Y - 140], R, 40), io(t, tv, 1.2), GOLD, 1.2, .5);
  node(c, L[0], L[1], ap(t, 0, .6));
  const pv = ap(t, tv - .1, .7); node(c, R[0], R[1], pv, 1, '255,220,170');
  if (t > tl - .2) for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + t * .25, r = 120 + 22 * Math.sin(i * 2.1); star(c, R[0] + Math.cos(a) * r, R[1] + Math.sin(a) * r * .8, ap(t, tl + i * .08, .5) * .9, 2.2, WARM); }
  for (let k = 0; k < 3; k++) { const ts = w('same', k, 4 + k), p = io(t, ts - .1, .6); ring(c, L[0], L[1], 34 + k * 16, p, ICE, .7); ring(c, R[0], R[1], 34 + k * 16, p, WARM, .7); }
};
SC.intro_2 = (c, t, D) => {
  const td = w('difference', 0, 1), tt = w('trying', 0, 3), tk = w('know', 0, 5.5), tm = w('magnet', 0, 7.5);
  const Lx = 600, Rx = 1320, Y = 540, strain = ap(t, tt - .2, .6) * (1 - ap(t, tk, .8) * .6);
  gl(c, [[960, 260], [960, 820]], io(t, td - .2, .8), ICE, 1, .45);
  // left: pushing against a wall
  for (let k = 0; k < 4; k++) gl(c, circlePts(Lx + 210, Y, 120 + k * 26, 30, Math.PI * .72, Math.PI * 1.28), ap(t, .1 + k * .1, .6), RED, 1.3, .25 + .1 * k);
  const jx = Math.sin(t * 37) * 5 * strain;
  node(c, Lx + 40 * strain + jx, Y + Math.cos(t * 41) * 3 * strain, ap(t, 0, .5), 1, strain > .3 ? '255,170,150' : WARM);
  for (let i = 0; i < 7; i++) { const a = Math.PI + (i - 3) * .28, r0 = 40, r1 = 70 + 18 * Math.sin(t * 9 + i); gl(c, [[Lx + 40 * strain + Math.cos(a) * r0, Y + Math.sin(a) * r0], [Lx + 40 * strain + Math.cos(a) * r1, Y + Math.sin(a) * r1]], strain, RED, 1.2, .6 * strain); }
  // right: gliding
  const pts = []; for (let x = 1080; x <= 1680; x += 12) pts.push([x, Y + 40 * Math.sin(x / 90 - t * 1.6)]); gl(c, pts, io(t, .2, 1), GOLD, 1.6, .7);
  const gx = 1100 + ((t * 70) % 560); node(c, gx, Y + 40 * Math.sin(gx / 90 - t * 1.6) - 22, ap(t, .2, .6), .9, '255,222,170');
  // the fridge magnet, a small wink
  const pm = ap(t, tm - .5, .6) * (1 - ap(t, D - .2, .4));
  if (pm > 0) { const mx = 960, my = 880, U = [[mx - 34, my - 40], [mx - 34, my], ...circlePts(mx, my, 34, 16, Math.PI, 0).slice(1).reverse().map(p => [p[0], 2 * my - p[1]]), [mx + 34, my - 40]]; gl(c, U, pm, '255,150,160', 2.2, .9); for (let k = 1; k <= 3; k++) gl(c, circlePts(mx, my - 40, 34 + k * 14, 20, Math.PI, TAU), pm, ICE, 1, .3 / k); }
};
SC.intro_3 = (c, t, D) => {
  const tb = w('books', 0, 4), ts = w('system', 0, 6), tv = w('vocabulary', 0, 9), off = io(t, tv - .4, .9);
  // five volumes
  for (let i = 0; i < 5; i++) {
    const x = 720 + i * 120, y = 520 - 220 * off, p = ap(t, tb - .4 + i * .12, .7);
    glyph(c, 'book', x, y, 1.1, p, i === 2 ? GOLD : ICE, 1.6, 1 - off);
    if (p > .5) label(c, ROMAN[i + 1], x, y + 10, (p - .5) * 2 * (1 - off), 22, '255,226,170', 2);
    if (i < 4) gl(c, [[x + 30, y - 66 - 10 * Math.sin(i)], [x + 90, y - 66 - 10 * Math.sin(i + 1)]], ap(t, ts - .1 + i * .1, .5) * (1 - off), GOLD, 1.2, .7);
  }
  if (ts > 0) { const pr = ap(t, ts, .8) * (1 - off); ring(c, 960, 520 - 220 * off, 330, pr, GOLD, .25, 1, -Math.PI / 2); }
  const tv0 = w('vadim', 0, 3); label(c, 'VADIM ZELAND', 960, 760 - 200 * off, ap(t, tv0 - .2, .6) * (1 - off), 30, '255,226,170', 12);
  // the strange vocabulary: four stations
  const X = [390, 770, 1150, 1530], Y = 560, cues = [['pendulums', 0], ['space', 0], ['importance', 0], ['outer', 0]], names = ['PENDULUMS', 'SPACE OF VARIANTS', 'IMPORTANCE', 'OUTER INTENTION'];
  cues.forEach(([cw, n], i) => {
    const tc = w(cw, n, tv + 1 + i), p = ap(t, tc - .15, .7); if (p <= 0) return; const x = X[i];
    if (i === 0) pendulum(c, [x, Y - 120], 160, .5 * Math.sin(t * 2.2), p, { r: 10 });
    if (i === 1) lattice(c, t, p, { cx: x, cy: Y, nx: 2, ny: 1, nz: 2, sp: 52, zoff: 900, f: 800 });
    if (i === 2) { const tilt = .25 * Math.sin(t * 1.3); glyph(c, 'tri', x, Y + 60, .45, p, ICE, 1.4); gl(c, [[x - 110 * Math.cos(tilt), Y + 40 - 110 * Math.sin(tilt)], [x + 110 * Math.cos(tilt), Y + 40 + 110 * Math.sin(tilt)]], p, ICE, 1.6); G(c, x - 110 * Math.cos(tilt), Y + 10 - 110 * Math.sin(tilt), 40, WARM, .7 * p); G(c, x + 110 * Math.cos(tilt), Y + 10 + 110 * Math.sin(tilt), 24, ICE, .6 * p); }
    if (i === 3) { node(c, x, Y, p, .6); for (let k = 0; k < 3; k++) ring(c, x, Y, 30 + ((t * 40 + k * 33) % 100), p, GOLD, .7 * (1 - ((t * 40 + k * 33) % 100) / 100)); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; gl(c, [[x + Math.cos(a) * 70, Y + Math.sin(a) * 70], [x + Math.cos(a) * 110, Y + Math.sin(a) * 110]], p, GOLD, 1.2, .6); } }
    label(c, names[i], x, Y + 205, p * .95, 19, '210,222,255', 5);
  });
};
SC.intro_4 = (c, t, D) => {
  const tr = w('reality', 0, .6) - .2, tc = w('cult', 0, 2.5), tb = w('breaking', 0, 6), out = io(t, tb - .3, .8);
  const my = 400 - 120 * out, ms = 1 - .45 * out, s = 'REALITY TRANSURFING';
  mandala(c, 960, my, 80 * ms, t, io(t, 0, 1.8), .9 * (1 - out * .7)); G(c, 960, my, 70 * ms, WARM, .5);
  c.save(); c.font = '600 76px Cinzel'; c.letterSpacing = '12px'; const wd = c.measureText(s).width; c.restore();
  const ta = 1 - out;
  for (let i = 0; i < s.length; i++) { const a = ap(t, tr + i * .06, .5) * ta; if (a <= 0) continue; c.save(); c.font = '600 76px Cinzel'; c.letterSpacing = '12px'; const pre = c.measureText(s.slice(0, i)).width; c.textAlign = 'left'; c.globalCompositeOperation = 'source-over'; c.shadowColor = 'rgba(255,190,110,.9)'; c.shadowBlur = 24 * SCALE; c.fillStyle = `rgba(255,226,170,${a})`; c.fillText(s[i], 960 - wd / 2 + pre + 6, 790); c.restore(); }
  for (let i = 0; i < 24; i++) { const a = i * TAU / 24 + t * .3, p = ap(t, tc + i * .03, .4) * (1 - out * .8); star(c, 960 + Math.cos(a) * 330 * ms, my + Math.sin(a) * 330 * ms, p * .8, 2, ICE); }
  // three promises
  const P1 = [420, 650], P2 = [960, 650], P3 = [1500, 650];
  const t1 = w('together', 0, 9), t2 = w('chase', 0, 11), t3 = w('shift', 0, 15);
  const p1 = ap(t, t1 - .6, .9); if (p1 > 0) lattice(c, t, p1, { cx: P1[0], cy: P1[1], nx: 2, ny: 2, nz: 2, sp: 60, zoff: 1000, f: 800 });
  const p2 = ap(t, t2 - .4, .6); if (p2 > 0) { const u = clamp((t - t2) / 3), sx = P2[0] + 60 + 160 * E.out(u), nx = P2[0] - 150 + 200 * E.out(u); gl(c, [[P2[0] - 200, P2[1]], [P2[0] + 240, P2[1]]], p2, DIM, 1, .4); star(c, sx, P2[1] - 6, p2, 4, WARM); node(c, nx, P2[1], p2, .6); gl(c, [[nx + 20, P2[1]], [sx - 20, P2[1]]], p2, RED, 1, .35 * (1 - u)); }
  const p3 = ap(t, t3 - .5, .6); if (p3 > 0) { const tk = tracksFrom([P3[0] - 200, P3[1]], [[P3[0] + 200, P3[1] - 90], [P3[0] + 200, P3[1]], [P3[0] + 200, P3[1] + 90]]); const gg = io(t, t3 + .5, 1.4); tk.forEach((k, i) => { gl(c, k, p3, DIM, 1.1, .7 * (i === 0 ? 1 - gg : 1)); if (i === 0 && gg > 0) gl(c, k, p3, GOLD, 2, .9 * gg); }); const hop = io(t, t3 + .3, 1.8), u = .3 + .6 * hop, qa = pointAt(tk[1], u), qb = pointAt(tk[0], u), q = lerp2(qa, qb, E.inOut(clamp(hop * 1.2))); node(c, q[0], q[1] - 12 * Math.sin(hop * Math.PI), p3, .55); }
};
function metatron(c, cx, cy, R, p, a = 1, col = GOLD, rot = 0) {
  const C = [[0, 0]]; for (let k = 0; k < 6; k++) { C.push([Math.cos(rot + k * TAU / 6) * R, Math.sin(rot + k * TAU / 6) * R]); C.push([Math.cos(rot + k * TAU / 6) * R * 2, Math.sin(rot + k * TAU / 6) * R * 2]); }
  C.forEach((q, i) => ring(c, cx + q[0], cy + q[1], R * .5, clamp(p * 1.6 - i * .04), col, .55 * a, 1.1));
  let n = 0; const tot = 78; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { n++; gl(c, [[cx + C[i][0], cy + C[i][1]], [cx + C[j][0], cy + C[j][1]]], clamp(p * 2 - .6 - n / tot * .4), col, .9, .35 * a); }
}
SC.intro_5 = (c, t, D) => {
  const tc = w('crystals', 0, .4), tb = w('boards', 0, 1.6), tm = w('model', 0, 2.6), tg = w('get', 0, 3.6);
  const shatter = (x, y, t0, seed) => { const R = rng(seed); for (let i = 0; i < 26; i++) { const a = R() * TAU, sp = 40 + R() * 160, u = Math.max(0, t - t0); star(c, x + Math.cos(a) * sp * u, y + Math.sin(a) * sp * u + 30 * u * u, (1 - clamp(u / 1.4)) * .8, 1.6, ICE); } };
  const k1 = w('no', 1, 1.2); const pc = ap(t, tc - .2, .4) * (1 - ap(t, k1 - .2, .3)); glyph(c, 'crystal', 560, 520, 1.3, pc, '200,180,255', 1.8); if (t > k1 - .2) shatter(560, 520, k1 - .2, 3);
  const pb = ap(t, tb - .5, .4) * (1 - ap(t, tm - .5, .3)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) frameRect(c, 1250 + i * 110, 470 + j * 100, 90, 76, pb, ICE, .8, 1.3); frameRect(c, 1360, 520, 360, 240, pb, ICE, .6, 1.6); if (t > tm - .5) shatter(1360, 520, tm - .5, 5);
  const pm = io(t, tm - .2, 1.6); metatron(c, 960, 540, 105, pm, 1, GOLD, t * .1); G(c, 960, 540, 90, WARM, .45 * pm);
  if (t > tg) ring(c, 960, 540, 60 + (t - tg) * 700, 1, GOLD, .7 * (1 - clamp((t - tg) / 1.2)), 2);
};

// ---------- CHAPTER I — THE SPACE OF VARIANTS
SC.c1_1 = (c, t, D) => {
  const f = 700, camZ = t * 70, cells = [], hl = [['job', 0, -1, 0], ["didn't", 0, 1, 1], ['2am', 0, -1, -1], ['not', 0, 1, 0]];
  const pr = io(t, 0, 2.2), ts = w('shelf', 0, 2);
  for (let zi = 0; zi < 22; zi++) {
    const z = 260 + zi * 150 - (camZ % 150); if (z < 120) continue; const a = clamp(1.6 - z / 2200) * pr;
    for (const side of [-1, 1]) for (let r = -2; r <= 2; r++) {
      const x0 = side * 520, y0 = r * 120, P = (x, y) => [960 + x * f / z, 540 + y * f / z];
      const q = [P(x0, y0 - 50), P(x0, y0 + 50), P(x0 + side * 0.01, y0 + 50)];
      const zz2 = z + 130, Q = (x, y) => [960 + x * f / zz2, 540 + y * f / zz2];
      gl(c, [P(x0, y0 - 50), Q(x0, y0 - 50), Q(x0, y0 + 50), P(x0, y0 + 50), P(x0, y0 - 50)], 1, '150,180,255', .9, a * .55);
      const m = P(x0, y0), mi = Q(x0, y0); if (t > ts) star(c, (m[0] + mi[0]) / 2, (m[1] + mi[1]) / 2, a * ap(t, ts + zi * .03, .4) * .6, 1.5 * f / z / 2, ICE);
    }
  }
  // highlighted lives: placed so they sit ~1100 deep when their cue word lands
  for (const [cw, n, side, r] of hl) {
    const tc = w(cw, n, 5), p = ap(t, tc - .1, .4) * (1 - ap(t, tc + 2.2, .8)); if (p <= 0) continue;
    const zw = Math.round((tc * 70 + 1100) / 150) * 150, z = zw - camZ; if (z < 150) continue;
    const x0 = side * 520, y0 = r * 120, P = (x, y) => [960 + x * f / z, 540 + y * f / z], zz2 = z + 130, Q = (x, y) => [960 + x * f / zz2, 540 + y * f / zz2];
    const col = n === 0 && (cw === 'job' || cw === '2am') ? WARM : ICE;
    gl(c, [P(x0, y0 - 50), Q(x0, y0 - 50), Q(x0, y0 + 50), P(x0, y0 + 50), P(x0, y0 - 50)], 1, col, 2, p);
    const m = P(x0, y0), mi = Q(x0, y0); G(c, (m[0] + mi[0]) / 2, (m[1] + mi[1]) / 2, 120 * f / z, col, .7 * p); node(c, (m[0] + mi[0]) / 2, (m[1] + mi[1]) / 2, p, .5 * f / z * 1.6, col);
  }
  G(c, 960, 540, 160, '120,150,255', .25 * pr);
};
SC.c1_2 = (c, t, D) => {
  const ts = w('space', 0, 1), tp = w('past', 0, 6), tf = w('film', 0, 10), tpl = w('play', 0, 14), morph = io(t, tf - .6, 1);
  lattice(c, t, io(t, 0, 2.4) * (1 - morph), { cy: 470 });
  const X = [600, 960, 1320], cw = ['past', 'present', 'future'];
  gl(c, [[420, 860], [1500, 860]], io(t, tp - .5, .8) * (1 - morph), ICE, 1.2, .6);
  cw.forEach((k, i) => { const p = ap(t, w(k, 0, tp + i * .5) - .1, .5) * (1 - morph); if (i === 0) ring(c, X[i], 860, 16, p, ICE, .8, 1.6); if (i === 1) node(c, X[i], 860, p, .7); if (i === 2) { c.setLineDash([6, 8]); ring(c, X[i], 860, 16, p, ICE, .8, 1.6); c.setLineDash([]); } });
  // the reel: frames already filled
  if (morph > 0) {
    const run = t > tpl ? (t - tpl) * 160 : 0, Y = 540, fw = 230, fh = 160;
    for (let i = -1; i < 10; i++) {
      const x = 120 + i * (fw + 30) + (run % (fw + 30)), a = morph * clamp(1 - Math.abs(x - 960) / 1100);
      frameRect(c, x, Y, fw, fh, morph, ICE, a * .8, 1.4);
      for (let k = 0; k < 8; k++) { G(c, x - fw / 2 + 14 + k * 29, Y - fh / 2 - 18, 6, ICE, .5 * a); G(c, x - fw / 2 + 14 + k * 29, Y + fh / 2 + 18, 6, ICE, .5 * a); }
      const R = rng(i * 13 + 7 + Math.floor(run / (fw + 30)) * 31); for (let k = 0; k < 4; k++) star(c, x - 70 + R() * 140, Y - 50 + R() * 100, a * .7, 1.6, k ? ICE : WARM);
    }
    gl(c, [[0, Y - fh / 2 - 34], [W, Y - fh / 2 - 34]], morph, ICE, 1, .35); gl(c, [[0, Y + fh / 2 + 34], [W, Y + fh / 2 + 34]], morph, ICE, 1, .35);
    const pp = ap(t, tpl - .2, .5); if (pp > 0) { glyph(c, 'play', 960, 850, .9, pp, GOLD, 2); }
  }
};
SC.c1_3 = (c, t, D) => {
  const tl = w('line', 0, 2) - .3, tt = w('tight', 0, 6), to = w('opportunities', 0, 8), ts = w('same', 0, 11), td = w('different', 0, 12);
  const snap = io(t, tl, 1.4), Ys = [360, 560, 760], R = rng(4);
  const ty = (k, x) => Ys[k] + 26 * Math.sin(x / 140 + k * 1.3 + t * .6) * (k === 2 ? 1 - .7 * ap(t, tt, .8) : 1);
  for (let i = 0; i < 54; i++) { const k = i % 3, x = 220 + R() * 1480, y0 = 200 + R() * 680, p = ap(t, i * .015, .4); const y = lerp(y0, ty(k, x), snap); star(c, x, y, p * .75, 2, k === 0 && t > to ? WARM : ICE); }
  for (let k = 0; k < 3; k++) { const pts = []; for (let x = 160; x <= 1760; x += 16) pts.push([x, ty(k, x)]); const col = k === 0 && t > to ? GOLD : k === 2 && t > tt ? '255,140,150' : DIM; gl(c, pts, snap, col, k === 0 && t > to ? 2.2 : 1.2, .65); }
  if (t > tt) { const sq = ap(t, tt, .8); for (const s of [-1, 1]) { const pts = []; for (let x = 160; x <= 1760; x += 16) pts.push([x, ty(2, x) + s * (34 - 18 * sq * (.5 + .5 * Math.sin(x / 90)))]); gl(c, pts, sq, '255,140,150', 1, .35); } }
  if (t > to) for (let i = 0; i < 7; i++) { const x = 360 + i * 210, u = clamp((t - to - i * .25) / 1.1), y = lerp(150, ty(0, x) - 10, E.in2(u)); star(c, x, y, ap(t, to + i * .25, .3) * (u < 1 ? 1 : .8), 3, WARM); if (u >= 1) G(c, x, ty(0, x), 40, WARM, .4); }
  const pn = ap(t, ts - .2, .5); if (pn > 0) { const hop = io(t, td - .1, 1.1), x = 960, y = lerp(ty(2, x), ty(0, x), hop) - 22 - 120 * Math.sin(hop * Math.PI); node(c, x, y, pn, .8); }
};
SC.c1_4 = (c, t, D) => {
  const ty = w('you', 0, 3), cues = ['thoughts', 'attitude', 'react'], gls = ['swirl', 'scales', 'bolt'], tsig = w('signal', 0, 8), tv = w('version', 0, 11), tli = w('lights', 0, 12), tph = w('physical', 0, 13.5);
  const N = [700, 560];
  for (let k = 0; k < 3; k++) gl(c, [[160, 300 + k * 260], [1760, 300 + k * 260]], io(t, 0, 1), DIM, 1, .18);
  node(c, N[0], N[1], ap(t, .2, .6), 1 + .35 * ap(t, ty - .1, .4)); ring(c, N[0], N[1], 60, ap(t, ty, .6), WARM, .7);
  cues.forEach((cw, i) => { const p = ap(t, w(cw, 0, 4 + i) - .1, .5); if (p <= 0) return; const a = t * .8 + i * TAU / 3; glyph(c, gls[i], N[0] + Math.cos(a) * 170, N[1] + Math.sin(a) * 110, gls[i] === 'scales' ? .5 : .6, p, GOLD, 1.5); });
  if (t > tsig - .2) for (let k = 0; k < 6; k++) { const u = ((t - tsig) * .55 + k / 6) % 1; ring(c, N[0], N[1], 70 + u * 520, ap(t, tsig - .2, .4), WARM, .55 * (1 - u), 1.3); }
  const dial = ap(t, tsig, .6); if (dial > 0) { c.save(); c.translate(N[0], N[1]); c.rotate(.9 * Math.exp(-Math.max(0, t - tsig) * .7) * Math.sin((t - tsig) * 4)); c.lineWidth = 1.2; c.strokeStyle = `rgba(${ICE},${.6 * dial})`; for (let k = 0; k < 36; k++) { const a = k * TAU / 36, r0 = 92, r1 = k % 3 ? 100 : 110; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); } c.restore(); }
  const lp = ap(t, tv - .8, 1.2); if (lp > 0) { const L = lattice(c, t * .5, lp, { cx: 1340, cy: 540, nx: 2, ny: 2, nz: 2, sp: 70, zoff: 1000, f: 900, hl: [[1, 0, 1]], hlA: ap(t, tli - .1, .4) }); const q = L.pts[L.idx(1, 0, 1)]; if (t > tph) glyph(c, 'hex', q[0], q[1], .8 * ap(t, tph, .8), ap(t, tph, .8), GOLD, 2.2); if (t > tli) gl(c, [N, [q[0], q[1]]], ap(t, tli - .3, .5), WARM, 1.2, .5); }
};
SC.c1_5 = (c, t, D) => {
  const tb = w('build', 0, 1), te = w('exists', 0, 4), tsel = w('select', 0, 6), ttr = w('track', 0, 8), tsu = w('surfing', 0, 11);
  const sc = ap(t, tb - .3, .5) * (1 - ap(t, te - .2, .6));
  for (let i = 0; i < 12; i++) { const r = Math.floor(i / 4), k = i % 4, p = ap(t, tb + i * .18, .25); frameRect(c, 1300 + k * 62 - 93, 700 - r * 50, 56, 44, p, ICE, sc * .8, 1.1); }
  gl(c, [[1180, 760], [1180, 520], [1420, 520]], sc, ICE, 1, .4 * sc);
  const ex = ap(t, te - .1, .9) * (1 - io(t, tsel - .3, .8)); metatron(c, 1360, 560, 60, ex, ex, GOLD, t * .2);
  const tr = treeGen(7, [420, 560], 210, 6, [1560, 380]);
  const g = clamp((t - tsel + .3) / 1.2) * 3.2; if (g > 0) drawTree(c, tr, g, 1, ap(t, tsel - .3, .5), io(t, ttr - .2, 1.6) * 1);
  const ride = io(t, tsu - .2, D - tsu), q = ride > 0 ? pointAt(tr.path, ride, tr.cum) : [420, 560];
  node(c, q[0], q[1], ap(t, 0, .5), .9);
  if (ride > 0) for (let i = 1; i < 26; i++) { const qq = pointAt(tr.path, Math.max(0, ride - i * .012), tr.cum); G(c, qq[0], qq[1], 34 * (1 - i / 26), WARM, .3 * (1 - i / 26)); }
};
SC.c1_6 = (c, t, D) => {
  const tp = w('pushing', 0, 5), tn = w('name', 0, 8.5), Y = 470;
  const pts = []; for (let x = 160; x <= 1760; x += 16) pts.push([x, Y + 14 * Math.sin(x / 200 + t)]); gl(c, pts, io(t, 0, 1), GOLD, 2, .8);
  for (let k = 1; k <= 3; k++) { const p2 = []; for (let x = 160; x <= 1760; x += 16) p2.push([x, Y + k * 120 + 10 * Math.sin(x / 160 + k)]); gl(c, p2, io(t, .2 * k, 1), DIM, 1, .25); }
  const off = io(t, tp, 1.6), x = 760 + 80 * t / D, y = Y - 24 + 14 * Math.sin(x / 200 + t) + off * 270 + Math.sin(t * 30) * 4 * ap(t, tp - .5, .3) * (1 - off);
  node(c, x, y, 1, .9, off > .2 ? '255,190,170' : WARM);
  if (t > tp - .6) for (let k = 0; k < 3; k++) { const u = ((t - tp + .6) * 1.4 + k / 3) % 1; ring(c, x, y, 30 + u * 90, ap(t, tp - .6, .3) * (1 - off * .6), RED, .6 * (1 - u)); }
  const pn = ap(t, tn - .3, .8); if (pn > 0) { const tilt = .3 * Math.sin(t * 1.4); glyph(c, 'tri', 1420, 760, .4, pn, ICE, 1.4); gl(c, [[1420 - 120 * Math.cos(tilt), 740 - 120 * Math.sin(tilt)], [1420 + 120 * Math.cos(tilt), 740 + 120 * Math.sin(tilt)]], pn, ICE, 1.6); G(c, 1420 - 120 * Math.cos(tilt), 700 - 120 * Math.sin(tilt), 60 * pn, WARM, .8 * pn); }
};

// ---------- CHAPTER II — IMPORTANCE
function scales(c, PV, half, tilt, p, a = 1) {
  glyph(c, 'tri', PV[0], PV[1] + 60, .55, p, ICE, 1.4, a); gl(c, [[PV[0], PV[1] + 30], [PV[0], PV[1]]], p, ICE, 1.4, a);
  const L = [PV[0] - half * Math.cos(tilt), PV[1] - half * Math.sin(tilt)], R = [PV[0] + half * Math.cos(tilt), PV[1] + half * Math.sin(tilt)];
  gl(c, [L, R], p, ICE, 1.8, a); for (const q of [L, R]) { gl(c, [q, [q[0] - 70, q[1] + 120]], p, ICE, 1, .5 * a); gl(c, [q, [q[0] + 70, q[1] + 120]], p, ICE, 1, .5 * a); gl(c, circlePts(q[0], q[1] + 120, 70, 16, 0, Math.PI, .22), p, ICE, 1.4, .8 * a); }
  return [L, R];
}
SC.c2_1 = (c, t, D) => {
  const ti = w('internal', 0, 2), te = w('external', 0, 9), th = w('happen', 0, 16), PV = [960, 360];
  const grow = ap(t, ti, 2) * .5 + ap(t, th - .2, .6) * .3, ext = ap(t, te, 1.5) * .6 + ap(t, th - .2, .5) * 1.1;
  const tilt = clamp(.32 * (ext - grow), -.42, .42);
  const [L, R] = scales(c, PV, 420, tilt, io(t, 0, 1.2));
  const pl = [L[0], L[1] + 92], pr = [R[0], R[1] + 92];
  node(c, pl[0], pl[1] - 20, ap(t, ti - .2, .5), .7 + .5 * grow);
  ['image', 'status', 'deserve'].forEach((cw, i) => { const p = ap(t, w(cw, 0, 3 + i) - .1, .5); const a = t * .9 + i * TAU / 3; glyph(c, ['square', 'crown', 'diamond'][i], pl[0] + Math.cos(a) * 120, pl[1] - 40 + Math.sin(a) * 60, .45, p, WARM, 1.4); });
  ['job', 'deal', 'person'].forEach((cw, i) => { const p = ap(t, w(cw, 0, 11 + i) - .1, .5); const s = .5 + .35 * ap(t, th - .2, .6) * (1 + .1 * Math.sin(t * 8)); glyph(c, ['hex', 'diamond', 'person'][i], pr[0] - 70 + i * 70, pr[1] - 40, s, p, t > th ? '255,150,150' : GOLD, 1.8); });
  if (t > th) G(c, pr[0], pr[1] - 40, 240, RED, .35 * ap(t, th, .5));
};
SC.c2_2 = (c, t, D) => {
  const tl = w('load', 0, 3), tb = w('bump', 0, 7), tn = w('nature', 0, 9), tbal = w('balancing', 0, 12), tf = w('flatten', 0, 14);
  const bump = -260 * io(t, tl, 3.6) * (1 - .25 * io(t, tf, 1.2));
  const P = fabric(c, (x, z) => bump * Math.exp(-(x * x + z * z) / (2 * 200 * 200)) * (1 + .03 * Math.sin(t * 5 + x * .01) * ap(t, tn, .5)), { cy: 470, base: 300 });
  const top = P(0, 0), m = ap(t, tl - .4, .5) * (1 + .5 * io(t, tl, 3.6));
  G(c, top[0], top[1] - 60, 120 * m, '255,180,110', .55); G(c, top[0], top[1] - 60, 34 * m, '255,235,200', 1);
  if (t > tbal - .2) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const u = ((t - tbal) * .7 + k / 3) % 1, x = 960 + s * (720 - u * 420), y = top[1] + 40; const p = ap(t, tbal - .2, .4); gl(c, [[x + s * 30, y - 30], [x, y], [x + s * 30, y + 30]], p, ICE, 2, .8 * (1 - u)); }
};
SC.c2_3 = (c, t, D) => {
  const tk = w('take', 0, 3.6), yank = clamp((t - tk) / .6);
  const bump = -200 * (yank > 0 ? Math.cos(yank * 9) * Math.exp(-yank * 3.2) : 1);
  const P = fabric(c, (x, z) => bump * Math.exp(-(x * x + z * z) / (2 * 200 * 200)), { cy: 470, base: 300 });
  const top = P(0, 0), oy = top[1] - 60 - 1500 * E.in2(clamp((t - tk) / .7));
  G(c, 960, oy, 120, '255,180,110', .55); G(c, 960, oy, 34, '255,235,200', 1);
  if (t > tk) for (let k = 0; k < 2; k++) { const u = clamp((t - tk - k * .25) / 1.4); ell(c, 960, top[1] + 30, 40 + u * 900, (40 + u * 900) * .28, 1, GOLD, .8 * (1 - u), 2.4); }
};
SC.c2_4 = (c, t, D) => {
  const cues = [['date', 'heart', '255,150,170'], ['exam', 'page', ICE], ['sale', 'dollar', GOLD]];
  let k = 0; cues.forEach(([cw], i) => { if (t >= w(cw, 0, i * 5) - .5) k = i; });
  const [cw, gname, col] = cues[k], t0 = w(cw, 0, k * 5) - .5, lt = t - t0, nx = cues[k + 1] ? w(cues[k + 1][0], 0, 99) - .5 : D + 1;
  const vis = ap(t, t0, .4) * (1 - ap(t, nx - .35, .3));
  const N = [620, 560], grip = io(lt, .6, 1.4), slip = E.in2(clamp((lt - 1.6) / 2.6));
  const O = [1260 + 420 * slip, 560 - 60 * slip];
  node(c, N[0], N[1], vis, .9, grip > .5 ? '255,190,170' : WARM);
  for (let k2 = 0; k2 < 3; k2++) ring(c, N[0], N[1], 52 - k2 * 8 - grip * 12, vis * grip, RED, .5);
  const tens = []; for (let i = 0; i <= 30; i++) { const u = i / 30; tens.push([lerp(N[0] + 40, O[0] - 60, u), lerp(N[1], O[1], u) + Math.sin(u * Math.PI) * (40 * (1 - grip)) + Math.sin(u * 40 + t * 30) * 4 * grip]); }
  gl(c, tens, vis, grip > .5 ? RED : GOLD, 1.4, .7);
  glyph(c, gname, O[0], O[1], 1, vis, col, 2, 1 - slip * .7);
  if (gname === 'page' && lt > 2) for (let i = 0; i < 4; i++) gl(c, [[O[0] - 24, O[1] - 26 + i * 20], [O[0] + 24, O[1] - 26 + i * 20]], 1, '10,10,20', 3, ap(lt, 2 + i * .2, .3));
  // the earlier examples stay as faint ghosts along the top
  cues.slice(0, k).forEach(([, g2, c2], i) => glyph(c, g2, 760 + i * 200, 200, .55, 1, c2, 1.4, .35));
};
SC.c2_5 = (c, t, D) => {
  const tf = w('fear', 0, 1.5), tp = w('pour', 0, 3), tr = w('run', 0, 7), O = [1300, 540];
  const r = 50 + 90 * io(t, tp, 3); orb(c, O[0], O[1], r * ap(t, tf - .2, .6), ap(t, tf - .2, .6), '120,30,50', '20,4,10', '255,90,110');
  const sp = io(t, tr - .2, D - tr + .4), ang = sp * 2.6 * Math.PI, rad = lerp(660, r + 20, sp);
  const N = [O[0] - Math.cos(ang) * rad, O[1] - Math.sin(ang) * rad * .55];
  if (t > tp && t < tr) for (let i = 0; i < 10; i++) { const u = ((t - tp) * .8 + i / 10) % 1; star(c, lerp(N[0], O[0], u), lerp(N[1], O[1], u) + Math.sin(u * 9 + i) * 20, .7 * (1 - u), 2, '255,170,150'); }
  if (sp > 0) { const tr2 = []; for (let i = 0; i <= 60; i++) { const s2 = sp * i / 60, a2 = s2 * 2.6 * Math.PI, r2 = lerp(660, r + 20, s2); tr2.push([O[0] - Math.cos(a2) * r2, O[1] - Math.sin(a2) * r2 * .55]); } gl(c, tr2, 1, '255,150,150', 1.2, .4); }
  node(c, N[0], N[1], 1, .8);
  if (sp > .97) ring(c, O[0], O[1], r + (t - tr - D + tr) * 0, 1, '255,90,110', .8, 3);
};
SC.c2_6 = (c, t, D) => {
  const tc = w('caring', 0, 1), tn = w('no', 0, 1.6), tdth = w('death', 0, 9), tw = w('want', 1, 10), tli = w('lightly', 0, 13), tan = w('another', 0, 17);
  const N = [520, 600], S = [1400, 460];
  node(c, N[0], N[1], 1, .9); star(c, S[0], S[1], 1, 5, WARM); G(c, S[0], S[1], 120, WARM, .45);
  const fadeA = 1 - ap(t, tc, .4) * (1 - ap(t, tn, .4)), taut = ap(t, tdth - 1.5, .6) * (1 - ap(t, tw - .2, .6)), slack = ap(t, tli - .2, 1);
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, sag = 160 * slack * Math.sin(u * Math.PI) * (1 + .12 * Math.sin(t * 1.5)); pts.push([lerp(N[0] + 30, S[0] - 20, u), lerp(N[1], S[1], u) + sag + Math.sin(u * 50 + t * 40) * 5 * taut * Math.sin(u * Math.PI)]); }
  if (t > tc && t < tn) c.setLineDash([8, 14]);
  gl(c, pts, io(t, 0, 1), taut > .3 ? RED : GOLD, 1.6, .9 * fadeA); c.setLineDash([]);
  if (taut > 0) for (let k = 0; k < 2; k++) ring(c, N[0], N[1], 40 + k * 12, taut, RED, .5);
  const pa = io(t, tan - .2, 1.2); if (pa > 0) gl(c, bez(N, [800, 900], [1250, 860], S, 40), pa, ICE, 1.4, .7);
};
SC.c2_7 = (c, t, D) => {
  const tl = w('lower', 0, .2), tth = w('thing', 0, 4.5), tp = w('pumped', 0, 9), N = [960, 560];
  fabric(c, (x, z) => 0, { cy: 470, base: 330, a: .8 });
  node(c, N[0], N[1] - 40, 1, 1, t > tp ? '255,190,170' : WARM);
  const src = [[200, 200], [1720, 220], [180, 900], [1740, 880], [960, 120]];
  src.forEach((s, i) => { const p = io(t, tth + i * .15, 1); if (p <= 0) return; const pts = bez(s, [lerp(s[0], 960, .3), s[1]], [N[0], lerp(s[1], N[1], .6)], [N[0], N[1] - 40], 40); gl(c, pts, p, '200,160,255', 1, .5); if (t > tp - .3) for (let k = 0; k < 3; k++) { const u = ((t - tp) * .8 + k / 3 + i * .13) % 1; const q = pointAt(pts, u); G(c, q[0], q[1], 26, RED, .8 * ap(t, tp - .3, .4)); } });
};
