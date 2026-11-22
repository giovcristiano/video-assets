// VIDEO 3 NEON 2 — part 1: III. The Bottleneck, IV. The Guess, V. The Delay
function funnelN(c, x, y, s, a = 1, c0 = NP.a) { use('funnelN'); nl(c, [[x - 300 * s, y - 260 * s], [x - 40 * s, y + 60 * s], [x - 40 * s, y + 260 * s]], c0, 6, a); nl(c, [[x + 300 * s, y - 260 * s], [x + 40 * s, y + 60 * s], [x + 40 * s, y + 260 * s]], c0, 6, a); nl(c, cpts(x, y - 260 * s, 300 * s, 60, 50 * s), c0, 4, a * .7); }
function layerStack(c, x, y, n, T, dir, a = 1) { use('layerStack'); for (let k = 0; k < n; k++) { const yy = y - k * 120; nl(c, [[x - 260 + k * 20, yy + 30], [x + 260 - k * 20, yy + 30], [x + 300 - k * 20, yy - 30], [x - 220 + k * 20, yy - 30], [x - 260 + k * 20, yy + 30]], [NP.a, NP.c, NP.b, NP.d][k % 4], 4, a); if (k < n - 1) { const u = ((T * .9 + k * .25) % 1); const yA = dir > 0 ? yy - 20 : yy - 100, yB = dir > 0 ? yy - 100 : yy - 20; arrowN(c, [x, yA], [x, yB], dir > 0 ? NP.c : NP.b, 4, .8 * a, 16); G(c, x, lerp(yA, yB, u), 16, col(dir > 0 ? NP.c : NP.b), a); } } }

