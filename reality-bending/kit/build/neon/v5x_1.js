// V5 "Time Doesn't Actually Exist" — chapters IV–VII (No Universal Now, The Block, The Letter, Gödel's Gift)
// ---------------- local devices ----------------
function tmEnv(c, x, y, s, a = 1, c0 = NP.c, rot = 0) { use('tmEnv'); if (a <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); box(c, 0, 0, 150 * s, 96 * s, c0, 4, a); nl(c, [[-75 * s, -48 * s], [0, 6 * s], [75 * s, -48 * s]], c0, 3, a); G(c, 0, 6 * s, 30 * s, col(c0), .4 * a); c.restore(); }
function tmGift(c, x, y, s, op, a = 1, c0 = NP.b) { use('tmGift'); if (a <= 0) return; const w = 150 * s, h = 120 * s, ly = y - h - op * 70 * s, lr = -op * .5; box(c, x, y - h / 2, w, h, c0, 4, a); nl(c, [[x, y], [x, y - h]], NP.c, 3, a); c.save(); c.translate(x - w / 2, ly); c.rotate(lr); box(c, w / 2, -14 * s, w + 16 * s, 28 * s, c0, 4, a); nl(c, [[w / 2, 0], [w / 2, -28 * s]], NP.c, 3, a); nl(c, cr([[w / 2, -28 * s], [w / 2 - 34 * s, -58 * s], [w / 2 - 40 * s, -30 * s], [w / 2, -28 * s], [w / 2 + 40 * s, -30 * s], [w / 2 + 34 * s, -58 * s], [w / 2, -28 * s]], 4), NP.c, 3, a); c.restore(); if (op > 0) G(c, x, y - h, 120 * s * op, col(NP.c), .35 * a * op); }
function tmCal(c, x, y, s, label, a = 1, flip = 0, c0 = NP.a) { use('tmCal'); if (a <= 0) return; box(c, x, y, 220 * s, 220 * s, c0, 4, a); nl(c, [[x - 110 * s, y - 60 * s], [x + 110 * s, y - 60 * s]], c0, 3, a); for (const sg of [-1, 1]) nl(c, [[x + sg * 55 * s, y - 130 * s], [x + sg * 55 * s, y - 90 * s]], c0, 5, a);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) { const on = r * 7 + k < flip * 28; G(c, x - 84 * s + k * 28 * s, y - 28 * s + r * 34 * s, on ? 9 * s : 6 * s, col(on ? NP.c : NP.e), a * (on ? .95 : .4)); } lab(c, label, x, y - 74 * s, 26 * s, a, 'g'); }
// a Gödel universe: light cones tip over as you go out from the axis until their future side points round the circle
function tmGodel(c, C, T, a = 1, n = 10, R0 = 520) { use('tmGodel'); if (a <= 0) return; for (let ring = 1; ring <= 3; ring++) { const R = R0 * ring / 3; nl3(c, C, circ3([0, 0, 0], R, 64, 'xz'), NP.e, 2, a * .4);
  for (let k = 0; k < n; k++) { const an = k * TAU / n + T * .05 * (4 - ring), p = [Math.cos(an) * R, 0, Math.sin(an) * R], tip = ring / 3 * 1.2, tg = [-Math.sin(an), 0, Math.cos(an)], sd = [Math.cos(an), 0, Math.sin(an)];
    const ax = [tg[0] * Math.sin(tip), Math.cos(tip), tg[2] * Math.sin(tip)], e2 = [tg[0] * Math.cos(tip), -Math.sin(tip), tg[2] * Math.cos(tip)], L = 120, r = 50, top = [p[0] + ax[0] * L, p[1] + ax[1] * L, p[2] + ax[2] * L];
    const rim = []; for (let j = 0; j <= 20; j++) { const b = j / 20 * TAU; rim.push([top[0] + (sd[0] * Math.cos(b) + e2[0] * Math.sin(b)) * r, top[1] + e2[1] * Math.sin(b) * r, top[2] + (sd[2] * Math.cos(b) + e2[2] * Math.sin(b)) * r]); }
    const cc = ring === 3 ? NP.c : NP.a; nl3(c, C, rim, cc, 3, a); for (const j of [0, 5, 10, 15]) nl3(c, C, [p, rim[j]], cc, 2, a * .7); const b = bb3(C, p); if (b) G(c, b.x, b.y, 10, col(cc), a); } } }
function tmStreet(c, C, a = 1, len = 2400) { use('tmStreet'); if (a <= 0) return; grid3(c, C, 0, -len / 2, len / 2, -260, 260, 120, NP.e, .35 * a, 2); for (const z of [-260, 260]) nl3(c, C, [[-len / 2, 0, z], [len / 2, 0, z]], NP.a, 3, .8 * a); for (let k = -4; k <= 4; k++) { const p = [k * 280, 0, -330]; nl3(c, C, [p, [p[0], 300, p[2]], [p[0] + 40, 320, p[2]]], NP.e, 3, a * .8); const b = bb3(C, [p[0] + 40, 310, p[2]]); if (b) G(c, b.x, b.y, 50 * b.s, col(NP.c), .5 * a * b.f); } }
function rig3(c, C, p, h, P, c0, o = {}) { const b = bb3(C, p); if (!b) return; return rig(c, b.x, b.y, h * b.s, P, c0, { ...o, a: (o.a ?? 1) * b.f }); }

