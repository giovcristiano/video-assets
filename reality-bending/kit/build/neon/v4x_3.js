// VIDEO 4 NEON 2 — part 3: VI. The Glitches, VII. The Render, VIII. The Grid, IX. The Bill
// ---------------- VI. THE GLITCHES ----------------
seq('s6_1', [
  [null, (c, t, T) => { // people go hunting for clues
    const C = orbit([0, 0, 0], .2 + t * .08, .3, 2400, 1000); grid3(c, C, 0, -1600, 1600, -1600, 1600, 200, NP.e, .35); const R = rng(4); for (let i = 0; i < 8; i++) box3(c, C, [(R() - .5) * 2400, 150, (R() - .5) * 2400], [200, 300, 200], NP.d, 2, .4, 0, { sub: 1 });
    for (let i = 0; i < 3; i++) { const p = [-600 + i * 600, 0, -300 + i * 200], b = bb3(C, p); if (!b) continue; const J = rig(c, b.x, b.y, 300 * b.s, walkP(T * 4 + i, { fac: i % 2 ? -1 : 1, p: { sr: 1.4, er: 0 } }), [NP.a, NP.you, NP.b][i]); const an = (i % 2 ? Math.PI : 0) + Math.sin(T * 1.3 + i) * .5;
      lit(c, () => { const g = c.createRadialGradient(J.hR[0], J.hR[1], 5, J.hR[0], J.hR[1], 500 * b.s); g.addColorStop(0, 'rgba(255,240,200,.25)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(J.hR[0], J.hR[1]); c.arc(J.hR[0], J.hR[1], 500 * b.s, an - .3, an + .3); c.closePath(); c.fill(); }); }
  }, [], .03],
  [['the', 0], (c, t, T) => { // a universe with a resolution? zoom in until it pixelates
    const z = lerp(1, 5, uu(t, 0, 3.6, EZ.i)), res = lerp(1, 26, uu(t, 1.4, 2.4, EZ.i)); pixelate(c, res, g => { g.save(); g.translate(960, 540); g.scale(z, z); g.translate(-960, -540); galaxyN(g, 960, 540, 380, T, 1); const R = rng(3); for (let k = 0; k < 80; k++) G(g, 160 + R() * 1600, 120 + R() * 840, 5, '220,230,255', .7); g.restore(); });
  }, [], .02],
  ["there's", (c, t, T, K) => { // the Planck length: a hundred billion billion times smaller than a proton
    const z = uu(t, .3, 4.5, EZ.io), s = Math.pow(10, z * 4); protonN(c, 960, 520, 220 * s, T, 1 - uu(t, 1.4, 1.0)); for (let k = 0; k < 6; k++) { const r = (60 + k * 80) / Math.pow(10, (z * 4 + k * .5) % 3 - 1); if (r > 20 && r < 1400) nl(c, cpts(960, 520, r, 80), NP.e, 2, .35); }
    note(c, 'PLANCK LENGTH', 960, 236, { size: 52, k: 'g', u: (t - K[0]) * 1.3 }); if (t > K[1] - .3) supLab(c, '10', '20', 960, 860, 70, uu(t, K[1] - .3, .5), 'g', '× SMALLER');
    const bu = uu(t, K[2] - .3, .6); if (bu > 0) { box(c, 960, 520, 40, 40, NP.c, 4, bu); for (let k = 0; k < 10; k++) { const R = rng(Math.floor(T * 10) + k); nl(c, [[960 + (R() - .5) * 300, 520 + (R() - .5) * 300], [960 + (R() - .5) * 300, 520 + (R() - .5) * 300]], NRED, 2, bu * .5); } }
  }, ['planck', 'hundred', 'below'], .03],
  [['to', 1], (c, t, T) => { // to some, that looks like a pixel
    for (let j = 0; j < 9; j++) for (let i = 0; i < 15; i++) { const hi = i === 7 && j === 4; pixT(c, 330 + i * 90, 180 + j * 80, 70, col(hi ? NP.you : NP.e), hi ? 1 : .35); }
    G(c, 960, 500, 200, col(NP.you), .4 + .2 * Math.sin(T * 5)); rig(c, 1500, 900, 300, { ...PZ.point, fac: -1, sr: 2.0, er: 0 }, NP.a); rig(c, 430, 900, 300, { ...PZ.point, sr: 2.0, er: 0 }, NP.b, { a: uu(t, .5, .4) });
  }, [], .04],
]);
seq('s6_2', [
  [null, (c, t, T, K) => { // the speed of light: nothing goes faster
    nl(c, [[200, 520], [1720, 520]], NP.e, 3, .5); const u = (t * .55) % 1; comet(c, [[200, 520], [1720, 520]], u, .25, NP.c, 7, 1); for (let k = 0; k < 3; k++) { const v = (t * (.12 + k * .08)) % 1; G(c, 200 + v * 1520, 640 + k * 70, 22, col([NP.a, NP.b, NP.d][k]), .8); }
    note(c, 'c', 960, 400, { size: 110, k: 'g', u: (t - .3) * 2 }); dialN(c, 960, 900, 150, lerp(.3, 1, uu(t, K[0] - .3, .6)), 1);
  }, ['nothing'], .04],
  [['in', 0], (c, t, T) => { // in a game, a processing limit: one cell per tick
    const n = 25, cell = 46, tick = Math.floor(t * 6) % 22; for (let j = 0; j < 15; j++) for (let i = 0; i < n; i++) { const d = Math.abs(i - 12) + Math.abs(j - 7), on = d <= tick && d > tick - 3; const x = 960 + (i - 12) * cell, y = 520 + (j - 7) * cell; if (on) pixT(c, x, y, cell * .86, col(d === tick ? NP.c : NP.a), d === tick ? 1 : .5); else nlF(c, [[x - cell / 2, y - cell / 2], [x + cell / 2, y - cell / 2]], NP.e, 1, .25); }
    G(c, 960, 520, 40, col(NP.you), 1);
  }, [], .04],
  ['and', (c, t, T) => { // the big one
    const u = uu(t, .2, 1.6, EZ.o); sphere3(c, orbit([0, 0, 0], t * .4, .3, 1400, 1000), [0, 0, 0], 380 * u, NP.d, u, 8, t * .3); G(c, 960, 540, 500 * u, col(NP.d), .3 * u); shock(c, t, 1.4, 960, 540, NP.b, 600, 1);
  }, [], .05],
  [['the', 4], (c, t, T, K) => { // definite only when someone looks; like a game drawing only the screen
    const look = uu(t, K[0] - .3, .3, EZ.o); if (t < K[1] - .3) { cloudP(c, 1100, 520, 240 * (1 - look) + 10, T, 1, NP.d); if (look > .9) { G(c, 1100, 520, 60, col(NP.c), 1); G(c, 1100, 520, 16, WHT, 1); } eyeT(c, 560, 520, 1.6, col(NP.a), col(NP.c), 7, { lx: 10 }); if (look > 0) nl(c, [[680, 520], [1100, 520]], NP.c, 2, .6 * look); }
    else { const w2 = uu(t, K[1] - .3, .6); box(c, 960, 520, 720, 420, NP.a, 6, w2); const R = rng(8); for (let i = 0; i < 40; i++) { const x = 200 + R() * 1520, y = 200 + R() * 680, inS = Math.abs(x - 960) < 350 && Math.abs(y - 520) < 200; if (inS) box(c, x, y, 50, 50, NP.c, 3, w2); else box(c, x, y, 50, 50, NP.e, 1, .15); } }
  }, ['looks', 'like'], .03],
]);
seq('s6_3', [
  [null, (c, t, T) => { // where most videos get it wrong
    for (let i = 0; i < 5; i++) { const x = 480 + i * 240, R = rng(i); box(c, x, 500, 200, 120, NP.a, 4, .8); nl(c, [[x - 18, 480], [x + 20, 500], [x - 18, 520], [x - 18, 480]], NP.a, 4, .8); eyeT(c, x, 610, .5, col(NP.e), col(NP.a), 4); }
    const u = uu(t, 1.0, .35, EZ.back); stampN(c, 'WRONG', 960, 520, lerp(2, 1, u), -.1, cl((t - 1.0) / .1));
  }, [], .04],
  ['in', (c, t, T, K) => { // looking isn't a conscious viewer: any interaction counts
    eyeT(c, 600, 500, 1.6, col(NP.a), col(NP.c), 7); crossN(c, 600, 500, 130, uu(t, .8, .2), 20); const iu = uu(t, K[0] - .3, .5);
    if (iu > 0) for (let k = 0; k < 3; k++) { const ph = (t * .7 + k / 3) % 1, x1 = 1160 + Math.cos(k * 2.1) * 220 * (1 - ph), y1 = 500 + Math.sin(k * 2.1) * 180 * (1 - ph); G(c, x1, y1, 22, col([NP.c, NP.b, NP.a][k]), iu); if (ph > .9) shock(c, ph, .9, 1160, 500, NP.c, 120, .1, iu); } G(c, 1160, 500, 34, col(NP.you), iu);
  }, ['any'], .04],
  [['a', 1], (c, t, T, K) => { // a stray photon counts; an air molecule counts
    const p1 = uu(t, .1, .7, EZ.lin), snap1 = t > .8; if (!snap1) cloudP(c, 700, 520, 180, T, 1, NP.d, 3); else { G(c, 700, 520, 50, col(NP.c), 1); G(c, 700, 520, 14, WHT, 1); checkN(c, 700, 330, .3, uu(t, .9, .3)); } photonW(c, [200, 300], [700, 520], p1, NP.c, 1 - uu(t, 1.0, .4)); shock(c, t, .8, 700, 520, NP.c, 200, .6);
    const t2 = K[0], snap2 = t > t2 + .7; if (t > t2 - .4) { if (!snap2) cloudP(c, 1240, 520, 180, T, 1, NP.d, 5); else { G(c, 1240, 520, 50, col(NP.c), 1); G(c, 1240, 520, 14, WHT, 1); checkN(c, 1240, 330, .3, uu(t, t2 + .8, .3)); } const mu = uu(t, t2, .7, EZ.i); G(c, lerp(1700, 1240, mu), lerp(800, 520, mu), 30, col(NP.a), 1 - uu(t, t2 + .8, .3)); shock(c, t, t2 + .7, 1240, 520, NP.a, 200, .6); }
  }, ['an'], .03],
  ['particles', (c, t, T) => { // billions of years of particles observing each other before any eye
    const R = rng(13); for (let i = 0; i < 60; i++) { const x = 200 + ((R() * 1520 + T * (R() - .5) * 300) % 1520 + 1520) % 1520, y = 200 + R() * 520; G(c, x, y, 14, col([NP.a, NP.b, NP.c, NP.d][i % 4]), .7); if (hash2(i, Math.floor(T * 4)) < .05) shock(c, (T * 4) % 1, 0, x, y, NP.c, 60, .3, .8); }
    nl(c, [[260, 860], [1660, 860]], NP.e, 5, .8); const u = uu(t, .2, 4.2, EZ.lin); nl(c, [[260, 860], [260 + 1400 * u, 860]], NP.a, 6, 1); if (u > .97) { eyeT(c, 1660, 790, .5, col(NP.c), col(NP.a), 4); } note(c, 'BILLIONS OF YEARS', 960, 930, { size: 32, u: (t - .5) * 1.2 });
  }, [], .03],
  ["there's", (c, t, T) => { // no trick being played for an audience
    const C = cam3([0, 380, -1500], [0, 260, 400], 1050); for (let r = 0; r < 6; r++) { const arc = []; for (let i = 0; i <= 30; i++) { const an = -.7 + 1.4 * i / 30; arc.push([Math.sin(an) * (900 + r * 160), 40 + r * 40, -Math.cos(an) * (900 + r * 160) + 600]); } nl3(c, C, arc, NP.e, 2.5, .5); }
    const s = [[-700, 150, 900], [-700, 800, 900], [700, 800, 900], [700, 150, 900], [-700, 150, 900]]; nl3(c, C, s, NP.a, 4, 1); const b = bb3(C, [0, 470, 900]); if (b) { galaxyN(c, b.x, b.y, 240 * b.s, T, 1); }
  }, [], .04],
]);
seq('s6_4', [
  [null, (c, t, T) => { // real physics, but not clues
    box(c, 640, 480, 380, 320, NP.a, 5); pixT(c, 640, 470, 40, col(NP.c), 1); box(c, 1280, 480, 380, 320, NP.a, 5); comet(c, [[1110, 470], [1450, 470]], (t * .7) % 1, .3, NP.c, 6, 1);
    checkN(c, 640, 720, .3, uu(t, .4, .3)); checkN(c, 1280, 720, .3, uu(t, .6, .3)); crossN(c, 640, 480, 150, uu(t, 2.0, .25), 18); crossN(c, 1280, 480, 150, uu(t, 2.3, .25), 18);
  }, [], .04],
  [['the', 1], (c, t, T, K) => { // the Planck length is where our theories run out
    const C = cam3([0, 600, -1600 + t * 120], [0, 0, 1400], 1000); nl3(c, C, [[-300, 0, -1000], [-300, 0, 1500]], NP.a, 5, 1); nl3(c, C, [[300, 0, -1000], [300, 0, 1500]], NP.a, 5, 1); for (let z = -1000; z <= 1500; z += 250) nl3(c, C, [[-300, 0, z], [300, 0, z]], NP.e, 2, .6);
    nl3(c, C, [[-1400, 0, 1500], [1400, 0, 1500]], NRED, 5, .9); for (let z = 1500; z < 1900; z += 60) nl3(c, C, [[-1400, -(z - 1500) * 1.5, z], [1400, -(z - 1500) * 1.5, z]], NP.e, 1.5, .25);
    emit(c, T, { x: 960, y: 360, bx: 1400, by: 120, sp: 20, spread: TAU, n: 30, life: 2, r: 14, c0: NP.e, core: .2 }); const b = bb3(C, [0, 0, -200]); if (b) rig(c, b.x, b.y, 300 * b.s, walkP(T * 5), NP.you);
    note(c, 'PLANCK LENGTH', 960, 260, { size: 44, k: 'w', u: (t - .2) * 1.4 });
  }, [], .02],
  [['and', 1], (c, t, T) => { // a speed limit is what any rule-following universe has, simulated or not
    for (const [x, wire] of [[600, false], [1320, true]]) { if (wire) { nl(c, cpts(x, 520, 260, 60), NP.a, 3, .8); for (let k = 1; k < 4; k++) nl(c, cpts(x, 520, 260, 60, 260 * k / 4), NP.a, 1.5, .5); } else { nl(c, cpts(x, 520, 260, 60), NP.a, 6, 1); for (let k = 1; k < 4; k++) nl(c, cpts(x, 520 + (k - 2) * 90, Math.sqrt(1 - ((k - 2) * 90 / 260) ** 2) * 260, 60, 40), NP.a, 3, .7); G(c, x, 520, 280, col(NP.a), .2); }
      comet(c, [[x - 220, 520], [x + 220, 520]], (t * .8) % 1, .4, NP.c, 6, 1); lab(c, 'c', x, 860, 80, 1, 'g'); }
    lab(c, '=', 960, 560, 110, uu(t, 1.4, .4), 'w');
  }, [], .04],
  [['a', 3], (c, t, T, K) => { // a real clue must look different in a simulation. these don't.
    for (const x of [600, 1320]) { box(c, x, 500, 520, 380, NP.a, 5); galaxyN(c, x, 480, 150, T, .9); } const sx = 340 + ((t * 600) % 1240); nl(c, [[sx, 300], [sx, 700]], NP.c, 4, .8); G(c, sx, 500, 80, col(NP.c), .2);
    const eu = uu(t, K[0] - .3, .4, EZ.back); if (eu > 0) { lab(c, '=', 960, 540, 140 * eu, eu, 'g'); }
  }, ['these'], .04],
]);

// ---------------- VII. THE RENDER ----------------
seq('s7_1', [
  [null, (c, t, T) => { // one simulation you're definitely in: the camera pushes into your head
    const z = lerp(1, 6, uu(t, .5, 3.6, EZ.i)); c.save(); c.translate(960, 400); c.scale(z, z); c.translate(-960, -400); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); const J = rig(c, 960, 880, 640, { ...PZ.stand, hd: Math.sin(t) * .05 }, NP.you); c.restore(); G(c, 960, 400, 300 * z * .4, col(NP.you), .2 * uu(t, 2.5, 1));
  }, [], .02],
  [['you', 1], (c, t, T) => { // you just weren't looking in the right place
    const R = rng(6); for (let k = 0; k < 70; k++) G(c, 200 + R() * 1520, 180 + R() * 400, 5, '220,230,255', .6); const mx = kf(t, [[0, 400], [1.2, 1300], [2.2, 960]]), my = kf(t, [[0, 300], [1.2, 260], [2.2, 640]]); magN(c, mx, my, 90, 1);
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); rig(c, 960, 880, 300, { ...PZ.stand, hd: -.2 }, NP.you);
  }, [], .04],
  ['your', (c, t, T, K) => { // the brain in the dark, taking in signals, building a model
    solid(c, () => { c.fillStyle = 'rgba(0,0,0,.9)'; c.beginPath(); c.ellipse(960, 520, 520, 380, 0, 0, TAU); c.fill(); }); nl(c, cpts(960, 520, 520, 100, 380), NP.e, 6, 1);
    for (let k = 0; k < 4; k++) { const y = 400 + k * 80, P0 = [[200, y], [440, y + Math.sin(k) * 30], [700, 520]]; nl(c, P0, NP.a, 3, .8); flowP(c, P0, T + k, 3, NP.c, .9, 7, 1, k); }
    G(c, 760, 520, 120, col(NP.b), .5); const bu = uu(t, K[0] - .3, 2.2, EZ.o); if (bu > 0) { c.save(); c.globalAlpha *= bu; treeN(c, 1120, 700, .8 * bu, T, NP.a, 1, 4, 5); nl(c, [[1000, 700], [1300, 700]], NP.a, 3, 1); nl(c, [[1230, 700], [1230, 620], [1290, 570], [1350, 620], [1350, 700]], NP.a, 4, 1); sunN2(c, 1300, 420, 30 * bu, T, 1); c.restore(); }
  }, ['builds'], .03],
  ['what', (c, t, T) => { // what you experience is the model
    const u = uu(t, .1, 1.6, EZ.io); box(c, 960, 520, lerp(500, 1500, u), lerp(300, 760, u), NP.e, 4, 1); c.save(); c.translate(960, 520); c.scale(lerp(.4, 1.1, u), lerp(.4, 1.1, u)); c.translate(-960, -520);
    treeN(c, 760, 800, 1.3, T, NP.a, 1, 4, 6); nl(c, [[300, 800], [1620, 800]], NP.a, 3, 1); nl(c, [[1230, 800], [1230, 650], [1330, 560], [1430, 650], [1430, 800]], NP.a, 5, 1); sunN2(c, 1400, 300, 50, T, 1); c.restore();
  }, [], .04],
]);
seq('s7_2', [
  [null, (c, t, T, K) => { // the blind spot: a hole in each eye's picture that you never see
    eyeSection(c, 620, 520, 260, T, 1); G(c, 830, 560, 40, '255,255,255', .6); const fu = uu(t, 2.2, .8); for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) { const x = 1100 + i * 50, y = 340 + j * 50, hole = Math.hypot(x - 1325, y - 515) < 80; if (hole && fu < 1) G(c, x, y, 10, col(NP.a), .5 * fu); else G(c, x, y, 10, col(NP.a), .6); }
    if (fu < 1) nl(c, cpts(1325, 515, 80, 40), NRED, 3, (1 - fu) * .8);
  }, [], .04],
  ['or', (c, t, T, K) => { // sharp only in a thumbnail-sized patch: everything else is the model's guess
    const fill = uu(t, K[0] - .4, 1.0, EZ.io), res = lerp(28, 1, fill), scene = g => { mountains(g, 760, 12, NP.d, .8); treeN(g, 500, 840, 1.2, T, NP.a, 1, 9, 6); treeN(g, 1400, 840, 1.0, T, NP.a, 1, 10, 6); sunN2(g, 1500, 300, 60, T, 1); nl(g, [[160, 840], [1760, 840]], NP.e, 4, 1); };
    pixelate(c, res, scene); c.save(); c.beginPath(); c.arc(1060, 520, 110, 0, TAU); c.clip(); solid(c, () => { c.fillStyle = '#000'; c.fillRect(940, 400, 240, 240); }); c.globalCompositeOperation = 'lighter'; scene(c); c.restore(); nl(c, cpts(1060, 520, 110, 60), NP.c, 3, 1 - fill);
    const J = rig(c, 520, 900, 400, { ...PZ.point, sr: 1.45, er: 0 }, NP.you, { a: 1 }); handT(c, J.hR[0] + 20, J.hR[1] - 20, .7, col(NP.you), 4, 1);
  }, [['the', 2]], .03],
  [["it's", 0], (c, t, T, K) => { // an illusion that still works after you know: the two lines are equal
    for (const [y, out] of [[420, 1], [660, -1]]) { nl(c, [[700, y], [1220, y]], NP.c, 8, 1); for (const [x, d] of [[700, -1], [1220, 1]]) { nl(c, [[x, y], [x + d * 70 * out, y - 60]], NP.c, 6, 1); nl(c, [[x, y], [x + d * 70 * out, y + 60]], NP.c, 6, 1); } }
    const ru = uu(t, .6, .6, EZ.o); if (ru > 0) { for (const x of [700, 1220]) nl(c, [[x, 330], [x, 750]], NP.you, 3, .8 * ru); note(c, '=', 1300, 545, { size: 90, k: 'g', u: ru }); }
  }, [], .04],
  ["you're", (c, t, T) => { // watching the render, not the raw data
    for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) { const b = hash2(i + Math.floor(T * 8), j) < .5; lab(c, b ? '1' : '0', 260 + i * 44, 260 + j * 46, 30, .35 + .3 * hash2(j, i), 'c'); }
    box(c, 1240, 470, 640, 400, NP.a, 6); treeN(c, 1120, 640, .8, T, NP.a, 1, 4, 5); sunN2(c, 1420, 360, 40, T, 1); nl(c, [[940, 640], [1540, 640]], NP.a, 3, 1); flowP(c, [[720, 480], [920, 480]], T, 6, NP.c, .7);
    rig(c, 1240, 900, 300, { ...PZ.standS, fac: 1, hd: -.15 }, NP.you, { a: .9 });
  }, [], .04],
]);
seq('s7_3', [
  [null, (c, t, T) => { // the question gets stranger: the model, inside the model
    for (let k = 0; k < 6; k++) { const s = Math.pow(.55, k - (t * .35) % 1); if (s > 2.4) continue; headT(c, 960, 540 + 220 * s, 3 * s, col(k % 2 ? NP.a : NP.you), 6, cl(s * 2)); }
  }, [], .02],
  ['even', (c, t, T) => { // even base-reality experience is a simulation on wet hardware
    for (let k = 0; k < 7; k++) { const R = rng(k + 9); nl(c, cr(Array.from({ length: 8 }, (_, i) => [700 + i * 70 + R() * 20, 640 + Math.sin(i + k) * 40 + k * 14]), 6), '200,130,210', 6, .7); }
    dreamBub(c, 960, 380, 220, T, 1); treeN(c, 900, 470, .55, T, NP.a, 1, 4, 5); sunN2(c, 1060, 330, 24, T, 1); nl(c, [[790, 470], [1130, 470]], NP.a, 3, 1);
  }, [], .04],
  [['the', 1], (c, t, T, K) => { // a model of what: a physical world, or someone else's computer
    dreamBub(c, 960, 300, 150, T, 1); const u1 = uu(t, K[0] - .3, .6), u2 = uu(t, K[1] - .3, .6), sw = t > K[1] ? (Math.sin((t - K[1]) * 3) > 0 ? 1 : 0) : 0;
    if (u1 > 0) { sph2(c, 520, 700, 150, T, NP.a, u1, 7, T * .2); nl(c, [[880, 400], [600, 560]], NP.c, 3, u1 * (t < K[1] ? 1 : sw ? .2 : 1)); }
    if (u2 > 0) { screenN(c, 1400, 620, 360, 240, NP.b, u2); gearN(c, 1400, 620, 60, T, NP.b, u2, 9); nl(c, [[1040, 400], [1320, 520]], NP.b, 3, u2 * (sw ? 1 : .2)); }
  }, [['a', 2], 'or'], .04],
]);