// ---------------- III. THE BOTTLENECK ----------------
seq('e3_1', [
  [null, (c, t, T) => { // count the data
    for (let j = 0; j < 10; j++) for (let i = 0; i < 40; i++) { const R = rng(j * 50 + i), x = ((R() * 1700 + T * (200 + j * 30)) % 1700) + 110, y = 260 + j * 56; lab(c, R() < .5 ? '1' : '0', x, y, 28, .3 + .4 * R(), 'c'); }
  }, [], .03],
  [['in', 0], (c, t, T, K) => { // Caltech, 2024: about a billion bits a second come in
    note(c, '2024', 320, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'CALTECH', 1600, 240, { size: 46, u: (t - K[0]) * 1.4 }); funnelN(c, 960, 520, 1, 1, NP.a);
    eyeN(c, 420, 400, .45, T); earN(c, 420, 600, .7, 1, NP.a); handT(c, 420, 790, .5, col(NP.a), 4, 1); for (const [y0, k] of [[400, 0], [600, 1], [790, 2]]) for (let i = 0; i < 6; i++) { const u = ((T * .8 + i / 6 + k * .13) % 1); G(c, lerp(520, 800, u), lerp(y0, 300, u), 10, col(NP.c), .8); }
    for (let k = 0; k < 40; k++) { const R = rng(k), u = ((T * .6 + R()) % 1); G(c, 960 + (R() - .5) * 500 * (1 - u * .85), 280 + u * 260, 8, col(NP.c), .7); } rig(c, 1500, 880, 300, { ...PZ.point, fac: -1, sr: 1.8 }, NP.d); rig(c, 1680, 880, 300, { ...PZ.think, fac: -1 }, NP.b);
    note(c, '~1,000,000,000 BITS/S', 960, 880, { size: 48, k: 'g', u: (t - K[1]) * 1.2 });
  }, ['caltech', 'billion'], .03],
  ['then', (c, t, T, K) => { // what a person can actually use: reading, typing, gaming, deciding
    const items = [[480, (x, y, u) => bookN(c, x, y, .5, u, NP.c)], [800, (x, y, u) => keyboardN(c, x, y, .5, T, u)], [1120, (x, y, u) => gamepadN(c, x, y, .8, u)], [1440, (x, y, u) => { nl(c, [[x, y + 70], [x, y], [x - 70, y - 70]], NP.c, 5, u); nl(c, [[x, y], [x + 70, y - 70]], NP.c, 5, u); }]];
    items.forEach(([x, f], i) => { const u = uu(t, K[i] - .3, .4, EZ.back); f(x, 500, u); if (u > 0) for (let k = 0; k < 2; k++) { const v = ((T * .3 + k / 2 + i * .2) % 1); G(c, x, 640 + v * 180, 8, col(NP.c), u * (1 - v)); } });
  }, ['reading', 'typing', 'playing', 'decisions'], .04],
  ['that', (c, t, T) => { // about ten
    nl(c, [[960, 240], [960, 840]], NP.e, 3, .4); for (let k = 0; k < 10; k++) { const u = ((T * .25 + k / 10) % 1); G(c, 960, lerp(260, 820, u), 14, col(NP.c), .9); } note(c, '~10 BITS/S', 960, 920, { size: 56, k: 'g', u: (t - .2) * 1.4 });
  }, [], .04],
]);
seq('e3_2', [
  [null, (c, t, T, K) => { // ten bits a second, out of a billion
    funnelN(c, 960, 520, 1.25, 1, NP.a); for (let k = 0; k < 160; k++) { const R = rng(k), u = ((T * .7 + R()) % 1); G(c, 960 + (R() - .5) * 760 * (1 - u * .9), 160 + u * 380, 8, col(NP.a), .7); } for (let k = 0; k < 3; k++) { const u = ((T * .3 + k / 3) % 1); G(c, 960, 600 + u * 300, 16, col(NP.c), 1); }
    lab(c, '1,000,000,000', 960, 170, 64, uu(t, K[0] - .3, .4), 'w'); lab(c, '10', 1100, 860, 80, uu(t, .1, .4), 'g');
  }, ['billion'], .03],
  ['whatever', (c, t, T) => { // almost none of it reaches the part that thinks
    nl(c, cpts(960, 540, 170, 60), NP.b, 5, 1); G(c, 960, 540, 90, col(NP.you), .8); G(c, 960, 540, 24, WHT, 1);
    for (let k = 0; k < 90; k++) { const R = rng(k + 3), an = R() * TAU, ph = ((T * .5 + R()) % 1), pass = k % 30 === 0, d = pass ? lerp(700, 0, ph) : lerp(700, 170, Math.min(1, ph * 1.6)) + (ph > .62 ? (ph - .62) * 900 : 0); G(c, 960 + Math.cos(an) * d, 540 + Math.sin(an) * d * .7, 9, col(pass ? NP.c : NP.a), (pass ? 1 : .6) * (1 - Math.max(0, ph - .62) * 2.6)); }
  }, [], .04],
  ['your', (c, t, T) => { // sipping the world through a very thin straw
    sph2(c, 1340, 480, 280, T, NP.a, 1, 8, T * .2); G(c, 1340, 480, 380, col(NP.a), .15); const J = rig(c, 420, 880, 380, { ...PZ.standS, hd: .05, sr: 1.4, er: 1.6 }, NP.you); const st = [[J.head[0] + 30, J.head[1] + 10], [800, 520], [1120, 500]]; nl(c, st, NP.c, 3, 1);
    for (let k = 0; k < 3; k++) { const u = ((T * .4 + k / 3) % 1); const p = ptAt(st.slice().reverse(), u); G(c, p[0], p[1], 10, col(NP.c), .9); }
  }, [], .05],
]);
seq('e3_3', [
  [null, (c, t, T) => { // catch it happening
    eyeN(c, 960, 540, 1.6, T, { look: [Math.sin(T * 1.3) * .5, 0] }); magN(c, 960 + Math.sin(T) * 200, 540, 120, 1);
  }, [], .05],
  [['in', 0], (c, t, T, K) => { // 1999, Harvard: watch the video, count the passes
    note(c, '1999', 320, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'HARVARD', 1600, 240, { size: 46, u: (t - K[0]) * 1.4 }); box(c, 960, 560, 1100, 560, NP.a, 5); nl(c, [[420, 790], [1500, 790]], NP.e, 3, .6);
    const P = [[620, NP.c], [860, NP.d], [1080, NP.c], [1300, NP.d], [740, NP.d], [1200, NP.c]]; P.forEach(([x, c0], i) => rig(c, x + Math.sin(T * 1.4 + i) * 40, 790, 230, walkP(T * 4 + i), c0));
    const passes = [[620, 1080], [1080, 1200], [1200, 620]], k = Math.floor(t / .9) % 3, u = (t / .9) % 1, [a2, b2] = passes[k]; ballN(c, lerp(a2, b2, u), 620 - Math.sin(Math.PI * u) * 140, 16, 1); tallyN(c, 1560, 400, Math.min(9, Math.floor(t / .9)), .8, .5);
  }, ['harvard'], .03],
  ['halfway', (c, t, T, K) => { // a gorilla walks in, thumps its chest, walks off
    box(c, 960, 560, 1100, 560, NP.a, 5, .7); nl(c, [[420, 790], [1500, 790]], NP.e, 3, .6); [[620, NP.c], [860, NP.d], [1300, NP.d], [740, NP.d], [1200, NP.c]].forEach(([x, c0], i) => rig(c, x + Math.sin(T * 1.4 + i) * 40, 790, 230, walkP(T * 4 + i), c0, { a: .8 }));
    const gx = kf(t, [[0, 1500], [K[0] - .5, 990], [K[1] + .3, 990], [K[1] + 2.6, 420]], EZ.s); gorillaN(c, gx, 790, .7, 1, NP.d, t > K[0] - .3 && t < K[1] + .3 ? Math.abs(Math.sin(t * 14)) : 0); if (t > K[0] - .3 && t < K[1] + .3) shock(c, (t * 3) % 1, 0, gx, 640, NP.b, 120, .6, .6);
  }, ['thumps', ['walks', 1]], .03],
  ['about', (c, t, T) => { // about half never saw it
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); for (let i = 0; i < 10; i++) { const x = 330 + i * 140, saw = i % 2 === 0, J = rig(c, x, 880, 260, { ...PZ.stand, hd: Math.sin(T + i) * .06 }, saw ? NP.c : NP.e); if (saw) checkN(c, J.head[0], J.head[1] - 80, .16, uu(t, .3 + i * .1, .3)); else crossN(c, J.head[0], J.head[1] - 80, 26, uu(t, .3 + i * .1, .3), 6); }
    donut(c, 960, 360, 120, .5 * uu(t, .5, 1.2), NP.c, 1, 30); lab(c, '~50%', 960, 380, 54, uu(t, .5, .4), 'g');
  }, [], .04],
]);
seq('e3_4', [
  [null, (c, t, T) => { // it was right there, in front of open eyes
    eyeN(c, 960, 520, 2.4, T, { pupil: .5 }); c.save(); c.beginPath(); c.arc(960, 520, 64, 0, TAU); c.clip(); gorillaN(c, 960, 570, .18, .7, NP.d); c.restore();
  }, [], .05],
  ['but', (c, t, T, K) => { // nothing expected a gorilla, so none was built
    headT(c, 520, 700, 3.0, col(NP.you), 5, .7); brainN(c, 480, 470, .55, T, 1, NP.b); for (let k = 0; k < 6; k++) { const u = ((T * .7 + k / 6) % 1); G(c, lerp(560, 960, u), lerp(470, 560 + (k - 3) * 30, u), 10, col(NP.c), .8); }
    box(c, 1300, 560, 640, 460, NP.e, 4); [[1080, NP.c], [1240, NP.d], [1520, NP.c]].forEach(([x, c0], i) => rig(c, x, 760, 200, PZ.stand, c0, { a: uu(t, .2 + i * .3, .5) })); c.save(); c.setLineDash([12, 12]); c.restore(); const gu = uu(t, K[0] - .3, .5); nl(c, cpts(1380, 680, 70, 30, 90), NP.e, 3, gu * .6); crossN(c, 1380, 680, 60, uu(t, K[0] + .3, .3), 10);
  }, ['so'], .04],
  ["that's", (c, t, T, K) => { // you see what your brain decides to build
    const bu = uu(t, K[0] - .4, 2.2, EZ.io); brainN(c, 520, 440, .7, T, 1, NP.b); pageN(c, 520, 760, 260, 180, NP.c, 1, 1); for (let k = 0; k < 6; k++) { const st = K[0] - .3 + k * .25, u = uu(t, st, .5, EZ.back); if (u > 0) box(c, 1050 + (k % 3) * 160, 760 - Math.floor(k / 3) * 120, 140, 100, NP.a, 4, u); }
    if (bu > .5) { treeN(c, 1200, 520, .6, T, NP.a, (bu - .5) * 2, 4, 5); sunN2(c, 1480, 320, 30, T, (bu - .5) * 2); }
  }, [['you', 2]], .04],
]);

