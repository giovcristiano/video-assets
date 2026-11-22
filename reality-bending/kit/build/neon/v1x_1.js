// VIDEO 1 NEON 2 — part 1: II. Importance, III. Pendulums, IV. Frailing, V. The Mirror
function gaugeN(c, x, y, r, v, a = 1) { use('gaugeN'); nl(c, circlePts(x, y, r, 50, Math.PI, TAU), NP.e, 6, a); const an = Math.PI + v * Math.PI; nl(c, [[x, y], [x + Math.cos(an) * r * .85, y + Math.sin(an) * r * .85]], v > .7 ? NRED : NP.c, 5, a); G(c, x, y, 14, col(NP.c), a); for (let k = 0; k <= 6; k++) { const q = Math.PI + k * Math.PI / 6; nl(c, [[x + Math.cos(q) * r * .9, y + Math.sin(q) * r * .9], [x + Math.cos(q) * r, y + Math.sin(q) * r]], k > 4 ? NRED : NP.e, 3, a); } }
function trophyN(c, x, y, s, a = 1) { nl(c, [[x - 50 * s, y - 80 * s], [x - 40 * s, y - 10 * s], [x, y + 10 * s], [x + 40 * s, y - 10 * s], [x + 50 * s, y - 80 * s], [x - 50 * s, y - 80 * s]], NP.c, 5, a); nl(c, [[x, y + 10 * s], [x, y + 50 * s], [x - 34 * s, y + 50 * s], [x + 34 * s, y + 50 * s]], NP.c, 5, a); }
function briefN(c, x, y, s, a = 1, c0 = NP.c) { box(c, x, y, 140 * s, 96 * s, c0, 4, a); nl(c, [[x - 26 * s, y - 48 * s], [x - 26 * s, y - 68 * s], [x + 26 * s, y - 68 * s], [x + 26 * s, y - 48 * s]], c0, 4, a); }
function hookN(c, x, y, s, a = 1) { nl(c, [[x, y - 400 * s], [x, y]], NP.e, 2, a); nl(c, cr([[x, y], [x, y + 60 * s], [x - 30 * s, y + 80 * s], [x - 50 * s, y + 50 * s]], 8), WHT, 4, a); }
function handOpen(c, x, y, s, open, a = 1, c0 = NP.you) { use('handOpen'); nl(c, cr([[x - 70 * s, y], [x - 60 * s, y + 40 * s], [x + 60 * s, y + 40 * s], [x + 70 * s, y]], 6), c0, 5, a); for (let k = 0; k < 4; k++) { const fx = x - 50 * s + k * 33 * s, an = -Math.PI / 2 - (1 - open) * 1.4 * (k < 2 ? -1 : 1) * .3; nl(c, [[fx, y], [fx + Math.cos(an) * 60 * s * (.5 + .5 * open), y + Math.sin(an) * 60 * s]], c0, 5, a); } }
function springN(c, x0, x1, y, tight, a = 1, c0 = NP.a) { const P0 = []; const n = 14; for (let k = 0; k <= n * 8; k++) { const u = k / (n * 8); P0.push([lerp(x0, x1, u), y + Math.sin(u * n * TAU) * 22 * (1 - tight * .6)]); } nl(c, P0, c0, 3, a); }
function pendScene(c, T, amp, o = {}) { const { a = 1, x = 960, y = 180, L = 420, feeders = 0, c0 = NP.b } = o; const ang = amp * Math.sin(T * 1.6); const b = pend(c, x, y, L, ang, a, c0, 70); if (feeders > 0) for (let k = 0; k < 9; k++) { const fx = 360 + k * 150, fy = 880; flowP(c, cr([[fx, fy - 180], [lerp(fx, b[0], .5), fy - 360], b], 8), T, 2, c0, .45, 6, feeders * .8, k); } return b; }
function cmtIcon(c, x, y, s, sym, a = 1, c0 = NP.b) { box(c, x, y, 220 * s, 110 * s, c0, 4, a); nl(c, [[x - 70 * s, y + 55 * s], [x - 90 * s, y + 90 * s], [x - 30 * s, y + 55 * s]], c0, 4, a); lab(c, sym, x, y + 6 * s, 60 * s, a, 'w'); }

