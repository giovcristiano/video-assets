// VIDEO 2 NEON 2 — part 1: II. The Cat, III. The Idea, IV. The Man
function hammerN(c, x, y, an, s, a = 1) { use('hammerN'); c.save(); c.translate(x, y); c.rotate(an); nl(c, [[0, 0], [0, 150 * s]], NP.a, 6, a); box(c, 0, 160 * s, 90 * s, 44 * s, NP.a, 5, a); c.restore(); }
function vialN(c, x, y, s, br = 0, a = 1) { use('vialN'); if (br <= 0) { nl(c, [[x - 18 * s, y - 70 * s], [x - 18 * s, y + 40 * s], [x + 18 * s, y + 40 * s], [x + 18 * s, y - 70 * s]], NP.b, 4, a); G(c, x, y + 10 * s, 30 * s, col(NP.d), .5 * a); } else { for (let k = 0; k < 6; k++) { const an = k * 1.1, r = br * 80 * s; nl(c, [[x + Math.cos(an) * r, y + Math.sin(an) * r * .6], [x + Math.cos(an) * (r + 16 * s), y + Math.sin(an) * (r + 16 * s) * .6 - 6]], NP.b, 3, a * (1 - br * .5)); } G(c, x, y + 20 * s, 80 * s * br, col(NP.d), .35 * a * (1 - br * .4)); } }
function geigerN(c, x, y, s, fire = 0, a = 1) { use('geigerN'); box(c, x, y, 120 * s, 80 * s, NP.a, 4, a); const an = -2.4 + fire * 1.6; nl(c, [[x, y + 20 * s], [x + Math.cos(an) * 34 * s, y + 20 * s + Math.sin(an) * 34 * s]], NP.c, 3, a); if (fire > 0) G(c, x, y, 80 * s, col(NP.c), .5 * fire * a); }
function box3cat(c, C, T, o = {}) { use('box3cat'); const { a = 1, lid = 1, cat = 1, atom = 1, st = 1, ghost = 0, kit = 0 } = o; box3(c, C, [0, 200, 0], [700, 400, 500], NP.a, 4, a); const lt = 1 - lid; if (lt > 0) { const b = bb3(C, [0, 420, 0]); if (b) G(c, b.x, b.y, 200 * b.s, col(NP.c), .15 * lt * a); }
  const cb = bb3(C, [-80, 0, 0]); if (cb && cat > 0) { if (ghost > 0) { catV(c, cb.x - 6, cb.y, .75 * cb.s, a * cat * .65, NP.c, 1); catV(c, cb.x + 6, cb.y, .75 * cb.s, a * cat * .65, NP.d, -1); } else catV(c, cb.x, cb.y, .75 * cb.s, a * cat, st > 0 ? NP.c : NP.d, st); }
  const ab = bb3(C, [250, 300, -150]); if (ab && atom > 0) { G(c, ab.x, ab.y, 50 * ab.s, col(NP.c), atom * a); G(c, ab.x, ab.y, 14 * ab.s, WHT, atom * a); }
  if (kit > 0) { const gb = bb3(C, [250, 120, -150]); if (gb) geigerN(c, gb.x, gb.y, .7 * gb.s, 0, kit * a); const vb = bb3(C, [120, 60, 150]); if (vb) vialN(c, vb.x, vb.y, .8 * vb.s, 0, kit * a); } }
function chainNode(c, x, y, k, T, dbl = 0, a = 1) { const draw = (dx, c0, st) => { if (k === 0) { G(c, x + dx, y, 50, col(c0), a); G(c, x + dx, y, 14, WHT, a); if (st < 0) { G(c, x + dx + 40, y - 30, 12, col(c0), a); } } else if (k === 1) geigerN(c, x + dx, y, 1, st < 0 ? 1 : 0, a); else if (k === 2) vialN(c, x + dx, y, 1, st < 0 ? .6 : 0, a); else catV(c, x + dx, y + 70, .6, a, c0, st); };
  if (dbl <= 0) draw(0, NP.c, 1); else { draw(-dbl * 14, NP.c, 1); c.save(); c.globalAlpha *= dbl; draw(dbl * 14, NP.d, -1); c.restore(); } }
function doorSign(c, x, y, s, op = 0, a = 1, lit = 0) { use('doorSign'); doorN(c, x, y + 220 * s, op, false, s, a); nl(c, cpts(x, y - 30 * s, 40 * s, 40), NRED, 5, a); nl(c, [[x - 28 * s, y - 2 * s], [x + 28 * s, y - 58 * s]], NRED, 5, a); if (lit > 0) G(c, x, y - 30 * s, 100 * s, col(NRED), .4 * lit * a); }
function glassN(c, x, y, s, a = 1, c0 = NP.a) { nl(c, [[x - 24 * s, y - 60 * s], [x - 16 * s, y - 20 * s], [x, y - 10 * s], [x + 16 * s, y - 20 * s], [x + 24 * s, y - 60 * s]], c0, 3, a); nl(c, [[x, y - 10 * s], [x, y + 30 * s], [x - 18 * s, y + 30 * s], [x + 18 * s, y + 30 * s]], c0, 3, a); }
function scissorsN(c, x, y, s, op, a = 1) { use('scissorsN'); for (const sg of [-1, 1]) { c.save(); c.translate(x, y); c.rotate(sg * op * .5); nl(c, [[0, 0], [110 * s, 0]], WHT, 5, a); nl(c, cpts(-40 * s, sg * 20 * s, 22 * s, 30), WHT, 4, a); c.restore(); } }
function javelinN(c, x, y, an, a = 1) { nl(c, [[x, y], [x - Math.cos(an) * 220, y - Math.sin(an) * 220]], NP.a, 4, a); nl(c, [[x, y], [x - Math.cos(an - .2) * 26, y - Math.sin(an - .2) * 26]], NP.a, 4, a); nl(c, [[x, y], [x - Math.cos(an + .2) * 26, y - Math.sin(an + .2) * 26]], NP.a, 4, a); }
function pentaN(c, x, y, r, a = 1) { use('pentaN'); for (const f of [1, .62]) nl(c, Array.from({ length: 6 }, (_, k) => [x + Math.cos(-Math.PI / 2 + k * TAU / 5) * r * f, y + Math.sin(-Math.PI / 2 + k * TAU / 5) * r * f * .7]), NP.e, f === 1 ? 5 : 3, a); }
function radarN(c, x, y, r, T, a = 1) { use('radarN'); for (let k = 1; k <= 3; k++) nl(c, cpts(x, y, r * k / 3, 60), NP.a, 3, .5 * a); const an = T * 1.4; for (let k = 0; k < 8; k++) nl(c, [[x, y], [x + Math.cos(an - k * .05) * r, y + Math.sin(an - k * .05) * r]], NP.a, 4, a * (1 - k / 8) * .8); for (let k = 0; k < 4; k++) { const ba = k * 1.7 + 1, br = r * (.3 + .15 * k), d = ((an - ba) % TAU + TAU) % TAU; G(c, x + Math.cos(ba) * br, y + Math.sin(ba) * br, 14, col(NP.c), a * Math.max(0, 1 - d / 2)); } }
function mainframeN(c, x, y, s, T, a = 1) { use('mainframeN'); for (let k = 0; k < 3; k++) { const xx = x + (k - 1) * 150 * s; box(c, xx, y, 130 * s, 300 * s, NP.e, 4, a); for (const dy of [-80, 0]) { nl(c, cpts(xx, y + dy * s, 30 * s, 30), NP.a, 3, a); nl(c, [[xx, y + dy * s], [xx + Math.cos(T * 3 + k + dy) * 30 * s, y + dy * s + Math.sin(T * 3 + k + dy) * 30 * s]], NP.a, 2, a); } for (let j = 0; j < 4; j++) G(c, xx - 40 * s + j * 26 * s, y + 90 * s, 6, col((Math.floor(T * 5) + j + k) % 3 ? NP.e : NP.c), a); } }
function guitarN(c, x, y, s, a = 1) { use('guitarN'); nl(c, cpts(x, y, 60 * s, 40, 52 * s), NP.b, 5, a); nl(c, cpts(x + 70 * s, y - 20 * s, 44 * s, 40, 40 * s), NP.b, 5, a); nl(c, [[x + 100 * s, y - 40 * s], [x + 260 * s, y - 150 * s]], NP.b, 6, a); }
function noteG(c, x, y, s, a = 1, c0 = NP.c) { nl(c, cpts(x, y, 12 * s, 20, 9 * s), c0, 4, a); nl(c, [[x + 12 * s, y], [x + 12 * s, y - 50 * s], [x + 34 * s, y - 40 * s]], c0, 4, a); }
function scaleLadder(c, x0, x1, y, T, a = 1, cut = -1) { use('scaleLadder'); nl(c, [[x0, y], [x1, y]], NP.e, 3, a); const n = 6, items = ['atom', 'mol', 'virus', 'cat', 'you', 'planet']; for (let k = 0; k < n; k++) { const x = lerp(x0, x1, k / (n - 1)), q = cut >= 0 && x < cut; const c0 = q ? NP.d : NP.c;
  if (k === 0) { G(c, x, y - 60, 30, col(c0), a); G(c, x, y - 60, 8, WHT, a); } else if (k === 1) { for (let j = 0; j < 3; j++) G(c, x - 20 + j * 20, y - 60 + (j % 2) * 14, 16, col(c0), a); } else if (k === 2) { nl(c, cpts(x, y - 60, 26, 20), c0, 4, a); for (let j = 0; j < 8; j++) { const an = j * TAU / 8; nl(c, [[x + Math.cos(an) * 26, y - 60 + Math.sin(an) * 26], [x + Math.cos(an) * 38, y - 60 + Math.sin(an) * 38]], c0, 3, a); } } else if (k === 3) catV(c, x, y - 20, .35, a, c0, 1); else if (k === 4) rig(c, x, y - 4, 110, PZ.stand, c0, { a, glow: .4 }); else sph2(c, x, y - 70, 46, T, c0, a);
  if (q) { const P0 = []; for (let j = 0; j <= 20; j++) P0.push([x - 40 + j * 4, y + 30 + 6 * Math.sin(j * .9 + T * 5)]); nl(c, P0, NP.d, 2, .6 * a); } } }