// ---------------- IV. THE GUESS ----------------
seq('e4_1', [
  [null, (c, t, T) => { // a whole world from so little
    nl(c, [[300, 540], [700, 540]], NP.c, 2, .7); for (let k = 0; k < 2; k++) G(c, 300 + ((T * 200 + k * 200) % 400), 540, 12, col(NP.c), 1); const u = uu(t, .5, 2.4, EZ.o); c.save(); c.translate(1200, 540); c.scale(.2 + .35 * u, .2 + .35 * u); c.translate(-960, -540); streetScene(c, T, 1, true); c.restore();
  }, [], .04],
  [['the', 0], (c, t, T) => { // the old picture: a camera, signals passed up, an image at the top
    layerStack(c, 760, 860, 5, T, 1, 1); const iu = uu(t, 2.4, 1.0); box(c, 860, 260, 300, 180, NP.you, 5, iu); if (iu > 0) { c.save(); c.beginPath(); c.rect(710, 170, 300, 180); c.clip(); c.translate(860, 260); c.scale(.15, .15); c.translate(-960, -540); streetScene(c, T, iu, false); c.restore(); }
    nl(c, [[1300, 760], [1300, 640], [1500, 640], [1500, 760], [1300, 760]], NP.a, 5); nl(c, cpts(1400, 700, 40, 30), NP.a, 4); arrowN(c, [1280, 700], [1100, 760], NP.a, 4, 1, 16);
  }, [], .04],
  [['the', 3], (c, t, T, K) => { // the modern picture runs the other way: it's predicting
    layerStack(c, 760, 860, 5, T, -1, 1); const pu = uu(t, K[0] - .3, 1.0, EZ.o); if (pu > 0) for (let k = 0; k < 6; k++) don(c, [[860, 300], [700 + k * 60, 880]], pu, NP.b, 2, .5, 1); brainN(c, 1400, 380, .6, T, 1, NP.b); G(c, 860, 300, 90, col(NP.b), .5);
  }, ['predicting'], .04],
]);
seq('e4_2', [
  [null, (c, t, T, K) => { // 1999: Rajesh Rao and Dana Ballard make it a working model
    note(c, '1999', 320, 240, { size: 62, k: 'g', u: (t - .2) * 1.5 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); rig(c, 760, 880, 360, { ...PZ.standS, fac: 1, sr: 1.2, er: .4 }, NP.a); rig(c, 1160, 880, 360, { ...PZ.standS, fac: -1, sr: .5, er: 1.7 }, NP.d);
    note(c, 'RAJESH RAO', 760, 420, { size: 40, k: 'w', u: (t - K[0]) * 1.3 }); note(c, 'DANA BALLARD', 1160, 420, { size: 40, k: 'w', u: (t - K[1]) * 1.3 }); for (let k = 0; k < 3; k++) box(c, 960, 300 + k * 90, 220 - k * 40, 60, NP.c, 3, uu(t, K[1] + .6 + k * .3, .4));
  }, ['rajesh', 'dana'], .04],
  ['higher', (c, t, T, K) => { // higher layers send predictions down; lower layers compare with the eye's report
    box(c, 960, 280, 720, 160, NP.b, 5); box(c, 960, 720, 720, 160, NP.a, 5); const H = (x, y, s, a, c0) => nl(c, HEADP.map(q => [x + q[0] * s, y + q[1] * s]), c0, 4, a);
    H(960, 330, 140, 1, NP.b); const du = ((t * .5) % 1); H(960, lerp(330, 770, du), 140, .6 * Math.sin(Math.PI * du), NP.b); arrowN(c, [1360, 300], [1360, 700], NP.b, 5, 1, 22);
    const cu = uu(t, K[0] - .3, .6); if (cu > 0) { const R = rng(4); resamp(HEADP.map(q => [960 + q[0] * 140, 770 + q[1] * 140]), 34).forEach((p, i) => G(c, p[0] + (R() - .5) * 26, p[1] + (R() - .5) * 26, 10, col(NP.a), cu)); eyeN(c, 960, 960, .45, T, { a: cu, look: [0, -.6] }); }
  }, ['compare'], .04],
  [['and', 1], (c, t, T, K) => { // only the difference goes back up: the error, the surprise
    box(c, 960, 280, 720, 160, NP.b, 5, .6); box(c, 960, 720, 720, 160, NP.a, 5, .6); const H = (x, y, s, a, c0) => nl(c, HEADP.map(q => [x + q[0] * s, y + q[1] * s]), c0, 4, a); H(960, 770, 140, .5, NP.a);
    const eu = uu(t, K[0] - .3, .5); nl(c, cpts(1010, 700, 40, 30), NRED, 5, eu); const u = uu(t, K[0], 1.2, EZ.io); G(c, 1010, lerp(700, 300, u), 30, col(NRED), eu); G(c, 1010, lerp(700, 300, u), 10, WHT, eu); if (u >= 1) shock(c, t, K[0] + 1.2, 1010, 300, NRED, 200, .6);
    const su = uu(t, K[1] - .2, .3); if (su > 0) G(c, 960, 280, 500, col(NRED), .25 * su * (1 - uu(t, K[1] + .3, .6)));
  }, ['error', 'surprise'], .04],
]);
seq('e4_3', [
  [null, (c, t, T, K) => { // if the wall looks as expected, there's nothing to report
    box(c, 960, 500, 1300, 640, NP.e, 4); box(c, 960, 430, 300, 220, NP.d, 4); box(c, 1360, 650, 160, 220, NP.e, 4); const ov = uu(t, .4, 1.2); c.save(); c.translate(Math.sin(t * 2) * 30 * (1 - ov), 0); box(c, 960, 430, 300, 220, NP.b, 2, .7); box(c, 1360, 650, 160, 220, NP.b, 2, .7); c.restore();
    if (ov >= 1) { checkN(c, 1560, 300, .25, uu(t, 1.7, .3)); } const mu = uu(t, K[0] - .3, .5); if (mu > 0) { box(c, 560, 320, 140, 90, NP.c, 4, mu); nl(c, [[490, 275], [560, 330], [630, 275]], NP.c, 3, mu); crossN(c, 560, 320, 70, uu(t, K[0] + .2, .3), 12); }
  }, ['why'], .04],
  ['only', (c, t, T) => { // only the unexpected travels
    box(c, 960, 500, 1300, 640, NP.e, 4, .6); box(c, 960, 430, 300, 220, NP.d, 4, .6); birdN(c, lerp(300, 1600, (t * .4) % 1), 300 + Math.sin(t * 3) * 40, 1.0, T, 1, NP.c); const bx = lerp(300, 1600, (t * .4) % 1);
    for (let k = 0; k < 3; k++) { const u = ((t * 1.2 + k / 3) % 1); G(c, bx, lerp(300, 120, u), 16, col(NRED), 1 - u); }
  }, [], .04],
  ['which', (c, t, T, K) => { // most of what you experience is the forecast
    box(c, 960, 500, 900, 520, NP.a, 5); for (let k = 0; k < 4; k++) { const x = 660 + k * 200; box(c, x, 520, 160, 200, NP.e, 3); if (k === 0) sunN2(c, x, 500, 30, T, 1); if (k === 1) cloudN(c, x, 500, 50, T, 0, 1, NP.a, 3); if (k === 2) treeN(c, x, 590, .3, T, NP.a, 1, 2, 4); if (k === 3) rig(c, x, 600, 140, PZ.stand, NP.you); }
    note(c, 'FORECAST', 960, 840, { size: 56, k: 'g', u: (t - K[0]) * 1.4 });
  }, ['forecast'], .04],
]);
seq('e4_4', [
  [null, (c, t, T) => { // the wiring backs it up
    for (let k = 0; k < 12; k++) { const R = rng(k + 2), P0 = cr([[200, 200 + R() * 680], [700, 200 + R() * 680], [1200, 200 + R() * 680], [1720, 200 + R() * 680]], 10); nl(c, P0, k % 3 ? NP.e : NP.b, 2.5, .7); flowP(c, P0, T + k, 2, NP.c, .4, 6, .8, k); }
  }, [], .04],
  ['on', (c, t, T, K) => { // eye -> relay station deep in the brain -> visual cortex
    nl(c, BRAINP(960, 560, 2.2), NP.b, 5, .7); eyeN(c, 420, 640, .55, T); nl(c, cpts(900, 620, 60, 30, 40), NP.c, 5, 1); nl(c, cpts(1300, 560, 90, 30, 120), NP.d, 5, 1);
    const P1 = [[500, 640], [700, 640], [840, 620]], P2 = [[960, 620], [1120, 600], [1220, 560]]; nl(c, P1, NP.c, 4, 1); nl(c, P2, NP.c, 4, 1); flowP(c, P1, T, 3, NP.c, .8, 8); flowP(c, P2, T + .3, 3, NP.c, .8, 8);
    G(c, 900, 620, 60, col(NP.c), uu(t, K[0] - .3, .5)); note(c, 'VISUAL CORTEX', 1300, 400, { size: 34, u: (t - K[1]) * 1.4 });
  }, ['relay', 'cortex'], .04],
  ['count', (c, t, T, K) => { // only about one in ten connections there comes from the eyes
    nl(c, cpts(960, 560, 70, 30, 50), NP.c, 5, 1); G(c, 960, 560, 80, col(NP.c), .5); eyeN(c, 360, 560, .45, T);
    for (let k = 0; k < 10; k++) { const fromEye = k === 0, an = fromEye ? Math.PI : -Math.PI / 2 + (k - 1) / 8 * Math.PI * 1.2 + .3, x0 = fromEye ? 440 : 960 + Math.cos(an) * 560, y0 = fromEye ? 560 : 560 + Math.sin(an) * 380 * .9, P0 = [[x0, y0], [960 + Math.cos(an) * 80, 560 + Math.sin(an) * 60]], u = uu(t, .2 + k * .12, .4);
      if (u > 0) { nl(c, P0, fromEye ? NP.c : NP.b, fromEye ? 6 : 3, u); flowP(c, P0, T + k, 2, fromEye ? NP.c : NP.b, .7, 7, u, k); } }
    note(c, '1 IN 10', 960, 260, { size: 64, k: 'g', u: (t - K[0]) * 1.4 });
  }, ['one'], .04],
]);
seq('e4_5', [
  [null, (c, t, T, K) => { // Anil Seth names it
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); rig(c, 960, 880, 400, { ...PZ.stand, sr: .4, er: 1.6 }, NP.c); note(c, 'ANIL SETH', 960, 380, { size: 52, k: 'w', u: (t - K[0]) * 1.3 });
  }, ['anil'], .04],
  ['he', (c, t, T, K) => { // a controlled hallucination
    const R = rng(3); for (let k = 0; k < 5; k++) nl(c, Array.from({ length: 90 }, (_, i) => { const an = i / 90 * TAU * 2.4 + T * (k % 2 ? 1 : -1) * .6, r = 30 + i * 3.4; return [960 + Math.cos(an + k) * r, 470 + Math.sin(an + k) * r * .55]; }), [NP.b, NP.d, NP.c, NP.you, NP.a][k], 3, .7);
    const cu = uu(t, 1.2, .8); for (const sg of [-1, 1]) nl(c, [[960 + sg * 380, 470], [960 + sg * 560, 880]], NP.a, 5, cu); nl(c, cpts(960, 470, 380, 80, 210), NP.a, 4, cu);
    note(c, 'CONTROLLED HALLUCINATION', 960, 920, { size: 52, k: 'g', u: (t - .4) * 1.1 });
  }, [], .04],
  [['your', 0], (c, t, T, K) => { // generated from the inside; the senses just keep it honest
    brainN(c, 960, 420, .75, T, 1, NP.b); for (let k = 0; k < 9; k++) { const an = Math.PI * .15 + k / 8 * Math.PI * .7; don(c, [[960, 470], [960 + Math.cos(an) * 700, 470 + Math.sin(an) * 420]], uu(t, .2 + k * .06, .8), NP.b, 2, .5, 1); }
    const hu = uu(t, K[0] - .3, .6); for (const [x, f] of [[420, () => eyeN(c, 420, 820, .45, T, { a: hu })], [1500, () => earN(c, 1500, 820, .8, hu, NP.a)]]) { f(); nl(c, [[x, 760], [x + (960 - x) * .3, 600]], NP.c, 3, hu); }
  }, [['your', 1]], .04],
]);

