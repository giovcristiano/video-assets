// NEW CHAPTERS: c11 frailing, c12 dreams, c13 the film (Tufti), c14 where people get it wrong, c15 one problem start to finish
function streamDots(c, A0, B0, t, t0, n, col, speed = .8, arc = 0, a = 1) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = ((t - t0) * speed + k / n) % 1, q = lerp2(A0, B0, u); star(c, q[0], q[1] - Math.sin(u * Math.PI) * arc, a * .85 * Math.sin(u * Math.PI) * ap(t, t0, .4), 1.8, col); } }
function persons(c, n, cx, cy, rx, ry, t, p, col = ICE, seed = 3) { const R = rng(seed), out = []; for (let i = 0; i < n; i++) { const a = i * TAU / n + .4 + R() * .3, x = cx + Math.cos(a) * rx * (.8 + R() * .3), y = cy + Math.sin(a) * ry * (.8 + R() * .3); star(c, x, y, p * .9, 2.6, col); G(c, x, y, 40, col, .25 * p); out.push([x, y]); } return out; }
// ---------- FRAILING
SC.c11_1 = (c, t, D) => {
  const tl = w('leaks', 0, 1), tp = w('people', 0, 3), tf = w('frailing', 0, 8), N = [960, 540];
  node(c, N[0], N[1], 1, 1); const P = persons(c, 7, N[0], N[1], 520, 300, t, ap(t, tp - .5, .8));
  if (t > tl - .3) for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + t * .2, u = (t * .5 + i * .1) % 1; star(c, N[0] + Math.cos(a) * (40 + 160 * u), N[1] + Math.sin(a) * (40 + 120 * u), (1 - u) * .7 * ap(t, tl - .3, .4) * (1 - ap(t, tp, .6)), 1.6, WARM); }
  P.forEach((q, i) => streamDots(c, N, q, t, tp + i * .1, 5, WARM, .5, 30, 1 - ap(t, tf - .4, .6) * .6));
  if (t > tf - .2) { ring(c, N[0], N[1], 70, ap(t, tf - .2, .8), GOLD, .7, 1.4, -Math.PI / 2); P.forEach(q => ring(c, q[0], q[1], 16, ap(t, tf, .6), GOLD, .5)); }
};
SC.c11_2 = (c, t, D) => {
  const tr = w('receive', 0, 2), tg = w('give', 0, 4.5), tgv = w('gave', 0, 8), A0 = [600, 540], B0 = [1320, 540];
  node(c, A0[0], A0[1]); node(c, B0[0], B0[1], 1, .8, '200,215,255');
  const take = ap(t, tr - .2, .5) * (1 - ap(t, tg - .4, .4));
  if (take > 0) { for (let k = 0; k < 5; k++) { const y = A0[1] - 40 + k * 20; gl(c, [[A0[0] + 50, y], [B0[0] - 60, y + (k - 2) * 6]], take, RED, 1, .35); } streamDots(c, B0, A0, t, tr, 8, '255,150,150', .9); ring(c, A0[0], A0[1], 54, take, RED, .6); }
  const giving = ap(t, tg - .3, .6); if (giving > 0) streamDots(c, A0, B0, t, tg - .3, 10, WARM, .6, 90);
  const loop = ap(t, tgv - .3, .8); if (loop > 0) { streamDots(c, B0, A0, t, tgv - .3, 10, GOLD, .6, -90); ell(c, 960, 540, 380, 110, loop, GOLD, .35, 1.2, t * .2); }
};
SC.c11_3 = (c, t, D) => {
  const ti = [w('interview', 0, 1.5), w('date', 0, 2.5), w('call', 0, 3.5)], ta = w('approval', 0, 6), tf = w('feel', 0, 9.5), tte = w('tension', 0, 12), tpu = w('pull', 0, 14);
  ['page', 'heart', 'call'].forEach((g, i) => glyph(c, g, 720 + i * 240, 230, .55, ap(t, ti[i] - .2, .5), ICE, 1.4, 1 - ap(t, ta - .4, .5) * .6));
  const A0 = [640, 600], back = io(t, tpu - .3, 1.4), B0 = [1240 + 200 * back, 600];
  node(c, A0[0], A0[1], 1, .9, t > ta ? '255,190,170' : WARM); node(c, B0[0], B0[1], 1, .8, '200,215,255');
  const grab = ap(t, ta - .3, .6); for (let k = 0; k < 4; k++) { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([lerp(A0[0] + 40, B0[0] - 50, u * (.55 + .4 * grab)), A0[1] + (k - 1.5) * 26 * (1 - u) + Math.sin(u * 12 + t * 6 + k) * 8 * u]); } gl(c, pts, grab, '255,140,150', 1, .55); }
  if (t > tf) ring(c, B0[0], B0[1], 50 + 6 * Math.sin(t * 9), ap(t, tf, .4), ICE, .6);
  if (t > tte) { const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([lerp(A0[0] + 40, B0[0] - 40, u), A0[1] + Math.sin(u * 60 + t * 40) * 3]); } gl(c, pts, ap(t, tte, .4), RED, 1.4, .8); }
};
SC.c11_4 = (c, t, D) => {
  const tfl = w('flips', 0, .5), tin = w('interested', 1, 5), trs = w('raising', 0, 9), tq = w('question', 0, 10.5), tde = w('detail', 0, 11.5), tro = w('room', 0, 13.5);
  const A0 = [660, 560], B0 = [1260, 560], flip = io(t, tfl, 1.4), Bs = .8 + .5 * ap(t, trs - .2, 1.2), As = 1 - .25 * ap(t, trs, 1.2);
  const target = lerp2([A0[0], A0[1] - 1], B0, flip), dir = Math.atan2(target[1] - A0[1], target[0] - A0[0] + 1e-3), len = 60 + 540 * flip;
  if (flip < .05) ring(c, A0[0], A0[1], 64, 1, RED, .5, 1.4);
  gl(c, [[A0[0], A0[1]], [A0[0] + Math.cos(dir - .12) * len, A0[1] + Math.sin(dir - .12) * len]], flip, WARM, 1, .4); gl(c, [[A0[0], A0[1]], [A0[0] + Math.cos(dir + .12) * len, A0[1] + Math.sin(dir + .12) * len]], flip, WARM, 1, .4);
  node(c, A0[0], A0[1], 1, As); node(c, B0[0], B0[1], 1, Bs, t > tin ? '255,225,190' : '200,215,255');
  glyph(c, 'q', B0[0] - 90, B0[1] - 150, .5, ap(t, tq - .2, .5), GOLD, 1.6); star(c, B0[0] + 110, B0[1] - 130, ap(t, tde - .2, .5), 3, WARM);
  if (t > tro - .3) ring(c, B0[0], B0[1], 120, ap(t, tro - .3, 1), GOLD, .7, 1.6, -Math.PI / 2);
};
SC.c11_5 = (c, t, D) => {
  const tm = w('moves', 0, 2), tfa = w('fade', 0, 5), tpe = w('performing', 0, 7.5), tna = w('natural', 0, 9), tma = w('magnetic', 0, 10.5);
  const A0 = [700, 540], B0 = [1220, 540], halo = 1 - io(t, tfa - .5, 2.2), calm = ap(t, tna - .3, .8);
  for (let k = 0; k < 4; k++) ring(c, A0[0], A0[1], (90 + k * 34) * (.3 + .7 * halo), halo, '255,180,140', .45 - k * .08, 1.2);
  if (t > tpe - .5 && calm < 1) spiky(c, A0[0], A0[1], 46, ap(t, tpe - .5, .4), RED, 1 - calm, t * 2);
  node(c, A0[0] + Math.sin(t * 30) * 4 * (1 - calm) * ap(t, tpe - .5, .3), A0[1], 1, .9); node(c, B0[0], B0[1], 1, .8, '200,215,255');
  gl(c, [[A0[0] + 40, A0[1]], [B0[0] - 40, B0[1]]], ap(t, tm - .3, .8), WARM, 1.2, .5);
  const mg = ap(t, tma - .3, 1.2); if (mg > 0) { for (let k = 1; k <= 4; k++) for (const s of [-1, 1]) gl(c, bez(A0, [A0[0] + 120, A0[1] + s * k * 70], [B0[0] - 120, B0[1] + s * k * 70], B0, 30), mg, GOLD, 1, .35 - k * .05); const R = rng(41); for (let i = 0; i < 12; i++) { const a = R() * TAU, r0 = 600 + R() * 200, u = clamp((t - tma) * .25 + R() * .1), r = lerp(r0, 230, E.out(u)); star(c, 960 + Math.cos(a) * r, 540 + Math.sin(a) * r * .6, mg * .8, 2, ICE); } }
};
SC.c11_6 = (c, t, D) => {
  const tte = w('ten', 0, 1), tun = w('understand', 0, 3.5), tpi = w('pitching', 0, 5), tre = w('relaxes', 0, 8.5), A0 = [700, 600], B0 = [1220, 600], C0 = [960, 300];
  ring(c, C0[0], C0[1], 90, ap(t, tte - .3, .6), ICE, .4, 1); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * TAU / 10; star(c, C0[0] + Math.cos(a) * 90, C0[1] + Math.sin(a) * 90, ap(t, tte + k * ((D - tte) / 10), .3) * .9, 2.4, GOLD); }
  node(c, A0[0], A0[1], 1, .85); node(c, B0[0], B0[1], 1, .85, '200,215,255');
  if (t > tun - .3) { const R = rng(8); for (let i = 0; i < 7; i++) star(c, B0[0] - 50 + R() * 100, B0[1] - 160 + R() * 70, ap(t, tun - .3 + i * .12, .5) * .9, 1.8, WARM); gl(c, [[B0[0] - 50, B0[1] - 120], [B0[0] + 50, B0[1] - 140]], ap(t, tun + .5, .6), WARM, 1, .4); }
  const pp = ap(t, tpi - .3, .4); if (pp > 0) for (let i = 0; i < 3; i++) { glyph(c, 'arrowUp', A0[0] + 90 + i * 60, A0[1] - 90, .3, pp, '255,160,160', 1.3, 1 - ap(t, tpi + .9, .5), Math.PI / 2); }
  const calm = ap(t, tre - .3, 1.4), pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(A0[0] + 40, B0[0] - 40, u), A0[1] + (1 - calm) * 18 * Math.sin(u * 30 + t * 8) + calm * 8 * Math.sin(u * 6 + t)]); } gl(c, pts, 1, calm > .5 ? GOLD : ICE, 1.3, .6);
};
SC.c11_7 = (c, t, D) => {
  const tte = w('technique', 0, 2), tfa = w('fake', 0, 4), tsc = w('script', 0, 6.5), tba = w('backfires', 0, 8.5), tre = w('real', 0, 10.5), ttr = w('trick', 0, 12), A0 = [720, 560], B0 = [1240, 560];
  const off = io(t, tre - .3, 1.2); node(c, A0[0], A0[1], 1, .85); glyph(c, 'mask', A0[0], A0[1] - 20 * off - 6, 1.2, ap(t, tfa - .3, .6), ICE, 1.6, 1 - off);
  if (off > 0) for (let i = 0; i < 8; i++) star(c, A0[0] - 30 + i * 9, A0[1] + 200 * E.in2(off) - 10, (1 - off) * .7, 1.4, ICE);
  const sp = ap(t, tsc - .3, .5) * (1 - off); if (sp > 0) { glyph(c, 'page', A0[0] - 170, A0[1] - 40, .8, sp, ICE, 1.4, sp); for (let k = 0; k < 4; k++) gl(c, [[A0[0] - 196, A0[1] - 70 + ((k * 20 + t * 30) % 80)], [A0[0] - 144, A0[1] - 70 + ((k * 20 + t * 30) % 80)]], 1, ICE, 1, .4 * sp); }
  const bf = ap(t, tba - .2, .5) * (1 - off); node(c, B0[0] + 40 * bf, B0[1], 1, .8, '200,215,255'); if (bf > 0) ring(c, B0[0] + 40 * bf, B0[1], 56, bf, RED, .7);
  if (off > .5) gl(c, [[A0[0] + 40, A0[1]], [B0[0] - 40, B0[1]]], ap(t, tre + .5, .8), GOLD, 1.4, .6);
  glyph(c, 'cross', 960, 300, .7, ap(t, ttr - .2, .4), '255,150,160', 2, ap(t, tte - .2, .3)); glyph(c, 'mask', 960, 300, .5, ap(t, tte - .2, .5), ICE, 1.2, .7);
};
SC.c11_8 = (c, t, D) => {
  const tru = w('rule', 0, 1), tch = w('change', 0, 6), tch2 = w('change', 1, 8), tpu = w('pushing', 0, 12.5), tdi = w('differently', 0, 17), A0 = [700, 540], B0 = [1220, 540];
  const defB = ap(t, tch - .2, .6) * (1 - ap(t, tch2 - .3, .4)), defA = ap(t, tch2 - .2, .6) * (1 - ap(t, tpu + 1, .6)), relax = ap(t, tdi - .5, 1.2);
  const blob = (x, y, r, d, col, a) => { const pts = []; for (let i = 0; i <= 50; i++) { const an = i / 50 * TAU; pts.push([x + Math.cos(an) * r * (1 + d * .25 * Math.sin(an * 3 + t * 3)), y + Math.sin(an) * r * (1 - d * .3 * Math.cos(an * 2 + t * 2))]); } gl(c, pts, ap(t, tru - .3, .8), col, 1.4, a); };
  blob(A0[0], A0[1], 140, defA, defA > .3 ? RED : WARM, .7); blob(B0[0], B0[1], 140, defB, defB > .3 ? RED : ICE, .7);
  node(c, A0[0], A0[1], 1, .85); node(c, B0[0], B0[1], 1, .8, relax > .5 ? '255,225,190' : '200,215,255');
  if (defB > 0) for (let k = 0; k < 3; k++) glyph(c, 'arrowUp', B0[0] - 180, B0[1] - 40 + k * 40, .25, defB, RED, 1.3, defB, Math.PI / 2);
  if (relax > 0) streamDots(c, B0, A0, t, tdi - .3, 8, WARM, .5, 60);
};
SC.c11_9 = (c, t, D) => {
  const th = w('handing', 0, 2), tac = w('accident', 0, 4.5), tna = w('name', 0, 7.5), N = [640, 540];
  node(c, N[0], N[1]); const pm = ap(t, th - .6, 1); gl(c, [[960, 300], [960, 780]], pm, ICE, 1.8, .7 * (1 + ap(t, tna - .2, .5)));
  streamDots(c, N, [950, 540], t, th - .3, 8, WARM, .7); streamDots(c, [970, 540], [1280, 540], t, tac, 8, WARM, .7); node(c, 1280, 540, ap(t, tac + .3, .6) * .6, 1, '200,215,255');
  if (t > tna) ring(c, 960, 540, 60 + (t - tna) * 200, 1, ICE, .6 * (1 - clamp((t - tna) / 1.5)), 1.6);
};
// ---------- DREAMS
function moonSky(c, t, a = 1) { glyph(c, 'moon', 1500, 230, 1, a, '230,235,255', 1.6, a); G(c, 1500, 230, 160, ICE, .2 * a); }
function sleeper(c, x, y, t, a = 1) { node(c, x, y, a, .8, '200,210,255'); for (let k = 0; k < 2; k++) gl(c, quadPts([x - 30 + k * 34, y - 4], [x - 18 + k * 34, y + 8], [x - 6 + k * 34, y - 4], 8), a, ICE, 1.2, .5 * a); for (let k = 0; k < 3; k++) { const u = (t * .25 + k / 3) % 1; label(c, 'z', x + 60 + u * 60, y - 60 - u * 70, a * (1 - u) * .7, 18 + 10 * u, '210,222,255', 0); } }
SC.c12_1 = (c, t, D) => { const tp = w('pictures', 0, .8), tn = w('night', 0, 4); frameRect(c, 760, 520, 300, 200, ap(t, tp - .3, .6), GOLD, 1 - ap(t, tn - .5, .6), 1.6); moonSky(c, t, ap(t, tn - .6, 1)); sleeper(c, 760, 720, t, ap(t, tn - .3, .8)); };
SC.c12_2 = (c, t, D) => {
  const tb = w('brain', 0, 1), trp = w('replaying', 0, 3), tsh = w('shuffling', 0, 4.5), tdis = w('disagrees', 0, 6.5), tfl = w('flight', 0, 9), tin = w('invent', 0, 12), tse = w('sees', 0, 14);
  moonSky(c, t, .6); const S0 = [560, 760]; sleeper(c, S0[0], S0[1], t);
  const bp0 = ap(t, tb - .3, .6) * (1 - ap(t, tdis, .8)); if (bp0 > 0) { ring(c, 560, 420, 130, bp0, ICE, .5); const R = rng(5), pts = []; for (let i = 0; i < 60; i++) pts.push([560 + (noise1(i * .3 + t) - .5) * 200, 420 + (noise1(i * .3 + 9 + t * .7) - .5) * 200]); gl(c, pts, bp0, '200,170,255', 1, .5 * bp0); if (t > trp) gl(c, circlePts(500, 420, 30, 20, .3, TAU - .3), ap(t, trp, .5) * bp0, ICE, 1.4, .7); if (t > tsh) for (let k = 0; k < 3; k++) frameRect(c, 610 + Math.sin(t * 3 + k * 2) * 20, 420 + (k - 1) * 20, 50, 34, ap(t, tsh + k * .1, .4) * bp0, ICE, .6, 1); }
  const fl = io(t, tfl - .3, 2.6); if (fl > 0) { const pth = bez([S0[0], S0[1] - 20], [700, 400], [1100, 300], [1350, 480], 50), q = pointAt(pth, fl); gl(c, pth, fl, WARM, 1, .35); soulOrb(c, q[0], q[1], 26, t, 1); lattice(c, t * .5, ap(t, tfl, 1.5), { cx: 1400, cy: 520, nx: 2, ny: 2, nz: 2, sp: 70, zoff: 1000, f: 900 }); }
  glyph(c, 'eye', 1400, 840, .9, ap(t, tse - .2, .6), WARM, 1.8); if (t > tin && t < tse) glyph(c, 'cross', 560, 420, .5, ap(t, tin, .4), '255,150,160', 2, 1 - ap(t, tse, .4));
};
SC.c12_3 = (c, t, D) => {
  const tpl = w('place', 0, 2), tve = w('version', 0, 4), tgl = w('glimpsing', 0, 7.5), tli = w('lit', 0, 10), f = 700, camZ = t * 90;
  for (let zi = 0; zi < 16; zi++) { const z = 300 + zi * 150 - (camZ % 150); for (const side of [-1, 1]) for (let r = -1; r <= 1; r++) { const P = (x, y, zz) => [960 + x * f / zz, 540 + y * f / zz], x0 = side * 520, y0 = r * 140; gl(c, [P(x0, y0 - 50, z), P(x0, y0 - 50, z + 130), P(x0, y0 + 50, z + 130), P(x0, y0 + 50, z), P(x0, y0 - 50, z)], 1, '170,150,255', .9, .45 * clamp(1.6 - z / 2000)); } }
  const gp = ap(t, tgl - .3, .5) * (1 - ap(t, tli + .3, 1)); if (gp > 0) { c.setLineDash([6, 8]); frameRect(c, 1360, 420, 140, 110, gp, WARM, gp, 2); c.setLineDash([]); G(c, 1360, 420, 120, WARM, .3 * gp * (.6 + .4 * Math.sin(t * 6))); }
  soulOrb(c, 960 + 40 * Math.sin(t * .8), 560, 24, t, 1);
  glyph(c, 'pyramid', 640, 400, .7, ap(t, tpl - .2, .5) * (1 - ap(t, tve + 1, .5)), '200,170,255', 1.4); glyph(c, 'person', 1280, 680, .8, ap(t, tve - .2, .5) * (1 - ap(t, tgl, .5)), '200,170,255', 1.4);
};
SC.c12_4 = (c, t, D) => {
  const tsc = w('scientific', 0, 2.5), tar = w('art', 0, 4), tso = w('soul', 0, 6.5), ttr = w('translates', 0, 9), tre = w('reception', 0, 13), N = [960, 720];
  lattice(c, t * .4, io(t, 0, 1.6), { cx: 960, cy: 230, nx: 3, ny: 1, nz: 2, sp: 80, zoff: 1200, f: 900 });
  glyph(c, 'atom', 620, 420, .9, ap(t, tsc - .3, .7), '200,180,255', 1.4); glyph(c, 'swirl', 1300, 420, 1, ap(t, tar - .3, .7), WARM, 1.5);
  soulOrb(c, 860, N[1], 40, t, ap(t, tso - .3, .6)); wireSphere(c, 1080, N[1], 60, t, ap(t, ttr - .5, .8));
  if (t > tso) streamDots(c, [960, 330], [860, N[1] - 40], t, tso, 8, WARM, .5);
  if (t > ttr) streamDots(c, [900, N[1]], [1030, N[1]], t, ttr, 6, ICE, .9);
  if (t > tre - .3) for (let k = 0; k < 4; k++) { const u = 1 - ((t - tre) * .5 + k / 4) % 1; ring(c, 960, N[1], 60 + u * 360, ap(t, tre - .3, .5), WARM, .5 * (1 - u)); }
};
SC.c12_5 = (c, t, D) => {
  const tfa = w('faint', 0, 1), tru = w('rustle', 0, 6), tst = w('stars', 0, 8), tbo = w('book', 0, 11), N = [960, 700];
  gl(c, circlePts(960, 2400, 1700, 80, -Math.PI * .7, -Math.PI * .3), io(t, 0, 1.4), '255,200,150', 1.4, .5);
  G(c, 960, 760, 500, '255,170,120', .15 * ap(t, tst - .5, 2));
  if (t > tfa - .3) for (let i = 0; i < 40; i++) { const R = rng(i + 200), x = 260 + R() * 1400, y = 200 + R() * 380, tw = .4 + .6 * Math.abs(Math.sin(t * (2 + R() * 4) + i)); star(c, x, y, ap(t, tru - .3 + R() * .8, .6) * tw * .9, 1.3 + R() * 1.2, R() > .5 ? WARM : ICE); }
  node(c, N[0], N[1], ap(t, tfa - .3, .6), .7); for (let k = 0; k < 3; k++) { const u = 1 - ((t * .4 + k / 3) % 1); ring(c, N[0], N[1], 30 + u * 150, ap(t, tfa, .6), ICE, .35 * (1 - u)); }
  const bp = ap(t, tbo - .3, .6); glyph(c, 'book', 1460, 760, 1, bp, GOLD, 1.6); label(c, 'II', 1460, 768, bp, 22, '255,226,170', 2);
};
SC.c12_6 = (c, t, D) => {
  const tde = w('decisions', 0, 2), tca = w('caveat', 0, 5), tgu = w('guarantee', 0, 7), tva = w('variant', 0, 12), tpr = w('prophecy', 0, 13.5);
  const L0 = [640, 500], R0 = [1280, 500]; moonSky(c, t, .5);
  c.setLineDash([8, 10]); frameRect(c, L0[0], L0[1], 360, 240, ap(t, tde - .4, .7), '200,170,255', .8, 1.6); c.setLineDash([]); soulOrb(c, L0[0], L0[1], 26, t, ap(t, tde - .2, .6));
  frameRect(c, R0[0], R0[1], 360, 240, ap(t, tgu - .3, .7), GOLD, .9, 2); node(c, R0[0], R0[1], ap(t, tgu, .6), .6);
  const eq = ap(t, tgu + .4, .5); gl(c, [[920, 480], [1000, 480]], eq, ICE, 2, .8); gl(c, [[920, 520], [1000, 520]], eq, ICE, 2, .8); gl(c, [[930, 550], [990, 450]], ap(t, tgu + .8, .4), '255,150,160', 2.4, 1);
  glyph(c, 'crystal', 960, 800, .8, ap(t, tpr - .3, .5), '200,180,255', 1.5); glyph(c, 'cross', 960, 800, .9, ap(t, tpr + .2, .4), '255,150,160', 2.2);
  if (t > tca) ring(c, 960, 500, 400, ap(t, tca, 1), ICE, .15, 1);
};
SC.c12_7 = (c, t, D) => {
  const tfe = w('feeling', 0, 3.5), tli = w('lightness', 0, 6), the = w('heaviness', 0, 7), tid = w('ideas', 0, 9), tsh = w('shower', 0, 12), twa = w('walk', 0, 13), tas = w('asleep', 0, 14), tra = w('random', 0, 17), tba = w('back', 0, 19.5);
  const S0 = [960, 560]; moonSky(c, t, .45); sleeper(c, 560, 380, t, .5 * (1 - ap(t, tid - .5, .6))); soulOrb(c, S0[0], S0[1] - 60 * ap(t, tli - .2, .8) * (1 - ap(t, the - .2, .5)) + 50 * ap(t, the - .2, .5) * (1 - ap(t, tid - .5, .5)), 50, t, ap(t, tfe - .5, .7));
  const P = [[520, 760, tsh, 'rain'], [960, 860, twa, 'walk'], [1400, 760, tas, 'moon']];
  P.forEach(([x, y, t0, kind]) => { const p = ap(t, t0 - .2, .5); if (p <= 0) return; if (kind === 'rain') for (let k = 0; k < 7; k++) { const yy = y - 80 + ((t * 120 + k * 23) % 90); gl(c, [[x - 45 + k * 15, yy], [x - 48 + k * 15, yy + 14]], p, ICE, 1.2, .6); } if (kind === 'walk') for (let k = 0; k < 6; k++) star(c, x - 100 + k * 40, y - (k % 2) * 14, p * (.3 + .7 * ((t * 2 + k * .3) % 1 < .5)), 2, ICE); if (kind === 'moon') glyph(c, 'moon', x, y - 30, .6, p, ICE, 1.4); star(c, x, y - 130, ap(t, Math.max(t0, tid) + .3, .5), 3.5, WARM); });
  if (t > tba - .3) { const u = io(t, tba - .3, 1.5); P.forEach(([x, y]) => star(c, lerp(x, S0[0], u), lerp(y - 130, S0[1], u), 1 - u * .5, 3, WARM)); }
  if (t > tra - .3) ring(c, S0[0], S0[1], 90, ap(t, tra - .3, .8), GOLD, .6, 1.4, -Math.PI / 2);
};
SC.c12_8 = (c, t, D) => {
  const ttr = w('true', 0, 1), tin = w('intuition', 0, 6.5), tre = w('respect', 0, 8.5), N = [960, 560];
  glyph(c, 'q', 960, 300, .7, ap(t, ttr - .3, .5), ICE, 1.6, 1 - ap(t, tin - .5, .6)); node(c, N[0], N[1], 1, .9);
  const pc = ap(t, tin - .3, .8); if (pc > 0) { ring(c, N[0], N[1], 140, pc, ICE, .5, 1.2); const a = -Math.PI / 2 + .6 * Math.sin(t * 1.4) * Math.exp(-Math.max(0, t - tin) * .6); gl(c, [[N[0], N[1]], [N[0] + Math.cos(a) * 120, N[1] + Math.sin(a) * 120]], pc, GOLD, 2, .9); }
  ring(c, N[0], N[1], 170, ap(t, tre - .2, 1), GOLD, .6, 1.4, -Math.PI / 2);
};
// ---------- THE FILM (Tufti)
function filmStrip(c, y, t, p, run = 0, a = 1, filled = () => 0) { const fw = 220, fh = 150, gap = 30, off = run % (fw + gap); for (let i = -1; i < 9; i++) { const x = 140 + i * (fw + gap) + off, aa = a * clamp(1 - Math.abs(x - 960) / 1100); frameRect(c, x, y, fw, fh, p, ICE, aa * .8, 1.3); for (let k = 0; k < 7; k++) { G(c, x - fw / 2 + 16 + k * 31, y - fh / 2 - 18, 6, ICE, .45 * aa); G(c, x - fw / 2 + 16 + k * 31, y + fh / 2 + 18, 6, ICE, .45 * aa); } const fv = filled(x); if (fv > 0) { G(c, x, y, 100, WARM, .25 * fv * aa); star(c, x, y, fv * aa, 3, WARM); } } gl(c, [[0, y - fh / 2 - 32], [W, y - fh / 2 - 32]], p, ICE, 1, .3 * a); gl(c, [[0, y + fh / 2 + 32], [W, y + fh / 2 + 32]], p, ICE, 1, .3 * a); }
SC.c13_1 = (c, t, D) => {
  const tb = w('books', 0, .8), ttu = w('tufti', 0, 4.5), tte = w('temple', 0, 8.5), tth = w('three', 0, 10.5), tfr = w('freaks', 0, 14);
  for (let i = 0; i < 5; i++) glyph(c, 'book', 360 + i * 70, 820, .7, ap(t, tb - .4 + i * .08, .5), ICE, 1.2, .6);
  const tp = ap(t, ttu - .3, .8); glyph(c, 'book', 1500, 790, 1, tp, GOLD, 1.8); label(c, 'TUFTI', 1500, 900, tp * .9, 20, '255,226,170', 6);
  glyph(c, 'pyramid', 960, 520, 2.4, io(t, tte - .6, 1.4), GOLD, 1.6); glyph(c, 'ankh', 960, 460, 1.2, ap(t, tte, 1), WARM, 2); G(c, 960, 460, 160, WARM, .3 * ap(t, tte, 1));
  if (t > tth) for (let k = 0; k < 3; k++) ring(c, 960, 520, 300 + k * 40, ap(t, tth + k * .2, .8), GOLD, .25, 1, -Math.PI / 2);
  if (t > tfr) for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + t, u = clamp((t - tfr) / 1.4); star(c, 960 + Math.cos(a) * 200 * u, 460 + Math.sin(a) * 140 * u, (1 - u) * .9, 2, WARM); }
};
SC.c13_2 = (c, t, D) => {
  const tth = w('theatrics', 0, 1), tfi = w('film', 0, 5), tch = w('character', 0, 7), tmo = w('movie', 0, 9), tkn = w('know', 0, 11);
  const sp = ap(t, tfi - .5, 1); filmStrip(c, 540, t, sp, t > tfi ? (t - tfi) * 60 : 0, sp, x => Math.abs(x - 960) < 120 ? ap(t, tch - .3, .5) : 0);
  if (t > tch) node(c, 960, 560, ap(t, tch - .2, .5), .55);
  const pb = ap(t, tmo - .3, .8); if (pb > 0) projector(c, [960, 120], [960, 540], 300, 0, pb, '220,230,255', .8);
  glyph(c, 'ankh', 960, 250, .6, ap(t, tth - .3, .5), WARM, 1.5, 1 - ap(t, tfi - .6, .5));
  if (t > tkn) ring(c, 960, 560, 40, 1, ICE, .3 * Math.abs(Math.sin(t * 2)), 1);
};
SC.c13_3 = (c, t, D) => {
  const ttw = w('two', 0, .8), tou = w('outer', 0, 2), tin = w('inner', 0, 5), tdi = w('dissolved', 0, 9.5), tsw = w('swept', 0, 12), tlo = w('lost', 0, 14), tas = w('asleep', 0, 16);
  const O0 = [660, 500], I0 = [1300, 500];
  frameRect(c, O0[0], O0[1], 520, 340, ap(t, tou - .3, .8), ICE, .8, 1.8); frameRect(c, I0[0], I0[1], 420, 300, ap(t, tin - .3, .8), '200,170,255', .8, 1.8);
  if (t > tou) { const lines = flowLines('scr', [], 8, 380, 620); c.save(); c.beginPath(); c.rect(O0[0] - 258, O0[1] - 168, 516, 336); c.clip(); drawFlow(c, lines, t, ap(t, tou, .8), .8, 200); c.restore(); }
  if (t > tin) { const pts = []; for (let i = 0; i < 80; i++) { const a = i * .3 + t * .8, r = 30 + 90 * noise1(i * .2 + t * .5); pts.push([I0[0] + Math.cos(a) * r, I0[1] + Math.sin(a) * r * .7]); } gl(c, pts, ap(t, tin, .8), '200,170,255', 1, .45); }
  const half = io(t, tsw - .3, 1) * (1 - io(t, tlo - .3, 1)), toIn = io(t, tlo - .3, 1.2), N = [lerp(960, lerp(O0[0] + 150, I0[0], toIn), Math.max(half, toIn) > 0 ? 1 : ap(t, tdi, 1)), 540 + 220 * (1 - ap(t, tdi - .3, 1))];
  node(c, N[0], N[1], ap(t, ttw - .3, .6), .7, '200,215,255');
  if (t > tas) for (let k = 0; k < 2; k++) gl(c, quadPts([N[0] - 26 + k * 30, N[1] - 4], [N[0] - 15 + k * 30, N[1] + 6], [N[0] - 4 + k * 30, N[1] - 4], 8), ap(t, tas, .5), ICE, 1.2, .7);
};
SC.c13_4 = (c, t, D) => {
  const twa = w('wake', 0, 2.5), tat = w('attention', 0, 4), tsc = w('scene', 0, 6), tdr = w('dragged', 0, 7.5), ttr = w('tracking', 0, 10), tdre = w('dream', 0, 12.5), N = [960, 560];
  const open = ap(t, twa - .1, .6); const lid = 1 - open; glyph(c, 'eye', N[0], N[1] - 160, 1.3, 1, open > .5 ? WARM : ICE, 1.8, .3 + .7 * open); if (lid > 0) gl(c, [[N[0] - 90, N[1] - 160], [N[0] + 90, N[1] - 160]], 1, '10,12,24', 50 * lid, 1);
  node(c, N[0], N[1], 1, .9); ring(c, N[0], N[1], 60 + 180 * open, open, GOLD, .5 * (1 - open * .5), 1.4);
  const tg = [1500, 380]; if (t > tat - .2) { gl(c, [N, tg], ap(t, tat - .2, .5), WARM, 1, .5); star(c, tg[0], tg[1], ap(t, tat, .5), 4, WARM); }
  if (t > tdr - .3 && t < ttr) { const u = ap(t, tdr - .3, .5); gl(c, [[N[0] - 30, N[1]], [420, 700]], u, RED, 1.4, .7); frameRect(c, 380, 720, 120, 80, u, '255,150,150', .7, 1.4); }
  if (t > ttr - .2) for (let i = 0; i < 9; i++) { const a = -2.6 + i * .6, x = N[0] + Math.cos(a) * 320, y = N[1] + Math.sin(a) * 220; star(c, x, y, ap(t, ttr - .2 + i * .15, .4) * .8, 2.4, i % 3 ? ICE : WARM); }
  if (t > tdre) G(c, N[0], N[1], 400, WARM, .35 * (1 - clamp((t - tdre) / 1.4)));
};
SC.c13_5 = (c, t, D) => {
  const tcu = w('cue', 0, 1.5), tdo = w('doorway', 0, 4), tph = w('phone', 0, 5.5), taw = w('awake', 0, 8.5), tra = w('rarely', 0, 11), tye = w('yes', 0, 12.5);
  glyph(c, 'door', 640, 520, 1.6, ap(t, tdo - .4, .8), GOLD, 1.8); glyph(c, 'phone', 1280, 520, 1.4, ap(t, tph - .3, .7), ICE, 1.8);
  const ping = (x, y, t0) => { if (t > t0) ring(c, x, y, 40 + (t - t0) * 200, 1, WARM, .7 * (1 - clamp((t - t0) / 1.2)), 2); };
  ping(640, 500, tdo + .3); ping(1280, 500, tph + .3); if (t > taw) { ping(640, 500, taw); ping(1280, 500, taw + .2); }
  const R = rng(77); for (let i = 0; i < 24; i++) { const lit = [5, 13, 19].includes(i) ? ap(t, tye - .2 + i * .01, .5) : 0; star(c, 480 + i * 40, 840, ap(t, tra - .4 + i * .02, .3) * (.25 + .75 * lit), 2.4, lit > .5 ? WARM : ICE); }
  glyph(c, 'q', 960, 300, .6, ap(t, tcu - .3, .5), ICE, 1.5, 1 - ap(t, tdo - .5, .5));
};
SC.c13_6 = (c, t, D) => {
  const tco = w('composing', 0, 1), tar = w('arguing', 0, 4), tdo = w('done', 0, 7), tfr = w('frames', 0, 9), tne = w('next', 0, 11.5);
  const run = t > tne ? (t - tne) * -120 : 0; filmStrip(c, 540, t, ap(t, 0, .8), run, 1, x => x > 1100 ? ap(t, tfr + (x - 1100) / 400, .8) : (Math.abs(x - 960 - (run % 250)) < 100 ? 1 : 0));
  const cur = [960 + (run % 250 === 0 ? 0 : 0), 540]; if (t > tdo - .3) glyph(c, 'check', 960, 400, .6, ap(t, tdo - .3, .4), ICE, 2, 1 - ap(t, tne, .6));
  if (t > tar - .2 && t < tdo) { const u = ap(t, tar - .2, .3); for (let k = 0; k < 3; k++) { const v = (t * 2 + k / 3) % 1; ring(c, 960, 540, 40 + v * 80, u, RED, .5 * (1 - v)); } }
  node(c, 960, 700, 1, .7); if (t > tfr) gl(c, [[960, 680], [1210, 560]], ap(t, tfr - .2, .5), WARM, 1.2, .6);
};
function plait(c, base, top, t, p, col, a = 1) { for (let s = 0; s < 3; s++) { const pts = []; for (let i = 0; i <= 50; i++) { const u = i / 50, x = lerp(base[0], top[0], u) + Math.sin(u * 14 + s * TAU / 3 - t * 2) * 16 * (1 - u * .5), y = lerp(base[1], top[1], u); pts.push([x, y]); } gl(c, pts, p, col, 1.3, a); } }
SC.c13_7 = (c, t, D) => {
  const tbr = w('braid', 0, 3), tsh = w('shoulder', 0, 7), tac = w('activate', 0, 10), tho = w('hold', 0, 11.5), tgo = w('go', 0, 14), tca = w('carry', 0, 15.5);
  const walk = io(t, tca - .3, D - tca), N = [800 + 300 * walk, 700], base = [N[0] - 6, N[1] - 30], top = [N[0] - 120, 330], act = ap(t, tac - .2, .8), rel = ap(t, tgo - .2, 1);
  node(c, N[0], N[1], 1, .9);
  if (t > tsh - .2) { ell(c, N[0] - 4, N[1] - 34, 34, 12, ap(t, tsh - .2, .6), ICE, .5, 1.2); }
  plait(c, base, top, t, ap(t, tbr - .4, 1.4) * (1 - rel), act > .5 ? GOLD : ICE, .7 + .3 * act); if (act > 0) G(c, top[0], top[1], 120, WARM, .4 * act * (1 - rel));
  const fp = ap(t, tho - .3, .8); frameRect(c, top[0] - 40, top[1] - 120, 300, 190, fp, GOLD, 1 - rel * .6, 2); if (fp > 0) soulOrb(c, top[0] - 40, top[1] - 120, 26, t, fp * (1 - rel * .4));
};
SC.c13_8 = (c, t, D) => {
  const tco = w('costume', 0, 1), twa = w('waking', 0, 4), tcu = w('current', 0, 6.5), tcp = w('composing', 0, 10), tsa = w('same', 0, 13), tou = w('outfit', 0, 14.5);
  const merge = io(t, tsa - .3, 1.4), C0 = [960, 520], ys = [300, 540, 780], L = [[twa, 'eye', 'pend'], [tcu, 'frame', 'mirror'], [tcp, 'next', 'slide']];
  L.forEach(([t0, a, b], i) => { const p = ap(t, t0 - .3, .6); const lx = lerp(560, C0[0], merge), rx = lerp(1360, C0[0], merge), y = lerp(ys[i], C0[1], merge), aa = 1 - merge;
    if (a === 'eye') glyph(c, 'eye', lx, y, .8, p, WARM, 1.6, aa); if (a === 'frame') frameRect(c, lx, y, 150, 100, p, ICE, aa, 1.6); if (a === 'next') { frameRect(c, lx - 50, y, 90, 64, p, ICE, aa * .6, 1.2); frameRect(c, lx + 50, y, 90, 64, p, GOLD, aa, 1.6); }
    gl(c, [[lx + 110, y], [rx - 110, y]], p, ICE, 1, .35 * aa);
    if (b === 'pend') { const an = u => swingT(u, .4, 2.2); pendulum(c, [rx, y - 90], 110, an(t), p * aa, { r: 8 }); } if (b === 'mirror') { gl(c, [[rx, y - 60], [rx, y + 60]], p, ICE, 1.8, aa); star(c, rx - 40, y, p * aa, 3, WARM); star(c, rx + 40, y, p * aa * .5, 3, WARM); } if (b === 'slide') { frameRect(c, rx, y, 130, 90, p, GOLD, aa, 1.8); for (let k = 0; k < 3; k++) ring(c, rx, y, 10 + k * 12, p, GOLD, .6 * aa); } });
  glyph(c, 'ankh', 960, 520, 1.5, ap(t, tco - .3, .6), WARM, 1.6, 1 - ap(t, twa - .7, .5));
  if (merge > 0) { mandala(c, C0[0], C0[1], 70, t, merge, merge); }
};
// ---------- WHERE PEOPLE GET IT WRONG
function mistakeRow(c, cur, p) { for (let i = 0; i < 5; i++) { const x = 960 + (i - 2) * 90, y = 170, on = i === cur, done = i < cur; ring(c, x, y, on ? 22 : 16, p, on ? '255,150,160' : done ? GOLD : ICE, on ? 1 : .5, on ? 1.8 : 1.2); label(c, String(i + 1), x, y + 7, p * (on ? 1 : .6), on ? 20 : 16, on ? '255,200,200' : '210,222,255', 0); } }
SC.c14_1 = (c, t, D) => {
  const tto = w('together', 0, 1.5), tbr = w('break', 0, 4.5), tmi = w('misread', 0, 8), two = w('worse', 0, 11.5), C0 = [960, 520];
  mandala(c, C0[0], C0[1], 70, t, io(t, 0, 1.6), 1); const cr = ap(t, tbr - .2, .8);
  if (cr > 0) for (let k = 0; k < 5; k++) { const a = k * TAU / 5 + .3, z = [[C0[0], C0[1]]]; let x = C0[0], y = C0[1]; for (let i = 0; i < 6; i++) { x += Math.cos(a + (i % 2 ? .4 : -.4)) * 40; y += Math.sin(a + (i % 2 ? .4 : -.4)) * 40; z.push([x, y]); } gl(c, z, cr, RED, 1.6, .85); }
  glyph(c, 'page', 1460, 520, 1, ap(t, tmi - .3, .6), ICE, 1.5); if (t > tmi) { const z = []; for (let i = 0; i <= 10; i++) z.push([1420 + i * 8, 500 + (i % 2 ? -12 : 12)]); gl(c, z, ap(t, tmi + .3, .5), RED, 1.8, .9); }
  glyph(c, 'arrowUp', 480, 560, .8, ap(t, two - .3, .6), '255,150,160', 2, 1, Math.PI);
};
SC.c14_2 = (c, t, D) => {
  mistakeRow(c, 0, 1); const twa = w('waiting', 0, 2.5), tde = w('deliver', 0, 6), tdt = w('determination', 0, 9.5), tac = w('act', 0, 11.5), tdp = w('depends', 0, 15);
  const F = [960, 420]; frameRect(c, F[0], F[1], 260, 160, ap(t, twa - .3, .6), GOLD, .8, 1.6); star(c, 1500, 300, ap(t, twa, .6), 5, WARM);
  if (t > tde - .2 && t < tdt) { c.setLineDash([6, 10]); gl(c, [[1480, 320], [1200, 520]], ap(t, tde - .2, .8), ICE, 1.2, .5); c.setLineDash([]); }
  const go = io(t, tac, D - tac), N = [lerp(700, 1300, go), 760]; node(c, N[0], N[1], 1, .85);
  glyph(c, 'arrowUp', 560, 640, 1, ap(t, tdt - .3, .6), GOLD, 2.2); if (t > tdp) ring(c, N[0], N[1], 60, ap(t, tdp, .6), GOLD, .5, 1.2);
  if (t > tdt && t < tac + .5) for (let k = 0; k < 3; k++) glyph(c, 'cross', 700, 760, .5, ap(t, tdt, .3), '255,150,160', 2, 1 - ap(t, tac, .4));
};
SC.c14_3 = (c, t, D) => {
  mistakeRow(c, 1, 1); const tpo = w('positivity', 0, 2), tpr = w('pretending', 0, 4), tan = w('annoyed', 0, 6.5), tde = w('decide', 0, 9), tfa = w('faking', 0, 11), tru = w('rule', 0, 13.5), tba = w('bad', 0, 16), N = [800, 560], E0 = [1300, 520];
  const paint = ap(t, tpr - .3, .6) * (1 - ap(t, tan - .2, .5)); node(c, N[0], N[1], 1, .9, t > tan ? '255,200,180' : WARM);
  if (paint > 0) { ring(c, N[0], N[1], 70, paint, GOLD, 1, 6); const cr = ap(t, tpr + 1, .6); for (let k = 0; k < 3; k++) gl(c, [[N[0] - 40 + k * 30, N[1] - 60], [N[0] - 30 + k * 30, N[1] - 30], [N[0] - 44 + k * 30, N[1] - 10]], cr, '10,10,20', 3, paint); }
  const m = io(t, tde, 1.4); spiky(c, E0[0], E0[1], 60, ap(t, tpo - .3, .6), RED, 1 - m, t * .3); flower(c, E0[0], E0[1], 110, m, GOLD, m, t * .2);
  glyph(c, 'mask', N[0], N[1] - 160, .7, ap(t, tfa - .3, .5), ICE, 1.4, 1 - ap(t, tfa + 1, .5)); if (t > tfa) glyph(c, 'cross', N[0], N[1] - 160, .7, ap(t, tfa + .3, .4), '255,150,160', 2, 1 - ap(t, tfa + 1, .5));
  ring(c, N[0], N[1], 130, ap(t, tru - .3, 1), WARM, .5, 1.2, -Math.PI / 2);
  if (t > tba - .2) for (let k = 0; k < 8; k++) { const yy = N[1] - 260 + ((t * 100 + k * 30) % 120); gl(c, [[N[0] - 80 + k * 22, yy], [N[0] - 84 + k * 22, yy + 14]], ap(t, tba - .2, .5), ICE, 1.1, .5); }
};
SC.c14_4 = (c, t, D) => {
  mistakeRow(c, 2, 1); const tbl = w('blaming', 0, 3), tmi = w('mirror', 0, 5.5), tlo = w('loss', 0, 9), till = w('illness', 0, 10), tfa = w('fault', 0, 12), tus = w('useful', 0, 15.5), tch = w('choose', 0, 19), tve = w('verdict', 0, 21), N = [960, 600];
  gl(c, [[1240, 360], [1240, 820]], ap(t, tmi - .3, .8), ICE, 1.6, .5);
  const ev = [[tlo, 'circle', [560, 360]], [till, 'cross', [480, 600]], [tfa, 'bolt', [600, 820]]]; const fade = ap(t, tus - .2, 1.2);
  ev.forEach(([t0, g, q]) => { const p = ap(t, t0 - .3, .5); glyph(c, g, q[0], q[1], .55, p, '255,150,160', 1.6, 1 - fade * .7); if (t > tbl) { gl(c, [[q[0] + 50, q[1]], [N[0] - 50, N[1]]], p, RED, 1.2, .55 * (1 - fade)); } });
  node(c, N[0], N[1], 1, .9, fade < .5 && t > tbl ? '255,190,170' : WARM);
  const fw = io(t, tch - .2, 1.2); gl(c, [[N[0] + 40, N[1]], [N[0] + 40 + 560 * fw, N[1] - 160 * fw]], fw, GOLD, 2, .9); if (fw > .9) star(c, N[0] + 600, N[1] - 160, 1, 4, WARM);
  if (t > tve - .3) { frameRect(c, 560, 600, 140, 140, ap(t, tve - .3, .5), ICE, .4, 1.2); glyph(c, 'cross', 560, 600, .8, ap(t, tve + .2, .4), ICE, 1.6, .6); }
};
SC.c14_5 = (c, t, D) => {
  mistakeRow(c, 3, 1); const tex = w('ex', 0, 2.5), tbo = w('boss', 0, 4.5), tpu = w('pushing', 0, 9), tsl = w('slides', 0, 11), N = [600, 600], F = [1240, 520];
  const own = io(t, tsl - .2, 1.2); frameRect(c, F[0], F[1], 380, 260, ap(t, tex - .4, .6), own > .5 ? GOLD : '255,150,160', 1, 1.8);
  glyph(c, 'person', F[0] - 60, F[1], .9, ap(t, tex - .2, .5), '200,215,255', 1.5, 1 - own); glyph(c, 'briefcase', F[0] + 80, F[1], .6, ap(t, tbo - .2, .5), '200,215,255', 1.5, 1 - own);
  node(c, lerp(N[0], F[0], own), lerp(N[1], F[1], own), 1, .85);
  if (t > tpu - .3 && own < .5) for (let k = 0; k < 3; k++) { const v = (t * 1.5 + k / 3) % 1; gl(c, [[N[0] + 60 + v * 300, N[1] - 30 + k * 30], [N[0] + 100 + v * 300, N[1] - 40 + k * 30]], ap(t, tpu - .3, .4), RED, 1.6, .7 * (1 - v)); }
  if (own > .5) for (let k = 0; k < 3; k++) ring(c, F[0], F[1], 20 + k * 22, own, GOLD, .5);
};
SC.c14_6 = (c, t, D) => {
  mistakeRow(c, 4, 1); const tpe = w('pendulum', 0, 4), tob = w('obsessing', 0, 5.5), tpa = w('panicking', 0, 7), tar = w('arguing', 0, 10), tim = w('importance', 0, 13.5), tco = w('costume', 0, 15.5), PV = [960, 260];
  const sw = ap(t, tpe - .5, 1), an = u => swingT(u, .4 * sw, 2.6), b = [PV[0] + Math.sin(an(t)) * 360, PV[1] + Math.cos(an(t)) * 360]; gl(c, [PV, b], sw, '220,230,255', 1.2, .7 * sw); G(c, PV[0], PV[1], 24, ICE, .6 * sw);
  const reveal = ap(t, tco - .3, .8); mandala(c, b[0], b[1], 30, t, 1, 1 - reveal); if (reveal > 0) { G(c, b[0], b[1], 100, '255,200,130', .35 * reveal); star(c, b[0], b[1], reveal, 10, '255,240,220'); }
  const ob = ap(t, tob - .3, .5), pan = ap(t, tpa - .2, .4); if (ob > 0) { const a = t * 4; node(c, b[0] + Math.cos(a) * 110 + Math.sin(t * 40) * 5 * pan, b[1] + Math.sin(a) * 70, ob, .6, pan > .5 ? '255,180,170' : WARM); }
  if (t > tar - .3) { const R = rng(4); for (let i = 0; i < 6; i++) { const x = 300 + R() * 1300, y = 820 + R() * 100; star(c, x, y, ap(t, tar - .3, .5) * .8, 2.2, ICE); if (i) glyph(c, 'bolt', (x + 300 + R() * 1300) / 2, y - 20, .25, ap(t, tar + i * .1, .3), RED, 1.2, .7 * (1 - ap(t, tim + 1, .6))); } }
  if (t > tim - .2) ring(c, b[0], b[1], 60 + 10 * Math.sin(t * 6), ap(t, tim - .2, .5), RED, .6);
};
SC.c14_7 = (c, t, D) => {
  const tbe = w('believe', 0, 2.5), tte = w('test', 0, 4.5), tli = w('lightly', 0, 7.5), tto = w('tool', 0, 9), tru = w('rulebook', 0, 11), tbr = w('breaking', 0, 12.5), N = [800, 600];
  glyph(c, 'cross', 600, 330, .6, ap(t, tbe - .2, .4), ICE, 1.4, .6 * (1 - ap(t, tte, .5))); glyph(c, 'flask', 960, 340, 1.1, ap(t, tte - .3, .7), GOLD, 2); glyph(c, 'check', 1060, 290, .5, ap(t, tte + .5, .4), GOLD, 2.2);
  node(c, N[0], N[1], 1, .85); const tl = ap(t, tto - .3, .6), G0 = [1160, 640]; glyph(c, 'lens', G0[0], G0[1], .7, tl, ICE, 1.6);
  const slack = ap(t, tli - .3, 1), pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([lerp(N[0] + 30, G0[0] - 50, u), lerp(N[1], G0[1], u) + 70 * slack * Math.sin(u * Math.PI) * (1 + .1 * Math.sin(t * 1.5))]); } gl(c, pts, ap(t, tli - .3, .6), GOLD, 1.3, .7);
  const rb = ap(t, tru - .3, .5) * (1 - ap(t, tbr + .2, .8)); glyph(c, 'book', 1500, 800, .8, rb, ICE, 1.4, rb); if (rb > 0) for (let k = 0; k < 4; k++) ring(c, 1500 + (k - 1.5) * 20, 800, 12, rb, ICE, .4 * rb);
};
// ---------- ONE PROBLEM, START TO FINISH
const STEPS15 = ['scales', 'pend', 'mirror', 'arrowUp', 'frame', 'wave', 'heart'];
function stepTrack(c, cur, p) { const y = 930; gl(c, [[600, y], [1320, y]], p, DIM, 1, .35); STEPS15.forEach((s, i) => { const x = 600 + i * 120, on = i === cur, done = i < cur, col = on ? WARM : done ? GOLD : ICE, a = p * (on ? 1 : done ? .7 : .4); ring(c, x, y, on ? 26 : 20, p, col, a, on ? 1.8 : 1.2);
  if (s === 'scales') { gl(c, [[x - 12, y - 2], [x + 12, y - 2]], p, col, 1.2, a); gl(c, [[x, y - 2], [x, y + 10]], p, col, 1.2, a); } else if (s === 'pend') { gl(c, [[x, y - 12], [x + 6, y + 6]], p, col, 1.2, a); star(c, x + 6, y + 6, a, 2, col); } else if (s === 'mirror') gl(c, [[x, y - 12], [x, y + 12]], p, col, 1.6, a); else if (s === 'frame') frameRect(c, x, y, 22, 16, p, col, a, 1.2); else if (s === 'wave') { const pts = []; for (let k = 0; k <= 10; k++) pts.push([x - 12 + k * 2.4, y + 5 * Math.sin(k)]); gl(c, pts, p, col, 1.2, a); } else glyph(c, s, x, y, .2, p, col, 1.2, a); }); }
