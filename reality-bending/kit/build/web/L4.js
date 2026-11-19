// CHAPTER IX (seven days), X (is any of this real?)
function dayRing(c, t, cur, p, cx = 960, cy = 178, rx = 330, ry = 34, a = 1) {
  if (p <= 0) return; ell(c, cx, cy, rx, ry, p, ICE, .35 * a, 1);
  for (let d = 0; d < 7; d++) { const an = Math.PI / 2 + (d - 3) * .42 + Math.PI, x = cx + Math.cos(an - Math.PI) * rx * (d - 3) / 3 * 0 + (d - 3) * rx / 3.2, y = cy + ry * .6 * Math.cos((d - 3) / 3 * 1.2), pd = ap(p, d / 9, .3);
    const col = d === cur ? WARM : d < cur ? GOLD : ICE, al = d === cur ? 1 : d < cur ? .55 : .35; G(c, x, y, d === cur ? 60 : 26, col, .6 * al * pd * a); ring(c, x, y, d === cur ? 20 : 15, pd, col, al * a, d === cur ? 1.8 : 1.2); label(c, String(d + 1), x, y + 7, pd * al * a, d === cur ? 20 : 15, d === cur ? '255,226,170' : '210,222,255', 0); }
}
SC.c9_1 = (c, t, D) => {
  const ts = w('sevenday', 0, .5), tex = w('experiment', 0, 1.2), tid = w('ideas', 0, 4), tda = w('day', 0, 6.5), up = io(t, tda - .5, 1.4);
  const cy = lerp(520, 150, up), rx = lerp(560, 330, up), ry = lerp(150, 34, up), cx = 960;
  ell(c, cx, cy, rx, ry, io(t, ts - .3, 1), ICE, .35, 1.2);
  for (let d = 0; d < 7; d++) { const an = Math.PI + d * Math.PI / 6, x = cx + Math.cos(an) * rx, y = cy - Math.sin(an) * ry * .2 + Math.sin(d / 6 * Math.PI) * ry, pd = ap(t, ts - .2 + d * .14, .5); ring(c, x, y, lerp(34, 15, up), pd, ICE, .8, 1.4); G(c, x, y, 50, ICE, .4 * pd); label(c, String(d + 1), x, y + lerp(10, 6, up), pd * (1 - up * .3), lerp(26, 15, up), '210,222,255', 0); const gs = ['scales', 'flag', 'swirl', 'eye', 'check', 'heart', 'square']; glyph(c, gs[d], x, y - 90 * (1 - up), .35, ap(t, tid - .2 + d * .1, .5), GOLD, 1.3, 1 - up); }
  glyph(c, 'flask', 960, lerp(560, 640, up), 1.3, ap(t, tex - .3, .8), GOLD, 2, 1 - .4 * up);
};
SC.c9_2 = (c, t, D) => {
  dayRing(c, t, 0, ap(t, 0, .8)); const tt = w('three', 0, 4), tl = w('lighter', 0, 8), ta = w('another', 0, 15);
  [700, 960, 1220].forEach((x, i) => { const p = ap(t, tt - .2 + i * .2, .6), light = io(t, tl + i * .5, 1.6), r = lerp(70, 26, light), y = lerp(640, 480, light); orb(c, x, y, r * p, p * (1 - light * .6), '120,70,60', '25,10,10', '255,150,120'); G(c, x, y, r * 2.4, WARM, .6 * light * p); star(c, x, y, light * p, 3, WARM); if (light < .5) for (let k = 0; k < 3; k++) { const u = (t * .7 + k / 3) % 1; gl(c, [[x - 18, y + r + 20 + u * 40], [x, y + r + 34 + u * 40], [x + 18, y + r + 20 + u * 40]], p, '255,150,120', 1.2, .5 * (1 - u) * (1 - light * 2)); } gl(c, bez([x, y], [x, y + 160], [x + 140, y + 160], [x + 220, y + 320], 30), io(t, ta - .2 + i * .2, 1), ICE, 1.2, .6); gl(c, bez([x, y], [x, y + 160], [x - 140, y + 160], [x - 220, y + 320], 30), io(t, ta + i * .2, 1), GOLD, 1.2, .6); });
};
SC.c9_3 = (c, t, D) => {
  dayRing(c, t, 1, 1); const tsp = w('spotting', 0, 1), tna = w('name', 0, 7), tno = w('notice', 0, 12.5), tpa = w('past', 0, 14.5);
  const pend = [['headline', 520, 'page'], ['comment', 960, 'q'], ['chat', 1400, 'envelope']];
  pend.forEach(([cw, x, g], i) => { const t0 = w(cw, 0, 3 + i), p = ap(t, t0 - .3, .6), away = io(t, tpa - .2 + i * .15, 1.4), piv = [x, 260 - 400 * away], amp = .35 * (1 - .5 * away); const an = u => swingT(u, amp, 2.2 + i * .3, i); const b = pendulum(c, piv, 340, an(t), p * (1 - away), { bob: g, r: 14, trail: trailOf(piv, 340, an, t, 18) }); if (b && t > tna + i * .3) { ring(c, b[0], b[1], 52, ap(t, tna + i * .3, .5), WARM, .8 * (1 - away), 1.6); } });
  node(c, 960, 900, 1, .8); if (t > tno) ring(c, 960, 900, 60, ap(t, tno, .6), ICE, .6, 1.2, -Math.PI / 2);
};
SC.c9_4 = (c, t, D) => {
  dayRing(c, t, 2, 1); const tre = w('reaction', 0, 2), tli = w('lighter', 0, 9), tun = w('unexpected', 0, 10.5), N = [1460, 560];
  ['argument', 'defensiveness', 'doomscroll'].forEach((cw, i) => glyph(c, ['bolt', 'square', 'swirl'][i], 520 + i * 160, 820, .45, ap(t, w(cw, 0, 4 + i) - .2, .5), '255,140,150', 1.4, 1 - ap(t, tli, .8) * .7));
  const anti = ap(t, tli - .2, 1.4), flat = ap(t, tun, 1.6), xm = 1100;
  const inc = []; for (let x = 200; x <= xm; x += 8) inc.push([x, 520 + 80 * Math.sin(x / 50 - t * 4) * (x > xm - 300 ? 1 - flat * (x - xm + 300) / 300 : 1)]); gl(c, inc, ap(t, tre - .4, 1), RED, 1.8, .85);
  const ant = []; for (let x = xm; x >= xm - 300; x -= 8) ant.push([x, 520 - 80 * Math.sin(x / 50 - t * 4) * (1 - flat)]); gl(c, ant, anti, GOLD, 1.6, .7 * (1 - flat * .6));
  if (flat > 0) gl(c, [[xm - 300, 520], [N[0] - 60, 520]], flat, GOLD, 2, .9);
  node(c, N[0], N[1] - 40, 1, .85);
};
SC.c9_5 = (c, t, D) => {
  dayRing(c, t, 3, 1); const tco = w('commentary', 0, 2), tsw = w('swap', 0, 8.5), tre = w('reflection', 0, 10.5);
  mirrorPlane(c, MX, t, 1, ICE, 460); const N = [600, 600]; node(c, N[0], N[1], 1, .9);
  const marks = [w('typical', 0, 3.5), w('course', 0, 4.5), w('always', 0, 5.5)], caught = [w('catch', 1, 7), w('catch', 1, 7) + .3, w('catch', 1, 7) + .6];
  marks.forEach((t0, i) => { const a = -1.9 + i * .9, x = N[0] + Math.cos(a) * 150, y = N[1] + Math.sin(a) * 150, sw = io(t, tsw + i * .25, .8); spiky(c, x, y, 20, ap(t, t0 - .2, .4), RED, 1 - sw, t + i); star(c, x, y, sw, 3, WARM); ring(c, x, y, 34, ap(t, caught[i], .5), ICE, .7, 1.2); });
  const g = io(t, tre - .4, 1.4); node(c, refl(N[0]), N[1], .6, .9, g > .5 ? '255,225,170' : '200,215,255'); if (g > 0) flower(c, refl(N[0]), N[1] - 180, 90, g, GOLD, g, -t * .3);
};
SC.c9_6 = (c, t, D) => {
  dayRing(c, t, 4, 1); const tgo = w('good', 0, 6), tlo = w('look', 0, 9.5), N = [960, 640];
  node(c, N[0], N[1], 1, .9); gl(c, [[160, 760], [1760, 760]], io(t, 0, 1), DIM, 1.2, .4);
  const ev = [['queue', 'square'], ['reply', 'envelope'], ['plan', 'page']];
  ev.forEach(([cw, g], i) => { const t0 = w(cw, 0, 1.5 + i * 1.3), x = lerp(1820, 140, clamp((t - t0 + 1.2) / 6.5)), turned = x < N[0] + 60 || t > tgo + i * .3, p = ap(t, t0 - 1.2, .4); glyph(c, g, x, 760 - 80, .55, p, turned ? GOLD : '255,140,150', 1.6); if (Math.abs(x - N[0]) < 70) G(c, x, 680, 120, WARM, .4); });
  if (t > tgo - .2) for (let k = 0; k < 3; k++) { const u = ((t - tgo) * .6 + k / 3) % 1; ring(c, N[0], N[1], 40 + u * 140, ap(t, tgo - .2, .4), GOLD, .5 * (1 - u)); }
  glyph(c, 'lens', 1240, 520, .9, ap(t, tlo - .3, .6), ICE, 1.6);
};
SC.c9_7 = (c, t, D) => {
  dayRing(c, t, 5, 1); const tgo = w('goals', 0, 2), tim = w('imagine', 0, 3), tcr = w('cross', 0, 6.5), tp0 = w('prestigious', 0, 9), tp1 = w('prestigious', 1, 11);
  const X = [600, 840, 1080, 1320], heavy = [1, 0, 1, 1], crownI = 3;
  X.forEach((x, i) => { const p = ap(t, tgo - .2 + i * .15, .5), lit = ap(t, tim + i * .4, .6), tc = i === crownI ? tp1 : tcr + i * .3, sink = heavy[i] ? io(t, tc - .2, 1.4) : 0, y = 540 + 220 * sink - (heavy[i] ? 0 : 140 * io(t, tcr + 1.5, 1.6));
    if (heavy[i]) orb(c, x, y, 46, p * (1 - .5 * sink), '90,70,110', '20,14,30', '190,160,230'); else { soulOrb(c, x, y, 40, t, p * lit); }
    star(c, x, y, p * lit * (heavy[i] ? .4 : 1), 3, heavy[i] ? ICE : WARM);
    if (i === crownI) glyph(c, 'crown', x, y - 90, .5, ap(t, tp0 - .2, .6), GOLD, 1.4, 1 - .5 * sink);
    if (heavy[i]) gl(c, [[x - 70, y], [x + 70, y]], ap(t, tc + .2, .4), RED, 2.2, .9); });
};
SC.c9_8 = (c, t, D) => {
  dayRing(c, t, 6, 1); const tsu = w('survived', 0, 2.5), tey = w('eyes', 0, 4.5), tne = w('next', 0, 8.5), tre = w('real', 0, 12), F = [960, 520];
  frameRect(c, F[0], F[1], 520, 320, ap(t, 0, .8), GOLD, 1, 2); const gi = io(t, tsu - .3, 1.2); soulOrb(c, lerp(1500, F[0] + 120, gi), lerp(700, F[1] - 40, gi), 30, t, ap(t, tsu - .4, .5));
  const inn = io(t, tey - .3, 1), out = io(t, tre - .4, 1.4); const N = [lerp(lerp(560, F[0] - 80, inn), 1300, out), lerp(lerp(800, F[1] + 40, inn), 860, out)]; node(c, N[0], N[1], 1, .8);
  if (t > tey) { for (let k = 0; k < 2; k++) gl(c, quadPts([F[0] - 110 + k * 50, F[1] - 10], [F[0] - 95 + k * 50, F[1] + 4], [F[0] - 80 + k * 50, F[1] - 10], 8), ap(t, tey, .5) * (1 - out), ICE, 1.2, .6); }
  const st = ap(t, tne - .2, .7); if (st > 0) { const pth = [[F[0] + 260, 860], [1300, 860], [1500, 860], [1700, 860]]; gl(c, pth, st, DIM, 1.2, .5); ell(c, 1300, 860, 30, 14, st, GOLD, .9, 2); glyph(c, 'check', 1300, 800, .5, ap(t, tre + .8, .5), GOLD, 2); }
};
SC.c9_9 = (c, t, D) => {
  const tw = w('week', 0, .5), tli = w('lighter', 0, 3), tea = w('easily', 0, 5.5), tno = w('notice', 0, 7.5), tte = w('test', 0, 12);
  const all = io(t, tw - .2, 2); const cy = lerp(150, 400, io(t, .2, 1.5)), rx = lerp(330, 420, io(t, .2, 1.5));
  for (let d = 0; d < 7; d++) { const x = 960 + (d - 3) * rx / 3.2, y = cy + 34 * .6 * Math.cos((d - 3) / 3 * 1.2) * 2, lit = ap(all, d / 8, .25); ring(c, x, y, 20, 1, lit > .5 ? GOLD : ICE, .9, 1.6); G(c, x, y, 50, WARM, .5 * lit); label(c, String(d + 1), x, y + 7, .9, 18, '255,226,170', 0); }
  if (all > .9) gl(c, [[960 - 3 * rx / 3.2, cy + 20], [960 + 3 * rx / 3.2, cy + 20]], ap(t, tw + 2, .8), GOLD, 1.4, .6);
  const q = [[tli, 'arrowUp', 600], [tea, 'swirl', 960], [tno, 'eye', 1320]]; q.forEach(([t0, g, x]) => glyph(c, g, x, 680, .7, ap(t, t0 - .2, .6), ICE, 1.6, 1 - ap(t, tte - .6, .6) * .6));
  glyph(c, 'flask', 960, 860, .9, ap(t, tte - .4, .7), GOLD, 2); glyph(c, 'check', 1040, 820, .5, ap(t, tte + .3, .5), GOLD, 2.2);
};