// ---------------- IV. NO UNIVERSAL NOW ----------------
seq('t4_1', [
  [null, (c, t, T, K) => { // different clock rates are strange, but here's the part that really breaks Newton
    const ru = uu(t, K[0] - .6, .8); [[560, 1], [760, 1.5], [1160, .6], [1360, 2.1]].forEach(([x, r], k) => tmClock(c, x, 330, 58, T * r, 1, cl(ru * 2 - k * .25), k % 2 ? NP.b : NP.a));
    const bu = uu(t, K[1] - .15, .9, EZ.o), y = 640; if (bu <= 0) { tmNow(c, 960, y, 1300, 0, NP.c, uu(t, 0, .6)); note(c, 'ONE NOW', 960, 590, { size: 30, k: 'g', u: (t - .4) * 1.4 }); }
    else { for (const sg of [-1, 1]) { c.save(); c.translate(960 + sg * 30 * bu, y + 20 * bu); c.rotate(sg * .22 * bu); tmNow(c, sg * 330, 0, 640, 0, NP.c, 1 - .3 * bu); c.restore(); } shock(c, t, K[1], 960, y, NRED, 260, .6); emit(c, T, { seed: 4, n: 20, x: 960, y, t0: K[1] + T - t, period: 99, life: 1.2, sp: 260, spread: Math.PI * 2, g: 300, r: 6, c0: NP.c, burst: true }); }
  }, ['rates', 'breaks'], .03],
  ['in', (c, t, T, K) => { // people moving differently don't just disagree about how much time passes
    nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); const mu = uu(t, K[0] - .4, 4, EZ.lin); const xa = lerp(860, 520, mu), xb = lerp(1060, 1400, mu);
    rig(c, xa, 840, 260, mu > 0 ? walkP(t * 3.2, { fac: -1 }) : PZ.standS, NP.a); rig(c, xb, 840, 260, mu > 0 ? runP(t * 6) : PZ.standS, NP.b);
    tmClock(c, xa, 420, 70, T, 1, uu(t, 0, .6), NP.a); tmClock(c, xb, 420, 70, T * lerp(1, .45, uu(t, K[1] - .3, 1)), 1, uu(t, 0, .6), NP.b); const du = uu(t, K[1] - .3, .4, EZ.back); if (du > 0) lab(c, '≠', 960, 440, 90, du, 'r');
    const pu = uu(t, K[2] - .4, .6); if (pu > 0) for (const [x, c0] of [[xa, NP.a], [xb, NP.b]]) { for (let k = 0; k < 5; k++) G(c, x - 60 + k * 30, 300, 6, col(c0), pu * (Math.sin(T * 4 + k) * .4 + .6)); }
  }, ['moving', 'disagree', 'passes'], .03],
  ['they', (c, t, T, K) => { // they disagree about which distant events are happening at the same time
    tmAxes(c, 760, 860, 1100, 640, uu(t, 0, .6)); const O = [760, 600]; G(c, O[0], O[1], 30, WHT, .9); const tu = uu(t, K[0] - .3, 1.2, EZ.io), an = .2 * tu;
    tmNow(c, O[0], O[1], 1100, 0, NP.c, 1); c.save(); c.translate(O[0], O[1]); c.rotate(-an); tmNow(c, 0, 0, 1100, 0, NP.b, tu); c.restore();
    const ex = 1250, du = uu(t, K[0] - .1, .6); nl(c, [[ex, 860], [ex, 260]], NP.d, 3, du * .7); if (du > 0) { G(c, ex, O[1], 26, col(NP.c), du); G(c, ex, O[1] - Math.tan(an) * (ex - O[0]), 26, col(NP.b), du * tu); }
    const su = uu(t, K[1] - .3, .6); if (su > 0) { c.save(); c.setLineDash([6, 8]); nl(c, [[ex + 40, O[1]], [ex + 40, O[1] - Math.tan(an) * (ex - O[0])]], WHT, 2, su); c.restore(); lab(c, '?', ex + 90, O[1] - 70, 60, su, 'r'); }
  }, ['distant', 'same'], .03],
]);
seq('t4_2', [
  [null, (c, t, T, K) => { // Roger Penrose made it vivid in 1989
    chalkboard(c, 1060, 520, 880, 460, uu(t, 0, .5)); rig(c, 520, 860, 320, { ...PZ.point, fac: 1 }, NP.d); const du = uu(t, K[0] - .3, 1.6);
    nl(c, [[700, 700], [1420, 700]], NP.e, 3, du); nl(c, [[760, 720], [760, 320]], NP.e, 3, du); c.save(); c.translate(760, 560); for (const [r, c0] of [[0, NP.c], [-.18, NP.b]]) { c.save(); c.rotate(r); don(c, [[0, 0], [620, 0]], cl(du * 1.4 - (r ? .4 : 0)), c0, 4, 1); c.restore(); } c.restore();
    note(c, 'PENROSE', 1060, 220, { size: 34, u: (t - K[0] + .2) * 1.4 }); note(c, '1989', 1360, 860, { size: 40, k: 'g', u: (t - K[1] + .2) * 1.4 });
  }, ['penrose', '1989'], .03],
  ['two', (c, t, T, K) => { // two people walk past each other on a street
    const C = orbit([0, 120, 0], -.5 + t * .05, .32, 1700, 1000); tmStreet(c, C, uu(t, 0, .6)); const wu = uu(t, K[0] - .3, 4, EZ.lin), x = lerp(-520, 520, wu);
    rig3(c, C, [x, 0, -60], 240, walkP(t * 3.2), NP.c, { glow: .6 }); rig3(c, C, [-x, 0, 60], 240, walkP(t * 3.2 + 1.3, { fac: -1 }), NP.b, { glow: .6 });
  }, ['walk', 'street'], .03],
  ['one', (c, t, T, K) => { // one strolls towards Andromeda, 2.5 million light-years away; the other walks away from it
    nl(c, [[200, 820], [760, 820]], NP.e, 3, .6); const wu = (t * .25) % 1; rig(c, 470 + 30 * Math.sin(t * .6), 820, 200, walkP(t * 3.2), NP.c, { glow: .6 }); const ou = uu(t, K[3] - .5, .5); rig(c, 400 - 30 * Math.sin(t * .6), 820, 200, walkP(t * 3.2 + 1.3, { fac: -1 }), NP.b, { a: .35 + .65 * ou, glow: ou });
    const gu = uu(t, K[1] - .5, .8); galaxyN(c, 1440, 470, 150 * Math.max(.3, gu), T, gu); G(c, 1440, 470, 200, col(NP.d), .15 * gu); note(c, 'ANDROMEDA', 1440, 690, { size: 28, u: (t - K[1]) * 1.4 });
    const au = uu(t, K[0] - .3, .6); if (au > 0) arrowN(c, [560, 640], [760, 640], NP.c, 4, au, 18); if (ou > 0) arrowN(c, [330, 640], [210, 640], NP.b, 4, ou, 18);
    const mu = uu(t, K[2] - .5, 1.6); if (mu > 0) { c.save(); c.setLineDash([10, 12]); don(c, [[600, 500], [1260, 470]], mu, NP.e, 2, .8, 0); c.restore(); note(c, '2.5 MILLION LY', 930, 440, { size: 30, k: 'g', u: mu * 1.6 - .3 }); }
  }, ['strolling', 'andromeda', 'million', ['other', 1]], .03],
]);
// spacetime diagram used through IV: x = distance to Andromeda, y = time; two walkers' now-lines pivot at the street
function tmAndro(c, t, T, o = {}) { use('tmAndro'); const { a = 1, an = .14, O = [420, 620], ex = 1460, gal = 1, cA = NP.c, cB = NP.b, uA = 1, uB = 1 } = o; arrowN(c, [O[0] - 140, 880], [1600, 880], NP.e, 3, a, 16); arrowN(c, [O[0] - 100, 900], [O[0] - 100, 230], NP.e, 3, a, 16); lab(c, 'TIME', O[0] - 40, 250, 22, a * .7, 's');
  nl(c, [[ex, 880], [ex, 220]], NP.d, 3, a * .8); if (gal) galaxyN(c, ex, 250, 46, T, a * gal); G(c, O[0], O[1], 24, WHT, a); rig(c, O[0] - 40, O[1] + 4, 90, walkP(T * 3), cA, { a: a * uA }); rig(c, O[0] + 40, O[1] + 4, 90, walkP(T * 3 + 1, { fac: -1 }), cB, { a: a * uB });
  const yA = O[1] - Math.tan(an) * (ex - O[0]), yB = O[1] + Math.tan(an) * (ex - O[0]); if (uA > 0) don(c, [[O[0], O[1]], [ex, yA]], uA, cA, 4, a); if (uB > 0) don(c, [[O[0], O[1]], [ex, yB]], uB, cB, 4, a); return { yA, yB }; }
