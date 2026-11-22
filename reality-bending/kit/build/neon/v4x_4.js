// VIDEO 4 NEON 2 — part 4: X. The Proof, XI. The Believer, XII. The Loop, XIII. The Limit, XIV. This Level
// ---------------- X. THE PROOF ----------------
seq('s10_1', [
  [null, (c, t, T, K) => { // October 2025: the headline
    note(c, 'OCTOBER 2025', 960, 236, { size: 58, k: 'g', u: (t - .9) * 1.3 }); const u = uu(t, .4, .9, EZ.back); headlineCard(c, 960, 560, lerp(.2, 1.9, u), u, NP.b, lerp(.4, -.04, u));
    for (let k = 0; k < 6; k++) { const R = rng(k + 3), ft = .6 + R() * 3; if (t > ft && t < ft + .25) G(c, 300 + R() * 1320, 300 + R() * 500, 260, '255,255,255', .5 * (1 - (t - ft) / .25)); }
  }, ['headline'], .04],
  [['a', 0], (c, t, T, K) => { // a team led by Mir Faizal, with Lawrence Krauss: "proven mathematically"
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); for (let i = 0; i < 4; i++) rig(c, 380 + i * 170, 880, 300, { ...PZ.stand, hd: Math.sin(t + i) * .05 }, i === 0 ? NP.c : i === 1 ? NP.b : NP.a, { a: uu(t, i * .15, .4) });
    note(c, 'MIR FAIZAL', 300, 470, { size: 34, k: 'w', px: 380, py: 560, u: (t - K[0]) * 1.4 }); note(c, 'LAWRENCE KRAUSS', 760, 380, { size: 34, k: 'w', px: 550, py: 560, u: (t - K[1]) * 1.4 });
    const su = uu(t, K[2] - .3, 1.4, EZ.o); if (su > 0) { nl(c, [[1100, 300], [1640, 300]], NP.c, 10, su); nl(c, [[1100, 300 + 460 * su], [1640, 300 + 460 * su]], NP.c, 10, su); for (let k = 0; k < 9; k++) if ((k + 1) / 10 < su) nl(c, psub(squiggle(k + 60, 1130, 340 + k * 46, 470, 8), 0, 1), NP.a, 3, .8); }
    const cu = uu(t, K[3] - .3, .4); if (cu > 0) { const C = orbit([0, 0, 0], T * .8, .4, 900, 900); c.save(); c.translate(1370 - 960, 540 - 540); box3(c, C, [0, 0, 0], [130, 130, 130], NP.you, 4, 1 - uu(t, K[3] + .2, .3)); c.restore(); if (t > K[3] + .2) burstP(c, t, K[3] + .2, 1370, 540, { c0: NP.you, n: 40 }); }
  }, ['mir', 'lawrence', 'proven', 'cannot'], .03],
  ['not', (c, t, T, K) => { // not unlikely: impossible
    const v = kf(t, [[0, .35], [.6, .12], [K[0] - .1, .1], [K[0] + .15, 0, EZ.back]]); nl(c, [[400, 600], [1520, 600]], NP.e, 8, 1); for (let k = 0; k <= 10; k++) nl(c, [[400 + k * 112, 580], [400 + k * 112, 620]], NP.e, 3, .7); const x = 400 + v * 1120; nl(c, [[x, 520], [x, 680]], NP.c, 10, 1); G(c, x, 600, 60, col(NP.c), .8);
    if (t > K[0]) { shock(c, t, K[0] + .15, 400, 600, NRED, 260, .6); nl(c, [[400, 520], [400, 680]], NRED, 12, 1); } lab(c, '0', 400, 760, 60, 1, 'r'); lab(c, '1', 1520, 760, 60, 1, 's');
  }, ['impossible'], .04],
  ['science', (c, t, T) => { // news sites everywhere
    const C = orbit([0, 0, 0], t * .25, .25, 2200, 1000); sphere3(c, C, [0, 0, 0], 420, NP.a, .8, 8, t * .2); const R = rng(70);
    for (let i = 0; i < 18; i++) { const la = (R() - .5) * 2.4, lo = R() * TAU, st = i * .18, u = uu(t, st, .6, EZ.back), p = [Math.cos(la) * Math.sin(lo) * 650, Math.sin(la) * 650, Math.cos(la) * Math.cos(lo) * 650], b = bb3(C, p); if (b && u > 0 && dot3(sub3(p, [0, 0, 0]), sub3(C.pos, [0, 0, 0])) > -200000) headlineCard(c, b.x, b.y, .45 * b.s * u, u * b.f, i % 2 ? NP.b : NP.a, 0); }
  }, [], .03],
]);
seq('s10_2', [
  [null, (c, t, T) => { // the argument leans on Kurt Gödel
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); box(c, 1180, 600, 140, 560, NP.c, 6); G(c, 1180, 600, 200, col(NP.c), .2); rig(c, 1000, 880, 360, { ...PZ.standS, tor: .18, sr: 1.3, er: .3, sl: 1.1, el: .4 }, NP.a); note(c, 'KURT GÖDEL', 1180, 260, { size: 50, k: 'w', u: (t - .8) * 1.4 });
  }, [], .04],
  ['in', (c, t, T, K) => { // 1931: any consistent rule system for arithmetic has true statements it can't prove
    note(c, '1931', 300, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); box(c, 600, 560, 340, 300, NP.a, 6); gearN(c, 560, 560, 70, T, NP.a, 1, 10); gearN(c, 660, 500, 46, -T * 1.5, NP.a, 1, 8);
    for (let k = 0; k < 5; k++) { const u = ((t * .5 + k / 5) % 1), x = 780 + u * 420, y = 480 + k * 40; box(c, x, y, 70, 30, NP.a, 3, 1 - u); checkN(c, x, y, .08, 1 - u); }
    const tu = uu(t, K[0] - .3, .8); for (let k = 0; k < 4; k++) { const x = 1300 + (k % 2) * 180, y = 360 + Math.floor(k / 2) * 260 + Math.sin(T * 1.5 + k) * 20; G(c, x, y, 50, col(NP.you), tu); G(c, x, y, 14, WHT, tu); const reach = .6 + .1 * Math.sin(T * 2 + k); nl(c, [[770, 560], [lerp(770, x, reach), lerp(560, y, reach)]], NP.a, 3, .5 * tu); }
  }, ['true'], .03],
  [['the', 0], (c, t, T) => { // a complete theory of physics hits the same wall
    const C = cam3([-900, 380, -2200], [0, 380, 600], 1000); grid3(c, C, 0, -1600, 1600, -1600, 800, 200, NP.e, .3); occ3(c, C, [[-1500, 0, 702], [-1500, 1200, 702], [1500, 1200, 702], [1500, 0, 702]], .85); wallBricks(c, C, 700, -1500, 1500, 1200, NP.e, .8);
    const u = uu(t, .2, 2.2, EZ.i), z = lerp(-1000, 560, u) - bump(t, 2.4, .6) * 120, b = bb3(C, [0, 200, z]); if (b) { chipN(c, b.x, b.y, .8 * b.s, 4, 1, NP.c); if (t > 2.4) { const w = bb3(C, [0, 300, 700]); if (w) shock(c, t, 2.4, w.x, w.y, NP.c, 300 * w.s, .8); } }
  }, [], .03],
  ['some', (c, t, T) => { // truths that need understanding no algorithm has
    for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + T * .2, x = 1250 + Math.cos(an) * 220, y = 500 + Math.sin(an) * 150; G(c, x, y, 40, col(NP.you), .9); G(c, x, y, 12, WHT, 1); }
    flowChart(c, 520, 500, 1.4, T, 1); const reach = .55 + .08 * Math.sin(T * 2); nl(c, [[620, 500], [lerp(620, 1030, reach), 500]], NP.a, 4, .7); crossN(c, lerp(620, 1030, reach) + 20, 500, 40, uu(t, 1.2, .3), 10);
    const bu = uu(t, 2.4, .6); bulbN(c, 1250, 820, 1.1, bu, NP.c); if (bu > 0) for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + T * .2; nl(c, [[1250, 760], [1250 + Math.cos(an) * 220, 500 + Math.sin(an) * 150]], NP.c, 2, .5 * bu); }
  }, [], .04],
  ['and', (c, t, T, K) => { // a simulation is an algorithm, so (they say) reality can't be one
    flowChart(c, 520, 520, 1.3, T, 1); const C = orbit([0, 0, 0], T * .8, .4, 900, 900); c.save(); c.translate(520 - 960, 260 - 540); box3(c, C, [0, 0, 0], [110, 110, 110], NP.c, 3, 1); c.restore();
    lab(c, '=', 640, 300, 70, 1, 'w'); arrowN(c, [760, 520], [1120, 520], NP.a, 6, uu(t, .5, .5), 26); sph2(c, 1400, 520, 175, T, NP.a, 1, 7, T * .2); crossN(c, 1400, 520, 200, uu(t, K[0] - .2, .3), 22);
  }, ["can't"], .04],
]);
seq('s10_3', [
  [null, (c, t, T) => { // the problem other researchers pointed out
    nl(c, [[1100, 300], [1640, 300]], NP.c, 10); nl(c, [[1100, 760], [1640, 760]], NP.c, 10); for (let k = 0; k < 9; k++) nl(c, squiggle(k + 60, 1130, 340 + k * 46, 470, 8), NP.a, 3, .8); nl(c, cpts(1380, 570, 120, 40, 50), NRED, 4, uu(t, 1.4, .5));
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); for (let i = 0; i < 3; i++) rig(c, 380 + i * 190, 880, 320, { ...PZ.point, sr: 1.2 + .1 * Math.sin(T * 3 + i), er: .2 }, [NP.d, NP.a, NP.b][i], { a: uu(t, .2 + i * .25, .4) });
  }, [], .04],
  ['godel', (c, t, T) => { // Gödel is about what rules can prove
    box(c, 960, 560, 420, 320, NP.a, 6); gearN(c, 900, 560, 90, T, NP.a, 1, 10); for (let k = 0; k < 4; k++) { const u = uu(t, .4 + k * .6, .3, EZ.back); checkN(c, 1240 + (k % 2) * 140, 420 + Math.floor(k / 2) * 180, .2 * lerp(1.6, 1, u), u); }
  }, [], .04],
  [['a', 1], (c, t, T, K) => { // a simulation doesn't prove anything: it just runs
    const sp = 1 + 3 * uu(t, K[0] - .3, .8); nl(c, [[300, 820], [1620, 820]], NP.e, 3, .5); for (let k = 0; k < 6; k++) { const u = ((t * .12 * sp + k / 6) % 1), x = 300 + u * 1320; box(c, x, 560, 200, 160, NP.a, 4, Math.sin(Math.PI * u)); lifeN(c, x, 560, 6, (t * 2 * sp + k * 3) % 40, Math.sin(Math.PI * u) * .9); }
    gearN(c, 960, 860, 50, T * sp, NP.c, 1, 9);
  }, ['run'], .04],
  ["there's", (c, t, T, K) => { // the Game of Life: four rules, and questions no algorithm can answer
    lifeN(c, 960, 520, 26, t * 3.2, 1); note(c, 'GAME OF LIFE', 960, 236, { size: 56, k: 'g', u: (t - K[0]) * 1.3 });
    const ru = uu(t, K[1] - .3, .6); for (let k = 0; k < 4; k++) { const x = 600 + k * 240, u = uu(t, K[1] - .3 + k * .12, .4, EZ.back); box(c, x, 870, 150, 60, NP.c, 4, u); lab(c, String(k + 1), x, 890, 44, u, 'c'); }
    const qu = uu(t, K[2] - .3, .6); if (qu > 0) { arrowN(c, [1500, 520], [1700, 520], NP.you, 5, qu, 22); qN(c, 1640, 420, 80, qu); }
  }, ['game', 'four', 'some'], .03],
  [['the', 2], (c, t, T) => { // undecidable behaviour, right inside a running program
    screenN(c, 960, 480, 900, 520, NP.a, 1); c.save(); c.beginPath(); c.rect(520, 230, 880, 500); c.clip(); lifeN(c, 960, 480, 20, 20 + t * 4, 1); c.restore(); note(c, 'UNDECIDABLE', 960, 820, { size: 54, k: 'p', u: (t - .3) * 1.3 });
  }, [], .04],
]);
seq('s10_4', [
  [null, (c, t, T) => { // we may never write down a complete theory of everything
    const len = 300 + t * 160; nl(c, [[700, 260], [1220, 260]], NP.a, 8); nl(c, [[700, 260], [700, 260 + len]], NP.a, 6); nl(c, [[1220, 260], [1220, 260 + len]], NP.a, 6); for (let k = 0; k < Math.floor(len / 40); k++) nl(c, [[740, 300 + k * 40], [740 + 400 * (0.5 + .5 * hash2(k, 3)), 300 + k * 40]], NP.a, 3, .6);
    const qy = 260 + len - 20; nl(c, [[1180, qy], [1290, qy - 140]], WHT, 4, 1); G(c, 1180, qy, 30, col(NP.c), .9);
  }, [], .03],
  ["that's", (c, t, T) => { // a deep claim: maybe true
    for (let k = 0; k < 14; k++) { const z = ((k / 14 + t * .25) % 1), r = 40 + z * z * 900; nl(c, cpts(960, 540, r, 80, r * .45), k % 2 ? NP.d : NP.e, 3, .7 * z); } G(c, 960, 540, 80, col(NP.d), .6);
  }, [], .04],
  ['but', (c, t, T, K) => { // a universe can hold unprovable truths and still be computed, step by step
    const C = orbit([0, 0, 0], t * .2, .3, 1900, 1000); sphere3(c, C, [0, 0, 0], 420, NP.a, .8, 7, t * .2); for (let k = 0; k < 6; k++) { const R = rng(k + 5); G3(c, C, [(R() - .5) * 500, (R() - .5) * 500, (R() - .5) * 500], 40, NP.you, .9); }
    const su = uu(t, K[0] - .3, .5); if (su > 0) { const n = Math.floor((t - K[0] + .3) * 3); gearN(c, 1560, 820, 60, n * .5, NP.c, su, 9); for (let k = 0; k < 8; k++) box(c, 1380 + k * 38, 300, 28, 28, NP.c, 3, su * (k < (n % 9) ? 1 : .2)); }
  }, ['step'], .03],
  [['the', 1], (c, t, T, K) => { // the headlines went much further than the maths; the question is still open
    const u = uu(t, .1, 1.6, EZ.o); headlineCard(c, lerp(900, 1450, u), 380, .9, 1, NP.b, -.05); pageN(c, 600, 640, 260, 320, NP.a, 1, 1); arrowN(c, [760, 520], [lerp(760, 1200, u), 420], NP.b, 4, .6, 20);
    const ou = uu(t, K[0] - .2, .8); if (ou > 0) { c.save(); c.translate(0, 0); box(c, 1500, 720, 160, 280, NP.c, 6, ou); nl(c, [[1420, 580], [1420 + Math.cos(.8 * ou) * 160, 580 + Math.sin(.8 * ou) * 0 - 10], [1420 + Math.cos(.8 * ou) * 160, 860], [1420, 860]], NP.c, 5, ou); G(c, 1500, 720, 160, col(NP.c), .4 * ou); c.restore(); }
  }, ['question'], .04],
]);