// ---------------- II. THE CAT ----------------
seq('e2_1', [
  [null, (c, t, T, K) => { // 1935: Erwin Schrödinger decided to show how ridiculous this gets
    note(c, '1935', 330, 240, { size: 62, k: 'g', u: (t - .4) * 1.5 }); note(c, 'ERWIN SCHRÖDINGER', 1480, 240, { size: 44, k: 'w', u: (t - K[0]) * 1.2 }); chalkboard(c, 1060, 540, 760, 420, 1); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
    const du = uu(t, .6, 2.4, EZ.io); const B = [[820, 640], [1120, 640], [1120, 460], [820, 460], [820, 640]]; don(c, B, du, NP.a, 4, 1); if (du > .5) { catV(c, 940, 630, .45, uu(t, 1.6, .5), NP.c, 1); G(c, 1060, 500, 20, col(NP.c), uu(t, 1.8, .4)); }
    const ru = uu(t, K[1] - .3, .5, EZ.back); if (ru > 0) qN(c, 1300, 520, 90 * ru, ru); rig(c, 520, 880, 340, ru > .5 ? { ...PZ.shrug, fac: 1 } : { ...PZ.standS, fac: 1, sr: 1.4, er: .4 }, NP.a);
  }, ['erwin', 'ridiculous'], .04],
]);
seq('e2_2', [
  [null, (c, t, T, K) => { // a cat in a sealed box, with a single radioactive atom
    const C = orbit([0, 200, 0], -.7 + t * .08, .35, 2100, 1100); box3cat(c, C, T, { lid: uu(t, K[0] - .3, .6), atom: uu(t, K[1] - .5, .5), cat: uu(t, .2, .5) }); const lb = bb3(C, [0, 400, 0]); const lu = uu(t, K[0] - .3, .6); if (lb && lu > 0 && lu < 1) shock(c, t, K[0] + .3, lb.x, lb.y, NP.a, 140, .5);
    const ab = bb3(C, [250, 300, -150]); if (ab) note(c, 'ATOM', ab.x + 60, ab.y - 60, { size: 30, u: (t - K[1]) * 1.4 });
  }, ['sealed', 'atom'], .03],
  [['in', 1], (c, t, T, K) => { // in the next hour, a 50/50 chance the atom decays
    const hu = cl(t / 4.0); nl(c, cpts(620, 520, 200, 80), NP.a, 5, 1); for (let k = 0; k < 12; k++) { const an = k * TAU / 12; nl(c, [[620 + Math.cos(an) * 180, 520 + Math.sin(an) * 180], [620 + Math.cos(an) * 200, 520 + Math.sin(an) * 200]], NP.a, 3, .7); } lit(c, () => { c.fillStyle = `rgba(${col(NP.c)},.18)`; c.beginPath(); c.moveTo(620, 520); c.arc(620, 520, 190, -Math.PI / 2, -Math.PI / 2 + TAU * hu); c.fill(); }); nl(c, [[620, 520], [620 + Math.cos(-Math.PI / 2 + TAU * hu) * 160, 520 + Math.sin(-Math.PI / 2 + TAU * hu) * 160]], NP.c, 6, 1); note(c, '1 HOUR', 620, 790, { size: 36, u: (t - .3) * 1.4 });
    const cu = uu(t, K[0] - .6, .6); note(c, '50/50', 1320, 300, { size: 60, k: 'g', u: cu * 1.5 }); if (cu > 0) { G(c, 1200, 540, 60, col(NP.c), cu); G(c, 1200, 540, 14, WHT, cu); lab(c, '?', 1320, 560, 70, cu, 'w'); const du = uu(t, K[1] - .3, .8); G(c, 1440, 540, 50, col(NP.d), cu * .7); for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; G(c, 1440 + ph * 160, 540 - ph * 80, 10, col(NP.d), cu * du * (1 - ph)); } }
  }, ['chance', 'decays'], .03],
  ['if', (c, t, T, K) => { // detector fires, hammer breaks a vial of poison, and the cat dies
    nl(c, [[200, 820], [1720, 820]], NP.e, 3, .5); G(c, 330, 620, 50, col(NP.c), 1); G(c, 330, 620, 14, WHT, 1); const f = uu(t, K[0] - .3, .3); geigerN(c, 560, 620, 1.4, f, 1); if (f > 0) { for (let k = 0; k < 3; k++) { const ph = cl((t - K[0] + .3) * 2 - k * .2); G(c, lerp(330, 500, ph), 620, 10, col(NP.d), (1 - ph)); } }
    const hu = uu(t, K[1] - .5, .6, EZ.i); nl(c, [[860, 820], [860, 380], [980, 380]], NP.e, 4, .7); hammerN(c, 980, 380, lerp(-1.2, .55, hu), 1.1, 1); const br = uu(t, K[2] - .2, .8, EZ.o); vialN(c, 1010, 650, 1.5, br, 1); if (br > 0) shock(c, t, K[2] - .2, 1010, 650, NP.b, 160, .6);
    const du = uu(t, K[3] - .4, .8); catV(c, 1450, 820, .9, 1 - .5 * du, du > .5 ? NP.e : NP.c, du > .5 ? -1 : 1);
  }, ['fires', 'hammer', 'vial', 'dies'], .03],
]);
seq('e2_3', [
  [null, (c, t, T, K) => { // the atom is in a superposition: decayed and not decayed
    const su = uu(t, K[0] - .4, 1.2, EZ.io); const ox = 110 * su; G(c, 960 - ox, 520, 160, col(NP.c), .5); G(c, 960 - ox, 520, 40, WHT, .9); c.save(); c.globalAlpha *= su; G(c, 960 + ox, 520, 160, col(NP.d), .5); G(c, 960 + ox, 520, 30, WHT, .7); for (let k = 0; k < 3; k++) { const ph = (t * .6 + k / 3) % 1; G(c, 960 + ox + ph * 260, 520 - ph * 160, 14, col(NP.d), 1 - ph); } c.restore();
    note(c, 'SUPERPOSITION', 960, 820, { size: 50, k: 'c', u: (t - K[0]) * 1.2 }); const du = uu(t, K[1] - .3, .5); if (du > 0) { nl(c, cpts(960 - ox, 520, 190, 70), NP.c, 3, du * .6); nl(c, cpts(960 + ox, 520, 190, 70), NP.d, 3, du * .6); }
  }, ['superposition', ['decayed', 1]], .03],
  ['but', (c, t, T, K) => { // the detector is connected to the atom; poison to detector; cat to poison
    const X = [360, 760, 1160, 1560]; for (let k = 0; k < 4; k++) chainNode(c, X[k], 520, k, T, 0, k === 0 ? 1 : uu(t, (k === 1 ? 0 : K[k - 2]) - .1, .4)); for (let k = 0; k < 3; k++) { const u = uu(t, K[k] - .4, .6, EZ.io); if (u > 0) { don(c, [[X[k] + 80, 520], [X[k + 1] - 80, 520]], u, NP.e, 4, 1); if (u >= 1) chainN(c, [X[k] + 80, 520], [X[k + 1] - 80, 520], 1, NP.a); } }
  }, [['connected', 0], ['connected', 1], ['connected', 2]], .03],
  ['so', (c, t, T, K) => { // follow the equation honestly and the whole chain ends up in superposition
    const X = [360, 760, 1160, 1560], sp = uu(t, K[1] - .8, 2.6, EZ.io); for (let k = 0; k < 3; k++) chainN(c, [X[k] + 80, 520], [X[k + 1] - 80, 520], 1, NP.a); for (let k = 0; k < 4; k++) { const d = cl(sp * 4 - k); chainNode(c, X[k], 520, k, T, d, 1); }
    call(c, [[EQ_S, ...AC]], 960, 260, 60, uu(t, K[0] - .4, .5)); const su = uu(t, K[2] - .3, .6); if (su > 0) { nl(c, cr([[260, 380], [960, 340], [1660, 380], [1660, 700], [960, 740], [260, 700], [260, 380]], 10), NP.d, 3, su * .6); }
  }, ['equation', 'chain', ['superposition', 1]], .03],
  [['a', 1], (c, t, T, K) => { // a cat alive and dead at once, until someone opens the box
    const C = orbit([0, 200, 0], -.35 + Math.sin(t * .3) * .2, .3, 1800, 1100); const ou = uu(t, K[2] - .3, 1.0, EZ.io); box3cat(c, C, T, { lid: 1 - ou, ghost: 1, kit: 1, atom: .6 });
    const ab = bb3(C, [-80, 260, 0]); if (ab) { note(c, 'ALIVE', ab.x - 150, ab.y - 120, { size: 34, k: 'c', u: (t - K[0]) * 1.4 }); note(c, 'DEAD', ab.x + 150, ab.y - 120, { size: 34, k: 'w', u: (t - K[1]) * 1.4 }); }
    if (ou > 0) { const hb = bb3(C, [-300, 480, -200]); if (hb) rig(c, hb.x - 200, 900, 300, { ...PZ.reach, fac: 1 }, NP.you, { a: ou }); }
  }, ['alive', 'dead', 'opens'], .03],
]);
seq('e2_4', [
  [null, (c, t, T, K) => { // Schrödinger didn't think the cat was really both. that was his point.
    catV(c, 1160, 760, 1.1, .6, NP.c, 1); catV(c, 1180, 760, 1.1, .6, NP.d, -1); const xu = uu(t, K[0] - .2, .3, EZ.back); if (xu > 0) crossN(c, 1170, 620, 160 * xu, xu, 16); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
    const pu = uu(t, K[1] - .3, .4); rig(c, 560, 880, 360, pu > .5 ? { ...PZ.point, fac: 1 } : { ...PZ.shrug, fac: 1 }, NP.a); if (pu > 0) G(c, 960, 520, 300, col(NP.a), .08 * pu);
  }, ['both', 'point'], .04],
  ['somewhere', (c, t, T, K) => { // somewhere between atom and cat, quantum rules stop and normal reality starts
    const cx = lerp(560, 1260, (Math.sin(t * 1.1) + 1) / 2); scaleLadder(c, 360, 1560, 700, T, 1, cx); c.save(); c.setLineDash([12, 12]); nl(c, [[cx, 300], [cx, 820]], NRED, 4, .9); c.restore(); G(c, cx, 300, 40, col(NRED), .6);
    note(c, 'QUANTUM', 560, 860, { size: 32, k: 'c', u: (t - K[0]) * 1.4 }); note(c, 'EVERYDAY', 1360, 860, { size: 32, u: (t - K[1]) * 1.4 });
  }, ['quantum', 'start'], .03],
  ['so', (c, t, T, K) => { // so where? and why?
    scaleLadder(c, 360, 1560, 700, T, .5, 960); const wu = uu(t, K[0] - .2, .4, EZ.back); if (wu > 0) qN(c, 860, 400, 110 * wu, wu); const yu = uu(t, K[1] - .2, .4, EZ.back); if (yu > 0) qN(c, 1080, 360, 90 * yu, yu);
  }, ['where', 'why'], .04],
]);
seq('e2_5', [
  [null, (c, t, T, K) => { // the measurement problem
    dialN(c, 960, 600, 260, .5 + .35 * Math.sin(T * 1.4), 1); note(c, 'THE MEASUREMENT PROBLEM', 960, 260, { size: 50, k: 'c', u: (t - K[0] + .9) * 1.1 }); qN(c, 960, 560, 70, uu(t, K[0] - .3, .5));
  }, ['problem'], .04],
  [['and', 0], (c, t, T, K) => { // Niels Bohr and Werner Heisenberg, 1920s, the Copenhagen interpretation
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); skylineN(c, 880, 14, NP.e, .4, 260, 1660, 220); rig(c, 760, 880, 360, { ...PZ.point, fac: 1 }, NP.a, { a: uu(t, K[0] - .4, .5) }); rig(c, 1160, 880, 360, { ...PZ.standS, fac: -1, sr: .6, er: 1.5 }, NP.b, { a: uu(t, K[1] - .4, .5) });
    note(c, 'NIELS BOHR', 760, 400, { size: 38, k: 'w', u: (t - K[0]) * 1.3 }); note(c, 'WERNER HEISENBERG', 1160, 340, { size: 38, k: 'w', u: (t - K[1]) * 1.3 }); note(c, '1920s', 330, 240, { size: 56, k: 'g', u: (t - K[2]) * 1.4 }); note(c, 'COPENHAGEN', 1500, 240, { size: 40, u: (t - K[3]) * 1.3 });
  }, ['niels', 'werner', '1920s', 'copenhagen'], .03],
  ["don't", (c, t, T, K) => { // don't ask. quantum mechanics tells you the odds of what you'll measure.
    doorSign(c, 600, 480, 1.1, 0, 1, uu(t, 0, .5)); const ou = uu(t, K[1] - .5, .8); const B = [.15, .45, .25, .15]; B.forEach((v, k) => { const h = 360 * v * ou; barR(c, 1130 + k * 120, 820, 1190 + k * 120, 820 - h, [NP.c, NP.a, NP.b, NP.d][k], 1); }); nl(c, [[1080, 820], [1640, 820]], NP.e, 3, ou); if (ou > 0) note(c, 'ODDS', 1340, 300, { size: 40, k: 'g', u: ou * 1.5 });
  }, ['ask', 'odds'], .03],
  ["what's", (c, t, T, K) => { // what's really going on in between isn't a question physics has to answer
    arrowN(c, [300, 540], [700, 540], NP.c, 5, 1, 20); solid(c, () => { c.fillStyle = '#000'; c.fillRect(760, 380, 400, 320); }); box(c, 960, 540, 400, 320, NP.e, 6, 1); for (let k = 0; k < 3; k++) { const h = [120, 220, 90][k]; barR(c, 1340 + k * 70, 720, 1380 + k * 70, 720 - h, NP.c, .9); }
    const bu = uu(t, K[0] - .3, .6); qN(c, 960, 540, 80, bu * .5); const lu = uu(t, K[1] - .3, .5, EZ.back); if (lu > 0) padlockN(c, 960, 520, .8, 0, lu, NP.a);
  }, ['between', ['answer', 1]], .04],
]);
seq('e2_6', [
  [null, (c, t, T, K) => { // and it worked. brilliantly.
    for (const [x, y, r, d] of [[860, 520, 110, 1], [1060, 470, 80, -1], [1040, 640, 60, 1]]) gearN(c, x, y, r, T * d * 1.2, NP.c, 1, 10); const bu = uu(t, K[1] - .3, .5); if (bu > 0) { shock(c, t, K[1] - .1, 960, 540, NP.c, 420, .9); emit(c, T, { x: 960, y: 540, burst: 1, t0: K[1] - .1, n: 40, sp: 420, life: 1.1, r: 6, c0: NP.c }); }
  }, ['worked', 'brilliantly'], .04],
  ['that', (c, t, T, K) => { // lasers, transistors, MRI machines, the chip in your phone
    const u = (k) => uu(t, K[k] - .3, .5, EZ.back); const u0 = u(0); if (u0 > 0) { box(c, 400, 400, 120, 70, NP.a, 4, u0); const L = 380 * u0; nl(c, [[460, 400], [460 + L, 400]], NRED, 6, u0); G(c, 460 + L, 400, 40, col(NRED), u0); }
    const u1 = u(1); if (u1 > 0) { box(c, 1300, 380, 100, 80, NP.a, 4, u1); for (let k = -1; k <= 1; k++) nl(c, [[1300 + k * 30, 420], [1300 + k * 30, 500]], NP.a, 4, u1); }
    const u2 = u(2); if (u2 > 0) { nl(c, cpts(560, 720, 130, 60, 130), NP.b, 8, u2); nl(c, [[380, 760], [760, 760]], NP.e, 4, u2); rig(c, 560, 742, 200, { ...PZ.stand, ground: false, rot: -Math.PI / 2 }, NP.you, { a: u2, glow: .4 }); }
    const u3 = u(3); if (u3 > 0) { phoneN(c, 1320, 720, .7 * u3, u3, NP.c); chipN(c, 1320, 700, .6 * u3, 4, u3, NP.c); }
  }, ['lasers', 'transistors', 'mri', 'phone'], .03],
  ['a', (c, t, T, K) => { // a whole generation learned to stop worrying and calculate
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const x = 420 + k * 220 + r * 40, y = 520 + r * 150; nl(c, [[x - 20, y - 50], [x + 90, y - 50]], NP.e, 3, .6); rig(c, x - 40, y, 150, { ...PZ.writeS, fac: 1 }, NP.a, { glow: .4 }); }
    const cu = uu(t, K[1] - .5, .6); const S = ['∫', 'Σ', '=', 'ψ', '∂', '≈']; for (let k = 0; k < 12; k++) { const ph = (t * .3 + k / 12) % 1; lab(c, S[k % 6], 400 + ((k * 137) % 1200), 470 - ph * 260, 40, (1 - ph) * (.4 + .6 * cu), 'c'); }
  }, ['physicists', 'calculate'], .03],
]);
seq('e2_7', [
  [null, (c, t, T, K) => { // but a few couldn't stop worrying
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const x = 420 + k * 220 + r * 40, y = 520 + r * 150, odd = (r === 1 && k === 3) || (r === 2 && k === 1); const u = odd ? uu(t, .4 + (r - 1) * .4, .6) : 0; rig(c, x - 40, y, 150, u > .5 ? { ...PZ.lookUpS, fac: 1 } : { ...PZ.writeS, fac: 1 }, odd && u > 0 ? NP.you : NP.e, { glow: .4 }); if (u > 0) qN(c, x - 40, y - 210, 36, u); }
  }, ['worrying'], .04],
  ['because', (c, t, T, K) => { // "don't ask" isn't an answer: it's a door with a sign on it
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); doorSign(c, 1180, 420, 1.4, 0, 1, uu(t, K[2] - .3, .4)); const wu = uu(t, K[1] - 1.0, 1.4, EZ.io); rig(c, lerp(400, 820, wu), 880, 340, wu > 0 && wu < 1 ? walkP(wu * 14) : { ...PZ.think, fac: 1 }, NP.you);
  }, ['answer', 'door', 'sign'], .04],
]);