// ---------------- VIII. THE GRID ----------------
seq('s8_1', [
  [null, (c, t, T, K) => { // 2012, Seattle: three physicists decide to actually test it
    note(c, '2012', 330, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'SEATTLE', 1560, 240, { size: 44, u: (t - K[0]) * 1.4 }); skylineN(c, 760, 11, NP.d, .7, 200, 1720, 260);
    for (let k = 0; k < 50; k++) { const R = rng(k + 1), x = 200 + R() * 1520, y = ((R() * 700 + T * 500) % 700) + 180; nl(c, [[x, y], [x - 8, y + 30]], NP.a, 2, .35); } nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
    for (let i = 0; i < 3; i++) { const u = uu(t, .4 + i * .3, 2.0, EZ.o), x = lerp(-100 - i * 140, 760 + i * 200, u); rig(c, x, 880, 320, u < .98 ? walkP(T * 6 + i) : { ...PZ.standS, hd: -.1 }, [NP.a, NP.b, NP.c][i]); }
  }, ['seattle'], .03],
  ['silas', (c, t, T, K) => { // Silas Beane, Zohreh Davoudi, Martin Savage
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const names = ['SILAS BEANE', 'ZOHREH DAVOUDI', 'MARTIN SAVAGE'], ts = [0, K[0], K[1]];
    names.forEach((n, i) => { const x = 520 + i * 440; const J = rig(c, x, 880, 360, { ...PZ.stand, hd: Math.sin(t + i) * .05 }, [NP.a, NP.b, NP.c][i], { a: uu(t, ts[i] - .2, .4) }); note(c, n, x, 410, { size: 38, k: 'w', u: (t - ts[i]) * 1.4 }); });
    const ru = uu(t, K[2] - .3, .6); if (ru > 0) { for (let k = 0; k < 3; k++) rackN(c, 520 + k * 440, 300, T, k, ru * .6); }
  }, ['zohreh', 'martin', 'run'], .03],
  [['they', 0], (c, t, T, K) => { // modelling protons on a fine 3D grid
    const C = orbit([0, 0, 0], t * .3, .35, 1800, 1000), n = t > K[0] - .3 ? 8 : 4, st = 900 / n; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const a2 = -450 + i * st, b2 = -450 + j * st; nl3(c, C, [[a2, b2, -450], [a2, b2, 450]], NP.e, 1.5, .4); nl3(c, C, [[-450, a2, b2], [450, a2, b2]], NP.e, 1.5, .4); nl3(c, C, [[a2, -450, b2], [a2, 450, b2]], NP.e, 1.5, .3); }
    const qs = [0, 1, 2].map(k => [Math.cos(T * 1.3 + k * 2.1) * 160, Math.sin(T * 1.7 + k * 2.1) * 130, Math.sin(T * .9 + k) * 150]); qs.forEach((p, k) => G3(c, C, p, 60, [NRED, '80,255,120', '90,140,255'][k], 1)); sphere3(c, C, [0, 0, 0], 300, NP.a, .4, 5, t * .2, 1.5);
    if (t > K[0] - .3) shock(c, t, K[0] - .3, 960, 540, NP.c, 600, .7, .6);
  }, ['chopping'], .03],
  ['so', (c, t, T) => { // what would the grid give away if we were simulated the same way?
    const C = orbit([0, 0, 0], t * .15, .3, lerp(1800, 3400, uu(t, 0, 4, EZ.io)), 1000); for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { nl3(c, C, [[i * 300, j * 300, -900], [i * 300, j * 300, 900]], NP.e, 1.5, .35); nl3(c, C, [[-900, i * 300, j * 300], [900, i * 300, j * 300]], NP.e, 1.5, .35); }
    sphere3(c, C, [0, 0, 0], 380, NP.a, .9, 8, t * .2); const b = bb3(C, [0, 380, 0]); if (b) rig(c, b.x, b.y, 140 * b.s, PZ.stand, NP.you); const m = bb3(C, [600, 300, -400]); if (m) magN(c, m.x, m.y, 90, uu(t, 1.4, .5));
  }, [], .03],
]);
seq('s8_2', [
  [null, (c, t, T, K) => { // a grid has a smallest step, and directions
    for (let i = 0; i <= 16; i++) { nl(c, [[400 + i * 70, 200], [400 + i * 70, 860]], NP.e, 2, .5); } for (let j = 0; j <= 9; j++) nl(c, [[400, 200 + j * 73], [1520, 200 + j * 73]], NP.e, 2, .5);
    const su = uu(t, .3, .5); nl(c, [[680, 930], [750, 930]], NP.c, 6, su); nl(c, [[680, 915], [680, 945]], NP.c, 4, su); nl(c, [[750, 915], [750, 945]], NP.c, 4, su);
    const du = uu(t, K[0] - .3, .6); if (du > 0) { arrowN(c, [960, 530], [960 + 400 * du, 530], NP.c, 7, du, 30); arrowN(c, [960, 530], [960, 530 - 300 * du], NP.c, 7, du, 30); arrowN(c, [960, 530], [960 - 400 * du, 530], NP.c, 7, du, 30); arrowN(c, [960, 530], [960, 530 + 300 * du], NP.c, 7, du, 30); }
  }, [['and', 0]], .04],
  ['along', (c, t, T, K) => { // along the lines one way, at an angle slightly differently
    for (let i = 0; i <= 16; i++) nl(c, [[400 + i * 70, 200], [400 + i * 70, 860]], NP.e, 2, .4); for (let j = 0; j <= 9; j++) nl(c, [[400, 200 + j * 73], [1520, 200 + j * 73]], NP.e, 2, .4);
    const u = (t * .25) % 1, x1 = 400 + u * 1120; nl(c, [[400, 346], [x1, 346]], NP.c, 4, .8); G(c, x1, 346, 30, col(NP.c), 1);
    const P0 = []; const steps = Math.floor(u * 16); for (let s = 0; s <= steps; s++) { P0.push([400 + s * 70, 860 - s * 37], [400 + (s + 1) * 70, 860 - s * 37]); } if (P0.length > 1) nl(c, P0.slice(0, -1), NP.b, 4, .8); const L = P0[P0.length - 2] || [400, 860]; G(c, L[0], L[1], 30, col(NP.b), 1);
  }, [], .04],
  ['so', (c, t, T) => { // cosmic rays crossing space
    const C = cam3([0, 0, -1600], [0, 0, 0], 1000); for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) nl3(c, C, [[i * 400, j * 400, -800], [i * 400, j * 400, 3000]], NP.e, 1, .2);
    for (let k = 0; k < 14; k++) { const R = rng(k + 4), sp = [(R() - .5) * 4000, (R() - .5) * 2400, 3000 + R() * 2000], dir = nrm3([(R() - .5) * .6, (R() - .5) * .4, -1]), u = ((T * .35 + R()) % 1), p = add3(sp, mul3(dir, u * 6000)), q = add3(p, mul3(dir, -500)); nl3(c, C, [q, p], k % 3 ? NP.c : NP.b, 4, .9); G3(c, C, p, 30, NP.c, .9); }
  }, [], .03],
  ["they'd", (c, t, T) => { // arriving lined up with the grid, from some directions more than others
    const C = orbit([0, 0, 0], t * .25, .3, 2000, 1000); sphere3(c, C, [0, 0, 0], 300, NP.a, .8, 7, t * .2); for (const ax of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { nl3(c, C, [mul3(ax, 340), mul3(ax, 1100)], NP.e, 2, .4);
      for (let k = 0; k < 4; k++) { const R = rng(k + ax[0] * 3 + ax[1] * 7 + ax[2] * 11 + 20), jit = [(R() - .5) * 120, (R() - .5) * 120, (R() - .5) * 120], u = ((T * .6 + R()) % 1), p = add3(mul3(ax, lerp(1300, 330, u)), mul3(jit, 1 - u)); G3(c, C, p, 26, NP.c, .9); nl3(c, C, [p, add3(p, mul3(ax, 160))], NP.c, 3, .7); } }
  }, [], .03],
]);
seq('s8_3', [
  [null, (c, t, T, K) => { // a real prediction, one that could come out yes
    pageN(c, 960, 520, 520, 380, NP.a, 1, 1); box(c, 820, 660, 60, 60, NP.c, 5, 1); checkN(c, 820, 660, .2, uu(t, K[0] - .3, .3)); nl(c, [[880, 660], [1120, 660]], NP.a, 5, .7);
  }, ['yes'], .04],
  ['and', (c, t, T, K) => { // the most powerful cosmic rays ever recorded: the grid would have to be unimaginably fine
    if (t < K[0] - .5) { nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5); for (let i = 0; i < 9; i++) { const x = 300 + i * 165; box(c, x, 830, 60, 50, NP.a, 4); } const u = uu(t, .2, 1.2, EZ.i); comet(c, [[1600, 160], [960, 800]], u, .3, NP.c, 7, 1); if (u >= 1) { shock(c, t, 1.4, 960, 800, NP.c, 400, .8); emit(c, t, { x: 960, y: 780, sp: 500, spread: 2.4, ang: -Math.PI / 2, n: 40, life: .9, r: 6, c0: NP.c, burst: true, t0: 1.4 }); } }
    else { const lev = uu(t, K[0] - .5, 3, EZ.i), n = Math.round(4 * Math.pow(2, lev * 5)); for (let i = 0; i <= Math.min(n, 160); i++) { const x = 360 + i * 1200 / Math.min(n, 160); nlF(c, [[x, 220], [x, 840]], NP.e, n > 60 ? .8 : 2, .5); } for (let j = 0; j <= Math.min(n, 100); j++) { const y = 220 + j * 620 / Math.min(n, 100); nlF(c, [[360, y], [1560, y]], NP.e, n > 60 ? .8 : 2, .5); } box(c, 960, 530, 1200, 620, NP.a, 5); }
  }, ['unimaginably'], .03],
  ['which', (c, t, T) => { // the catch: the simulator can always make the grid finer than our best test
    const cyc = (t * .7) % 1, lev = Math.floor(t * .7); const n = 6 * Math.pow(2, lev); for (let i = 0; i <= Math.min(n, 200); i++) { const x = 560 + i * 800 / Math.min(n, 200); nlF(c, [[x, 160], [x, 900]], NP.e, n > 40 ? 1 : 2, .45); }
    const mx = 960, my = 530, r = 220 * (1 - cyc * .4); magN(c, mx, my, r, 1); G(c, mx, my, r, col(NP.a), .12); shock(c, cyc, .85, 960, 530, NP.c, 500, .15, .5);
  }, [], .03],
]);

