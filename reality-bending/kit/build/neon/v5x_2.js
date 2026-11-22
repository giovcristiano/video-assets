// V5 — chapters VIII–XI (The Arrow, Your Now Is Late, The Missing T, Time From Two Photons)
// ---------------- local devices ----------------
function tmArrow(c, x0, x1, y, u, c0 = NP.c, a = 1, w = 8) { use('tmArrow'); if (a <= 0 || u <= 0) return; const xe = lerp(x0, x1, u); nl(c, [[x0, y], [xe, y]], c0, w, a); nl(c, [[xe - 50, y - 40], [xe, y], [xe - 50, y + 40]], c0, w, a); G(c, xe, y, 60, col(c0), .4 * a); }
function tmParts(c, x, y, w, h, mix, T, a = 1, n = 64, seed = 5, c0 = NP.a) { use('tmParts'); if (a <= 0) return; const R = rng(seed), cols = 8; for (let k = 0; k < n; k++) { const gx = x - w / 2 + ((k % cols) + .5) * w / cols * .5 + w * .02, gy = y - h / 2 + (Math.floor(k / cols) + .5) * h / (n / cols) * .5 + h * .02, rx = x - w / 2 + R() * w, ry = y - h / 2 + R() * h, j = mix * 10;
  G(c, lerp(gx, rx, mix) + j * Math.sin(T * 1.7 + k), lerp(gy, ry, mix) + j * Math.cos(T * 1.3 + k * 2), 7, col(k % 5 ? c0 : NP.c), a); } }
function tmHand(c, x, y, s, a = 1, c0 = NP.a) { use('tmHand'); if (a <= 0) return; nl(c, cr([[x - 40 * s, y + 50 * s], [x - 44 * s, y - 10 * s], [x - 30 * s, y - 60 * s], [x - 18 * s, y - 10 * s], [x - 10 * s, y - 80 * s], [x + 2 * s, y - 10 * s], [x + 12 * s, y - 76 * s], [x + 22 * s, y - 8 * s], [x + 34 * s, y - 56 * s], [x + 42 * s, y], [x + 40 * s, y + 50 * s]], 4), c0, 4, a); }
function tmScreen(c, x, y, w, h, a = 1, c0 = NP.e) { box(c, x, y, w, h, c0, 4, a); nl(c, [[x - 40, y + h / 2], [x - 60, y + h / 2 + 50], [x + 60, y + h / 2 + 50], [x + 40, y + h / 2]], c0, 3, a); }
function tmRing(c, x, y, r, a = 1, c0 = NP.a) { nl(c, cpts(x, y, r, 40), c0, 6, a); G(c, x, y, r * 1.6, col(c0), .25 * a); }
function tmFlash(c, x, y, r, a = 1) { if (a <= 0) return; G(c, x, y, r * 3, '255,255,255', .5 * a); G(c, x, y, r, '255,255,255', a); nl(c, cpts(x, y, r * 1.2, 24), WHT, 3, a); }