// ---------------- XI. THE BELIEVER ----------------
seq('s11_1', [
  [null, (c, t, T, K) => { // Melvin Vopson, University of Portsmouth: the evidence leans towards a simulation
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); rig(c, 520, 880, 380, { ...PZ.standS, hd: .05 }, NP.a); note(c, 'MELVIN VOPSON', 520, 400, { size: 44, k: 'w', u: (t - K[0]) * 1.3 }); note(c, 'UNIVERSITY OF PORTSMOUTH', 520, 452, { size: 30, u: (t - K[1]) * 1.3 });
    const tilt = .22 * uu(t, K[2] - .3, .8, EZ.back), [lp, rp] = scaleBal(c, 1260, 820, tilt, 1, NP.e); const C = orbit([0, 0, 0], T * .8, .4, 900, 900); c.save(); c.translate(rp[0] - 960, rp[1] - 60 - 540); box3(c, C, [0, 0, 0], [90, 90, 90], NP.c, 3, 1); c.restore(); G(c, lp[0], lp[1] - 20, 26, col(NP.a), .8);
  }, ['melvin', 'university', 'leans'], .03],
  ['in', (c, t, T, K) => { // 2022: the second law of infodynamics
    note(c, '2022', 330, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); const u = uu(t, .3, .8, EZ.back); c.save(); c.translate(960, 560); c.scale(u, u); nl(c, [[-240, 260], [-240, -200], ...circlePts(0, -200, 240, 30, Math.PI, TAU), [240, -200], [240, 260], [-240, 260]], NP.c, 7, 1); for (let k = 0; k < 6; k++) nl(c, [[-160, -100 + k * 60], [160 - (k % 2) * 60, -100 + k * 60]], NP.a, 4, .7); c.restore();
    note(c, 'INFODYNAMICS', 960, 900, { size: 52, k: 'c', u: (t - K[0]) * 1.3 });
  }, ['infodynamics'], .04],
  ['physical', (c, t, T) => { // entropy tends to grow
    box(c, 960, 540, 760, 460, NP.e, 4); const R = rng(4), sp = uu(t, .2, 3, EZ.o); for (let i = 0; i < 70; i++) { const x0 = 960 + (R() - .5) * 60, y0 = 540 + (R() - .5) * 60, x1 = 600 + R() * 720, y1 = 330 + R() * 420, x = lerp(x0, x1, sp) + Math.sin(T * 3 + i) * 6, y = lerp(y0, y1, sp) + Math.cos(T * 2.6 + i) * 6; G(c, x, y, 12, col([NP.a, NP.b, NP.c][i % 3]), .8); }
    note(c, 'ENTROPY', 960, 860, { size: 44, u: (t - 1.3) * 1.3 });
  }, [], .04],
  ['but', (c, t, T) => { // information content that shrinks or stays the same
    const sq = uu(t, .5, 3, EZ.io), n = Math.round(lerp(64, 16, sq)); for (let i = 0; i < n; i++) { const cols = Math.ceil(Math.sqrt(n)), x = 960 + (i % cols - (cols - 1) / 2) * 52, y = 520 + (Math.floor(i / cols) - (cols - 1) / 2) * 52; pixT(c, x, y, 42, col(i % 3 ? NP.a : NP.c), .8); }
    nl(c, [[1480, 820], [1480, 820 - 400 * (1 - sq * .6)]], NP.c, 30, .8);
  }, [], .04],
]);
seq('s11_2', [
  [null, (c, t, T, K) => { // digital storage, a virus genome, electrons filling atoms
    const xs = [480, 960, 1440], ts = [0, K[0] - .3, K[1] - .3]; xs.forEach((x, i) => { const u = uu(t, ts[i], .6, EZ.back); if (u <= 0) return; c.save(); c.translate(x, 520); c.scale(u, u); c.translate(-x, -520);
      if (i === 0) { box(c, x, 520, 260, 180, NP.a, 5); bitsN(c, x, 520, 8, 5, 26, T, 1, 3); } if (i === 1) virusN(c, x, 520, 120, T, 1); if (i === 2) shellsN(c, x, 520, .9, 10, T, 1); c.restore(); });
  }, ['genome', 'electrons'], .03],
  [['and', 0], (c, t, T) => { // the universe tidying up after itself
    const u = uu(t, .3, 2.8, EZ.io), R = rng(6); for (let i = 0; i < 24; i++) { const x0 = 300 + R() * 1320, y0 = 260 + R() * 520, r0 = (R() - .5) * 2, x1 = 620 + (i % 8) * 90, y1 = 820 - Math.floor(i / 8) * 64; c.save(); c.translate(lerp(x0, x1, u), lerp(y0, y1, u)); c.rotate(r0 * (1 - u)); box(c, 0, 0, 80, 54, [NP.a, NP.c, NP.b][i % 3], 4, .9); c.restore(); }
  }, [], .04],
  ['deleting', (c, t, T) => { // deleting and compressing, like a computer saving memory
    for (let k = 0; k < 5; k++) { const x = 420 + k * 130, du = uu(t, .2 + k * .3, .4); pageN(c, x, 420, 90, 120, NP.a, 1 - du, 1); if (du > 0 && du < 1) burstP(c, t, .4 + k * .3, x, 420, { n: 12, sp: 200, c0: NP.a }); }
    const cu = uu(t, 1.8, 1.6, EZ.io); box(c, 1360, 540, lerp(400, 180, cu), 300, NP.c, 6); nl(c, [[1360 - lerp(200, 90, cu) - 30, 380], [1360 - lerp(200, 90, cu) - 30, 700]], NP.you, 10); nl(c, [[1360 + lerp(200, 90, cu) + 30, 380], [1360 + lerp(200, 90, cu) + 30, 700]], NP.you, 10);
  }, [], .04],
  ['that', (c, t, T) => { // what you'd expect if we were running on one
    screenN(c, 960, 460, 760, 480, NP.a, 1); sph2(c, 960, 460, 140, T, NP.a, 1, 7, T * .2); G(c, 960, 460, 300, col(NP.a), .2);
  }, [], .04],
]);
seq('s11_3', [
  [null, (c, t, T) => { // a bold claim resting mostly on one person's work
    const w = Math.sin(t * 1.4) * .05; c.save(); c.translate(960, 820); c.rotate(w); for (let k = 0; k < 10; k++) box(c, 0, -60 - k * 52, 260 - k * 6, 46, NP.a, 4, .9); c.restore(); box(c, 960, 840, 90, 40, NP.c, 6); nl(c, [[600, 860], [1320, 860]], NP.e, 3, .5);
  }, [], .04],
  ['he', (c, t, T, K) => { // the next step is testing it
    nl(c, [[300, 760], [1620, 760]], NP.a, 6); flaskN(c, 820, 700, 1, T, 1, NP.a); flaskN(c, 1100, 700, .8, T + 1, 1, NP.b); box(c, 1400, 640, 90, 90, NP.c, 5); qN(c, 1400, 650, 50, .5 + .5 * Math.sin(T * 3));
  }, [], .04],
  ['but', (c, t, T, K) => { // the question has travelled: from seminars to physics journals
    for (let k = 0; k < 8; k++) { const an = k * TAU / 8; seated(c, 420 + Math.cos(an) * 160, 760 + Math.sin(an) * 40, 160, Math.cos(an) > 0 ? -1 : 1, NP.d, { a: .8 }); }
    for (let k = 0; k < 5; k++) box(c, 1480, 800 - k * 40, 240, 34, NP.c, 4, uu(t, K[0] - .4 + k * .1, .3)); const u = uu(t, .6, K[0] - .6, EZ.io), P0 = cr([[420, 560], [960, 260], [1480, 560]], 12), p = ptAt(P0, u); nl(c, P0, NP.e, 2, .5); G(c, p[0], p[1], 50, col(NP.you), 1); G(c, p[0], p[1], 14, WHT, 1);
  }, ["they're"], .04],
]);

