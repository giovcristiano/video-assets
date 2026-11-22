// V5 — chapters XII–XIV (What Most Videos Miss, The Pushback, Living in the Block)
// ---------------- local devices ----------------
function tmTrain(c, x, y, s, rot = 0, a = 1, c0 = NP.a) { use('tmTrain'); if (a <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); box(c, -60 * s, -70 * s, 220 * s, 100 * s, c0, 4, a); box(c, 90 * s, -95 * s, 80 * s, 150 * s, c0, 4, a); box(c, 90 * s, -120 * s, 50 * s, 40 * s, NP.c, 3, a); nl(c, [[-140 * s, -120 * s], [-140 * s, -160 * s], [-110 * s, -160 * s], [-110 * s, -120 * s]], c0, 4, a);
  for (const wx of [-130, -50, 40, 110]) nl(c, cpts(wx * s, -6 * s, 24 * s, 24), NP.e, 4, a); G(c, 140 * s, -60 * s, 40 * s, col(NP.c), .6 * a); c.restore(); }
function tmRails(c, x0, x1, y, gap = null, a = 1) { use('tmRails'); for (const dy of [0, 14]) { if (gap) { nl(c, [[x0, y + dy], [gap[0], y + dy]], NP.e, 4, a); nl(c, [[gap[1], y + dy], [x1, y + dy]], NP.e, 4, a); } else nl(c, [[x0, y + dy], [x1, y + dy]], NP.e, 4, a); } for (let x = x0; x <= x1; x += 50) { if (gap && x > gap[0] && x < gap[1]) continue; nl(c, [[x, y - 6], [x, y + 22]], NP.e, 3, a * .6); } }
function tmDominoes(c, x0, y, n, u, a = 1, c0 = NP.a) { use('tmDominoes'); for (let k = 0; k < n; k++) { const f = cl(u * (n + 1) - k), an = f * 1.25, x = x0 + k * 70; c.save(); c.translate(x, y); c.rotate(an); box(c, 0, -55, 22, 110, k === 0 ? NP.c : c0, 4, a); c.restore(); } }
function tmEasel(c, x, y, w, h, a = 1, c0 = NP.a) { box(c, x, y, w, h, c0, 4, a); nl(c, [[x - w * .3, y + h / 2], [x - w * .45, y + h / 2 + 140]], c0, 4, a); nl(c, [[x + w * .3, y + h / 2], [x + w * .45, y + h / 2 + 140]], c0, 4, a); nl(c, [[x, y - h / 2], [x, y - h / 2 - 30]], c0, 3, a); }
function tmSlot(c, k, on, a = 1) { const x = 760 + k * 200; box(c, x, 220, 120, 80, on ? NP.c : NP.e, on ? 4 : 2, a * (on ? 1 : .5)); lab(c, String(k + 1), x, 236, 44, a * (on ? 1 : .5), on ? 'g' : 's'); }

