// VIDEO 2 NEON 2 — part 3: IX. The Problems, X. Can We Test It?, XI. The Immortal, XII. The Chip, XIII. This Branch
function chairN(c, x, y, s, a = 1, c0 = NP.e) { use('chairN'); nl(c, [[x - 50 * s, y - 200 * s], [x - 50 * s, y], [x - 50 * s, y - 90 * s], [x + 60 * s, y - 90 * s], [x + 60 * s, y]], c0, 5, a); }
function badge(c, s, x, y, a = 1, c0 = NP.you) { nl(c, cpts(x, y, 44, 40), c0, 5, a); G(c, x, y, 90, col(c0), .25 * a); lab(c, s, x, y + 4, 46, a, 'g'); }
function warnN(c, x, y, s, a = 1, c0 = NP.c) { nl(c, [[x - 70 * s, y + 50 * s], [x, y - 70 * s], [x + 70 * s, y + 50 * s], [x - 70 * s, y + 50 * s]], c0, 6, a); lab(c, '!', x, y + 20 * s, 70 * s, a, 'g'); }
function gemN(c, x, y, s, T, a = 1) { use('gemN'); const P = [[0, -90], [70, -40], [60, 60], [0, 100], [-60, 60], [-70, -40], [0, -90]].map(p => [x + p[0] * s, y + p[1] * s]); nl(c, P, NP.a, 5, a); nl(c, [[x - 70 * s, y - 40 * s], [x + 70 * s, y - 40 * s]], NP.a, 3, a * .7); nl(c, [[x, y - 90 * s], [x, y + 100 * s]], NP.a, 2, a * .5); G(c, x, y, 90 * s, col(NP.a), .25 * a); for (let k = 0; k < 3; k++) G(c, x - 30 * s + k * 30 * s, y - 20 * s + Math.sin(T * 3 + k) * 10 * s, 8, '255,255,255', .6 * a); }
function cardList(c, x, y, n, T, hiF, a = 1) { for (let k = 0; k < n; k++) { const yy = y + k * 80; box(c, x, yy, 520, 64, NP.e, 3, a); nl(c, [[x - 230, yy], [x - 230 + 300 * ((k * 37) % 10 / 10 + .3), yy]], NP.a, 3, .6 * a); const h = hiF(k); if (h > 0) { crossN(c, x + 220, yy, 26 * h, h, 6); } } }
function bookV(c, x, y, s, a = 1, c0 = NP.a) { box(c, x, y, 120 * s, 160 * s, c0, 4, a); nl(c, [[x - 46 * s, y - 70 * s], [x - 46 * s, y + 70 * s]], c0, 3, a); }