seq('t4_3', [
  [null, (c, t, T, K) => { // work out which events on Andromeda are happening right now for each of them; the answers differ by days
    const { yA, yB } = tmAndro(c, t, T, { a: uu(t, 0, .6), uA: uu(t, K[1] - .5, 1), uB: uu(t, K[1], 1) }); const du = uu(t, K[2] - .4, .6);
    if (du > 0) { for (const [y, c0] of [[yA, NP.c], [yB, NP.b]]) { G(c, 1460, y, 30, col(c0), du); nl(c, cpts(1460, y, 18, 24), c0, 3, du); } nl(c, [[1540, yA], [1560, yA], [1560, yB], [1540, yB]], WHT, 3, du); } note(c, 'DAYS', 1640, (yA + yB) / 2 + 12, { size: 34, k: 'g', u: (t - K[3] + .2) * 1.5 });
  }, ['andromeda', 'now', 'differ', 'days'], .03],
  [['for', 1], (c, t, T, K) => { // for one walker, a fleet over there has already launched
    planetN(c, 1180, 760, 150, T * .3, NP.a, 1, 4); const lu = uu(t, K[1] - 1.2, 2.6, EZ.i); for (let k = 0; k < 3; k++) { const x = 1080 + k * 90, y = lerp(600, 220, cl(lu * 1.3 - k * .15)); tmShips(c, x, y, .8, 1, NP.b); if (lu > 0) emit(c, T, { seed: k + 2, n: 12, x: x - 20, y: y + 20, period: .9, life: .7, sp: 120, ang: Math.PI / 2, spread: .5, r: 6, c0: NP.c, a: .7 }); }
    rig(c, 420, 840, 260, walkP(t * 3), NP.c, { glow: 1 }); const bu = uu(t, K[0] - .4, .8); if (bu > 0) { lit(c, () => { c.globalAlpha = .1 * bu; c.fillStyle = `rgba(${col(NP.c)},1)`; c.beginPath(); c.moveTo(440, 640); c.lineTo(1500, 170); c.lineTo(1500, 690); c.closePath(); c.fill(); }); don(c, [[440, 640], [1500, 440]], bu, NP.c, 4, .8); }
    const cu = uu(t, K[1] - .2, .4, EZ.back); if (cu > 0) checkN(c, 1600, 300, .12 * cu, cu);
  }, ['fleet', 'launched'], .03],
  [['for', 2], (c, t, T, K) => { // for the other, the decision to launch it hasn't been made yet
    const R = 210; nl(c, cpts(1180, 700, R, 60, R * .3), NP.e, 3, .8); for (let k = 0; k < 5; k++) { const an = k / 5 * TAU + .3, x = 1180 + Math.cos(an) * R * 1.1, y = 700 + Math.sin(an) * R * .33; rig(c, x, y + 50, 150, k % 2 ? PZ.think : PZ.hips, NP.a, { a: .9 }); }
    const du = uu(t, K[0] - .4, .7); thinkBub(c, 1180, 380, 90 * du, NP.a, du, () => { tmShips(c, 1150, 380, .6, 1, NP.b); }); const qu = uu(t, K[1] - .4, .5, EZ.back); if (qu > 0) qN(c, 1340, 300, 46 * qu, qu);
    rig(c, 420, 840, 260, walkP(t * 3, { fac: -1 }), NP.b, { glow: 1 }); const bu = uu(t, 0, .8); don(c, [[400, 640], [960, 600]], bu, NP.b, 4, .8);
  }, ['decision', 'yet'], .03],
  [['same', 0], (c, t, T, K) => { // same street, same instant, two different nows
    const C = orbit([0, 200, 0], .4 + t * .06, .25, 2000, 1000); tmStreet(c, C, 1, 1800); rig3(c, C, [-30, 0, -40], 240, walkP(1.2), NP.c, { glow: .8 }); rig3(c, C, [30, 0, 40], 240, walkP(2.6, { fac: -1 }), NP.b, { glow: .8 });
    const iu = uu(t, K[0] - .3, .6); if (iu > 0) { const b = bb3(C, [0, 120, 0]); if (b) { G(c, b.x, b.y, 200 * iu, WHT, .15); nl(c, cpts(b.x, b.y, 160 * iu, 40), WHT, 2, (1 - iu) * .8); } }
    const nu = uu(t, K[1] - .5, 1.2, EZ.io); for (const [sg, c0] of [[1, NP.c], [-1, NP.b]]) { const tl = .22 * sg * nu, P = [[-900, -900 * tl + 120, -500], [900, 900 * tl + 120, -500], [900, 900 * tl + 120, 500], [-900, -900 * tl + 120, 500], [-900, -900 * tl + 120, -500]]; nl3(c, C, P, c0, 3, nu); fill3(c, C, P.slice(0, 4), col(c0), .07 * nu); }
  }, ['instant', 'nows'], .03],
]);
seq('t4_4', [
  [null, (c, t, T, K) => { // neither of them is wrong; no experiment could pick out the true one
    const { yA, yB } = tmAndro(c, t, T, { a: .9, gal: 1 }); const wu = uu(t, K[0] - .3, .5, EZ.back); if (wu > 0) { checkN(c, 1580, yA, .15 * wu, wu); checkN(c, 1580, yB, .15 * wu, wu); }
    const eu = uu(t, K[1] - .4, .6); if (eu > 0) { flaskN(c, 980, 330, .7, T, eu, NP.a); const sw = Math.sin(T * 2.6) * .16; c.save(); c.translate(980, 380); c.rotate(sw); nl(c, [[0, 0], [0, 130]], NP.e, 3, eu); c.restore(); }
    const qu = uu(t, K[2] - .3, .5, EZ.back); if (qu > 0) qN(c, 1150, 300, 50 * qu, qu);
  }, ['wrong', 'experiment', 'true'], .03],
  ['which', (c, t, T, K) => { // the idea of one shared present moment across the whole universe, the thing Newton took for granted, has nothing holding it up
    const C = orbit([0, 0, 0], -.3 + t * .05, .3, 2600, 1000); const R = rng(7); for (let k = 0; k < 14; k++) { const p = [(R() - .5) * 2600, (R() - .5) * 500, (R() - .5) * 1600], b = bb3(C, p); if (b) galaxyN(c, b.x, b.y, 40 * b.s * 2, T + k, .6 * b.f); }
    const su = uu(t, K[0] - .4, 1), fall = uu(t, K[3] - .1, 2.2, EZ.i); const P = (dy, tl) => [[-1300, dy - 1300 * tl, -800], [1300, dy + 1300 * tl, -800], [1300, dy + 1300 * tl, 800], [-1300, dy - 1300 * tl, 800], [-1300, dy - 1300 * tl, -800]];
    if (fall <= 0) { nl3(c, C, P(0, 0), NP.c, 4, su); fill3(c, C, P(0, 0).slice(0, 4), col(NP.c), .08 * su); } else for (let k = -2; k <= 2; k++) { const pp = P(-fall * 400 * (1 + Math.abs(k) * .3) + k * 60 * fall, k * .09 * fall); nl3(c, C, pp, k ? NP.e : NP.c, 3, (1 - fall * .5)); }
    const nu = uu(t, K[2] - .4, .6) * (1 - uu(t, K[3] - .3, .4)); if (nu > 0) { const b = bb3(C, [0, -700, 0]); nl3(c, C, [[0, -700, 0], [0, 0, 0]], NP.a, 6, nu); if (b) tmClock(c, b.x, b.y, 50, T, 1, nu, NP.a); }
  }, ['shared', 'universe', 'newton', 'nothing'], .03],
]);