// ---------------- XII. WHAT MOST VIDEOS MISS ----------------
seq('t12_1', [
  [null, (c, t, T, K) => { // this is where most videos about this go off the rails
    const gu = uu(t, K[0] - .4, .6), du = uu(t, K[1] - .6, 1.4, EZ.i); tmRails(c, 200, 1720, 700, gu > 0 ? [1100, 1260] : null, 1); const x = lerp(420, 1180, uu(t, 0, K[1], EZ.lin)) + du * 120, y = 700 + du * du * 240, rot = du * .8;
    tmTrain(c, x, y, 1.2, rot, 1); if (du > 0) emit(c, T, { seed: 2, n: 22, x: 1150, y: 700, t0: T - t + K[1] - .4, period: 99, life: 1.2, sp: 240, spread: Math.PI, r: 6, c0: NP.c, burst: true, g: 300 });
    for (let k = 0; k < 4; k++) { const sx = 420 + k * 260, u = uu(t, K[0] - .6 + k * .15, .4, EZ.back); if (u > 0) { box(c, sx, 330, 180, 110, NP.e, 3, u * .8); nl(c, [[sx - 16, 310], [sx + 20, 330], [sx - 16, 350], [sx - 16, 310]], NP.b, 3, u * .8); } }
  }, ['videos', 'rails'], .03],
  ['they', (c, t, T, K) => { // they conclude: time is an illusion, nothing is real, the clock on your wall is lying
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .4); const P = [[480, 420], [960, 340], [1440, 420]]; P.forEach(([x, y], k) => { const u = uu(t, K[k] - .3, .4, EZ.back); if (u <= 0) return; box(c, x, y, 300, 190, NRED, 4, u); nl(c, [[x - 24, y - 30], [x + 30, y], [x - 24, y + 30], [x - 24, y - 30]], NRED, 3, u); lab(c, '!!', x + 110, y - 70, 40, u * (.6 + .4 * Math.sin(T * 8 + k)), 'r'); emit(c, T, { seed: k + 5, n: 8, x, y: y - 95, period: 1, life: .8, sp: 90, spread: 1.4, r: 5, c0: NRED, a: u * .6 }); });
    const cu = uu(t, K[3] - .4, .6); tmClock(c, 960, 700, 90, T, 1, cu, NP.a); if (cu > 0) nl(c, [[900, 600], [1020, 600]], NP.e, 3, cu * .6); const lu = uu(t, K[4] - .3, .4); if (lu > 0) { nl(c, cpts(960, 700, 115, 60), NRED, 4, lu * (.6 + .4 * Math.sin(T * 10))); }
  }, ['conclude', 'illusion', 'nothing', 'clock', 'lying'], .03],
  ["that's", (c, t, T, K) => { // that's not what the physics says
    const fu = uu(t, 0, .8); [[480, 420], [960, 340], [1440, 420]].forEach(([x, y]) => box(c, x, y, 300, 190, NRED, 3, .8 * (1 - fu))); tmClock(c, 960, 620, 150, T, 1, 1, NP.a); G(c, 960, 620, 260, col(NP.a), .15 * fu); const pu = uu(t, K[0] - .3, .5, EZ.back); if (pu > 0) checkN(c, 1240, 440, .16 * pu, pu);
  }, ['physics'], .04],
]);
seq('t12_2', [
  [null, (c, t, T, K) => { // time is one of the most precisely measured things in science
    const z = Math.pow(10, uu(t, K[0] - .6, 3.4, EZ.io) * 3), cx = 960; nl(c, [[260, 620], [1660, 620]], NP.a, 4, 1);
    for (let lv = 0; lv < 4; lv++) { const sp = 400 / Math.pow(10, lv) * z; if (sp < 6 || sp > 4000) continue; const al = cl((sp - 6) / 30) * cl((4000 - sp) / 2000); for (let x = cx - Math.floor((cx - 260) / sp) * sp; x <= 1660; x += sp) nl(c, [[x, 620], [x, 620 - 90 / (lv + 1)]], lv % 2 ? NP.c : NP.a, 3 - lv * .5, al); }
    G(c, cx, 620, 26, WHT, .9); note(c, 'MEASURED', 960, 300, { size: 40, k: 'g', u: (t - K[1] + .3) * 1.4 });
  }, ['precisely', 'measured', 'science'], .03],
  ['those', (c, t, T, K) => { // those clocks on the planes, the satellites, the strontium atoms
    const pu = uu(t, K[0] - .4, .6), su = uu(t, K[1] - .4, .6), au = uu(t, K[2] - .4, .6); tmPlane(c, 500, 460, 1.6, -.05 + .03 * Math.sin(T), pu, NP.a); if (pu > 0) tmClock(c, 500, 620, 40, T, 1, pu, NP.c);
    tmSat(c, 960, 420 + 10 * Math.sin(T), 1.0, su, NP.a, .15 * Math.sin(T * .5)); if (su > 0) tmClock(c, 960, 620, 40, T * 1.2, 1, su, NP.c); tmAtoms(c, 1420, 470, 160, 220, T, au, 7, .3); if (au > 0) tmClock(c, 1420, 640, 40, T, 1, au, NP.c);
  }, ['planes', 'satellites', 'strontium'], .03],
  ['you', (c, t, T, K) => { // you can't measure something to eighteen decimal places and then say it doesn't exist
    const nu = uu(t, K[1] - .4, 1.4); typeLab(c, '0.000000000000000001', 960, 470, 70, nu, 'g'); if (nu > 0) { nl(c, [[560, 520], [1360, 520]], NP.c, 2, nu * .5); note(c, '18 DECIMAL PLACES', 960, 580, { size: 28, u: (t - K[1]) * 1.4 }); }
    const mu = uu(t, K[0] - .4, .6); tmClock(c, 960, 760, 60, T, 1, mu, NP.a); const eu = uu(t, K[2] - .3, .5, EZ.back); if (eu > 0) { rig(c, 1440, 880, 220, PZ.shrug, NP.e, { a: eu }); crossN(c, 1440, 600, 40 * eu, eu, 6); }
  }, ['measure', 'eighteen', 'exist'], .03],
]);
seq('t12_3', [
  [null, (c, t, T, K) => { // what's actually in question is narrower and stranger
    const nu = uu(t, K[1] - .5, 1.6, EZ.io); for (const sg of [-1, 1]) nl(c, cr([[960 + sg * 700, 280], [960 + sg * lerp(560, 260, nu), 480], [960 + sg * 60, 700]], 6), NP.e, 3, .7); for (let k = 0; k < 14; k++) { const ph = (t * .35 + k / 14) % 1, xs = 960 + (rng(k)() - .5) * 1300 * (1 - ph), ys = lerp(260, 720, ph); G(c, xs, ys, 9, col(k % 3 ? NP.a : NP.c), .8 * Math.sin(Math.PI * ph)); }
    const qu = uu(t, K[2] - .4, .6, EZ.back); if (qu > 0) { qN(c, 960, 800, 46 * qu, qu); G(c, 960, 800, 140, col(NP.d), .3 * qu); }
  }, ['question', 'narrower', 'stranger'], .03],
  ['first', (c, t, T, K) => { // first, whether there's one universal now; relativity says there isn't
    for (let k = 0; k < 3; k++) tmSlot(c, k, k === 0, 1); const L = [[460, 640], [800, 600], [1120, 660], [1460, 620]]; L.forEach(([x, y], k) => planetN(c, x, y, 36, T + k, NP.a, 1, 3)); const bu = uu(t, K[1] - .2, 1.2, EZ.io);
    if (bu <= 0) tmNow(c, 960, 630, 1300, 0, NP.c, uu(t, K[0] - .5, .6)); else for (const [r, c0] of [[-.12 * bu, NP.c], [.12 * bu, NP.b]]) { c.save(); c.translate(960, 630); c.rotate(r); tmNow(c, 0, 0, 1300, 0, c0, 1); c.restore(); }
    const xu = uu(t, K[2] - .3, .5, EZ.back); if (xu > 0) crossN(c, 960, 840, 36 * xu, xu, 6);
  }, ['universal', 'relativity', "isn't"], .03],
  ['second', (c, t, T, K) => { // second, whether time flows, or whether flowing is something our brains add
    for (let k = 0; k < 3; k++) tmSlot(c, k, k === 1, 1); const fu = uu(t, K[0] - .4, .6); for (let k = 0; k < 5; k++) { const x = 440 + k * 120; box(c, x, 600, 100, 140, NP.e, 3, .8); rig(c, x, 650, 70, walkP(k * .9), NP.you, { a: .8 }); }
    if (fu > 0) for (let k = 0; k < 6; k++) { const ph = (t * .4 + k / 6) % 1; nl(c, [[380 + ph * 560, 520 + (k % 3) * 80], [430 + ph * 560, 520 + (k % 3) * 80]], NP.c, 3, fu * Math.sin(Math.PI * ph) * (1 - uu(t, K[1], .6) * .6)); }
    const bu = uu(t, K[2] - .5, .8); if (bu > 0) { brainN(c, 1380, 600, .9, T, bu, NP.b, 1); frustumN(c, 1260, 600, Math.PI, .25, 300, NP.b, bu * .5); lab(c, '?', 1180, 400, 50, bu, 'p'); }
  }, ['flows', 'flowing', 'brains'], .03],
  ['third', (c, t, T, K) => { // third, whether time is a basic ingredient, or something that emerges from deeper stuff; that's still open
    for (let k = 0; k < 3; k++) tmSlot(c, k, k === 2, 1); const bu = uu(t, K[0] - .4, .6), du = uu(t, K[2] - .5, 1.2); for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const x = 520 + i * 80, y = 820 - j * 50; G(c, x + 8 * Math.sin(T * 2 + i + j), y, 8, col(NP.d), du * (.5 + .5 * Math.sin(T * 3 + i * j))); }
    const eu = uu(t, K[1] - .4, 1.4, EZ.o); tmClock(c, 960, lerp(720, 520, eu), 80, T, 1, Math.max(bu, eu), NP.c); if (bu > 0 && eu <= 0) box(c, 960, 720, 220, 220, NP.e, 3, bu * .6);
    const ou = uu(t, K[3] - .4, .6, EZ.back); if (ou > 0) { doorN(c, 1500, 840, ou, true, .6, ou); }
  }, ['basic', 'emerges', 'deeper', 'open'], .03],
]);
seq('t12_4', [
  [null, (c, t, T, K) => { // the block universe itself is an interpretation, not an experimental result
    const C = orbit([0, 0, 0], T * .2, .25, 2600, 1000), iu = uu(t, K[1] - .4, .6); c.save(); c.translate(-240, -40); tmBlock(c, C, T, { a: uu(t, K[0] - .4, .6), n: 6, wl: 1, W: 420, H: 520, D: 260 }); c.restore(); if (iu > 0) tmEasel(c, 720, 500, 480, 420, iu, NP.a);
    const eu = uu(t, K[2] - .4, .6); if (eu > 0) { flaskN(c, 1340, 640, .8, T, eu, NP.e); box(c, 1340, 560, 300, 320, NP.e, 2, eu * .6); crossN(c, 1340, 560, 70 * eu, eu, 8); }
  }, ['block', 'interpretation', 'experimental'], .03],
  ['relativity', (c, t, T, K) => { // relativity proved that simultaneity is relative
    const O = [960, 620], su = uu(t, K[1] - .4, 1.2, EZ.io); for (const [r, c0] of [[0, NP.c], [-.16 * su, NP.b], [.16 * su, NP.d]]) { c.save(); c.translate(O[0], O[1]); c.rotate(r); tmNow(c, 0, 0, 1200, 0, c0, r === 0 ? 1 : su); c.restore(); }
    rig(c, O[0], O[1] + 4, 140, PZ.standS, NP.you); const pu = uu(t, K[0] - .3, .5, EZ.back); if (pu > 0) checkN(c, 1500, 300, .16 * pu, pu); note(c, 'RELATIVE', 960, 860, { size: 34, k: 'g', u: (t - K[2] + .3) * 1.4 });
  }, ['proved', 'simultaneity', 'relative'], .03],
  [['the', 1], (c, t, T, K) => { // the jump from there to "the future already exists" is a philosophical argument
    const L = [[200, 700], [760, 700], [760, 1000]], R2 = [[1160, 1000], [1160, 640], [1720, 640]]; nl(c, L, NP.c, 4, 1); nl(c, R2, NP.d, 4, 1); const ju = uu(t, K[0] - .2, 1.6, EZ.io), x = lerp(640, 1260, ju), y = lerp(700, 640, ju) - 260 * Math.sin(Math.PI * ju);
    c.save(); c.setLineDash([8, 12]); don(c, cr([[680, 640], [960, 380], [1240, 580]], 6), uu(t, K[0] - .4, 1), WHT, 2, .5, 0); c.restore(); rig(c, x, y, 200, ju > 0 && ju < 1 ? { ...PZ.cheer, tor: .2 } : PZ.standS, NP.you, { glow: .6 });
    const fu = uu(t, K[1] - .4, .6); if (fu > 0) { box(c, 1460, 480, 180, 220, NP.d, 3, fu); for (let k = 0; k < 4; k++) nl(c, [[1370, 410 + k * 46], [1550, 410 + k * 46]], NP.d, 2, fu * .6); }
    const pu = uu(t, K[2] - .3, .6); if (pu > 0) { bookV(c, 960, 860, .6, pu, NP.a); note(c, 'ARGUMENT', 960, 260, { size: 34, k: 'g', u: pu * 2 }); }
  }, ['jump', 'future', 'philosophical'], .03],
  [['and', 1], (c, t, T, K) => { // and philosophers have been pushing back on it since the late 1960s
    const C = orbit([0, 0, 0], .7, .2, 2600, 1000), pu = uu(t, K[1] - .4, 2, EZ.io); c.save(); c.translate(160 - 60 * pu, 0); tmBlock(c, C, T, { a: 1, n: 6, wl: 1, W: 460, H: 600, D: 300 }); c.restore();
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); for (let k = 0; k < 4; k++) rig(c, 620 - k * 120 + 40 * pu, 860, 220, pu > 0 ? { ...PZ.pushS, fac: 1 } : PZ.standS, NP.d, { a: uu(t, K[0] - .4 + k * .1, .5) }); note(c, 'LATE 1960s', 960, 230, { size: 38, k: 'g', u: (t - K[2] + .3) * 1.4 });
  }, ['philosophers', 'pushing', '1960s'], .03],
]);