// ---------------- IX. THE PROBLEMS ----------------
seq('e8_1', [
  [null, (c, t, T, K) => { // why isn't everyone convinced? real problems. the big three.
    const W = wtGen(19, [960, 860], 5, 140, .7); wtDraw(c, W, 1, T, { w: 3, a: .6 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (let k = 0; k < 6; k++) { const x = k < 3 ? 280 + k * 110 : 1420 + (k - 3) * 110; rig(c, x, 880, 220, { ...PZ.standS, fac: k < 3 ? 1 : -1, sr: .2, er: 2.4, sl: .2, el: 2.4 }, NP.e, { glow: .4, a: uu(t, K[0] - .6 + k * .05, .4) }); }
    for (let k = 0; k < 3; k++) { const u = uu(t, K[2] - .5 + k * .2, .4, EZ.back); if (u > 0) { warnN(c, 660 + k * 300, 300, .9 * u, u, NP.c); lab(c, '' + (k + 1), 660 + k * 300, 400, 40, u, 'w'); } }
  }, ['convinced', 'problems', 'three'], .04],
]);
seq('e8_2', [
  [null, (c, t, T, K) => { // one: probability. quantum mechanics is a theory of odds.
    badge(c, '1', 330, 260, uu(t, .1, .4)); note(c, 'PROBABILITY', 960, 240, { size: 56, k: 'c', u: (t - K[0] + .6) * 1.2 }); const du = uu(t, K[1] - .6, .6); for (let k = 0; k < 2; k++) { const x = 760 + k * 400, an = T * 2 + k; box(c, x, 600, 160 * du, 160 * du, NP.a, 5, du); for (let j = 0; j < (k ? 3 : 5); j++) G(c, x - 40 + (j % 3) * 40, 560 + Math.floor(j / 3) * 60 + Math.sin(an + j) * 4, 12, col(NP.c), du); }
  }, ['probability', 'odds'], .04],
  ["it'll", (c, t, T, K) => { // 70% this, 30% that, and experiments match those numbers perfectly
    const bu = uu(t, K[0] - .4, .8, EZ.io); for (const [x, v, c0, s] of [[760, .7, NP.c, '70%'], [1160, .3, NP.d, '30%']]) { box(c, x, 600, 160, 400, NP.e, 3, .6); barR(c, x - 55, 790, x + 55, 790 - 380 * v * bu, c0, .9); lab(c, s, x, 340, 56, bu, x < 960 ? 'g' : 'w'); }
    const eu = uu(t, K[1] - .3, 2.2); for (let k = 0; k < 60; k++) { const R = rng(k + 3), left = R() < .7, ph = cl(eu * 60 / 20 - k / 20); if (ph <= 0) continue; G(c, (left ? 760 : 1160) + (R() - .5) * 120, lerp(220, 780 - (left ? .7 : .3) * 380 * R(), ph), 7, col(left ? NP.c : NP.d), .9); } const pu = uu(t, K[2] - .3, .4, EZ.back); if (pu > 0) checkN(c, 1420, 300, .14 * pu, pu);
  }, ['chance', 'experiments', 'perfectly'], .03],
  ['but', (c, t, T, K) => { // but if every outcome happens, what does 70% even mean? both happen.
    nl(c, [[960, 980], [960, 640]], NP.e, 5, 1); for (const s of [-1, 1]) { const P = cr([[960, 640], [960 + s * 120, 520], [960 + s * 440, 380]], 8); nl(c, P, s < 0 ? NP.c : NP.d, s < 0 ? 9 : 5, 1); bubWorld(c, 960 + s * 440, 300, 90, T, uu(t, K[0] - .4, .5), () => {}, s < 0 ? NP.c : NP.d); }
    lab(c, '70%', 520, 300, 46, 1, 'g'); lab(c, '30%', 1400, 300, 46, 1, 'w'); const mu = uu(t, K[1] - .3, .4, EZ.back); if (mu > 0) qN(c, 640, 180 + 20, 50 * mu, mu); const bu = uu(t, K[2] - .3, .5); if (bu > 0) { G(c, 520, 300, 140, col(NP.you), .3 * bu); G(c, 1400, 300, 140, col(NP.you), .3 * bu); }
  }, ['happens', 'mean', 'both'], .03],
  ['defenders', (c, t, T, K) => { // defenders have spent decades building arguments; why the weights act like probabilities
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const bu = uu(t, K[0] - .8, 2.2); for (let k = 0; k < 9; k++) { const u = cl(bu * 9 - k); if (u <= 0) continue; const j = k % 3, r = Math.floor(k / 3); box(c, 860 + j * 110 + (r % 2) * 55, 840 - r * 70 - (1 - u) * 200, 104, 64, NP.a, 4, u); } rig(c, 560, 880, 300, { ...PZ.reach, fac: 1 }, NP.c);
    const wu = uu(t, K[1] - .4, .6); if (wu > 0) { const [L, R] = scaleBal(c, 1480, 860, .18 * Math.sin(T * .8), wu, NP.a); G(c, L[0], L[1] - 30, 40, col(NP.c), wu); G(c, R[0], R[1] - 20, 22, col(NP.d), wu); }
  }, ['arguments', 'weights'], .03],
  ['critics', (c, t, T, K) => { // critics say those arguments sneak the answer in. still the biggest fight in the subject.
    for (let k = 0; k < 9; k++) { const j = k % 3, r = Math.floor(k / 3); box(c, 860 + j * 110 + (r % 2) * 55, 840 - r * 70, 104, 64, NP.a, 4, 1); } nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const su = uu(t, K[0] - .6, 1.0, EZ.io); box(c, lerp(1500, 1025, su), 770, 104, 64, NRED, 5, 1); lab(c, '?', lerp(1500, 1025, su), 774, 40, 1, 'r'); rig(c, 1560, 880, 300, { ...PZ.point, fac: -1 }, NP.b);
    const fu = uu(t, K[1] - .3, .5); if (fu > 0) for (let k = 0; k < 2; k++) bolt(c, [420, 560 + k * 40], [760, 560], Math.floor(T * 8) + k, NP.c, 3, fu), bolt(c, [1480, 560 + k * 40], [1240, 560], Math.floor(T * 8) + k + 4, NP.b, 3, fu); rig(c, 360, 880, 300, { ...PZ.point, fac: 1 }, NP.c);
  }, ['sneak', 'fight'], .03],
]);
seq('e8_3', [
  [null, (c, t, T, K) => { // two: it can't be tested, at least not yet; same predictions as standard quantum mechanics
    badge(c, '2', 330, 260, uu(t, .1, .4)); const tu = uu(t, K[0] - .3, .4, EZ.back); flaskN(c, 960, 420, .7, T, 1, NP.a); if (tu > 0) crossN(c, 960, 400, 100 * tu, tu * (1 - uu(t, K[1] - .2, .4) * .6), 14);
    const pu = uu(t, K[2] - .6, .8); for (const [x, c0] of [[640, NP.c], [1280, NP.d]]) { box(c, x, 720, 360, 200, c0, 4, pu); graphN(c, x - 150, 800, 300, 140, v => .5 + .35 * Math.sin(v * 9), pu, c0, 1); } if (pu > 0) lab(c, '=', 960, 730, 90, pu, 'w');
  }, ['tested', 'yet', 'predictions'], .03],
  [['the', 1], (c, t, T, K) => { // the other branches, by design, are out of reach
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const ru = (Math.sin(t * 1.6) + 1) / 2; rig(c, 760, 880, 360, { ...PZ.standS, fac: 1, sr: 1.4 + .2 * ru, er: .1 }, NP.you); nl(c, [[1060, 200], [1060, 880]], WHT, 4, .5); G(c, 1060, 540, 200, '255,255,255', .05);
    bubWorld(c, 1380, 500, 200, T, 1, () => rig(c, 1380, 640, 220, PZ.wave, NP.d, { glow: .5 }), NP.d); if (t > K[0] - .3) shock(c, t, K[0], 1060, 520, NP.e, 120, .4);
  }, ['reach'], .04],
  ['so', (c, t, T, K) => { // you can't do an experiment that proves them. and that makes scientists uncomfortable.
    box(c, 760, 520, 420, 300, NP.a, 4, 1); qN(c, 760, 520, 90, 1); padlockN(c, 760, 360, .5, 0, 1, NP.a); const pu = uu(t, K[0] - .3, .3, EZ.back); if (pu > 0) crossN(c, 760, 520, 160 * pu, pu, 16);
    const uu2 = uu(t, K[1] - 1.2, .8); for (let k = 0; k < 3; k++) rig(c, 1200 + k * 160, 880, 260, { ...PZ.think, fac: -1 }, NP.e, { a: uu2, glow: .4 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['proves', 'uncomfortable'], .04],
]);
seq('e8_4', [
  [null, (c, t, T, K) => { // three: it's extravagant. really? that's the simple option?
    badge(c, '3', 330, 260, uu(t, .1, .4)); const W = wtGen(73, [960, 1040], 8, 200, .55, -Math.PI / 2, 2, .8); wtDraw(c, W, uu(t, .2, 4, EZ.io), T, { w: 3, bub: .6, a: .8 }); const ru = uu(t, K[1] - .3, .5); if (ru > 0) { rig(c, 1500, 900, 280, PZ.shrug, NP.b, { a: ru }); qN(c, 1500, 520, 60, ru); }
  }, ['extravagant', 'really', 'option'], .03],
  ['defenders', (c, t, T, K) => { // simplicity should be judged by the rules, not by the size of the result
    const [L, R] = scaleBal(c, 960, 860, -.25 + .03 * Math.sin(T), 1, NP.a); const ru = uu(t, K[0] - .3, .5); box(c, L[0], L[1] - 50, 160, 60, NP.c, 4, 1); call(c, [['ψ', ...AC]], L[0], L[1] - 40, 40, 1); if (ru > 0) G(c, L[0], L[1] - 50, 160, col(NP.c), .3 * ru);
    const W = wtGen(9, [R[0], R[1]], 5, 70, .9); wtDraw(c, W, 1, T, { w: 2, bub: .6 }); const zu = uu(t, K[1] - .3, .5); if (zu > 0) { note(c, 'RULES', L[0], L[1] + 70, { size: 30, k: 'c', u: 2 }); note(c, 'RESULT', R[0], R[1] + 70, { size: 30, u: zu * 1.5 }); }
  }, ['rules', 'result'], .04],
  ['one', (c, t, T, K) => { // one equation, no extra collapse rule. cheap on assumptions. expensive on universes.
    box(c, 600, 420, 560, 150, NP.c, 4, 1); call(c, [[EQ_S, ...AC]], 600, 436, 60, 1); const xu = uu(t, K[0] - .4, .5); box(c, 600, 600, 300, 80, NRED, 4, xu * .7); note(c, 'COLLAPSE', 600, 604, { size: 30, k: 'r', u: xu * 2 }); if (xu > 0) crossN(c, 600, 600, 60 * uu(t, K[0], .3), uu(t, K[0], .3), 10);
    const cu = uu(t, K[1] - .3, .5, EZ.back); if (cu > 0) { coin2(c, 600, 800, 40, 0, cu); } const eu = uu(t, K[2] - .5, 1.4, EZ.o); for (let k = 0; k < 30; k++) { const R = rng(k), u = cl(eu * 30 / 10 - k / 10); if (u > 0) bubWorld(c, 1180 + R() * 480, 260 + R() * 600, 40 * u, T, u, () => {}, [NP.c, NP.d, NP.a][k % 3]); }
  }, ['rule', 'cheap', 'expensive'], .03],
]);
seq('e8_5', [
  [null, (c, t, T, K) => { // 2025, the hundredth anniversary of quantum mechanics: Nature's survey
    note(c, '2025', 330, 240, { size: 60, k: 'g', u: (t - K[0] + .2) * 1.4 }); note(c, '100 YEARS', 960, 300, { size: 46, k: 'c', u: (t - K[1]) * 1.3 }); for (let k = 0; k < 100; k++) { const an = -Math.PI / 2 + k * TAU / 100; G(c, 960 + Math.cos(an) * 200, 560 + Math.sin(an) * 200, 6, col(NP.c), uu(t, K[1] - .3 + k * .01, .2)); }
    note(c, 'NATURE', 1560, 240, { size: 40, k: 'w', u: (t - K[2]) * 1.3 }); const su = uu(t, K[3] - .4, .6, EZ.back); if (su > 0) { box(c, 960, 560, 180 * su, 240 * su, NP.a, 4, su); for (let k = 0; k < 4; k++) { nl(c, [[910, 490 + k * 46], [930, 506 + k * 46], [960, 474 + k * 46]], NP.c, 3, su); nl(c, [[980, 490 + k * 46], [1030, 490 + k * 46]], NP.e, 3, su); } }
  }, ['2025', 'hundredth', 'nature', 'survey'], .03],
  ['more', (c, t, T, K) => { // 1,100+ researchers: Copenhagen top with 36%, Many Worlds 15%, the rest split
    note(c, '1,100+', 960, 230, { size: 56, k: 'g', u: (t - K[0] + .6) * 1.3 }); const R = rng(5); for (let k = 0; k < 110; k++) G(c, 330 + (k % 22) * 60, 300 + Math.floor(k / 22) * 30, 7, col(NP.e), uu(t, k * .01, .2) * .8);
    const rows = [['COPENHAGEN', 36, NP.a, K[1]], ['MANY WORLDS', 15, NP.c, K[2]], ['OTHER', 49, NP.e, K[3]]]; rows.forEach(([s, v, c0, k0], k) => { const y = 560 + k * 120, u = uu(t, k0 - .2, 1.2, EZ.io); note(c, s, 470, y, { size: 32, k: 'w', u: u * 2 }); barR(c, 680, y - 24, 680 + 900 * v / 100 * u, y + 24, c0, .95); if (k < 2) lab(c, v + '%', 680 + 900 * v / 100 * u + 70, y + 4, 40, u, 'g'); });
  }, ['researchers', 'copenhagen', 'worlds', 'rest'], .03],
]);
seq('e8_6', [
  [null, (c, t, T, K) => { // they agree completely on the maths, and still can't agree on what it's telling them about reality
    box(c, 960, 320, 700, 150, NP.c, 4, 1); call(c, [[EQ_S, ...AC]], 960, 336, 70, 1); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const au = uu(t, K[0] - .4, .6), du = uu(t, K[2] - .4, .8); const ic = [(x, y, a) => { const W = wtGen(3, [x, y + 40], 2, 40, .9); wtDraw(c, W, 1, T, { w: 2, a }); }, (x, y, a) => doorSign(c, x, y, .3, 0, a), (x, y, a) => { const P0 = []; for (let i = 0; i <= 30; i++) P0.push([x - 45 + i * 3, y + 16 * Math.sin(i * .5 + T * 4)]); nl(c, P0, NP.b, 3, a); }, (x, y, a) => { G(c, x - 14, y, 12, col(NP.a), a); G(c, x + 14, y, 12, col(NP.d), a); }];
    for (let k = 0; k < 4; k++) { const x = 480 + k * 320; rig(c, x, 880, 280, du > .5 ? { ...PZ.point, fac: k % 2 ? -1 : 1 } : { ...PZ.lookUpS, fac: 1 }, [NP.c, NP.a, NP.b, NP.d][k], { glow: .5 }); if (au > 0 && du < .5) { nl(c, [[x - 16, 520], [x - 4, 534], [x + 20, 506]], NP.c, 5, au); } if (du > 0) thinkBub(c, x, 520, 80 * du, [NP.c, NP.a, NP.b, NP.d][k], du, () => ic[k](x, 520, 1)); }
  }, [['agree', 0], 'maths', ['agree', 1], 'reality'], .03],
  ['many', (c, t, T, K) => { // Many Worlds isn't the consensus, but a serious minority defended by very serious people
    const R = rng(8); for (let k = 0; k < 40; k++) { const x = 360 + (k % 10) * 130, y = 520 + Math.floor(k / 10) * 110, mw = k % 7 === 2; rig(c, x, y + 60, 100, PZ.stand, mw ? NP.c : NP.e, { glow: .4, a: mw ? 1 : .6 }); if (mw && t > K[1] - .3) G(c, x, y, 70, col(NP.c), .3 * uu(t, K[1] - .3, .5)); }
    const cu = uu(t, K[0] - .3, .3, EZ.back); if (cu > 0) { note(c, 'CONSENSUS', 960, 300, { size: 46, k: 'w', u: cu * 2 }); crossN(c, 960, 300, 200 * cu, cu * (1 - uu(t, K[1] - .5, .4)), 16); }
  }, ['consensus', 'minority', ['people', 1]], .03],
]);

// ---------------- X. CAN WE TEST IT? ----------------
seq('e12_1', [
  [null, (c, t, T, K) => { // can't be tested directly, but that isn't the end of the story: a sneaky way to put pressure on it
    badge(c, '2', 330, 260, uu(t, .1, .4)); flaskN(c, 760, 520, .7, T, 1, NP.a); const xu = uu(t, K[0] - .3, .3); if (xu > 0) crossN(c, 760, 500, 80 * xu, xu * (1 - uu(t, K[1] - .5, .5)), 12); const W = wtGen(11, [1260, 820], 4, 110, .8); wtDraw(c, W, 1, T, { w: 3, bub: 1 });
    const pu = uu(t, K[2] - .5, 1.2, EZ.io); if (pu > 0) for (const s of [-1, 1]) { const x = 1260 + s * lerp(420, 300, pu); nl(c, [[x, 300], [x, 840]], NP.a, 12, pu); nl(c, [[x, 570], [x + s * 140, 570]], NP.a, 8, pu); }
  }, ['tested', 'story', 'pressure'], .03],
]);
seq('e12_2', [
  [null, (c, t, T, K) => { // remember the cut-off point, somewhere between the atom and the cat, where quantum rules supposedly stop
    const cx = lerp(560, 1260, (Math.sin(t * 1.1) + 1) / 2); scaleLadder(c, 360, 1560, 700, T, 1, cx); c.save(); c.setLineDash([12, 12]); nl(c, [[cx, 300], [cx, 820]], NRED, 4, .9); c.restore(); qN(c, cx, 250, 40, uu(t, K[1] - .3, .4));
  }, ['cat', 'stop'], .03],
  ['some', (c, t, T, K) => { // some think there's a real, physical collapse built into nature, which kicks in once things get big enough
    scaleLadder(c, 360, 1560, 760, T, .8, 1000); const wu = uu(t, K[0] - .4, .8, EZ.back); box(c, 1000, 520, 30, 600 * wu, NRED, 6, wu); G(c, 1000, 520, 200 * wu, col(NRED), .15 * wu);
    const W = wtGen(5, [460, 600], 5, 120, .55, 0, 2, .8); for (const b of W.B) { const past = b.e[0] > 1000; nl(c, b.P.filter(p => p[0] < 1000), NP.d, 3, .8); } const eu = uu(t, K[1] - .3, .4); if (eu > 0) emit(c, T, { x: 990, y: 520, sp: 140, spread: 1.4, ang: Math.PI, n: 12, life: .6, r: 5, c0: NRED, a: eu });
  }, [['collapse', 0], 'enough'], .03],
  ['these', (c, t, T, K) => { // these are called collapse theories
    note(c, 'COLLAPSE THEORIES', 960, 440, { size: 64, k: 'r', u: (t - K[0] + .5) * 1.2 }); for (let k = 0; k < 5; k++) { const ph = (t * .5 + k / 5) % 1; G(c, 400 + ph * 1120, 640, 30 * (1 - ph), col(NP.d), 1 - ph); }
  }, [['collapse', 1]], .04],
  [['and', 1], (c, t, T, K) => { // Roger Penrose and Lajos Diósi: gravity is what triggers it
    note(c, 'ROGER PENROSE', 560, 240, { size: 38, k: 'w', u: (t - K[0]) * 1.3 }); note(c, 'LAJOS DIÓSI', 1360, 240, { size: 38, k: 'w', u: (t - K[1]) * 1.3 }); const gu = uu(t, K[2] - .5, 1.0); const P0 = []; for (let j = 0; j <= 10; j++) { const row = []; for (let i = 0; i <= 20; i++) { const x = 360 + i * 60, y = 520 + j * 40, d = Math.hypot(x - 960, (y - 700) * 2); row.push([x, y + 120 * gu * Math.exp(-d * d / 60000)]); } nl(c, row, NP.e, 2, .6); P0.push(row); }
    for (let i = 0; i <= 20; i++) nl(c, P0.map(r => r[i]), NP.e, 2, .4); G(c, 960, 700 + 100 * gu, 70, col(NP.a), gu); const cu = uu(t, K[3] - .3, .8, EZ.i); G(c, lerp(860, 960, cu), 560, 50, col(NP.d), .7); G(c, lerp(1060, 960, cu), 560, 50, col(NP.d), .7 * (1 - cu));
  }, ['roger', 'lajos', 'gravity', 'triggers'], .03],
]);
seq('e12_3', [
  [null, (c, t, T, K) => { // if collapse theories are right, Many Worlds is wrong: branches pruned before they can grow
    const W = wtGen(31, [960, 900], 5, 150, .65); const pu = uu(t, K[2] - .4, 1.2, EZ.io); for (const b of W.B) { const cut = b.d >= 2 ? pu : 0; nl(c, b.P, b.d % 2 ? NP.d : NP.b, 4 - b.d * .5, 1 - cut * .9); if (b.d === 2 && cut > 0 && cut < 1) scissorsN(c, b.P[0][0], b.P[0][1], .5, (Math.sin(t * 12) + 1) / 2, 1); }
    const ru = uu(t, K[0] - .3, .4, EZ.back); if (ru > 0) { note(c, 'COLLAPSE', 520, 260, { size: 36, k: 'r', u: 2 }); checkN(c, 680, 260, .1 * ru, ru); } const wu = uu(t, K[1] - .3, .4, EZ.back); if (wu > 0) { note(c, 'MANY WORLDS', 1360, 260, { size: 36, k: 'c', u: 2 }); crossN(c, 1560, 260, 30 * wu, wu, 8); }
  }, ['right', 'wrong', 'pruned', 'grow'], .03],
  ['and', (c, t, T, K) => { // collapse theories make predictions you can check in a lab: above a certain size, superpositions break down
    nl(c, [[300, 800], [1620, 800]], NP.e, 3, .8); nl(c, [[300, 800], [300, 300]], NP.e, 3, .8); note(c, 'SIZE', 1560, 850, { size: 28, u: (t - K[1]) * 1.4 }); const gu = uu(t, K[0] - .5, 1.6, EZ.io); const P0 = []; for (let x = 300; x <= 300 + 1320 * gu; x += 8) { const v = (x - 300) / 1320; P0.push([x, 340 + (v > .6 ? Math.pow((v - .6) / .4, 1.4) * 440 : 0)]); } if (P0.length > 1) nl(c, P0, NP.d, 5, 1);
    const tu = uu(t, K[1] - .3, .5); if (tu > 0) { c.save(); c.setLineDash([10, 10]); nl(c, [[300 + .6 * 1320, 300], [300 + .6 * 1320, 800]], NRED, 3, tu); c.restore(); } const bu = uu(t, K[2] - .3, .6); if (bu > 0) emit(c, T, { x: 1400, y: 560, sp: 80, spread: TAU, n: 14, life: .8, r: 5, c0: NP.d, a: bu });
  }, ['lab', 'size', 'breaking'], .03],
]);
seq('e12_4', [
  [null, (c, t, T, K) => { // racing to put bigger and bigger things into superposition
    nl(c, [[300, 840], [1620, 840]], NP.e, 3, .8); for (let k = 0; k < 7; k++) { const x = 400 + k * 190, h = 40 * Math.pow(1.6, k), u = uu(t, k * .35, .5, EZ.o); barR(c, x - 26, 840, x + 26, 840 - h * u, [NP.c, NP.a, NP.d][k % 3], .9); } const ru = uu(t, 0, 2.6, EZ.io); rig(c, lerp(300, 1500, ru), 840, 180, ru < 1 ? runP(t * 10) : PZ.cheer, NP.you);
  }, ['bigger', 'superposition'], .03],
  [['in', 0], (c, t, T, K) => { // 2019, Vienna: molecules of up to 2,000 atoms through a double slit, and they got stripes
    note(c, '2019', 330, 240, { size: 60, k: 'g', u: (t - .1) * 1.4 }); note(c, 'VIENNA', 1520, 240, { size: 40, u: (t - K[0]) * 1.3 }); const mu = uu(t, K[1] - .4, .6); if (mu > 0) { const R = rng(4); for (let k = 0; k < 40; k++) { const an = R() * TAU, r = Math.sqrt(R()) * 80; G(c, 420 + Math.cos(an) * r, 560 + Math.sin(an) * r, 12, col(NP.a), mu); } note(c, '~2,000 ATOMS', 420, 700, { size: 32, k: 'c', u: (t - K[2]) * 1.4 }); }
    slitIcon(c, 860, 540, 2.4, 1); const su = uu(t, K[3] - 1.2, 1.4); scr2(c, 1360, 540, 300, 360, Math.floor(1500 * su), 'I', 1);
  }, ['vienna', ['molecules', 0], 'atoms', 'stripes'], .03],
  ['each', (c, t, T, K) => { // each of those molecules went both ways at once
    slitIcon(c, 960, 540, 2.4, 1); const u = cl((t % 2.4) / 2.4); for (const [y, c0] of [[468, NP.c], [612, NP.d]]) { const P = cr([[360, 540], [600, 540], [960, y], [1300, y + (y - 540) * .6], [1560, 540]], 10); nl(c, P, c0, 3, .3); const p = ptAt(P, u); const R = rng(4); for (let k = 0; k < 14; k++) G(c, p[0] + (R() - .5) * 40, p[1] + (R() - .5) * 40, 8, col(c0), .8); }
  }, ['both'], .04],
]);
seq('e12_5', [
  [null, (c, t, T, K) => { // 2023, ETH Zurich: a sapphire crystal of sixteen micrograms, ~10^17 atoms, visible to the naked eye
    note(c, '2023', 330, 240, { size: 60, k: 'g', u: (t - .1) * 1.4 }); note(c, 'ETH ZURICH', 1520, 240, { size: 40, u: (t - K[0]) * 1.3 }); const gu = uu(t, K[1] - .5, .8, EZ.back); gemN(c, 960, 540, 1.4 * gu, T, gu);
    note(c, '16 µg', 960, 760, { size: 46, k: 'g', u: (t - K[2]) * 1.3 }); const au = uu(t, K[3] - .5, .6); if (au > 0) supLab(c, '~10', '17', 1440, 540, 70, au, 'c', ' ATOMS'); const eu = uu(t, K[4] - .4, .5); if (eu > 0) eyeN(c, 520, 540, .7, T, { a: eu, look: [.6, 0] });
  }, ['eth', 'sapphire', 'sixteen', 'atoms', 'eye'], .03],
  ['put', (c, t, T, K) => { // vibrating in two opposite directions at the same time: the heaviest Schrödinger's cat ever made
    const vu = uu(t, K[0] - .4, .6), d = 60 * Math.sin(T * 6) * vu; c.save(); c.globalAlpha *= .7; gemN(c, 960 + d, 540, 1.4, T, 1); c.restore(); c.save(); c.globalAlpha *= .7 * vu; gemN(c, 960 - d, 540, 1.4, T, 1); c.restore(); const du = uu(t, K[1] - .4, .5); if (du > 0) { arrowN(c, [800, 760], [620, 760], NP.c, 5, du, 18); arrowN(c, [1120, 760], [1300, 760], NP.d, 5, du, 18); }
    const cu = uu(t, K[2] - .5, .6, EZ.back); if (cu > 0) catV(c, 1440, 420, .5 * cu, cu, NP.c, 1);
  }, ['vibrating', 'directions', 'cat'], .03],
]);
seq('e12_6', [
  [null, (c, t, T, K) => { // so far, every single time, quantum mechanics wins. no collapse.
    note(c, 'QUANTUM MECHANICS', 620, 300, { size: 34, k: 'c', u: 2 }); note(c, 'COLLAPSE', 1300, 300, { size: 34, k: 'r', u: 2 }); const n = Math.floor(uu(t, .2, K[0], EZ.lin) * 10); tallyN(c, 520, 520, n, 1, .6); lab(c, '0', 1300, 540, 120, 1, 'r');
    const wu = uu(t, K[0] - .3, .5, EZ.back); if (wu > 0) { G(c, 620, 520, 300, col(NP.c), .12 * wu); } const nu = uu(t, K[1] - .3, .4); if (nu > 0) crossN(c, 1300, 540, 90 * nu, nu, 12);
  }, ['wins', ['collapse', 0]], .04],
  ['meanwhile', (c, t, T, K) => { // experiments have already ruled out the simplest versions of some collapse theories
    note(c, 'COLLAPSE THEORIES', 960, 240, { size: 40, k: 'r', u: 2 }); cardList(c, 960, 360, 6, T, k => k >= 4 ? uu(t, K[0] - .3 + (k - 4) * .3, .3, EZ.back) : 0, 1); const su = uu(t, K[1] - .3, .5); if (su > 0) note(c, 'SIMPLEST', 1360, 720, { size: 28, u: su * 1.5 });
  }, ['ruled', 'simplest'], .04],
]);
seq('e12_7', [
  [null, (c, t, T, K) => { // careful: it doesn't prove Many Worlds. Copenhagen survives, so do the others.
    magN(c, 960, 300, 70, 1); const W = wtGen(5, [520, 820], 3, 100, .8); wtDraw(c, W, 1, T, { w: 3 }); const pu = uu(t, K[0] - .3, .4); if (pu > 0) { checkN(c, 520, 420, .12, pu * .5); crossN(c, 520, 420, 50 * pu, pu, 8); }
    const cu = uu(t, K[1] - .3, .5); doorSign(c, 960, 620, .6, 0, cu); if (cu > 0) G(c, 960, 620, 140, col(NP.a), .15 * cu); const ou = uu(t, K[2] - .3, .5); if (ou > 0) { G(c, 1400, 680, 30, col(NP.b), ou); G(c, 1460, 640, 30, col(NP.d), ou); G(c, 1420, 600, 30, col(NP.a), ou); }
  }, ['worlds', 'copenhagen', 'interpretations'], .04],
  [['what', 1], (c, t, T, K) => { // what it does is close the escape hatch
    nl(c, [[300, 760], [1620, 760]], NP.e, 4, .8); const hu = uu(t, K[0] - .6, 1.0, EZ.io); const an = lerp(-1.3, 0, hu); nl(c, [[860, 760], [860 + Math.cos(an) * 200, 760 + Math.sin(an) * 200]], NP.a, 8, 1); box(c, 960, 800, 200, 60, NP.e, 3, .5 * (1 - hu)); if (hu >= 1) shock(c, t, K[0] + .4, 960, 760, NP.a, 200, .5);
  }, ['hatch'], .04],
  ['every', (c, t, T, K) => { // every heavier object that stays in superposition makes it harder to say weirdness stops at some size
    const pu = uu(t, K[1] - 1.6, 2.6, EZ.io), cx = lerp(700, 1500, pu); scaleLadder(c, 360, 1560, 700, T, 1, cx); c.save(); c.setLineDash([12, 12]); nl(c, [[cx, 300], [cx, 820]], NRED, 4, .9); c.restore(); arrowN(c, [cx - 140, 280], [cx + 40, 280], NRED, 4, .7, 16);
    const eu = uu(t, K[2] - .3, .6); if (eu > 0) { box(c, 960, 900 - 40, 520, 70, NP.c, 3, eu); call(c, [[EQ_S, ...AC]], 960, 874 - 20 + 6, 40, eu); }
  }, ['superposition', 'size', 'equation'], .03],
]);
seq('e12_8', [
  [null, (c, t, T, K) => { // test whether gravity is quantum: two tiny masses in superposition side by side; do they become entangled?
    for (const [x, c0] of [[760, NP.c], [1160, NP.d]]) { const d = 50 * uu(t, K[1] - .4, .6); G(c, x, 540 - d, 50, col(c0), .7); G(c, x, 540 + d, 50, col(c0), .7 * (d > 0 ? 1 : 0)); }
    const gu = uu(t, K[0] - .4, .8); for (let k = 0; k < 5; k++) nl(c, cr([[800, 460 + k * 40], [960, 450 + k * 45], [1120, 460 + k * 40]], 6), NP.e, 2, .5 * gu); const eu = uu(t, K[3] - .4, .8); if (eu > 0) for (const [a, b] of [[[760, 490], [1160, 590]], [[760, 590], [1160, 490]]]) { flowP(c, [a, b], T, 4, NP.you, .5, 6, eu); }
    note(c, 'GRAVITY', 960, 280, { size: 40, k: 'c', u: (t - K[0]) * 1.4 });
  }, [['gravity', 0], 'masses', ['side', 0], 'entangled'], .03],
  ["nobody's", (c, t, T, K) => { // nobody's pulled it off yet. if it works, hard to square with gravity killing superpositions.
    for (let k = 0; k < 3; k++) nl(c, [[700 + k * 260, 780], [740 + k * 260, 680], [780 + k * 260, 780], [700 + k * 260, 780]], NP.c, 5, 1); box(c, 960, 520, 300, 200, NP.a, 4, 1); qN(c, 960, 520, 70, 1 - uu(t, K[1] - .3, .4));
    const wu = uu(t, K[1] - .3, .4, EZ.back); if (wu > 0) checkN(c, 960, 520, .16 * wu, wu); const ku = uu(t, K[2] - .5, .5); if (ku > 0) { note(c, 'GRAVITY COLLAPSE', 1440, 300, { size: 28, k: 'r', u: 2 }); crossN(c, 1440, 300, 120 * ku, ku * .8, 10); }
  }, ['yet', 'works', 'superpositions'], .03],
]);
seq('e12_9', [
  [null, (c, t, T, K) => { // we can't see the other branches, but we're getting closer to testing the one thing that would get rid of them
    const W = wtGen(19, [700, 900], 5, 140, .7); wtDraw(c, W, 1, T, { w: 3, a: .35, bub: .5 }); solid(c, () => { c.fillStyle = 'rgba(20,24,40,.35)'; c.fillRect(260, 180, 900, 720); });
    const pu = lerp(.2, .9, uu(t, K[0] - .5, K[1] - K[0] + 1.0, EZ.io)); box(c, 1420, 620, 360, 50, NP.e, 3, 1); nl(c, [[1250, 620], [1250 + 340 * pu, 620]], NP.c, 30, .8); note(c, 'COLLAPSE?', 1420, 540, { size: 30, k: 'r', u: 2 });
  }, [['closer', 0], ['closer', 1], 'them'], .03],
]);

// ---------------- XI. THE IMMORTAL ----------------
seq('e13_1', [
  [null, (c, t, T, K) => { // one experiment supposed to prove Many Worlds outright; it could only convince one person
    frustumN(c, 960, 160, Math.PI / 2, .2, 720, NP.c, .6); box(c, 960, 700, 260, 200, NP.a, 5, 1); G(c, 960, 640, 40, col(NP.c), .8); const pu = uu(t, K[1] - .4, .6); if (pu > 0) { rig(c, 1360, 880, 300, PZ.standS, NP.you, { a: pu }); frustumN(c, 1360, 160, Math.PI / 2, .14, 720, NP.you, .5 * pu); for (let k = 0; k < 6; k++) rig(c, 300 + k * 110, 880, 220, PZ.stand, NP.e, { a: .5 * pu, glow: .3 }); }
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['experiment', 'person'], .04],
  [['and', 0], (c, t, T, K) => { // probably the worst idea in physics. a thought experiment. nobody has ever run it, and nobody should.
    const wu = uu(t, K[0] - .4, .5, EZ.back); warnN(c, 560, 460, 1.6 * wu, wu, NRED); const tu = uu(t, K[1] - .5, .6); thinkBub(c, 1180, 440, 220 * tu, NP.c, tu, () => { box(c, 1180, 460, 140, 110, NP.a, 4, 1); }); if (tu > 0) note(c, 'THOUGHT EXPERIMENT', 1180, 730, { size: 34, k: 'c', u: tu * 1.5 });
    const nu = uu(t, K[2] - .3, .3, EZ.back); if (nu > 0) crossN(c, 1180, 460, 90 * nu, nu, 12); const su = uu(t, K[3] - .3, .4, EZ.back); if (su > 0) { nl(c, Array.from({ length: 9 }, (_, k) => [960 + Math.cos(k * TAU / 8 + Math.PI / 8) * 90 * su, 860 - 60 + Math.sin(k * TAU / 8 + Math.PI / 8) * 90 * su]), NRED, 6, su); lab(c, 'STOP', 960, 806, 34 * su, su, 'r'); }
  }, ['worst', 'thought', ['nobody', 0], 'should'], .03],
]);
seq('e13_2', [
  [null, (c, t, T, K) => { // a few people stumbled onto it independently in the 1980s. in 1998 Max Tegmark laid it out formally.
    note(c, '1980s', 330, 240, { size: 56, k: 'g', u: (t - K[0] + .3) * 1.4 }); for (let k = 0; k < 3; k++) { const u = uu(t, .4 + k * .5, .5, EZ.back); bulbN(c, 420 + k * 220, 520 + (k % 2) * 60, .9 * u, u, NP.c); }
    const tu = uu(t, K[1] - .3, .5); note(c, '1998', 1220, 300, { size: 56, k: 'g', u: tu * 1.5 }); note(c, 'MAX TEGMARK', 1220, 360, { size: 34, k: 'w', u: (t - K[2]) * 1.3 }); const fu = uu(t, K[3] - .6, .8); if (fu > 0) { pageN(c, 1220, 600, 240, 300, NP.a, fu, fu); }
  }, ['1980s', '1998', 'max', 'formally'], .03],
  ['picture', (c, t, T, K) => { // a machine wired to a single quantum event, fifty-fifty: one outcome it just clicks; the other, fatal
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); box(c, 760, 620, 300, 220, NP.a, 5, 1); G(c, 700, 580, 40, col(NP.c), 1); G(c, 700, 580, 10, WHT, 1); chairN(c, 1180, 880, 1.4, 1, NP.e); note(c, '50/50', 760, 440, { size: 50, k: 'g', u: (t - K[1] - .5) * 1.4 });
    const cu = uu(t, K[2] - .3, .3); if (cu > 0 && t < K[3] - .3) { nl(c, cpts(860, 620, 30 + 40 * cu, 40), NP.c, 3, 1 - cu); } const ru = uu(t, K[3] - .4, .5); if (ru > 0) { G(c, 820, 620, 80, col(NRED), .6 * ru); G(c, 820, 620, 16, '255,200,200', ru); }
  }, ['machine', 'quantum', 'clicks', 'kills'], .03],
]);
seq('e13_3', [
  [null, (c, t, T, K) => { // once: even odds. ten times: about one in a thousand. twenty: one in a million. nobody's luck holds like that.
    const n = t < K[1] - .3 ? 1 : t < K[3] - .3 ? 10 : 20; for (let k = 0; k < n; k++) { const x = 960 + (k % 10 - 4.5) * 120, y = 420 + Math.floor(k / 10) * 140; coin2(c, x, y, 44, T * 5 + k, 1); }
    const L = t < K[1] - .3 ? ['1 IN 2', K[0]] : t < K[3] - .3 ? ['~1 IN 1,000', K[2]] : ['~1 IN 1,000,000', K[3]]; note(c, L[0], 960, 780, { size: 56, k: 'g', u: (t - L[1] + .3) * 1.4 }); const lu = uu(t, K[4] - .3, .4, EZ.back); if (lu > 0) crossN(c, 1500, 780, 50 * lu, lu, 10);
  }, ['odds', ['times', 0], 'thousand', 'million', 'luck'], .03],
]);
const QI = wtGen(88, [300, 540], 6, 210, .7, 0, 2, .82);
function qiPath(W) { let b = W.B[0]; const P = [b]; for (let d = 1; d < W.depth; d++) { const kids = W.B.filter(x => x.d === d && Math.hypot(x.P[0][0] - b.e[0], x.P[0][1] - b.e[1]) < 1); b = kids[(d * 7) % kids.length]; P.push(b); } return P; }
const QIP = qiPath(QI);
seq('e13_4', [
  [null, (c, t, T, K) => { // in Many Worlds every round splits the world in two: in one the machine goes off, in the other it clicks
    const g = uu(t, .1, 8, EZ.lin); for (const b of QI.B) { const u = cl(g * QI.depth - b.d); if (u <= 0) continue; const on = QIP.includes(b); don(c, b.P, u, on ? NP.you : NRED, on ? 5 : 3, on ? 1 : .35, 0); }
    const ou = uu(t, K[1] - .3, .4); if (ou > 0) G(c, QI.B[1].e[0], QI.B[1].e[1], 60, col(NRED), .4 * ou); const cu = uu(t, K[2] - .3, .4); if (cu > 0) nl(c, cpts(QIP[1].e[0], QIP[1].e[1], 40 * cu, 30), NP.you, 3, 1 - cu * .6);
  }, ['splits', 'off', 'clicks'], .03],
  ['and', (c, t, T, K) => { // here's the strange part: you can only find yourself in a branch where you're still around to notice
    for (const b of QI.B) { const on = QIP.includes(b); nl(c, b.P, on ? NP.you : NP.e, on ? 6 : 2, on ? 1 : .25); } const u = uu(t, .3, K[1] + .5, EZ.io); const P = QIP.flatMap(b => b.P); const p = ptAt(P, u); G(c, p[0], p[1], 50, col(NP.you), 1); rig(c, p[0], p[1] - 4, 60, PZ.stand, NP.you, { glow: .5 });
  }, ['strange', 'notice'], .03],
  ['so', (c, t, T, K) => { // from the inside: click, click, click. forever. quantum immortality.
    chairN(c, 960, 880, 1.4, .6, NP.e); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); for (let k = 0; k < 3; k++) { const ph = cl((t - K[k]) / .9); if (ph > 0 && ph < 1) { nl(c, cpts(960, 520, 60 + ph * 300, 60), NP.you, 4, 1 - ph); lab(c, 'click', 960, 520, 40, (1 - ph), 'w'); } }
    const fu = uu(t, K[3] - .4, 1.0); if (fu > 0) { const P0 = []; for (let k = 0; k <= 80; k++) { const a = k / 80 * TAU; P0.push([960 + 200 * Math.sin(a) / (1 + Math.cos(a) ** 2), 520 + 200 * Math.sin(a) * Math.cos(a) / (1 + Math.cos(a) ** 2)]); } don(c, P0, fu, NP.c, 5, 1); }
    note(c, 'QUANTUM IMMORTALITY', 960, 800, { size: 46, k: 'g', u: (t - K[4] + .3) * 1.3 });
  }, [['click', 0], ['click', 1], ['click', 2], 'forever', 'immortality'], .03],
]);
seq('e13_5', [
  [null, (c, t, T, K) => { // who does that convince? only the person in the chair.
    for (const b of QI.B) { const on = QIP.includes(b); nl(c, b.P, on ? NP.you : NP.e, on ? 3 : 2, on ? .9 : .3); } const cu = uu(t, K[0] - .3, .5); if (cu > 0) { const e = QIP[QIP.length - 1].e; G(c, e[0], e[1], 80, col(NP.you), .5 * cu); }
  }, ['chair'], .04],
  ['everyone', (c, t, T, K) => { // everyone else sees one terrible run of luck, exactly the way ordinary odds say it should
    nl(c, [[360, 800], [1560, 800]], NP.e, 3, .8); nl(c, [[360, 800], [360, 300]], NP.e, 3, .8); const u = uu(t, .2, 3, EZ.io); const P0 = []; for (let k = 0; k <= 20 * u; k++) P0.push([360 + k * 60, 800 - 480 * Math.pow(.5, k)]); if (P0.length > 1) nl(c, P0, NP.c, 5, 1); P0.forEach(p => G(c, p[0], p[1], 10, col(NP.c), .8)); note(c, 'ODDS', 1460, 360, { size: 34, k: 'g', u: (t - K[1]) * 1.4 });
  }, ['luck', 'odds'], .04],
  [['in', 1], (c, t, T, K) => { // in almost every branch: a room full of people grieving, and a physicist who proved nothing to anybody
    windowN(c, 1460, 330, 220, 240, T, .6); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); const gu = uu(t, K[1] - .6, 1.2); for (let k = 0; k < 6; k++) rig(c, 420 + k * 150, 880, 280, { ...PZ.slump, hd: .35 }, NP.e, { a: .3 + .5 * gu, glow: .3 }); chairN(c, 1360, 880, 1.3, .6, NP.e);
    G(c, 800, 600, 500, col(NP.b), .05); const nu = uu(t, K[2] - .3, .6); if (nu > 0) pageN(c, 1360, 650, 120, 90, NP.e, nu * .7, 0, .2);
  }, ['room', 'grieving', 'nothing'], .04],
]);
seq('e13_6', [
  [null, (c, t, T, K) => { // the argument has holes: it only works if the end is instant, all-or-nothing, tied to one clean quantum event
    note(c, 'TEGMARK', 960, 240, { size: 34, k: 'w', u: (t - 2.0) * 1.4 }); const L = [['INSTANT', K[0]], ['ALL-OR-NOTHING', K[0] + 1.0], ['ONE QUANTUM EVENT', K[2]]]; L.forEach(([s, k0], k) => { const y = 400 + k * 120, u = uu(t, k0 - .3, .4, EZ.back); box(c, 700, y, 50, 50, NP.a, 4, 1); if (u > 0) nl(c, [[685, y], [697, y + 14], [720, y - 16]], NP.c, 5, u); note(c, s, 1000, y, { size: 36, k: 'w', u: u * 2 }); });
    const lu = uu(t, K[3] - .3, .4, EZ.back); if (lu > 0) { note(c, 'REAL LIFE', 960, 820, { size: 40, k: 'r', u: lu * 2 }); crossN(c, 1200, 820, 40 * lu, lu, 8); }
  }, ['instant', 'tied', 'event', 'life'], .03],
  ['people', (c, t, T, K) => { // people don't switch off; they fade, gradually
    const su = uu(t, K[0] - .3, .3); bulbN(c, 640, 480, 1.6, 1, NP.c); G(c, 640, 420, 260, col(NP.c), .3); if (su > 0) crossN(c, 640, 480, 90 * su, su, 12); const fu = uu(t, K[1] - 1.8, 3.0, EZ.io); bulbN(c, 1280, 480, 1.6, 1 - fu * .7, NP.c); G(c, 1280, 420, 260 * (1 - fu * .6), col(NP.c), .3 * (1 - fu * .8));
  }, ['switch', 'gradually'], .04],
  [['and', 2], (c, t, T, K) => { // nothing in the maths says the versions of you who carry on are doing well
    const W = wtGen(9, [300, 540], 5, 230, .5, 0, 2, .8); for (const b of W.B) nl(c, b.P, NP.e, 4 - b.d * .6, Math.max(.1, .8 - b.d * .14)); const wu = uu(t, K[1] - .3, .4, EZ.back); if (wu > 0) qN(c, 1560, 540, 70 * wu, wu);
  }, ['maths', 'well'], .04],
]);
seq('e13_7', [
  [null, (c, t, T, K) => { // the philosopher David Lewis followed the thought all the way down, in a 2001 lecture
    note(c, 'DAVID LEWIS', 1460, 240, { size: 42, k: 'w', u: (t - K[0]) * 1.3 }); note(c, '2001', 330, 240, { size: 56, k: 'g', u: (t - K[2]) * 1.4 }); for (let k = 0; k < 8; k++) nl(c, [[400 + k * 110, 400 + k * 60], [510 + k * 110, 400 + k * 60], [510 + k * 110, 460 + k * 60]], NP.e, 4, (1 - k * .1)); const du = uu(t, K[1] - 1.2, 1.6, EZ.io); G(c, lerp(450, 1180, du), lerp(390, 820, du), 40, col(NP.you), .6);
    nl(c, [[1360, 880], [1560, 880]], NP.a, 5, 1); nl(c, [[1400, 880], [1380, 700], [1540, 700], [1520, 880]], NP.a, 4, 1); rig(c, 1460, 700, 240, { ...PZ.point, fac: -1 }, NP.b);
  }, ['david', 'down', '2001'], .04],
  ['if', (c, t, T, K) => { // it wouldn't be a gift: you'd keep going in worse and worse shape, with no way out. terrifying.
    const gu = uu(t, K[0] - .5, .8, EZ.io); box(c, 520, 560, 200, 200, NP.b, 5, 1); nl(c, [[520, 460], [520, 660]], NP.b, 4, 1); nl(c, [[420 - 20 * gu, 460 - 60 * gu], [620 + 20 * gu, 460 - 60 * gu]], NP.b, 5, 1); if (gu > .5) G(c, 520, 560, 90, col(NP.e), .4);
    const wu = uu(t, K[1] - .6, 2.4, EZ.io); const P0 = []; for (let k = 0; k <= 40; k++) P0.push([760 + k * 20, 420 + k * k * .22]); nl(c, P0, NP.e, 4, .7); const p = ptAt(P0, wu); rig(c, p[0], p[1], 120 - 40 * wu, walkP(t * 3), NP.you, { a: lerp(1, .4, wu), glow: .4 }); const ou = uu(t, K[2] - .4, .5); if (ou > 0) { nl(c, [[1560, 880], [1560, 640], [1700, 640], [1700, 880]], NP.e, 4, ou); crossN(c, 1630, 760, 50 * ou, ou, 8); }
  }, ['gift', 'worse', 'out', 'terrifying'], .03],
]);
seq('e13_8', [
  [null, (c, t, T, K) => { // other defenders, like Sean Carroll, throw the whole thing out
    note(c, 'SEAN CARROLL', 1460, 240, { size: 42, k: 'w', u: (t - K[1]) * 1.3 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 340, t > K[0] ? { ...PZ.point, fac: 1 } : { ...PZ.standS, fac: 1 }, NP.c); const tu = uu(t, K[0] - .2, 1.0, EZ.o); if (tu > 0) pageN(c, lerp(860, 1240, tu), lerp(600, 760, tu) - Math.sin(Math.PI * tu) * 160, 100, 120, NP.a, 1, 1, tu * 6);
    nl(c, cr([[1180, 760], [1200, 880], [1300, 880], [1320, 760]], 4), NP.e, 5, 1);
  }, ['throw', 'sean'], .04],
  ['rejects', (c, t, T, K) => { // the branches where you don't make it don't stop mattering just because nobody's there to complain
    const mu = uu(t, K[1] - .6, 1.2); for (const b of QI.B) { const on = QIP.includes(b); nl(c, b.P, on ? NP.you : lerp(0, 1, mu) > .5 ? NP.c : NRED, on ? 5 : 3, on ? 1 : lerp(.25, .9, mu)); }
  }, ['branches', 'mattering', 'complain'], .03],
  ['in', (c, t, T, K) => { // every branch is real: a theory where everything happens doesn't let you ignore most of what happens
    for (let k = 0; k < 8; k++) { const x = 360 + (k % 4) * 400, y = 380 + Math.floor(k / 4) * 300, u = uu(t, k * .12, .5, EZ.back); bubWorld(c, x, y, 120 * u, T, u, () => rig(c, x, y + 80, 140, [PZ.stand, PZ.slump, PZ.wave, PZ.think][k % 4], NP.you, { glow: .5 }), [NP.c, NP.d, NP.a, NP.b][k % 4]); }
    const iu = uu(t, K[1] - .4, .4, EZ.back); if (iu > 0) { crossN(c, 960, 530, 120 * iu, iu, 14); }
  }, ['real', 'ignore'], .03],
]);
seq('e13_9', [
  [null, (c, t, T, K) => { // so no: it doesn't make anyone immortal, and it isn't a loophole
    note(c, 'IMMORTAL', 960, 400, { size: 80, k: 'w', u: (t - K[0] + .6) * 1.5 }); const iu = uu(t, K[0] - .1, .3, EZ.back); if (iu > 0) crossN(c, 960, 400, 260 * iu, iu, 20); const lu = uu(t, K[1] - .5, .8); for (let k = 0; k < 9; k++) nl(c, [[560 + k * 100, 600], [560 + k * 100, 840]], NP.e, 6, 1); if (lu < 1) box(c, 960, 720, 80, 220 * (1 - lu), NP.c, 3, 1 - lu); else nl(c, [[960, 600], [960, 840]], NP.c, 6, 1);
  }, ['immortal', 'loophole'], .04],
  ['if', (c, t, T, K) => { // the opposite of the internet version: every outcome counts, including the ones you'd never want
    const W = wtGen(23, [960, 940], 5, 160, .62); wtDraw(c, W, 1, T, { w: 3, a: .6 }); const cu = uu(t, K[1] - .4, .8); W.B.filter(b => b.tip).forEach((b, k) => { G(c, b.e[0], b.e[1], 30, col(k % 5 === 0 ? NRED : NP.c), cu * .9); }); const wu = uu(t, K[2] - .3, .5); if (wu > 0) W.B.filter(b => b.tip).forEach((b, k) => { if (k % 5 === 0) G(c, b.e[0], b.e[1], 70, col(NRED), .3 * wu); });
  }, ['opposite', 'counts', 'want'], .03],
  ['which', (c, t, T, K) => { // a good reason to look after the one branch you can actually see
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 820, 880, 300, { ...PZ.kneelS, fac: 1 }, NP.you); const gu = uu(t, .4, 4, EZ.io); const W = wtGen(31, [1040, 880], 4, 70 + 30 * gu, .8); wtDraw(c, W, gu, T, { w: 3, bub: gu, c0: NP.you, c1: NP.c }); G(c, 1040, 760, 200 * gu, col(NP.you), .12 * gu);
  }, ['look', 'see'], .04],
]);

// ---------------- XII. THE CHIP ----------------
seq('e9_1', [
  [null, (c, t, T, K) => { // December 2024: a new quantum chip called Willow
    note(c, 'DECEMBER 2024', 960, 230, { size: 52, k: 'g', u: (t - .3) * 1.3 }); const cu = uu(t, K[1] - .6, .8, EZ.back); chipN(c, 960, 560, 1.4 * cu, 6, cu, NP.c); for (let k = 0; k < 12; k++) G(c, 840 + (k % 4) * 80, 470 + Math.floor(k / 4) * 90, 14, col(NP.c), cu * (.5 + .5 * Math.sin(T * 4 + k))); note(c, 'WILLOW', 960, 860, { size: 50, k: 'c', u: (t - K[2]) * 1.4 });
  }, ['announced', 'chip', 'willow'], .03],
  ['on', (c, t, T, K) => { // under five minutes, versus ten septillion years for a supercomputer
    chipN(c, 520, 460, .8, 6, 1, NP.c); const fu = uu(t, K[0] - 1.0, 1.0, EZ.io); box(c, 520, 720, 300, 40, NP.e, 3, 1); nl(c, [[380, 720], [380 + 280 * fu, 720]], NP.c, 26, .9); note(c, '< 5 MIN', 520, 800, { size: 40, k: 'g', u: (t - K[0]) * 1.4 }); if (fu >= 1) checkN(c, 720, 460, .12, 1);
    for (let k = 0; k < 4; k++) rackN(c, 1180 + k * 110, 460, T, k, uu(t, K[1] - .6, .5)); const su = uu(t, K[1] - .3, 5); box(c, 1340, 720, 440, 40, NP.e, 3, uu(t, K[1] - .6, .5)); nl(c, [[1124, 720], [1124 + 420 * .0015 * su, 720]], NRED, 26, .9); if (t > K[2] - .5) supLab(c, '10', '25', 1340, 810, 56, uu(t, K[2] - .5, .5), 'r', ' YEARS');
  }, ['five', 'supercomputers', 'years'], .03],
  [['a', 2], (c, t, T, K) => { // a one followed by twenty-five zeros: far longer than the age of the universe
    const n = Math.floor(uu(t, 0, K[0] + .4, EZ.lin) * 25); let s = '1'; for (let k = 0; k < n; k++) s += ((25 - k) % 3 === 1 && k < 24 ? '0,' : '0'); lab(c, s, 960, 400, 54, 1, 'g'); const uu2 = uu(t, K[1] - 1.2, 1.2, EZ.io); if (uu2 > 0) { nl(c, [[300, 660], [1620, 660]], NRED, 20, .8 * uu2); nl(c, [[300, 760], [300 + 1320 * 1.38e-15 * 1e13, 760]], NP.c, 20, .9 * uu2); note(c, 'AGE OF THE UNIVERSE', 560, 820, { size: 28, u: uu2 * 1.5 }); }
  }, ['zeros', 'universe'], .03],
]);
seq('e9_2', [
  [null, (c, t, T, K) => { // buried in the announcement, a sentence that set the internet on fire
    pageN(c, 960, 540, 600, 700, NP.a, 1, 0); for (let k = 0; k < 10; k++) { const on = k === 6; nl(c, [[700, 260 + k * 56], [on ? 1180 : 1220 - (k % 3) * 60, 260 + k * 56]], on ? NP.you : NP.e, on ? 5 : 3, on ? .4 + .6 * uu(t, K[0] - .4, .5) : .6); } const fu = uu(t, K[1] - .5, .8); if (fu > 0) { fireN(c, 600, 880, 1.0 * fu, T, fu); fireN(c, 1320, 880, 1.1 * fu, T + 1, fu); }
  }, ['sentence', 'fire'], .04],
  ['hartmut', (c, t, T, K) => { // Hartmut Neven, founder of Google Quantum AI, wrote that it lends credence to many parallel universes
    note(c, 'HARTMUT NEVEN', 520, 240, { size: 40, k: 'w', u: (t - .2) * 1.3 }); deskScene(c, 420, 880, 1.0, T, { pose: { ...PZ.writeS }, mon: false }); nl(c, [[160, 880], [960, 880]], NP.e, 3, .5); const cu = uu(t, K[1] - .5, 1.0); chipN(c, 1240, 760, .5, 4, 1, NP.c); if (cu > 0) { const W = wtGen(14, [1240, 680], 4, 110, .8); wtDraw(c, W, cu, T, { w: 3, bub: uu(t, K[2] - .4, .6) }); }
  }, ['hartmut', 'credence', 'universes'], .03],
  ['he', (c, t, T, K) => { // he credited the idea to David Deutsch, who'd been arguing it for decades
    note(c, 'DAVID DEUTSCH', 1460, 240, { size: 40, k: 'w', u: (t - K[0]) * 1.3 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 1400, 880, 340, { ...PZ.standS, fac: -1, sr: .6, er: 1.6 }, NP.a); bookV(c, 1300, 640, .7, 1, NP.c);
    const du = uu(t, K[1] - 1.6, 1.6, EZ.io); nl(c, [[300, 700], [300 + 800 * du, 700]], NP.e, 3, .7); for (let k = 0; k < 5; k++) if (k / 5 < du) { nl(c, [[300 + k * 200, 685], [300 + k * 200, 715]], NP.e, 3, .7); G(c, 300 + k * 200, 700, 10, col(NP.c), .8); }
  }, ['david', 'decades'], .04],
]);
seq('e9_3', [
  [null, (c, t, T, K) => { // the headlines went wild
    for (let k = 0; k < 9; k++) { const u = uu(t, .2 + k * .2, .4, EZ.back), R = rng(k + 2); headlineCard(c, 360 + R() * 1200, 300 + R() * 520, .6 * u, u, [NP.b, NP.c, NP.d][k % 3], (R() - .5) * .3); }
  }, ['wild', 'universes'], .03],
  ['that', (c, t, T, K) => { // that exact line doesn't appear in Google's post
    pageN(c, 960, 540, 600, 700, NP.a, 1, 0); for (let k = 0; k < 10; k++) nl(c, [[700, 260 + k * 56], [1220 - (k % 3) * 60, 260 + k * 56]], NP.e, 3, .6); const my = 240 + ((t * 120) % 600); magN(c, 1100, my, 80, 1); const nu = uu(t, K[1] - .3, .3, EZ.back); if (nu > 0) crossN(c, 1400, 380, 70 * nu, nu, 12);
  }, ['line', 'appear', 'post'], .03],
  ['it', (c, t, T, K) => { // paraphrased, then quoted, then repeated
    const X = [400, 800, 1200, 1560]; for (let k = 0; k < 4; k++) { const u = k === 0 ? 1 : uu(t, K[k - 1] - .3, .4, EZ.back); if (u <= 0) continue; if (k < 3) { pageN(c, X[k], 540, 220, 280, [NP.a, NP.b, NP.d][k], u, 1, (k - 1) * .06); } else for (let j = 0; j < 6; j++) headlineCard(c, X[k] + (j % 2) * 40 - 20, 360 + j * 70, .32, u, NP.b, (j - 3) * .05); if (k > 0) arrowN(c, [X[k - 1] + 130, 540], [X[k] - 130, 540], NP.e, 4, u, 16); }
  }, ['paraphrased', 'quoted', 'repeated'], .03],
]);
seq('e9_4', [
  [null, (c, t, T, K) => { // plenty of physicists pushed back
    headlineCard(c, 1100, 520, 1.4, 1, NP.b, -.04); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (let k = 0; k < 4; k++) rig(c, 420 + k * 130, 880, 300, { ...PZ.pushS, fac: 1 }, [NP.c, NP.a, NP.d, NP.c][k], { a: uu(t, K[0] - .5 + k * .1, .4) });
  }, ['pushed'], .04],
  ['their', (c, t, T, K) => { // quantum computers work no matter which interpretation you believe
    chipN(c, 960, 540, .9, 6, 1, NP.c); const ic = [(x, y) => { const W = wtGen(3, [x, y + 40], 2, 40, .9); wtDraw(c, W, 1, T, { w: 2 }); }, (x, y) => doorSign(c, x, y, .3, 0, 1), (x, y) => { const P0 = []; for (let i = 0; i <= 30; i++) P0.push([x - 45 + i * 3, y + 16 * Math.sin(i * .5 + T * 4)]); nl(c, P0, NP.b, 3, 1); }, (x, y) => { G(c, x - 14, y, 12, col(NP.a), 1); G(c, x + 14, y, 12, col(NP.d), 1); }];
    for (let k = 0; k < 4; k++) { const an = -Math.PI / 2 + k * TAU / 4 + .5, x = 960 + Math.cos(an) * 420, y = 540 + Math.sin(an) * 300, u = uu(t, K[1] - .5 + k * .15, .5, EZ.back); if (u <= 0) continue; c.save(); c.globalAlpha *= u; ic[k](x, y); c.restore(); arrowN(c, [x + (960 - x) * .3, y + (540 - y) * .3], [x + (960 - x) * .6, y + (540 - y) * .6], NP.e, 3, u, 14); } const bu = uu(t, K[2] - .3, .5); if (bu > 0) G(c, 960, 540, 300, col(NP.c), .12 * bu);
  }, ['computers', 'interpretation', 'believe'], .03],
  [['a', 0], (c, t, T, K) => { // a Copenhagen physicist and a Many Worlds physicist would build the exact same chip
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 400, 880, 300, { ...PZ.standS, fac: 1, sr: 1.3, er: .5 }, NP.a); doorSign(c, 400, 420, .3, 0, uu(t, K[0] - .4, .4)); rig(c, 1520, 880, 300, { ...PZ.standS, fac: -1, sr: 1.3, er: .5 }, NP.c); const W = wtGen(3, [1520, 470], 2, 40, .9); wtDraw(c, W, uu(t, K[1] - .4, .5), T, { w: 2 });
    const cu = uu(t, K[2] - .5, .6, EZ.back); chipN(c, 720, 640, .6 * cu, 4, cu, NP.c); chipN(c, 1200, 640, .6 * cu, 4, cu, NP.c); const ru = uu(t, K[3] - .5, .6); if (ru > 0) { graphN(c, 600, 420, 240, 100, v => .5 + .3 * Math.sin(v * 8), ru, NP.c, 1); graphN(c, 1080, 420, 240, 100, v => .5 + .3 * Math.sin(v * 8), ru, NP.c, 1); lab(c, '=', 960, 380, 60, ru, 'w'); }
  }, ['physicist', ['physicist', 1], 'chip', 'result'], .03],
  [['a', 2], (c, t, T, K) => { // a fast quantum computer proves quantum mechanics works. it doesn't tell you which story is true.
    chipN(c, 560, 540, .8, 6, 1, NP.c); const wu = uu(t, K[0] - .3, .4, EZ.back); if (wu > 0) { checkN(c, 560, 300, .15 * wu, wu); note(c, 'IT WORKS', 560, 820, { size: 36, k: 'c', u: wu * 2 }); }
    const su = uu(t, K[1] - .4, .5, EZ.back); if (su > 0) { bookV(c, 1240, 540, 1.1 * su, su, NP.a); bookV(c, 1460, 540, 1.1 * su, su, NP.c); } const qu = uu(t, K[2] - .3, .4, EZ.back); if (qu > 0) qN(c, 1350, 300, 60 * qu, qu);
  }, ['works', 'story', 'true'], .03],
]);
seq('e9_5', [
  [null, (c, t, T, K) => { // so no, Google didn't prove the multiverse
    const W = wtGen(7, [960, 820], 4, 120, .8); wtDraw(c, W, 1, T, { w: 3, bub: 1 }); const pu = uu(t, K[0] - .3, .4, EZ.back); if (pu > 0) { stampN(c, 'NOT PROVEN', 960, 460, lerp(1.6, 1, pu), -.1, pu, 'r'); }
  }, ['multiverse'], .04],
  ['but', (c, t, T, K) => { // a few decades ago it was called theology; in 2024 it went into a product announcement. the idea came a long way.
    const A = cr([[300, 760], [700, 700], [1100, 520], [1560, 360]], 12); nl(c, A, NP.e, 3, .6); const u = uu(t, K[0] - .4, K[3] - K[0] + 1.0, EZ.io); const p = ptAt(A, u); G(c, p[0], p[1], 50, col(NP.you), 1); G(c, p[0], p[1], 14, WHT, 1);
    const tu = uu(t, K[1] - .4, .5); if (tu > 0) { pageN(c, 320, 620, 100, 120, NP.e, tu, 1, -.2); crossN(c, 320, 620, 40 * tu, tu * .6, 8); note(c, '1957', 320, 840, { size: 30, u: 2 }); } const au = uu(t, K[3] - .4, .6); if (au > 0) { box(c, 1560, 300, 260, 160, NP.c, 4, au); chipN(c, 1560, 300, .3, 4, au, NP.c); note(c, '2024', 1560, 440, { size: 30, k: 'g', u: au * 2 }); }
    const wu = uu(t, K[4] - .4, .8); if (wu > 0) G(c, 960, 540, 700 * wu, col(NP.you), .08 * wu);
  }, ['ago', 'theology', '2024', 'announcement', 'way'], .03],
]);

// ---------------- XIII. THIS BRANCH ----------------
seq('e10_1', [
  [null, (c, t, T, K) => { // our video on Reality Transurfing: Vadim Zeland's space of variants, a library of every possible version of your life
    note(c, 'REALITY TRANSURFING', 960, 230, { size: 44, k: 'g', u: (t - K[0] + .4) * 1.2 }); note(c, 'VADIM ZELAND', 960, 290, { size: 32, k: 'w', u: (t - K[1]) * 1.3 }); const mu = uu(t, K[3] - .5, 1.2, EZ.io); shelfN(c, 960, 520, 1200, 3, T, -1, 0, (1 - mu) * uu(t, K[2] - .6, .6)); if (mu > 0) { const W = wtGen(5, [960, 900], 5, 130, .7); wtDraw(c, W, mu, T, { w: 3, bub: mu }); }
  }, ['transurfing', 'vadim', 'library', 'this'], .03],
]);
seq('e10_2', [
  [null, (c, t, T, K) => { // a big difference: in Zeland's model you move between tracks
    nl(c, [[960, 220], [960, 880]], NP.e, 2, .4); for (let k = 0; k < 4; k++) nl(c, [[220, 360 + k * 140], [900, 360 + k * 140]], NP.a, 3, .7); const tu = uu(t, K[1] - 1.0, 2.6, EZ.io); const lane = Math.floor(tu * 3.99), f = tu * 3.99 - lane; rig(c, 360 + 480 * tu, 360 + 140 * (lane + EZ.io(cl((f - .6) / .4))) - 4, 100, runP(t * 8), NP.you, { glow: .5 });
    const W = wtGen(3, [1020, 540], 3, 200, .5, 0, 2, .8); wtDraw(c, W, 1, T, { w: 3, a: .5 });
  }, ['honest', 'tracks'], .03],
  [['in', 1], (c, t, T, K) => { // in Many Worlds nobody moves: every branch has its own you, and none can hop across
    const W = wtGen(3, [300, 540], 3, 340, .5, 0, 2, .8); wtDraw(c, W, 1, T, { w: 4 }); const tips = W.B.filter(b => b.tip); tips.forEach((b, k) => rig(c, b.e[0] - 60, b.e[1] + 2, 90, walkP(t * 4 + k), [NP.c, NP.d, NP.a, NP.b][k % 4], { glow: .4 })); const hu = uu(t, K[2] - .4, .8); if (hu > 0) { const b = tips[1]; const jy = -Math.sin(Math.PI * hu) * 60; rig(c, b.e[0] - 60, b.e[1] + jy, 90, PZ.cheer, NP.d, { glow: .4 }); if (hu > .5) shock(c, t, K[2], b.e[0] - 60, b.e[1] - 40, NRED, 60, .4); }
  }, ['moves', 'life', 'hop'], .03],
  [['you', 2], (c, t, T, K) => { // you can't visit the version who got rich, or took the other path. there's no door between channels.
    bubWorld(c, 520, 460, 200, T, uu(t, K[0] - .5, .5), () => { for (let k = 0; k < 5; k++) coin2(c, 470 + k * 26, 540 - k * 14, 30, 0, 1); rig(c, 600, 560, 140, PZ.cheer, NP.you, { glow: .5 }); }, NP.c); bubWorld(c, 1400, 460, 200, T, uu(t, K[1] - .5, .5), () => { nl(c, cr([[1250, 600], [1400, 500], [1560, 400]], 6), NP.a, 4, 1); rig(c, 1400, 520, 120, walkP(t * 4), NP.you, { glow: .5 }); }, NP.d);
    const du = uu(t, K[2] - .4, .5); if (du > 0) { doorN(c, 960, 860, 0, false, .8, du); crossN(c, 960, 680, 80 * du, du, 12); }
  }, ['rich', 'path', 'door', 'river'], .03],
]);
seq('e10_3', [
  [null, (c, t, T, K) => { // which makes it simpler: the only version you'll ever be is the one in this branch
    const z = lerp(1, 2.2, uu(t, K[1] - 1.5, 2.0, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); const W = wtGen(3, [300, 540], 3, 340, .5, 0, 2, .8); wtDraw(c, W, 1, T, { w: 4, a: .5, hl: 2 }); const b = W.B[2]; rig(c, b.e[0] - 60, b.e[1] + 2, 90, PZ.stand, NP.you, { glow: .7 }); G(c, b.e[0] - 60, b.e[1] - 40, 120, col(NP.you), .3); c.restore();
  }, ['simpler', ['branch', 0]], .04],
  [['the', 2], (c, t, T, K) => { // the others aren't competitors: not a better you that you're failing to become
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const cu = uu(t, K[0] - .5, 1.0); for (let k = 0; k < 4; k++) nl(c, [[300, 640 + k * 70], [1620, 640 + k * 70]], NP.e, 2, .5 * (1 - cu)); rig(c, 600, 880, 300, PZ.standS, NP.you); const bu = uu(t, K[1] - .5, .6); rig(c, 1200, 880, 380, PZ.hips, NP.d, { a: bu * (1 - uu(t, K[2] - .3, .8)) * .6, glow: .5 });
  }, ['competitors', 'better', 'become'], .04],
  [["they're", 1], (c, t, T, K) => { // they're just elsewhere, living their own branch, with the hand they got
    for (let k = 0; k < 3; k++) { const x = 480 + k * 480, u = uu(t, k * .3, .5, EZ.back); bubWorld(c, x, 520, 190 * u, T, u, () => { rig(c, x - 30, 650, 180, { ...PZ.standS, fac: 1, sr: 1.0, er: .9 }, NP.you, { glow: .5 }); const hu = uu(t, K[1] - .4, .6); for (let j = 0; j < 4; j++) { c.save(); c.translate(x + 40, 520); c.rotate(-.4 + j * .25); box(c, 0, -30, 34, 52, [NP.c, NP.d, NP.a, NP.b][(j + k) % 4], 3, hu); c.restore(); } }, [NP.c, NP.d, NP.a][k]); }
  }, ['elsewhere', 'hand'], .04],
]);
seq('e10_4', [
  [null, (c, t, T, K) => { // the one thing that carries real weight: your choices
    const [L, R] = scaleBal(c, 960, 860, kf(t, [[0, 0], [K[0] - .3, 0], [K[0] + .6, -.25, EZ.back]]) + .02 * Math.sin(T), 1, NP.a); const cu = uu(t, K[1] - .4, .6); box(c, L[0], L[1] - 40, 90, 70, NP.you, 5, 1); G(c, L[0], L[1] - 40, 100, col(NP.you), .3 + .3 * cu); if (cu > 0) note(c, 'CHOICES', L[0], L[1] - 140, { size: 34, k: 'g', u: cu * 1.5 });
  }, ['weight', 'choices'], .04],
  ['not', (c, t, T, K) => { // not as some mystical signal, but as plain physics
    const mu = uu(t, 0, .5, EZ.back); for (let k = 0; k < 8; k++) G(c, 560 + Math.cos(k + T) * 100, 520 + Math.sin(k * 2 + T) * 80, 14, '255,220,255', mu * .8); nl(c, [[520, 560], [560, 440], [600, 560], [560, 600], [520, 560]], NP.d, 4, mu); const xu = uu(t, K[0] - .1, .3, EZ.back); if (xu > 0) crossN(c, 560, 520, 120 * xu, xu, 14);
    const pu = uu(t, K[1] - .4, .5); if (pu > 0) { box(c, 1300, 520, 500, 140, NP.c, 4, pu); call(c, [[EQ_S, ...AC]], 1300, 536, 50, pu); nl(c, [[1290, 680], [1306, 698], [1340, 662]], NP.c, 6, uu(t, K[1], .3)); }
  }, ['mystical', 'physics'], .04],
  [['the', 2], (c, t, T, K) => { // the more carefully you decide, the more of your future branches go the way you decided
    rig(c, 360, 880, 280, { ...PZ.think, fac: 1 }, NP.you); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const fu = uu(t, K[0] - .6, 2.4, EZ.io); const R = rng(4); for (let k = 0; k < 26; k++) { const good = k < Math.round(13 + 12 * fu), y0 = 540 + (R() - .5) * 40, P = cr([[520, 540], [800, y0], [1180, y0 + (good ? -1 : 1) * (100 + R() * 120)], [1620, y0 + (good ? -1 : 1) * (200 + R() * 200)]], 8); nl(c, P, good ? NP.you : NP.d, 2, .7); }
    note(c, 'FUTURE', 1600, 220, { size: 34, k: 'g', u: (t - K[1]) * 1.4 });
  }, ['carefully', 'future', 'decided'], .03],
]);
seq('e10_5', [
  [null, (c, t, T, K) => { // is it true? nobody knows. one of a handful of serious interpretations. may never be directly testable.
    qN(c, 960, 380, 140, uu(t, .2, .4)); const hu = uu(t, K[1] - .5, .8); const ic = [(x, y) => { const W = wtGen(3, [x, y + 40], 2, 40, .9); wtDraw(c, W, 1, T, { w: 2 }); }, (x, y) => doorSign(c, x, y, .3, 0, 1), (x, y) => { const P0 = []; for (let i = 0; i <= 30; i++) P0.push([x - 45 + i * 3, y + 16 * Math.sin(i * .5 + T * 4)]); nl(c, P0, NP.b, 3, 1); }, (x, y) => { G(c, x - 14, y, 12, col(NP.a), 1); G(c, x + 14, y, 12, col(NP.d), 1); }, (x, y) => { G(c, x, y, 26, col(NP.c), 1); nl(c, cpts(x, y, 46, 40), NP.c, 3, 1); }];
    for (let k = 0; k < 5; k++) { const x = 480 + k * 240, u = cl(hu * 5 - k); if (u > 0) { c.save(); c.globalAlpha *= u; ic[k](x, 720); c.restore(); } } const lu = uu(t, K[2] - .3, .4, EZ.back); if (lu > 0) padlockN(c, 1500, 380, .5, 0, lu, NP.a);
  }, ['knows', 'handful', 'testable'], .03],
  [['plenty', 0], (c, t, T, K) => { // plenty of brilliant physicists think it's right; plenty think it's wrong
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (let k = 0; k < 5; k++) { const ru = uu(t, K[0] - .4 + k * .08, .4, EZ.back), wu = uu(t, K[1] - .4 + k * .08, .4, EZ.back); rig(c, 300 + k * 110, 880, 230, PZ.stand, NP.c, { glow: .4 }); if (ru > 0) nl(c, [[290 + k * 110, 560], [302 + k * 110, 574], [326 + k * 110, 546]], NP.c, 5, ru); rig(c, 1180 + k * 110, 880, 230, PZ.stand, NP.d, { glow: .4 }); if (wu > 0) crossN(c, 1180 + k * 110, 560, 18 * wu, wu, 5); }
  }, ['right', 'wrong'], .04],
  [['what', 0], (c, t, T, K) => { // what it isn't, is mysticism: it's the most successful equation taken literally, with nothing cut out
    const mu = uu(t, K[0] - .4, .5); nl(c, cpts(520, 460, 110, 60), NP.d, 4, mu); G(c, 520, 460, 120, col(NP.d), .25 * mu); nl(c, [[440, 580], [600, 580]], NP.d, 5, mu); const xu = uu(t, K[0] + .1, .3, EZ.back); if (xu > 0) crossN(c, 520, 490, 140 * xu, xu, 14);
    const eu = uu(t, K[1] - .4, .6); box(c, 1260, 380, 560, 130, NP.c, 4, eu); call(c, [[EQ_S, ...AC]], 1260, 396, 54, eu); const lu = uu(t, K[2] - .3, 1.4, EZ.io); if (lu > 0) { const W = wtGen(21, [1260, 880], 4, 110, .8); wtDraw(c, W, lu, T, { w: 3, bub: lu }); } const ou = uu(t, K[3] - .3, .5); if (ou > 0) scissorsN(c, 1640, 820, .8, 0, 1 - ou);
  }, ['mysticism', 'equation', 'literally', 'out'], .03],
]);
seq('e10_6', [
  [null, (c, t, T, K) => { // the wildest picture of reality didn't come from a guru, or a book about manifestation
    rig(c, 640, 760, 260, { ...PZ.sitS, side: 0, sr: -.6, er: .8, sl: .6, el: -.8, kl: 1.4, kr: 1.4, hl: -1.2, hr: 1.2 }, NP.d, { glow: .5 }); for (let k = 0; k < 6; k++) G(c, 640 + Math.cos(k + T) * 160, 560 + Math.sin(k + T) * 60, 10, '255,220,255', .6); const gu = uu(t, K[0] - .2, .3, EZ.back); if (gu > 0) crossN(c, 640, 600, 160 * gu, gu, 16);
    const bu = uu(t, K[1] - 1.0, .6); bookV(c, 1300, 600, 1.6, bu, NP.d); for (let k = 0; k < 4; k++) G(c, 1300 + Math.cos(k * 2 + T) * 70, 600 + Math.sin(k * 3 + T) * 90, 10, '255,240,200', bu * .7); const mu = uu(t, K[1] - .2, .3, EZ.back); if (mu > 0) crossN(c, 1300, 600, 160 * mu, mu, 16);
  }, ['guru', 'manifestation'], .04],
  ['it', (c, t, T, K) => { // it came from a twenty-something grad student, a few drinks, and the decision to trust the maths
    windowN(c, 1460, 330, 240, 260, T, 1); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); deskScene(c, 640, 880, 1.2, T, { pose: { ...PZ.writeS }, mon: false }); const du = uu(t, K[1] - .4, .5); for (let k = 0; k < 3; k++) glassN(c, 880 + k * 60, 720, .9, du, NP.c);
    const mu = uu(t, K[3] - 1.2, 1.6, EZ.io); call(c, [[EQ_S, ...AC]], 1100, 440, 56, uu(t, K[2] - .5, .5)); if (mu > 0) { const W = wtGen(9, [1100, 820], 4, 90, .8); wtDraw(c, W, mu, T, { w: 3, bub: mu }); }
  }, ['student', 'drinks', 'trust', 'maths'], .03],
]);
seq('e10_7', [
  [null, (c, t, T, K) => { // somewhere, a version of you closed this video in the first thirty seconds; they'll never know how it ends
    bubWorld(c, 960, 540, 380, T, 1, () => { nl(c, [[600, 800], [1320, 800]], NP.e, 3, .6); const cu = uu(t, K[0] - .3, .5); deskScene(c, 900, 800, 1.1, T, { scr: 1 - cu }); if (cu > 0) { solid(c, () => { c.globalAlpha = cu * .9; c.fillStyle = '#05060c'; c.fillRect(976, 494, 178, 118); }); } }, NP.d);
    note(c, '0:30', 1460, 300, { size: 40, k: 'w', u: (t - K[1]) * 1.4 }); const eu = uu(t, K[2] - .3, .6); if (eu > 0) qN(c, 1460, 460, 50 * eu, eu);
  }, ['closed', 'seconds', 'ends'], .03],
  [['you', 1], (c, t, T, K) => { // you do. might as well make this branch a good one.
    const g = uu(t, 0, 3, EZ.io), z = lerp(1.6, .9, g); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); wtDraw(c, TW, 1, T, { a: .5, w: 4, bub: .5 }); c.restore(); rig(c, 960, 960, 140, PZ.stand, NP.you, { glow: .8 }); const gu = uu(t, K[1] - .3, 1.6, EZ.o); G(c, 960, 860, 700 * gu, col(NP.you), .14 * gu); if (gu > 0) shock(c, t, K[1] - .2, 960, 860, NP.you, 700, 1.4, .6);
  }, ['make', 'good'], .03],
]);