// ---------------- VIII. THE ARROW ----------------
seq('t8_1', [
  [null, (c, t, T, K) => { // the basic laws of physics barely care which way time runs
    nl(c, [[960, 260], [960, 860]], NP.e, 2, .5 * uu(t, K[0] - .4, .6)); const lu = uu(t, K[0] - .4, .8); for (const sg of [-1, 1]) { const cx = 960 + sg * 380; sunN2(c, cx, 540, 34, T, lu); nl(c, cpts(cx, 540, 200, 72, 90), NP.e, 2, lu * .6); const an = sg * T * 1.1; G(c, cx + Math.cos(an) * 200, 540 + Math.sin(an) * 90, 18, col(sg > 0 ? NP.a : NP.b), lu); comet(c, Array.from({ length: 30 }, (_, j) => { const b = an - sg * j * .05; return [cx + Math.cos(b) * 200, 540 + Math.sin(b) * 90]; }).reverse(), 1, .6, sg > 0 ? NP.a : NP.b, 3, lu * .7); }
    const cu = uu(t, K[1] - .4, .6); if (cu > 0) { arrowN(c, [860, 820], [600, 820], NP.b, 4, cu, 20); arrowN(c, [1060, 820], [1320, 820], NP.a, 4, cu, 20); } const ru = uu(t, K[2] - .3, .5, EZ.back); if (ru > 0) lab(c, '=', 960, 560, 90, ru, 'g');
  }, ['laws', 'care', 'runs'], .03],
  ['film', (c, t, T, K) => { // film two billiard balls colliding, play it backwards, and nothing looks wrong
    tmScreen(c, 960, 500, 900, 480, 1, NP.e); const bu = uu(t, K[1] - 1.4, 2.6, EZ.lin), back = uu(t, K[2] - .1, .3); const u = back > 0 ? 1 - uu(t, K[2], 2.2, EZ.lin) : bu; c.save(); c.beginPath(); c.rect(510, 260, 900, 480); c.clip(); tmBalls(c, 640, 1280, 520, u, uu(t, K[0] - .4, .5)); c.restore();
    G(c, 560, 300, 14, back > 0 ? col(NP.b) : col(NRED), .9 * (.6 + .4 * Math.sin(T * 6))); if (back > 0) { nl(c, [[1360, 300], [1320, 280], [1320, 320], [1360, 300]], NP.b, 3, back); nl(c, [[1330, 300], [1290, 280], [1290, 320], [1330, 300]], NP.b, 3, back); }
    const wu = uu(t, K[3] - .3, .5, EZ.back); if (wu > 0) checkN(c, 1500, 300, .15 * wu, wu);
  }, ['billiard', 'colliding', 'backwards', 'wrong'], .03],
  ['so', (c, t, T, K) => { // so why does everything in your life only go one way?
    nl(c, [[200, 820], [1720, 820]], NP.e, 3, .5); const lu = uu(t, K[0] - .4, 1); const st = [[420, .55], [760, .8], [1100, 1], [1440, .95]]; st.forEach(([x, s], k) => { const u = cl(lu * 2.5 - k * .4); if (k === 3) caneFig(c, x, 820, 260 * s, NP.you, u * .8); else rig(c, x, 820, 260 * s, walkP(T * 2.4 + k), NP.you, { a: u * .8 }); });
    tmArrow(c, 300, 1620, 520, uu(t, K[1] - .5, 1.2, EZ.io), NP.c, 1, 6); const qu = uu(t, K[1] + .3, .5, EZ.back); if (qu > 0) qN(c, 960, 340, 50 * qu, qu);
  }, ['life', ['way', 1]], .04],
]);
seq('t8_2', [
  [null, (c, t, T, K) => { // the answer most physicists give is entropy; disorder
    const mu = uu(t, K[1] - .5, 2.4, EZ.io); box(c, 960, 540, 640, 440, NP.e, 4, 1); tmParts(c, 960, 540, 600, 400, mu, T, 1, 64, 5, NP.a); note(c, 'ENTROPY', 960, 250, { size: 44, k: 'g', u: (t - K[0] + .3) * 1.3 });
    const gu = uu(t, K[0] - .2, .6); if (gu > 0) meterN(c, 1450, 760, 380, .1 + .8 * mu, NP.c, gu);
  }, ['entropy', 'disorder'], .03],
  ['eggs', (c, t, T, K) => { // eggs break but don't unbreak; ice melts but never un-melts; coffee and milk mix and never separate
    nl(c, [[200, 800], [1720, 800]], NP.e, 3, .5); const s1 = uu(t, K[2] - 1.0, 1.0, EZ.io), s2 = uu(t, K[4] - 1.0, 1.0, EZ.io);
    const ex = s2 > 0 ? lerp(640, 420, s2) : lerp(960, 640, s1), gx = s2 > 0 ? lerp(1180, 860, s2) : lerp(1650, 1180, s1), cx = lerp(1760, 1320, s2);
    tmEgg(c, ex, 640, 1.2 - .3 * s1, uu(t, K[0] - .2, .5, EZ.o), 1); const rb = uu(t, K[1] - .2, .5, EZ.back); if (rb > 0) crossN(c, ex + 110, 460, 24 * rb, rb, 6);
    if (s1 > 0) { tmGlass(c, gx, 620, 1.0, uu(t, K[2] - .2, 2.6), T, s1); const ru = uu(t, K[3] - .2, .5, EZ.back); if (ru > 0) crossN(c, gx + 110, 450, 24 * ru, ru, 6); }
    if (s2 > 0) { tmCup(c, cx, 620, 1.1, uu(t, K[4] - .2, 2.6, EZ.io), T, s2); const su = uu(t, K[5] - .2, .5, EZ.back); if (su > 0) crossN(c, cx + 130, 450, 24 * su, su, 6); }
  }, ['break', 'unbreak', 'melts', 'unmelts', 'coffee', 'separate'], .03],
  ['there', (c, t, T, K) => { // vastly more messy arrangements than tidy ones, so things drift towards mess
    const tu = uu(t, K[1] - .5, .6); box(c, 420, 540, 200, 200, NP.c, 4, .3 + .7 * tu); tmParts(c, 420, 540, 180, 180, 0, T, 1, 16, 2, NP.c); note(c, 'TIDY', 420, 700, { size: 28, k: 'g', u: tu * 2 });
    const mu = uu(t, K[0] - .4, 2.4); for (let k = 0; k < 40; k++) { const u = cl(mu * 3 - k * .06); if (u <= 0) continue; const x = 760 + (k % 8) * 120, y = 330 + Math.floor(k / 8) * 100; box(c, x, y, 96, 80, NP.e, 2, u * .7); tmParts(c, x, y, 86, 70, 1, T, u, 9, k + 10, NP.a); }
    const du = uu(t, K[2] - .5, 2.2, EZ.io); const bx = lerp(420, 1180, du), by = lerp(540, 540, du) - 60 * Math.sin(Math.PI * du); G(c, bx, by, 60, col(NP.you), .6); G(c, bx, by, 16, WHT, 1);
  }, ['messy', 'tidy', 'drift'], .03],
]);
seq('t8_3', [
  [null, (c, t, T, K) => { // that only works if the universe started out extremely tidy: very low entropy, right at the beginning
    const C = orbit([0, 330, 0], .3 + t * .05, .22, 1750, 1000), gu = uu(t, K[0] - .5, 1.4, EZ.io); const P = []; for (let k = 0; k <= 40; k++) { const r = 20 + 560 * Math.pow(k / 40, .7) * gu; P.push(r); }
    for (let k = 0; k <= 40; k += 4) nl3(c, C, circ3([0, k / 40 * 900, 0], P[k], 48, 'xz'), NP.e, 2, .5 * gu); for (const an of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) nl3(c, C, P.map((r, k) => [Math.cos(an) * r, k / 40 * 900, Math.sin(an) * r]), NP.a, 3, .8 * gu);
    const R = rng(3); for (let k = 0; k < 110; k++) { const h = R(), y = h * 860 * gu, r = P[Math.round(h * 40)] * R() * .9, an = R() * TAU, tidy = 1 - h, b = bb3(C, [Math.cos(an) * r * (1 - tidy * .8), y, Math.sin(an) * r * (1 - tidy * .8)]); if (b) G(c, b.x, b.y, 8, col(h < .2 ? NP.c : NP.a), .8 * gu * b.f); }
    const b0 = bb3(C, [0, 0, 0]); if (b0) { const bu = uu(t, K[3] - .5, .6); G(c, b0.x, b0.y, 120 + 60 * bu, col(NP.c), .3 + .4 * bu); G(c, b0.x, b0.y, 24, WHT, 1); } note(c, 'LOW ENTROPY', 960, 880, { size: 32, k: 'g', u: (t - K[2] + .3) * 1.4 });
  }, ['universe', 'tidy', 'entropy', 'beginning'], .03],
  [['the', 2], (c, t, T, K) => { // the philosopher David Albert named that assumption in 2000: the past hypothesis
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 620, 860, 320, PZ.think, NP.d, { glow: .4 }); bookV(c, 780, 600, .6, uu(t, 0, .6), NP.d); note(c, 'DAVID ALBERT', 620, 380, { size: 30, u: (t - K[0] + .3) * 1.4 }); note(c, '2000', 1240, 300, { size: 40, k: 'g', u: (t - K[1] + .3) * 1.4 });
    const hu = uu(t, K[2] - .6, .8, EZ.back); if (hu > 0) { box(c, 1240, 560, 520 * hu, 150 * hu, NP.c, 4, hu); lab(c, 'PAST HYPOTHESIS', 1240, 574, 40, hu, 'g'); G(c, 1240, 560, 300, col(NP.c), .1 * hu); }
  }, ['albert', '2000', 'hypothesis'], .03],
  ['almost', (c, t, T, K) => { // almost everything that gives time a direction traces back to it
    const O = [960, 820]; G(c, O[0], O[1], 120, col(NP.c), .5); G(c, O[0], O[1], 24, WHT, 1); const items = [[420, 300, (x, y, a) => tmEgg(c, x, y, .8, 1, a)], [760, 250, (x, y, a) => tmClock(c, x, y, 50, T, 1, a, NP.a)], [1160, 250, (x, y, a) => headT(c, x, y + 40, .7, col(NP.you), 4, a)], [1500, 300, (x, y, a) => tmGlass(c, x, y, .7, .8, T, a)]];
    const du = uu(t, K[0] - .4, .8), tu = uu(t, K[1] - .5, 1.6); items.forEach(([x, y, f], k) => { const u = cl(du * 2 - k * .25); f(x, y, u); if (tu > 0) { const P = cr([[x, y + 90], [lerp(x, O[0], .5), lerp(y, O[1], .6) - 40], O], 6); don(c, P, cl(tu * 1.5 - k * .1), NP.c, 3, .8); flowP(c, P, T + k, 4, NP.c, -.25, 6, tu); } });
  }, ['direction', 'traces'], .03],
]);
seq('t8_4', [
  [null, (c, t, T, K) => { // and this might be why it feels like time flows
    headT(c, 960, 560, 2.2, col(NP.you), 5, uu(t, 0, .6)); const fu = uu(t, K[1] - .8, 1.2); for (let k = 0; k < 3; k++) { const P = []; for (let x = 300; x <= 1620; x += 20) P.push([x, 480 + k * 40 + 22 * Math.sin(x * .008 + T * 1.5 + k)]); nl(c, P, [NP.c, NP.a, NP.e][k], 3, fu * (.5 + .2 * k)); flowP(c, P, T + k, 10, [NP.c, NP.a, NP.e][k], .12, 7, fu); } G(c, 960, 500, 220, col(NP.c), .15 * uu(t, K[0] - .4, .6));
  }, ['feels', 'flows'], .04],
  ['memories', (c, t, T, K) => { // memories are records; records can only form in the direction where entropy goes up
    nl(c, [[200, 800], [1720, 800]], NP.e, 3, .5); const wu = uu(t, K[1] - .6, 4.5, EZ.lin), x = lerp(360, 1300, wu); rig(c, x, 800, 240, walkP(t * 3), NP.you, { glow: .5 });
    for (let k = 0; k < 16; k++) { const fx = 360 + k * 60; if (fx > x - 30) break; nl(c, cpts(fx, 812 + (k % 2) * 14, 12, 16, 5), NP.a, 3, .8); }
    const ru = uu(t, K[0] - .3, .5, EZ.back); if (ru > 0) { box(c, 520, 380, 220, 160, NP.a, 3, ru); for (let k = 0; k < 4; k++) nl(c, [[440, 340 + k * 26], [600, 340 + k * 26]], NP.a, 2, ru * .7); } const eu = uu(t, K[2] - .4, .6); if (eu > 0) meterN(c, 1530, 700, 380, .2 + .7 * uu(t, K[3] - .8, 1.2), NP.c, eu); if (eu > 0) arrowN(c, [1620, 640], [1620, 360], NP.c, 3, uu(t, K[3] - .5, .6), 16);
  }, ['records', ['records', 1], 'entropy', 'up'], .03],
  ['you', (c, t, T, K) => { // you remember the past and not the future, because the past is the low-entropy end
    nl(c, [[300, 640], [1620, 640]], NP.e, 3, .6); headT(c, 960, 520, 1.2, col(NP.you), 4, 1); const mu = uu(t, K[0] - .4, 1.2); don(c, cr([[880, 470], [700, 400], [420, 600]], 6), mu, NP.c, 3, .9); if (mu > 0) flowP(c, cr([[420, 600], [700, 400], [880, 470]], 6), T, 5, NP.c, .3, 6, mu);
    const fu = uu(t, K[1] - .4, .6); if (fu > 0) { c.save(); c.setLineDash([8, 12]); nl(c, cr([[1040, 470], [1220, 400], [1500, 600]], 6), NP.d, 3, fu * .7); c.restore(); crossN(c, 1300, 420, 30 * fu, fu, 6); }
    const lu = uu(t, K[2] - .4, .6); tmParts(c, 420, 680, 160, 90, 0, T, .5 + .5 * lu, 16, 4, NP.c); tmParts(c, 1500, 680, 160, 90, 1, T, .6, 16, 8, NP.d); if (lu > 0) { G(c, 420, 680, 160, col(NP.c), .3 * lu); note(c, 'LOW ENTROPY', 420, 800, { size: 28, k: 'g', u: lu * 2 }); }
  }, ['remember', 'future', 'lowentropy'], .03],
  [['the', 5], (c, t, T, K) => { // the arrow isn't built into time; it's built into the mess
    nl(c, [[260, 700], [1660, 700]], NP.e, 3, .5); lab(c, 'TIME', 1600, 750, 24, .7, 's'); const du = uu(t, K[1] - .4, 1, EZ.io), mu = uu(t, K[2] - 1.0, 1.4, EZ.io);
    if (mu <= 0) { tmArrow(c, 360, 1560, 700, 1, NP.c, 1 - du * .8, 8); if (du > 0) emit(c, T, { seed: 4, n: 30, x: 960, y: 700, t0: T - t + K[1] - .4, period: 99, life: 1.4, sp: 160, spread: TAU, r: 6, c0: NP.c, burst: true, bx: 1000 }); }
    else { const R = rng(9); for (let k = 0; k < 70; k++) { const sx = 300 + R() * 1320, sy = 300 + R() * 360, ax = lerp(360, 1500, k / 70), ay = 460 + (k % 3 - 1) * 8; G(c, lerp(sx, ax, mu), lerp(sy, ay, mu), 7, col(k % 4 ? NP.a : NP.c), .9); } tmArrow(c, 360, 1560, 460, mu, NP.a, mu, 8); note(c, 'MESS', 960, 340, { size: 34, k: 'g', u: (t - K[2]) * 1.6 }); }
  }, ['arrow', ['time', 1], 'mess'], .03],
]);