// ---------------- IX. THE BILL ----------------
seq('s9_1', [
  [null, (c, t, T, K) => { // 2025: Franco Vazza asks a different question
    note(c, '2025', 330, 240, { size: 62, k: 'g', u: (t - .2) * 1.5 }); note(c, 'FRANCO VAZZA', 1500, 240, { size: 46, k: 'w', u: (t - K[0]) * 1.3 });
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); box(c, 1020, 680, 460, 20, NP.e, 4); seated(c, 820, 880, 380, 1, NP.a, { p: { ...PZ.writeS, ground: false, dy: 0, sr: 1.2, er: .6, hd: -.2 } });
    const C = orbit([0, 0, 0], T * .2, .3, 1600, 1000); c.save(); c.translate(1120 - 960, 460 - 540); const R = rng(9), F = []; for (let i = 0; i < 14; i++) F.push([(R() - .5) * 700, (R() - .5) * 400, (R() - .5) * 700]); F.forEach((p, i) => F.forEach((q, j) => { if (j <= i || Math.hypot(...sub3(p, q)) > 380) return; nl3(c, C, [p, q], NP.d, 2, .6); })); F.forEach(p => G3(c, C, p, 26, NP.b, .9)); c.restore();
  }, ['franco'], .03],
  ['not', (c, t, T, K) => { // not how to spot one: what it costs to run one
    magN(c, 560, 500, 120, 1 - uu(t, 2.2, .4)); crossN(c, 560, 500, 160, uu(t, .5, .25) * (1 - uu(t, 2.2, .4)), 20);
    const mu = uu(t, K[0] - 1.2, .5); if (mu > 0) { box(c, 1280, 500, 420, 300, NP.c, 6, mu); for (let k = 0; k < 5; k++) { const d = Math.floor(t * 9 * Math.pow(3, k)) % 10; lab(c, String(d), 1140 + k * 70, 530, 64, mu, 'g'); } nl(c, cpts(1280, 440, 90, 40, 20), NP.c, 3, mu); nl(c, [[1280, 440], [1280 + Math.cos(t * 6) * 80, 440 + Math.sin(t * 6) * 18]], NP.c, 4, mu); }
  }, ['cost'], .04],
  ['he', (c, t, T) => { // information is physical: a bit has a weight on the scale
    const tilt = .22 * uu(t, .9, .7, EZ.back), [lp, rp] = scaleBal(c, 960, 840, tilt, 1, NP.e); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .3); pixT(c, rp[0], rp[1] - 30, 46, col(NP.c), 1); lab(c, '1', rp[0], rp[1] - 16, 40, 1, 'w'); G(c, lp[0], lp[1] - 10, 10, col(NP.e), .5);
  }, [], .04],
  ['storing', (c, t, T, K) => { // storing and processing take energy; there's a floor no technology beats
    nl(c, [[300, 760], [1620, 760]], NRED, 5, .9); note(c, 'MINIMUM', 1500, 820, { size: 34, k: 'r', u: (t - K[0]) * 1.4 });
    for (let i = 0; i < 4; i++) { const x = 480 + i * 320, gen = i + 1, dip = Math.min(1, uu(t, .3 + i * .7, .6, EZ.o)), y = lerp(380, 740, dip) - bump(t, .9 + i * .7, .5) * 30; chipN(c, x, y - 70, .22 + gen * .04, 2 * gen, 1, [NP.a, NP.c, NP.b, NP.d][i]); nl(c, [[x, 300], [x, y]], NP.e, 2, .4); if (dip > .95) shock(c, t, .9 + i * .7, x, 760, NRED, 120, .5, .7, .3); }
    for (let k = 0; k < 6; k++) { const R = rng(k), u = ((t * .5 + R()) % 1); G(c, 400 + R() * 1100, 700 - u * 300, 10, '255,140,80', .7 * (1 - u)); }
  }, ['minimum'], .03],
]);
seq('s9_2', [
  [null, (c, t, T) => { // so he priced it
    receiptN(c, 960, 220, 420, 600, uu(t, .1, 1.6, EZ.lin), 1); emit(c, T, { x: 960, y: 220, sp: 30, spread: 1, n: 8, life: .6, r: 4, c0: NP.a });
  }, [], .04],
  ['simulating', (c, t, T) => { // the whole visible universe in full detail: flatly impossible
    const C = orbit([0, 0, 0], t * .2, .3, 2200, 1000); sphere3(c, C, [0, 0, 0], 500, NP.d, .8, 9, t * .2); const R = rng(2); for (let k = 0; k < 40; k++) G3(c, C, [(R() - .5) * 900, (R() - .5) * 900, (R() - .5) * 900], 20, NP.b, .7);
    const bu = uu(t, .5, 3.5, EZ.i); nl(c, [[1460, 900], [1460, 900 - 900 * bu]], NRED, 30, .9); crossN(c, 960, 540, 260, uu(t, 3.6, .25), 26);
  }, [], .03],
  [['so', 1], (c, t, T) => { // cheaper: just the Earth
    const C = orbit([0, 0, 0], t * .3, .3, lerp(3000, 1400, uu(t, 0, 2, EZ.io)), 1000); sphere3(c, C, [0, 0, 0], 380, NP.a, 1, 9, t * .3); circuitSphere(c, C, [0, 0, 0], 385, T, .4, 7);
  }, [], .03],
  ['then', (c, t, T, K) => { // a low-resolution Earth, just good enough to fool the neutrino experiments
    pixOrb(c, 960, 520, 300, T, 1); for (let k = 0; k < 8; k++) { const R = rng(k + 3), y0 = 200 + R() * 680, u = ((t * .5 + R()) % 1); nl(c, [[200 + u * 1520 - 120, y0 + (u - .5) * 60], [200 + u * 1520, y0 + (u - .5) * 60 + 6]], NP.b, 3, .8); G(c, 200 + u * 1520, y0 + (u - .5) * 60 + 6, 14, col(NP.b), .9); }
    note(c, 'NEUTRINOS', 1500, 860, { size: 40, k: 'p', u: (t - K[0]) * 1.4 });
  }, ['neutrinos'], .03],
  ['every', (c, t, T) => { // every version: literally astronomical amounts of energy
    for (let i = 0; i < 3; i++) { const x = 600 + i * 360, h = uu(t, .2 + i * .3, 2.6, EZ.i) * 1200; nl(c, [[x, 880], [x, 880 - h]], [NP.d, NP.a, NP.c][i], 40, .85); for (let k = 0; k < Math.floor(h / 120); k++) sunN2(c, x, 860 - k * 120, 18, T + k, .8); }
  }, [], .03],
]);
seq('s9_3', [
  [null, (c, t, T, K) => { // a universe can't simulate one with the same physics as its own
    const C = orbit([0, 0, 0], T * .15, .25, 2600, 1000); sphere3(c, C, [-700, 0, 0], 380, NP.a, 1, 7, T * .2); sphere3(c, C, [700, 0, 0], 300, NP.a, 1, 7, T * .2);
    const a1 = bb3(C, [-300, 0, 0]), a2 = bb3(C, [380, 0, 0]); if (a1 && a2) { arrowN(c, [a1.x, a1.y], [a2.x, a2.y], NP.c, 6, uu(t, .8, .5), 30); crossN(c, (a1.x + a2.x) / 2, (a1.y + a2.y) / 2, 90, uu(t, K[0] - .3, .3), 16); }
  }, ['cannot'], .03],
  ['but', (c, t, T, K) => { // the escape hatch: "the same physics"
    for (const x of [560, 1360]) { nl(c, cpts(x, 420, 150, 60), NP.a, 5, 1); bookN(c, x, 700, .7, 1, NP.c); } const hu = uu(t, K[0] - .1, .9, EZ.o); nl(c, [[900, 500], [1020, 500]], NP.c, 12, 1 - hu * .5); nl(c, [[900, 560], [1020, 560]], NP.c, 12, 1);
    if (hu > 0) { const an = hu * 1.3; nl(c, [[900, 500], [900 + Math.cos(an) * 120, 500 - Math.sin(an) * 120]], NP.you, 12, hu); lit(c, () => { const g = c.createRadialGradient(960, 520, 10, 960, 520, 260); g.addColorStop(0, `rgba(${col(NP.you)},${.45 * hu})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(700, 260, 520, 520); }); emit(c, T, { x: 960, y: 520, sp: 140, spread: 1.2, n: 20, life: 1.2, r: 6, c0: NP.you, a: hu }); }
  }, [['same', 1]], .04],
  [['a', 1], (c, t, T, K) => { // a parent universe with different laws: the bill wouldn't apply
    const C = orbit([0, 0, 0], T * .1, .3, 2600, 1000); for (let k = 0; k < 5; k++) nl3(c, C, circ3([0, 0, 0], 900 + k * 70, 90, 'xy').map(p => rotY3(rotX3(p, k * .6 + T * .15 * (k % 2 ? 1 : -1)), k * 1.1)), k % 2 ? NP.b : NP.d, 3, .75);
    sphere3(c, C, [0, 0, 0], 240, NP.a, 1, 7, T * .2); for (let k = 0; k < 18; k++) { const R = rng(k + 50); G3(c, C, [(R() - .5) * 2400, (R() - .5) * 1200, (R() - .5) * 2400], 40, NP.b, .6); }
    const ru = 1 - uu(t, K[0] - .2, .7); receiptN(c, 1480, 300, 260, 360, 1, ru, true); if (ru < 1) crossN(c, 1480, 480, 120, 1 - ru, 18);
  }, ['bill'], .03],
]);
seq('s9_4', [
  [null, (c, t, T) => { // the honest version is narrower than "we're not in a simulation"
    const C = orbit([0, 0, 0], t * .7, .35, 1000, 1000); box3(c, C, [0, 0, 0], [240, 240, 240], NP.c, 4, 1); crossN(c, 960, 540, 200, 1 - uu(t, 1.4, 1.2), 24);
  }, [], .04],
  ["it's", (c, t, T, K) => { // whoever runs it lives somewhere very unlike here
    const fu = uu(t, 0, 1.2, EZ.io); nl(c, [[300, 300 + fu * 180], [1000, 520]], NP.a, 4, 1 - uu(t, 2, .6)); nl(c, [[300, 780 - fu * 180], [1000, 520]], NP.a, 4, 1 - uu(t, 2, .6));
    const wu = uu(t, K[0] - .3, 1.5, EZ.o); if (wu > 0) { nl(c, cpts(1180, 520, 330 * wu, 80), NP.b, 6, wu); penrose(c, 1180, 520, 200 * wu, wu, NP.b); for (let k = 0; k < 4; k++) nl(c, cpts(1180, 520, (120 + k * 60) * wu, 6), [NP.d, NP.c][k % 2], 2, .5 * wu); G(c, 1180, 520, 400 * wu, col(NP.b), .2 * wu); }
  }, ["whoever's"], .04],
]);