// ---------------- II. IMPORTANCE ----------------
seq('c2_1', [
  [null, (c, t, T, K) => { // importance: Zeland splits it in two
    note(c, 'IMPORTANCE', 960, 260, { size: 64, k: 'r', u: (t - .2) * 1.3 }); gaugeN(c, 960, 640, 220, .4 + .45 * uu(t, .3, 1.6, EZ.io) + .03 * Math.sin(T * 6), 1); const su = uu(t, K[0] - .3, .5); if (su > 0) { nl(c, [[960, 700], [960, 900]], NP.e, 3, su); for (const s of [-1, 1]) arrowN(c, [960, 820], [960 + s * 300, 880], NP.e, 3, su, 14); }
  }, ['two'], .04],
  ['internal', (c, t, T, K) => { // internal importance: overvaluing yourself: image, status, deserving
    note(c, 'INTERNAL', 960, 230, { size: 46, k: 'w', u: (t - .2) * 1.4 }); const inf = 1 + .25 * uu(t, .6, 3, EZ.io); rig(c, 960, 880, 360 * inf, PZ.hips, NP.you); G(c, 960, 640, 260 * inf, col(NP.you), .12);
    const I = [() => mirrorN(c, 560, 520, 140, 220, T, 1, NP.a), () => crownN(c, 960, 905 - 360 * inf, .7, 1, NP.c), () => trophyN(c, 1380, 540, 1.3, 1)]; I.forEach((f, k) => { const u = uu(t, K[k] - .4, .4, EZ.back); if (u > 0) { c.save(); c.globalAlpha *= u; f(); c.restore(); } });
  }, ['image', 'status', ['something', 0]], .03],
  ['external', (c, t, T, K) => { // external importance: the job, the deal, the person. this HAS to happen.
    note(c, 'EXTERNAL', 960, 230, { size: 46, k: 'w', u: (t - .2) * 1.4 }); pedestal(c, 960, 720, 200, 1, NP.a); const k = t < K[1] - .3 ? 0 : t < K[2] - .3 ? 1 : 2; const u = uu(t, [K[0], K[1], K[2]][k] - .4, .4, EZ.back);
    c.save(); c.globalAlpha *= u; if (k === 0) briefN(c, 960, 600, 1.4); else if (k === 1) { pageN(c, 960, 580, 180, 220, NP.c, 1, 1); nl(c, cr([[900, 640], [940, 620], [980, 650], [1020, 620]], 6), NP.you, 4, 1); } else rig(c, 960, 700, 240, PZ.standS, NP.b, { glow: .6 }); c.restore();
    const hu = uu(t, K[3] - .4, .4, EZ.back); if (hu > 0) { lab(c, '!', 1340, 520, 200 * hu, hu, 'r'); G(c, 1340, 480, 200, col(NRED), .2 * hu * (.7 + .3 * Math.sin(T * 8))); }
  }, ['job', 'deal', 'person', 'happen'], .03],
]);
seq('c2_2', [
  [null, (c, t, T, K) => { // excess potential: a bump of tension on an otherwise flat surface
    note(c, 'EXCESS POTENTIAL', 960, 230, { size: 50, k: 'g', u: (t - K[0] + .6) * 1.3 }); const h = 260 * uu(t, K[1] - .6, 2.2, EZ.io); bumpGrid(c, T, h, 1, 960, 660, NP.a); if (h > 40) G(c, 960, 660 - h, 120, col(NRED), .25);
  }, ['potential', 'tension', 'bump'], .03],
  [['and', 1], (c, t, T, K) => { // nature doesn't like bumps: balancing forces show up to flatten it
    const fu = uu(t, K[1] - .3, 1.2), h = 260 * (1 - uu(t, K[2] - .5, 1.6, EZ.io)); bumpGrid(c, T, h, 1, 960, 660, NP.a); if (fu > 0) for (const s of [-1, 1]) { const x = 960 + s * lerp(700, 260, fu); arrowN(c, [x + s * 160, 420], [x, 520 + 60 * Math.sin(T * 3)], NP.c, 6, fu, 26); }
  }, ['bumps', 'forces', 'flatten'], .03],
]);
seq('c2_3', [
  [null, (c, t, T, K) => { // the cruel part: the easiest way to flatten your bump is to take the thing away from you
    const au = uu(t, K[1] - .5, 1.0, EZ.io), h = 220 * (1 - au); bumpGrid(c, T, h, 1, 960, 700, NP.a); rig(c, 900, 700 - h, 200, { ...PZ.reach, fac: 1 }, NP.you); const ox = lerp(1000, 1700, au), oy = lerp(560 - h, 300, au); G(c, ox, oy, 60, col(NP.c), 1); G(c, ox, oy, 16, WHT, 1); if (au > 0) arrowN(c, [ox - 160, oy + 40], [ox - 40, oy], NP.c, 4, au, 18);
  }, ['flatten', 'away'], .04],
]);
seq('c2_4', [
  [null, (c, t, T, K) => { // the date you desperately need to go well: you trip over every sentence
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); box(c, 960, 700, 300, 16, NP.e, 4, 1); glassN(c, 920, 680, .8, 1, NP.c); glassN(c, 1000, 680, .8, 1, NP.c); rig(c, 700, 880, 300, { ...PZ.sitS, fac: 1, tor: .25 }, NP.you); rig(c, 1220, 880, 300, { ...PZ.sitS, fac: -1 }, NP.b);
    const tu = uu(t, K[1] - .3, .6); if (tu > 0) { cmtN(c, 760, 400, .7, tu, NP.you, 0); const P0 = []; for (let k = 0; k < 30; k++) P0.push([700 + k * 5 + Math.sin(k * 1.7) * 10, 390 + Math.cos(k * 2.3) * 16]); nl(c, P0, NRED, 3, tu); }
  }, ['date', 'trip', 'sentence'], .03],
  [['the', 2], (c, t, T, K) => { // the exam you treat as life or death: your mind goes blank
    deskScene(c, 700, 880, 1.2, T, { pose: { ...PZ.writeS }, mon: false }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); pageN(c, 950, 700, 160, 100, NP.a, 1, 1); nl(c, cpts(1380, 400, 110, 60), NP.a, 5, 1); nl(c, [[1380, 400], [1380 + Math.cos(T * 2) * 90, 400 + Math.sin(T * 2) * 90]], NRED, 4, 1);
    const bu = uu(t, K[1] - .4, .5); thinkBub(c, 760, 380, 120, NP.e, 1, () => { if (bu < 1) for (let k = 0; k < 5; k++) lab(c, ['∫', '=', 'x', '2', '?'][k], 720 + k * 20, 380, 30, 1 - bu, 'c'); });
  }, ['exam', 'blank'], .03],
  [['the', 4], (c, t, T, K) => { // the more you need the sale, the more the client can smell it
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const nu = uu(t, K[0] - .4, .8); rig(c, 740 + 80 * nu, 880, 330, { ...PZ.reach, fac: 1, tor: .3 * nu }, NP.you); for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; G(c, 820 + k * 16, 520 + ph * 60, 7, col(NP.a), nu * (1 - ph)); }
    const cu = uu(t, K[2] - .4, .6); rig(c, 1240 + 40 * cu, 880, 330, { ...PZ.standS, fac: -1, tor: -.25 * cu }, NP.b); if (cu > 0) for (let k = 0; k < 3; k++) { const P0 = []; for (let j = 0; j < 20; j++) P0.push([1160 - j * 8, 520 + k * 22 + Math.sin(j * .9 + T * 5) * 6]); nl(c, P0, NRED, 2, cu * .7); }
  }, ['sale', 'client', 'smell'], .03],
]);
seq('c2_5', [
  [null, (c, t, T, K) => { // fear is importance: pour significance into what you dread and you're more likely to run into it
    note(c, 'FEAR', 760, 260, { size: 56, k: 'r', u: (t - K[0] + .3) * 1.4 }); lab(c, '=', 960, 268, 60, uu(t, K[1] - .5, .4), 'w'); note(c, 'IMPORTANCE', 1220, 260, { size: 44, k: 'r', u: (t - K[1]) * 1.4 });
    const pu = uu(t, K[2] - 1.6, 1.8); const r = 60 + 160 * pu; cloudN(c, 1260, 620, r, T, 0, .9, NRED, 5); rig(c, 760, 880, 300, { ...PZ.reach, fac: 1 }, NP.you, { a: 1 - uu(t, K[3] - .5, .8) }); if (pu > 0 && t < K[3] - .5) flowP(c, [[860, 600], [1180, 620]], T, 4, NRED, .5, 8, pu);
    const ru = uu(t, K[3] - .5, 1.0, EZ.i); if (ru > 0) rig(c, lerp(760, 1200, ru), 880, 300, runP(t * 10), NP.you, { a: 1 - ru * .5 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['fear', 'importance', 'dread', 'run'], .03],
]);
seq('c2_6', [
  [null, (c, t, T, K) => { // so stop caring? no, and this is where people get Transurfing wrong
    heartN(c, 960, 480, 5, NP.b, 1); const nu = uu(t, K[0] - .3, .4); if (nu > 0) { G(c, 960, 480, 200, col(NP.b), .1); } const xu = uu(t, K[1] - .2, .3, EZ.back); if (xu > 0) { lab(c, 'NO', 960, 760, 90 * xu, xu, 'g'); } const wu = uu(t, K[2] - .3, .3, EZ.back); if (wu > 0) crossN(c, 1400, 300, 50 * wu, wu, 8);
  }, ['caring', 'no', 'wrong'], .04],
  [["he's", 1], (c, t, T, K) => { // stop treating it like life or death
    const [L, R] = scaleBal(c, 960, 860, .3 * Math.sin(T * 3), 1, NRED); note(c, 'LIFE', L[0], L[1] - 60, { size: 34, k: 'w', u: (t - K[0]) * 1.4 }); note(c, 'DEATH', R[0], R[1] - 60, { size: 34, k: 'r', u: (t - K[1]) * 1.4 }); const xu = uu(t, K[1] + .3, .3, EZ.back); if (xu > 0) crossN(c, 960, 560, 220 * xu, xu, 18);
  }, ['life', 'death'], .04],
  [['want', 1], (c, t, T, K) => { // want it. go for it. but hold it lightly. great if it happens; if not, there's another way.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const lu = uu(t, K[1] - .4, .8); rig(c, 760, 880, 360, { ...PZ.standS, fac: 1, sr: 1.3, er: .4 - .3 * lu }, NP.you); const oy = 520 - 60 * lu + 14 * Math.sin(T * 2); G(c, 990, oy, 50, col(NP.c), 1); G(c, 990, oy, 14, WHT, 1); for (let k = 0; k < 3; k++) { const ph = (t * .4 + k / 3) % 1; nl(c, [[900 + ph * 300, 400 + k * 30], [960 + ph * 300, 400 + k * 30]], NP.e, 2, .4 * lu * (1 - ph)); }
    const hu = uu(t, K[2] - .3, .5); if (hu > 0) { nl(c, cr([[1100, 880], [1300, 700], [1500, 600]], 8), NP.c, 4, hu); checkN(c, 1500, 560, .1, hu); } const du = uu(t, K[4] - .4, .8); if (du > 0) { don(c, cr([[1100, 880], [1320, 860], [1560, 760]], 8), du, NP.d, 4, 1); G(c, 1560, 760, 40, col(NP.d), du); }
  }, ['go', 'lightly', 'happens', "doesn't", 'way'], .03],
]);
seq('c2_7', [
  [null, (c, t, T, K) => { // lower the importance and the balancing forces have nothing to fix
    const h = 240 * (1 - uu(t, .2, 1.8, EZ.io)); bumpGrid(c, T, h, 1, 960, 660, NP.a); const fu = 1 - uu(t, K[1] - .6, .8); for (const s of [-1, 1]) arrowN(c, [960 + s * 600, 420], [960 + s * 400, 520], NP.c, 5, fu, 22); if (fu < 1) G(c, 960, 640, 400, col(NP.c), .08 * (1 - fu));
  }, ['importance', 'fix'], .04],
  [['and', 1], (c, t, T, K) => { // a lot of that importance isn't even yours: it's being pumped into you
    rig(c, 960, 880, 360, PZ.standS, NP.you); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const pu = uu(t, K[1] - .8, .8); const S = [[400, 360, 0], [560, 220, 1], [1360, 220, 2], [1520, 360, 0]]; S.forEach(([x, y, k], i) => { const u = uu(t, .2 + i * .2, .5); if (k === 0) screenN(c, x, y, 160, 100, NP.b, u); else if (k === 1) crowd(c, x, y + 60, 3, 40, 70, NP.b, u); else phoneN(c, x, y, .35, u, NP.b); if (pu > 0) flowP(c, cr([[x, y + 70], [lerp(x, 960, .5), 420], [960, 600]], 8), T, 3, NRED, .5, 7, pu, i); });
    if (pu > 0) G(c, 960, 640, 220, col(NRED), .15 * pu);
  }, ['yours', 'pumped'], .03],
]);

// ---------------- III. PENDULUMS ----------------
seq('c3_1', [
  [null, (c, t, T, K) => { // a group thinking in the same direction (same idea, team, enemy) creates a pendulum
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); for (let k = 0; k < 9; k++) rig(c, 360 + k * 150, 900, 200, { ...PZ.lookUpS, fac: 1 }, NP.a, { glow: .4 }); const du = uu(t, K[0] - .4, .6); if (du > 0) for (let k = 0; k < 9; k++) arrowN(c, [360 + k * 150, 640], [420 + k * 150, 600], NP.e, 3, du, 12);
    const I = [() => bulbN(c, 560, 420, .8, 1, NP.c), () => nl(c, [[940, 360], [940, 480], [1040, 400], [940, 360]], NP.c, 5, 1), () => crossN(c, 1360, 420, 50, 1, 10)]; I.forEach((f, k) => { const u = uu(t, K[k + 1] - .4, .4, EZ.back); if (u > 0) { c.save(); c.globalAlpha *= u; f(); c.restore(); } });
    const pu = uu(t, K[4] - .5, .8); if (pu > 0) pendScene(c, T, .5, { a: pu, L: 300, y: 160 });
  }, ['direction', 'idea', 'team', 'enemy', 'pendulum'], .03],
]);
seq('c3_2', [
  [null, (c, t, T, K) => { // an energy-information structure: an invisible organism made of collective attention
    crowd(c, 960, 900, 9, 150, 170, NP.a, 1); const fu = uu(t, K[2] - .5, .8); const b = pendScene(c, T, .4, { feeders: fu }); G(c, b[0], b[1], 120 * (1 + .15 * Math.sin(T * 4)), col(NP.b), .25 * uu(t, K[1] - .4, .6));
  }, ['structure', 'organism', 'attention'], .03],
  ['companies', (c, t, T, K) => { // companies, political parties, movements, fandoms, crazes, pile-ons: all pendulums
    const I = [(x, y) => { box(c, x, y, 90, 130, NP.a, 4, 1); for (let j = 0; j < 3; j++) box(c, x, y - 40 + j * 40, 50, 20, NP.c, 2, .7); }, (x, y) => { box(c, x, y + 30, 120, 70, NP.a, 4, 1); nl(c, [[x - 40, y - 5], [x - 40, y - 60]], NP.a, 3, 1); }, (x, y) => crowd(c, x, y + 60, 3, 36, 70, NP.a, 1), (x, y) => { for (let j = 0; j < 4; j++) heartN(c, x - 40 + j * 26, y + Math.sin(j) * 20, 1, NP.b, 1); }, (x, y) => { nl(c, [[x - 50, y - 30], [x, y + 50], [x + 50, y - 30], [x - 50, y - 30]], NP.c, 4, 1); nl(c, [[x, y - 30], [x, y - 70]], NP.c, 4, 1); }, (x, y) => { for (let j = 0; j < 4; j++) cmtN(c, x - 20 + j * 12, y - 30 + j * 26, .3, 1, NRED, 0); }];
    for (let k = 0; k < 6; k++) { const x = 360 + k * 240, y = 640, u = uu(t, (k === 0 ? 0 : K[k - 1]) - .3, .4, EZ.back); if (u <= 0) continue; c.save(); c.globalAlpha *= u; I[k](x, y); c.restore(); pend(c, x, 260, 160, .5 * Math.sin(T * 1.8 + k), u, NP.b, 26); }
  }, ['political', 'movements', 'fandoms', 'crazes', 'all'], .03],
  ['and', (c, t, T, K) => { // the more people feed one, the harder it swings
    const n = 3 + Math.floor(6 * uu(t, K[0] - 1.0, 1.6)); for (let k = 0; k < n; k++) rig(c, 960 + (k - (n - 1) / 2) * 140, 900, 180, PZ.lookUpS, NP.a, { glow: .4 }); const amp = .15 + .07 * n; pendScene(c, T, amp, { feeders: 1 });
  }, ['feed', 'swings'], .03],
]);
seq('c3_3', [
  [null, (c, t, T, K) => { // it feeds on your emotional energy, and doesn't care whether you love it or hate it
    const b = pendScene(c, T, .45, { L: 360 }); rig(c, 960, 900, 300, PZ.standS, NP.you); flowP(c, cr([[960, 600], [960, 500], b], 8), T, 6, NP.you, .5, 8, uu(t, K[0] - .4, .5)); const lu = uu(t, K[1] - .4, .4, EZ.back); if (lu > 0) heartN(c, 760, 600, 2 * lu, NP.b, lu); const hu = uu(t, K[2] - .4, .4, EZ.back); if (hu > 0) bolt(c, [1120, 560], [1220, 680], Math.floor(T * 8), NRED, 4, hu);
  }, ['energy', 'love', 'hate'], .03],
  ['cheering', (c, t, T, K) => { // cheering for it feeds it; raging against it also feeds it
    const b = pendScene(c, T, .5, { L: 360 }); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 600, 900, 300, PZ.cheer, NP.c); flowP(c, cr([[600, 620], [700, 400], b], 8), T, 5, NP.c, .5, 8, 1);
    const ru = uu(t, K[0] - .4, .5); rig(c, 1320, 900, 300, { ...PZ.point, fac: -1 }, NRED, { a: ru }); if (ru > 0) { bolt(c, [1240, 560], [1140, 520], Math.floor(T * 9), NRED, 3, ru); flowP(c, cr([[1320, 620], [1220, 400], b], 8), T, 5, NRED, .5, 8, ru, 4); }
  }, ['raging', ['feeds', 2]], .03],
  [['as', 0], (c, t, T, K) => { // as long as you're swinging in its rhythm, you're paying in
    const b = pendScene(c, T, .5, { L: 360 }); const sw = .5 * Math.sin(T * 1.6); rig(c, 960 + 140 * sw, 900, 300, { ...PZ.standS, fac: 1, tor: sw * .4 }, NP.you); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); const pu = uu(t, K[1] - .4, .6); if (pu > 0) for (let k = 0; k < 4; k++) { const ph = (t * .6 + k / 4) % 1; coin2(c, lerp(960 + 140 * sw, b[0], ph), lerp(600, b[1], ph), 16, T * 4, pu * (1 - ph * .3)); }
  }, ['rhythm', 'paying'], .03],
]);
seq('c3_4', [
  [null, (c, t, T, K) => { // the hook is importance: fear, guilt, outrage
    const b = pendScene(c, T, .3, { L: 260, y: 160 }); hookN(c, b[0], b[1] + 420, 1, 1); ['FEAR', 'GUILT', 'OUTRAGE'].forEach((s, k) => { const u = uu(t, K[k] - .3, .4, EZ.back); if (u > 0) { box(c, 520 + k * 440, 760, 280 * u, 90 * u, NRED, 4, u); note(c, s, 520 + k * 440, 764, { size: 38, k: 'r', u: u * 2 }); } });
  }, ['fear', 'guilt', 'outrage'], .03],
  [['you', 0], (c, t, T, K) => { // you HAVE to see this. how can anyone think that? act now or lose everything.
    phoneN(c, 960, 560, 1.3, 1, NP.a); const S = [['!', K[0]], ['?', K[1]], ['!!', K[2]]]; S.forEach(([s, k0], k) => { const u = uu(t, k0 - .4, .4, EZ.back); if (u > 0) cmtIcon(c, 960 + (k - 1) * 40, 420 + k * 110, .9 * u, s, u, [NRED, NP.b, NRED][k]); }); const eu = uu(t, K[3] - .3, .5); if (eu > 0) G(c, 960, 560, 400, col(NRED), .12 * eu * (.6 + .4 * Math.sin(T * 9)));
  }, ['see', 'think', 'now', 'everything'], .03],
  [['the', 1], (c, t, T, K) => { // the second you bite, you're on the line
    const bu = uu(t, K[0] - .2, .3), lu = uu(t, K[1] - .3, 1.0, EZ.io); const hy = 560 - 220 * lu; nl(c, [[960, 120], [960, hy]], WHT, 3, 1); nl(c, cr([[960, hy], [960, hy + 60], [930, hy + 80], [910, hy + 50]], 8), WHT, 4, 1);
    rig(c, 960 + 20 * Math.sin(T * 6) * lu, bu > 0 ? hy + 300 : 900, 260, bu > 0 ? { ...PZ.reach, fac: 1, ground: false, dy: 0 } : { ...PZ.lookUpS, fac: 1 }, NP.you); if (bu > 0 && bu < 1) shock(c, t, K[0], 960, hy + 60, NRED, 120, .5); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5);
  }, ['bite', 'line'], .04],
]);
seq('c3_5', [
  [null, (c, t, T, K) => { // the cost isn't just a bad mood: an induced transition
    cloudN(c, 760, 440, 120, T, 0, 1, NP.e, 3); rig(c, 760, 880, 300, PZ.slump, NP.you); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); note(c, 'INDUCED TRANSITION', 1260, 420, { size: 44, k: 'r', u: (t - K[1]) * 1.2 }); const tu = uu(t, K[2] - .4, .6); if (tu > 0) arrowN(c, [1060, 560], [1460, 560], NRED, 5, tu, 22);
  }, ['mood', 'induced', 'transition'], .03],
  ['get', (c, t, T, K) => { // swept up in a wave of panic about some crisis, you tune your signal to it
    const wu = uu(t, K[0] - .8, 1.4, EZ.io); const P0 = []; for (let x = 160; x <= 1760; x += 8) P0.push([x, 700 - 300 * wu * Math.exp(-Math.pow((x - lerp(1800, 900, wu)) / 260, 2))]); nl(c, P0, NRED, 6, 1); lit(c, () => { c.fillStyle = `rgba(${col(NRED)},.08)`; c.beginPath(); c.moveTo(160, 1080); P0.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(1760, 1080); c.fill(); });
    rig(c, 900, 700 - 280 * wu, 220, wu > .5 ? PZ.shock : PZ.standS, NP.you); const su = uu(t, K[2] - .4, .8); if (su > 0) { dialN(c, 1460, 420, 110, lerp(.3, .92, su), 1); signalRings(c, 900, 520 - 280 * wu, T, NRED, su, 3, 260); }
  }, ['panic', 'crisis', 'tuning', 'signal'], .03],
  [['bit', 0], (c, t, T, K) => { // bit by bit you drift onto the life lines where that crisis is very much part of your life
    trackField(c, T, { n: 7, VP: [960, 360] }); for (let k = 4; k < 7; k++) { const P = [[trackX(k, 7, 1080), 1080], [trackX(k, 7, 360), 360]]; nl(c, P, NRED, 5, .4 + .2 * (k - 4)); } const du = uu(t, K[0] - .6, 4.0, EZ.io); const x = lerp(trackX(2, 7, 980), trackX(6, 7, 980), du); rig(c, x, 990, 160, walkP(t * 4), NP.you);
  }, ['drift', 'lines', ['life', 1]], .03],
  [['you', 1], (c, t, T, K) => { // you react, it pulls you closer, you react harder: a spiral
    G(c, 960, 540, 120, col(NRED), .5); const sp = uu(t, 0, K[4] + .5, EZ.io); const an = sp * 14, r = lerp(420, 80, sp); const x = 960 + Math.cos(an) * r, y = 540 + Math.sin(an) * r * .55; const P0 = []; for (let k = 0; k <= 100 * sp; k++) { const s = k / 100, a2 = s * 14, r2 = lerp(420, 80, s); P0.push([960 + Math.cos(a2) * r2, 540 + Math.sin(a2) * r2 * .55]); } if (P0.length > 1) nl(c, P0, NRED, 3, .6); rig(c, x, y + 50, 110, PZ.shock, NP.you, { glow: .5 });
    for (const k0 of [K[0], K[2]]) { if (t > k0 - .2 && t < k0 + .5) shock(c, t, k0, x, y, NRED, 120, .5); } note(c, 'SPIRAL', 960, 900, { size: 40, k: 'r', u: (t - K[4]) * 1.4 });
  }, [['react', 0], 'closer', ['react', 1], 'harder', 'spiral'], .03],
]);
seq('c3_6', [
  [null, (c, t, T, K) => { // how do you get off? not by fighting: that's just more energy. he gives two moves.
    const b = pendScene(c, T, .5 + .3 * uu(t, K[0] - .3, 1.2), { L: 340 }); const fu = uu(t, K[0] - .4, .4); rig(c, 760, 900, 300, fu > 0 ? { ...PZ.point, fac: 1 } : PZ.standS, NP.you); if (fu > 0) { bolt(c, [860, 560], [b[0], b[1]], Math.floor(T * 9), NRED, 3, fu); G(c, b[0], b[1], 160 * (1 + uu(t, K[1] - .3, .8)), col(NP.b), .3); } nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5);
    const mu = uu(t, K[2] - .3, .4, EZ.back); if (mu > 0) badge(c, '2', 1500, 260, mu, NP.you);
  }, ['fighting', 'energy', 'moves'], .04],
]);
seq('c3_7', [
  [null, (c, t, T, K) => { // one: drop out. notice the hook, let it swing past without you, with genuine indifference.
    badge(c, '1', 330, 260, uu(t, .1, .4)); const b = pendScene(c, T, .5, { L: 380 }); const su = uu(t, K[1] - .6, .8, EZ.io); rig(c, lerp(960, 1360, su), 900, 300, su > 0 && su < 1 ? walkP(su * 10) : PZ.standS, NP.you); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); const nu = uu(t, K[0] - .4, .4); if (nu > 0) G(c, b[0], b[1], 120, col(NP.you), .2 * nu);
    const tu = uu(t, K[2] - .4, .4, EZ.back); if (tu > 0) { nl(c, [[1320, 560], [1400, 560]], NP.e, 4, tu); for (let k = 0; k < 4; k++) nl(c, [[1325 + k * 20, 552], [1325 + k * 20, 568]], NP.e, 2, tu); crossN(c, 1360, 560, 40 * tu, tu * (1 - uu(t, K[3] - .4, .4)), 8); } const iu = uu(t, K[3] - .3, .6); if (iu > 0) G(c, 1360, 640, 160, col(NP.c), .15 * iu);
  }, ['notice', 'past', 'teeth', 'indifference'], .03],
  ['a', (c, t, T, K) => { // a pendulum that nobody pushes loses its swing
    const d = Math.exp(-t * .5); pend(c, 960, 200, 420, .6 * d * Math.sin(T * 1.6), 1, NP.b, 70); crowd(c, 960, 900, 7, 160, 160, NP.e, .6);
  }, [['swing', 1]], .04],
]);
seq('c3_8', [
  [null, (c, t, T, K) => { // two: extinguish it. it's expecting anger, or panic, or defensiveness
    badge(c, '2', 330, 260, uu(t, .1, .4)); const b = pendScene(c, T, .5, { L: 340 }); ['!', '!!', '#'].forEach((s, k) => { const u = uu(t, K[k + 1] - .4, .4, EZ.back); if (u > 0) cmtIcon(c, 560 + k * 400, 760, .7 * u, s, u, NRED); });
  }, ['extinguish', 'anger', 'panic', 'defensiveness'], .03],
  [['something', 0], (c, t, T, K) => { // give it something it can't use: something unexpected, a little absurd
    const b = pendScene(c, T, .5 * (1 - .5 * uu(t, K[0], 2)), { L: 340 }); rig(c, 900, 900, 300, { ...PZ.standS, fac: 1, sr: 1.3, er: .2 }, NP.you); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); const fu = uu(t, K[0] - .4, .5, EZ.back); if (fu > 0) flowerN(c, 1060, 720, .8 * fu, T, NP.b, fu, 3); const au = uu(t, K[1] - .4, .5); if (au > 0) { for (let k = 0; k < 3; k++) { const ph = (t * .6 + k / 3) % 1; G(c, 1060 + k * 20, 560 - ph * 100, 12, col(NP.c), au * (1 - ph)); } }
  }, ['unexpected', 'absurd'], .03],
  ['someone', (c, t, T, K) => { // someone tries to drag you into a fight; you respond with good-natured curiosity; the swing doesn't land; the rhythm breaks
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 1240, 880, 330, { ...PZ.point, fac: -1 }, NRED); const bu = 1 - uu(t, K[1] - .4, 1.0); for (let k = 0; k < 2; k++) bolt(c, [1160, 560 + k * 30], [880, 560 + k * 30], Math.floor(T * 9) + k, NRED, 3, bu * .8);
    rig(c, 700, 880, 330, { ...PZ.think, fac: 1 }, NP.you); const qu = uu(t, K[1] - .4, .4, EZ.back); if (qu > 0) thinkBub(c, 820, 400, 70 * qu, NP.c, qu, () => qN(c, 820, 400, 50, 1));
    const lu = uu(t, K[2] - .3, .5); if (lu > 0) { const P0 = []; for (let x = 360; x <= 1560; x += 6) { const v = (x - 360) / 1200; P0.push([x, 260 + 40 * Math.sin(v * 18) * (v < .5 ? 1 : Math.max(0, 1 - (v - .5) * 6 * uu(t, K[3] - .3, .6)))]); } nl(c, P0, NP.b, 3, lu); }
  }, ['fight', 'curiosity', 'land', 'breaks'], .03],
]);
seq('c3_9', [
  [null, (c, t, T, K) => { // you stop being a battery; all that energy you were leaking is yours again
    const b = pendScene(c, T, .3 * (1 - uu(t, K[0], 1)), { L: 300, x: 1400 }); const uu1 = uu(t, K[0] - .3, .6); batteryN(c, 760, 540, 1.0, lerp(.25, 1, uu(t, K[2] - .5, 1.2, EZ.io)), 1, NP.c); const plug = lerp(0, 160, uu1); nl(c, cr([[940, 540], [1100 + plug, 560 + plug * .3], [b[0] - 20, b[1] + 40]], 8), NP.e, 3, 1 - uu1 * .8);
    if (t < K[0]) flowP(c, cr([[940, 540], [1100, 560], b], 8), T, 4, NP.c, .5, 7, 1); const yu = uu(t, K[2] - .3, .8); if (yu > 0) G(c, 760, 540, 260, col(NP.c), .2 * yu);
  }, ['battery', 'leaking', 'yours'], .04],
]);