// ---------------- XIII. THE PUSHBACK ----------------
seq('t13_1', [
  [null, (c, t, T, K) => { // not everyone buys the block
    const C = orbit([0, 0, 0], T * .25, .3, 2600, 1000); c.save(); c.translate(0, -80); tmBlock(c, C, T, { a: uu(t, 0, .6), n: 6, wl: 1, W: 420, H: 480, D: 260 }); c.restore(); nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5);
    const bu = uu(t, K[0] - .4, .8); for (let k = 0; k < 3; k++) { const sg = k === 1 ? 1 : -1, x = (k === 1 ? 1300 : 620 - k * 140) + sg * 120 * bu; rig(c, x, 860, 220, bu > 0 ? walkP(t * 2.6 + k, { fac: sg }) : PZ.standS, NP.e, { a: .9 }); }
  }, ['buys', 'block'], .04],
  [['the', 1], (c, t, T, K) => { // Lee Smolin argues the opposite in Time Reborn, from 2013
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 700, 860, 320, uu(t, K[1] - .3, .5) > 0 ? PZ.point : PZ.standS, NP.a, { glow: .4 }); note(c, 'SMOLIN', 700, 440, { size: 28, u: (t - K[0] + .3) * 1.4 }); note(c, '2013', 1200, 260, { size: 40, k: 'g', u: (t - K[2] + .3) * 1.4 });
    const bu = uu(t, K[0] - .2, .8, EZ.back); if (bu > 0) { use('bookV'); bookV(c, 1200, 560, 1.3 * bu, bu, NP.c); tmClock(c, 1200, 540, 44, T, 1, bu, NP.c); }
  }, ['smolin', 'opposite', '2013'], .03],
  ['he', (c, t, T, K) => { // he thinks time is real, maybe the most fundamental thing there is, and even the laws of physics might change over time
    const ru = uu(t, K[0] - .4, .6), fu = uu(t, K[1] - .5, 1.2, EZ.io); tmClock(c, 760, lerp(520, 760, fu), lerp(140, 110, fu), T, 1, ru, NP.c); G(c, 760, lerp(520, 760, fu), 220, col(NP.c), .2 * ru);
    if (fu > 0) for (let k = 0; k < 4; k++) { const u = cl(fu * 2 - k * .3); box(c, 760, 600 - k * 90, 360 - k * 50, 70, NP.a, 3, u); }
    const lu = uu(t, K[2] - .4, .6), cu = uu(t, K[3] - .5, 2.0); if (fu > 0) use('tmFoundation'); if (lu > 0) { use('graphN'); box(c, 1320, 520, 360, 420, NP.e, 3, lu); for (let k = 0; k < 4; k++) { const P = []; for (let j = 0; j <= 30; j++) { const v = j / 30; P.push([1170 + v * 300, 380 + k * 90 + 26 * Math.sin(v * (4 + k) + cu * 3 * (k + 1)) * (.3 + cu)]); } nl(c, P, [NP.a, NP.c, NP.d, NP.b][k], 3, lu); } }
  }, ['real', 'fundamental', 'laws', 'change'], .03],
]);
seq('t13_2', [
  [null, (c, t, T, K) => { // George Ellis defends what he calls an evolving block universe
    note(c, 'ELLIS', 520, 300, { size: 32, u: (t - K[0] + .3) * 1.4 }); nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); rig(c, 520, 860, 300, PZ.point, NP.a, { glow: .4 });
    const gu = uu(t, K[1] - .5, 4, EZ.lin), H = lerp(200, 760, gu), C = orbit([0, 0, 0], .5 + t * .05, .22, 2000, 1000); c.save(); c.translate(260, 360 - H * .24); tmBlock(c, C, T, { a: uu(t, 0, .6), n: Math.max(1, Math.round(gu * 7)), wl: 1, W: 640, H, D: 360, now: Math.max(1, Math.round(gu * 7)), fill: 1 }); c.restore();
  }, ['ellis', 'evolving', 'universe'], .03],
  [['the', 1], (c, t, T, K) => { // the past is real and fixed; the future genuinely isn't there yet
    const C = orbit([0, 0, 0], .5 + t * .04, .22, 2400, 1000); box3(c, C, [0, -200, 0], [600, 500, 340], NP.a, 4, 1); for (let k = 0; k <= 5; k++) { const y = -450 + k * 100, P = [[-300, y, -170], [300, y, -170], [300, y, 170], [-300, y, 170], [-300, y, -170]]; nl3(c, C, P, k === 5 ? NP.c : NP.e, k === 5 ? 5 : 2, k === 5 ? 1 : .6); }
    const fu = uu(t, K[1] - .4, .6); if (fu > 0) { for (let k = 0; k < 6; k++) { const b = bb3(C, [(rng(k)() - .5) * 400, -400 + k * 70, 0]); if (b) G(c, b.x, b.y, 10, col(NP.c), fu * .8); } padlockN(c, 380, 760, .5, 0, fu, NP.a); }
    const uu3 = uu(t, K[2] - .4, .8); if (uu3 > 0) { c.save(); c.setLineDash([8, 14]); box3(c, C, [0, 300, 0], [600, 500, 340], NP.d, 2, uu3 * (.3 + .2 * Math.sin(T * 2))); c.restore(); } const yu = uu(t, K[3] - .3, .5, EZ.back); if (yu > 0) qN(c, 1460, 300, 40 * yu, yu);
  }, ['past', 'fixed', 'future', 'yet'], .03],
  [['and', 1], (c, t, T, K) => { // the present is the edge where possibilities become facts, growing like a crystal
    const eu = uu(t, K[1] - .5, .6), gu = uu(t, K[3] - .6, 5, EZ.lin); tmCrystal(c, 960, 820, 1.4, .4 + .6 * gu, T, 1); const ey = 820 - (.4 + .6 * gu) * 7 * 45 * 1.4 + 20; nl(c, [[600, ey], [1320, ey]], NP.c, 5, eu); G(c, 960, ey, 300, col(NP.c), .1 * eu);
    const pu = uu(t, K[2] - .5, .8); if (pu > 0) for (let k = -5; k <= 5; k++) { c.save(); c.setLineDash([6, 10]); nl(c, cr([[960 + k * 50, ey], [960 + k * 80, ey - 120], [960 + k * 120 + 20 * Math.sin(T + k), ey - 260]], 5), NP.d, 2, pu * .6); c.restore(); }
    note(c, 'NOW', 1400, ey + 10, { size: 30, k: 'g', u: (t - K[0] + .2) * 1.4 });
  }, ['present', 'edge', 'possibilities', 'facts', 'crystal'], .03],
  ["it's", (c, t, T, K) => { // a modern version of an idea the philosopher C. D. Broad put forward in 1923
    const ou = uu(t, K[1] - .5, .8); pageN(c, 760, 540, 380, 460, NP.e, ou, 1, -.04); quillN(c, 900, 640, .7, ou, NP.a); note(c, 'C. D. BROAD', 760, 240, { size: 30, u: (t - K[1] + .3) * 1.4 }); note(c, '1923', 760, 860, { size: 40, k: 'g', u: (t - K[2] + .3) * 1.4 });
    tmCrystal(c, 1340, 760, .8, .7, T, uu(t, K[0] - .4, .6)); arrowN(c, [1000, 520], [1160, 560], NP.c, 3, uu(t, K[1], .6), 14);
  }, ['modern', 'broad', '1923'], .03],
]);
seq('t13_3', [
  [null, (c, t, T, K) => { // nobody has an experiment that settles this, and nobody has a working theory of quantum gravity
    tableN(c, 640, 860, 1.4, NP.e, 1); const eu = uu(t, K[0] - .4, .6); c.save(); c.setLineDash([8, 10]); box(c, 640, 640, 240, 200, NP.e, 3, eu); c.restore(); if (eu > 0) qN(c, 640, 640, 40 * uu(t, K[1] - .3, .5, EZ.back), uu(t, K[1] - .3, .5));
    const qu = uu(t, K[2] - .4, .6); if (qu > 0) { waveN(c, 1060, 1300, 420, 30, T * 3, NP.c, qu); c.save(); c.beginPath(); c.rect(1080, 520, 560, 360); c.clip(); bumpGrid(c, T, -120 * qu, qu * .8, 1460, 700, NP.a); c.restore(); }
    const gu = uu(t, K[3] - .3, .6); if (gu > 0) { nl(c, [[1320, 420], [1380, 420]], NP.e, 3, gu); nl(c, [[1440, 420], [1500, 420]], NP.e, 3, gu); qN(c, 1410, 420, 30 * gu, gu); }
  }, ['experiment', 'settles', ['nobody', 1], 'gravity'], .03],
  ['professional', (c, t, T, K) => { // philosophers are still split between the block, the growing block, and only-the-present
    nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); const C = orbit([0, 0, 0], T * .2, .3, 2600, 1000), xs = [500, 960, 1420];
    const bu = uu(t, K[2] - .4, .6), gu = uu(t, K[3] - .4, .6), pu = uu(t, K[4] - .4, .6); c.save(); c.translate(xs[0] - 960, -120); tmBlock(c, C, T, { a: bu, n: 6, wl: 1, W: 300, H: 380, D: 200 }); c.restore();
    c.save(); c.translate(0, -120); tmBlock(c, C, T, { a: gu, n: 4, wl: 1, W: 300, H: 260 + 40 * Math.sin(T), D: 200, now: 4, fill: 1 }); c.restore(); if (pu > 0) { c.save(); c.translate(xs[2] - 960, -120); const P = [[-150, 0, -100], [150, 0, -100], [150, 0, 100], [-150, 0, 100], [-150, 0, -100]]; nl3(c, C, P, NP.c, 5, pu); fill3(c, C, P.slice(0, 4), col(NP.c), .15 * pu); c.restore(); }
    const su = uu(t, K[1] - .5, 1.2, EZ.io); xs.forEach((x, g) => { for (let k = 0; k < 3; k++) { const x0 = lerp(960 + (k - 1) * 90 + (g - 1) * 30, x + (k - 1) * 80, su); rig(c, x0, 860, 170, PZ.standS, [NP.a, NP.d, NP.b][g], { a: uu(t, K[0] - .4, .6) }); } });
  }, ['philosophers', 'split', ['block', 0], 'growing', 'present'], .03],
  ["it's", (c, t, T, K) => { // one of the deepest open questions there is
    tunnelN(c, t * .6, .5, 960, 520, uu(t, 0, .6)); const qu = uu(t, K[1] - .4, .8, EZ.back); if (qu > 0) { qN(c, 960, 520, 40 * qu, qu); G(c, 960, 520, 160, col(NP.d), .3 * qu); }
  }, ['deepest', 'questions'], .04],
]);