// ---------------- IX. YOUR NOW IS LATE ----------------
seq('t9_1', [
  [null, (c, t, T, K) => { // even the now you feel isn't really now
    nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); rig(c, 960, 840, 320, PZ.standS, NP.you, { glow: 1 }); const nu = uu(t, 0, .6), lu = uu(t, K[0] - .6, 1.2, EZ.io);
    box(c, 960 + 90 * lu, 360, 220, 90, NP.c, 4, nu); lab(c, 'NOW', 960 + 90 * lu, 376, 44, nu, 'g'); if (lu > 0) { c.save(); c.setLineDash([8, 10]); box(c, 960, 360, 220, 90, NP.e, 2, lu * .6); c.restore(); arrowN(c, [860, 440], [1040, 440], NP.e, 3, lu, 14); }
  }, [['now', 1]], .04],
  ['light', (c, t, T, K) => { // light from the world takes time to reach your eyes, and your brain takes longer to process it
    sunN2(c, 360, 420, 60, T, 1); nl(c, [[200, 860], [1720, 860]], NP.e, 3, .4); const eu = uu(t, K[0] - .8, .6); for (let k = 0; k < 5; k++) { const ph = ((t * .6 + k / 5) % 1); G(c, lerp(440, 900, ph), lerp(460, 520, ph), 12, col(NP.c), .9 * eu); }
    eyeN(c, 960, 520, .7, T, { a: uu(t, 0, .6), look: [-1, 0] }); const bu = uu(t, K[1] - .4, .6); brainN(c, 1420, 500, .8, T, bu, NP.b, uu(t, K[2] - .4, .8)); if (bu > 0) { nerve(c, cr([[1040, 520], [1180, 600], [1330, 520]], 6), T, NP.a, bu, .18, 3); }
  }, ['eyes', 'brain', 'process'], .03],
  ['every', (c, t, T, K) => { // every signal arrives a little late, and the different senses arrive at different speeds
    const lanes = [[380, (x, y, a) => eyeN(c, x, y, .35, T, { a, look: [1, 0] }), .55], [540, (x, y, a) => earN(c, x, y, .5, a, NP.a), .4], [700, (x, y, a) => tmHand(c, x, y, .9, a, NP.a), .3]]; const fx = 1460;
    nl(c, [[fx, 300], [fx, 780]], NP.b, 4, .8); brainN(c, 1580, 540, .5, T, 1, NP.b, .5); const su = uu(t, K[0] - .4, .6), du = uu(t, K[2] - .4, .6);
    lanes.forEach(([y, f, sp], k) => { f(380, y, 1); nl(c, [[470, y], [fx - 20, y]], NP.e, 2, .5); if (su > 0) { const v = du > 0 ? sp : .45; const ph = ((t * v + k * .3) % 1); G(c, lerp(480, fx, ph), y, 16, col(NP.c), su); G(c, lerp(480, fx, ph) - 30, y, 10, col(NP.c), su * .4); } });
    note(c, 'LATE', fx, 260, { size: 30, k: 'r', u: (t - K[1] + .3) * 1.4 });
  }, ['signal', 'late', 'senses', 'speeds'], .03],
]);
seq('t9_2', [
  [null, (c, t, T, K) => { // so the brain waits
    brainN(c, 960, 500, 1.4, T, 1, NP.b, .4); const wu = uu(t, K[0] - .3, .6); hourglassN(c, 1360, 520, .8, t * .4, wu, NP.a); for (let k = 0; k < 6; k++) { const ph = (t * .5 + k / 6) % 1; G(c, lerp(420, 760, Math.min(ph * 1.4, 1)), 420 + k * 40, 10, col(NP.c), .8 * (1 - wu * .3)); }
  }, ['waits'], .04],
  ['in', (c, t, T, K) => { // in 2000, neuroscientists David Eagleman and Terrence Sejnowski showed it with a simple illusion
    tmScreen(c, 960, 480, 560, 340, 1, NP.e); nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 520, 860, 300, { ...PZ.point, fac: 1 }, NP.a, { a: uu(t, K[1] - .4, .6) }); rig(c, 1400, 860, 300, { ...PZ.think, fac: -1 }, NP.d, { a: uu(t, K[2] - .4, .6) });
    note(c, '2000', 960, 230, { size: 40, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'EAGLEMAN', 520, 440, { size: 26, u: (t - K[1]) * 1.4 }); note(c, 'SEJNOWSKI', 1400, 440, { size: 26, u: (t - K[2]) * 1.4 });
    const iu = uu(t, K[3] - .4, .6); if (iu > 0) { const x = lerp(760, 1160, (t * .3) % 1); tmRing(c, x, 480, 40, iu, NP.a); if (((t * .3) % 1) > .45 && ((t * .3) % 1) < .5) tmFlash(c, x, 420, 16, iu); }
  }, ['2000', 'eagleman', 'sejnowski', 'illusion'], .03],
  [['a', 1], (c, t, T, K) => { // a flash appears next to a moving ring, and people see the flash lagging behind the ring
    tmScreen(c, 960, 460, 1100, 480, 1, NP.e); const mu = uu(t, K[1] - .8, 4.4, EZ.lin), x = lerp(560, 1360, mu); tmRing(c, x, 500, 46, 1, NP.a); const fl = uu(t, K[0] - .1, .3) * (1 - uu(t, K[0] + .25, .3)); tmFlash(c, lerp(560, 1360, uu(K[0], K[1] - .8, 4.4, EZ.lin)), 420, 18, fl);
    const pu = uu(t, K[2] - .3, .6); if (pu > 0) { const lag = x - 110; tmFlash(c, lag, 420, 16, pu * (.6 + .4 * Math.sin(T * 5))); nl(c, [[lag, 380], [lag, 330], [x, 330], [x, 380]], NP.b, 2, pu * .8); }
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .4); for (let k = 0; k < 3; k++) rig(c, 760 + k * 200, 860, 150, PZ.lookUpS, NP.d, { a: .6 }); const bu = uu(t, K[3] - .4, .6); if (bu > 0) note(c, 'BEHIND', x - 110, 290, { size: 26, k: 'p', u: bu * 2 });
  }, ['flash', 'moving', ['flash', 1], 'behind'], .03],
]);
seq('t9_3', [
  [null, (c, t, T, K) => { // by changing what the ring did after the flash, the brain was still collecting information for ~80 ms afterwards
    nl(c, [[300, 760], [1620, 760]], NP.e, 3, .7); const fx = 700; nl(c, [[fx, 740], [fx, 780]], WHT, 4, 1); tmFlash(c, fx, 700, 12, uu(t, K[1] - .3, .4));
    const cu = uu(t, K[0] - .3, 2.5, EZ.io); const P = []; for (let k = 0; k <= 40; k++) { const v = k / 40, x = 400 + v * 1100, y = x < fx ? 420 : 420 - (x - fx) * .3 * cu; P.push([x, y]); } nl(c, P, NP.a, 4, .9); tmRing(c, ptAt(P, (t * .25) % 1)[0], ptAt(P, (t * .25) % 1)[1], 30, 1, NP.a);
    const ku = uu(t, K[2] - .4, 2.0, EZ.lin); if (ku > 0) { const ex = lerp(fx, fx + 320, ku); lit(c, () => { c.globalAlpha = .12; c.fillStyle = `rgba(${col(NP.b)},1)`; c.fillRect(fx, 600, ex - fx, 140); }); for (let k = 0; k < 6; k++) { const ph = (t * .6 + k / 6) % 1; G(c, lerp(fx, ex, ph), 640 + k * 18, 8, col(NP.b), .9); } brainN(c, 1400, 600, .5, T, ku, NP.b, 1); }
    const mu = uu(t, K[3] - .3, .5); if (mu > 0) { nl(c, [[fx, 820], [fx, 840], [fx + 320, 840], [fx + 320, 820]], NP.c, 3, mu); note(c, '≈80 ms', fx + 160, 890, { size: 32, k: 'g', u: mu * 2 }); }
  }, ['changing', 'flash', 'collecting', 'eighty'], .03],
  ['then', (c, t, T, K) => { // then deciding what you saw at the moment of the flash; they called it postdiction
    nl(c, [[300, 760], [1620, 760]], NP.e, 3, .7); const fx = 700, bx = 1020; nl(c, [[fx, 740], [fx, 780]], WHT, 4, 1); nl(c, [[bx, 740], [bx, 780]], NP.b, 4, 1); brainN(c, bx, 520, .7, T, 1, NP.b, 1);
    const du = uu(t, K[0] - .3, 1.4, EZ.io); if (du > 0) { const P = cr([[bx, 640], [(fx + bx) / 2, 560], [fx, 720]], 8); don(c, P, du, NP.c, 5, 1); } const mu = uu(t, K[1] - .2, .5, EZ.back); if (mu > 0) { tmFlash(c, fx, 700, 14, mu); shock(c, t, K[1], fx, 700, NP.c, 160, .6); }
    note(c, 'POSTDICTION', 960, 280, { size: 44, k: 'g', u: (t - K[2] + .3) * 1.3 });
  }, ['deciding', 'moment', 'postdiction'], .03],
]);
seq('t9_4', [
  [null, (c, t, T, K) => { // your present moment is an edited replay, assembled a fraction of a second after the fact and stamped as now
    const au = uu(t, K[1] - .6, 1.4, EZ.io); const P = [[-1, NP.a], [0, NP.b], [1, NP.d]]; P.forEach(([k, c0], i) => { const x = 960 + k * lerp(330, 210, au), y = 520 + (i - 1) * 60 * (1 - au); box(c, x, y, 200, 150, c0, 4, uu(t, K[0] - .5 + i * .2, .5)); rig(c, x, y + 50, 90, walkP(1 + i), NP.you, { a: uu(t, K[0] - .5 + i * .2, .5) * .8 }); });
    if (au > .5) { box(c, 960, 520, 650, 170, NP.c, 3, (au - .5) * 2); } const su = uu(t, K[3] - .2, .4, EZ.back); if (su > 0) stampN(c, 'NOW', 1240, 380, 1.0 * (2 - su), -.12, su, 'g');
    const fu = uu(t, K[2] - .4, .6); if (fu > 0) { nl(c, [[560, 800], [1360, 800]], NP.e, 3, fu); G(c, 700, 800, 18, WHT, fu); G(c, 1220, 800, 18, col(NP.c), fu); arrowN(c, [720, 840], [1200, 840], NP.c, 3, fu, 14); }
  }, ['edited', 'assembled', 'fact', 'stamped'], .03],
  ["it's", (c, t, T, K) => { // not a window onto the universe's present; your brain's best summary of the very recent past
    const wu = uu(t, K[0] - .4, .6) * (1 - uu(t, K[2] - .8, .6)); if (wu > 0) { windowN(c, 960, 500, 520, 400, T, wu); c.save(); c.beginPath(); c.rect(700, 300, 520, 400); c.clip(); galaxyN(c, 960, 500, 120, T, wu); c.restore(); crossN(c, 960, 500, 70 * uu(t, K[1] - .2, .5), wu * uu(t, K[1] - .2, .5), 8); }
    const bu = uu(t, K[2] - .5, .8); if (bu > 0) { brainN(c, 760, 520, 1.0, T, bu, NP.b, .6); box(c, 1260, 500, 340, 240, NP.c, 4, bu); rig(c, 1260, 590, 140, walkP(1.6), NP.you, { a: bu * .8 }); nl(c, [[900, 520], [1080, 500]], NP.c, 3, bu * .7); note(c, 'RECENT PAST', 1260, 690, { size: 26, k: 'g', u: (t - K[3] + .3) * 1.4 }); }
  }, ['window', "universe's", 'summary', 'past'], .03],
]);