// ---------------- XII. THE LOOP ----------------
seq('s12_1', [
  [null, (c, t, T, K) => { // late 2025: David Wolpert at the Santa Fe Institute
    note(c, '2025', 330, 240, { size: 62, k: 'g', u: (t - .4) * 1.5 }); lit(c, () => { const g = c.createLinearGradient(0, 300, 0, 800); g.addColorStop(0, 'rgba(255,120,60,0)'); g.addColorStop(1, 'rgba(255,120,60,.14)'); c.fillStyle = g; c.fillRect(0, 300, W, 500); });
    mesaN(c, 800, NP.b, .8); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const u = uu(t, 0, 3, EZ.o); rig(c, lerp(300, 960, u), 880, 360, u < .98 ? walkP(T * 6) : PZ.standS, NP.a);
    note(c, 'DAVID WOLPERT', 1400, 380, { size: 44, k: 'w', u: (t - K[0]) * 1.3 }); note(c, 'SANTA FE INSTITUTE', 1400, 432, { size: 30, u: (t - K[1]) * 1.3 });
  }, ['david', 'santa'], .03],
  ['he', (c, t, T, K) => { // precise mathematics for one universe simulating another
    const A = [580, 540], B = [1340, 540]; nl(c, cpts(...A, 200, 70), NP.a, 5); nl(c, cpts(...B, 200, 70), NP.c, 5); const R = rng(3);
    for (let k = 0; k < 9; k++) { const p = [A[0] + (R() - .5) * 260, A[1] + (R() - .5) * 260], q = [B[0] + (R() - .5) * 260, B[1] + (R() - .5) * 260], u = uu(t, .5 + k * .3, .6); G(c, ...p, 12, col(NP.a), 1); G(c, ...q, 12, col(NP.c), u); if (u > 0) don(c, cr([p, [(p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 120], q], 10), u, NP.e, 2.5, .7, 1); }
  }, [], .04],
  ['treat', (c, t, T, K) => { // treat each universe as a computer
    const u = uu(t, .2, 1.2, EZ.io); for (const [x, c0] of [[580, NP.a], [1340, NP.c]]) { const P0 = morphP(cpts(x, 540, 200, 70), [[x - 200, 400], [x + 200, 400], [x + 200, 680], [x - 200, 680], [x - 200, 400]], u); nl(c, P0, c0, 6, 1); if (u > .9) { gearN(c, x, 540, 60, T, c0, 1, 9); arrowN(c, [x - 340, 540], [x - 220, 540], c0, 4, 1, 18); arrowN(c, [x + 220, 540], [x + 340, 540], c0, 4, 1, 18); } }
  }, [], .04],
]);
seq('s12_2', [
  [null, (c, t, T) => { // strange answers
    for (let k = 0; k < 4; k++) nl(c, Array.from({ length: 120 }, (_, i) => { const an = i / 120 * TAU * 3 + T * (k % 2 ? 1 : -1) * .5, r = 30 + i * 3; return [960 + Math.cos(an + k) * r, 540 + Math.sin(an + k) * r * .6]; }), [NP.a, NP.b, NP.d, NP.c][k], 3, .6);
  }, [], .05],
  ['if', (c, t, T, K) => { // if they can simulate us, we can simulate them back
    const A = [560, 540], B = [1360, 540]; sph2(c, A[0], 540, 150, T, NP.a, 1, 7, T * .2); sph2(c, B[0], 540, 150, T, NP.c, 1, 7, T * .2);
    const u1 = uu(t, .3, .8, EZ.o), u2 = uu(t, K[0] - .2, .8, EZ.o); don(c, cr([[A[0] + 200, 440], [960, 330], [B[0] - 200, 440]], 10), u1, NP.a, 5, 1); if (u1 >= 1) arrowN(c, [B[0] - 260, 420], [B[0] - 200, 440], NP.a, 5, 1, 20);
    don(c, cr([[B[0] - 200, 640], [960, 750], [A[0] + 200, 640]], 10), u2, NP.c, 5, 1); if (u2 >= 1) arrowN(c, [A[0] + 260, 660], [A[0] + 200, 640], NP.c, 5, 1, 20);
  }, ['then'], .04],
  ['under', (c, t, T) => { // impossible to tell apart, neither on top
    for (let k = 0; k < 2; k++) { const an = t * 1.6 + k * Math.PI, x = 960 + Math.cos(an) * 360, y = 540 + Math.sin(an) * 140; sph2(c, x, y, 125, T, NP.a, 1, 7, T * .2); }
    nl(c, cpts(960, 540, 360, 80, 140), NP.e, 2, .4);
  }, [], .04],
  [['the', 2], (c, t, T) => { // the tidy upstairs/downstairs picture comes apart
    const C = orbit([0, 600, 0], .6 + t * .08, .35, 3200, 1000); const ap = uu(t, 1.6, 3, EZ.io); for (let k = 0; k < 4; k++) { const y = 1200 - k * 400, tl = (k - 1.5) * .35 * ap, dx = (k - 1.5) * 600 * ap; const sq = [[-700, 0, -700], [700, 0, -700], [700, 0, 700], [-700, 0, 700], [-700, 0, -700]].map(p => add3(rotX3(rotY3(p, tl), tl * .6), [dx, y, 0])); nl3(c, C, sq, k === 3 ? NP.c : NP.a, 4, .9); }
  }, [], .03],
]);
seq('s12_3', [
  [null, (c, t, T, K) => { // each simulation weaker than its parent: the chain must stop (supposedly)
    for (let k = 0; k < 7; k++) { const s = Math.pow(.72, k), x = 300 + (1 - s) * 1300; box(c, x, 540, 380 * s, 380 * s, NP.a, Math.max(2, 6 * s), 1); if (k < 6) arrowN(c, [x + 190 * s + 8, 540], [x + 190 * s + 40, 540], NP.e, 3, .6, 10); }
    const su = uu(t, K[0] - .3, .5, EZ.back); if (su > 0) { nl(c, [[1640, 440], [1640, 640]], NRED, 12, su); nl(c, cpts(1640, 540, 90 * su, 8), NRED, 6, su); }
  }, ['stop'], .03],
  ["wolpert's", (c, t, T, K) => { // endless chains allowed; so are loops
    const lu = uu(t, K[0] - .3, 1.6, EZ.io); if (lu < 1) { const z = (t * .6) % 1; for (let k = 0; k < 10; k++) { const s = Math.pow(.7, k - z) * (1 - lu * .6); box(c, 960, 540, 800 * s, 800 * s * .6, NP.a, Math.max(1.5, 5 * s), cl(s * 3) * (1 - lu)); } }
    if (lu > 0) { for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + T * .3, x = 960 + Math.cos(an) * 330, y = 540 + Math.sin(an) * 280; nl(c, cpts(x, y, 70 * lu, 40), [NP.a, NP.c, NP.b][k % 3], 4, lu); const a2 = an + TAU / 12, ax = 960 + Math.cos(a2) * 330, ay = 540 + Math.sin(a2) * 280; G(c, ax, ay, 12, col(NP.c), lu); } nl(c, cpts(960, 540, 330, 90, 280), NP.e, 2, .5 * lu); }
  }, [['so', 1]], .03],
  ['and', (c, t, T) => { // several copies of you, each just as much you
    for (let k = 0; k < 5; k++) { const x = 360 + k * 300, y = 560 + Math.sin(T + k) * 14; dreamBub(c, x, y, 140, T + k, 1); rig(c, x, y + 100, 170, { ...PZ.stand, hd: Math.sin(T + k) * .08 }, NP.you); }
  }, [], .04],
]);
seq('s12_4', [
  [null, (c, t, T, K) => { // a framework, not an experiment
    const C = orbit([0, 0, 0], t * .3, .35, 1800, 1000); for (let i = -2; i <= 2; i++) for (let j = 0; j <= 2; j++) { nl3(c, C, [[i * 200, j * 200, -400], [i * 200, j * 200, 400]], NP.c, 2, .6); nl3(c, C, [[-400, j * 200, i * 200], [400, j * 200, i * 200]], NP.c, 2, .6); nl3(c, C, [[i * 200, 0, (j - 1) * 400], [i * 200, 400, (j - 1) * 400]], NP.c, 2, .5); }
    flaskN(c, 1550, 760, .7, T, uu(t, K[0] - .3, .4), NP.e); crossN(c, 1550, 720, 70, uu(t, K[0], .3), 12);
  }, ['experiment'], .04],
  ['but', (c, t, T) => { // even "which one is real" may have no clean answer
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); for (const x of [620, 1300]) rig(c, x, 880, 380, PZ.stand, NP.you); const sw = Math.sin(t * 1.8), x = 960 + sw * 340; lit(c, () => { c.fillStyle = 'rgba(255,240,210,.07)'; c.beginPath(); c.moveTo(940, 160); c.lineTo(980, 160); c.lineTo(x + 170, 900); c.lineTo(x - 170, 900); c.closePath(); c.fill(); });
  }, [], .04],
]);