// ---------------- IV. FRAILING ----------------
seq('c11_1', [
  [null, (c, t, T, K) => { // your energy also leaks into other people. Zeland gives it a strange name: Frailing.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 960, 880, 360, PZ.standS, NP.you); const lu = uu(t, K[1] - .5, .8); for (let k = 0; k < 4; k++) { const x = [360, 600, 1320, 1560][k]; rig(c, x, 880, 260, { ...PZ.standS, fac: x < 960 ? 1 : -1 }, NP.e, { glow: .4, a: lu }); if (lu > 0) flowP(c, cr([[960, 640], [lerp(960, x, .5), 500], [x, 640]], 8), T, 3, NP.you, .4, 6, lu, k); }
    const cu = uu(t, K[2] - .4, .5); if (cu > 0) bookV(c, 960, 320, .8 * cu, cu, NP.a); note(c, 'FRAILING', 960, 230, { size: 56, k: 'g', u: (t - K[3] + .3) * 1.3 });
  }, ['leaks', ['leaks', 1], 'chapter', 'frailing'], .03],
]);
seq('c11_2', [
  [null, (c, t, T, K) => { // drop the intention to receive; replace it with the intention to give; you'll receive what you gave up
    const ru = uu(t, 0, K[0] + .2); handOpen(c, 620, 560, 1.4, .2, 1, NP.e); for (let k = 0; k < 3; k++) arrowN(c, [620 + (k - 1) * 160, 320], [620 + (k - 1) * 50, 460], NP.e, 3, ru, 14); const xu = uu(t, K[0], .3, EZ.back); if (xu > 0) crossN(c, 620, 480, 140 * xu, xu, 14);
    const gu = uu(t, K[1] - .4, .6); if (gu > 0) { handOpen(c, 1300, 560, 1.4, 1, gu, NP.you); for (let k = 0; k < 3; k++) arrowN(c, [1300 + (k - 1) * 50, 460], [1300 + (k - 1) * 160, 320], NP.c, 4, gu, 16); } const bu = uu(t, K[2] - .4, 1.0, EZ.io); if (bu > 0) { const P = cr([[1300, 300], [1500, 200], [1640, 400], [1500, 600], [1360, 560]], 10); don(c, P, bu, NP.you, 4, 1); }
  }, [['receive', 0], 'give', ['receive', 1]], .03],
]);
seq('c11_3', [
  [null, (c, t, T, K) => { // a conversation: a job interview, a first date, a sales call
    const I = [(x) => { box(c, x, 640, 200, 14, NP.e, 3, 1); rig(c, x - 120, 760, 160, { ...PZ.sitS, fac: 1 }, NP.you, { glow: .4 }); rig(c, x + 120, 760, 160, { ...PZ.sitS, fac: -1 }, NP.a, { glow: .4 }); }, (x) => { glassN(c, x - 30, 620, .8, 1, NP.c); glassN(c, x + 30, 620, .8, 1, NP.c); box(c, x, 650, 160, 12, NP.e, 3, 1); }, (x) => phoneN(c, x, 600, .5, 1, NP.a)];
    ['interview', 'date', 'call'].forEach((s, k) => { const u = uu(t, K[k + 1] - .4, .4, EZ.back); if (u > 0) { c.save(); c.globalAlpha *= u; I[k](480 + k * 480); c.restore(); } });
  }, ['conversation', 'interview', 'date', 'call'], .03],
  ["we're", (c, t, T, K) => { // we're there to get something: approval, a yes, to look impressive
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 360, { ...PZ.reach, fac: 1 }, NP.you); rig(c, 1260, 880, 360, { ...PZ.standS, fac: -1 }, NP.a); const I = [(x, y) => nl(c, [[x - 20, y], [x - 6, y + 16], [x + 24, y - 18]], NP.c, 6, 1), (x, y) => lab(c, 'YES', x, y, 40, 1, 'g'), (x, y) => crownN(c, x, y + 20, .5, 1, NP.c)];
    I.forEach((f, k) => { const u = uu(t, K[k] - .4, .4, EZ.back), x = 1100 + k * 0, y = 360 + k * 90; if (u > 0) { c.save(); c.globalAlpha *= u; f(lerp(1240, 900, cl((t - K[k]) * .4)), y); c.restore(); } });
  }, ['approval', 'yes', 'impressive'], .03],
  [['and', 0], (c, t, T, K) => { // everyone can feel it: the kind of tension that makes people pull back
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const pu = uu(t, K[2] - .6, 1.2, EZ.io); rig(c, 760, 880, 360, { ...PZ.reach, fac: 1 }, NP.you); rig(c, 1260 + 140 * pu, 880, 360, { ...PZ.standS, fac: -1, tor: -.3 * pu }, NP.a); springN(c, 860, 1160 + 140 * pu, 560, uu(t, K[1] - .5, .6), 1, NRED); const fu = uu(t, K[0] - .4, .5); if (fu > 0) G(c, 1010 + 70 * pu, 560, 200, col(NRED), .12 * fu);
  }, ['feel', 'tension', 'back'], .03],
]);
seq('c11_4', [
  [null, (c, t, T, K) => { // frailing flips the direction of your attention: people are interested in themselves, so be interested in them
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 700, 880, 360, { ...PZ.standS, fac: 1 }, NP.you); rig(c, 1220, 880, 360, { ...PZ.standS, fac: -1 }, NP.a); const fu = uu(t, K[0] - .4, 1.0, EZ.io); const an = lerp(Math.PI, 0, fu); c.save(); c.translate(700, 500); c.rotate(an); arrowN(c, [40, 0], [220, 0], NP.you, 6, 1, 24); c.restore();
    const iu = uu(t, K[2] - .4, .6); if (iu > 0) { G(c, 1220, 600, 220, col(NP.c), .2 * iu); nl(c, cpts(1220, 600, 160, 50, 260), NP.c, 3, iu * .7); }
  }, ['flips', 'themselves', 'them'], .03],
  ['stop', (c, t, T, K) => { // stop inflating your own significance, start raising theirs
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const du = uu(t, K[0] - .4, 1.4, EZ.io); rig(c, 700, 880, 360, PZ.standS, NP.you); nl(c, cpts(700, 360, lerp(110, 30, du), 40, lerp(130, 36, du)), NP.you, 4, 1); nl(c, [[700, 490 - lerp(0, 90, du)], [700, 560]], NP.e, 2, .6);
    const ru = uu(t, K[1] - .4, 1.0); rig(c, 1220, 880, 360, { ...PZ.cheer, fac: -1 }, NP.a, { a: 1 }); frustumN(c, 1220, 160, Math.PI / 2, .2, 720, NP.c, .6 * ru);
  }, ['significance', 'theirs'], .03],
  ['ask', (c, t, T, K) => { // ask the question. remember the detail. let them be the interesting one in the room.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 700, 880, 360, { ...PZ.think, fac: 1 }, NP.you); rig(c, 1220, 880, 360, { ...PZ.point, fac: -1 }, NP.a); const qu = uu(t, K[0] - .3, .4, EZ.back); if (qu > 0) thinkBub(c, 820, 380, 70 * qu, NP.c, qu, () => qN(c, 820, 380, 44, 1)); const du = uu(t, K[1] - .3, .4, EZ.back); if (du > 0) { pageN(c, 560, 560, 90 * du, 70 * du, NP.c, du, 1, -.15); }
    const ru = uu(t, K[2] - .5, .8); if (ru > 0) frustumN(c, 1220, 160, Math.PI / 2, .2, 720, NP.c, .6 * ru);
  }, ['question', 'detail', 'room'], .03],
]);
seq('c11_5', [
  [null, (c, t, T, K) => { // the moment your attention moves to the other person, your own importance starts to fade
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 700, 880, 360, PZ.standS, NP.you); rig(c, 1220, 880, 360, { ...PZ.standS, fac: -1 }, NP.a); const mu = uu(t, K[0] - .8, 1.0, EZ.io); const P = cr([[760, 500], [960, 420], [1160, 500]], 8); comet(c, P, mu, .3, NP.you, 6, 1); gaugeN(c, 700, 300, 90, lerp(.85, .2, uu(t, K[2] - .8, 1.4, EZ.io)), 1);
  }, ['person', 'importance', 'fade'], .03],
  [['you', 0], (c, t, T, K) => { // you stop performing. you get natural. and natural is magnetic.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const pu = uu(t, K[0] - .4, .8); maskN(c, lerp(960, 1300, pu), lerp(400, 820, pu * pu), .35, false, 1 - pu * .5, NP.c); rig(c, 960, 880, 380, pu > .5 ? PZ.standS : { ...PZ.hips }, NP.you);
    const mu = uu(t, K[2] - .4, .8); if (mu > 0) { magnetN(c, 1460, 460, .7 * mu, T, mu); for (let k = 0; k < 3; k++) nl(c, circlePts(1460, 520, 120 + k * 50, 40, -1.2, 1.2), NP.a, 2, mu * .5); }
  }, ['performing', ['natural', 0], 'magnetic'], .03],
]);
seq('c11_6', [
  [null, (c, t, T, K) => { // ten minutes where your only job is to understand the other person: no pitching, no point-scoring
    const mu = uu(t, K[0] - .3, .4); nl(c, cpts(960, 300, 90, 60), NP.a, 5, mu); lit(c, () => { c.fillStyle = `rgba(${col(NP.c)},${.2 * mu})`; c.beginPath(); c.moveTo(960, 300); c.arc(960, 300, 84, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - (t * .05) % 1)); c.fill(); }); note(c, '10 MIN', 960, 430, { size: 34, k: 'g', u: mu * 2 });
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 300, { ...PZ.standS, fac: 1, hd: .1 }, NP.you); rig(c, 1160, 880, 300, { ...PZ.point, fac: -1 }, NP.a); const xu = uu(t, K[2] - .3, .3, EZ.back); if (xu > 0) { graphN(c, 460, 640, 160, 90, v => v, 1, NP.e, 1); crossN(c, 540, 600, 60 * xu, xu, 10); }
  }, ['minutes', 'understand', 'pitching'], .03],
  ['notice', (c, t, T, K) => { // notice how the whole thing relaxes: that's what lowering your importance feels like from the inside
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const ru = uu(t, K[0] - .8, 1.6, EZ.io); rig(c, 760, 880, 300, { ...PZ.standS, fac: 1, sr: -.2 * ru, er: .2 }, NP.you); rig(c, 1160, 880, 300, { ...PZ.standS, fac: -1, sr: -.2 * ru }, NP.a); springN(c, 840, 1080, 560, 1 - ru, 1 - .6 * ru, lerp(0, 1, ru) > .5 ? NP.c : NRED); G(c, 960, 620, 400 * ru, col(NP.c), .1 * ru);
  }, ['relaxes', 'inside'], .03],
]);
seq('c11_7', [
  [null, (c, t, T, K) => { // this isn't a technique for working people
    const pu = uu(t, 0, .6); for (let k = 0; k < 4; k++) nl(c, [[860 + k * 60, 260], [880 + k * 40, 520]], NP.e, 2, pu); nl(c, [[820, 260], [1100, 260]], NP.a, 6, pu); rig(c, 960, 860, 320, { ...PZ.standS, sr: .6 + .2 * Math.sin(T * 2), sl: .6 - .2 * Math.sin(T * 2) }, NP.e, { glow: .4 }); const xu = uu(t, K[1] - .3, .3, EZ.back); if (xu > 0) crossN(c, 960, 500, 220 * xu, xu, 18);
  }, ['technique', 'people'], .04],
  [['if', 0], (c, t, T, K) => { // if it's fake (nodding while running a script) people sense it, and it backfires
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 330, { ...PZ.standS, fac: 1, hd: .15 * Math.sin(T * 5) }, NP.you); const su = uu(t, K[1] - .4, .5); if (su > 0) pageN(c, 620, 620, 100 * su, 130 * su, NRED, su, 1, .2); rig(c, 1200, 880, 330, { ...PZ.standS, fac: -1 }, NP.a);
    const se = uu(t, K[2] - .4, .5); if (se > 0) for (let k = 0; k < 3; k++) nl(c, circlePts(1170, 520, 30 + k * 26, 20, Math.PI - .6, Math.PI + .6), NP.a, 3, se * (1 - k * .25)); const bu = uu(t, K[3] - .3, 1.0, EZ.io); if (bu > 0) { const P = cr([[1000, 560], [1100, 380], [900, 340], [800, 520]], 10); don(c, P, bu, NRED, 4, 1); }
  }, ['fake', 'script', 'sense', 'backfires'], .03],
  [['it', 2], (c, t, T, K) => { // it has to be real interest. not a trick.
    heartN(c, 760, 500, 4, NP.b, 1); G(c, 760, 500, 200, col(NP.b), .2 + .1 * Math.sin(T * 3)); const ru = uu(t, K[0] - .3, .4, EZ.back); if (ru > 0) checkN(c, 760, 760, .14 * ru, ru); const tu = uu(t, K[1] - .4, .4, EZ.back); if (tu > 0) { nl(c, [[1160, 640], [1360, 400]], NP.e, 6, tu); for (let k = 0; k < 5; k++) G(c, 1360 + Math.cos(k * 1.3 + T * 4) * 30, 400 + Math.sin(k * 1.3 + T * 4) * 30, 8, '255,240,200', tu); crossN(c, 1260, 520, 90 * uu(t, K[1], .3), uu(t, K[1], .3), 12); }
  }, ['real', 'trick'], .04],
]);
seq('c11_8', [
  [null, (c, t, T, K) => { // be yourself, and let others be themselves
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const u1 = uu(t, K[0] - .4, .6), u2 = uu(t, K[1] - .4, .6); rig(c, 700, 880, 340, PZ.standS, NP.you); nl(c, cpts(700, 700, 170, 60, 240), NP.you, 3, u1); rig(c, 1220, 880, 340, { ...PZ.wave, fac: -1 }, NP.b); nl(c, cpts(1220, 700, 170, 60, 240), NP.b, 3, u2);
  }, ['yourself', 'themselves'], .04],
  [["don't", 0], (c, t, T, K) => { // don't try to change other people, or change yourself to win their approval
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 560, 880, 300, { ...PZ.pushS, fac: 1 }, NP.you); rig(c, 760, 880, 300 * (1 - .2 * Math.sin(T * 3) * .3), { ...PZ.standS, fac: -1, tor: -.2 }, NP.b); const xu = uu(t, K[0] - .2, .3, EZ.back); if (xu > 0) crossN(c, 660, 560, 140 * xu, xu, 16);
    const yu = uu(t, K[1] - .4, .5); if (yu > 0) { rig(c, 1260, 880, 300 * (1 + .1 * Math.sin(T * 4)), { ...PZ.hips, fac: 1 }, NP.you, { a: yu }); maskN(c, 1260, 520, .3, false, yu, NP.c); } const au = uu(t, K[2] - .2, .3, EZ.back); if (au > 0) crossN(c, 1260, 560, 140 * au, au, 16);
  }, ['people', ['change', 1], 'approval'], .03],
  ['both', (c, t, T, K) => { // both are inner intention pushing on the world
    sph2(c, 1060, 560, 200, T, NP.a, 1); for (let k = 0; k < 3; k++) arrowN(c, [520, 440 + k * 120], [820, 470 + k * 90], NRED, 6, uu(t, k * .2, .4), 24); rig(c, 420, 880, 300, { ...PZ.pushS, fac: 1 }, NP.you); note(c, 'INNER INTENTION', 960, 230, { size: 44, k: 'r', u: (t - K[0] + .3) * 1.3 });
  }, ['inner', 'world'], .04],
  [['let', 1], (c, t, T, K) => { // let people be who they are, and watch how differently they treat you
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (let k = 0; k < 4; k++) rig(c, 1000 + k * 170, 880, 280, [PZ.wave, PZ.cheer, PZ.hips, PZ.point][k], [NP.b, NP.c, NP.a, NP.d][k], { glow: .5 }); rig(c, 560, 880, 320, PZ.standS, NP.you); const tu = uu(t, K[1] - .5, .8); if (tu > 0) for (let k = 0; k < 4; k++) heartN(c, 1000 + k * 170, 500 - 40 * tu, 1.2 * tu, NP.b, tu);
  }, [['are', 1], 'treat'], .03],
]);
seq('c11_9', [
  [null, (c, t, T, K) => { // the world handing back whatever you put out: not an accident. Zeland has a name for that too.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 560, 880, 320, { ...PZ.standS, fac: 1, sr: 1.2, er: .2 }, NP.you); nl(c, [[1400, 300], [1400, 880]], NP.a, 8, 1); const ph = (t * .5) % 1, x = ph < .5 ? lerp(700, 1390, ph * 2) : lerp(1390, 700, ph * 2 - 1); G(c, x, 600 - Math.sin(Math.PI * ph * 2) * 120, 30, col(NP.c), 1);
    const nu = uu(t, K[2] - .5, .8); if (nu > 0) mirrorN(c, 1400, 560, 300 * nu, 460, T, nu, NP.a);
  }, ['handing', 'accident', 'name'], .04],
]);