// ---------------- X. THE MISSING T ----------------
seq('t10_1', [
  [null, (c, t, T, K) => { // in the 1960s, John Wheeler and Bryce DeWitt tried to apply quantum mechanics to the entire universe at once
    note(c, '1960s', 960, 230, { size: 40, k: 'g', u: (t - K[1] + .3) * 1.4 }); nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 420, 860, 300, PZ.point, NP.a, { a: uu(t, K[2] - .4, .6) }); rig(c, 1500, 860, 300, { ...PZ.point, fac: -1 }, NP.d, { a: uu(t, K[3] - .4, .6) });
    note(c, 'WHEELER', 420, 470, { size: 26, u: (t - K[2]) * 1.4 }); note(c, 'DEWITT', 1500, 470, { size: 26, u: (t - K[3]) * 1.4 }); const uu2 = uu(t, K[3] - .2, 1.2, EZ.back); if (uu2 > 0) sph2(c, 960, 540, 170 * uu2, T, NP.a, uu2, 8);
    const wu = uu(t, K[4] - 1.2, 1.6); if (wu > 0) for (let k = 0; k < 3; k++) { const P = []; for (let j = 0; j <= 80; j++) { const an = j / 80 * TAU, r = 240 + k * 30 + 18 * Math.sin(an * 8 + T * 3 + k); P.push([960 + Math.cos(an) * r, 540 + Math.sin(an) * r * .9]); } don(c, P, wu, [NP.c, NP.b, NP.d][k], 2, .7, 0); }
  }, ['weirder', '1960s', 'wheeler', 'dewitt', 'universe'], .03],
  [['the', 2], (c, t, T, K) => { // the equation, published by DeWitt in 1967, has a strange feature: there's no time in it
    const C = orbit([0, 0, 0], -.4 + t * .08, .1, 1400, 1000); const syms = [['Ĥ', -360], ['Ψ', -150], ['=', 100], ['0', 300]]; syms.forEach(([s, x], k) => { const b = bb3(C, [x, 0, (k % 2) * 80 - 40]); if (b) lab(c, s, b.x, b.y + 40 * b.s * 1.4, 130 * b.s * 1.4, uu(t, k * .2, .6), 'w'); });
    note(c, '1967', 960, 230, { size: 40, k: 'g', u: (t - K[2] + .3) * 1.4 }); const su = uu(t, K[3] - .3, 3.0, EZ.io); if (su > 0) { const x = lerp(400, 1500, su); lit(c, () => { c.globalAlpha = .1; c.fillStyle = `rgba(${col(NP.c)},1)`; c.fillRect(x - 30, 330, 60, 420); }); nl(c, [[x, 330], [x, 750]], NP.c, 3, .8); }
    const tu = uu(t, K[4] - .3, .6, EZ.back); if (tu > 0) { lab(c, 't', 1540, 520, 90, tu * .5, 'g'); crossN(c, 1540, 490, 50 * tu, tu, 8); }
  }, ['equation', ['dewitt', 1], '1967', 'strange', 'time'], .03],
]);
seq('t10_2', [
  [null, (c, t, T, K) => { // every other equation in physics tells you how something changes as time passes
    const cards = [[480, 380, (x, y) => waveN(c, x - 90, x + 90, y, 30, T * 3, NP.a, 1)], [960, 380, (x, y) => { const an = .6 * Math.sin(T * 2.2); nl(c, [[x, y - 70], [x + Math.sin(an) * 110, y - 70 + Math.cos(an) * 110]], NP.a, 3, 1); G(c, x + Math.sin(an) * 110, y - 70 + Math.cos(an) * 110, 18, col(NP.c), 1); }], [1440, 380, (x, y) => { const ph = (T * .6) % 1; G(c, x - 90 + 180 * ph, y + 40 - 120 * 4 * ph * (1 - ph), 14, col(NP.c), 1); nl(c, [[x - 100, y + 50], [x + 100, y + 50]], NP.e, 2, .6); }],
      [720, 700, (x, y) => { tmClock(c, x, y, 60, T, 1, 1, NP.a); }], [1200, 700, (x, y) => { planetN(c, x, y, 30, T, NP.a, 1, 3); const an = T * 1.4; G(c, x + Math.cos(an) * 90, y + Math.sin(an) * 40, 10, col(NP.c), 1); }]];
    cards.forEach(([x, y, f], k) => { const u = uu(t, K[0] - .8 + k * .25, .5, EZ.back); if (u <= 0) return; box(c, x, y, 300, 220, NP.e, 3, u); c.save(); c.globalAlpha *= u; f(x, y); c.restore(); }); const pu = uu(t, K[2] - .4, .6); if (pu > 0) for (const [x, y] of cards) G(c, x + 130, y - 90, 10, col(NP.c), pu * (.6 + .4 * Math.sin(T * 6 + x)));
  }, ['equation', 'changes', 'passes'], .03],
  [['this', 0], (c, t, T, K) => { // this one describes the universe as a whole, and it just sits there: no before, no after
    const su = uu(t, K[1] - .3, .6); sph2(c, 960, 520, 240, (1 - su) * T + su * 0, NP.a, 1, 9, 0); G(c, 960, 520, 300, col(NP.e), .1); if (su > 0) { for (let k = 0; k < 3; k++) nl(c, cpts(960, 520, 270 + k * 6, 80), WHT, 1, su * .2); }
    const bu = uu(t, K[2] - .3, .5), au = uu(t, K[3] - .3, .5); if (bu > 0) { arrowN(c, [620, 860], [380, 860], NP.e, 4, bu, 18); crossN(c, 500, 800, 26 * bu, bu, 6); } if (au > 0) { arrowN(c, [1300, 860], [1540, 860], NP.e, 4, au, 18); crossN(c, 1420, 800, 26 * au, au, 6); }
  }, ['universe', 'sits', ['no', 0], 'after'], .03],
  ['physicists', (c, t, T, K) => { // physicists call this the problem of time, and it's still unsolved
    const pu = uu(t, K[0] - .4, .8); puzzleN(c, 960, 520, 120, [6], 0, pu); note(c, 'PROBLEM OF TIME', 960, 230, { size: 40, k: 'g', u: (t - K[0] + .2) * 1.3 }); const qu = uu(t, K[1] - .3, .6, EZ.back); if (qu > 0) qN(c, 1220 + 6 * Math.sin(T * 2), 560, 50 * qu, qu);
  }, ['problem', 'unsolved'], .04],
]);
seq('t10_3', [
  [null, (c, t, T, K) => { // in 1999 the British physicist Julian Barbour published The End of Time: time doesn't exist at all
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 620, 860, 320, { ...PZ.reachS, fac: 1 }, NP.a, { glow: .4 }); note(c, '1999', 960, 230, { size: 40, k: 'g', u: (t - K[1] + .3) * 1.4 }); note(c, 'BARBOUR', 620, 440, { size: 28, u: (t - K[2] + .3) * 1.4 });
    const bu = uu(t, K[3] - .5, .8, EZ.back); if (bu > 0) { bookV(c, 1100, 560, 1.6 * bu, bu, NP.c); G(c, 1100, 560, 260, col(NP.c), .15 * bu); } const xu = uu(t, K[4] - .3, .5, EZ.back); if (xu > 0) { tmClock(c, 1440, 380, 60, 0, 1, xu, NP.a); crossN(c, 1440, 380, 60 * xu, xu, 8); }
  }, ['literally', '1999', 'barbour', 'published', 'exist'], .03],
  ['only', (c, t, T, K) => { // only a vast collection of nows, each one complete, none flowing into the next
    const C = orbit([0, 0, 0], T * .06, .25, 2400, 1000), R = rng(12), cu = uu(t, K[0] - .5, 2.4); for (let k = 0; k < 40; k++) { const p = [(R() - .5) * 2400, (R() - .5) * 900, (R() - .5) * 1400], ph = R() * 6, u = cl(cu * 2 - k * .03); if (u <= 0) continue; const b = bb3(C, p); if (!b) continue; const s = b.s * 1.3;
      box(c, b.x, b.y, 150 * s, 100 * s, k === 17 ? NP.c : NP.e, 2, u * b.f); rig(c, b.x, b.y + 40 * s, 70 * s, walkP(ph), NP.you, { a: u * b.f * .8 }); }
    const nu = uu(t, K[2] - .3, .6); if (nu > 0) { arrowN(c, [800, 820], [1100, 820], NP.e, 4, nu, 18); crossN(c, 950, 820, 30 * nu, nu, 6); } note(c, 'NOWS', 960, 230, { size: 40, k: 'g', u: (t - K[0] + .3) * 1.4 });
  }, ['collection', 'complete', 'flowing'], .03],
]);
seq('t10_4', [
  [null, (c, t, T, K) => { // Carlo Rovelli argues something subtler in The Order of Time
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 760, 860, 320, PZ.think, NP.d, { glow: .4 }); note(c, 'ROVELLI', 760, 440, { size: 28, k: 'p', u: (t - K[0] + .3) * 1.4 }); const bu = uu(t, K[1] - .5, .8, EZ.back); if (bu > 0) bookV(c, 1180, 600, 1.2 * bu, bu, NP.d);
  }, ['rovelli', 'order'], .04],
  [['time', 1], (c, t, T, K) => { // time isn't a basic ingredient of the universe; it emerges
    const items = [(x, y, a) => atomN(c, x, y, 50, T, NP.a, a), (x, y, a) => protonN(c, x, y, 40, T, a), (x, y, a) => photonN(c, [x - 50, y], [x + 50, y], (T * .5) % 1, a, NP.c), (x, y, a) => moleculeN(c, x, y, .5, T, a)];
    nl(c, [[460, 760], [1460, 760]], NP.e, 4, .8); items.forEach((f, k) => { const x = 580 + k * 250; box(c, x, 640, 180, 220, NP.e, 3, .7); f(x, 620, uu(t, k * .3, .5)); });
    const iu = uu(t, K[0] - .5, .8); if (iu > 0) { const x = 580 + 4 * 250; c.save(); c.setLineDash([8, 10]); box(c, x - 60, 640, 180, 220, NP.d, 3, iu * .6); c.restore(); tmClock(c, x - 60, 620, 54, 0, 1, iu * (1 - uu(t, K[1] - .5, .6)) * .5, NP.d); }
    const eu = uu(t, K[1] - .4, 1.2, EZ.o); if (eu > 0) { tmClock(c, 960, lerp(560, 300, eu), 70, T, 1, eu, NP.c); G(c, 960, lerp(560, 300, eu), 160, col(NP.c), .25 * eu); }
  }, ['ingredient', 'emerges'], .03],
  [['the', 3], (c, t, T, K) => { // the way temperature emerges from moving molecules
    box(c, 860, 540, 600, 420, NP.e, 4, 1); const mu = uu(t, K[1] - .8, 1.2); const R = rng(2); for (let k = 0; k < 26; k++) { const vx = (R() - .5) * 600, vy = (R() - .5) * 600, ph = R(); let x = 570 + ((ph * 540 + vx * T * .5 * (.3 + mu)) % 540 + 540) % 540, y = 340 + ((ph * 380 + vy * T * .5 * (.3 + mu)) % 380 + 380) % 380; G(c, x, y, 10, col(k % 3 ? NP.a : NP.b), 1); }
    thermoN(c, 1360, 560, 1.2, .2 + .7 * uu(t, K[0] - .4, 2.2), uu(t, K[0] - .4, .6));
  }, ['temperature', 'molecules'], .03],
  [['in', 1], (c, t, T, K) => { // in 1994 he and Alain Connes proposed the flow of time comes from heat and statistics: the thermal time hypothesis
    note(c, '1994', 760, 230, { size: 40, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'CONNES', 1160, 230, { size: 28, u: (t - K[1] + .3) * 1.4 }); const hu = uu(t, K[2] - .4, .6), su = uu(t, K[3] - .4, .6), tu = uu(t, K[4] - .4, 1.2);
    if (hu > 0) fireN(c, 600, 640, 1.0, T, hu); if (su > 0) { graphN(c, 1180, 720, 300, 220, v => Math.exp(-Math.pow((v - .5) / .16, 2) / 2), su, NP.a, su); }
    if (tu > 0) { for (const [x0, y0] of [[600, 520], [1330, 520]]) don(c, cr([[x0, y0], [lerp(x0, 960, .5), 420], [960, 380]], 6), tu, NP.c, 3, .8); tmClock(c, 960, 340, 50, T, 1, tu, NP.c); note(c, 'THERMAL TIME', 960, 860, { size: 34, k: 'g', u: tu * 2 }); }
  }, ['1994', 'connes', 'heat', 'statistics', 'thermal'], .03],
]);