// ---------------- XIII. THE LIMIT ----------------
seq('s13_1', [
  [null, (c, t, T) => { // can this ever be answered?
    const C = orbit([0, 0, 0], t * .5, .4, 1100, 1000); box3(c, C, [0, 0, 0], [300, 300, 300], NP.a, 5, 1); padlockN(c, 960, 520, .9, 0, 1, NP.c);
  }, [], .04],
  ['almost', (c, t, T) => { // almost any evidence can be explained away
    for (let k = 0; k < 6; k++) { const st = .2 + k * .4, u = uu(t, st, 1.0, EZ.i), x = lerp(300 + k * 120, 1460, u), y = lerp(320 + (k % 3) * 160, 560, u); pageN(c, x, y, 100 * (1 - u * .7), 130 * (1 - u * .7), [NP.a, NP.b, NP.c][k % 3], 1 - u * .8, 1); }
    box(c, 1500, 560, 240, 240, NP.d, 6); G(c, 1500, 560, 200, col(NP.d), .3);
  }, [], .04],
  [['find', 0], (c, t, T) => { // find a glitch: maybe unknown physics
    for (let j = 0; j < 10; j++) for (let i = 0; i < 16; i++) { const x = 480 + i * 60, y = 260 + j * 60, gl = i === 9 && j === 4; pixT(c, x, y, 50, col(gl ? NRED : NP.e), gl ? 1 : .35); }
    magN(c, 1020, 500, 90, 1); const u = uu(t, 1.6, .8); if (u > 0) atomN(c, 1420, 380, 90, T, NP.c, u);
  }, [], .04],
  [['find', 1], (c, t, T) => { // find nothing: maybe the simulators are just good at their job
    for (let j = 0; j < 10; j++) for (let i = 0; i < 16; i++) pixT(c, 480 + i * 60, 260 + j * 60, 50, col(NP.e), .35); const ru = uu(t, .8, 1.2); for (const sg of [-1, 1]) handT(c, 960 + sg * 560, 220 + (1 - ru) * 120, 2.0, col(NP.d), 5, ru * .5, sg);
  }, [], .04],
  [['a', 1], (c, t, T) => { // built to fool you: no clues, by design
    const C = orbit([0, 0, 0], t * .25, .35, 2100, 1000); grid3(c, C, 0, -1000, 1000, -1000, 1000, 200, NP.a, .5); for (let k = 0; k < 6; k++) { const R = rng(k + 30); box3(c, C, [(R() - .5) * 1600, 120, (R() - .5) * 1600], [120, 240, 120], NP.a, 2.5, .8, 0, { sub: 2 }); }
    magN(c, 960 + Math.cos(t * 1.5) * 400, 540 + Math.sin(t * 2) * 160, 100, 1);
  }, [], .04],
]);
seq('s13_2', [
  [null, (c, t, T, K) => { // Sabine Hossenfelder: pseudoscience
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); rig(c, 520, 880, 380, { ...PZ.hips }, NP.b); note(c, 'SABINE HOSSENFELDER', 520, 400, { size: 40, k: 'w', u: (t - K[0]) * 1.3 });
    const C = orbit([0, 0, 0], T * .5, .4, 1000, 1000); c.save(); c.translate(1300 - 960, 520 - 540); box3(c, C, [0, 0, 0], [200, 200, 200], NP.c, 4, 1); c.restore(); const su = uu(t, K[1] - .1, .3, EZ.back); stampN(c, 'PSEUDOSCIENCE', 1300, 540, lerp(1.6, .62, su), -.12, cl((t - K[1] + .1) / .1));
  }, ['sabine', 'pseudoscience'], .03],
  ['not', (c, t, T, K) => { // not crazy: just no claim you can test
    nl(c, [[300, 760], [1620, 760]], NP.a, 6); flaskN(c, 960, 700, 1.2, T, 1, NP.a); const u = (t * .35) % 1; box(c, lerp(200, 1720, u), 450, 120, 80, NP.c, 4, 1); nl(c, [[lerp(200, 1720, u) - 40, 450], [lerp(200, 1720, u) + 40, 450]], NP.c, 3, 1);
  }, [], .04],
  ['an', (c, t, T) => { // an idea that absorbs any result tells you nothing
    blackHoleN(c, 960, 520, 130, T, 1); const R = rng(4); for (let k = 0; k < 9; k++) { const ph = ((t * .35 + R()) % 1), an = R() * TAU + ph * 2.5, r = 520 * (1 - ph) + 130, x = 960 + Math.cos(an) * r, y = 520 + Math.sin(an) * r * .55, s = 1 - ph;
      if (k % 3 === 0) checkN(c, x, y, .12 * s, s); else if (k % 3 === 1) crossN(c, x, y, 26 * s, s, 6); else qN(c, x, y, 40 * s, s); }
  }, [], .04],
]);
seq('s13_3', [
  [null, (c, t, T, K) => { // real tests narrow the space of possible simulations
    const R = rng(9), cut1 = uu(t, K[0] - .3, .8), cut2 = uu(t, K[1] - .3, .8); for (let i = 0; i < 300; i++) { const an = R() * TAU, d = Math.sqrt(R()) * 380, x = 960 + Math.cos(an) * d * 1.3, y = 540 + Math.sin(an) * d, g1 = x < 760, g2 = y > 700; const a = (g1 ? 1 - cut1 : 1) * (g2 ? 1 - cut2 : 1); if (a > .02) G(c, x, y, 10, col(NP.a), .7 * a); }
    nl(c, cpts(960, 540, 380, 80).map(p => [960 + (p[0] - 960) * 1.3, p[1]]), NP.e, 3, .6); if (cut1 > 0) note(c, 'GRID TEST', 560, 260, { size: 36, k: 'c', u: cut1 }); if (cut2 > 0) note(c, 'ENERGY', 960, 960 - 60, { size: 36, k: 'c', u: cut2 });
  }, [['test', 0], 'energy'], .03],
  ['each', (c, t, T) => { // each narrows it
    const r = lerp(380, 160, uu(t, .1, 2.2, EZ.io)); nl(c, cpts(960, 540, r, 80), NP.a, 5, 1); const R = rng(2); for (let i = 0; i < 120; i++) { const an = R() * TAU, d = Math.sqrt(R()) * r; G(c, 960 + Math.cos(an) * d, 540 + Math.sin(an) * d, 9, col(NP.a), .7); }
  }, [], .04],
  ['what', (c, t, T) => { // none can close it
    const v = 1 / (1 + t * 1.6); graphN(c, 400, 860, 1120, 560, x => .9 / (1 + x * 6) + .06, uu(t, 0, 2.4, EZ.lin), NP.a, 1); nl(c, [[400, 860 - .06 * 560], [1520, 860 - .06 * 560]], NP.c, 2, .5);
  }, [], .04],
  [['a', 1], (c, t, T) => { // unlimited power, perfect design: impossible to tell from the real thing
    const u = uu(t, .5, 3, EZ.io); sphere3(c, orbit([0, 0, 0], T * .2, .3, 1600, 1000), [lerp(-700, 0, u), 0, 0], 300, NP.a, 1, 8, T * .2); for (const x of [lerp(1660, 960, u)]) { nl(c, cpts(x, 540, 220, 70), NP.c, 3, .9); for (let k = 1; k < 5; k++) nl(c, cpts(x, 540, 220 * Math.sin(k * Math.PI / 5), 60, 40), NP.c, 1.5, .6); }
    if (u > .98) shock(c, t, 3.5, 960, 540, NP.you, 400, .8);
  }, [], .03],
]);
seq('s13_4', [
  [null, (c, t, T) => { // the honest scorecard
    box(c, 960, 540, 1280, 640, NP.a, 6); nl(c, [[320, 300], [1600, 300]], NP.a, 4); lab(c, 'SCORECARD', 960, 270, 50, 1, 'g');
  }, [], .02, { punch: 0 }],
  [['the', 1], (c, t, T, K) => {
    box(c, 960, 540, 1280, 640, NP.a, 6); nl(c, [[320, 300], [1600, 300]], NP.a, 4); lab(c, 'SCORECARD', 960, 270, 50, 1, 'g');
    const rows = [['ARGUMENT', 'ok', 0], ['CLUES', 'no', K[0]], ['GLITCHES FOUND', 'zero', K[1]], ['PROOFS', 'no', K[2]], ['ANSWER', 'q', K[3]]]; rows.forEach(([l, kd, tt], i) => scoreRow2(c, 360 + i * 105, l, kd, uu(t, tt - .2, .5), T));
  }, [['clues', 0], 'no', 'proofs', 'nobody'], .02, { fade: .3 }],
]);