SC.c15_1 = (c, t, D) => {
  const tsi = w('situation', 0, 1.5), tst = w('stuck', 0, 5), tjo = w('job', 0, 6.5), tou = w('out', 0, 8.5), N = [800, 540];
  stepTrack(c, -1, ap(t, tsi - .3, 1)); const box = ap(t, tst - .3, .8); frameRect(c, N[0], N[1], 300, 240, box, '200,200,220', .8, 1.8); for (let k = 1; k < 6; k++) gl(c, [[N[0] - 150 + k * 50, N[1] - 120], [N[0] - 150 + k * 50, N[1] + 120]], box, '200,200,220', 1, .4);
  node(c, N[0], N[1] + 30, 1, .8, '220,210,200'); glyph(c, 'briefcase', N[0], N[1] - 60, .6, ap(t, tjo - .3, .5), ICE, 1.4);
  glyph(c, 'door', 1360, 560, 1.3, ap(t, tou - .3, .8), GOLD, 1.8); G(c, 1360, 540, 140, WARM, .3 * ap(t, tou, .8));
};
SC.c15_2 = (c, t, D) => {
  stepTrack(c, 0, 1); const tne = w('need', 0, 2.5), tbu = w('bump', 0, 6), tlo = w('lower', 0, 11), tan = w('another', 0, 15.5);
  const bump = -200 * (ap(t, tne - .3, 1) * .6 + ap(t, tbu - .3, 1) * .4) * (1 - io(t, tlo - .2, 1.6) * .9);
  const P = fabric(c, (x, z) => bump * Math.exp(-(x * x + z * z) / (2 * 180 * 180)), { cy: 440, base: 280, a: .85, col: bump < -120 ? '255,150,160' : '150,180,255' }); const top = P(0, 0); node(c, top[0], top[1] - 40, 1, .8);
  const pa = io(t, tan - .2, 1.2); if (pa > 0) { gl(c, bez([top[0], top[1] - 40], [1200, top[1] - 60], [1400, 300], [1640, 280], 30), pa, GOLD, 1.6, .8); gl(c, bez([top[0], top[1] - 40], [700, top[1] - 60], [520, 300], [300, 300], 30), pa, ICE, 1.4, .6); }
};
SC.c15_3 = (c, t, D) => {
  stepTrack(c, 1, 1); const tpe = w('pendulums', 0, .5), tfi = w('fight', 0, 12), tho = w('hooks', 0, 14), tpa = w('paying', 0, 15.5), N = [960, 800];
  const P3 = [[w('headlines', 0, 4), 'page', 520], [w('scroll', 0, 6.5), 'swirl', 960], [w('chat', 0, 9), 'envelope', 1400]];
  node(c, N[0], N[1], 1, .85); const stop = ap(t, tpa - .2, .8);
  P3.forEach(([t0, g, x], i) => { const p = ap(t, t0 - .3, .6), an = u => swingT(u, .35, 2.3 + i * .3, i), piv = [x, 160]; const b = pendulum(c, piv, 300, an(t), p, { bob: g, r: 13, trail: trailOf(piv, 300, an, t, 16) }); if (b && p > .5) { streamDots(c, N, b, t, t0, 6, '255,170,160', .6, 0, 1 - stop); if (t > tho) ring(c, b[0], b[1], 50, ap(t, tho + i * .2, .5), WARM, .7); } });
};
SC.c15_4 = (c, t, D) => {
  stepTrack(c, 2, 1); const tre = w('rejections', 0, 2.5), tty = w('typical', 0, 5), twe = w('weeks', 0, 8.5), tca = w('catch', 0, 11.5), tch = w('change', 0, 13), tgl = w('glass', 0, 16), N = [560, 520];
  mirrorPlane(c, MX, t, 1, ICE, 520); const gd = io(t, tch - .2, 1.2), rf = io(t, tgl - .2, D - tgl + .2);
  node(c, N[0], N[1], 1, .9, gd > .5 ? '255,225,170' : t > tty ? '255,185,170' : WARM); node(c, refl(N[0]), N[1], .6, .9, rf > .5 ? '255,225,170' : '255,185,170');
  [0, 1].forEach(i => { glyph(c, 'envelope', N[0] - 100 + i * 120, N[1] - 190, .5, ap(t, tre - .2 + i * .4, .5), ICE, 1.4); glyph(c, 'cross', N[0] - 100 + i * 120, N[1] - 190, .5, ap(t, tre + .3 + i * .4, .3), '255,150,160', 2); });
  if (t > tty) spiky(c, N[0], N[1] + 170, 36, ap(t, tty - .2, .5), RED, 1 - gd, t); if (t > twe) spiky(c, refl(N[0]), N[1] + 170, 46, ap(t, twe - .3, .6), RED, 1 - rf, -t);
  if (t > tca) ring(c, N[0], N[1] + 170, 60, ap(t, tca - .1, .5), ICE, .8 * (1 - gd * .5), 1.6); if (gd > 0) flower(c, N[0], N[1] + 170, 80, gd, GOLD, gd, t * .3); if (rf > 0) flower(c, refl(N[0]), N[1] + 170, 80, rf, GOLD, rf, -t * .3);
};
SC.c15_5 = (c, t, D) => {
  stepTrack(c, 3, 1); const tho = w('hoping', 0, 1), tde = w('decide', 0, 3), tap = w('applications', 0, 6), tca = w('calls', 0, 7.5), tra = w('raising', 0, 10.5);
  const fl = (t0) => ap(t, t0 - .1, .3) * (1 - ap(t, t0 + .7, .4)); c.setLineDash([8, 10]); gl(c, [[520, 640], [520 + 6 * Math.sin(t * 8), 480]], fl(tho), ICE, 1.4, .6); c.setLineDash([]);
  const N = [760, 700 - 120 * io(t, tra - .3, 1.2)]; node(c, N[0], N[1], 1, .9); if (t > tde) ring(c, N[0], N[1], 60, ap(t, tde, .6), GOLD, .6, 1.4, -Math.PI / 2);
  if (t > tap - .2) for (let i = 0; i < 6; i++) { const u = clamp((t - tap - i * .35) / 1.8); if (u <= 0) continue; glyph(c, 'envelope', lerp(N[0] + 60, 1600, E.out(u)), lerp(N[1], 300 + i * 70, E.out(u)), .35, 1, WARM, 1.3, 1 - E.in2(u)); }
  if (t > tca) glyph(c, 'call', 1300, 760, .9, ap(t, tca - .2, .5), ICE, 1.6);
  glyph(c, 'arrowUp', 560, 520, 1.2, ap(t, tra - .4, .8), GOLD, 2.2);
};
SC.c15_6 = (c, t, D) => {
  stepTrack(c, 4, 1); const tin = w('inside', 0, 2), ttu = w('tuesday', 0, 4), tpr = w('process', 0, 7), tap = w('application', 0, 9.5), F = [800, 480];
  frameRect(c, F[0], F[1], 460, 300, ap(t, tin - .5, .8), GOLD, 1, 2); node(c, F[0] - 80, F[1] + 60, ap(t, tin - .2, .6), .6);
  for (let d = 0; d < 7; d++) { const x = F[0] - 90 + d * 32; frameRect(c, x, F[1] - 90, 24, 24, ap(t, ttu - .6 + d * .06, .4), d === 1 ? GOLD : DIM, d === 1 ? 1 : .5, d === 1 ? 2 : 1); }
  const pp = ap(t, tpr - .3, .6); glyph(c, 'envelope', 1420, 520, 1, pp, ICE, 1.6); glyph(c, 'check', 1490, 460, .6, ap(t, tap + .2, .4), GOLD, 2.2); gl(c, [[F[0] + 240, F[1]], [1340, 520]], pp, DIM, 1, .4);
};
SC.c15_7 = (c, t, D) => {
  stepTrack(c, 5, 1); const tsi = w('sideways', 0, 2), tfr = w('frozen', 0, 4), tsp = w('spiraling', 0, 6), tco = w('coordinate', 0, 7.5), tme = w('mess', 0, 9.5), tdo = w('door', 0, 12.5);
  const lines = flowLines('one', [[1000, 520, 110]], 18, 220, 840); drawFlow(c, lines, t, io(t, 0, 1.2), 1, 170, DIM, t > tdo ? 12 : -1);
  ring(c, 1000, 520, 88, ap(t, tfr - .3, .6), '200,220,255', .8, 2); for (let k = 0; k < 6; k++) { const a = k * TAU / 6; gl(c, [[1000, 520], [1000 + Math.cos(a) * 60, 520 + Math.sin(a) * 60]], ap(t, tfr, .6), '200,220,255', 1.2, .5); }
  const m = io(t, tco - .2, 1.2); spiky(c, 640, 380, 40, ap(t, tsi - .3, .5), RED, 1 - m, t); flower(c, 640, 380, 80, m, GOLD, m, t * .2);
  if (t > tsp - .3 && m < .5) { const sp = []; for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * 9; sp.push([640 + Math.cos(a) * (90 - 70 * u), 520 + Math.sin(a) * (50 - 40 * u) + u * 60]); } gl(c, sp, ap(t, tsp - .3, .5), RED, 1.2, .5 * (1 - m * 2)); }
  glyph(c, 'door', 1480, 700, 1, ap(t, tdo - .3, .8), GOLD, 1.8); const ride = io(t, tco, D - tco), q = pointAt(lines[12].pts, .2 + .6 * ride, lines[12].cum); node(c, q[0], q[1], 1, .7);
};
SC.c15_8 = (c, t, D) => {
  stepTrack(c, 6, 1); const tfr = w('frailing', 0, .5), tpe = w('performing', 0, 3), tcu = w('curious', 0, 6), tta = w('table', 0, 8), tpr = w('problems', 0, 9.5), tne = w('need', 0, 11), A0 = [640, 560];
  gl(c, [[860, 640], [1100, 640]], ap(t, tta - .5, .8), ICE, 1.6, .7);
  const flip = io(t, tcu - .3, 1.2); node(c, A0[0], A0[1], 1, .9); if (flip < .5) { spiky(c, A0[0], A0[1], 46, ap(t, tpe - .3, .4), RED, 1 - flip * 2, t * 2); }
  const B = [[1260, 500], [1380, 580], [1300, 660]]; B.forEach((q, i) => { node(c, q[0], q[1], ap(t, tfr - .2 + i * .15, .6), .55, '200,215,255'); if (flip > 0) gl(c, [[A0[0] + 40, A0[1]], q], flip, WARM, 1, .35); });
  ['page', 'q', 'hex'].forEach((g, i) => glyph(c, g, 1240 + i * 110, 360, .4, ap(t, tpr - .2 + i * .2, .5), ICE, 1.3)); star(c, 1350, 260, ap(t, tne - .2, .5), 4, WARM);
};
SC.c15_9 = (c, t, D) => {
  stepTrack(c, 7, 1); const tmi = w('missing', 0, 1), twh = w('whiteknuckling', 0, 3), tco = w('couch', 0, 5), tse = w('sensible', 0, 9), tde = w('desperation', 0, 12);
  const pth = bez([300, 600], [800, 600], [1100, 500], [1640, 480], 50), cum = cumLen(pth); gl(c, pth, io(t, 0, 1), GOLD, 1.6, .6, cum);
  const q = pointAt(pth, .1 + .7 * clamp(t / D), cum); node(c, q[0], q[1], 1, .9);
  const wk = ap(t, twh - .3, .5); if (wk > 0) { for (let k = 0; k < 4; k++) ring(c, 560, 320, 20 + k * 9, wk, RED, .6, 1.4, t * 2 * (k % 2 ? 1 : -1)); glyph(c, 'cross', 560, 320, .7, ap(t, twh + .4, .3), '255,150,160', 2); }
  const cp = ap(t, tco - .3, .5); if (cp > 0) { node(c, 960, 320, cp * .6, .5, '200,200,220'); gl(c, [[900, 350], [1020, 350]], cp, ICE, 1.4, .5); glyph(c, 'cross', 960, 320, .7, ap(t, tco + .4, .3), '255,150,160', 2); }
  if (t > tse) ring(c, q[0], q[1], 60, ap(t, tse - .2, .6), GOLD, .5, 1.2);
  const lk = 1 - ap(t, tde + .3, 1); if (t > tde - .5) for (let i = 0; i < 10; i++) { const a = i * TAU / 10, u = (t * .8 + i * .1) % 1; star(c, q[0] + Math.cos(a) * (40 + 120 * u), q[1] + Math.sin(a) * (40 + 90 * u), (1 - u) * .7 * lk * ap(t, tde - .5, .4), 1.6, '255,160,150'); }
};
SC.c15_10 = (c, t, D) => {
  const tst = w('steps', 0, 1), tas = w('assumed', 0, 2.5), tjo = w('job', 0, 4), twa = w('want', 0, 5.5), tsk = w('skip', 0, 8.5);
  stepTrack(c, 7, 1 - ap(t, tsk - .2, .8) * .6); glyph(c, 'briefcase', 960, 480, 1.4, ap(t, tjo - .4, .6), ICE, 1.8);
  glyph(c, 'q', 960, 300, 1.2, ap(t, tas - .2, .7), WARM, 2.2); for (let i = 0; i < 7; i++) gl(c, [[600 + i * 120, 900], [960, 560]], ap(t, tst - .2 + i * .08, .6), DIM, 1, .25);
  const g = ap(t, twa - .3, .8); glyph(c, 'door', 1420, 520, 1, g, GOLD, 1.8); star(c, 1600, 360, g, 5, WARM); G(c, 1600, 360, 140, WARM, .35 * g);
};