// ---------------- V. THE DELAY ----------------
seq('e5_1', [
  [null, (c, t, T) => { // one more reason to guess: time
    nl(c, cpts(960, 520, 220, 80), NP.a, 6); for (let k = 0; k < 12; k++) { const an = k * TAU / 12; nl(c, [[960 + Math.cos(an) * 190, 520 + Math.sin(an) * 190], [960 + Math.cos(an) * 215, 520 + Math.sin(an) * 215]], NP.a, 4, .8); } nl(c, [[960, 520], [960 + Math.cos(-Math.PI / 2 + t * 2) * 170, 520 + Math.sin(-Math.PI / 2 + t * 2) * 170]], NP.c, 6); G(c, 960, 520, 20, col(NP.c), 1);
  }, [], .05],
  ['nothing', (c, t, T, K) => { // eye -> optic nerve -> layer after layer: none of it is instant
    const stages = [[420, 'eye'], [820, 'nerve'], [1240, 'layers']]; const P0 = [[300, 560], [1640, 560]]; nl(c, P0, NP.e, 3, .6); const u = uu(t, .2, 7, EZ.lin); G(c, lerp(300, 1640, u), 560, 30, col(NP.c), 1); G(c, lerp(300, 1640, u), 560, 9, WHT, 1);
    stages.forEach(([x, k], i) => { const on = uu(t, K[i] - .3, .4); if (k === 'eye') eyeN(c, x, 560, .5, T, { a: .4 + .6 * on }); if (k === 'nerve') { nl(c, curveN(xx => 560 + Math.sin(xx * .05 + T * 3) * 12, x - 120, x + 120, 40), NP.d, 6, .4 + .6 * on); } if (k === 'layers') for (let j = 0; j < 4; j++) box(c, x + j * 60, 560, 40, 160, NP.b, 3, .4 + .6 * on); });
    nl(c, [[560, 800], [1360, 800]], NP.e, 10, .5); nl(c, [[560, 800], [560 + 800 * u, 800]], NP.c, 10, 1);
  }, ['turned', 'optic', 'layer'], .03],
  ['by', (c, t, T) => { // about a tenth of a second has gone by
    nl(c, cpts(960, 520, 220, 80), NP.a, 6); const v = uu(t, .1, 1.6, EZ.o) * .1; nl(c, circlePts(960, 520, 240, 40, -Math.PI / 2, -Math.PI / 2 + TAU * v * 3), NP.c, 14, 1); nl(c, [[960, 520], [960 + Math.cos(-Math.PI / 2 + TAU * v * 3) * 170, 520 + Math.sin(-Math.PI / 2 + TAU * v * 3) * 170]], NP.c, 6); note(c, '~0.1 SECONDS', 960, 860, { size: 56, k: 'g', u: (t - .4) * 1.4 });
  }, [], .04],
]);
function pitch(c, a = 1) { nl(c, [[160, 760], [1760, 760]], NP.e, 3, .6 * a); box(c, 960, 760, 1300, 50, NP.a, 3, .5 * a); stumpsN(c, 330, 760, .6, a); stumpsN(c, 1590, 760, .6, a); }
seq('e5_2', [
  [null, (c, t, T, K) => { // a tenth of a second sounds like nothing; so, a cricket pitch
    const fu = bump(t, .3, .25); G(c, 960, 520, 400, '255,255,255', .4 * fu); const pu = uu(t, K[0] - .3, .7); if (pu > 0) pitch(c, pu);
  }, ['cricket'], .05],
  [['a', 3], (c, t, T, K) => { // a fast bowler: 150 km/h
    pitch(c); const ru = uu(t, 0, .9, EZ.i), x = lerp(1500, 1700, 1 - ru); const P = t < .9 ? runP(T * 9, { fac: -1 }) : { ...PZ.standS, fac: -1, sr: kf(t, [[.9, 2.8], [1.2, .5]]), er: 0, tor: .3 }; const J = rig(c, x, 760, 320, P, NP.d);
    if (t > 1.15) { const u = (t - 1.15) * 1.6; if (u < 1) { ballN(c, lerp(J.hR[0], 400, u), lerp(J.hR[1], 700, u) + Math.sin(u * Math.PI) * -40, 12, 1); for (let k = 1; k < 8; k++) G(c, lerp(J.hR[0], 400, u - k * .02), lerp(J.hR[1], 700, u - k * .02), 10, col(NP.c), .5 * (1 - k / 8)); } }
    note(c, '150 KM/H', 960, 300, { size: 64, k: 'g', u: (t - K[0]) * 1.4 });
  }, ['hundred'], .03],
  ['in', (c, t, T, K) => { // in a tenth of a second the ball travels about four metres
    pitch(c); const bx = 1100; ballN(c, bx, 700, 16, 1); for (let k = 1; k < 10; k++) G(c, bx + k * 30, 700, 12, col(NP.c), .5 * (1 - k / 10)); const mu = uu(t, K[0] - .3, .6, EZ.o);
    if (mu > 0) { const x1 = bx - 440 * mu; nl(c, [[bx, 620], [x1, 620]], NP.you, 4, 1); nl(c, [[bx, 600], [bx, 640]], NP.you, 4); nl(c, [[x1, 600], [x1, 640]], NP.you, 4, mu); ballN(c, x1, 700, 16, .5 * mu); } note(c, '≈ 4 METRES', 880, 520, { size: 56, k: 'g', u: (t - K[1]) * 1.4 });
  }, ['four', 'metres'], .03],
  ['if', (c, t, T) => { // if you saw what the eyes last reported, the ball would always be 4 m closer than it looks
    pitch(c); const bx = 1300 - ((t * 300) % 800); nl(c, cpts(bx, 700, 16, 20), NP.e, 3, .8); lab(c, 'SEEN', bx, 650, 30, .7, 's'); ballN(c, bx - 300, 700, 16, 1); lab(c, 'REAL', bx - 300, 650, 30, 1, 'g'); arrowN(c, [bx - 30, 720], [bx - 270, 720], NRED, 3, .8, 14);
    rig(c, 380, 760, 320, { ...PZ.standS, fac: 1, sr: 1.0, er: .4, sl: .9, el: .5, tor: .2 }, NP.you);
  }, [], .04],
]);
seq('e5_3', [
  [null, (c, t, T) => { // and yet people hit it
    pitch(c); const sw = uu(t, .5, .35, EZ.o); const J = rig(c, 420, 760, 340, { ...PZ.standS, fac: 1, sr: lerp(2.4, .4, sw), er: lerp(.3, 0, sw), sl: lerp(2.2, .5, sw), el: lerp(.4, .1, sw), tor: lerp(.0, .35, sw) }, NP.you); nl(c, [J.hR, [J.hR[0] + Math.cos(lerp(-1.2, .4, sw)) * 140, J.hR[1] + Math.sin(lerp(-1.2, .4, sw)) * 140]], NP.a, 12, 1);
    if (t < .85) ballN(c, lerp(1500, 520, t / .85), 700, 14, 1); else { const u = (t - .85) * 1.2; ballN(c, 520 + u * 1200, 700 - u * 600 + u * u * 200, 14, 1); shock(c, t, .85, 520, 700, NP.c, 200, .5); }
  }, [], .04],
  ['because', (c, t, T, K) => { // it shows where the ball should be by now
    pitch(c); const x0 = 1500 - ((t * 260) % 900); for (let k = 0; k < 6; k++) nl(c, cpts(x0 + k * 60, 700, 14, 20), NP.e, 2, .6 - k * .1); const pu = uu(t, K[0] - .3, .5); if (pu > 0) { ballN(c, x0 - 220, 700, 16, pu); arrowN(c, [x0 - 20, 700], [x0 - 190, 700], NP.c, 4, pu, 16); }
  }, ['should'], .04],
  [["you're", 0], (c, t, T, K) => { // not the present: a prediction of it, built from old information
    nl(c, [[300, 700], [1620, 700]], NP.e, 4, .7); const now = 1180; nl(c, [[now, 640], [now, 760]], NP.you, 5); lab(c, 'NOW', now, 810, 36, 1, 'g'); const pk = 1180 - 300 + ((t * 120) % 60); G(c, now - 300, 700, 26, col(NP.a), .8); lab(c, 'DATA', now - 300, 650, 30, .8, 'c');
    const pu = uu(t, K[0] - .3, .6); if (pu > 0) { box(c, now, 450, 300, 190, NP.b, 5, pu); rig(c, now, 520, 120, walkP(T * 5), NP.b, { a: pu, wire: 1 }); arrowN(c, [now - 280, 690], [now - 40, 560], NP.b, 3, pu, 14); }
  }, ['prediction'], .04],
]);
seq('e5_4', [
  [null, (c, t, T, K) => { // a touch on the toe takes longer than one on the nose
    const J = rig(c, 820, 900, 620, PZ.stand, NP.a, { wire: 1 }); const toe = J.lR[3], nose = [J.head[0] + 30, J.head[1]], br = [J.head[0], J.head[1] - 10];
    const P1 = [toe, [J.lR[1][0], J.lR[1][1]], J.pel, J.neck, br], P2 = [nose, br]; nl(c, P1, NP.e, 3, .6); const u1 = uu(t, K[0] - .3, 2.4, EZ.lin), u2 = uu(t, K[0] - .3, .6, EZ.lin); const a1 = ptAt(P1, u1), a2 = ptAt(P2, u2); G(c, a1[0], a1[1], 24, col(NP.c), 1); G(c, a2[0], a2[1], 24, col(NP.b), 1);
    G(c, toe[0], toe[1], 40, col(NP.c), bump(t, K[0] - .3, .5)); G(c, nose[0], nose[1], 40, col(NP.b), bump(t, K[0] - .3, .5)); note(c, 'LONGER', 1200, 700, { size: 40, u: (t - K[1]) * 1.4 });
  }, ['touch', 'longer'], .04],
  ['but', (c, t, T, K) => { // tap both at once: you feel them together
    const J = rig(c, 820, 900, 620, PZ.stand, NP.a, { wire: 1 }); const toe = J.lR[3], nose = [J.head[0] + 30, J.head[1]], br = [J.head[0], J.head[1] - 10], P1 = [toe, J.lR[1], J.pel, J.neck, br];
    const tap = .6, u1 = uu(t, tap, 1.6, EZ.lin), u2 = uu(t, tap, .4, EZ.lin); G(c, toe[0], toe[1], 40, col(NP.c), bump(t, tap, .4)); G(c, nose[0], nose[1], 40, col(NP.b), bump(t, tap, .4)); if (u1 < 1) { const p = ptAt(P1, u1); G(c, p[0], p[1], 24, col(NP.c), 1); } if (u2 < 1) { const p = ptAt([nose, br], u2); G(c, p[0], p[1], 24, col(NP.b), 1); }
    if (u2 >= 1 && u1 < 1) { G(c, br[0] + 30, br[1] - 40, 24, col(NP.b), .7); nl(c, cpts(br[0] + 30, br[1] - 40, 36, 20), NP.b, 2, .6); } if (u1 >= 1) { const f = uu(t, tap + 1.6, .5); G(c, br[0], br[1] - 30, 200 * f, col(NP.you), .6 * (1 - f * .5)); }
  }, [], .04],
  [['the', 3], (c, t, T, K) => { // the brain waits, lines it up, and hands you one tidy, edited now
    nl(c, [[300, 560], [1620, 560]], NP.e, 3, .6); const al = uu(t, K[0] - .3, 1.0, EZ.io); box(c, lerp(700, 900, al), 470, 300, 80, NP.c, 4); box(c, lerp(1150, 900, al), 650, 300, 80, NP.b, 4);
    const cu = uu(t, K[1] - .3, .4); if (cu > 0) { nl(c, [[1060, 380], [1060, 740]], NP.you, 4, cu); nl(c, [[740, 380], [740, 740]], NP.you, 4, cu); shock(c, t, K[1], 1060, 560, NP.you, 160, .5); } note(c, 'NOW', 900, 860, { size: 52, k: 'g', u: (t - K[2]) * 1.4 });
  }, ['lines', 'edited', 'now'], .04],
]);