// ---------------- XIV. THIS LEVEL ----------------
seq('s14_1', [
  [null, (c, t, T) => { // suppose it's true: what changes?
    const fl = Math.sin(t * 5) > .3 && t > 1.0 ? 1 : 0; homeScene(c, T, fl, 1); if (fl) for (let y = 200; y < 880; y += 40) nlF(c, [[200, y], [1720, y]], NP.c, 1, .15); rig(c, 800, 860, 340, PZ.stand, NP.you, fl ? { wire: 1 } : {});
  }, [], .04],
  [['the', 0], (c, t, T, K) => { // Chalmers: not much
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); const sh2 = t > K[0] - .3; rig(c, 960, 880, 420, sh2 ? PZ.shrug : PZ.stand, NP.d); note(c, 'DAVID CHALMERS', 960, 360, { size: 48, k: 'w', u: (t - .8) * 1.3 });
  }, [['not', 1]], .04],
  ['in', (c, t, T, K) => { // a simulated table is still a table; bits instead of atoms; it still holds your coffee
    tableN(c, 960, 760, 1.6, NP.a); cupN(c, 960, 560, 1.2, T, 1); const zu = uu(t, K[0] - .4, .8); const cx = 760, cy = 800; nl(c, cpts(cx, cy, 120, 50), NP.c, 4, 1); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = cx - 54 + i * 36, y = cy - 54 + j * 36; if (zu < .5) G(c, x, y, 14, col(NP.a), 1 - zu * 2); else pixT(c, x, y, 28, col(NP.c), (zu - .5) * 2); }
    note(c, zu < .5 ? 'ATOMS' : 'BITS', cx, cy + 180, { size: 36, u: 1 });
  }, ['bits'], .04],
  [['a', 2], (c, t, T) => { // a simulated world isn't fake: it's real, built differently
    pixOrb(c, 620, 520, 220, T, 1); sph2(c, 1300, 520, 150, T, NP.a, 1, 8, T * .2); lab(c, '=', 960, 560, 110, uu(t, .8, .4), 'w'); checkN(c, 960, 800, .35, uu(t, 2.2, .3));
  }, [], .04],
]);
seq('s14_2', [
  [null, (c, t, T) => { // live much as you would anyway
    const px = t * 140; c.save(); c.translate(-px, 0); nl(c, [[0, 860], [3600, 860]], NP.e, 4, .6); for (let k = 0; k < 8; k++) treeN(c, 300 + k * 420, 860, .8, T, NP.a, 1, k + 4, 5); for (let k = 0; k < 4; k++) nl(c, [[500 + k * 800, 860], [500 + k * 800, 600], [640 + k * 800, 520], [780 + k * 800, 600], [780 + k * 800, 860]], NP.d, 5, .8); c.restore();
    rig(c, 900, 860, 360, walkP(T * 6.5), NP.you); note(c, 'NICK BOSTROM', 960, 250, { size: 38, k: 's', u: (t - .2) * 1.3 });
  }, [], .02],
  [['the', 1], (c, t, T) => { // the people you love still react
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); rig(c, 700, 880, 380, { ...PZ.wave, sr: 2.25, er: .7 + .4 * Math.sin(t * 9) }, NP.you); const ru = uu(t, .9, .4); rig(c, 1240, 880, 380, ru > .5 ? { ...PZ.wave, fac: -1, sr: 2.25, er: .7 + .4 * Math.sin(t * 9 + 1) } : PZ.stand, NP.b); heartN(c, 970, 420, 2.4 * ru, NP.b, ru);
  }, [], .04],
  ['your', (c, t, T, K) => { // choices still have consequences
    nl(c, [[300, 700], [800, 700]], NP.a, 6); nl(c, [[800, 700], [1400, 480]], NP.c, 6, 1); nl(c, [[800, 700], [1400, 880]], NP.e, 4, .4); rig(c, lerp(400, 1100, uu(t, .3, 2.4, EZ.io)), lerp(700, 590, uu(t, 1.4, 1.3, EZ.io)), 280, walkP(T * 6), NP.you);
    for (let k = 0; k < 6; k++) { const fu = uu(t, 2.2 + k * .25, .3, EZ.i); c.save(); c.translate(1450 + k * 50, 480); c.rotate(fu * 1.2); box(c, 0, -50, 18, 100, NP.c, 4, 1); c.restore(); }
  }, [], .04],
  ['pain', (c, t, T, K) => { // pain still hurts; kindness still lands
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); const J = rig(c, 760, 880, 380, t < K[0] ? { ...PZ.slump, sl: .6, el: 1.2 } : { ...PZ.stand, hd: -.1 }, NP.you); if (t < K[0]) { bolt(c, [J.head[0] + 60, J.head[1] - 120], [J.head[0] + 120, J.head[1] - 30], Math.floor(t * 10), NRED, 4, .9); }
    const ku = uu(t, K[0] - .5, 1, EZ.o); rig(c, lerp(1500, 1040, ku), 880, 380, ku < .98 ? walkP(T * 6, { fac: -1 }) : { ...PZ.reachS, fac: -1, sr: 1.7, er: .2, sl: .2 }, NP.b); if (ku > .98) { heartN(c, 900, 440, 2 * uu(t, K[0] + .6, .4, EZ.back), NP.b, 1); G(c, 900, 440, 200, col(NP.b), .3); }
  }, ['kindness'], .04],
]);
seq('s14_3', [
  [null, (c, t, T) => { // whatever the bottom layer is, you never had access to it
    const C = orbit([0, 400, 0], .6 + t * .05, .35, 3000, 1000, 0, [1200, 5200]); for (let k = 0; k < 6; k++) { const y = 1200 - k * 450, a = k === 0 ? 1 : Math.max(0, .7 - k * .14); nl3(c, C, [[-700, y, -700], [700, y, -700], [700, y, 700], [-700, y, 700], [-700, y, -700]], k === 0 ? NP.you : NP.e, 4, a); }
    emit(c, T, { x: 960, y: 900, bx: 1400, by: 200, sp: 20, spread: TAU, n: 40, life: 2.2, r: 18, c0: NP.e, core: .1 }); const b = bb3(C, [0, 1200, 0]); if (b) rig(c, b.x, b.y, 300 * b.s, PZ.stand, NP.you);
  }, [], .03],
  ["you've", (c, t, T, K) => { // only this level: coffee, people, the things you keep meaning to do
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); floorGlow(c, 960, 880, 800, NP.you, .3); tableN(c, 900, 800, 1.1, NP.a); seated(c, 700, 880, 340, 1, NP.you, { p: { sr: 1.0, er: 1.2 } }); const cu = uu(t, K[0] - .3, .5); if (cu > 0) cupN(c, 880, 680, .9, T, cu);
    for (let k = 0; k < 2; k++) { const pu = uu(t, K[1] - .3 + k * .3, .8, EZ.o); rig(c, lerp(1800, 1180 + k * 170, pu), 880, 340, pu < .98 ? walkP(T * 6 + k, { fac: -1 }) : { ...PZ.wave, fac: -1 }, [NP.b, NP.a][k]); }
    const tu = uu(t, K[2] - .3, .6); if (tu > 0) { pageN(c, 1040, 300, 200, 220, NP.c, tu, 0); for (let k = 0; k < 3; k++) { box(c, 970, 240 + k * 55, 24, 24, NP.c, 3, tu); nl(c, [[995, 240 + k * 55], [1110, 240 + k * 55]], NP.a, 3, .7 * tu); } }
  }, ['morning', 'people', 'things'], .04],
]);
seq('s14_4', [
  [null, (c, t, T) => { // the only level you get to play
    const C = cam3([0, 420, -1500], [0, 260, 600], 1000); grid3(c, C, 0, -1400, 1400, -800, 3000, 200, NP.you, .45); const b = bb3(C, [0, 0, 0]); if (b) { floorGlow(c, b.x, b.y, 300 * b.s, NP.you, .6); rig(c, b.x, b.y, 380 * b.s, { ...PZ.standS, fac: 1, side: .3, hd: -.1 }, NP.you); }
    for (let k = 0; k < 8; k++) { const R = rng(k + 2); G3(c, C, [(R() - .5) * 2000, 100 + R() * 600, 800 + R() * 2000], 40, [NP.a, NP.b, NP.c][k % 3], .6 + .3 * Math.sin(T * 2 + k)); }
  }, [], .03],
  ['so', (c, t, T) => { // so play it well
    const z = t * 520, C = cam3([0, 380, z - 1500], [0, 240, z + 600], 1000); grid3(c, C, 0, -1400, 1400, z - 1000, z + 3400, 200, NP.you, .45); for (let k = 0; k < 14; k++) { const zz = Math.floor((z - 400) / 400) * 400 + k * 400; for (const x of [-500, 500]) G3(c, C, [x, 30, zz], 40, NP.c, .8 * cl((t * 520 + 1500 - (zz - z + 1500)) / 600 + 1)); }
    const b = bb3(C, [0, 0, z]); if (b) rig(c, b.x, b.y, 380 * b.s, runP(T * 8.5), NP.you);
  }, [], .02],
]);