// ---------------- III. THE IDEA ----------------
seq('e3_1', [
  [null, (c, t, T, K) => { // mid-1950s: Everett, a graduate student at Princeton, studying under John Wheeler
    note(c, 'MID-1950s', 330, 240, { size: 56, k: 'g', u: (t - .3) * 1.4 }); note(c, 'HUGH EVERETT', 700, 330, { size: 38, k: 'w', u: (t - K[0]) * 1.3 }); note(c, 'JOHN WHEELER', 1240, 330, { size: 38, k: 'w', u: (t - K[1]) * 1.3 });
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); chalkboard(c, 960, 600, 360, 260, 1); call(c, [['ψ', ...AC]], 960, 630, 120, .8); rig(c, 700, 880, 330, { ...PZ.standS, fac: 1, hd: .1 }, NP.you); rig(c, 1240, 880, 370, { ...PZ.point, fac: -1 }, NP.a, { a: uu(t, K[1] - .5, .5) });
  }, ['hugh', 'john'], .04],
  ['and', (c, t, T, K) => { // legend has it: a late-night, drink-fuelled argument with a couple of physicists, one defending Bohr
    windowN(c, 1460, 330, 240, 260, T, 1); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); box(c, 960, 700, 560, 20, NP.e, 4, 1); for (const x of [820, 960, 1100]) glassN(c, x, 660, 1, 1, NP.c);
    const au = uu(t, K[0] - .4, .6); rig(c, 600, 880, 320, { ...PZ.point, fac: 1 }, NP.you); rig(c, 1320, 880, 320, au > .5 ? { ...PZ.shrug, fac: -1 } : { ...PZ.standS, fac: -1 }, NP.b); rig(c, 960, 880, 300, { ...PZ.think, fac: -1 }, NP.a);
    if (au > 0) for (let k = 0; k < 2; k++) bolt(c, [700, 520 + k * 30], [1220, 520 + k * 30], Math.floor(T * 7) + k, k ? NP.b : NP.you, 2, au * .7); const du = uu(t, K[1] - .3, .5); if (du > 0) { doorSign(c, 1320, 340, .35, 0, du, 0); }
  }, ['argument', 'defender'], .03],
]);
seq('e3_2', [
  [null, (c, t, T, K) => { // Everett's move was simple. almost insultingly simple.
    box(c, 760, 520, 640, 300, NP.c, 5, 1); for (let k = 0; k < 3; k++) gearN(c, 640 + k * 130, 520, 40, T * (k % 2 ? -1 : 1), NP.c, .7, 8); box(c, 1220, 520, 160, 160, NRED, 5, 1); lab(c, '!', 1220, 524, 80, 1, 'r'); for (const y of [460, 580]) nl(c, cpts(1140, y, 14, 20), NP.a, 4, 1);
    const su = uu(t, K[0] - .3, .4); rig(c, 1560, 880, 300, su > .5 ? { ...PZ.reach, fac: -1 } : { ...PZ.think, fac: -1 }, NP.you); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['simple'], .04],
  [['what', 0], (c, t, T, K) => { // what if there's no collapse at all?
    box(c, 760, 520, 640, 300, NP.c, 5, 1); for (let k = 0; k < 3; k++) gearN(c, 640 + k * 130, 520, 40, T * (k % 2 ? -1 : 1) * 1.5, NP.c, .9, 8); const fu = uu(t, K[0] - .3, 1.4, EZ.i); c.save(); c.translate(1220 + 80 * fu, 520 + 420 * fu); c.rotate(fu * 1.4); box(c, 0, 0, 160, 160, NRED, 5, 1 - fu * .7); lab(c, '!', 0, 4, 80, 1 - fu * .7, 'r'); c.restore();
    if (fu > 0) for (const y of [460, 580]) { const p = [1140 + 200 * fu, y + 300 * fu]; nl(c, cpts(p[0], p[1], 14, 20), NP.a, 4, 1 - fu); } G(c, 760, 520, 360, col(NP.c), .1 + .1 * fu);
  }, ['collapse'], .04],
  [['what', 1], (c, t, T, K) => { // what if the equation is right all the way up?
    const pan = 700 * uu(t, .2, 2.6, EZ.io); c.save(); c.translate(0, pan); const sc = [[960, 900, 0], [960, 600, 1], [960, 300, 2], [960, 0, 3], [960, -300, 4], [960, -600, 5]]; nl(c, [[960, 980], [960, -700]], NP.c, 4, .8); flowP(c, [[960, 980], [960, -700]], T, 8, NP.c, .25, 8, 1);
    for (const [x, y, k] of sc) { const xx = x + 220; if (k === 0) { G(c, xx, y, 30, col(NP.c), 1); G(c, xx, y, 8, WHT, 1); } else if (k === 1) catV(c, xx, y + 40, .5, 1, NP.c, 1); else if (k === 2) rig(c, xx, y + 70, 150, PZ.stand, NP.you, { glow: .5 }); else if (k === 3) sph2(c, xx, y, 70, T, NP.a, 1); else if (k === 4) { nl(c, cpts(xx, y, 80, 60, 26), NP.d, 3, 1); G(c, xx, y, 40, col(NP.d), .8); } else galaxyN(c, xx, y, 90, T, 1); } c.restore();
    call(c, [[EQ_S, ...AC]], 620, 540, 54, uu(t, .1, .4)); const uu2 = uu(t, K[0] - .3, .5); if (uu2 > 0) arrowN(c, [620, 640], [620, 380], NP.c, 6, uu2, 24);
  }, ['up'], .03],
]);
seq('e3_3', [
  [null, (c, t, T, K) => { // follow it through: an electron in a superposition, left slit and right slit
    slitIcon(c, 860, 540, 2.4, 1); const u = cl(t / 3.2); for (const [y, k, c0] of [[468, 0, NP.c], [612, 1, NP.d]]) { const P = cr([[360, 540], [600, 540], [860, y], [1200, y + (y - 540) * .6], [1500, 540]], 10); nl(c, P, c0, 3, .35); const hu = uu(t, K[k] - .4, .6); comet(c, P, u, .2, c0, 5, .5 + .5 * hu); G(c, 860, y, 60, col(c0), .6 * hu); }
    note(c, 'LEFT', 860, 330, { size: 34, k: 'c', u: (t - K[0]) * 1.4 }); note(c, 'RIGHT', 860, 760, { size: 34, k: 'w', u: (t - K[1]) * 1.4 });
  }, [['left', 0], ['right', 0]], .03],
  [['you', 0], (c, t, T, K) => { // you measure it. the equation doesn't say the electron picks.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 520, 880, 330, { ...PZ.standS, fac: 1, sr: 1.4, er: .3 }, NP.you); box(c, 820, 600, 200, 140, NP.a, 4, 1); G(c, 1260, 520, 60, col(NP.c), .8); G(c, 1260, 660, 60, col(NP.d), .8); for (const y of [520, 660]) G(c, 1260, y, 14, WHT, 1);
    const pu = uu(t, K[0] - .3, .4, EZ.back); if (pu > 0) { nl(c, [[1100, 420], [1180, 500]], NP.e, 4, pu); crossN(c, 1100, 400, 50 * pu, pu, 10); } G(c, 1260, 590, 200, col(NP.d), .08 + .05 * Math.sin(T * 3));
  }, ['picks'], .04],
  [['it', 2], (c, t, T, K) => { // you become part of the superposition: one version saw left, one saw right
    const su = uu(t, K[0] - .4, 1.4, EZ.io), sp = 260 * su; nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); don(c, cr([[960, 980], [960, 900], [960 - sp, 820]], 6), su, NP.c, 3, .6); don(c, cr([[960, 980], [960, 900], [960 + sp, 820]], 6), su, NP.d, 3, .6);
    rig(c, 960 - sp, 880, 330, { ...PZ.standS, fac: -1 }, NP.c, { a: su > 0 ? .9 : 0 }); rig(c, 960 + sp, 880, 330, { ...PZ.standS, fac: 1 }, NP.d, { a: su > 0 ? .9 : 0 }); if (su <= 0) rig(c, 960, 880, 330, PZ.stand, NP.you);
    const lu = uu(t, K[1] - .3, .5); if (lu > 0) { box(c, 960 - sp - 240, 480, 180, 130, NP.c, 4, lu); G(c, 960 - sp - 280, 480, 26, col(NP.c), lu); note(c, 'LEFT', 960 - sp - 240, 360, { size: 32, k: 'c', u: lu * 1.5 }); }
    const ru = uu(t, K[2] - .3, .5); if (ru > 0) { box(c, 960 + sp + 240, 480, 180, 130, NP.d, 4, ru); G(c, 960 + sp + 280, 480, 26, col(NP.d), ru); note(c, 'RIGHT', 960 + sp + 240, 360, { size: 32, k: 'w', u: ru * 1.5 }); }
  }, [['superposition', 1], ['version', 0], ['version', 1]], .03],
]);
seq('e3_4', [
  [null, (c, t, T, K) => { // each version sees one clean result, writes it down
    for (const [x, c0, L] of [[560, NP.c, 'L'], [1360, NP.d, 'R']]) { nl(c, [[x - 300, 880], [x + 300, 880]], NP.e, 3, .5); deskScene(c, x - 60, 880, 1.0, T, { pose: { ...PZ.writeS }, mon: false, c0 }); const wu = uu(t, K[0] - .3, .8); if (wu > 0) { pageN(c, x + 100, 740, 120, 80, NP.a, 1, wu); lab(c, L, x + 100, 744, 50, wu, L === 'L' ? 'c' : 'w'); } }
    nl(c, [[960, 220], [960, 900]], NP.e, 2, .4);
  }, ['writes'], .04],
  [['each', 2], (c, t, T, K) => { // each would swear the other possibility vanished
    for (const [x, c0, gx, g0] of [[560, NP.c, 760, NP.d], [1360, NP.d, 1160, NP.c]]) { rig(c, x, 880, 330, { ...PZ.standS, fac: x < 960 ? 1 : -1 }, c0); const vu = uu(t, K[0] - .4, .8); G(c, gx, 520, 60, col(g0), .7 * (1 - vu)); if (vu > 0) crossN(c, gx, 520, 50 * vu, vu, 10); } nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['vanished'], .04],
  ['but', (c, t, T, K) => { // from the whole universe's point of view, nothing vanished. both outcomes happened.
    const W = E04, z = lerp(1.6, .7, uu(t, 0, 2.4, EZ.io)); c.save(); c.translate(960, 600); c.scale(z, z); c.translate(-960, -700); wtDraw(c, W, 1, T, { bub: 1, a: .9, hl: 6 }); c.restore(); const bu = uu(t, K[1] - .3, .6); if (bu > 0) G(c, 960, 400, 600, col(NP.c), .1 * bu);
  }, ['universe', 'both'], .03],
  ['they', (c, t, T, K) => { // they just aren't in contact any more
    const du = uu(t, 0, 2.6, EZ.io); const xl = 760 - 200 * du, xr = 1160 + 200 * du; bubWorld(c, xl, 520, 220, T, 1, () => rig(c, xl, 640, 220, PZ.stand, NP.c, { glow: .5 }), NP.c); bubWorld(c, xr, 520, 220, T, 1, () => rig(c, xr, 640, 220, PZ.stand, NP.d, { glow: .5 }), NP.d);
    const cu = 1 - uu(t, K[0] - .5, .8); c.save(); c.setLineDash([10, 12]); nl(c, [[xl + 220, 520], [xr - 220, 520]], NP.e, 3, cu); c.restore();
  }, ['contact'], .04],
]);
seq('e3_5', [
  [null, (c, t, T, K) => { // Everett called it the relative state formulation
    pageN(c, 960, 540, 640, 760, NP.a, 1, 0); note(c, '"RELATIVE STATE"', 960, 330, { size: 40, k: 'w', u: (t - K[0] + .3) * 1.2 }); note(c, 'FORMULATION', 960, 390, { size: 34, u: (t - K[0] - .3) * 1.2 }); for (let k = 0; k < 8; k++) { const u = uu(t, 1.0 + k * .12, .4); nl(c, [[700, 470 + k * 48], [700 + 520 * u * (k % 3 ? 1 : .7), 470 + k * 48]], NP.e, 3, .7); }
  }, ['relative'], .04],
  ['many', (c, t, T, K) => { // Many Worlds
    pageN(c, 960, 540, 640, 760, NP.a, .5, 0); const su = uu(t, K[0] - .4, .5, EZ.back); if (su > 0) { const W = wtGen(19, [960, 700], 4, 90, .8); wtDraw(c, W, su, T, { bub: su, w: 4 }); } stampN(c, 'MANY WORLDS', 960, 440, lerp(1.8, 1, su), -.08, cl((t - K[0] + .4) / .12), 'g');
  }, ['worlds'], .04],
]);
seq('e3_6', [
  [null, (c, t, T, K) => { // notice what he did: it's the part people get backwards
    box(c, 960, 520, 700, 220, NP.c, 4, 1); call(c, [[EQ_S, ...AC]], 960, 540, 86, 1); const bu = uu(t, K[0] - .4, .8, EZ.io); const an = Math.PI * bu; c.save(); c.translate(960, 780); c.rotate(an); arrowN(c, [-200, 0], [200, 0], NP.you, 6, 1, 26); c.restore();
  }, ['backwards'], .04],
  [['he', 1], (c, t, T, K) => { // he didn't add parallel universes to physics
    box(c, 960, 520, 700, 220, NP.c, 4, 1); call(c, [[EQ_S, ...AC]], 960, 540, 86, 1); lab(c, '+', 520, 540, 120, uu(t, .2, .4), 'w'); for (let k = 0; k < 3; k++) { const u = uu(t, .4 + k * .3, .5); bubWorld(c, 300 - k * 10, 360 + k * 180, 60 * u, T, u, () => {}, [NP.c, NP.d, NP.a][k]); }
    const xu = uu(t, K[0] - .3, .3, EZ.back); if (xu > 0) crossN(c, 380, 540, 200 * xu, xu, 20);
  }, ['physics'], .04],
  [['he', 2], (c, t, T, K) => { // he took something away (the collapse rule) and the parallel worlds were what was left
    const ru = uu(t, K[0] - .3, 1.4, EZ.io); const W = wtGen(23, [960, 860], 5, 150, .7); wtDraw(c, W, 1, T, { bub: uu(t, K[1] - .4, .6), a: lerp(.12, 1, ru) });
    c.save(); c.translate(960, 560 - 700 * ru); c.rotate(.2 * ru); solid(c, () => { c.globalAlpha = .92 * (1 - ru * .5); c.fillStyle = '#0a0508'; c.fillRect(-460, -360, 920, 720); }); box(c, 0, 0, 920, 720, NRED, 6, 1 - ru * .3); note(c, 'COLLAPSE', 0, 0, { size: 60, k: 'r', u: 2 }); c.restore();
  }, ['collapse', 'left'], .03],
  ['they', (c, t, T, K) => { // in the equation the whole time. everyone else had been cutting them out.
    box(c, 960, 360, 760, 200, NP.c, 4, 1); call(c, [[EQ_S, ...AC]], 960, 380, 80, 1); const W = wtGen(29, [960, 900], 4, 120, .75); const cu = uu(t, K[1] - .5, 1.6, EZ.io); const tips = W.B.filter(b => b.d >= 2);
    for (const b of W.B) { const cut = b.d >= 2 ? cl(cu * 3 - (b.k % 3)) : 0; c.save(); c.translate(0, 300 * cut * cut); nl(c, b.P, b.d % 2 ? NP.d : NP.b, 4 - b.d * .5, 1 - cut); c.restore(); } nl(c, [[960, 460], [960, 600]], NP.e, 3, .5);
    if (cu > 0 && cu < 1) scissorsN(c, 960 + 300 * Math.sin(t * 2.4), 640, 1, (Math.sin(t * 12) + 1) / 2, 1);
  }, ['time', 'cutting'], .03],
]);
const E37 = wtGen(57, [960, 1000], 7, 170, .55, -Math.PI / 2, 2, .78);
seq('e3_7', [
  [null, (c, t, T, K) => { // the price of that simplicity is enormous
    const [L, R] = scaleBal(c, 960, 880, .32 + .03 * Math.sin(T), 1, NP.a); call(c, [['ψ', ...AC]], L[0], L[1] - 40, 60, 1); const eu = uu(t, K[0] - .4, 1.0, EZ.o); const W = wtGen(5, [R[0], R[1]], 5, 70 * (.4 + .6 * eu), .8); wtDraw(c, W, eu, T, { bub: eu, w: 3 });
  }, ['enormous'], .04],
  ['if', (c, t, T, K) => { // if Everett's right, the universe is constantly branching into versions of itself
    const g = uu(t, .1, 4.8, EZ.io), pan = 280 * g; c.save(); c.translate(0, pan); wtDraw(c, E37, g, T, { bub: uu(t, 4, .8), w: 5 }); c.restore();
  }, ['branching'], .03],
  ['every', (c, t, T, K) => { // every quantum event that gets amplified into the wider world splits it
    G(c, 300, 540, 30, col(NP.c), 1); G(c, 300, 540, 8, WHT, 1); const au = uu(t, K[0] - .6, 1.6, EZ.io); const P = [[300, 540], [560, 540], [800, 540], [1080, 540]]; don(c, P, au, NP.e, 3, .8); if (au > .35) geigerN(c, 560, 540, 1.2, 1, 1); if (au > .65) speakerN(c, 800, 540, .9, 1); if (au >= 1) crowd(c, 1080, 640, 4, 70, 120, NP.a, 1);
    const su = uu(t, K[1] - .3, .8, EZ.o); if (su > 0) for (const s of [-1, 1]) don(c, cr([[1200, 540], [1340, 540 + s * 60], [1600, 540 + s * 240]], 8), su, s < 0 ? NP.c : NP.d, 4, 1); if (su > 0) shock(c, t, K[1] - .3, 1200, 540, NP.you, 220, .6);
  }, ['amplified', 'splits'], .03],
  ['including', (c, t, T, K) => { // including the ones inside you
    rig(c, 760, 900, 460, PZ.stand, NP.you, { a: .6 }); brainN(c, 760, 380, .35, T, 1, NP.b, 1); for (let k = 0; k < 4; k++) { const ph = (t * .5 + k / 4) % 1, an = -1.2 + k * .8; const x = 760 + Math.cos(an) * (80 + ph * 520), y = 380 + Math.sin(an) * (40 + ph * 260); G(c, x, y, 16, col(k % 2 ? NP.c : NP.d), 1 - ph); }
    const yu = uu(t, K[0] - .3, .6); for (let k = 0; k < 3; k++) rig(c, 1140 + k * 150, 900, 380 - k * 40, PZ.stand, [NP.c, NP.d, NP.a][k], { a: yu * (.5 - k * .12), glow: .4 });
  }, ['you'], .04],
  ['so', (c, t, T, K) => { // a version where the atom never decayed, where the cat's fine, where you're watching a completely different video
    const P = [[480, 520, 0], [960, 420, 1], [1440, 520, 2]]; P.forEach(([x, y, k]) => { const u = uu(t, K[k] - .5, .6, EZ.back); bubWorld(c, x, y, 200 * u, T, u, () => { if (k === 0) { box(c, x, y + 40, 220, 140, NP.a, 4, 1); G(c, x + 60, y + 20, 30, col(NP.c), 1); G(c, x + 60, y + 20, 8, WHT, 1); } else if (k === 1) { catV(c, x, y + 100, .7, 1, NP.c, 1); heartN(c, x + 120, y - 60, 2.2, NP.b, 1); } else { box(c, x, y, 220, 140, NP.d, 4, 1); for (let j = 0; j < 3; j++) G(c, x - 60 + j * 60, y, 20, col([NP.c, NP.a, NP.b][j]), .8); rig(c, x - 70, y + 170, 130, { ...PZ.standS, fac: 1 }, NP.you, { glow: .4 }); } }, [NP.c, NP.d, NP.a][k]); });
  }, ['decayed', 'fine', 'video'], .03],
]);

// ---------------- IV. THE MAN ----------------
seq('e4_1', [
  [null, (c, t, T, K) => { // you'd think it would make someone famous. it did the opposite.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const fu = uu(t, K[0] - .4, .5), ou = uu(t, K[1] - .2, .6); const sp = (1 - ou); frustumN(c, 960, 180, Math.PI / 2, .22, 760, NP.c, .8 * sp); floorGlow(c, 960, 880, 260, NP.c, .5 * sp); rig(c, 960, 880, 360, PZ.standS, NP.you, { a: lerp(1, .35, ou) });
    if (fu > 0 && ou < 1) for (let k = 0; k < 6; k++) { const ph = ((t * 1.3 + k * .37) % 1); G(c, 360 + k * 240, 500 + (k % 2) * 120, 60 * (1 - ph), '255,255,255', (1 - ph) * fu * sp); }
  }, ['famous', 'opposite'], .04],
]);
seq('e4_2', [
  [null, (c, t, T, K) => { // Wheeler liked it, but he was nervous
    note(c, 'JOHN WHEELER', 960, 240, { size: 42, k: 'w', u: (t - K[0] + 1.2) * 1.3 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const nu = uu(t, K[1] - .3, .6); rig(c, 900 + 3 * Math.sin(T * 18) * nu, 880, 380, { ...PZ.standS, fac: 1, sr: 1.3, er: .6, sl: 1.2, el: .7 }, NP.a); pageN(c, 1080, 560, 150, 190, NP.a, 1, 1, -.1);
    const lu = uu(t, K[0] - .3, .4, EZ.back); if (lu > 0) checkN(c, 1240, 400, .15 * lu, lu); for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; G(c, 860 + k * 20, 470 + ph * 70, 7, col(NP.a), nu * (1 - ph)); }
  }, ['liked', 'nervous'], .04],
  [['wheeler', 1], (c, t, T, K) => { // Wheeler had trained under Niels Bohr, and Bohr's view ruled physics
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const bu = uu(t, K[0] - .4, .6); pedestal(c, 960, 300, 150, bu, NP.b); rig(c, 960, 290, 230, { ...PZ.standS, fac: -1, sr: .6, er: 1.4 }, NP.b, { a: bu }); note(c, 'NIELS BOHR', 960, 200, { size: 36, k: 'w', u: (t - K[0]) * 1.3 });
    rig(c, 640, 880, 300, { ...PZ.lookUpS, fac: 1 }, NP.a); const ru = uu(t, K[1] - .5, 1.0); crowd(c, 1340, 880, 5, 80, 170, NP.e, ru); if (ru > 0) for (let k = 0; k < 5; k++) don(c, [[1180 + k * 80, 700], [1000, 520]], ru, NP.b, 2, .4);
  }, ['bohr', 'ruled'], .04],
  ['so', (c, t, T, K) => { // 1956: Wheeler goes to Copenhagen to get Bohr's blessing. it didn't go well.
    note(c, '1956', 330, 240, { size: 60, k: 'g', u: (t - .4) * 1.4 }); const A = cr([[420, 640], [960, 300], [1500, 640]], 18); nl(c, A, NP.e, 3, .6); G(c, 420, 640, 30, col(NP.a), 1); G(c, 1500, 640, 30, col(NP.b), 1); note(c, 'PRINCETON', 420, 720, { size: 30, u: 2 }); note(c, 'COPENHAGEN', 1500, 720, { size: 30, u: (t - K[0]) * 1.4 });
    const fu = uu(t, .6, K[0] + .4, EZ.io); const p = ptAt(A, fu); G(c, p[0], p[1], 40, col(NP.a), 1); G(c, p[0], p[1], 10, WHT, 1); const bu = uu(t, K[1] - .3, .6); if (bu > 0) pageN(c, 1500, 560 - 40 * bu, 80, 100, NP.a, bu, 1);
    const wu = uu(t, K[2] - .3, .5, EZ.back); if (wu > 0) { crossN(c, 1500, 480, 60 * wu, wu, 10); G(c, 1500, 560, 160, col(NRED), .2 * wu); }
  }, ['copenhagen', 'blessing', 'well'], .03],
]);
seq('e4_3', [
  [null, (c, t, T, K) => { // Everett cuts his thesis down to roughly a quarter, softening the attack
    const cu = uu(t, K[0] - .3, 1.0, EZ.io); for (let k = 0; k < 16; k++) { const keep = k < 4, fly = keep ? 0 : cu; const x = 760 + fly * (400 + (k * 61) % 500), y = 760 - k * 22 - fly * (200 + (k * 37) % 300); pageN(c, x, y, 300, 50, NP.a, 1 - fly * .8, 0, fly * (k % 2 ? .6 : -.6)); }
    if (cu > 0 && cu < 1) scissorsN(c, 960, 600, 1.3, (Math.sin(t * 14) + 1) / 2, 1); note(c, '~1/4', 760, 360, { size: 60, k: 'g', u: (t - K[1]) * 1.4 }); const su = uu(t, K[2] - .3, .8); if (su > 0) { for (let k = 0; k < 3; k++) arrowN(c, [1200, 420 + k * 60], [lerp(1600, 1300, su), 420 + k * 60], NRED, 4, (1 - su) * .8, 16); }
  }, ['cut', 'quarter', 'softening'], .03],
  ["wheeler's", (c, t, T, K) => { // he wanted it javelin proof
    pageN(c, 960, 540, 260, 340, NP.a, 1, 1); const su = uu(t, K[0] - .4, .6); nl(c, cpts(960, 540, 260, 80, 280), NP.c, 6, su); G(c, 960, 540, 280, col(NP.c), .12 * su);
    for (let k = 0; k < 3; k++) { const t0 = K[0] + .2 + k * .6, u = uu(t, t0, .4, EZ.i), an = [.1, -.25, .35][k], y0 = 380 + k * 140; if (t < t0) continue; const hitx = 960 - 270, x = lerp(200, hitx, u); if (u < 1) javelinN(c, x, y0 + (540 - y0) * u * .3, an, 1); else { const b = uu(t, t0 + .4, .6); javelinN(c, hitx - 200 * b, y0 + 240 * b * b, an + b * 2, 1 - b); if (b < .2) shock(c, t, t0 + .4, hitx, y0, NP.c, 100, .4); } }
  }, ['javelin'], .04],
  [['the', 1], (c, t, T, K) => { // the short version was accepted in 1957 and published that summer
    pageN(c, 760, 540, 300, 400, NP.a, 1, 1); stampN(c, '1957', 760, 560, lerp(1.6, 1, uu(t, K[0] - .4, .3)), -.12, cl((t - K[0] + .4) / .12), 'g'); const pu = uu(t, K[2] - .3, .8, EZ.back); if (pu > 0) { box(c, 1240, 540, 320 * pu, 420 * pu, NP.c, 5, pu); for (let k = 0; k < 6; k++) nl(c, [[1120, 420 + k * 50], [1360, 420 + k * 50]], NP.e, 3, pu * .7); } const su = uu(t, K[3] - .3, .6); if (su > 0) sunN2(c, 1460, 280, 50, T, su);
  }, ['accepted', '1957', 'published', 'summer'], .03],
  [['and', 1], (c, t, T, K) => { // then it sank almost without a trace. one prominent scientist dismissed it.
    for (let k = 0; k < 30; k++) { const x = 200 + k * 52; nl(c, [[x, 460 + 8 * Math.sin(T * 1.6 + k * .5)], [x + 52, 460 + 8 * Math.sin(T * 1.6 + (k + 1) * .5)]], NP.a, 3, .7); } const su = uu(t, K[0] - .4, 2.6, EZ.io); pageN(c, 960, lerp(380, 860, su), 160, 210, NP.a, 1 - su * .9, 1, su * .6); if (su > .05 && su < .5) rippleN(c, 960, 460, t, NP.a, (1 - su * 2), 40, 300, 3);
    const du = uu(t, K[2] - .4, .6); if (du > 0) { rig(c, 1440, 440, 220, { ...PZ.wave, fac: -1 }, NP.e, { a: du, glow: .4 }); } nl(c, [[1300, 440], [1580, 440]], NP.e, 3, du * .6);
  }, ['sank', 'trace', 'dismissed'], .03],
]);
seq('e4_4', [
  [null, (c, t, T, K) => { // by then, Everett had already left
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (const x of [700, 1220]) { nl(c, [[x, 880], [x, 420]], NP.a, 6, 1); } nl(c, circlePts(960, 420, 260, 40, Math.PI, TAU), NP.a, 6, 1); const wu = uu(t, .2, 2.6, EZ.io); rig(c, lerp(960, 1560, wu), 880, 320, wu < 1 ? walkP(wu * 16) : PZ.stand, NP.you, { a: 1 - .5 * wu });
  }, ['left'], .04],
  ['before', (c, t, T, K) => { // a job outside academia: military operations research for the Pentagon
    pentaN(c, 1300, 520, 260, uu(t, K[2] - .5, .6)); note(c, 'PENTAGON', 1300, 820, { size: 36, u: (t - K[2]) * 1.3 }); deskScene(c, 520, 880, 1.0, T, { pose: { ...PZ.writeS }, mon: false }); nl(c, [[160, 880], [960, 880]], NP.e, 3, .5);
    const ju = uu(t, K[0] - .3, 1.0); if (ju > 0) { graphN(c, 400, 560, 300, 160, x => .5 + .4 * Math.sin(x * 9) * (1 - x * .6), ju, NP.c, 1); } const mu = uu(t, K[1] - .3, .6); for (let k = 0; k < 5; k++) G(c, 1220 + k * 40, 480 + (k % 2) * 60, 12, col(NRED), mu * (.5 + .5 * Math.sin(T * 3 + k)));
  }, ['job', 'military', 'pentagon'], .03],
  [['in', 0], (c, t, T, K) => { // 1959: he finally meets Bohr in Copenhagen to present the idea in person
    note(c, '1959', 330, 240, { size: 60, k: 'g', u: (t - .1) * 1.4 }); note(c, 'COPENHAGEN', 1500, 240, { size: 38, u: (t - K[0]) * 1.3 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); chalkboard(c, 960, 520, 380, 260, 1); const pu = uu(t, K[1] - .5, 1.6); const W = wtGen(13, [960, 620], 3, 60, .9); wtDraw(c, W, pu, T, { w: 3 });
    rig(c, 640, 880, 330, { ...PZ.point, fac: 1 }, NP.you); rig(c, 1300, 880, 360, { ...PZ.standS, fac: -1, sr: .4, er: 1.8, sl: .4, el: 1.8 }, NP.b, { a: uu(t, K[0] - .4, .5) });
  }, ['bohr', 'person'], .03],
  [['he', 2], (c, t, T, K) => { // he later described the meeting in one word
    const wu = uu(t, K[0] - .4, .5, EZ.back), fu = uu(t, K[1] - .4, .8); rig(c, 560, 880, 330, { ...PZ.standS, fac: 1, hd: .1 }, NP.you); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); if (wu > 0) { nl(c, cr([[760, 300], [1260, 300], [1260, 620], [900, 620], [820, 700], [840, 620], [760, 620], [760, 300]], 4), NP.e, 4, wu); } if (fu > 0) { fireN(c, 1010, 560, 1.1 * fu, T, fu); G(c, 1010, 460, 260, col(NRED), .12 * fu); }
  }, ['word', 'hell'], .04],
]);
seq('e4_5', [
  [null, (c, t, T, K) => { // he never went back to theoretical physics
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const cu = uu(t, K[0] - .8, 1.2, EZ.io); doorN(c, 700, 880, 1 - cu, false, 1.2, 1); atomN(c, 700, 380, 60, T, NP.c, .8); rig(c, 1100 + 200 * cu, 880, 320, cu > 0 && cu < 1 ? walkP(cu * 12) : PZ.standS, NP.you);
  }, ['physics'], .04],
  [['he', 1], (c, t, T, K) => { // defence analysis, consulting companies, computers and optimisation maths at the height of the Cold War
    const u = (k) => uu(t, K[k] - .4, .5, EZ.back); radarN(c, 420, 420, 150 * u(0), T, u(0)); if (u(1) > 0) { box(c, 900, 460, 200 * u(1), 300 * u(1), NP.a, 4, u(1)); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) box(c, 860 + i * 80, 360 + j * 64, 30, 30, NP.c, 3, u(1) * .7); }
    mainframeN(c, 1380, 470, .8 * u(2), T, u(2)); if (u(3) > 0) { graphN(c, 760, 860, 460, 180, x => .3 + 2.2 * Math.pow(x - .6, 2), u(3), NP.c, 1); G(c, 760 + .6 * 460 - 230, 860 - .3 * 180, 20, col(NP.you), u(3)); }
    const wu = u(4); if (wu > 0) { G(c, 1240, 760, 60, col(NP.b), wu); G(c, 1600, 760, 60, col(NP.c), wu); for (let k = 0; k < 2; k++) bolt(c, [1290, 760], [1550, 760], Math.floor(T * 6) + k, NRED, 2, wu * .6); }
  }, ['defence', 'companies', 'computers', 'optimisation', 'war'], .03],
]);
seq('e4_6', [
  [null, (c, t, T, K) => { // then in 1970 something changed
    note(c, '1970', 960, 240, { size: 64, k: 'g', u: (t - K[0] + .3) * 1.4 }); const cu = uu(t, K[1] - .5, 1.2, EZ.o); G(c, 960, 640, 30 + 120 * cu, col(NP.c), .4 + .4 * cu); G(c, 960, 640, 10, WHT, 1); if (cu > 0) { const W = wtGen(3, [960, 640], 3, 90 * cu, .9); wtDraw(c, W, cu, T, { w: 3 }); shock(c, t, K[1] - .3, 960, 640, NP.c, 300, .8); }
  }, ['1970', ['changed', 0]], .04],
  [['a', 0], (c, t, T, K) => { // Bryce DeWitt, who'd sent Everett a long, sceptical critique in 1957
    note(c, 'BRYCE DeWITT', 1440, 240, { size: 44, k: 'w', u: (t - K[0]) * 1.3 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 1360, 880, 360, { ...PZ.standS, fac: -1, sr: .6, er: 1.4 }, NP.a);
    const su = uu(t, K[1] - 1.4, 1.8, EZ.io); const L = 640 * su; solid(c, () => { c.fillStyle = 'rgba(8,10,20,.94)'; c.fillRect(420, 260, 360, L); }); box(c, 600, 260 + L / 2, 360, Math.max(4, L), NP.a, 3, 1); for (let k = 0; k < Math.floor(L / 34); k++) { nl(c, [[460, 290 + k * 34], [740 - (k % 3) * 40, 290 + k * 34]], NP.e, 2, .7); if (k % 3 === 1) nl(c, [[470, 296 + k * 34], [600, 284 + k * 34]], NRED, 3, .8); }
    note(c, '1957', 860, 330, { size: 40, k: 'g', u: (t - K[2]) * 1.4 });
  }, ['bryce', 'critique', '1957'], .03],
  [['changed', 1], (c, t, T, K) => { // changed his mind
    const fu = uu(t, .3, 1.0, EZ.io); box(c, 960, 540, 420, 520, fu < .5 ? NRED : NP.c, 4, 1); for (let k = 0; k < 8; k++) { const y = 330 + k * 56; if (fu < .5) nl(c, [[800, y], [1100, y - 6]], NRED, 3, .7 * (1 - fu * 2)); else nl(c, [[800, y], [840, y + 14], [880, y - 16]], NP.c, 3, (fu - .5) * 2); nl(c, [[900, y], [1120, y]], NP.e, 2, .5); }
  }, [], .04],
  [['he', 0], (c, t, T, K) => { // an article in Physics Today, and the name that stuck: Many Worlds
    box(c, 960, 540, 520, 680, NP.a, 5, 1); nl(c, [[740, 300], [1180, 300]], NP.a, 3, .8); note(c, 'PHYSICS TODAY', 960, 260, { size: 34, u: (t - K[1]) * 1.4 }); const W = wtGen(41, [960, 800], 4, 110, .8); wtDraw(c, W, uu(t, .2, 1.6, EZ.io), T, { bub: 1, w: 4 }); note(c, 'MANY WORLDS', 960, 830, { size: 50, k: 'g', u: (t - K[2]) * 1.4 });
  }, ['article', 'physics', 'many'], .03],
  ['suddenly', (c, t, T, K) => { // suddenly physicists were arguing about it
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const R = rng(17); for (let k = 0; k < 9; k++) { const x = 300 + k * 165, f = k % 2 ? -1 : 1; rig(c, x, 880, 250 + R() * 40, (Math.floor(T * 1.5 + k) % 2) ? { ...PZ.point, fac: f } : { ...PZ.shrug, fac: f }, [NP.c, NP.a, NP.b, NP.d][k % 4], { glow: .5 }); if (k % 2 === 0 && k < 8) bolt(c, [x + 30, 600], [x + 130, 600], Math.floor(T * 8) + k, NP.c, 2, .5); }
    const W = wtGen(7, [960, 500], 3, 60, .9); wtDraw(c, W, 1, T, { bub: 1, w: 3 });
  }, [], .04],
]);
seq('e4_7', [
  [null, (c, t, T, K) => { // Everett didn't get to see where that argument went
    const W = wtGen(61, [1100, 900], 5, 140, .7); wtDraw(c, W, uu(t, 0, 3.0, EZ.io), T, { bub: uu(t, 2.4, .6), w: 4 }); rig(c, 420, 880, 280, PZ.standS, NP.you, { a: lerp(.9, .35, uu(t, .5, 2.5)) }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['went'], .04],
  ['he', (c, t, T, K) => { // he died of heart failure in 1982, at 51
    note(c, '1982', 760, 300, { size: 60, k: 'g', u: (t - K[0]) * 1.4 }); note(c, '51', 1160, 300, { size: 60, k: 'w', u: (t - K[1]) * 1.4 }); const dim = uu(t, .6, 3.4, EZ.io); G(c, 960, 600, 180 * (1 - .6 * dim), col(NP.you), .45 * (1 - .7 * dim)); G(c, 960, 600, 20, '255,245,220', 1 - .6 * dim);
  }, ['1982', '51'], .04],
  ["he'd", (c, t, T, K) => { // he asked for his ashes to go out with the rubbish, and, as the story goes, they were
    const R = rng(33); G(c, 960, 760, 30, col(NP.you), .5); for (let k = 0; k < 60; k++) { const st = R() * 3, ph = cl((t - st) / 4), x = 960 + (R() - .5) * 80 + (R() - .5) * 900 * ph, y = 760 - ph * (300 + R() * 400); if (ph > 0) G(c, x, y, 4 + 4 * R(), '255,230,190', .7 * (1 - ph) + .15); }
  }, [], .04],
]);
seq('e4_8', [
  [null, (c, t, T, K) => { // his son, Mark, became a musician, frontman of the band Eels
    note(c, 'MARK EVERETT', 960, 240, { size: 42, k: 'w', u: (t - K[0] + .3) * 1.3 }); nl(c, [[400, 860], [1520, 860]], NP.e, 4, .7); frustumN(c, 960, 200, Math.PI / 2, .25, 660, NP.b, .6); const J = rig(c, 960, 860, 360, { ...PZ.standS, fac: 1, sr: 1.0, er: 1.2, sl: .9, el: 1.6 }, NP.you); guitarN(c, 940, 640, .8, uu(t, K[1] - .5, .5));
    for (let k = 0; k < 5; k++) { const ph = (t * .4 + k / 5) % 1; noteG(c, 1100 + k * 60 + ph * 160, 560 - ph * 260, 1, (1 - ph) * uu(t, K[1], .5), [NP.c, NP.b, NP.a][k % 3]); }
  }, ['mark', 'musician'], .04],
  [['and', 0], (c, t, T, K) => { // the idea is now taught, debated and defended at the top universities in the world
    for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) rig(c, 380 + k * 120 + r * 30, 900 - r * 70, 110, { ...PZ.standS, fac: 1, hd: -.08 }, NP.e, { glow: .3, a: .8 }); chalkboard(c, 1360, 480, 460, 320, 1); const u1 = uu(t, K[0] - .4, 1.2); const W = wtGen(13, [1360, 600], 3, 70, .9); wtDraw(c, W, u1, T, { w: 3, bub: u1 });
    const u2 = uu(t, K[1] - .3, .4); if (u2 > 0) for (let k = 0; k < 2; k++) bolt(c, [1220, 720], [1500, 720], Math.floor(T * 8) + k, NP.c, 2, u2 * .6); const u3 = uu(t, K[2] - .3, .4, EZ.back); if (u3 > 0) { nl(c, cpts(1360, 480, 200, 60, 140), NP.c, 4, u3); }
    const wu = uu(t, K[3] - .4, .6); if (wu > 0) { sph2(c, 620, 330, 110, T, NP.a, wu); for (let k = 0; k < 8; k++) G(c, 620 + Math.cos(k * 2.2) * 80, 330 + Math.sin(k * 1.7) * 60, 12, col(NP.c), wu * (.6 + .4 * Math.sin(T * 3 + k))); }
  }, ['taught', 'debated', 'defended', 'world'], .03],
]);