// ---------------- XI. TIME FROM TWO PHOTONS ----------------
seq('t11_1', [
  [null, (c, t, T, K) => { // so how could a frozen universe ever look like it's moving?
    const fu = uu(t, K[0] - .3, .6); sph2(c, 960, 520, 220, 0, NP.e, 1, 9, 0); nl(c, cpts(960, 520, 240, 80), NP.a, 3, fu * .7); for (let k = 0; k < 12; k++) { const an = k * TAU / 12; nl(c, [[960 + Math.cos(an) * 250, 520 + Math.sin(an) * 250], [960 + Math.cos(an) * 290, 520 + Math.sin(an) * 290]], NP.a, 3, fu * .7); nl(c, [[960 + Math.cos(an + .2) * 270, 520 + Math.sin(an + .2) * 270], [960 + Math.cos(an) * 290, 520 + Math.sin(an) * 290]], NP.a, 2, fu * .5); }
    const mu = uu(t, K[1] - .3, .5, EZ.back); if (mu > 0) qN(c, 1360, 380, 50 * mu, mu);
  }, ['frozen', 'moving'], .04],
  ['in', (c, t, T, K) => { // in 1983, Don Page and William Wootters came up with an answer
    chalkboard(c, 960, 500, 800, 380, uu(t, 0, .5)); nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 420, 860, 300, { ...PZ.point, fac: 1 }, NP.a, { a: uu(t, K[1] - .4, .6) }); rig(c, 1500, 860, 300, { ...PZ.think, fac: -1 }, NP.d, { a: uu(t, K[2] - .4, .6) });
    note(c, '1983', 960, 230, { size: 40, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'PAGE', 420, 440, { size: 26, u: (t - K[1]) * 1.4 }); note(c, 'WOOTTERS', 1500, 440, { size: 26, u: (t - K[2]) * 1.4 });
    const au = uu(t, K[3] - .4, .8); if (au > 0) { bulbN(c, 960, 520, 1.0, au, NP.c); G(c, 960, 500, 200, col(NP.c), .25 * au); } else { const lu = uu(t, 1, 3); tmPhotons(c, [820, 500], [1100, 500], T, lu * .8); }
  }, ['1983', 'page', 'wootters', 'answer'], .03],
  ['if', (c, t, T, K) => { // if part of the universe is entangled with the rest, then from the inside, things change
    const eu = uu(t, K[0] - .4, .8), iu = uu(t, K[1] - .4, .8), cu = uu(t, K[2] - .5, .6); nl(c, cpts(960, 520, 330, 90), NP.d, 4, 1); G(c, 960, 520, 360, col(NP.d), .08);
    tmClock(c, 760, 520, 60, T * cu, 1, 1, NP.c); if (eu > 0) { const P = []; for (let k = 0; k <= 50; k++) { const v = k / 50; P.push([lerp(830, 1150, v), 520 + 16 * Math.sin(v * 20 - T * 5) * Math.sin(Math.PI * v)]); } nl(c, P, NP.b, 3, eu); } sph2(c, 1150, 520, 90, T * cu, NP.a, 1, 7);
    if (iu > 0) { rig(c, 760, 700, 110, PZ.lookUpS, NP.you, { a: iu, glow: .6 }); frustumN(c, 790, 640, -.2, .3, 400, NP.c, iu * .5); } if (cu > 0) for (let k = 0; k < 4; k++) { const ph = (t * .5 + k / 4) % 1; G(c, 1150 + Math.cos(ph * TAU) * 130, 520 + Math.sin(ph * TAU) * 60, 9, col(NP.c), cu); }
  }, ['entangled', 'inside', 'change'], .03],
  ['only', (c, t, T, K) => { // only from the outside does the whole thing stand still
    const zu = uu(t, 0, 1.6, EZ.io), s = lerp(1, .55, zu), su = uu(t, K[1] - .3, .6); c.save(); c.translate(960, 520); c.scale(s, s); c.translate(-960, -520); nl(c, cpts(960, 520, 330, 90), NP.d, 4, 1); tmClock(c, 760, 520, 60, T * (1 - su), 1, 1, NP.c); sph2(c, 1150, 520, 90, T * (1 - su), NP.a, 1, 7); c.restore();
    const ou = uu(t, K[0] - .4, .6); eyeN(c, 1500, 360, .8, T, { a: ou, look: [-1, .5] }); if (ou > 0) frustumN(c, 1420, 400, Math.PI * .8, .25, 380, NP.a, ou * .35); if (su > 0) { for (let k = 0; k < 2; k++) nl(c, cpts(960, 520, 200 + k * 8, 80), WHT, 1, su * .25); }
  }, ['outside', 'still'], .04],
]);
seq('t11_2', [
  [null, (c, t, T, K) => { // in 2013, a team in Turin built a tiny version of it
    const C = orbit([0, 0, 0], -.5 + t * .05, .45, 1700, 1000); grid3(c, C, 0, -700, 700, -400, 400, 100, NP.e, .35, 2); const parts = [[-500, 0], [-200, -150], [100, 0], [100, 250], [450, 150]]; parts.forEach(([x, z], k) => { const u = uu(t, k * .3, .6); box3(c, C, [x, 40, z], [80, 80, 80], k ? NP.a : NRED, 3, u); });
    const lu = uu(t, 1, 1.5); const P = parts.map(([x, z]) => [x, 40, z]); for (let k = 0; k < P.length - 1; k++) if (k !== 2) nl3(c, C, [P[k], P[k + 1]], NRED, 2, lu * .8); nl3(c, C, [P[2], P[4]], NRED, 2, lu * .8);
    note(c, '2013', 760, 230, { size: 40, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'TURIN', 1160, 230, { size: 30, u: (t - K[1] + .3) * 1.4 });
  }, ['2013', 'turin', 'tiny'], .03],
  ['two', (c, t, T, K) => { // two entangled photons; one acted as a clock for the other
    tmPhotons(c, [680, 520], [1240, 520], T, uu(t, K[0] - .5, .8)); const cu = uu(t, K[1] - .4, .6, EZ.back); if (cu > 0) { tmClock(c, 680, 520, 60 * cu, T * 2, 1, cu, NP.c); note(c, 'CLOCK', 680, 680, { size: 28, k: 'g', u: cu * 2 }); }
  }, ['entangled', 'clock'], .04],
]);
seq('t11_3', [
  [null, (c, t, T, K) => { // measured from the inside, using one photon as the clock, the other photon changed over time
    const iu = uu(t, K[0] - .4, .6); tmPhotons(c, [640, 560], [1280, 560], T, 1); tmClock(c, 640, 560, 56, T * 2, 1, 1, NP.c); rig(c, 640, 470, 90, PZ.lookUpS, NP.you, { a: iu, glow: .8 }); if (iu > 0) frustumN(c, 680, 440, 0, .18, 560, NP.c, iu * .4);
    const cu = uu(t, K[2] - .4, .6); const an = T * 2 * (cu > 0 ? 1 : 0); arrowN(c, [1280 - Math.cos(an) * 70, 560 - Math.sin(an) * 70], [1280 + Math.cos(an) * 70, 560 + Math.sin(an) * 70], NP.b, 4, 1, 16); if (cu > 0) nl(c, cpts(1280, 560, 90, 40), NP.b, 2, cu * .5);
  }, ['inside', 'clock', 'changed'], .03],
  [['measured', 1], (c, t, T, K) => { // measured from the outside, looking at both photons together, nothing changed at all
    const zu = uu(t, 0, 1.2, EZ.io), s = lerp(1, .6, zu); c.save(); c.translate(960, 560); c.scale(s, s); c.translate(-960, -560); tmPhotons(c, [640, 560], [1280, 560], T, 1); tmClock(c, 640, 560, 56, T * 2, 1, 1, NP.c); const an = T * 2; arrowN(c, [1280 - Math.cos(an) * 70, 560 - Math.sin(an) * 70], [1280 + Math.cos(an) * 70, 560 + Math.sin(an) * 70], NP.b, 4, 1, 16); c.restore();
    const bu = uu(t, K[1] - .4, .6); box(c, 960, 560, 560, 260, NP.a, 3, bu); rig(c, 1560, 860, 280, { ...PZ.standS, fac: -1 }, NP.a, { a: uu(t, K[0] - .4, .6) });
    const nu = uu(t, K[2] - .4, .8); if (nu > 0) { box(c, 960, 820, 360, 90, NP.e, 3, nu); nl(c, [[800, 820], [1120, 820]], NP.c, 4, nu); note(c, 'NO CHANGE', 960, 900, { size: 26, k: 'g', u: nu * 2 }); }
  }, ['outside', 'both', 'nothing'], .03],
]);
seq('t11_4', [
  [null, (c, t, T, K) => { // two photons aren't a universe, and the team said so; an illustration, not proof
    const pu = uu(t, 0, .6); tmPhotons(c, [440, 400], [680, 400], T, pu * (1 - uu(t, K[2] - .6, .6) * .7)); const uu2 = uu(t, K[0] - .4, .8); sph2(c, 1300, 420, 160, T, NP.a, uu2, 8); if (uu2 > 0) lab(c, '≠', 960, 430, 90, uu2, 'r');
    const su = uu(t, K[1] - .4, .6); if (su > 0) { nl(c, [[200, 860], [1720, 860]], NP.e, 3, su * .5); for (let k = 0; k < 3; k++) rig(c, 760 + k * 120, 860, 170, k === 1 ? PZ.point : PZ.standS, NP.a, { a: su }); }
    const iu = uu(t, K[2] - .4, .6); if (iu > 0) { box(c, 560, 640, 260, 190, NP.c, 4, iu); nl(c, [[460, 660], [520, 600], [580, 640], [660, 580]], NP.c, 3, iu); nl(c, [[500, 735], [460, 800], [620, 735], [660, 800]], NP.e, 3, iu); } const ru = uu(t, K[3] - .3, .5, EZ.back); if (ru > 0) { box(c, 1360, 640, 220, 170, NP.e, 3, ru * .6); crossN(c, 1360, 640, 60 * ru, ru, 8); }
  }, ['universe', 'said', 'illustration', 'proof'], .03],
  ['but', (c, t, T, K) => { // it showed the idea isn't just maths on paper: time can come out of a system that, viewed as a whole, doesn't change
    const pu = uu(t, K[1] - .5, .6), lu = uu(t, K[1] + .2, 1.6, EZ.io); pageN(c, 600, 560, 300, 380, NP.e, pu * (1 - lu * .5), 1, -.04); for (let k = 0; k < 6; k++) lab(c, ['Ψ', '⊗', '∑', 'Ĥ', '=', '0'][k], 520 + (k % 3) * 80, 470 + Math.floor(k / 3) * 120 - lu * 160, 50, uu(t, K[0] - .4, .6) * (1 - lu), 'w');
    if (lu > 0) { const C = orbit([0, 0, 0], T * .3, .35, 2000, 1000); c.save(); c.translate(-360, -60); sphere3(c, C, [0, 0, 0], 160 * lu, NP.c, lu, 6, T * .4, 2.4); c.restore(); }
    const su = uu(t, K[2] - .4, .8); if (su > 0) { box(c, 1300, 540, 420, 340, NP.a, 4, su); tmClock(c, 1300, 540, 90, T, 1, su, NP.c); const wu = uu(t, K[3] - .3, .6); if (wu > 0) { lit(c, () => { c.globalAlpha = .06 * wu; c.fillStyle = `rgba(${col(NP.a)},1)`; c.fillRect(1090, 370, 420, 340); }); note(c, 'STILL', 1300, 790, { size: 28, u: wu * 2 }); } }
  }, ['maths', 'paper', 'system', 'whole'], .03],
]);