// ---------------- V. THE MIRROR ----------------
seq('c4_1', [
  [null, (c, t, T, K) => { // one of the most useful ideas: the world as a dual mirror
    const mu = uu(t, .2, 1.4, EZ.o); mirrorN(c, 960, 520, 420 * mu, 600, T, mu, NP.a, () => rig(c, 960, 820, 300, PZ.stand, NP.you, { a: .6, glow: .6 })); rig(c, 960, 960, 120, PZ.stand, NP.you, { a: mu }); note(c, 'DUAL MIRROR', 960, 920, { size: 44, k: 'g', u: (t - K[2] + .3) * 1.3 });
  }, ['useful', 'world', 'mirror'], .04],
]);
function mirrorPair(c, T, pose, rpose, o = {}) { const { lag = 0, aura = null, x = 760, mx = 1260 } = o; nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, x, 900, 340, { ...pose, fac: 1 }, NP.you); mirrorN(c, mx, 560, 460, 680, T, 1, NP.a, () => { if (aura) G(c, mx, 640, 260, aura, .25); rig(c, mx, 900, 340, { ...(rpose || pose), fac: -1 }, NP.you, { a: .75, glow: .6 }); }); }
seq('c4_2', [
  [null, (c, t, T, K) => { // it doesn't reflect your face; it reflects your attitude
    const au = uu(t, K[1] - .4, .6), z = lerp(1, 1.15, uu(t, 0, 4)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); mirrorN(c, 960, 500, 620, 760, T, 1, NP.a, () => { G(c, 960, 560, 360, col(NP.c), .35 * au); headT(c, 960, 640, 2.2, col(NP.you), 5, .5 * (1 - au)); for (let k = 0; k < 14; k++) { const an = k * TAU / 14 + T * .5; G(c, 960 + Math.cos(an) * 200 * au, 520 + Math.sin(an) * 240 * au, 12, col([NP.c, NP.b, NP.you][k % 3]), au); } heartN(c, 960, 520, 2.4 * au, NP.b, au); }); c.restore();
    solid(c, () => { c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.arc(960, 1030, 170, Math.PI, TAU); c.fill(); }); nl(c, circlePts(960, 1030, 170, 40, Math.PI, TAU), NP.you, 6, 1); nl(c, cpts(960, 860, 60, 40), NP.you, 6, 1); const fu = uu(t, K[0] - .3, .4); if (fu > 0 && au <= 0) crossN(c, 960, 620, 90 * fu, fu, 12);
  }, ['face', 'attitude'], .04],
  [['expect', 0], (c, t, T, K) => { // expect hostility and you keep running into hostile people; expect to be ignored and you keep finding proof
    const iu = uu(t, K[2] - .3, .5); const C = orbit([0, 200, 0], t * .12, .35, 2000, 1000); grid3(c, C, 0, -1200, 1200, -1200, 1200, 200, NP.e, .4, 2); for (let k = 0; k < 6; k++) { const an = k * TAU / 6, p = [Math.cos(an) * 800, 0, Math.sin(an) * 800], b = bb3(C, p); if (!b) continue; const s = b.s * 1.2; mirrorN(c, b.x, b.y - 260 * s, 220 * s, 520 * s, T, b.f, NP.a, () => { G(c, b.x, b.y - 200 * s, 160 * s, col(iu > 0 ? NP.e : NRED), .4); rig(c, b.x, b.y, 300 * s, iu > .5 ? { ...PZ.standS, fac: 1 } : { ...PZ.point, fac: -1 }, iu > .5 ? NP.e : NRED, { a: uu(t, K[1] - .4 + k * .1, .4) * .8, glow: .4 }); }); }
    const yb = bb3(C, [0, 0, 0]); if (yb) rig(c, yb.x, yb.y, 300 * yb.s * 1.2, { ...PZ.hips, fac: 1 }, NP.you);
    const pu = uu(t, K[3] - .3, .4, EZ.back); if (pu > 0) checkN(c, 1600, 260, .1 * pu, pu);
  }, ['hostility', 'hostile', 'ignored', 'proof'], .03],
  ['decide', (c, t, T, K) => { // decide life is a struggle and the mirror does what mirrors do: it agrees
    nl(c, [[160, 900], [1000, 560]], NP.e, 4, .7); boulderN(c, 600, 700, 60, 1); rig(c, 500, 790, 240, { ...PZ.pushS, fac: 1, tor: .4 }, NP.you); mirrorN(c, 1360, 560, 460, 680, T, 1, NP.a, () => { nl(c, [[1590, 900], [1130, 600]], NP.e, 4, .7); boulderN(c, 1300, 720, 60, .8); rig(c, 1400, 800, 240, { ...PZ.pushS, fac: -1, tor: .4 }, NP.you, { a: .7, glow: .5 }); });
    const au = uu(t, K[1] - .3, .4, EZ.back); if (au > 0) checkN(c, 1360, 260, .12 * au, au);
  }, ['struggle', 'agrees'], .04],
]);
seq('c4_3', [
  [null, (c, t, T, K) => { // but this mirror has a quirk: it reflects with a delay
    const r = (Math.sin(t * 1.4) + 1) / 2, rl = (Math.sin((t - 1.0) * 1.4) + 1) / 2; const P = { ...PZ.standS, sr: lerp(0, 2.6, r), er: 0 }, RP = { ...PZ.standS, sr: lerp(0, 2.6, t > 1 ? rl : 0), er: 0 }; mirrorPair(c, T, P, RP); const du = uu(t, K[1] - .4, .5); if (du > 0) hourglassN(c, 1000, 300, .5 * du, T, du, NP.c);
  }, ['quirk', 'delay'], .04],
]);
seq('c4_4', [
  [null, (c, t, T, K) => { // something bad happens; you react: of course, this always happens to me
    const bu = uu(t, K[0] - .4, .5); cloudN(c, 760, 360, 90 * bu, T, 0, bu, NP.e, 4); if (bu > 0) for (let k = 0; k < 8; k++) { const ph = (t * 1.2 + k / 8) % 1; nl(c, [[700 + k * 16, 420 + ph * 200], [696 + k * 16, 440 + ph * 200]], NP.a, 2, bu * (1 - ph)); }
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 760, 900, 360, t > K[1] - .3 ? { ...PZ.slump, fac: 1 } : PZ.standS, NP.you); const ru = uu(t, K[1] - .3, .4, EZ.back); if (ru > 0) { cmtN(c, 1160, 520, 1.2 * ru, ru, NP.e, 0); for (let k = 0; k < 3; k++) nl(c, [[1060, 500 + k * 30], [1060 + 160 + (k % 2) * 40, 500 + k * 30]], NP.a, 3, ru * .8); const au = uu(t, K[2] - .4, .4); if (au > 0) lab(c, '∞', 1360, 560, 60, au, 'r'); }
  }, ['happens', 'react', 'me'], .03],
  [['and', 1], (c, t, T, K) => { // a while later, the mirror hands you back exactly that
    const lu = uu(t, K[0] - .6, 1.6, EZ.io); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 760, 900, 340, { ...PZ.slump, fac: 1 }, NP.you); mirrorN(c, 1260, 560, 460, 680, T, 1, NP.a, () => { cloudN(c, 1260, 360, 120 * lu, T, 0, lu, NP.e, 5); rig(c, 1260, 900, 340, lu > .5 ? { ...PZ.slump, fac: -1 } : { ...PZ.standS, fac: -1 }, NP.you, { a: .75, glow: .6 }); }); hourglassN(c, 1000, 300, .4, T, 1 - lu, NP.c);
  }, ['later', ['back', 0], ['that', 0]], .03],
  ['so', (c, t, T, K) => { // so you react again, harder: glaring at a reflection and getting angry that it's glaring back
    const ru = uu(t, K[0] - .3, .5), hu = uu(t, K[1] - .3, .6), rl = uu(t, K[3] - .6, .6); nl(c, [[960, 180], [960, 900]], NP.a, 6, 1); G(c, 960, 540, 300, col(NP.a), .06); const lean = 30 * hu; headT(c, 640 + lean, 760, 3.0, col(NP.you), 5, 1); headT(c, 1280 - lean, 760, 3.0, col(NP.you), 5, .7, -1);
    if (ru > 0) for (let k = 0; k < 2; k++) bolt(c, [780 + lean, 470 + k * 30], [930, 480 + k * 20], Math.floor(T * 9) + k, NRED, 3, ru * .8); if (rl > 0) { for (let k = 0; k < 2; k++) bolt(c, [1140 - lean, 470 + k * 30], [990, 480 + k * 20], Math.floor(T * 9) + k + 3, NRED, 3, rl * .8); G(c, 1280, 520, 260, col(NRED), .12 * rl); } G(c, 640, 520, 260, col(NRED), .1 * ru);
  }, [['react', 1], 'harder', ['glaring', 0], ['glaring', 1]], .03],
]);
seq('c4_5', [
  [null, (c, t, T, K) => { // the mirror just states the facts; the move isn't to argue with it
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 640, 900, 340, t > K[1] - .3 ? { ...PZ.point, fac: 1 } : { ...PZ.standS, fac: 1 }, NP.you); c.save(); c.transform(1, -.12, 0, 1, 0, 150); mirrorN(c, 1260, 560, 420, 660, T, 1, NP.a, () => { for (let k = 0; k < 5; k++) { const u = uu(t, .3 + k * .3, .3); nl(c, [[1150, 380 + k * 70], [1162, 394 + k * 70], [1186, 366 + k * 70]], NP.c, 4, u); nl(c, [[1210, 380 + k * 70], [1380, 380 + k * 70]], NP.e, 3, u * .8); } }); c.restore();
    const au = uu(t, K[1] - .1, .3, EZ.back); if (au > 0) { for (let k = 0; k < 2; k++) bolt(c, [760, 560 + k * 30], [1000, 520 + k * 30], Math.floor(T * 9) + k, NRED, 3, au * .7); crossN(c, 880, 420, 70 * au, au, 12); }
  }, ['facts', 'argue'], .04],
  ['that', (c, t, T, K) => { // that reflection was set in motion a while ago
    mirrorPair(c, T, PZ.standS, PZ.slump); const mu = uu(t, K[0] - .5, 1.4, EZ.io); const P = cr([[260, 280], [700, 220], [1100, 260], [1260, 420]], 10); don(c, P, mu, NP.e, 3, .8); G(c, 260, 280, 30, col(NP.d), mu); note(c, 'A WHILE AGO', 330, 360 - 60, { size: 30, u: (t - K[1]) * 1.4 });
  }, ['motion', 'ago'], .04],
  [['the', 3], (c, t, T, K) => { // change the image you're holding up, and give the glass time to catch up
    const iu = uu(t, K[0] - .4, .6), cu = uu(t, K[2] - 2.0, 2.4, EZ.io); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 760, 900, 340, { ...PZ.standS, fac: 1, sr: 1.6, er: .3, sl: 1.5, el: .4 }, NP.you); box(c, 920, 480, 140 * iu, 110 * iu, NP.c, 4, iu); if (iu > 0) sunN2(c, 920, 480, 20 * iu, T, iu);
    mirrorN(c, 1300, 560, 460, 680, T, 1, NP.a, () => { cloudN(c, 1300, 360, 120, T, 0, 1 - cu, NP.e, 5); sunN2(c, 1300, 340, 50, T, cu); rig(c, 1300, 900, 340, { ...PZ.standS, fac: -1 }, NP.you, { a: .75, glow: .6 }); }); hourglassN(c, 1060, 760, .35, T, 1, NP.c);
  }, ['image', 'time', 'catch'], .03],
]);
seq('c4_6', [
  [null, (c, t, T, K) => { // most people try it for a day, see nothing change, and decide it doesn't work
    box(c, 600, 480, 200, 220, NP.a, 4, 1); nl(c, [[500, 420], [700, 420]], NP.a, 3, 1); lab(c, '1', 600, 520, 90, 1, 'w'); mirrorN(c, 1300, 560, 400, 600, T, .7, NP.a, () => cloudN(c, 1300, 400, 100, T, 0, 1, NP.e, 5)); const wu = uu(t, K[2] - .5, 1.0, EZ.io); rig(c, lerp(900, 380, wu), 900, 300, wu > 0 && wu < 1 ? walkP(wu * 10, { fac: -1 }) : PZ.shrug, NP.you); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5);
  }, ['day', 'nothing', 'work'], .04],
  ['but', (c, t, T, K) => { // but in this model, the delay is the whole point
    hourglassN(c, 960, 520, 1.3, T, 1, NP.c); note(c, 'DELAY', 960, 860, { size: 50, k: 'g', u: (t - K[0] + .3) * 1.3 }); const pu = uu(t, K[1] - .3, .5); if (pu > 0) G(c, 960, 520, 300, col(NP.c), .12 * pu);
  }, ['delay', 'point'], .04],
  [["you're", 0], (c, t, T, K) => { // you're not flipping a switch; you're changing the image and waiting for the reflection
    const su = uu(t, K[0] - .3, .3, EZ.back); box(c, 460, 400, 90, 140, NP.e, 4, 1); nl(c, [[460, 400], [460 + 20, 360]], NP.e, 6, 1); if (su > 0) crossN(c, 460, 400, 80 * su, su, 12); const ru = uu(t, K[2] - 2.5, 3.0, EZ.io);
    mirrorN(c, 1260, 560, 460, 680, T, 1, NP.a, () => { G(c, 1260, 560, 300 * ru, col(NP.c), .3 * ru); sunN2(c, 1260, 380, 46, T, ru); rig(c, 1260, 900, 340, { ...PZ.standS, fac: -1 }, NP.you, { a: .75, glow: .6 }); }); rig(c, 800, 900, 340, { ...PZ.standS, fac: 1, sr: 1.6, er: .3, sl: 1.5, el: .4 }, NP.you); box(c, 960, 480, 140, 110, NP.c, 4, 1); sunN2(c, 960, 480, 20, T, 1); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5);
  }, ['switch', 'image', 'reflection'], .03],
]);