// ---------------- V. THE BLOCK ----------------
seq('t5_1', [
  [null, (c, t, T, K) => { // 21 September 1908: Hermann Minkowski stood up in Cologne and told a room of scientists...
    const C = orbit([0, 260, 250], -.25 + t * .03, .16, 1250, 1000); stage3(c, C, T, uu(t, 0, .6)); audience3(c, C, T, uu(t, K[2] - .3, .8), uu(t, 0, .8));
    const pu = uu(t, K[1] - .4, .6); const b = bb3(C, [0, 0, 300]); if (b) { tmPodium(c, b.x + 60 * b.s, b.y, b.s * 1.4, pu); rig(c, b.x - 40 * b.s, b.y, 300 * b.s, uu(t, K[3] - .3, .4) > 0 ? PZ.point : PZ.standS, NP.a, { a: pu, glow: .6 }); }
    note(c, '1908', 760, 220, { size: 42, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'COLOGNE', 1160, 220, { size: 30, u: (t - K[2] + .3) * 1.4 });
  }, ['1908', 'minkowski', 'cologne', 'told'], .03],
  ['that', (c, t, T, K) => { // space by itself and time by itself were doomed to fade away into mere shadows
    const su = uu(t, K[0] - .3, .6, EZ.back), tu = uu(t, K[1] - .3, .6, EZ.back), fu = uu(t, K[2] - .3, 2.2, EZ.io);
    const C = orbit([0, 0, 0], T * .25, .4, 1600, 1000); c.save(); c.translate(-330, 0); box3(c, C, [0, 0, 0], [260, 260, 260], NP.a, 4, su * (1 - fu * .75)); c.restore(); tmClock(c, 1290, 520, 140, T, 1, tu * (1 - fu * .75), NP.c);
    if (fu > 0) { lit(c, () => { c.globalAlpha = .35 * fu; c.fillStyle = 'rgba(20,24,60,1)'; c.beginPath(); c.ellipse(630, 830, 200 * fu, 30, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(1290, 830, 170 * fu, 26, 0, 0, TAU); c.fill(); }); }
    const gu = uu(t, K[3] - .2, 1.4); if (gu > 0) { for (let k = 0; k <= 8; k++) { nl(c, [[760 + k * 50, 380], [760 + k * 50, 700]], NP.c, 2, gu * .6); nl(c, [[760, 380 + k * 40], [1160, 380 + k * 40]], NP.a, 2, gu * .6); } G(c, 960, 540, 260, col(NP.d), .15 * gu); }
  }, ['space', 'time', 'fade', 'shadows'], .03],
  [['a', 1], (c, t, T, K) => { // a few months later he was dead, at forty-four; but the idea stuck
    nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); tmPodium(c, 640, 840, 1.4, .6); const du = uu(t, K[0] - .5, 1.6, EZ.io); rig(c, 560, 840, 300, PZ.standS, NP.a, { a: 1 - du * .8 }); if (du > 0) emit(c, T, { seed: 9, n: 26, x: 560, y: 700, period: 3, life: 2.4, sp: 50, ang: -Math.PI / 2, spread: .8, r: 6, c0: NP.a, a: du * (1 - du) * 2 });
    note(c, '1864–1909', 600, 300, { size: 32, u: (t - K[1] + .5) * 1.2 }); const iu = uu(t, K[2] - .4, 1.4, EZ.o); if (iu > 0) { const C = orbit([0, 0, 0], T * .2, .35, 1700, 1000); c.save(); c.translate(380, -20); sphere3(c, C, [0, 0, 0], 220 * iu, NP.c, iu, 6, T * .3, 2.4); c.restore(); for (let k = 0; k < 6; k++) { const an = k / 6 * TAU + T * .2; rig(c, 1340 + Math.cos(an) * 300, 840, 110, PZ.lookUpS, NP.e, { a: iu * .7 }); } }
  }, ['dead', 'fortyfour', 'stuck'], .03],
]);
seq('t5_2', [
  [null, (c, t, T, K) => { // instead of a 3D world changing over time, picture one four-dimensional block
    const C = orbit([0, 0, 0], .5 + t * .1, .3, 2600, 1000), su = uu(t, K[2] - .5, 2.4, EZ.io), n = 1 + Math.floor(su * 7);
    for (let k = 0; k < n; k++) { const y = (k - (n - 1) / 2) * 140 * su; box3(c, C, [0, y, 0], [380, su > 0 ? 120 : 380, 380], k === n - 1 ? NP.c : NP.a, 3, k === n - 1 ? 1 : .55); const ph = k / 7 + (su > 0 ? 0 : t * .4), b = bb3(C, [120 * Math.sin(ph * 6), y + (su > 0 ? 0 : 120 * Math.abs(Math.sin(ph * 5))), 0]); if (b) G(c, b.x, b.y, 30 * b.s * 2, col(NP.you), .9); }
    if (su > 0) { const P = []; for (let k = 0; k < n; k++) { const ph = k / 7; P.push([120 * Math.sin(ph * 6), (k - (n - 1) / 2) * 140 * su, 0]); } if (P.length > 1) nl3(c, C, P, NP.you, 3, .8 * su); }
    note(c, '3D', 600, 860, { size: 40, u: (t - K[0] + .3) * 1.4 }); note(c, '4D', 1320, 860, { size: 40, k: 'g', u: (t - K[2] + .3) * 1.4 });
  }, ['threedimensional', 'changing', 'fourdimensional', 'block'], .03],
  ['space', (c, t, T, K) => { // space and time woven together into spacetime
    const wu = uu(t, K[0] - .6, 2.2, EZ.io), C = orbit([0, 0, 0], lerp(-.6, .2, wu), lerp(.1, .55, wu), 2300, 1000);
    for (let k = -6; k <= 6; k++) { const P = [], Q = []; for (let j = -6; j <= 6; j++) { const wv = 22 * Math.sin((j + k) * Math.PI / 2) * wu; P.push([j * 110, wv, k * 110]); Q.push([k * 110, -wv, j * 110]); } nl3(c, C, P, NP.a, 3, cl(wu * 2 - Math.abs(k) * .05) * .9 + .1); nl3(c, C, Q, NP.c, 3, cl(wu * 2.2 - .3 - Math.abs(k) * .05)); }
    note(c, 'SPACETIME', 960, 240, { size: 40, k: 'g', u: (t - K[1] + .2) * 1.4 });
  }, ['woven', 'spacetime'], .03],
  ['every', (c, t, T, K) => { // every event has its place: the dinosaurs, your birth, this sentence, the last star burning out
    const cy = lerp(-300, 330, uu(t, K[1] - .5, 7, EZ.io)), C = orbit([0, cy, 0], .7 + t * .04, .12, 1500, 1000); tmBlock(c, C, T, { a: 1, n: 10, wl: 1, W: 700, H: 1100, D: 420 });
    const ev = [[-450, K[1], (x, y, s, a) => tmDino(c, x, y + 40 * s, .5 * s, a, NP.a)], [-160, K[2], (x, y, s, a) => { G(c, x, y, 50 * s, col(NP.you), a); heartN(c, x, y - 30 * s, .3 * s, NP.b, a); }], [130, K[3], (x, y, s, a) => { nl(c, cpts(x, y - 20 * s, 60 * s, 40, 36 * s), WHT, 3, a); for (let k = 0; k < 3; k++) G(c, x - 25 * s + k * 25 * s, y - 20 * s, 7 * s, WHT, a); }], [440, K[4], (x, y, s, a) => { sunN2(c, x, y, 34 * s * (1 - .5 * cl((t - K[4]) / 3)), T, a); }]];
    ev.forEach(([y, k0, f]) => { const p = [90 * Math.sin((y + 550) / 1100 * 7 + 1), y, 60 * Math.cos((y + 550) / 1100 * 5)], b = bb3(C, p), u = uu(t, k0 - .3, .6, EZ.back); if (!b || u <= 0) return; G(c, b.x, b.y, 40, col(NP.c), u); nl(c, [[b.x, b.y], [b.x + 150, b.y - 60]], NP.e, 2, u * .7); f(b.x + 230, b.y - 70, 1, u); });
    const pu = uu(t, K[0] - .3, .6); if (pu > 0 && t < K[1]) for (let k = 0; k < 7; k++) { const b = bb3(C, [(rng(k)() - .5) * 600, (k - 3) * 140, (rng(k + 9)() - .5) * 300]); if (b) G(c, b.x, b.y, 12, col(NP.c), pu * .8); }
  }, ['place', 'dinosaurs', 'birth', 'sentence', 'star'], .03],
]);
seq('t5_3', [
  [null, (c, t, T, K) => { // think of it like a film reel instead of a film playing
    const ru = uu(t, K[0] - .4, .6), pu = uu(t, K[1] - .4, .6); nl(c, cpts(520, 520, 190, 72), NP.a, 5, ru); nl(c, cpts(520, 520, 40, 30), NP.a, 4, ru); for (let k = 0; k < 6; k++) { const an = k * TAU / 6; nl(c, cpts(520 + Math.cos(an) * 115, 520 + Math.sin(an) * 115, 38, 24), NP.a, 3, ru * .8); } G(c, 520, 520, 220, col(NP.a), .12 * ru);
    if (pu > 0) { box(c, 1220, 560, 200, 130, NP.e, 4, pu); for (const sg of [-1, 1]) nl(c, cpts(1180 + sg * 50, 470, 44, 30), NP.e, 3, pu); const an = T * 4; for (const sg of [-1, 1]) nl(c, [[1180 + sg * 50, 470], [1180 + sg * 50 + Math.cos(an + sg) * 40, 470 + Math.sin(an + sg) * 40]], NP.e, 2, pu);
      lit(c, () => { c.globalAlpha = .12 * pu * (.8 + .2 * Math.sin(T * 30)); c.fillStyle = `rgba(${col(NP.c)},1)`; c.beginPath(); c.moveTo(1320, 540); c.lineTo(1700, 330); c.lineTo(1700, 790); c.closePath(); c.fill(); }); box(c, 1700, 560, 20, 460, NP.c, 3, pu * .6); }
  }, ['reel', 'playing'], .03],
  ['every', (c, t, T, K) => { // every frame is already there on the reel; nothing is moving through it
    const C = orbit([0, 0, 0], -.55 + t * .03, .18, 1500, 1000), au = uu(t, K[1] - .3, 1.2);
    for (let k = -5; k <= 5; k++) { const x = k * 280, P = [[x - 120, -90, 0], [x + 120, -90, 0], [x + 120, 90, 0], [x - 120, 90, 0], [x - 120, -90, 0]]; nl3(c, C, P, NP.a, 3, .9); for (const y of [-110, 110]) for (let j = -2; j <= 2; j++) nl3(c, C, [[x + j * 50 - 8, y - 8, 0], [x + j * 50 + 8, y - 8, 0], [x + j * 50 + 8, y + 8, 0], [x + j * 50 - 8, y + 8, 0], [x + j * 50 - 8, y - 8, 0]], NP.e, 2, .6);
      const b = bb3(C, [x, 70, 0]); if (b) rig(c, b.x, b.y, 140 * b.s, walkP((k + 5) * .55), NP.you, { a: cl(au * 3 - (k + 5) * .2) * b.f, glow: .3 }); }
    for (const y of [-130, 130]) nl3(c, C, [[-1600, y, 0], [1600, y, 0]], NP.a, 3, .8);
    const nu = uu(t, K[2] - .3, .5); if (nu > 0) { const b = bb3(C, [lerp(-800, 800, (t * .3) % 1), 0, -10]); if (b) { nl(c, [[b.x, b.y - 140], [b.x, b.y + 140]], NP.e, 3, .4 * nu); crossN(c, b.x, b.y - 170, 22 * nu, nu, 6); } }
  }, ['frame', 'already', 'nothing'], .03],
  ['each', (c, t, T, K) => { // each frame just sits next to the one before it
    const fr = [600, 960, 1320]; fr.forEach((x, k) => { const u = uu(t, k * .4, .5); box(c, x, 520, 300, 220, NP.a, 4, u); for (const y of [380, 660]) for (let j = -2; j <= 2; j++) box(c, x + j * 56, y, 18, 18, NP.e, 2, u * .6); rig(c, x, 610, 160, walkP(1 + k * .7), NP.you, { a: u, glow: .3 }); });
    const lu = uu(t, K[1] - .4, .6); for (let k = 0; k < 2; k++) { if (lu <= 0) break; nl(c, [[fr[k] + 150, 520], [fr[k + 1] - 150, 520]], NP.c, 3, lu); G(c, (fr[k] + fr[k + 1]) / 2, 520, 30, col(NP.c), lu * (.6 + .4 * Math.sin(T * 3 + k))); }
  }, [['frame', 1], 'before'], .04],
]);
seq('t5_4', [
  [null, (c, t, T, K) => { // combine that with the Andromeda problem: what's happening over there depends on which way you walk
    const C = orbit([0, 0, 0], .9, .2, 2600, 1000); c.save(); c.globalAlpha = .55; tmBlock(c, C, T, { a: uu(t, 0, .8), n: 8, wl: 0, W: 1500, H: 900, D: 400 }); c.restore();
    const wu = uu(t, K[2] - .5, .6); const { yA, yB } = tmAndro(c, t, T, { a: uu(t, K[0] - .4, .6), an: .14, uA: 1, uB: 1 }); if (wu > 0) { arrowN(c, [380, 560], [280, 560], NP.b, 4, wu, 16); arrowN(c, [460, 560], [560, 560], NP.c, 4, wu, 16); }
    const du = uu(t, K[1] - .4, .6); if (du > 0) nl(c, [[1460, yA], [1460, yB]], WHT, 5, du);
  }, ['andromeda', 'depends', 'walk'], .03],
  ['then', (c, t, T, K) => { // then events in someone else's present are in your future
    tmAxes(c, 960, 880, 1300, 660, 1, false); const O = [700, 640]; tmNow(c, 960, O[1], 1300, 0, NP.c, 1); rig(c, O[0], O[1] + 4, 110, PZ.standS, NP.you); const su = uu(t, K[0] - .5, 1, EZ.io);
    c.save(); c.translate(O[0], O[1]); c.rotate(-.2 * su); tmNow(c, 300, 0, 1300, 0, NP.b, su); c.restore(); rig(c, O[0] + 70, O[1] + 4, 110, walkP(T * 3), NP.b, { a: su });
    const fu = uu(t, K[1] - .4, .7); if (fu > 0) { lit(c, () => { c.globalAlpha = .08 * fu; c.fillStyle = `rgba(${col(NP.d)},1)`; c.fillRect(310, 230, 1300, O[1] - 230); }); note(c, 'YOUR FUTURE', 960, 300, { size: 32, k: 'p', u: fu * 2 }); } const ex = 1450, ey = O[1] - Math.tan(.2 * su) * (ex - O[0]); if (su > .5) { G(c, ex, ey, 40, col(NP.b), su); nl(c, cpts(ex, ey, 20, 24), NP.b, 3, su); }
  }, ['present', 'future'], .03],
  ['follow', (c, t, T, K) => { // follow that logic, and the future starts to look just as real as the past
    const C = orbit([0, 0, 0], .3 + t * .06, .22, 2300, 1000), su = uu(t, K[1] - .5, 2.4, EZ.io); box3(c, C, [0, 0, 0], [800, 900, 450], NP.a, 3, 1);
    for (let k = 0; k <= 8; k++) { const y = -450 + k * 112.5, past = k < 4, P = [[-400, y, -225], [400, y, -225], [400, y, 225], [-400, y, 225], [-400, y, -225]]; if (k === 4) { nl3(c, C, P, NP.c, 5, 1); fill3(c, C, P.slice(0, 4), col(NP.c), .1); continue; }
      if (past) { nl3(c, C, P, NP.e, 3, .8); fill3(c, C, P.slice(0, 4), col(NP.e), .05); } else { const v = cl(su * 2 - (k - 5) * .25); c.save(); if (v < 1) c.setLineDash([8, 12]); nl3(c, C, P, v > .5 ? NP.e : NP.d, 3, .3 + .5 * v); c.restore(); if (v > 0) fill3(c, C, P.slice(0, 4), col(NP.e), .05 * v); } }
    note(c, 'PAST', 560, 820, { size: 30, u: (t - K[2] + .5) * 1.4 }); note(c, 'FUTURE', 1360, 260, { size: 30, k: 'p', u: (t - K[1] + .3) * 1.4 });
  }, ['logic', ['future', 1], 'past'], .03],
  ['this', (c, t, T, K) => { // this view is called eternalism; many physicists and philosophers think relativity points straight at it
    const C = orbit([0, 0, 0], T * .15, .25, 2400, 1000); c.save(); c.translate(0, -90); tmBlock(c, C, T, { a: 1, n: 8, wl: 1, W: 600, H: 700, D: 380, fill: 0 }); c.restore(); note(c, 'ETERNALISM', 960, 220, { size: 44, k: 'g', u: (t - K[0] + .3) * 1.3 });
    const pu = uu(t, K[1] - .4, .6), fu = uu(t, K[2] - .4, .6), au = uu(t, K[3] - .4, .6); for (let k = 0; k < 4; k++) { rig(c, 330 + k * 110, 880, 170, au > 0 ? PZ.point : PZ.standS, NP.a, { a: pu }); rig(c, 1590 - k * 110, 880, 170, au > 0 ? { ...PZ.point, fac: -1 } : PZ.standS, NP.d, { a: fu }); }
    if (pu > 0) flaskN(c, 500, 640, .45, T, pu, NP.a); if (fu > 0) bookV(c, 1420, 640, .7, fu, NP.d); if (au > 0) { arrowN(c, [700, 760], [820, 640], NP.a, 3, au, 14); arrowN(c, [1220, 760], [1100, 640], NP.d, 3, au, 14); }
  }, ['eternalism', 'physicists', 'philosophers', 'points'], .03],
]);

// ---------------- VI. THE LETTER ----------------
seq('t6_1', [
  [null, (c, t, T, K) => { // March 1955: Einstein's oldest friend, Michele Besso, died in Switzerland
    mountains(c, 760, 14, NP.e, uu(t, 0, .8), 260); nl(c, [[200, 760], [1720, 760]], NP.e, 3, .5); tmHouse(c, 960, 760, 1.1, 1, NP.a); const du = uu(t, K[2] - .3, 1.6, EZ.io);
    box(c, 960, 690, 50, 50, NP.c, 3, 1 - du * .8); G(c, 960, 690, 90, col(NP.c), .55 * (1 - du)); moonN(c, 1480, 260, 40, uu(t, 0, 1));
    note(c, 'MARCH 1955', 760, 250, { size: 36, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'BESSO', 1160, 250, { size: 32, k: 'p', u: (t - K[1] + .3) * 1.4 });
  }, ['1955', 'besso', 'died'], .03],
  ["they'd", (c, t, T, K) => { // they'd known each other for more than fifty years
    nl(c, [[200, 820], [1720, 820]], NP.e, 3, .5); const u = uu(t, 0, K[1] + 1.4, EZ.lin), x = lerp(500, 1300, u), age = u;
    for (const [dx, c0] of [[-60, NP.a], [60, NP.d]]) { const P = walkP(t * 2.6 + dx, { lean: age * .25 }); rig(c, x + dx, 820, 240 * (1 - .08 * age), P, c0, { glow: .4 }); }
    for (let k = 0; k < 5; k++) { const xx = lerp(500, 1300, k / 4); nl(c, [[xx, 820], [xx, 840]], NP.e, 2, .6); } note(c, '50+ YEARS', 960, 300, { size: 38, k: 'g', u: (t - K[1] + .2) * 1.4 });
  }, ['known', 'fifty'], .03],
  ['einstein', (c, t, T, K) => { // Einstein, in Princeton, wrote to the family
    const mu = uu(t, 0, .8); nl(c, [[200, 800], [700, 800]], NP.e, 3, mu * .6); tmHouse(c, 450, 800, .9, mu, NP.a); G(c, 450, 740, 60, col(NP.c), .6 * mu); c.save(); c.beginPath(); c.rect(1180, 0, 740, 1080); c.clip(); mountains(c, 800, 14, NP.e, mu * .7, 200); c.restore(); nl(c, [[1180, 800], [1720, 800]], NP.e, 3, mu * .6); for (let k = 0; k < 8; k++) nl(c, [[760 + k * 60, 820 + 6 * Math.sin(T + k)], [790 + k * 60, 820 + 6 * Math.sin(T + k)]], NP.e, 2, mu * .4);
    note(c, 'PRINCETON', 450, 560, { size: 30, u: (t - K[0] + .3) * 1.4 }); const fu = uu(t, K[1] - .2, 2.2, EZ.io), P = cr([[450, 700], [960, 360], [1460, 680]], 8); if (fu > 0 && fu < 1) { const p = ptAt(P, fu); tmEnv(c, p[0], p[1], .5, 1, NP.c, (fu - .5) * .6); comet(c, P, fu, .25, NP.c, 3, .6); }
    const hu = uu(t, K[2] - .3, .6); tmHouse(c, 1460, 800, .9, mu, NP.d); if (hu > 0) { G(c, 1460, 740, 80, col(NP.c), .5 * hu); tmEnv(c, 1460, 720, .4, hu, NP.c); }
  }, ['princeton', 'wrote', 'family'], .03],
]);
seq('t6_2', [
  [null, (c, t, T, K) => { // now he has gone a little ahead of me in leaving this strange world; that means nothing
    const hz = 700; nl(c, [[200, hz], [1720, hz]], NP.e, 3, .4); G(c, 1600, hz - 40, 300, col(NP.c), .18); const au = uu(t, K[0] - .5, 3.5, EZ.lin), xa = lerp(900, 1360, au);
    rig(c, xa, hz + 120, 220 * (1 - .25 * au), walkP(t * 2.4, { lean: .05 }), NP.d, { a: 1 - .6 * cl((t - K[1]) / 3), glow: .6 }); rig(c, 700, hz + 140, 250, walkP(t * 2.4 + 1), NP.a, { glow: .4 });
    const nu = uu(t, K[2] - .3, .6); if (au > 0) { nl(c, [[760, hz - 60], [760, hz - 80], [xa - 30, hz - 80], [xa - 30, hz - 60]], WHT, 3, .7 * (1 - nu)); if (nu > 0) { const m = (760 + xa) / 2; nl(c, [[m - 100 * (1 - nu), hz - 80], [m + 100 * (1 - nu), hz - 80]], WHT, 3, 1 - nu); } }
  }, ['ahead', 'world', 'nothing'], .03],
  ['for', (c, t, T, K) => { // for us believing physicists, the separation between past, present and future has only the meaning of an illusion
    const xs = [560, 960, 1360], nm = ['PAST', 'PRESENT', 'FUTURE'], cc = [NP.e, NP.c, NP.d]; xs.forEach((x, k) => { const u = uu(t, K[2 + k] - .4, .5); box(c, x, 540, 380, 300, cc[k], 4, u); lab(c, nm[k], x, 380, 26, u * .8, k === 1 ? 'g' : 's'); rig(c, x, 650, 150, k === 1 ? PZ.standS : walkP(k * 2), NP.you, { a: u * (k === 1 ? 1 : .5) }); });
    const iu = uu(t, K[5] - .3, 1.6, EZ.io); for (const x of [760, 1160]) { const su = uu(t, K[1] - .3, .4); if (su > 0) wallN(c, x, 390, 690, su * (1 - iu * .9), NP.e, 36); if (iu > 0) emit(c, T, { seed: x, n: 18, x, y: 540, period: 2, life: 1.6, sp: 60, spread: Math.PI * 2, r: 5, c0: NP.d, a: iu * (1 - iu) * 3 }); }
    if (iu > 0) { nl(c, [[370, 690], [1550, 690]], NP.c, 3, iu); G(c, 960, 690, 400, col(NP.c), .08 * iu); }
  }, ['physicists', 'separation', 'past', 'present', 'future', 'illusion'], .03],
  [['a', 1], (c, t, T, K) => { // a stubborn one: push the wall and it comes back
    const z = uu(t, 0, 1.2, EZ.io), s = lerp(1, 1.6, z); c.save(); c.translate(960, 540); c.scale(s, s); c.translate(-960, -540); box(c, 960, 540, 380, 300, NP.c, 4, .8); box(c, 1360, 540, 380, 300, NP.d, 4, .6); const fl = .45 + .3 * Math.sin(T * 6) * Math.sin(T * 1.7); wallN(c, 1160, 390, 690, fl, NP.e, 36);
    const pu = uu(t, K[0] - .5, .6); tmHand(c, 1110 - 20 * Math.sin(T * 4) * pu, 560, .7, pu, NP.c); c.restore();
  }, ['stubborn'], .04],
]);
seq('t6_3', [
  [null, (c, t, T, K) => { // four weeks later, Einstein himself was dead
    const fu = uu(t, 0, K[0] + 1.2, EZ.io); tmCal(c, 700, 520, 1.6, 'MARCH–APRIL', 1, fu, NP.a); note(c, 'APRIL 1955', 700, 820, { size: 34, k: 'g', u: (t - K[0]) * 1.4 });
    const du = uu(t, K[1] - .4, 1.4, EZ.io); nl(c, [[1100, 760], [1620, 760]], NP.e, 3, .5); deskScene(c, 1300, 760, .9, T, { pose: PZ.writeS, mon: false, c0: NP.a, a: 1 - du * .8 });
  }, ['weeks', 'dead'], .03],
  ['that', (c, t, T, K) => { // that letter is where the famous line comes from; it gets quoted as if he'd proved time doesn't exist
    const lu = uu(t, K[0] - .4, .6); tmLetter(c, 520, 520, .9, lu, -.04); const fu = uu(t, K[1] - .3, 1.4, EZ.io); if (fu > 0) { const P = cr([[560, 470], [800, 330], [1000, 400]], 6); don(c, P, fu, NP.c, 4, 1); G(c, 560, 470, 50, col(NP.c), fu); }
    const qu = uu(t, K[2] - .4, 2.2); for (let k = 0; k < 9; k++) { const u = cl(qu * 2.2 - k * .18); if (u <= 0) continue; const x = 1020 + (k % 3) * 200, y = 330 + Math.floor(k / 3) * 190, s = u; box(c, x, y, 160 * s, 110 * s, [NP.a, NP.b, NP.d][k % 3], 3, u * .9); nl(c, [[x - 55 * s, y], [x + 55 * s, y]], NP.c, 3, u); }
    const pu = uu(t, K[3] - .3, .5, EZ.back); if (pu > 0) { checkN(c, 1560, 820, .1 * pu, pu * (1 - uu(t, K[3] + .5, .4))); qN(c, 1560, 800, 42 * uu(t, K[3] + .5, .4, EZ.back), uu(t, K[3] + .5, .4)); }
  }, ['letter', 'famous', 'quoted', 'proved'], .03],
]);
seq('t6_4', [
  [null, (c, t, T, K) => { // look at what it actually was: not a paper; a letter of comfort to a grieving family
    const mu = uu(t, K[0] - .4, 1.2, EZ.io); const px = lerp(600, 760, mu); const pu = uu(t, K[1] - .3, .4) * (1 - uu(t, K[2] - .3, .5));
    if (pu > 0) { box(c, 760, 520, 300, 380, NP.e, 3, pu); for (let k = 0; k < 8; k++) nl(c, [[650, 380 + k * 36], [870 - (k % 3) * 30, 380 + k * 36]], NP.e, 2, pu * .7); crossN(c, 760, 520, 90 * pu, pu, 10); }
    const lu = uu(t, K[2] - .3, .6); if (lu > 0) { tmLetter(c, 760, 520, 1, lu, -.03); heartN(c, 760, 600, .3, NP.b, lu); G(c, 760, 520, 260, col(NP.c), .12 * lu); }
    magN(c, px, 470, 80, uu(t, 0, .5) * (1 - uu(t, K[1] - .1, .4))); const gu = uu(t, K[3] - .5, .8); for (let k = 0; k < 3; k++) rig(c, 1240 + k * 120, 860, 220 - k * 30, k === 0 ? PZ.slump : { ...PZ.slump, hd: .3 }, NP.d, { a: gu }); if (gu > 0) nl(c, [[1100, 860], [1600, 860]], NP.e, 3, gu * .5);
  }, ['actually', 'paper', ['letter', 0], 'grieving'], .03],
  ['from', (c, t, T, K) => { // from a man near the end of his own life
    const hz = 760; nl(c, [[200, hz], [1720, hz]], NP.e, 3, .5); sunN2(c, 1460, hz - 10, 70, T * .2, .8); lit(c, () => { c.globalAlpha = .2; c.fillStyle = `rgba(${col(NP.c)},1)`; c.fillRect(200, hz, 1520, 4); });
    const x = lerp(700, 860, uu(t, 0, 3.2, EZ.lin)); caneFig(c, x, hz, 220, NP.a, 1); nl(c, [[x - 160, hz + 2], [x - 20, hz + 2]], NP.a, 2, .3);
  }, ['end', 'life'], .04],
  ['if', (c, t, T, K) => { // if the block is real, Besso didn't stop existing; he's still there, in his own stretch of spacetime
    const zu = uu(t, K[2] - .6, 2.4, EZ.io), C = orbit([0, lerp(0, -120, zu), 0], .6 + t * .05, .2, lerp(2400, 1300, zu), 1000); tmBlock(c, C, T, { a: uu(t, K[0] - .4, .6), n: 8, wl: 0, W: 800, H: 900, D: 450 });
    const P = []; for (let j = 0; j <= 40; j++) { const u = j / 40; P.push([-160 + 60 * Math.sin(u * 5), -450 + u * 640, 40 * Math.cos(u * 4)]); } const bu = uu(t, K[1] - .4, 1.4); if (bu > 0) { nl3(c, C, P, NP.b, 7, bu); for (let j = 0; j <= 40; j += 5) { const q = bb3(C, P[j]); if (q) G(c, q.x, q.y, 22, col(NP.b), .6 * bu); } const b = bb3(C, P[P.length - 1]); if (b) G(c, b.x, b.y, 30 * b.s * 2, col(NP.d), bu); }
    const Q = []; for (let j = 0; j <= 50; j++) { const u = j / 50; Q.push([140 + 50 * Math.sin(u * 6), -450 + u * 900, -40 * Math.cos(u * 3)]); } nl3(c, C, Q, NP.a, 4, .7); const su = uu(t, K[3] - .4, 1); if (su > 0) { for (let j = 0; j < 40; j += 4) { const b = bb3(C, P[j]); if (b) G(c, b.x, b.y, 40 * b.s * 2, col(NP.d), .35 * su * (.7 + .3 * Math.sin(T * 2 + j))); } }
  }, ['block', 'besso', 'still', 'stretch'], .03],
  ["that's", (c, t, T, K) => { // that's not a lab result; it's a physicist taking his own theory seriously when it mattered most
    const lu = uu(t, K[0] - .4, .5) * (1 - uu(t, K[1] - .3, .6)); if (lu > 0) { tableN(c, 960, 800, 1.2, NP.e, lu); flaskN(c, 900, 700, .55, T, lu, NP.a); geigerN(c, 1060, 720, .5, 0, lu); crossN(c, 960, 620, 60 * lu, lu, 8); }
    const pu = uu(t, K[1] - .3, .8); if (pu > 0) { nl(c, [[300, 860], [1620, 860]], NP.e, 3, pu * .5); rig(c, 860, 860, 320, { ...PZ.reachS, sl: 1.0, el: 1.2, sr: 1.1, er: 1.1, hd: .2, fac: 1 }, NP.a, { a: pu, glow: .5 }); const tu = uu(t, K[2] - .4, .8), C = orbit([0, 0, 0], T * .3, .3, 2600, 1000); c.save(); c.translate(80, 40); tmBlock(c, C, T, { a: tu, n: 6, wl: 1, W: 300, H: 360, D: 200 }); c.restore(); G(c, 1040, 580, 200, col(NP.c), .2 * uu(t, K[3] - .4, .8)); const mu = uu(t, K[2] - .2, .8); if (mu > 0) { tmLetter(c, 1420, 520, .55, mu, .06); heartN(c, 1420, 580, .22, NP.b, mu); } }
  }, ['lab', 'physicist', 'theory', 'mattered'], .03],
]);

// ---------------- VII. GÖDEL'S GIFT ----------------
seq('t7_1', [
  [null, (c, t, T, K) => { // one of Einstein's closest companions in his last years was the logician Kurt Gödel
    nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); rig(c, 820, 840, 300, PZ.standS, NP.a, { glow: .4 }); const gu = uu(t, K[0] - .4, .6); rig(c, 1100, 840, 320, { ...PZ.think, fac: -1 }, NP.d, { a: gu, glow: .4 });
    const lu = uu(t, K[1] - .4, .8); ['∀', '∃', '⊢', '¬'].forEach((s, k) => { const an = T * .4 + k * TAU / 4, x = 1100 + Math.cos(an) * 150, y = 430 + Math.sin(an) * 50; lab(c, s, x, y, 46, lu * (.6 + .4 * Math.sin(an)), 'p'); }); note(c, 'GÖDEL', 1100, 300, { size: 34, k: 'p', u: (t - K[2] + .3) * 1.4 });
  }, ['companions', 'logician', 'godel'], .03],
  ['einstein', (c, t, T, K) => { // Einstein went to his office at Princeton mainly for the privilege of walking home with Gödel
    const C = orbit([0, 150, 0], -.25, .2, 1600, 1000), z = (t * 160) % 300; grid3(c, C, 0, -300, 300, -400 - z, 2600 - z, 150, NP.e, .35, 2); for (let k = 0; k < 9; k++) for (const sg of [-1, 1]) { const zz = k * 300 - z, p = [sg * 380, 0, zz]; nl3(c, C, [p, [p[0], 340, p[2]]], NP.e, 3, .7); const b = bb3(C, [p[0], 340, p[2]]); if (b) G(c, b.x, b.y, 60 * b.s, col(NP.c), .5 * b.f); }
    const ou = uu(t, K[0] - .4, .6) * (1 - uu(t, K[2] - .4, .8)); if (ou > 0) { const b = bb3(C, [0, 0, 1400]); if (b) { box(c, b.x, b.y - 140 * b.s, 600 * b.s, 280 * b.s, NP.a, 3, ou); for (let k = 0; k < 4; k++) box(c, b.x - 210 * b.s + k * 140 * b.s, b.y - 170 * b.s, 60 * b.s, 70 * b.s, NP.c, 2, ou * .7); } }
    note(c, 'PRINCETON', 960, 240, { size: 30, u: (t - K[1] + .3) * 1.4 }); const wu = uu(t, K[2] - .5, .6); rig3(c, C, [-70, 0, 200], 300, walkP(t * 2.8), NP.a, { a: .4 + .6 * wu, glow: .4 }); rig3(c, C, [70, 0, 200], 300, walkP(t * 2.8 + 2.2), NP.d, { a: .4 + .6 * wu, glow: .4 });
  }, ['office', 'princeton', 'walking', ['godel', 1]], .03],
]);
seq('t7_2', [
  [null, (c, t, T, K) => { // in 1949, for Einstein's seventieth birthday, Gödel handed him a strange present
    nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); note(c, '1949', 960, 240, { size: 42, k: 'g', u: (t - K[0] + .3) * 1.4 }); const bu = uu(t, K[1] - .4, .6); if (bu > 0) { box(c, 520, 760, 220, 80, NP.b, 3, bu); for (let k = 0; k < 7; k++) { const x = 440 + k * 27; nl(c, [[x, 720], [x, 690]], NP.a, 3, bu); G(c, x, 680, 14 * (.8 + .2 * Math.sin(T * 9 + k)), col(NP.c), bu); } lab(c, '70', 520, 776, 34, bu, 'g'); }
    const hu = uu(t, K[2] - .4, 1.4, EZ.io), gx = lerp(1220, 1000, hu); rig(c, 860, 840, 300, hu > .9 ? { ...PZ.reachS, fac: 1 } : PZ.standS, NP.a, { glow: .4 }); rig(c, 1260, 840, 300, { ...PZ.reachS, fac: -1 }, NP.d, { a: uu(t, 0, .6) }); tmGift(c, gx, 660, .6, 0, uu(t, K[2] - .8, .5), NP.b);
    const pu = uu(t, K[3] - .3, .6); if (pu > 0) qN(c, 860, 400, 40 * pu, pu);
  }, ['1949', 'seventieth', 'handed', 'present'], .03],
  [['a', 1], (c, t, T, K) => { // a new solution to Einstein's own equations
    const ou = uu(t, K[0] - .5, 1.2, EZ.io); tmGift(c, 960, 820, 1.1, ou, 1, NP.b); const eu = uu(t, K[1] - .5, .8); if (ou > 0) pageN(c, 960, lerp(700, 420, ou) - 20, 760 * ou, 150 * ou, NP.e, ou * .7, 0, 0); lab(c, 'Gμν + Λgμν = 8πG Tμν', 960, lerp(700, 420, ou), 60, eu, 'g'); if (ou > 0) emit(c, T, { seed: 3, n: 26, x: 960, y: 690, period: 1.6, life: 1.4, sp: 160, ang: -Math.PI / 2, spread: .9, r: 6, c0: NP.c, a: ou });
  }, ['solution', 'equations'], .03],
  [['a', 2], (c, t, T, K) => { // a rotating universe where paths through spacetime loop back on themselves
    const C = orbit([0, 60, 0], T * .1, lerp(.55, .32, uu(t, 0, 4, EZ.io)), 1500, 1000); tmGodel(c, C, T, uu(t, K[0] - .4, .8), 8, 600);
    const lu = uu(t, K[2] - .5, 1.5); if (lu > 0) { const P = circ3([0, 0, 0], 600, 80, 'xz').map((p, j) => [p[0], 60 * Math.sin(j / 80 * TAU * 3) * 0, p[2]]); comet(c, P.map(p => { const b = bb3(C, p); return b ? [b.x, b.y] : [960, 540]; }), (t * .2) % 1, .35, NP.c, 5, lu); }
  }, ['rotating', 'paths', 'loop'], .03],
  ['travel', (c, t, T, K) => { // travel far enough along one, and you arrive in your own past
    const C = orbit([0, 0, 0], .2, .9, 1700, 1000); nl3(c, C, circ3([0, 0, 0], 520, 80, 'xz'), NP.e, 3, .6); const u = uu(t, K[0] - .8, K[1] + .3, EZ.io), an = -Math.PI / 2 + u * TAU * .98;
    const p = [Math.cos(an) * 520, 0, Math.sin(an) * 520], b = bb3(C, p), s0 = bb3(C, [0, 0, -520]); const P = []; for (let j = 0; j <= 60 * u; j++) { const a2 = -Math.PI / 2 + j / 60 * TAU * .98; P.push([Math.cos(a2) * 520, 0, Math.sin(a2) * 520]); } if (P.length > 1) nl3(c, C, P, NP.c, 4, .9);
    if (s0) rig(c, s0.x, s0.y, 150, PZ.standS, NP.e, { a: .5 + .5 * uu(t, K[1] - .3, .5) }); if (b) rig(c, b.x, b.y, 150, walkP(t * 3), NP.you, { glow: 1 }); const mu = uu(t, K[1] - .2, .5); if (mu > 0 && s0) { shock(c, t, K[1], s0.x, s0.y - 70, NP.c, 160, .6); note(c, 'YOUR PAST', s0.x, s0.y - 200, { size: 30, k: 'g', u: mu * 2 }); }
  }, ['far', 'arrive', 'past'], .03],
]);
seq('t7_3', [
  [null, (c, t, T, K) => { // our universe doesn't seem to rotate like that
    const C = orbit([0, 0, 0], .3, .25, 2200, 1000); sphere3(c, C, [0, 0, 0], 520, NP.e, .8, 8, 0, 2); const R = rng(4); for (let k = 0; k < 16; k++) { const p = [(R() - .5) * 700, (R() - .5) * 700, (R() - .5) * 700], b = bb3(C, p); if (b) galaxyN(c, b.x, b.y, 22 * b.s * 2, T * .3 + k, .7); }
    const ru = uu(t, K[0] - .4, .6); if (ru > 0) { nl3(c, C, circ3([0, 0, 0], 640, 60, 'xz', 0, TAU * .8), NP.b, 3, ru * .8); const e = bb3(C, [Math.cos(TAU * .8) * 640, 0, Math.sin(TAU * .8) * 640]); if (e) crossN(c, e.x, e.y, 36 * ru, ru, 6); }
  }, ['rotate'], .03],
  [['and', 0], (c, t, T, K) => { // in 1992 Stephen Hawking argued the laws of physics probably block real time machines
    note(c, '1992', 760, 230, { size: 42, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'HAWKING', 1160, 230, { size: 32, u: (t - K[1] + .3) * 1.4 }); const mu = uu(t, K[4] - 1.5, 1);
    for (let k = 0; k < 4; k++) nl(c, cpts(1060, 560, 130 + k * 26, 64, (130 + k * 26) * .5).map(p => [p[0] + 6 * Math.sin(T * 3 + k), p[1]]), [NP.d, NP.b, NP.d, NP.a][k], 3, .5 + .5 * mu); G(c, 1060, 560, 160, col(NP.d), .3);
    rig(c, 720, 840, 260, walkP(t * 3 * (1 - uu(t, K[3] - .3, .4))), NP.you); const bu = uu(t, K[3] - .3, .5, EZ.back); if (bu > 0) { wallN(c, 880, 520, 840, bu, NP.c, 50); padlockN(c, 880, 470, .4, 0, bu, NP.c); }
    const lu = uu(t, K[2] - .4, .6); if (lu > 0) { bookV(c, 1480, 360, .6, lu, NP.c); G(c, 1480, 360, 120, col(NP.c), .2 * lu); }
  }, ['1992', 'hawking', 'laws', 'block', 'machines'], .03],
  ['but', (c, t, T, K) => { // but Gödel's point wasn't about building one
    const bu = uu(t, K[1] - .5, .5) * (1 - uu(t, K[1] + .6, .6)); box(c, 760, 540, 520, 380, NP.e, 2, .6); for (let k = 1; k < 8; k++) { nl(c, [[500 + k * 65, 350], [500 + k * 65, 730]], NP.e, 1, .25); nl(c, [[500, 350 + k * 47], [1020, 350 + k * 47]], NP.e, 1, .25); } nl(c, cpts(760, 540, 130, 60, 70), NP.a, 3, .8); hammerN(c, 1100, 380, -.6 + .5 * Math.sin(T * 6) * bu, .8, bu + .3);
    const cu = uu(t, K[1] + .3, .5); if (cu > 0) crossN(c, 760, 540, 90 * cu, cu * .8, 8); const lu = uu(t, K[0] - .3, .8); if (lu > 0) { bulbN(c, 1380, 520, 1.0, lu, NP.c); G(c, 1380, 500, 200, col(NP.c), .25 * lu); }
  }, ["godel's", 'building'], .03],
  ['if', (c, t, T, K) => { // if the equations allow a universe with no consistent order of before and after
    const n = 8, R = 280, cx = 960, cy = 520, su = uu(t, K[1] - .5, 2.5); nl(c, cpts(cx, cy, R, 80), NP.e, 2, .5);
    for (let k = 0; k < n; k++) { const an = -Math.PI / 2 + k * TAU / n, x = cx + Math.cos(an) * R, y = cy + Math.sin(an) * R, u = uu(t, k * .25, .4, EZ.back); G(c, x, y, 26, col(NP.a), u); lab(c, String(k + 1), x, y + 12, 32, u, 'w'); }
    if (su > 0) { for (let k = 0; k < n; k++) { const a0 = -Math.PI / 2 + (k + .2) * TAU / n, a1 = -Math.PI / 2 + (k + .8) * TAU / n, P = []; for (let j = 0; j <= 10; j++) { const a2 = lerp(a0, a1, j / 10); P.push([cx + Math.cos(a2) * (R + 50), cy + Math.sin(a2) * (R + 50)]); } don(c, P, cl(su * n - k), NP.c, 3, 1); } }
    const bu = uu(t, K[2] - .3, .5), au = uu(t, K[3] - .3, .5); note(c, 'BEFORE', 560, 860, { size: 30, u: bu * 2 }); note(c, 'AFTER', 1360, 860, { size: 30, u: au * 2 }); if (au > 0) { lab(c, '1 → 8 → 1', 960, 540, 44, au, 'g'); }
  }, ['equations', 'consistent', 'before', 'after'], .03],
  ['then', (c, t, T, K) => { // then the passing of time can't be basic to reality; it has to be about how we see it
    const C = orbit([0, 0, 0], .9 + t * .03, .2, 2600, 1000); c.save(); c.translate(250, 0); tmBlock(c, C, T, { a: 1, n: 8, wl: 1, W: 500, H: 800, D: 300 }); c.restore(); const pu = uu(t, K[0] - .4, .6), bu = uu(t, K[1] - .3, .5, EZ.back);
    if (bu > 0) crossN(c, 1210, 230, 30 * bu, bu, 6); const eu = uu(t, K[2] - .5, .8); eyeN(c, 520, 540, 1.0, T, { a: eu, look: [1, 0] }); if (eu > 0) { frustumN(c, 600, 540, 0, .26, 720, NP.c, eu * .7); for (let k = 0; k < 6; k++) { const ph = (t * .5 + k / 6) % 1; nl(c, [[700 + ph * 560, 540 - (ph * 560 + 100) * .26 * (k / 3 - 1)], [740 + ph * 560, 540 - (ph * 560 + 100) * .26 * (k / 3 - 1)]], NP.c, 3, eu * Math.sin(Math.PI * ph)); } }
    else if (pu > 0) for (let k = 0; k < 5; k++) { const ph = (t * .5 + k / 5) % 1; nl(c, [[1200, 800 - ph * 560], [1200, 760 - ph * 560]], NP.c, 3, pu * Math.sin(Math.PI * ph)); }
  }, ['passing', 'basic', 'see'], .03],
]);
seq('t7_4', [
  [null, (c, t, T, K) => { // Einstein admitted he'd been bothered by this question himself, back when he built general relativity
    chalkboard(c, 1100, 500, 860, 440, uu(t, 0, .5)); const gu = uu(t, K[2] - 1, 1.2); c.save(); c.beginPath(); c.rect(680, 290, 840, 420); c.clip(); c.translate(140, -30); bumpGrid(c, T, -160 * gu, gu * .8 + .1, 960, 560, NP.a); c.restore(); note(c, '1915', 1400, 330, { size: 34, k: 'g', u: (t - K[2] + .3) * 1.4 });
    rig(c, 480, 860, 320, uu(t, K[0] - .3, .5) > 0 ? PZ.think : PZ.standS, NP.a, { glow: .3 }); const qu = uu(t, K[1] - .3, .5, EZ.back); if (qu > 0) qN(c, 560, 380 + 8 * Math.sin(T * 2), 50 * qu, qu);
  }, ['bothered', 'question', 'relativity'], .03],
  [["he'd", 1], (c, t, T, K) => { // he'd never managed to make it go away
    rig(c, 700, 860, 320, { ...PZ.pushS, fac: 1 }, NP.a, { glow: .3 }); nl(c, [[300, 860], [1620, 860]], NP.e, 3, .5); const ph = (t * .55) % 1, x = 900 + 380 * Math.sin(Math.PI * ph) * (ph < .5 ? 1 : 1), y = 520 - 60 * Math.sin(TAU * ph); qN(c, x, y, 54, 1); G(c, x, y, 120, col(NP.c), .2);
  }, ['never', 'away'], .04],
]);