// ---------------- XIV. LIVING IN THE BLOCK ----------------
seq('t14_1', [
  [null, (c, t, T, K) => { // so does time exist?
    tmClock(c, 960, 520, 150, T, 1, uu(t, 0, .6), NP.a); G(c, 960, 520, 260, col(NP.a), .12); const qu = uu(t, K[0] - .3, .5, EZ.back); if (qu > 0) qN(c, 1220, 340, 50 * qu, qu);
  }, ['exist'], .04],
  ['clocks', (c, t, T, K) => { // clocks are real, ageing is real, and the order of cause and effect is real
    const xs = [520, 960, 1400]; const cu = uu(t, K[0] - .3, .5); tmClock(c, xs[0], 520, 90, T, 1, cu, NP.a); const au = uu(t, K[1] - .3, 2.2); if (au > 0) { const s = lerp(.55, 1, Math.min(1, au * 1.5)); if (au < .8) rig(c, xs[1], 640, 260 * s, PZ.standS, NP.you, { a: cl(au * 4) }); else caneFig(c, xs[1], 640, 260, NP.you, 1); }
    const du = uu(t, K[3] - 1.0, 1.4, EZ.i); if (uu(t, K[2] - .4, .5) > 0) tmDominoes(c, xs[2] - 160, 640, 5, du, uu(t, K[2] - .4, .5), NP.a);
    xs.forEach((x, k) => { const u = uu(t, K[k === 2 ? 3 : k] + .2, .4, EZ.back); if (u > 0) checkN(c, x, 820, .13 * u, u); });
  }, ['clocks', 'ageing', 'cause', 'effect'], .03],
  ['what', (c, t, T, K) => { // what may not be real is a single cosmic now sweeping through everything, and the idea that the past disappears once it's over
    const C = orbit([0, 0, 0], .4 + t * .04, .25, 2500, 1000), R = rng(5); for (let k = 0; k < 18; k++) { const p = [(R() - .5) * 2200, (R() - .5) * 800, (R() - .5) * 1400], b = bb3(C, p); if (b) galaxyN(c, b.x, b.y, 30 * b.s * 2, T + k, .6 * b.f); }
    const su = uu(t, K[0] - .4, .6), y = lerp(-400, 400, uu(t, K[1] - .5, 4, EZ.io)), P = [[-1200, y, -800], [1200, y, -800], [1200, y, 800], [-1200, y, 800], [-1200, y, -800]]; c.save(); c.setLineDash([12, 12]); nl3(c, C, P, NP.c, 3, su * (.5 + .3 * Math.sin(T * 2))); c.restore(); if (su > 0) { const b = bb3(C, [0, y + 200, 0]); if (b) qN(c, b.x, b.y, 40 * su, su); }
    const pu = uu(t, K[2] - .3, .5), du = uu(t, K[3] - .3, 1); if (pu > 0) { for (let k = 0; k < 4; k++) { const yy = y - 120 - k * 120, Q = [[-1200, yy, -800], [1200, yy, -800], [1200, yy, 800], [-1200, yy, 800], [-1200, yy, -800]]; nl3(c, C, Q, NP.e, 2, pu * .7); } if (du > 0) crossN(c, 1460, 760, 40 * du, du, 6); }
  }, ['single', 'sweeping', 'past', 'disappears'], .03],
]);
seq('t14_2', [
  [null, (c, t, T, K) => { // if the block picture is right, that's a strange kind of comfort
    const C = orbit([0, 0, 0], .5 + t * .06, .24, 2300, 1000); tmBlock(c, C, T, { a: uu(t, K[0] - .4, .6), n: 8, wl: 1, W: 700, H: 860, D: 420 }); const cu = uu(t, K[1] - .8, 1.2, EZ.back); G(c, 960, 540, 420, col(NP.c), .14 * cu); if (cu > 0) { heartN(c, 960, 560, .5 * cu, NP.b, cu); G(c, 960, 540, 200, col(NP.b), .2 * cu); }
  }, ['block', 'comfort'], .04],
  ['every', (c, t, T, K) => { // every moment you've lived is still there; the best day you ever had didn't vanish
    const zu = uu(t, K[2] - 1.4, 1.8, EZ.io), C = orbit([0, lerp(0, 120, zu), 0], .5 + t * .04, .2, lerp(2300, 900, zu), 1000); tmBlock(c, C, T, { a: 1 - zu * .5, n: 8, wl: 1, W: 700, H: 860, D: 420 });
    const P = []; for (let j = 0; j <= 30; j++) { const u = j / 30, y = -430 + u * 860; P.push([90 * Math.sin(u * 7 + 1), y, 60 * Math.cos(u * 5)]); } const lu = uu(t, K[0] - .5, 1.4); P.forEach((p, j) => { const b = bb3(C, p); if (b && j / 30 < lu * 1.05) G(c, b.x, b.y, (j === 20 ? 26 : 12) * b.s * 2, col(j === 20 ? NP.c : NP.you), j === 20 ? 1 : .7); });
    const bu = uu(t, K[2] - .1, .8); if (bu > 0) { use('tmBestDay'); const b = bb3(C, P[20]); if (b) { nl(c, cpts(b.x, b.y, 150 * bu, 60), NP.c, 3, bu); c.save(); c.beginPath(); c.arc(b.x, b.y, 145 * bu, 0, TAU); c.clip(); sunN2(c, b.x + 60, b.y - 70, 26, T, bu); for (let k = 0; k < 3; k++) rig(c, b.x - 60 + k * 60, b.y + 90, 110, k === 1 ? PZ.cheer : PZ.wave, [NP.you, NP.a, NP.b][k], { a: bu }); c.restore(); } }
  }, ['lived', 'still', 'best', 'vanish'], .03],
  ["it's", (c, t, T, K) => { // a permanent part of the shape of the universe; the comfort Einstein offered Besso's family
    const C = orbit([0, 0, 0], .9 + t * .05, .22, 2500, 1000); tmBlock(c, C, T, { a: 1, n: 8, wl: 0, W: 800, H: 900, D: 450 }); const Y = []; for (let j = 0; j <= 50; j++) { const u = j / 50; Y.push([0 + 70 * Math.sin(u * 6), -450 + u * 900, 40 * Math.cos(u * 4)]); } nl3(c, C, Y, NP.you, 5, 1);
    const su = uu(t, K[1] - .4, .8); if (su > 0) { for (let j = 0; j <= 50; j += 5) { const b = bb3(C, Y[j]); if (b) G(c, b.x, b.y, 24, col(NP.c), .5 * su); } }
    const eu = uu(t, K[1] - .4, 1.2); if (eu > 0) { use('tmWorldlines'); const Bp = [], Ep = []; for (let j = 0; j <= 40; j++) { const u = j / 40; Bp.push([-260 + 40 * Math.sin(u * 5), -450 + u * 620, 60]); Ep.push([-160 + 40 * Math.sin(u * 4 + 1), -450 + u * 660, -60]); } nl3(c, C, Bp, NP.b, 5, eu); nl3(c, C, Ep, NP.a, 5, eu); } tmEnv(c, 1480, 760, .6, uu(t, K[3] - .6, .6), NP.c);
  }, ['permanent', 'shape', ['comfort', 1], "besso's"], .03],
]);
seq('t14_3', [
  [null, (c, t, T, K) => { // the arrow still points one way for you; you remember the past and act on the future
    nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); rig(c, 960, 840, 300, PZ.standS, NP.you, { glow: 1 }); tmArrow(c, 1020, 1520, 520, uu(t, K[1] - .5, 1, EZ.io), NP.c, uu(t, K[0] - .3, .5), 7);
    const ru = uu(t, K[2] - .4, 1.2); don(c, cr([[920, 560], [700, 480], [400, 620]], 6), ru, NP.a, 3, .8); if (ru > 0) flowP(c, cr([[400, 620], [700, 480], [920, 560]], 6), T, 5, NP.a, .3, 6, ru);
    const au = uu(t, K[3] - .4, .6); if (au > 0) { rig(c, 960, 840, 300, { ...PZ.reachS, fac: 1 }, NP.you, { a: au, glow: 1 }); G(c, 1200, 620, 80, col(NP.c), .5 * au); }
  }, ['arrow', 'points', 'remember', 'act'], .03],
  ["that's", (c, t, T, K) => { // that's the only direction in which anything you do can make a difference
    nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); rig(c, 520, 840, 280, { ...PZ.pushS, fac: 1 }, NP.you, { glow: .8 }); const du = uu(t, K[0] - .5, 3.0, EZ.lin); tmDominoes(c, 660, 840, 13, du, 1, NP.a);
    const ru = uu(t, K[1] - .4, 1); if (ru > 0) for (let k = 0; k < 3; k++) { const ph = (t * .4 + k / 3) % 1; nl(c, cpts(1560, 620, 40 + ph * 200, 60).filter(p => p[0] > 1500), NP.c, 3, ru * (1 - ph)); } if (ru > 0) G(c, 1560, 620, 80, col(NP.c), .6 * ru);
  }, ['direction', 'difference'], .03],
  ['so', (c, t, T, K) => { // whatever time turns out to be, the practical advice doesn't change
    const C = orbit([0, 0, 0], T * .3, .3, 2600, 1000), wu = uu(t, K[0] - .3, 1.2); const icons = [[440, 330, (x, y, a) => { c.save(); c.translate(x - 960, y - 540); tmBlock(c, C, T, { a, n: 5, wl: 1, W: 240, H: 280, D: 160 }); c.restore(); }], [800, 290, (x, y, a) => tmCrystal(c, x, y + 90, .5, .7, T, a)], [1140, 290, (x, y, a) => tmClock(c, x, y, 54, T, 1, a, NP.a)], [1480, 330, (x, y, a) => waveN(c, x - 90, x + 90, y, 26, T * 3, NP.c, a)]];
    icons.forEach(([x, y, f], k) => f(x, y, cl(wu * 2 - k * .25) * .8)); nl(c, [[200, 840], [1720, 840]], NP.e, 3, .5); const x = 600 + ((t * 70) % 700); rig(c, x, 840, 260, walkP(t * 2.8), NP.you, { glow: .8 }); tmArrow(c, x + 60, x + 320, 640, 1, NP.c, uu(t, K[1] - .4, .6), 5);
  }, ['whatever', 'practical', 'change'], .03],
]);
seq('t14_4', [
  [null, (c, t, T, K) => { // the past is fixed, and maybe it lasts for ever
    const C = orbit([0, 0, 0], .6 + t * .05, .22, 2300, 1000), fu = uu(t, K[1] - .4, 1.4); box3(c, C, [0, -150, 0], [700, 600, 400], NP.a, 4, 1); for (let k = 0; k <= 6; k++) { const y = -450 + k * 100, P = [[-350, y, -200], [350, y, -200], [350, y, 200], [-350, y, 200], [-350, y, -200]]; nl3(c, C, P, k === 6 ? NP.c : NP.e, k === 6 ? 5 : 2, k === 6 ? 1 : .6); fill3(c, C, P.slice(0, 4), col(NP.c), .04 * fu); }
    const Y = []; for (let j = 0; j <= 40; j++) { const u = j / 40; Y.push([60 * Math.sin(u * 6), -450 + u * 600, 40 * Math.cos(u * 4)]); } nl3(c, C, Y, NP.you, 5, 1); const eu = uu(t, K[2] - .6, 1.2); G(c, 960, 600, 420, col(NP.c), .12 * eu);
  }, ['past', 'fixed', 'ever'], .03],
  [['the', 1], (c, t, T, K) => { // the rest of it you still get to write
    const C = orbit([0, 0, 0], .6 + (4.4 + t) * .05, .22, 2300, 1000); box3(c, C, [0, -150, 0], [700, 600, 400], NP.a, 4, 1 - uu(t, 0, 2) * .3); const Y = []; for (let j = 0; j <= 40; j++) { const u = j / 40; Y.push([60 * Math.sin(u * 6), -450 + u * 600, 40 * Math.cos(u * 4)]); } nl3(c, C, Y, NP.you, 5, 1);
    const wu = uu(t, K[1] - .8, 3.2, EZ.o), Z = []; for (let j = 0; j <= 40 * wu; j++) { const u = j / 40; Z.push([60 * Math.sin(6) + 180 * Math.sin(u * 3) * u, 150 + u * 420, 40 * Math.cos(4) + 60 * u]); } if (Z.length > 1) nl3(c, C, Z, NP.c, 5, 1); const tip = bb3(C, Z.length ? Z[Z.length - 1] : Y[40]);
    c.save(); c.setLineDash([8, 14]); box3(c, C, [0, 450, 0], [700, 600, 400], NP.d, 2, .35 * uu(t, K[0] - .3, .8)); c.restore(); if (tip) { G(c, tip.x, tip.y, 60, col(NP.c), .8); G(c, tip.x, tip.y, 14, WHT, 1); quillN(c, tip.x + 40, tip.y - 40, .5, uu(t, K[1] - .8, .6), NP.c); }
  }, ['rest', 'write'], .03],
]);
