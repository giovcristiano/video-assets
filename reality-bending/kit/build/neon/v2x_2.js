// VIDEO 2 NEON 2 — part 2: V. The Branches, VI. The Count, VII. The Other Multiverses, VIII. The Choice
const DL5 = deltaGen(7, [960, 160], Math.PI / 2, 150, 6, .55);
function bodyN(c, x, y, h, c0 = NP.you, a = 1) { return rig(c, x, y, h, PZ.stand, c0, { a, glow: .4 }); }
function doorPortal(c, x, y, s, T, a = 1) { use('doorPortal'); for (let k = 0; k < 4; k++) nl(c, cpts(x, y, (90 - k * 18) * s, 60, (140 - k * 28) * s), [NP.d, NP.b, NP.d, NP.c][k], 4, a * (1 - k * .15)); G(c, x, y, 120 * s, col(NP.d), .3 * a * (.8 + .2 * Math.sin(T * 3))); }
function ghostRoom(c, T, dx, c0, a, pose) { nl(c, [[360 + dx, 860], [1560 + dx, 860]], c0, 3, a * .6); box(c, 560 + dx, 760, 200, 200, c0, 3, a); nl(c, [[1160 + dx, 860], [1160 + dx, 560], [1360 + dx, 560], [1360 + dx, 860]], c0, 3, a); windowN(c, 900 + dx, 420, 200, 200, T, a * .8); rig(c, 960 + dx, 860, 300, pose, c0, { a, glow: .5 }); }
function odoN(c, x, y, n, T, sp, a = 1) { use('odoN'); for (let k = 0; k < n; k++) { const v = (T * sp * Math.pow(3.1, k)) % 10, d = Math.floor(v), f = v - d; box(c, x - (n - 1) * 45 + k * 90, y, 76, 110, NP.e, 4, a); c.save(); c.beginPath(); c.rect(x - (n - 1) * 45 + k * 90 - 38, y - 55, 76, 110); c.clip(); lab(c, '' + ((d + 9) % 10 + 1) % 10, x - (n - 1) * 45 + k * 90, y - f * 100 + 100, 70, a, 'g'); lab(c, '' + d, x - (n - 1) * 45 + k * 90, y - f * 100, 70, a, 'g'); c.restore(); } }
function elemTile(c, x, y, s, sym, num, name, a = 1) { use('elemTile'); box(c, x, y, 200 * s, 220 * s, NP.c, 5, a); lab(c, '' + num, x - 60 * s, y - 74 * s, 32 * s, a, 'w'); lab(c, sym, x, y + 14 * s, 110 * s, a, 'g'); lab(c, name, x, y + 82 * s, 24 * s, a * .9, 'w'); }
function binTree(c, x, y, d, L, sp, u, a = 1, c0 = NP.a) { if (d === 0 || u <= 0) return; for (const s of [-1, 1]) { const ex = x + s * sp, ey = y - L; nl(c, [[x, y], [lerp(x, ex, u), lerp(y, ey, u)]], c0, 3, a); if (u >= 1) binTree(c, ex, ey, d - 1, L * .82, sp * .55, u, a, c0); } }
function pieW(c, x, y, r, W, T, a = 1, hi = -1) { use('pieW'); let a0 = -Math.PI / 2; const S = W.reduce((m, v) => m + v, 0); W.forEach((w, k) => { const a1 = a0 + TAU * w / S, cc = [NP.c, NP.d, NP.a, NP.b, NP.you][k % 5]; lit(c, () => { c.fillStyle = `rgba(${col(cc)},${(k === hi ? .35 : .14) * a})`; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a0, a1); c.closePath(); c.fill(); }); nl(c, [[x, y], [x + Math.cos(a0) * r, y + Math.sin(a0) * r]], cc, 3, a); a0 = a1; }); nl(c, cpts(x, y, r, 90), NP.e, 4, a); }
function levelTag(c, n, x, y, a = 1) { note(c, 'LEVEL ' + ['', 'I', 'II', 'III', 'IV'][n], x, y, { size: 46, k: 'g', u: a * 2 }); }
const DP = (() => { const sim = (th1, th2) => { let a1 = th1, a2 = th2, w1 = 0, w2 = 0; const out = []; const g = 9.8, dt = .004; for (let i = 0; i < 6000; i++) { const d = a1 - a2, den = 3 - Math.cos(2 * d); const al1 = (-3 * g * Math.sin(a1) - g * Math.sin(a1 - 2 * a2) - 2 * Math.sin(d) * (w2 * w2 + w1 * w1 * Math.cos(d))) / den, al2 = (2 * Math.sin(d) * (2 * w1 * w1 + 2 * g * Math.cos(a1) + w2 * w2 * Math.cos(d))) / den; w1 += al1 * dt; w2 += al2 * dt; a1 += w1 * dt; a2 += w2 * dt; if (i % 5 === 0) out.push([a1, a2]); } return out; }; return [sim(2.0, 2.2), sim(2.003, 2.2)]; })();
function dPend(c, x, y, L, k, f, c0, a = 1, trail = 0) { use('dPend'); const S = DP[k], i = Math.min(S.length - 1, Math.floor(f)); const at = (j) => { const [a1, a2] = S[j], p1 = [x + Math.sin(a1) * L, y + Math.cos(a1) * L]; return [p1, [p1[0] + Math.sin(a2) * L, p1[1] + Math.cos(a2) * L]]; }; const [p1, p2] = at(i); if (trail > 0) { const P0 = []; for (let j = Math.max(0, i - 120); j <= i; j += 2) P0.push(at(j)[1]); if (P0.length > 1) nl(c, P0, c0, 2, a * trail); } nl(c, [[x, y], p1, p2], c0, 5, a); G(c, p1[0], p1[1], 16, col(c0), a); G(c, p2[0], p2[1], 22, col(c0), a); }

