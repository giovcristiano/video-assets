// VIDEO 4 (simulation) — NEON 2 rebuild. World motif: the render engine (wireframes, voxels, pixel grids, scanlines).
// Part 0: chapter cards, cold open, title.
SH.length = 0; // drop the auto cards from ndev.js: this video has its own

// ---------------- V4 shared devices ----------------
// chapter card: the numeral assembles from voxels flying in out of depth, inside a slowly turning wireframe cage
for (const it of LTL.items) if (it.kind === 'card') SH.push({ t0: it.t0, fn: cardV4(it), push: .04, id: it.id });

// render-quality orbs: the same ball as games drew it over the decades (no real game shown)
// pixelated copy of any drawing: draw fn at 1/res into an offscreen, then blow it up with smoothing off (a real low-resolution render)
// ---------------- COLD OPEN ----------------
seq('s0_1', [
  [null, (c, t) => { // the conference hall: camera cranes down from the back of the room toward the stage
    const u = uu(t, 0, 3.8), C = cam3(mixV([0, 980, -2700], [0, 400, -1450], u), mixV([0, 190, 0], [0, 260, 140], u), 1100);
    audience3(c, C, t); stage3(c, C, t);
    for (const [x, fac, c0] of [[-260, 1, NP.a], [260, -1, NP.you]]) { const b = bb3(C, [x, 82, 140]); if (b) seated(c, b.x, b.y, 330 * b.s, fac, c0, { p: fac > 0 ? { sr: .9 + .3 * Math.sin(t * 3), er: .8 } : {} }); }
    note(c, '2016', 960, 236, { size: 64, k: 'g', u: (t - .55) * 1.4 }); note(c, 'CALIFORNIA', 960, 296, { size: 38, u: (t - 2.5) * 1.2 }); dust(c, t, 30, 11, .35); }, [], .03, { punch: 0 }],
  ['someone', (c, t, T, K) => { // two-shot on stage: the question travels across, the idea flickers into being above them
    horizon(c, T * .2, 862, NP.e, .5, 0); floorGlow(c, 640, 862, 360, NP.c, .35); floorGlow(c, 1280, 862, 360, NP.c, .35);
    const J1 = seated(c, 640, 862, 400, 1, NP.a, { p: { sr: 1.05 + .35 * Math.sin(t * 3.4), er: .7 + .5 * Math.sin(t * 3.4 + 1.2), tor: .14 + .04 * Math.sin(t * 1.7), hd: .02 } });
    const J2 = seated(c, 1280, 862, 400, -1, NP.you, { p: { hd: .06 + .05 * Math.sin(t * 1.9), tor: -.03, ...(t > K[1] + .6 ? { sr: .35, er: 2.5, hd: .18 } : {}) } });
    for (let k = 0; k < 4; k++) { const st = .2 + k * .9; if (t < st || st > K[1]) continue; const arc = []; for (let i = 0; i <= 30; i++) { const v = i / 30; arc.push([lerp(J1.head[0] + 50, J2.head[0] - 50, v), lerp(J1.head[1], J2.head[1], v) - Math.sin(Math.PI * v) * 120]); } comet(c, arc, (t - st) / .8, .35, NP.a, 4, .9); }
    note(c, 'ELON MUSK', 1290, 486, { px: J2.head[0], py: J2.head[1] - 60, u: (t - K[0]) * 1.2, size: 40, k: 'w' });
    const hu = uu(t, K[1] - .1, .7, EZ.o); if (hu > 0) { const fr = [[790, 230], [1130, 230], [1130, 430], [790, 430], [790, 230]]; don(c, fr, hu, NP.d, 6, 1); wireOrb(c, 960, 330, 78 * hu, t, 6, 8, NP.a, hu * (1 - uu(t, K[2], .4)));
      if (t > K[2]) { const pu = uu(t, K[2], .5, EZ.o); pixOrb(c, 960, 330, 78, t, pu); nl(c, [[790, lerp(230, 430, (t * .8) % 1)], [1130, lerp(230, 430, (t * .8) % 1)]], NP.c, 3, .6 * pu); } }
  }, ['elon', 'computer', 'simulation'], .05],
  ['his', (c, t, T, K) => { // from the stage looking out: the murmur dies, the hall goes still
    const q = uu(t, K[0] - .7, 1.1), C = cam3([0, 520, 260 - t * 40], [0, 140, -1400], 1050); audience3(c, C, T, q, 1);
    if (q < 1) for (let k = 0; k < 14; k++) { const R = rng(k * 5 + 1), p = [(R() - .5) * 1800, 170 + R() * 260, -300 - R() * 1200], b = bb3(C, p), ph = (t * 1.3 + R()) % 1; if (b) nl(c, circlePts(b.x, b.y - 30 - ph * 40, (14 + ph * 26) * b.s * 3, 16, -2.4, -.7), NP.a, 3, (1 - q) * .8 * Math.sin(Math.PI * ph)); }
    const P0 = []; for (let x = 260; x <= 1660; x += 8) P0.push([x, 870 + (1 - q) * 34 * Math.sin(x * .09 + t * 23) * Math.sin(x * .013 + t * 5) * (.6 + .4 * Math.sin(x * .3))]); nl(c, P0, q > .9 ? NP.c : NP.a, 3, .8);
  }, ['quiet'], .04],
  ['if', (c, t, T, K) => { // the same ball as graphics improved: blocks -> facets -> mesh -> light
    const dx = lerp(110, -110, uu(t, 0, 4.1, EZ.s)); c.save(); c.translate(dx, 0); const xs = [420, 780, 1140, 1500], ts = [.05, K[0], K[1], K[2]];
    xs.forEach((x, i) => { const u = uu(t, ts[i], .55, EZ.o); pedestal(c, x, 720, 120, Math.min(1, u * 2)); if (u <= 0) return; c.save(); c.beginPath(); c.rect(x - 200, 300, 400, 420 * u); c.clip();
      if (i === 0) pixOrb(c, x, 560, 120, t); if (i === 1) wireOrb(c, x, 560, 120, t, 4, 6, NP.a, 1, 8, 5); if (i === 2) wireOrb(c, x, 560, 120, t, 10, 16, NP.a, .9, 40, 2.5); if (i === 3) smoothOrb(c, x, 560, 120, t); c.restore();
      if (u < 1) nl(c, [[x - 150, 300 + 420 * u], [x + 150, 300 + 420 * u]], NP.c, 4, 1 - u); });
    const cnt = ts.filter(v => t > v).length, ax = lerp(300, 300 + 1320 * cnt / 4, uu(t, 0, .4)); arrowN(c, [300, 830], [lerp(300, xs[Math.max(0, cnt - 1)] + 90, uu(t, ts[cnt - 1] || 0, .6)), 830], NP.c, 6, .9); c.restore();
  }, ['keep', ['at', 0], 'all'], .03],
  [['one', 0], (c, t, T, K) => { // left: game render, resolution climbing. right: reality. they meet.
    const scene = (g) => { mountains(g, 760, 9, NP.d, .8); sunN2(g, 1420, 330, 70, T); treeN(g, 620, 820, 1.25, T, NP.a, 1, 5); treeN(g, 1240, 820, .9, T, NP.a, 1, 8, 5);
      nl(g, [[200, 820], [1720, 820]], NP.e, 5, 1); const ph = T * 4.2; rig(g, 880 + ((T * 70) % 400) - 200, 820, 260, walkP(ph), NP.you); };
    const res = lerp(44, 1, uu(t, .15, K[0] + .3, EZ.io)); pixelate(c, res, scene, [0, 0, 960, 1080]); pixelate(c, 1, scene, [960, 0, 960, 1080]);
    const dv = 1 - uu(t, K[1] - .2, .6); if (dv > 0) { nl(c, [[960, 170], [960, 900]], WHT, 5, dv); for (let y = 200; y < 900; y += 90) G(c, 960, (y + t * 220) % 720 + 180, 26, col(NP.a), .6 * dv); }
    lab(c, 'GAME', 560, 230, 46, dv, 'c'); lab(c, 'REALITY', 1360, 230, 46, dv, 'w');
  }, ['indistinguishable', ['reality', 0]], .04],
  ['and', (c, t, T, K) => { // worlds running worlds: crane down a stack of simulated realities to the one at the bottom
    const yy = lerp(2400, 0, uu(t, 0, 3.1, EZ.io)), C = cam3([1250 * Math.sin(.6 + t * .08), yy + 700, -1900], [0, yy - 60, 0], 1050, 0, [900, 4200]);
    for (let k = 0; k < 7; k++) { const y = 2400 - 400 * k, base = k === 6, c0 = base ? NP.c : k % 2 ? NP.d : NP.e, R = rng(k * 13 + 2);
      for (let i = -4; i <= 4; i++) { nl3(c, C, [[i * 200, y, -800], [i * 200, y, 800]], c0, base ? 3.4 : 2.2, base ? .95 : .55, { sub: 6 }); nl3(c, C, [[-800, y, i * 200], [800, y, i * 200]], c0, base ? 3.4 : 2.2, base ? .95 : .55, { sub: 6 }); }
      for (let j = 0; j < 4; j++) { const hgt = 60 + R() * 160; box3(c, C, [(R() - .5) * 1200, y + hgt / 2, (R() - .5) * 1200], [70, hgt, 70], base ? NP.you : NP.a, 2.5, .6, 0, { sub: 2 }); }
      if (k < 6) { const A = bb3(C, [0, y - 400, 0]), B = bb3(C, [0, y, 0]); if (A && B) { nlF(c, [[A.x, A.y], [B.x, B.y]], base ? NP.c : NP.a, 2, .5); flowP(c, [[A.x, A.y], [B.x, B.y]], T + k, 4, NP.c, .6, 7, .8, k); } } }
    const bp = bb3(C, [0, 0, 0]); if (bp) { G(c, bp.x, bp.y, 400 * bp.s, col(NP.c), (.25 + .35 * uu(t, K[1], .6)) * bp.f); note(c, 'BASE REALITY', bp.x, Math.min(860, bp.y + 150 * bp.s + 40), { size: 46, k: 'g', u: (t - K[0]) * 1.3 }); }
  }, ['base', ['the', 2]], .03],
  [['one', 2], (c, t) => { // one gold dot among a sea of copies, the camera pulling back hard
    const z = lerp(9, 1, uu(t, 0, 1.6, EZ.o)), R = rng(77);
    for (let j = 0; j < 30; j++) for (let i = 0; i < 52; i++) { const gx = (i - 25.5) * 36 + (R() - .5) * 20, gy = (j - 14.5) * 36 + (R() - .5) * 20, x = 960 + gx * z, y = 520 + gy * z; if (x < -60 || x > 1980 || y < -60 || y > 1140 || (i === 25 && j === 14)) continue; G(c, x, y, 10 * Math.min(3, z), col(NP.a), .55); G(c, x, y, 3 * Math.min(3, z), WHT, .5); }
    const p = .7 + .3 * Math.sin(t * 6); G(c, 960, 520, 60 * p, col(NP.you), .9); G(c, 960, 520, 12, WHT, 1); nl(c, cpts(960, 520, 34 + 10 * p, 40), NP.you, 3, .8);
    note(c, '1 IN BILLIONS', 960, 860, { size: 62, k: 'g', u: (t - .3) * 1.4 });
  }, [], .02],
]);
seq('s0_2', [
  [null, (c, t, T) => { // 3am-thought energy: lying awake, a little wireframe idea floats up
    windowN(c, 1450, 400, 250, 300, T); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(1330, 300, 900, 760); g.addColorStop(0, 'rgba(120,150,255,.10)'); g.addColorStop(1, 'rgba(120,150,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(1330, 260); c.lineTo(1330, 560); c.lineTo(820, 820); c.lineTo(820, 700); c.closePath(); c.fill(); c.restore();
    bedN(c, 520, 1240, 760); const J = rig(c, 900, 724, 470, { ...PZ.standS, rot: -Math.PI / 2, ground: false, hd: -.15 + .1 * Math.sin(t * .9), kl: .25, hl: .12, sl: .3, el: .4 }, NP.you);
    const bu = uu(t, .5, .8, EZ.o); for (let k = 0; k < 3; k++) G(c, J.head[0] + 40 + k * 40, J.head[1] - 70 - k * 55, (8 + k * 6), col(NP.a), bu * .8);
    if (bu > 0) { nl(c, cpts(J.head[0] + 210, J.head[1] - 300, 110 * bu, 50), NP.a, 4, bu); const C = orbit([0, 0, 0], t * .9, .4, 900, 900); c.save(); c.translate(J.head[0] + 210 - 960, J.head[1] - 300 - 540); box3(c, C, [0, 0, 0], [150 * bu, 150 * bu, 150 * bu], NP.c, 4, bu); c.restore(); }
  }, [], .08],
  ['but', (c, t, T, K) => { // the thought hardens into a page; the page is bound into a journal
    const u = uu(t, 0, 1.2, EZ.o), C = cam3([0, 0, -1500], [0, 0, 0], 1100), ry = lerp(1.1, -.12, u) + .05 * Math.sin(t), rx = lerp(-.6, .1, u), pos = [lerp(-200, 0, u), lerp(220, 0, u), lerp(900, 0, u)];
    const toW = ([x, y], dz = 0) => add3(rotY3(rotX3([x, y, dz], rx), ry), pos); const pg = [[-270, -350], [270, -350], [270, 350], [-270, 350]];
    const stack = Math.round(uu(t, K[0], .5) * 7); for (let s = stack; s >= 1; s--) nl3(c, C, [...pg, pg[0]].map(p => toW([p[0] + s * 7, p[1] - s * 7], s * 10)), NP.e, 3, .7, { fast: true });
    occ3(c, C, pg.map(p => toW(p))); nl3(c, C, [...pg, pg[0]].map(p => toW(p)), NP.a, 5, 1, { fast: false });
    const R = rng(4); [[-200, -260, 300, 14], ...Array.from({ length: 12 }, (_, i) => [-210, -170 + i * 42, 120 + R() * 300, 5])].forEach(([x, y, len, w], i) => { const lu = uu(t, .5 + i * .14, .35, EZ.lin); if (lu <= 0) return; const A = toW([x, y]), B = toW([x + len * lu, y]); nl3(c, C, [A, B], i ? NP.a : NP.c, w, i ? .7 : 1, { fast: true }); if (lu < 1) G3(c, C, B, 30, NP.c, .9); });
    if (t > K[0]) { shock(c, t, K[0], 960, 540, NP.a, 520, .7, .6); nl3(c, C, [toW([-270, -350]), toW([-270, 350])], NP.c, 9, 1); }
    note(c, 'OXFORD', 1380, 300, { px: 1170, py: 330, u: (t - K[1]) * 1.3, size: 44, k: 'w' });
  }, ['published', 'oxford'], .04],
  [['and', 0], (c, t, T, K) => { // physicists at the board, still arguing
    chalkboard(c, 960, 420, 1000, 440); for (let i = 0; i < 6; i++) { const lu = uu(t, .1 + i * .4, .5, EZ.lin); if (lu > 0) don(c, psub(squiggle(i + 40, 520, 290 + i * 62, 640 - (i % 3) * 120, 14), 0, lu), 1, '200,240,235', 3.5, .85, 1); }
    nl(c, [[200, 870], [1720, 870]], NP.e, 4, .6);
    const ga = t > K[0] - .2; const J1 = rig(c, 560, 870, 400, kf(t, [[0, { ...PZ.standS, sr: 2.1 + .2 * Math.sin(t * 9), er: .5, hd: -.2 }], [K[0] - .2, { ...PZ.standS, sr: 2.1, er: .5, hd: -.2 }], [K[0] + .2, { ...PZ.standS, sr: 1.5 + .25 * Math.sin(t * 7), er: .1, tor: .1, hd: 0 }]]), NP.a);
    const J2 = rig(c, 1370, 870, 400, kf(t, [[0, { ...PZ.standS, fac: -1, sl: .5, el: -1.9, sr: .5, er: -1.9, hd: .05 * Math.sin(t * 3) }], [K[0] - .2, { ...PZ.standS, fac: -1, sl: .5, el: -1.9, sr: .5, er: -1.9 }], [K[0] + .2, { ...PZ.standS, fac: -1, tor: .1, sr: 1.2 + .3 * Math.sin(t * 6 + 1), er: .9 + .3 * Math.sin(t * 6), sl: .3, el: .3, hd: .1 * Math.sin(t * 5) }]]), NP.b);
    if (ga) for (let k = 0; k < 3; k++) { const ph = ((t - K[0]) * 2.2 + k / 3) % 1; bolt(c, [lerp(J1.head[0] + 70, 960, ph), J1.head[1] - 40], [lerp(J2.head[0] - 70, 960, ph), J2.head[1] - 40], Math.floor(t * 12) + k, k % 2 ? NP.c : NP.b, 3, .7 * Math.sin(Math.PI * ph)); }
  }, ['fighting'], .05],
  [['in', 1], (c, t, T, K) => { // a team takes the stage with a proof
    note(c, '2025', 300, 236, { size: 62, k: 'g', u: (t - .05) * 1.5 }); const scr = [[560, 180], [1360, 180], [1360, 510], [560, 510], [560, 180]]; solid(c, () => { c.fillStyle = 'rgba(4,8,18,.9)'; c.fillRect(560, 180, 800, 330); }); nl(c, scr, NP.a, 6, 1);
    nl(c, [[200, 880], [1720, 880]], NP.e, 4, .6); floorGlow(c, 960, 880, 700, NP.a, .3);
    for (let i = 0; i < 4; i++) { const xT = 640 + i * 210, st = .1 + i * .25, arr = K[0] - .2 + i * .12, u = uu(t, st, arr - st, EZ.s), x = lerp(1900 + i * 160, xT, u), walking = u < 1;
      const P = walking ? walkP((t - st) * 7.5, { fac: -1 }) : (i === 1 && t > K[1] ? { ...PZ.point, sr: 2.2, er: .2, hd: -.1 } : { ...PZ.stand, hd: -.05 * Math.sin(t + i) }); rig(c, x, 880, 330, P, i === 1 ? NP.c : NP.a); }
    for (let i = 0; i < 8; i++) { const lu = uu(t, K[1] + i * .18, .35, EZ.lin); if (lu > 0) don(c, psub(squiggle(i + 90, 610, 222 + i * 34, 380 + (i % 3) * 90, 8), 0, lu), 1, NP.a, 3, .8, 1); }
    const cu = uu(t, K[2] - .3, .5, EZ.o); if (cu > 0) { const C = orbit([0, 0, 0], t * .7, .35, 1000, 1000); c.save(); c.translate(1220 - 960, 345 - 540); box3(c, C, [0, 0, 0], [150 * cu, 150 * cu, 150 * cu], NP.c, 4, cu); c.restore(); }
    if (t > K[3]) { const s = lerp(1.8, 1, uu(t, K[3], .25, EZ.back)); crossN(c, 1220, 345, 130 * s, uu(t, K[3], .12), 24); shock(c, t, K[3] + .1, 1220, 345, NRED, 380, .8); burstP(c, t, K[3] + .1, 1220, 345, { c0: NRED, n: 30 }); }
  }, ['team', 'proven', 'mathematically', 'cannot'], .04],
  ['headlines', (c, t, T, K) => { // headlines fly in from everywhere; one verdict gets stamped on top
    const C = cam3([0, 0, -1200], [0, 0, 0], 1100), R = rng(55), cards = [];
    for (let i = 0; i < 24; i++) { const x = (R() - .5) * 1900, y = (R() - .5) * 1000, zf = 200 + R() * 900, st = i * .07, u = uu(t, st, .9, EZ.o), z = lerp(5200, zf, u), rot = (R() - .5) * .5 * (1 - u) + (R() - .5) * .14; cards.push([z, x, y, rot, u, i]); }
    cards.sort((a, b) => b[0] - a[0]).forEach(([z, x, y, rot, u, i]) => { if (u <= 0) return; const b = bb3(C, [x, y, z]); if (b) headlineCard(c, b.x, b.y, 1.3 * b.s, u * b.f, i % 3 ? NP.b : NP.a, rot); });
    if (t > K[0] - .05) { const su = uu(t, K[0] - .05, .3, EZ.back), sh2 = bump(t, K[0] + .15, .3) * 14; stampN(c, 'SETTLED', 960 + Math.sin(t * 90) * sh2, 520, lerp(2.4, 1, su), -.12, cl((t - K[0] + .05) / .12)); shock(c, t, K[0] + .2, 960, 520, NRED, 700, .9, .7, .5); }
  }, ['settled'], .03],
]);
seq('s0_3', [
  [null, (c, t, T, K) => { // ...it isn't. the stamp cracks and shatters
    const crk = uu(t, .05, .35, EZ.lin), br = uu(t, K[0] + .05, 1.3, EZ.o), R = rng(8);
    if (br <= 0) { stampN(c, 'SETTLED', 960, 520, 1, -.12, 1); for (let k = 0; k < 5; k++) { const P0 = [[960, 520]]; let x = 960, y = 520, an = k * TAU / 5 + R(); for (let s = 0; s < 6; s++) { x += Math.cos(an) * 55; y += Math.sin(an) * 30; an += (R() - .5) * 1.2; P0.push([x, y]); } don(c, P0, crk, WHT, 3, 1, 1); } }
    else { for (let k = 0; k < 14; k++) { const an = k * TAU / 14 + R() * .2, d = br * (300 + R() * 500), rr = br * (R() - .5) * 4, x = 960 + Math.cos(an) * d, y = 520 + Math.sin(an) * d * .7 + br * br * 300, sz = 60 + R() * 70;
        c.save(); c.translate(x, y); c.rotate(rr - .12); nl(c, [[-sz, -sz * .4], [sz * .7, -sz * .6], [sz * .4, sz * .5], [-sz * .6, sz * .4], [-sz, -sz * .4]], NRED, 6, 1 - br); c.restore(); }
      burstP(c, t, K[0] + .05, 960, 520, { c0: NRED, n: 50, sp: 700 }); G(c, 960, 520, 500, col(NRED), .4 * (1 - br)); }
  }, ["isn't"], .02],
  ['so', (c, t, T, K) => { // the road through this video: five stations, one long camera move
    const PATH = s => [700 * Math.sin(s * 2.4 * Math.PI) * (1 - s * .3), 0, s * 9000], SS = [.13, .31, .49, .67, .85];
    const sc = kf(t, [[0, .01], [K[0], SS[0] - .07], [K[1], SS[1] - .07], [K[2], SS[2] - .07], [K[3], SS[3] - .07], [K[4], SS[4] - .07], [K[5], SS[4] - .045]], EZ.io);
    const p0 = PATH(sc), p1 = PATH(sc + .03), roll = (PATH(sc + .02)[0] - p0[0]) * -.0016, C = cam3(add3(p0, [0, 230, 0]), add3(p1, [0, 190, 0]), 1000, roll, [700, 5200]);
    const L = [], Rr = [], M = []; for (let i = 0; i <= 160; i++) { const s = i / 160, p = PATH(s), q = PATH(s + .002), tx = q[2] - p[2], tz = -(q[0] - p[0]), tl = Math.hypot(tx, tz) || 1; L.push([p[0] + tx / tl * 110, 0, p[2] + tz / tl * 110]); Rr.push([p[0] - tx / tl * 110, 0, p[2] - tz / tl * 110]); M.push(p); }
    nl3(c, C, L, NP.a, 4, .9); nl3(c, C, Rr, NP.a, 4, .9); for (let i = 0; i < 160; i += 4) { const fwd = ((i / 160 - t * .04) % .025) < .012; if (fwd) nl3(c, C, [M[i], M[i + 2]], NP.c, 3, .55); }
    grid3(c, C, -2, -2400, 2400, -400, 9400, 400, NP.e, .22, 1.6);
    const ICON = [(x, y, s, u) => { for (let k = 0; k < 3; k++) don(c, [[x + (k - 1) * 110 * s - 40 * s, y + 90 * s], [x + (k - 1) * 110 * s - 40 * s, y - 90 * s], [x + (k - 1) * 110 * s + 40 * s, y - 90 * s], [x + (k - 1) * 110 * s + 40 * s, y + 90 * s]], u, k === 2 ? NP.c : NP.a, 5, 1); },
      (x, y, s, u) => { for (let k = 0; k < 6; k++) pixT(c, x - 40 * s + (k % 3) * 34 * s, y - 20 * s + Math.floor(k / 3) * 34 * s, 30 * s, k === 4 ? col(NRED) : col(NP.a), u); magN(c, x + 30 * s, y - 10 * s, 70 * s, u); },
      (x, y, s, u) => { don(c, [[x - 120 * s, y + 60 * s], [x + 40 * s, y - 40 * s]], u, NP.c, 14 * s, 1); nl(c, [[x - 40 * s, y + 10 * s], [x - 80 * s, y + 100 * s]], NP.e, 5, u); nl(c, [[x - 40 * s, y + 10 * s], [x, y + 100 * s]], NP.e, 5, u); for (let k = 0; k < 9; k++) pixT(c, x + 90 * s + (k % 3) * 26 * s, y - 120 * s + Math.floor(k / 3) * 26 * s, 22 * s, col(NP.a), u * .8); },
      (x, y, s, u) => { pageN(c, x, y, 190 * s, 250 * s, NP.a, u, 1); qN(c, x + 60 * s, y + 70 * s, 70 * s, u); },
      (x, y, s, u) => { const C2 = orbit([0, 0, 0], T * .8, .4, 900, 900); c.save(); c.translate(x - 960, y - 540); box3(c, C2, [0, 0, 0], [200 * s, 200 * s, 200 * s], NP.c, 4, u); c.restore(); qN(c, x, y + 10 * s, 90 * s, u); }];
    SS.forEach((s, i) => { const p = PATH(s), b = bb3(C, [p[0], 0, p[2]]), on = uu(t, K[i] - .5, .8, EZ.o); nl3(c, C, circ3([p[0], 1, p[2]], 170, 40), on > 0 ? NP.c : NP.e, 4, .5 + .5 * on); if (on > 0) shock(c, t, K[i] - .1, ...(b ? [b.x, b.y] : [0, 0]), NP.c, 260 * (b ? b.s : 1), .8, .7, .3);
      const h = bb3(C, [p[0], 290, p[2]]); if (h && h.z > 300) { const sz = Math.min(1.25, .95 * h.s), fa = h.f * cl((h.z - 300) / 200); G(c, h.x, h.y, 230 * sz, col(NP.a), .25 * (.4 + on) * fa); ICON[i](h.x, h.y + Math.sin(T * 1.5 + i) * 10 * sz, sz, Math.max(.25, on) * fa); } });
    flowP(c, M.map(p => { const b = bb3(C, p); return b ? [b.x, b.y] : null; }).filter(Boolean), T, 12, NP.c, .12, 7, .8);
  }, [['the', 0], ['the', 1], ['the', 2], 'what', ['and', 0], "let's"], .02, { punch: 0 }],
  ["let's", (c, t) => { // dive
    for (let k = 0; k < 14; k++) { const z = ((k / 14 - t * 1.4) % 1 + 1) % 1, s = 1 / (z * 2.2 + .08), a = cl(z * 3) * cl((1 - z) * 4); nl(c, cpts(960, 540, 80 * s, 70), [NP.a, NP.d, NP.b, NP.c][k % 4], 5, a); }
    emit(c, t, { x: 960, y: 540, sp: 900, spread: TAU, n: 60, life: .9, r: 6, c0: NP.a, period: .9 }); lit(c, () => { c.fillStyle = `rgba(255,250,240,${cl((t - 1.05) / .4) * .95})`; c.fillRect(0, 0, W, H); });
  }, [], .1],
]);
SH.push({ t0: IT.title.t0, push: .05, id: 'title', fn: (c, t, T) => { // title: a world being rendered under the words
  const C = orbit([0, 560, 0], .35 + t * .05, .1, 2100, 1000); grid3(c, C, 0, -1600, 1600, -1200, 2400, 200, NP.e, .55); const sw = (t * .5) % 1;
  sphere3(c, C, [900, 260, 1500], 260, NP.d, .45 + .4 * cl((t - .2) * 2), 7, t * .3); const b = bb3(C, [0, 0, 120]); if (b) { floorGlow(c, b.x, b.y, 300 * b.s, NP.c, .6); rig(c, b.x, b.y, 300 * b.s, { ...PZ.lookUpS, fac: 1 }, NP.you); }
  nl(c, [[0, 1080 * sw], [1920, 1080 * sw]], NP.a, 2, .25);
  lit(c, () => { c.fillStyle = `rgba(255,250,240,${.9 * (1 - cl(t / .35))})`; c.fillRect(0, 0, W, H); });
  call(c, [['YOU MIGHT BE LIVING IN A', WT]], 960, 300, 104, apg(T, IT.title.t0 + .15, .4));
  call(c, [['SIMULATION', ...AC]], 960, 475, 190, apg(T, IT.title.t0 + .35, .4));
  call(c, [['(NO, SERIOUSLY)', WT]], 960, 570, 60, apg(T, IT.title.t0 + .9, .5)); } });