// ---------- CHAPTER X — SO... IS ANY OF THIS REAL?
SC.c10_1 = (c, t, D) => {
  const tel = w('elephant', 0, .8), tre = w('real', 0, 3.5), P = GL('q', 960, 470, 3.2), p = io(t, tel - .5, 2.2);
  P.forEach((pts, i) => { gl(c, pts, p, ICE, 1.2, .45); for (let k = 0; k < pts.length; k += 4) star(c, pts[k][0], pts[k][1], ap(t, tel - .5 + k * .03, .4) * .9, 2.4, ICE); });
  if (t > tre - .2) { G(c, 960, 470, 420, ICE, .2 * ap(t, tre - .2, .6)); ring(c, 960, 470, 200 + (t - tre) * 260, 1, ICE, .5 * (1 - clamp((t - tre) / 1.5)), 1.6); }
};
SC.c10_2 = (c, t, D) => {
  const tph = w('physics', 0, 2.5), tme = w('measured', 0, 4.5), tex = w('experiment', 0, 6.5), tqu = w('quantum', 0, 10), tpr = w('proven', 0, 11.5), tse = w('selling', 0, 13);
  const P0 = [460, 220]; const an = u => swingT(u, .3, 2.4); pendulum(c, P0, 280, an(t), ap(t, tph - .5, .6), { r: 12 });
  const gp = ap(t, tme - .3, .6); glyph(c, 'gauge', 820, 560, 1.4, gp, ICE, 1.6); if (gp > 0) gl(c, [[820, 560], [820 - 70, 560]], gp, '255,150,160', 2.2, .9);
  const fp = ap(t, tex - .3, .6); glyph(c, 'flask', 1160, 540, 1.3, fp, ICE, 1.6); if (fp > 0) gl(c, [[1124, 600], [1196, 600]], fp, ICE, 1, .3);
  const ap0 = ap(t, tqu - .3, .6), crack = io(t, tpr, 1.2), A0 = [1520, 520];
  if (ap0 > 0) { c.save(); c.translate(-30 * crack, 10 * crack); glyph(c, 'atom', A0[0], A0[1], 1.4, ap0, '200,180,255', 1.6, 1 - .6 * crack); c.restore(); if (crack > 0) { const z = []; for (let i = 0; i <= 8; i++) z.push([A0[0] + (i % 2 ? 12 : -12), A0[1] - 100 + i * 25]); gl(c, z, crack, RED, 2, 1 - .3 * crack); } for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + t; star(c, A0[0] + Math.cos(a) * 110, A0[1] + Math.sin(a) * 60, ap0 * .6 * (1 - crack), 1.6, '200,180,255'); } }
  glyph(c, 'dollar', 1520, 820, .6, ap(t, tse - .2, .4) * (1 - ap(t, tse + 1.2, .5)), '255,150,160', 1.6);
};
SC.c10_3 = (c, t, D) => {
  const tus = w('useful', 0, 1.5), tli = w('live', 0, 5.5), ttr = w('true', 0, 7), L0 = [960, 520], R = 230, p = ap(t, tus - .4, .8);
  ring(c, L0[0], L0[1], R, p, ICE, .9, 2.2); ring(c, L0[0], L0[1], R + 14, p, ICE, .4, 1); gl(c, circlePts(L0[0], L0[1], R - 26, 20, -2.5, -1.4), p, WHITE, 1.4, .5);
  gl(c, [[L0[0] + R * .72, L0[1] + R * .72], [L0[0] + R * 1.2, L0[1] + R * 1.2]], p, ICE, 3, .8);
  const inside = io(t, tli - .4, 1.6); c.save(); c.beginPath(); c.arc(L0[0], L0[1], R - 4, 0, TAU); c.clip(); mandala(c, L0[0], L0[1], 52, t, inside, inside); for (let i = 0; i < 20; i++) { const R2 = rng(i + 90); star(c, L0[0] - 200 + R2() * 400, L0[1] - 200 + R2() * 400, inside * .8, 1.8, WARM); } c.restore();
  if (t > ttr) G(c, L0[0], L0[1], 360, WARM, .2 * ap(t, ttr, .8));
};
SC.c10_4 = (c, t, D) => {
  const st = [['outcome', 'scales'], ['outrage', 'pend'], ['arguing', 'mirror'], ['goals', 'door'], ['picture', 'frame']], tsp = w('step', 0, 19);
  const pth = bez([200, 760], [700, 560], [1200, 860], [1760, 560], 80), cum = cumLen(pth); gl(c, pth, io(t, 0, 2), DIM, 1.2, .45, cum);
  st.forEach(([cw, kind], i) => { const t0 = w(cw, 0, 2 + i * 3.5), u = .1 + i * .19, q = pointAt(pth, u, cum), p = ap(t, t0 - .3, .7), x = q[0], y = q[1] - 170;
    if (kind === 'scales') { const tl = .2 * Math.sin(t) * (1 - ap(t, t0 + 1, 1)); glyph(c, 'tri', x, y + 40, .3, p, GOLD, 1.3); gl(c, [[x - 70 * Math.cos(tl), y + 22 - 70 * Math.sin(tl)], [x + 70 * Math.cos(tl), y + 22 + 70 * Math.sin(tl)]], p, GOLD, 1.5); }
    if (kind === 'pend') { const an = v => swingT(v, .4 * (1 - ap(t, t0 + 1, 2)), 2.2); pendulum(c, [x, y - 80], 130, an(t), p, { r: 8 }); }
    if (kind === 'mirror') { gl(c, [[x, y - 80], [x, y + 60]], p, ICE, 1.8); star(c, x - 50, y, p, 3, WARM); star(c, x + 50, y, p * .6, 3, WARM); }
    if (kind === 'door') glyph(c, 'door', x, y, .7, p, GOLD, 1.6);
    if (kind === 'frame') { frameRect(c, x, y, 120, 80, p, GOLD, 1, 1.6); star(c, x, y, p, 2.4, WARM); }
    star(c, q[0], q[1], p, 3, GOLD); });
  const lastT = w('picture', 0, 16), prog = .02 + .78 * io(t, w('outcome', 0, 2) - .3, lastT - w('outcome', 0, 2) + .8) + .15 * io(t, tsp - .2, 1.2); const q = pointAt(pth, Math.min(.98, prog), cum); node(c, q[0], q[1], 1, .85);
};
SC.c10_5 = (c, t, D) => {
  const tli = w('library', 0, 1), tde = w('desperation', 0, 4.5), ten = w('energy', 0, 6), tcl = w('clearer', 0, 7), f = 700, camZ = t * 50, lib = ap(t, tli - .5, .8) * (1 - ap(t, tde - .8, .8));
  if (lib > 0) for (let zi = 0; zi < 14; zi++) { const z = 300 + zi * 160 - (camZ % 160); for (const side of [-1, 1]) for (let r = -1; r <= 1; r++) { const P = (x, y, zz) => [960 + x * f / zz, 540 + y * f / zz], x0 = side * 520, y0 = r * 140; gl(c, [P(x0, y0 - 50, z), P(x0, y0 - 50, z + 130), P(x0, y0 + 50, z + 130), P(x0, y0 + 50, z), P(x0, y0 - 50, z)], 1, '150,180,255', .9, lib * .5 * clamp(1.6 - z / 2000)); } }
  const N = [960, 520], calm = ap(t, tde + .6, 1); const p = ap(t, tde - .6, .6);
  node(c, N[0], N[1], p, .9); for (let k = 0; k < 3; k++) ring(c, N[0] + Math.sin(t * 30 + k) * 6 * (1 - calm), N[1], 50 + k * 12, p, calm > .5 ? GOLD : RED, .5, 1.2);
  if (t > ten - .3) for (let i = 0; i < 8; i++) { const a = i * TAU / 8, stop = ap(t, ten + .3, .8), u = (t * .8 + i * .1) % 1; star(c, N[0] + Math.cos(a) * (60 + 200 * u) * (1 - stop), N[1] + Math.sin(a) * (60 + 200 * u) * (1 - stop), (1 - u) * .7 * (1 - stop) * ap(t, ten - .3, .3), 1.8, '255,170,160'); }
  const cp = io(t, tcl - .3, 1.2); if (cp > 0) for (let i = 0; i < 7; i++) { const ey = 260 + i * 90, tr = bez([N[0] + 40, N[1]], [1200, N[1]], [1300, ey], [1760, ey], 30); gl(c, tr, cp, i === 3 ? GOLD : DIM, i === 3 ? 2.2 : 1, i === 3 ? 1 : .25); }
};
SC.c10_6 = (c, t, D) => {
  const tsp = w('space', 0, 1.5), tme = w('metaphor', 0, 4.5), tat = w('attention', 0, 6.5), tatt = w('attitude', 0, 7.5), tsa = w('same', 0, 12.5), conv = io(t, tsa - .6, 1.4);
  lattice(c, t, io(t, tsp - .5, 1.6), { cx: lerp(600, 900, conv), cy: lerp(470, 430, conv), nx: 2, ny: 2, nz: 2, sp: 70, zoff: 1000, f: 900 });
  const R0 = [lerp(1320, 1020, conv), lerp(470, 430, conv)]; glyph(c, 'eye', R0[0], R0[1], 1.6, ap(t, tat - .3, .7), ICE, 1.8, ap(t, tme - .5, .6)); flower(c, R0[0], R0[1], 70, ap(t, tatt - .3, .7), GOLD, 1, t * .3);
  gl(c, [[960, 220], [960, 680]], ap(t, tme - .3, .6) * (1 - conv), ICE, 1, .3);
  const ap1 = io(t, tsa - .2, 1.2); gl(c, [[960, 600], [960, 900]], ap1, GOLD, 2, .9); gl(c, [[930, 870], [960, 900], [990, 870]], ap1, GOLD, 2, .9);
};
SC.c10_7 = (c, t, D) => {
  const tse = w('seven', 0, .5), tex = w('experiment', 0, 2), tve = w('version', 0, 7), tte = w('test', 0, 9), tme = w('meet', 0, 11), Y = 560;
  const early = 1 - ap(t, tve - 1.2, .8);
  if (early > 0) { dayRing(c, t, 7, ap(t, tse - .4, .8), 960, 300, 380, 40, early); glyph(c, 'flask', 960, 620, 1.1, ap(t, tex - .3, .8), GOLD, 2, early); }
  const lp = ap(t, tve - 1, 1.2); if (lp > 0) {
    gl(c, [[160, Y], [1760, Y]], lp, GOLD, 1.8, .7); const tw = [1420, Y]; node(c, tw[0], tw[1], ap(t, tve - .3, .8), 1, '255,225,170'); for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + t * .25; star(c, tw[0] + Math.cos(a) * 120, tw[1] + Math.sin(a) * 96, ap(t, tte + i * .06, .5) * .9, 2.2, WARM); }
    const go = io(t, tme - .3, 2.2), N = [lerp(500, tw[0], go), Y]; node(c, N[0], N[1], lp, 1);
    if (go > .97) { const u = t - tme - 1.9; ring(c, tw[0], Y, 40 + u * 400, 1, GOLD, .8 * (1 - clamp(u / 1.6)), 2.4); G(c, tw[0], Y, 300, WARM, .6 * (1 - clamp(u / 2))); mandala(c, tw[0], Y, 60, t, io(t, tme + 2, 1.6), .7); }
  }
};