// ---------------- V. THE BRANCHES ----------------
seq('e5_1', [
  [null, (c, t, T, K) => { // if I'm splitting constantly, why don't I feel it?
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 960, 880, 400, { ...PZ.standS, fac: 1, hd: .05 }, NP.you); const su = uu(t, K[1] - .8, .6); for (let k = 0; k < 6; k++) { const ph = ((t - K[1] + .8) * .45 + k / 6) % 1; if (su <= 0 || t < K[1] - .8 + k * .2) continue; const s = k % 2 ? 1 : -1; rig(c, 960 + s * ph * 560, 880, 400 - ph * 80, PZ.stand, [NP.c, NP.d, NP.a][k % 3], { a: su * (1 - ph) * .6, glow: .5 }); }
    const fu = uu(t, K[2] - .3, .4, EZ.back); if (fu > 0) qN(c, 1100, 380, 80 * fu, fu);
  }, ['objection', ['splitting', 1], 'feel'], .04],
]);
seq('e5_2', [
  [null, (c, t, T, K) => { // the answer came a couple of decades later: decoherence
    nl(c, [[360, 700], [1560, 700]], NP.e, 3, .7); for (let k = 0; k <= 4; k++) { const x = 360 + k * 300; nl(c, [[x, 685], [x, 715]], NP.e, 3, .7); } G(c, 360, 700, 20, col(NP.you), 1); note(c, 'EVERETT', 360, 760, { size: 30, u: 2 }); const du = uu(t, K[0] - .4, 1.4, EZ.io); G(c, lerp(360, 1260, du), 700, 26, col(NP.c), 1); if (du > 0) nl(c, [[360, 700], [lerp(360, 1260, du), 700]], NP.c, 4, 1);
    note(c, 'DECOHERENCE', 1260, 560, { size: 60, k: 'c', u: (t - K[1] + .4) * 1.2 });
  }, ['decades', 'decoherence'], .03],
  ['and', (c, t, T, K) => { // accepted by physicists whatever interpretation they hold
    const G4 = [[480, NP.c], [800, NP.a], [1120, NP.b], [1440, NP.d]]; G4.forEach(([x, c0], k) => { crowd(c, x, 880, 3, 70, 170, c0, 1); const ic = [() => { const W = wtGen(3, [x, 600], 2, 40, .9); wtDraw(c, W, 1, T, { w: 3 }); }, () => doorSign(c, x, 560, .3, 0, 1), () => { const P0 = []; for (let i = 0; i <= 40; i++) P0.push([x - 60 + i * 3, 580 + 20 * Math.sin(i * .5 + T * 4)]); nl(c, P0, c0, 3, 1); }, () => { box(c, x, 580, 60, 60, c0, 3, 1); G(c, x - 12, 568, 8, col(c0), 1); G(c, x + 12, 592, 8, col(c0), 1); }][k]; ic(); const u = uu(t, K[0] - .4 + k * .12, .4, EZ.back); if (u > 0) { const y = 470; nl(c, [[x - 20, y], [x - 6, y + 16], [x + 24, y - 18]], NP.c, 6, u); G(c, x, y, 50, col(NP.c), .3 * u); } });
  }, ['accepted', 'interpretation'], .03],
]);
seq('e5_3', [
  [null, (c, t, T, K) => { // a quantum system on its own, isolated, stays in superposition; its possibilities interfere
    const iu = uu(t, K[0] - .4, .6); nl(c, cpts(960, 520, 260, 90), NP.a, 4, iu); G(c, 960, 520, 300, col(NP.a), .08 * iu); for (let k = 0; k < 3; k++) { const an = T * .6 + k * TAU / 3; nl(c, [[960 + Math.cos(an) * 250, 520 + Math.sin(an) * 250], [960 + Math.cos(an + .3) * 250, 520 + Math.sin(an + .3) * 250]], WHT, 3, .3 * iu); }
    const ou = 50 + 20 * Math.sin(T * 1.4); G(c, 960 - ou, 520, 90, col(NP.c), .55); G(c, 960 + ou, 520, 90, col(NP.d), .55); const fu = uu(t, K[1] - .3, .6); for (let k = -4; k <= 4; k++) nl(c, [[960 + k * 22, 440], [960 + k * 22, 600]], NP.you, 3, fu * (k % 2 ? .25 : .8)); const su = uu(t, K[2] - .3, .5); scr2(c, 1460, 520, 260, 140, 700, 'I', su);
  }, ['isolated', 'interfere', 'stripes'], .03],
  ['but', (c, t, T, K) => { // it touches the outside world: a photon, an air molecule, a detector, your eye, your brain; information leaks out into everything
    G(c, 960, 540, 60, col(NP.c), 1); G(c, 960, 540, 16, WHT, 1); const pos = [[640, 360], [1300, 340], [1420, 720], [600, 760], [960, 220]]; pos.forEach(([x, y], k) => { const u = uu(t, K[k] - .3, .4, EZ.back); if (u <= 0) return; don(c, [[960, 540], [x, y]], u, NP.e, 3, .8);
      if (k === 0) { const P0 = []; for (let i = 0; i <= 30; i++) P0.push([x - 70 + i * 4, y + 18 * Math.sin(i * .7 - T * 8)]); nl(c, P0, NP.c, 4, u); } else if (k === 1) { for (let j = 0; j < 3; j++) G(c, x - 24 + j * 24, y + (j % 2) * 18, 22, col(NP.a), u); } else if (k === 2) box(c, x, y, 120 * u, 80 * u, NRED, 4, u); else if (k === 3) eyeN(c, x, y, .5, T, { a: u }); else brainN(c, x, y, .3, T, u, NP.b); });
    const lu = uu(t, K[5] - .3, 1.4, EZ.o); if (lu > 0) { const R = rng(3); for (let k = 0; k < 60; k++) { const an = R() * TAU, r = lu * (200 + R() * 600); G(c, 960 + Math.cos(an) * r, 540 + Math.sin(an) * r * .6, 6, col(NP.b), .7 * (1 - lu * .4)); } }
  }, ['photon', 'molecule', 'detector', 'eye', 'brain', 'leaks'], .03],
]);
seq('e5_4', [
  [null, (c, t, T, K) => { // once that's happened, the possibilities can't interfere. not in practice. not ever.
    const su = uu(t, K[0] - .4, 2.6, EZ.io), ox = lerp(50, 360, su); G(c, 960 - ox, 520, 110, col(NP.c), .6); G(c, 960 + ox, 520, 110, col(NP.d), .6); const R = rng(5); for (const s of [-1, 1]) for (let k = 0; k < 12; k++) { const an = R() * TAU, r = 140 + R() * 220; nl(c, [[960 + s * ox, 520], [960 + s * ox + Math.cos(an) * r, 520 + Math.sin(an) * r]], NP.e, 2, .4 * cl(su * 2)); }
    for (let k = -4; k <= 4; k++) nl(c, [[960 + k * 22, 440], [960 + k * 22, 600]], NP.you, 3, (1 - su) * (k % 2 ? .25 : .8)); const pu = uu(t, K[1] - .3, .3, EZ.back), eu = uu(t, K[2] - .3, .3, EZ.back); if (pu > 0) crossN(c, 960, 360, 50 * pu, pu, 10); if (eu > 0) crossN(c, 960, 700, 50 * eu, eu, 10);
  }, ['interfere', 'practice', 'ever'], .04],
]);
seq('e5_5', [
  [null, (c, t, T, K) => { // a river reaching the sea splits into channels, each with its own water, banks, path
    for (let k = 0; k < 20; k++) { const x = 160 + k * 84; nl(c, [[x, 900 + 6 * Math.sin(T * 1.2 + k)], [x + 84, 900 + 6 * Math.sin(T * 1.2 + k + 1)]], NP.a, 3, .5); } drawDelta(c, DL5, T, uu(t, .2, K[0] + .6, EZ.io), 1, col(NP.a), 1, 1.4);
    const bu = uu(t, K[1] - .3, .6); if (bu > 0) G(c, 700, 640, 180, col(NP.c), .12 * bu); const pu = uu(t, K[2] - .3, .6); if (pu > 0) G(c, 1220, 680, 180, col(NP.d), .12 * pu);
  }, ['channels', 'banks', 'path'], .03],
  ['they', (c, t, T, K) => { // once split, the water in one channel never meets the water in the other again
    const A = cr([[760, 160], [720, 420], [560, 900]], 10), B = cr([[760, 160], [800, 420], [1360, 900]], 10); for (const P of [A, B]) { nl(c, P.map(p => [p[0] - 40, p[1]]), NP.a, 4, .8); nl(c, P.map(p => [p[0] + 40, p[1]]), NP.a, 4, .8); } flowP(c, A, T, 8, NP.c, .35, 8, 1); flowP(c, B, T, 8, NP.d, .35, 8, 1, 9);
    const nu = uu(t, K[0] - .3, .5); if (nu > 0) { c.save(); c.setLineDash([10, 12]); nl(c, [[640, 700], [1200, 700]], NP.e, 3, nu); c.restore(); crossN(c, 920, 700, 50 * nu, nu, 10); }
  }, ['never', 'again'], .04],
]);
seq('e5_6', [
  [null, (c, t, T, K) => { // that's a branch; there's nothing to feel
    drawDelta(c, DL5, T, 1, .4, col(NP.a), 1, 1.4); const P = cr([[960, 160], [930, 420], [760, 640], [700, 900]], 10); nl(c, P, NP.you, 6, 1); const bp = ptAt(P, (t * .1) % 1); G(c, bp[0], bp[1], 40, col(NP.you), 1);
  }, ['nothing'], .04],
  [['from', 0], (c, t, T, K) => { // from inside any channel, it's just a river
    const VP = [960, 420]; for (const s of [-1, 1]) { nl(c, [[960 + s * 900, 1000], [VP[0] + s * 60, VP[1]]], NP.a, 5, 1); for (let k = 0; k < 6; k++) { const u = ((t * .25 + k / 6) % 1); const x = lerp(960 + s * 900, VP[0] + s * 60, u), y = lerp(1000, VP[1], u); treeN(c, x + s * 80 * (1 - u), y, .2 * (1 - u * .8), T, NP.a, (1 - u) * .7, k + 2, 4); } }
    for (let k = 0; k < 10; k++) { const u = ((t * .3 + k / 10) % 1), y = lerp(1000, VP[1], u), w = lerp(700, 40, u); nl(c, [[960 - w * .5, y], [960 - w * .2, y]], NP.c, 3, .4 * (1 - u)); } sunN2(c, 960, 330, 40, T, .8); box(c, 960, 860, 200, 30, NP.you, 4, 1); rig(c, 960, 845, 120, PZ.sitS, NP.you, { glow: .5 });
  }, ['river'], .04],
  ['every', (c, t, T, K) => { // every version of you sees a perfectly ordinary, single world, with a perfectly ordinary history
    for (let k = 0; k < 5; k++) { const x = 320 + k * 320, u = uu(t, k * .2, .5, EZ.back); bubWorld(c, x, 540, 140 * u, T, u, () => { nl(c, [[x - 140, 600], [x + 140, 600]], NP.e, 3, .6); box(c, x - 40, 560, 60, 80, NP.a, 3, .8); treeN(c, x + 50, 600, .2, T, NP.a, .8, k + 1, 4); sunN2(c, x + 60, 470, 14, T, .7); rig(c, x - 70, 600, 90, PZ.stand, NP.you, { glow: .4 }); }, [NP.c, NP.d, NP.a, NP.b, NP.c][k]); const hu = uu(t, K[1] - .3, .6); if (hu > 0) { nl(c, [[x - 100, 760], [x + 100, 760]], NP.e, 3, hu); for (let j = 0; j < 5; j++) G(c, x - 80 + j * 40, 760, 8, col(NP.c), hu); } }
  }, ['ordinary', 'history'], .03],
  [['the', 0], (c, t, T, K) => { // the splitting is the structure of the whole thing, seen from outside: a view nobody actually has
    const z = lerp(1.8, .9, uu(t, 0, 3, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); drawDelta(c, DL5, T, 1, 1, col(NP.a), 1, 1.4); c.restore(); const ou = uu(t, K[1] - .3, .6); if (ou > 0) { eyeN(c, 1560, 300, .6, T, { a: ou, look: [-.6, .4] }); } const nu = uu(t, K[2] - .3, .3, EZ.back); if (nu > 0) crossN(c, 1560, 300, 90 * nu, nu, 12);
  }, ['structure', 'outside', 'nobody'], .03],
]);
seq('e5_7', [
  [null, (c, t, T, K) => { // the worlds aren't somewhere else: not up, or sideways, or in another dimension
    const u1 = uu(t, K[0] - .4, .4), u2 = uu(t, K[1] - .4, .4), u3 = uu(t, K[2] - .4, .5); rig(c, 960, 880, 300, PZ.stand, NP.you); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
    if (u1 > 0) { arrowN(c, [960, 500], [960, 260], NP.c, 6, u1, 24); if (t > K[0] + .3) crossN(c, 960, 360, 50, uu(t, K[0] + .3, .3), 10); } if (u2 > 0) { arrowN(c, [1120, 700], [1460, 700], NP.c, 6, u2, 24); if (t > K[1] + .3) crossN(c, 1300, 700, 50, uu(t, K[1] + .3, .3), 10); }
    if (u3 > 0) { doorPortal(c, 460, 620, 1.2, T, u3); if (t > K[2] + .3) crossN(c, 460, 620, 90, uu(t, K[2] + .3, .3), 12); }
  }, ['up', 'sideways', 'dimension'], .03],
  [["they're", 1], (c, t, T, K) => { // right here, in the same space, the same wave function. they just can't touch any more.
    ghostRoom(c, T, -8, NP.c, .7, { ...PZ.standS, fac: 1, sr: 1.3, er: .2 }); ghostRoom(c, T, 8, NP.d, .7 * uu(t, K[0] - .3, .8), { ...PZ.standS, fac: -1, sr: 1.3, er: .2 }); const wu = uu(t, K[1] - .3, .6); if (wu > 0) { const P0 = []; for (let x = 360; x <= 1560; x += 6) P0.push([x, 280 + 20 * Math.sin(x * .02 + T * 2) * Math.sin(x * .004)]); nl(c, P0, NP.you, 3, wu); }
    const tu = uu(t, K[2] - .3, .4); if (tu > 0) G(c, 960, 620, 30, '255,255,255', tu * (.5 + .5 * Math.sin(T * 6)));
  }, ['same', 'wave', 'touch'], .03],
]);

// ---------------- VI. THE COUNT ----------------
seq('e6_1', [
  [null, (c, t, T, K) => { // so how many of you are there?
    odoN(c, 960, 480, 8, T, 2, 1); const qu = uu(t, K[0] - .3, .4, EZ.back); if (qu > 0) qN(c, 960, 720, 80 * qu, qu);
  }, ['there'], .04],
]);
seq('e6_2', [
  [null, (c, t, T, K) => { // your body is very slightly radioactive, mostly from potassium, which you need to live
    rig(c, 700, 900, 520, PZ.stand, NP.you, { a: .9 }); const ru = uu(t, K[0] - .4, .8); for (let k = 0; k < 10; k++) { const R = rng(k + 4), x = 640 + R() * 120, y = 450 + R() * 400, ph = (t * .7 + R()) % 1; G(c, x, y, 18 * ph, col(NP.c), ru * (1 - ph)); }
    const pu = uu(t, K[1] - .4, .6, EZ.back); if (pu > 0) elemTile(c, 1240, 520, 1.3 * pu, 'K', 19, 'POTASSIUM', pu); const lu = uu(t, K[2] - .3, .5); if (lu > 0) { heartN(c, 700, 470, 2.4, NP.b, lu); }
  }, ['radioactive', 'potassium', 'live'], .03],
  ['thousands', (c, t, T, K) => { // thousands of those atoms decay inside you every single second
    rig(c, 960, 920, 620, PZ.stand, NP.you, { a: .7 }); const R = rng(9); for (let k = 0; k < 70; k++) { const x = 900 + (R() - .5) * 220, y = 380 + R() * 520, ph = (t * (1.2 + R()) + R()) % 1; G(c, x, y, 6 + 20 * ph, col(NP.c), (1 - ph) * .9); }
    note(c, 'THOUSANDS PER SECOND', 960, 220, { size: 44, k: 'g', u: (t - .5) * 1.1 }); const su = uu(t, K[0] - .3, .4); if (su > 0) { nl(c, cpts(1400, 520, 70, 60), NP.a, 4, su); nl(c, [[1400, 520], [1400 + Math.cos(t * 6) * 56, 520 + Math.sin(t * 6) * 56]], NP.a, 3, su); }
  }, ['second'], .03],
  [['each', 0], (c, t, T, K) => { // each decay is a quantum event, interacting with the cells around it
    G(c, 700, 540, 60, col(NP.c), 1); G(c, 700, 540, 16, WHT, 1); const du = uu(t, .5, 1.0, EZ.o); if (du > 0) { G(c, lerp(700, 1080, du), lerp(540, 480, du), 24, col(NP.d), 1); shock(c, t, .5, 700, 540, NP.c, 160, .6); } note(c, 'QUANTUM EVENT', 700, 380, { size: 36, k: 'c', u: (t - K[0]) * 1.3 });
    const cu = uu(t, K[1] - 1.2, 1.0); const R = rng(2); for (let k = 0; k < 9; k++) { const x = 1100 + (k % 3) * 160 + R() * 30, y = 360 + Math.floor(k / 3) * 160 + R() * 30, hit = k === 1 && du >= 1; nl(c, cpts(x, y, 66, 40, 58), hit ? NP.you : NP.b, hit ? 5 : 3, cu); G(c, x, y, 14, col(NP.b), cu * .8); if (hit) G(c, x, y, 120, col(NP.you), .3 * (.6 + .4 * Math.sin(T * 6))); }
  }, ['quantum', 'cells'], .03],
]);
seq('e6_3', [
  [null, (c, t, T, K) => { // in Many Worlds those are branch points: not just in a lab; inside you; constantly
    rig(c, 760, 920, 620, PZ.stand, NP.you, { a: .7 }); const R = rng(9); for (let k = 0; k < 24; k++) { const x = 700 + (R() - .5) * 200, y = 380 + R() * 520, ph = ((t * .6 + R()) % 1), W = wtGen(k + 5, [x, y], 2, 26 * ph + 6, 1.0, R() * TAU); wtDraw(c, W, ph * 1.5, T, { w: 2, a: 1 - ph, c0: NP.c, c1: NP.d }); }
    const lu = uu(t, K[1] - .5, .4, EZ.back); if (lu > 0) { flaskN(c, 1360, 560, .8 * lu, T, lu, NP.a); crossN(c, 1360, 540, 120 * uu(t, K[1], .3), uu(t, K[1], .3), 14); }
  }, ['branch', 'lab', 'constantly'], .03],
  ['so', (c, t, T, K) => { // the number isn't big: it's beyond any number you could picture
    const n = Math.floor(uu(t, 0, K[0] + 1, EZ.i) * 40) + 1; let s = '1'; for (let k = 1; k < n; k++) s += (k * 7 + 3) % 10; const rows = Math.ceil(s.length / 14); for (let r = 0; r < rows; r++) lab(c, s.slice(r * 14, r * 14 + 14), 960, 300 + r * 90, 80, 1 - uu(t, K[1] - .6, 1), 'g');
    const pu = uu(t, K[1] - .6, 1.4, EZ.io); if (pu > 0) { const W = wtGen(77, [960, 960], 7, 200, .6); wtDraw(c, W, pu, T, { w: 3, a: pu, bub: pu }); }
  }, ['big', 'picture'], .03],
]);
seq('e6_4', [
  [null, (c, t, T, K) => { // some of its strongest defenders argue you can't really count the worlds at all
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 460, 880, 320, { ...PZ.standS, fac: 1, sr: 1.2, er: .8 }, NP.a); box(c, 540, 640, 70, 100, NP.a, 3, 1); const W = wtGen(15, [1200, 880], 6, 160, .6); wtDraw(c, W, 1, T, { w: 3, bub: .6 });
    const cu = uu(t, K[1] - .5, 1.0); tallyN(c, 360, 380, Math.floor(cu * 12), 1, .4); const qu = uu(t, K[1] + .3, .4, EZ.back); if (qu > 0) qN(c, 640, 380, 60 * qu, qu);
  }, ['defenders', 'count'], .03],
  ['branching', (c, t, T, K) => { // not a neat tree with a fixed number of twigs; more like that river delta again
    const mu = uu(t, K[1] - .6, 1.0, EZ.io); const tu = uu(t, K[0] - .8, 1.0); binTree(c, 960, 880, 6, 170, 380, tu, 1 - mu, NP.a); if (tu >= 1 && mu < .5) { lab(c, '64', 1500, 300, 70, (1 - mu * 2) * uu(t, K[0] + .2, .4), 'g'); }
    drawDelta(c, DL5, T, mu * uu(t, K[1] - .6, 2.4, EZ.io) * 1.2, mu, col(NP.a), 1, 1.2); const qu = uu(t, K[3] - .5, .4, EZ.back); if (qu > 0) qN(c, 1500, 320, 80 * qu, qu);
  }, ['tree', 'delta', ['channels', 1], 'now'], .03],
]);
seq('e6_5', [
  [null, (c, t, T, K) => { // sounds like a dodge, but it's honest: the maths gives each branch its weight, not a headcount
    const hu = uu(t, K[0] - .3, .5); const W = [.42, .21, .14, .11, .07, .05].map((v, k) => v * (1 + .04 * Math.sin(T + k))); pieW(c, 760, 540, 280 * uu(t, .2, .8, EZ.back), W, T, 1, Math.floor(t * 1.2) % 6); G(c, 760, 540, 340, col(NP.c), .06 * hu);
    const wu = uu(t, K[1] - .3, .6); if (wu > 0) note(c, 'WEIGHT', 760, 880, { size: 40, k: 'g', u: wu * 1.4 }); const cu = uu(t, K[2] - .5, .6); if (cu > 0) { tallyN(c, 1300, 540, 9, cu, .5); crossN(c, 1440, 540, 140 * uu(t, K[2] - .1, .3), uu(t, K[2] - .1, .3), 16); }
  }, ['honest', 'weight', 'headcount'], .03],
]);
seq('e6_6', [
  [null, (c, t, T, K) => { // your branch is one channel in a structure so vast the observable universe is a rounding error
    const z = lerp(3.2, .7, uu(t, .2, K[0] + 1.6, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); const W = wtGen(91, [960, 1000], 8, 180, .55, -Math.PI / 2, 2, .8); wtDraw(c, W, 1, T, { w: 3, bub: .7, hl: 255 }); c.restore();
    const eu = uu(t, K[1] - .5, .6); if (eu > 0) { sph2(c, 1580, 300, 30, T, NP.c, eu); note(c, 'OBSERVABLE UNIVERSE', 1440, 380, { size: 26, u: eu * 1.4 }); }
  }, ['vast', 'error'], .03],
  ['every', (c, t, T, K) => { // every quantum event, everywhere, for billions of years, branching
    const R = rng(12); for (let k = 0; k < 70; k++) { const x = 220 + R() * 1480, y = 220 + R() * 640, ph = (t * (.3 + R() * .4) + R()) % 1; const W = wtGen(k, [x, y + 20], 2, 14 + 30 * ph, .9); wtDraw(c, W, ph * 1.4, T, { w: 2, a: (1 - ph) * .9, c0: [NP.c, NP.d, NP.a][k % 3] }); }
    note(c, 'BILLIONS OF YEARS', 960, 920 - 20, { size: 40, k: 'g', u: (t - K[0] + .3) * 1.3 });
  }, ['billions', 'branching'], .03],
]);

// ---------------- VII. THE OTHER MULTIVERSES ----------------
function lvlIcon(c, n, x, y, s, T, a = 1) { if (n === 1) { for (let k = 0; k < 3; k++) sph2(c, x - 50 * s + k * 50 * s, y, 22 * s, T, NP.a, a, 5); } else if (n === 2) { for (let k = 0; k < 4; k++) { const r = (16 + 8 * k) * s; nl(c, cpts(x + Math.cos(k * 1.7) * 36 * s, y + Math.sin(k * 2.3) * 26 * s, r, 30), [NP.c, NP.d, NP.b, NP.a][k], 3, a); } } else if (n === 3) { const W = wtGen(5, [x, y + 50 * s], 3, 34 * s, .9); wtDraw(c, W, 1, T, { w: 3, a }); } else { lab(c, '∑', x - 30 * s, y + 10 * s, 70 * s, a, 'g'); lab(c, 'π', x + 30 * s, y + 10 * s, 60 * s, a, 'c'); } }
seq('e11_1', [
  [null, (c, t, T, K) => { // Many Worlds isn't the only kind of multiverse physicists take seriously
    const W = wtGen(5, [960, 760], 4, 90, .8); wtDraw(c, W, 1, T, { w: 3, bub: 1 }); for (let k = 0; k < 3; k++) { const u = uu(t, K[0] - .6 + k * .25, .5, EZ.back), an = Math.PI + .4 + k * 1.15, x = 960 + Math.cos(an) * 520, y = 560 + Math.sin(an) * 300; bubWorld(c, x, y, 110 * u, T, u, () => lvlIcon(c, [1, 2, 4][k], x, y, 1, T, 1), [NP.a, NP.d, NP.c][k]); }
  }, ['multiverse'], .03],
  ['in', (c, t, T, K) => { // 2003: Max Tegmark laid out a map. four levels, each stranger than the last.
    note(c, '2003', 330, 240, { size: 60, k: 'g', u: (t - .1) * 1.4 }); note(c, 'MAX TEGMARK', 1500, 240, { size: 42, k: 'w', u: (t - K[0]) * 1.3 }); for (let k = 1; k <= 4; k++) { const u = uu(t, K[2] - .4 + (k - 1) * .25, .4, EZ.back); const x = 420 + (k - 1) * 360, y = 820 - (k - 1) * 120; box(c, x, y, 300 * u, 60, [NP.a, NP.d, NP.c, NP.b][k - 1], 4, u); lab(c, ['', 'I', 'II', 'III', 'IV'][k], x, y + 4, 40, u, 'g'); lvlIcon(c, k, x, y - 120, .9, T, u); }
    const su = uu(t, K[3] - .3, 1.0); if (su > 0) arrowN(c, [420, 700], [1500, 340], NP.you, 4, su, 22);
  }, ['max', 'map', 'four', 'stranger'], .03],
]);
seq('e11_2', [
  [null, (c, t, T, K) => { // level one: the universe we can see has an edge, the distance light has travelled since the Big Bang
    levelTag(c, 1, 330, 240, t * 2); const R = rng(4); for (let k = 0; k < 40; k++) { const an = R() * TAU, r = Math.sqrt(R()) * 280; galaxyN(c, 960 + Math.cos(an) * r, 540 + Math.sin(an) * r, 10 + R() * 8, T, .6); } const eu = uu(t, K[0] - .4, .8); nl(c, cpts(960, 540, 300, 120), NP.c, 5, eu); G(c, 960, 540, 340, col(NP.c), .08 * eu); rig(c, 960, 560, 40, PZ.stand, NP.you, { glow: .5 });
    const lu = uu(t, K[1] - .4, 1.4); for (let k = 0; k < 8; k++) { const an = k * TAU / 8 + .2; comet(c, [[960, 540], [960 + Math.cos(an) * 300, 540 + Math.sin(an) * 300]], ((t * .4 + k * .13) % 1), .3, NP.c, 3, lu * .8); } note(c, 'BIG BANG', 960, 900, { size: 34, u: (t - K[2]) * 1.4 });
  }, ['edge', 'light', 'bang'], .03],
  ['but', (c, t, T, K) => { // no sign space stops there; if it goes on forever, something strange follows
    const z = lerp(1, .32, uu(t, K[0] - .4, 3.5, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) { const x = 960 + i * 660, y = 540 + j * 660; nl(c, cpts(x, y, 300, 70), i || j ? NP.e : NP.c, 4, i || j ? .7 : 1); const R = rng(i * 13 + j * 7 + 50); for (let k = 0; k < 10; k++) { const an = R() * TAU, r = Math.sqrt(R()) * 260; G(c, x + Math.cos(an) * r, y + Math.sin(an) * r, 14, col(NP.a), .6); } } c.restore();
    const su = uu(t, K[2] - .3, .5, EZ.back); if (su > 0) qN(c, 1560, 300, 70 * su, su);
  }, ['space', 'forever', 'strange'], .03],
]);
seq('e11_3', [
  [null, (c, t, T, K) => { // only so many ways to arrange the particles; far enough and the arrangements repeat
    const R = rng(8), pat = []; for (let k = 0; k < 6; k++) pat.push(Array.from({ length: 9 }, () => R() < .45)); for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const x = 360 + i * 150, y = 320 + j * 150, k = (i * 3 + j * 5 + Math.floor(t * .8)) % 6, hi = uu(t, K[1] - .3, .5) * (k === 2 ? 1 : 0); box(c, x, y, 120, 120, hi > 0 ? NP.you : NP.e, hi > 0 ? 5 : 3, 1); pat[k].forEach((on, q) => { if (on) G(c, x - 36 + (q % 3) * 36, y - 36 + Math.floor(q / 3) * 36, 12, col(hi > 0 ? NP.you : NP.a), .9); }); }
  }, ['arrange', 'repeating'], .04],
  ['tegmark', (c, t, T, K) => { // Tegmark's rough distance to your nearest identical copy: 10^10^28 metres
    rig(c, 300, 760, 200, PZ.stand, NP.you); const du = uu(t, K[0] - 1.0, 2.0, EZ.io); nl(c, [[340, 700], [lerp(340, 1560, du), 700]], NP.c, 3, 1); for (let k = 0; k < 20; k++) G(c, 340 + k * 62, 700, 4, col(NP.c), du > k / 20 ? .7 : 0); if (du >= 1) rig(c, 1620, 760, 200, PZ.stand, NP.you, { a: uu(t, K[0] + 1.0, .5) });
    const lu = uu(t, K[1] - .5, .6); if (lu > 0) supLab(c, '10', '10²⁸', 960, 440, 120, lu, 'g', ' m');
  }, ['copy', 'metres'], .03],
  ['just', (c, t, T, K) => { // just writing out the digits, one digit per atom, would use about as many atoms as are in your body
    const ou = uu(t, K[2] - 1.6, 1.8, EZ.io); rig(c, 1300, 900, 560, PZ.stand, NP.you, { a: .5 }); const R = rng(3); for (let k = 0; k < 90; k++) { const st = k * .045, ph = cl((t - st) / 1.2); if (ph <= 0) continue; const tx = 1300 + (R() - .5) * 160, ty = 420 + R() * 440; const x = lerp(460, tx, EZ.io(ph)), y = lerp(540, ty, EZ.io(ph)); lab(c, '' + ((k * 7) % 10), x, y, 26, ph < 1 ? 1 : .5, 'g'); }
    lab(c, '10000000000000…', 520, 540, 56, 1 - uu(t, 3, 1), 'g');
  }, ['digits', 'atom', 'body'], .03],
]);
seq('e11_4', [
  [null, (c, t, T, K) => { // a twin, living your life, until one of you does something different
    const du = uu(t, K[1] - .5, .6); for (const [x, c0, k] of [[560, NP.c, 0], [1360, NP.d, 1]]) bubWorld(c, x, 520, 300, T, 1, () => { nl(c, [[x - 300, 700], [x + 300, 700]], NP.e, 3, .6); const ph = t * 4; const P = k === 1 && du > 0 ? mixV(walkP(ph), { ...PZ.wave, fac: 1 }, du) : walkP(ph); rig(c, x + Math.sin(t * .6) * 60, 700, 260, P, NP.you, { glow: .5 }); }, c0);
    note(c, 'TWIN', 960, 900, { size: 34, u: (t - K[0]) * 1.4 });
  }, ['twin', 'different'], .04],
  ['if', (c, t, T, K) => { // if space really is infinite (a big if) those copies are just out there
    const iu = uu(t, K[0] - .3, .5, EZ.back); lab(c, 'IF', 960, 520, 220 * iu, iu, 'g'); c.save(); c.setLineDash([10, 14]); for (let k = 0; k < 4; k++) nl(c, cpts(960, 520, 300 + k * 180, 90), NP.e, 2, .4 * iu); c.restore();
    const tu = uu(t, K[1] - .5, 1.0); const R = rng(7); for (let k = 0; k < 18; k++) { const an = R() * TAU, r = 420 + R() * 500; rig(c, 960 + Math.cos(an) * r, 540 + Math.sin(an) * r * .55 + 30, 50, PZ.stand, NP.you, { a: tu * (.4 + .4 * Math.sin(T * 2 + k)), glow: .4 }); }
  }, ['if', 'there'], .04],
]);
seq('e11_5', [
  [null, (c, t, T, K) => { // level two: inflation, the first instant of the Big Bang
    levelTag(c, 2, 330, 240, t * 2); const bu = uu(t, K[0] - 1.6, .6); G(c, 960, 540, 600 * bu * (1 - uu(t, K[0] - .8, 1)), '255,255,255', .5 * bu); const iu = uu(t, K[0] - .6, 2.4, EZ.o); for (let k = -6; k <= 6; k++) { nl(c, [[960 + k * 60 * (1 + iu * 3), 540 - 360 * (1 + iu)], [960 + k * 60 * (1 + iu * 3), 540 + 360 * (1 + iu)]], NP.a, 2, .5); nl(c, [[960 - 360 * (1 + iu * 3), 540 + k * 60 * (1 + iu)], [960 + 360 * (1 + iu * 3), 540 + k * 60 * (1 + iu)]], NP.a, 2, .5); }
    note(c, 'INFLATION', 960, 880, { size: 50, k: 'c', u: (t - K[0]) * 1.3 });
  }, [['inflation', 0], 'stops'], .03],
  [['it', 1], (c, t, T, K) => { // it keeps spawning bubble universes, each with different constants, particles, forces
    const R = rng(23); for (let k = 0; k < 14; k++) { const st = R() * 3, x = 260 + R() * 1400, y = 240 + R() * 600, r = 40 + 110 * cl((t - st) / 3) * (.6 + R() * .4); if (t < st) continue; const c0 = [NP.c, NP.d, NP.a, NP.b][k % 4]; nl(c, cpts(x, y, r, 50), c0, 3, .9); G(c, x, y, r, col(c0), .08);
      if (t > K[1] - .3 && r > 60) dialN(c, x, y + 10, r * .4, .2 + .6 * ((k * .37) % 1), .7); if (t > K[2] - .3 && r > 60) for (let j = 0; j < 3; j++) G(c, x - r * .3 + j * r * .3, y - r * .4, 6 + (k % 3) * 4, col(c0), .9); if (t > K[3] - .3 && r > 60) nl(c, [[x - r * .5, y + r * .5], [x + r * .5, y + r * .5]], c0, 1 + (k % 4) * 2, .8); }
  }, ['bubble', 'constants', 'particles', 'forces'], .03],
  ['most', (c, t, T, K) => { // most would be dead; a rare few, like ours, allow stars, planets and people
    const R = rng(29), du = uu(t, K[0] - .3, .8); for (let k = 0; k < 16; k++) { const x = 260 + (k % 8) * 200 + (Math.floor(k / 8) % 2) * 100, y = 380 + Math.floor(k / 8) * 300; if (k === 10) continue; nl(c, cpts(x, y, 80, 40), du > 0 ? NP.e : [NP.c, NP.d, NP.a][k % 3], 3, lerp(.9, .35, du)); }
    const x = 1060 + 100, y = 680; bubWorld(c, x, y, lerp(80, 200, uu(t, K[1] - .5, 1.0, EZ.io)), T, 1, () => { const su = uu(t, K[1] - .3, .5); for (let j = 0; j < 12; j++) G(c, x - 150 + (j * 53) % 300, y - 150 + (j * 37) % 120, 6, '255,250,230', su); const pu = uu(t, K[2] - .3, .5); sph2(c, x + 60, y - 10, 50, T, NP.a, pu); const hu = uu(t, K[3] - .3, .5); crowd(c, x - 60, y + 160, 3, 40, 70, NP.you, hu); }, NP.you);
  }, ['dead', 'stars', 'planets', 'people'], .03],
]);
seq('e11_6', [
  [null, (c, t, T, K) => { // level three: Many Worlds
    levelTag(c, 3, 330, 240, t * 2); const W = wtGen(19, [960, 900], 5, 150, .7); wtDraw(c, W, uu(t, .2, 2.4, EZ.io), T, { bub: uu(t, 2.2, .5), w: 4 });
  }, [], .04],
  ['and', (c, t, T, K) => { // the branches don't add new kinds of variety: the same alternate histories as level one, arranged differently
    note(c, 'I', 520, 240, { size: 46, k: 'g', u: 2 }); note(c, 'III', 1400, 240, { size: 46, k: 'g', u: 2 }); const icons = [(x, y, a) => catV(c, x, y + 30, .3, a, NP.c, 1), (x, y, a) => G(c, x, y, 26, col(NP.a), a), (x, y, a) => rig(c, x, y + 40, 80, PZ.wave, NP.you, { a, glow: .4 }), (x, y, a) => heartN(c, x, y, 1.6, NP.b, a)];
    const L = [[380, 420], [660, 380], [420, 700], [700, 640]]; L.forEach(([x, y], k) => { nl(c, cpts(x, y, 80, 40), NP.a, 3, .8); icons[k](x, y, 1); }); const W = wtGen(5, [1400, 900], 3, 130, .9); wtDraw(c, W, 1, T, { w: 3 }); const tips = W.B.filter(b => b.tip);
    const vu = uu(t, K[1] - .4, .8); tips.slice(0, 4).forEach((b, k) => { nl(c, cpts(b.e[0], b.e[1], 60, 30), NP.d, 3, 1); icons[k](b.e[0], b.e[1], vu); if (vu > 0) { c.save(); c.setLineDash([8, 10]); nl(c, [[L[k][0] + 80, L[k][1]], [b.e[0] - 60, b.e[1]]], NP.e, 2, vu * uu(t, K[2] - .3, .6)); c.restore(); } });
  }, ['variety', 'histories', 'arranged'], .03],
]);
seq('e11_7', [
  [null, (c, t, T, K) => { // level four goes off the deep end: every consistent mathematical structure exists as physical reality
    levelTag(c, 4, 330, 240, t * 2); nl(c, [[160, 560], [700, 560], [700, 1000]], NP.e, 4, .8); const du = uu(t, K[0] - .4, 1.4, EZ.i); rig(c, lerp(620, 900, du), lerp(560, 1000, du * du), 220, du > 0 ? { ...PZ.reach, rot: du * 2.2, ground: false } : PZ.standS, NP.you);
    const mu = uu(t, K[1] - .5, 1.2); const S = ['∑', '∫', 'π', 'e', '∂', 'φ', '∞', 'ζ']; for (let k = 0; k < 16; k++) { const R = rng(k + 31), x = 900 + R() * 760, y = 600 + R() * 340 - ((t * 30 + R() * 200) % 200); lab(c, S[k % 8], x, y, 40 + R() * 40, mu * (.5 + .5 * R()), k % 2 ? 'c' : 'g'); } const ru = uu(t, K[2] - .3, .6); if (ru > 0) G(c, 1280, 760, 400, col(NP.c), .1 * ru);
  }, ['deep', 'mathematical', 'reality'], .03],
  ['not', (c, t, T, K) => { // not just different starting conditions: different laws of physics entirely
    const tiles = [(x, y) => { for (let k = 0; k < 6; k++) nl(c, cpts(x, y, 30 + k * 12, 6), NP.c, 2, .8); }, (x, y) => { for (let k = 0; k < 5; k++) nl(c, [[x - 70, y + 50 - k * 25], [x, y - 60 + k * 5], [x + 70, y + 50 - k * 25]], NP.d, 2, .8); }, (x, y) => { const W = wtGen(3, [x, y + 60], 4, 40, 1.2); wtDraw(c, W, 1, T, { w: 2 }); }, (x, y) => { for (let k = 0; k < 12; k++) G(c, x + Math.cos(k + T) * 60 * Math.sin(k * 2), y + Math.sin(k * 3 + T) * 60, 8, col(NP.a), .9); }, (x, y) => { const P0 = []; for (let k = 0; k < 80; k++) { const r = k * 1.1; P0.push([x + Math.cos(k * .4 + T) * r, y + Math.sin(k * .4 + T) * r]); } nl(c, P0, NP.b, 2, .8); }, (x, y) => { for (let k = 0; k < 4; k++) box(c, x, y, 140 - k * 30, 140 - k * 30, NP.you, 2, .8); }];
    for (let k = 0; k < 6; k++) { const x = 420 + (k % 3) * 540, y = 380 + Math.floor(k / 3) * 330, u = uu(t, (k < 2 ? K[0] : K[1]) - .5 + (k % 3) * .15, .5, EZ.back); if (u <= 0) continue; box(c, x, y, 300 * u, 240 * u, NP.e, 3, u); c.save(); c.globalAlpha *= u; tiles[k](x, y); c.restore(); }
  }, ['conditions', 'laws', 'entirely'], .03],
  ['most', (c, t, T, K) => { // most physicists treat that one as philosophy rather than physics
    const [L, R] = scaleBal(c, 960, 880, kf(t, [[0, 0], [K[0] - .3, 0], [K[0] + .6, -.3, EZ.back]]) + .02 * Math.sin(T), 1, NP.a); lvlIcon(c, 4, L[0], L[1] - 60, .8, T, 1); note(c, 'PHILOSOPHY', L[0], L[1] + 60, { size: 30, u: (t - K[0]) * 1.4 }); atomN(c, R[0], R[1] - 60, 40, T, NP.c, 1); note(c, 'PHYSICS', R[0], R[1] + 60, { size: 30, u: 2 });
  }, ['philosophy'], .04],
]);
seq('e11_8', [
  [null, (c, t, T, K) => { // when someone says "the multiverse", ask which one: four very different claims, very different evidence
    for (let k = 1; k <= 4; k++) { const x = 420 + (k - 1) * 360; doorN(c, x, 860, .15 * Math.sin(T + k) + .15, false, .9, 1); lab(c, ['', 'I', 'II', 'III', 'IV'][k], x, 400, 50, 1, 'g'); lvlIcon(c, k, x, 600, .8, T, uu(t, K[1] - .4 + k * .1, .5)); } const qu = uu(t, K[0] - .3, .4, EZ.back); if (qu > 0) qN(c, 960, 240, 70 * qu, qu);
  }, ['which', 'claims'], .03],
  [['level', 0], (c, t, T, K) => { // IV a philosophical bet; I leans on cosmology plus an assumption; Many Worlds in between: a direct reading of a well-tested equation
    const rows = [['IV', K[0], .15, NP.b], ['I', K[1], .6, NP.a], ['III', K[3], .4, NP.c]]; rows.forEach(([n, k0, v, c0], k) => { const y = 380 + k * 190, u = uu(t, k0 - .3, 1.0, EZ.io); lab(c, n, 420, y + 4, 54, 1, 'g'); box(c, 960, y, 800, 70, NP.e, 3, 1); barR(c, 580, y - 26, 580 + 760 * v * u, y + 26, c0, .95); });
    const fu = uu(t, K[2] - .3, .5); if (fu > 0) { c.save(); c.setLineDash([8, 10]); nl(c, [[580 + 760 * .6, 530], [580 + 760 * .95, 600]], NP.e, 2, fu); c.restore(); qN(c, 1460, 600, 40, fu); }
    const tu = uu(t, K[4] - 1.5, 1.6); for (let k = 0; k < 8; k++) { const u = cl(tu * 8 - k); if (u > 0) { const x = 600 + k * 50, y = 870; nl(c, [[x - 12, y], [x - 3, y + 10], [x + 14, y - 12]], NP.c, 4, u); } }
  }, ['bet', 'cosmology', 'forever', 'between', 'test'], .03],
]);

// ---------------- VIII. THE CHOICE ----------------
seq('e7_1', [
  [null, (c, t, T, K) => { // here's where almost every video on this gets it wrong. and it's the most interesting part.
    for (let k = 0; k < 8; k++) { const x = 400 + (k % 4) * 370, y = 380 + Math.floor(k / 4) * 260, u = uu(t, .2 + k * .08, .4, EZ.back); box(c, x, y, 280 * u, 170 * u, NP.a, 4, u); const W = wtGen(k + 2, [x, y + 60], 3, 30 * u, .9); wtDraw(c, W, u, T, { w: 2 }); const xu = uu(t, K[0] - .2 + k * .05, .3, EZ.back); if (xu > 0) crossN(c, x, y, 60 * xu, xu, 10); }
    const iu = uu(t, K[1] - .5, .8); if (iu > 0) { G(c, 960, 540, 600 * iu, col(NP.you), .1 * iu); }
  }, ['wrong', 'interesting'], .03],
]);
seq('e7_2', [
  [null, (c, t, T, K) => { // the pop version: every time you make a choice, the universe splits
    nl(c, [[960, 1000], [960, 640]], NP.e, 5, 1); const su = uu(t, K[0] - .3, 1.0, EZ.io); for (const s of [-1, 1]) don(c, cr([[960, 640], [960 + s * 120, 520], [960 + s * 520, 300]], 8), su, s < 0 ? NP.c : NP.d, 5, 1); rig(c, 960, 700, 220, { ...PZ.think, fac: 1 }, NP.you); if (su >= 1) shock(c, t, K[1] - .2, 960, 600, NP.you, 400, .8);
  }, ['choice', 'splits'], .04],
  ["there's", (c, t, T, K) => { // the version who took the other job, stayed with your ex, moved to Japan
    const P = [[480, 480, 0], [960, 400, 1], [1440, 480, 2]]; P.forEach(([x, y, k]) => { const u = uu(t, K[k] - .5, .5, EZ.back); bubWorld(c, x, y, 190 * u, T, u, () => { if (k === 0) { box(c, x, y + 20, 160, 200, NP.a, 4, 1); for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) box(c, x - 40 + i * 80, y - 40 + j * 56, 30, 30, NP.c, 2, .8); rig(c, x - 110, y + 130, 120, { ...PZ.standS, fac: 1 }, NP.you, { glow: .4 }); } else if (k === 1) { rig(c, x - 40, y + 120, 150, { ...PZ.standS, fac: 1, sr: .3, er: .2 }, NP.you, { glow: .4 }); rig(c, x + 40, y + 120, 140, { ...PZ.standS, fac: -1, sr: .3, er: .2 }, NP.b, { glow: .4 }); heartN(c, x, y - 60, 1.6, NP.b, 1); } else { nl(c, [[x - 150, y + 100], [x - 20, y - 60], [x + 30, y - 40], [x + 150, y + 100]], NP.a, 4, 1); sunN2(c, x + 90, y - 80, 22, T, 1); const px = x - 120 + ((t * 80) % 240); nl(c, [[px - 20, y - 110], [px + 20, y - 110]], WHT, 3, 1); nl(c, [[px, y - 120], [px - 6, y - 100]], WHT, 3, 1); } }, [NP.c, NP.d, NP.a][k]); });
  }, ['job', 'ex', 'japan'], .03],
  [['every', 1], (c, t, T, K) => { // every road not taken, taken
    const W = wtGen(37, [960, 960], 5, 180, .62); wtDraw(c, W, 1, T, { a: .45, w: 4 }); const tu = uu(t, K[1] - .4, .8); wtDraw(c, W, tu, T, { a: 1, w: 5, c0: NP.you, c1: NP.you, bub: tu });
  }, [['taken', 0], ['taken', 1]], .03],
]);
seq('e7_3', [
  [null, (c, t, T, K) => { // that's not quite what the theory says
    const W = wtGen(37, [960, 960], 5, 180, .62); wtDraw(c, W, 1, T, { a: .5, w: 4, c0: NP.you, c1: NP.you }); const su = uu(t, .5, .4, EZ.back); if (su > 0) { lab(c, '≈', 960, 470, 220 * su, su, 'r'); G(c, 960, 460, 260, col(NRED), .1 * su); }
  }, [], .04],
]);
seq('e7_4', [
  [null, (c, t, T, K) => { // branching happens at quantum events: a particle going one way or another, an atom decaying or not
    const pu = uu(t, K[0] - .4, .6); if (pu > 0) { G(c, 520, 540, 40, col(NP.c), pu); for (const s of [-1, 1]) { const P = cr([[520, 540], [700, 540 + s * 40], [900, 540 + s * 160]], 8); nl(c, P, s < 0 ? NP.c : NP.d, 3, pu * .7); comet(c, P, (t * .6) % 1, .25, s < 0 ? NP.c : NP.d, 4, pu); } }
    const au = uu(t, K[1] - .4, .6); if (au > 0) { G(c, 1360, 540, 70, col(NP.c), au * .6); G(c, 1360, 540, 18, WHT, au); for (let k = 0; k < 3; k++) { const ph = (t * .7 + k / 3) % 1; G(c, 1360 + ph * 200, 540 - ph * 120, 12, col(NP.d), au * .6 * (1 - ph)); } lab(c, '?', 1360, 380, 60, au, 'w'); }
  }, ['particle', 'atom'], .04],
  [['your', 0], (c, t, T, K) => { // your decisions are made by your brain, and your brain mostly isn't a quantum coin flip
    brainN(c, 760, 520, .9, T, 1, NP.b, 1); const cu = uu(t, K[1] - .4, .5); if (cu > 0) { coin2(c, 1340, 480, 90, T * 7, cu); const xu = uu(t, K[2] - .2, .3, EZ.back); if (xu > 0) crossN(c, 1340, 480, 130 * xu, xu, 16); }
  }, ['brain', ['quantum', 1], 'flip'], .04],
  ["it's", (c, t, T, K) => { // billions of neurons, warm and wet and noisy, behaving much more like ordinary physics
    const wu = uu(t, K[1] - .3, .6); netN(c, 960, 540, 3.0, T, NP.b, 1, 21, 40, true); if (wu > 0) { G(c, 960, 540, 520, col(NRED), .07 * wu); for (let k = 0; k < 30; k++) { const R = rng(k), x = 960 + (R() - .5) * 900 + Math.sin(T * 7 + k) * 8, y = 540 + (R() - .5) * 500 + Math.cos(T * 9 + k) * 8; G(c, x, y, 6, '255,200,180', wu * .6); } }
    const ou = uu(t, K[3] - .3, .6); if (ou > 0) { for (let k = 0; k < 3; k++) gearN(c, 1500 + k * 0, 300 + k * 0, 50, T, NP.a, ou * .8, 9); }
  }, ['neurons', 'warm', 'noisy', 'ordinary'], .03],
  [['same', 0], (c, t, T, K) => { // same inputs, same person, same history: you tend to land on the same answer
    for (let r = 0; r < 3; r++) { const y = 360 + r * 200, u = uu(t, r * .4, .6); for (let k = 0; k < 3; k++) G(c, 380 + k * 70, y, 16, col([NP.c, NP.a, NP.b][k]), u); arrowN(c, [580, y], [760, y], NP.e, 3, u, 14); brainN(c, 900, y, .28, T, u, NP.b); arrowN(c, [1040, y], [1220, y], NP.e, 3, u, 14); const au = uu(t, K[3] - .4 + r * .1, .4, EZ.back); if (au > 0) { nl(c, [[1300, y], [1320, y + 22], [1370, y - 26]], NP.c, 6, au); G(c, 1330, y, 50, col(NP.c), .3 * au); } }
  }, ['inputs', 'person', 'history', 'answer'], .03],
]);
seq('e7_5', [
  [null, (c, t, T, K) => { // think long and hard about a job offer, and decide to say no
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); deskScene(c, 760, 880, 1.2, T, { pose: { ...PZ.sitS, hd: .2, sr: 1.0, er: 1.4 }, mon: false }); pageN(c, 1000, 700, 140, 100, NP.a, 1, 1, -.1); const nu = uu(t, K[1] - .3, .4, EZ.back); if (nu > 0) { crossN(c, 1000, 560, 60 * nu, nu, 10); }
    for (let k = 0; k < 3; k++) { const ph = (t * .4 + k / 3) % 1; G(c, 640 + k * 30, 420 - ph * 120, 10, col(NP.a), (1 - ph) * .7); }
  }, ['offer', ['no', 0]], .04],
  ['then', (c, t, T, K) => { // in the overwhelming majority of branches, you also said no
    const W = wtGen(43, [960, 960], 6, 170, .55); const tips = W.B.filter(b => b.tip); wtDraw(c, W, 1, T, { w: 3, a: .7 }); tips.forEach((b, k) => { const yes = k === 13; const u = uu(t, K[0] - .4 + k * .015, .3); nl(c, cpts(b.e[0], b.e[1], 16, 20), yes ? NP.you : NP.c, 3, u); if (!yes && u > 0) { nl(c, [[b.e[0] - 7, b.e[1] - 7], [b.e[0] + 7, b.e[1] + 7]], NP.c, 3, u); nl(c, [[b.e[0] + 7, b.e[1] - 7], [b.e[0] - 7, b.e[1] + 7]], NP.c, 3, u); } });
  }, ['majority', ['no', 1]], .03],
  [['the', 1], (c, t, T, K) => { // the version who said yes isn't guaranteed to exist just because you imagined him
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 620, 880, 360, { ...PZ.think, fac: 1 }, NP.you); const iu = uu(t, K[2] - 1.0, .6); thinkBub(c, 1140, 420, 220, NP.d, 1, () => { rig(c, 1140, 560, 220, PZ.cheer, NP.d, { a: .5 + .3 * Math.sin(T * 3), glow: .5 }); });
    const gu = uu(t, K[1] - .3, .3, EZ.back); if (gu > 0) crossN(c, 1140, 420, 120 * gu, gu, 14);
  }, ['yes', 'guaranteed', 'imagined'], .03],
]);
seq('e7_6', [
  [null, (c, t, T, K) => { // tiny differences don't stay tiny
    const u = uu(t, .2, 4, EZ.lin); for (const [d, c0] of [[0, NP.c], [1, NP.d]]) { const P0 = []; for (let k = 0; k <= 120 * u; k++) { const x = 300 + k * 11, dv = d * Math.exp(k * .05) * .25; P0.push([x, 540 + Math.sin(k * .12) * 60 + (d ? dv : 0) * Math.sin(k * .3)]); } if (P0.length > 1) nl(c, P0, c0, 4, 1); }
  }, [['tiny', 1]], .04],
  [['the', 0], (c, t, T, K) => { // the brain is noisy, the world is chaotic, and chaos blows small differences up
    const f = t * 200 / 5 * 5; dPend(c, 640, 300, 170, 0, t * 50, NP.c, 1, 1); dPend(c, 1280, 300, 170, 1, t * 50, NP.d, 1, 1); const bu = uu(t, K[2] - .3, .6); if (bu > 0) { dPend(c, 640, 300, 170, 1, t * 50, NP.d, .4 * bu, 0); }
  }, ['chaotic', 'chaos', 'blows'], .03],
  [['the', 2], (c, t, T, K) => { // a tiny change in the atmosphere today can mean a completely different storm three weeks from now
    bfly(c, 400, 560, 1.2, T, NP.b, 1, -.2, 9); const au = uu(t, K[0] - .4, 1.6); for (let k = 0; k < 5; k++) { const P0 = []; for (let j = 0; j <= 60; j++) { const v = j / 60; P0.push([500 + v * 800, 560 + Math.sin(v * 6 + k + T) * 30 * v * (1 + k * .3) - k * 20 * v]); } don(c, P0, au, NP.a, 2, .5); }
    const su = uu(t, K[1] - .4, .8); if (su > 0) { cloudN(c, 1440, 440, 150 * su, T, 0, su, NP.d, 8); for (let k = 0; k < 2; k++) bolt(c, [1420 + k * 60, 500], [1400 + k * 80, 760], Math.floor(T * 5) + k, NP.c, 3, su * (Math.sin(T * 7 + k * 2) > .3 ? 1 : .2)); }
    note(c, '3 WEEKS', 960, 860, { size: 40, k: 'g', u: (t - K[2]) * 1.4 });
  }, ['atmosphere', 'storm', 'weeks'], .03],
]);
seq('e7_7', [
  [null, (c, t, T, K) => { // over seconds near-identical; over years they drift; over a lifetime, very far apart
    const u = uu(t, 0, K[2] + .6, EZ.io); for (const [s, c0] of [[-1, NP.c], [1, NP.d]]) { const P0 = []; for (let k = 0; k <= 60; k++) { const v = k / 60; P0.push([300 + v * 1320, 540 + s * Math.pow(v, 3) * 300]); } don(c, P0, u, c0, 5, 1); }
    const L = [['SECONDS', K[0], .12], ['YEARS', K[1], .5], ['LIFETIME', K[2], .95]]; L.forEach(([s, k0, v]) => { const x = 300 + v * 1320; c.save(); c.setLineDash([6, 10]); nl(c, [[x, 200], [x, 880]], NP.e, 2, uu(t, k0 - .3, .4)); c.restore(); note(c, s, x, 920 - 20, { size: 30, u: (t - k0) * 1.4 }); });
  }, ['seconds', 'years', 'lifetime'], .03],
  [['somewhere', 0], (c, t, T, K) => { // versions of you whose lives went somewhere else entirely
    const P = [[560, 500, 0], [1360, 500, 1]]; P.forEach(([x, y, k]) => { const u = uu(t, .2 + k * .4, .6, EZ.back); bubWorld(c, x, y, 260 * u, T, u, () => { nl(c, [[x - 260, y + 160], [x + 260, y + 160]], NP.e, 3, .6); if (k === 0) { rig(c, x - 60, y + 160, 200, { ...PZ.standS, fac: 1, sr: 1.3, er: .6 }, NP.you, { glow: .5 }); box(c, x + 80, y + 40, 140, 160, NP.b, 4, 1); for (let j = 0; j < 4; j++) G(c, x + 50 + (j % 2) * 60, y + (j > 1 ? 80 : 10), 20, col([NP.c, NP.b, NP.a, NP.d][j]), .8); } else { for (let j = 0; j < 14; j++) nl(c, [[x - 260 + j * 40, y + 120 + 8 * Math.sin(T * 2 + j)], [x - 220 + j * 40, y + 120 + 8 * Math.sin(T * 2 + j + 1)]], NP.a, 3, .7); nl(c, [[x - 60, y + 100], [x + 80, y + 100], [x + 50, y + 130], [x - 40, y + 130], [x - 60, y + 100]], NP.c, 4, 1); nl(c, [[x, y + 100], [x, y - 80], [x + 80, y + 80], [x, y + 80]], NP.c, 3, 1); rig(c, x - 30, y + 100, 100, PZ.stand, NP.you, { glow: .5 }); } }, [NP.c, NP.d][k]); });
  }, ['entirely'], .04],
  ['not', (c, t, T, K) => { // not a big dramatic moment, but a thousand small things tipping differently along the way
    const mu = uu(t, K[0] - .5, .5, EZ.back); if (mu > 0) { nl(c, [[960, 860], [960, 600]], NP.e, 6, mu * (1 - uu(t, K[0] + .6, .4))); for (const s of [-1, 1]) nl(c, [[960, 600], [960 + s * 300, 300]], NP.e, 6, mu * (1 - uu(t, K[0] + .6, .4))); crossN(c, 960, 520, 140 * uu(t, K[0] + .1, .3), uu(t, K[0] + .1, .3) * (1 - uu(t, K[0] + .6, .4)), 16); }
    const pu = uu(t, K[1] - .4, 2.6, EZ.io); if (pu > 0) { const P0 = []; let y = 540, d = 0; for (let k = 0; k <= 80; k++) { d += Math.sin(k * 1.7) * .8 + .25; y = 540 + d * 4; P0.push([300 + k * 16.5, y]); } don(c, P0, pu, NP.you, 5, 1); nl(c, [[300, 540], [1620, 540]], NP.e, 2, .4 * pu); for (let k = 0; k < 40; k++) { const p = P0[k * 2]; if (k / 40 < pu) nl(c, [[p[0], p[1] - 30], [p[0], p[1] - 12]], NP.c, 2, .7); } }
  }, ['moment', 'thousand', 'tipped'], .03],
]);
seq('e7_8', [
  [null, (c, t, T, K) => { // if that's how it works, your choices aren't meaningless. they're the opposite.
    const W8 = wtGen(37, [960, 960], 5, 180, .62); wtDraw(c, W8, 1, T, { a: .25 * (1 - uu(t, K[1] - .3, .6)), w: 3 }); rig(c, 960, 900, 300, t < K[1] - .3 ? { ...PZ.think, fac: 1 } : PZ.stand, NP.you, { a: 1 - uu(t, K[1] - .3, .3) }); const mu = uu(t, K[0] - .3, .4); note(c, 'MEANINGLESS', 960, 420, { size: 70, k: 'w', u: mu * 2 }); if (mu > 0) crossN(c, 960, 420, 260 * uu(t, K[0] + .1, .3), uu(t, K[0] + .1, .3), 18); const ou = uu(t, K[1] - .3, 1.0, EZ.o); if (ou > 0) { shock(c, t, K[1] - .1, 960, 640, NP.you, 600, 1.2); G(c, 960, 640, 400 * ou, col(NP.you), .2 * ou); rig(c, 960, 900, 300, PZ.cheer, NP.you, { a: ou }); }
  }, ['meaningless', 'opposite'], .04],
  ['when', (c, t, T, K) => { // you're not picking one branch out of a hat
    nl(c, cr([[820, 640], [860, 820], [1060, 820], [1100, 640]], 6), NP.a, 5, 1); nl(c, cpts(960, 640, 140, 60, 26), NP.a, 5, 1); nl(c, [[760, 640], [1160, 640]], NP.a, 5, 1); const pu = uu(t, .5, 1.6, EZ.o); for (let k = 0; k < 3; k++) { const P = cr([[960 + (k - 1) * 30, 640], [960 + (k - 1) * 80, 480], [960 + (k - 1) * 160, 360]], 8); don(c, P, pu, [NP.c, NP.d, NP.a][k], 3, 1); } const xu = uu(t, K[0] - .3, .3, EZ.back); if (xu > 0) crossN(c, 960, 560, 230 * xu, xu, 20);
  }, ['hat'], .04],
  [["you're", 1], (c, t, T, K) => { // you're deciding what most of the versions of you, going forward, actually do
    rig(c, 460, 880, 300, { ...PZ.standS, fac: 1, sr: 1.5, er: .2 }, NP.you); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const fu = uu(t, K[0] - .6, 1.6, EZ.io); const W = wtGen(48, [640, 540], 5, 170, .6, 0, 2, .75); const tips = W.B; for (const b of W.B) { const up = b.e[1] < 540; nl(c, b.P, up ? NP.you : NP.e, up ? 5 * (1 - b.d * .12) : 2, up ? fu : .4); }
    flowP(c, cr([[640, 540], [900, 440], [1300, 320], [1640, 280]], 10), T, 10, NP.you, .5, 9, fu);
  }, ['versions', 'forward', 'do'], .03],
  ['defenders', (c, t, T, K) => { // your choices change how much of the future goes each way
    const v = .5 + .35 * Math.sin(t * .9); const top = 6 + 22 * v, bot = 6 + 22 * (1 - v); nl(c, [[300, 540], [900, 540]], NP.c, 28, .8); nl(c, cr([[900, 540], [1200, 380], [1620, 320]], 10), NP.you, top, .9); nl(c, cr([[900, 540], [1200, 700], [1620, 760]], 10), NP.d, bot, .9);
    flowP(c, cr([[900, 540], [1200, 380], [1620, 320]], 10), T, Math.round(4 + 8 * v), NP.you, .6, 6, 1); flowP(c, cr([[900, 540], [1200, 700], [1620, 760]], 10), T, Math.round(4 + 8 * (1 - v)), NP.d, .6, 6, 1, 7); nl(c, cpts(900, 540, 50, 30), NP.a, 5, 1); nl(c, [[900, 540], [900 + Math.cos(-v + .5) * 46, 540 + Math.sin(-v + .5) * 46]], NP.a, 5, 1);
    note(c, 'FUTURE', 1640, 220, { size: 34, k: 'g', u: (t - K[1]) * 1.4 });
  }, [['choices', 1], 'future'], .03],
]);
seq('e7_9', [
  [null, (c, t, T, K) => { // the careful decision isn't cancelled out by some other you. it's how you steer the bulk of them.
    const su = uu(t, K[1] - .6, 1.4, EZ.io); const R = rng(4); for (let k = 0; k < 30; k++) { const bend = (k < 26 ? 1 : -1) * su, y0 = 540 + (R() - .5) * 60, P = cr([[400, 540], [800, y0], [1200, y0 - 200 * bend - (R() - .5) * 100], [1640, y0 - 320 * bend - (R() - .5) * 200]], 8); nl(c, P, k < 26 ? NP.you : NP.d, 2, .7); }
    nl(c, cpts(300, 540, 80, 50), NP.a, 6, 1); for (let k = 0; k < 4; k++) { const an = k * Math.PI / 2 + su * 1.2; nl(c, [[300, 540], [300 + Math.cos(an) * 80, 540 + Math.sin(an) * 80]], NP.a, 4, 1); } const cu = uu(t, K[0] - .3, .3, EZ.back); if (cu > 0) { rig(c, 1500, 900, 200, PZ.stand, NP.d, { a: .4 }); } note(c, 'BULK', 1600, 220, { size: 34, k: 'g', u: (t - K[2]) * 1.4 });
  }, ['cancelled', 'steer', 'bulk'], .03],
]);
