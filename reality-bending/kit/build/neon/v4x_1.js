// VIDEO 4 NEON 2 — part 1: I. The Dream, II. The Argument
// ---------- devices for this part ----------
// ---------------- I. THE DREAM ----------------
seq('s1_1', [
  [null, (c, t) => { // the computer comes apart into pixels and blows away: this question is older than any machine
    const br = uu(t, 1.1, 2.0, EZ.lin), R = rng(5); screenN(c, 960, 470, 560, 380, NP.a, 1 - uu(t, 1.0, .9)); wireOrb(c, 960, 470, 130, t, 8, 12, NP.a, 1 - uu(t, 1.2, .8), 28, 3);
    for (let j = 0; j < 14; j++) for (let i = 0; i < 20; i++) { const d = R(), x0 = 700 + i * 26, y0 = 300 + j * 26, u = cl((br - d * .5) / .5); if (u <= 0) continue; pixT(c, x0 - u * u * (700 + R() * 600), y0 - u * 120 * R() + Math.sin(u * 6 + i) * 30, 20 * (1 - u * .6), col(i % 3 ? NP.a : NP.c), (1 - u) * .9); }
    emit(c, t, { x: 960, y: 470, bx: 500, by: 340, ang: Math.PI, spread: .4, sp: 500, n: 40, life: 1.2, r: 6, c0: NP.a, a: br > 0 ? 1 - br : 0 });
  }, [], .04],
  [['about', 0], (c, t, T) => { // a flight back along time
    const z = lerp(0, 26000, uu(t, .1, 2.3, EZ.io)), C = cam3([0, 260, z - 600], [0, 120, z + 1600], 1000, Math.sin(t * 1.2) * .04, [600, 4200]);
    nl3(c, C, [[-220, 0, 0], [-220, 0, 29000]], NP.a, 5, 1, { sub: 40 }); nl3(c, C, [[220, 0, 0], [220, 0, 29000]], NP.a, 5, 1, { sub: 40 });
    for (let k = 0; k < 60; k++) { const zz = k * 500; nl3(c, C, [[-220, 0, zz], [220, 0, zz]], k % 4 ? NP.e : NP.c, k % 4 ? 2 : 4, .8); if (k % 4 === 0) for (const sx of [-1, 1]) { nl3(c, C, [[sx * 520, 0, zz], [sx * 520, 380, zz]], NP.d, 3, .8); G3(c, C, [sx * 520, 400, zz], 40, k % 8 ? NP.d : NP.b, .9); } }
    for (let k = 0; k < 24; k++) { const R = rng(k + 7), x = (R() - .5) * 2400, y = 60 + R() * 900, zz = R() * 28000; nl3(c, C, [[x, y, zz], [x, y, zz + 700]], NP.a, 2, .5); }
    emit(c, T, { x: 960, y: 540, bx: 1600, by: 900, ang: Math.PI / 2, spread: .2, sp: 40, n: 50, life: .5, r: 4, c0: NP.a, period: .5 });
    const b = bb3(C, [0, 0, 26600]); if (b) { nl(c, [[b.x, b.y], [b.x, b.y - 420 * b.s]], NP.c, 6, b.f); G(c, b.x, b.y - 420 * b.s, 80 * b.s * 3, col(NP.c), .6 * b.f); }
    note(c, '2,300 YEARS AGO', 960, 300, { size: 62, k: 'g', u: (t - 1.7) * 1.5 }); note(c, 'TODAY', 960, 860, { size: 36, a: 1 - uu(t, .3, .4), u: 1 });
  }, [], .02],
  [['the', 1], (c, t, T, K) => { // Zhuangzi asleep under a tree; the dream lifts off him
    nl(c, [[160, 830], [1760, 830]], NP.e, 4, .7); grassN(c, 180, 1740, 830, T); treeN(c, 1330, 830, 1.9, T, NP.a, 1, 12, 7, .6); floorGlow(c, 1000, 830, 600, NP.d, .3);
    const br = .5 + .5 * Math.sin(t * 1.6), J = rig(c, 980, 800, 380, { ...PZ.standS, rot: -Math.PI / 2, ground: false, hd: -.1, kl: .35, hl: .2, sl: .2 + br * .03, el: .3, sr: .15, er: .25 }, NP.c);
    note(c, 'ZHUANGZI', 800, 560, { px: J.head[0], py: J.head[1] - 30, u: (t - K[0]) * 1.3, size: 44, k: 'w' });
    const du = uu(t, K[1] - .3, 1.2, EZ.o); for (let k = 0; k < 3; k++) G(c, J.head[0] + 30 + k * 30, J.head[1] - 60 - k * 50, 8 + k * 6, col(NP.d), du * .9); dreamBub(c, 620, 330, 160 * du, T, du);
    if (du > .6) bfly(c, 620 + Math.sin(t * 2) * 20, 330, .8, T, NP.b, (du - .6) / .4);
  }, ['zhuangzi', ['dreamed', 0]], .05],
  [['butterfly', 0], (c, t, T, K) => { // inside the dream: a butterfly crossing a garden, camera drifting with it
    const cx = t * 130; c.save(); c.translate(-cx, 0); const R = rng(14);
    for (let i = 0; i < 26; i++) flowerN(c, 100 + i * 95 + R() * 40, 860, .8 + R() * .7, T, [NP.b, NP.d, NP.c, NP.a][i % 4], .9, i); grassN(c, 0, 3200, 860, T, .8, 9);
    const ghx = 1700, gu = bump(t, K[1] - .6, 2.4); rig(c, ghx, 840, 300, { ...PZ.standS, rot: -Math.PI / 2, ground: false }, NP.c, { wire: 1, a: gu * .7 });
    const bx = 760 + cx + Math.sin(t * 1.3) * 90, by = 430 + Math.sin(t * 2.1) * 90 + Math.sin(t * .7) * 40; const trail = []; for (let k = 1; k < 30; k++) { const tt = t - k * .04; trail.push([760 + tt * 130 + Math.sin(tt * 1.3) * 90, 430 + Math.sin(tt * 2.1) * 90 + Math.sin(tt * .7) * 40]); }
    nl(c, trail, NP.b, 3, .5); trail.forEach((p, k) => G(c, p[0], p[1], 10, col(NP.c), .5 * (1 - k / 30))); bfly(c, bx, by, 1.3, T, NP.b, 1, Math.cos(t * 2.1) * .25); c.restore();
    dreamBub(c, 960, 540, 760, T, .6);
  }, ['flitting', 'no'], .04],
  ['then', (c, t, T) => { // he wakes: the dream pops
    nl(c, [[160, 830], [1760, 830]], NP.e, 4, .7); grassN(c, 180, 1740, 830, T); treeN(c, 1330, 830, 1.9, T, NP.a, 1, 12, 7, .6);
    const u = uu(t, .5, .5, EZ.back), P = mixV({ ...PZ.standS, rot: -Math.PI / 2, ground: false, kl: .35, hl: .2, sl: .5, el: .9 }, { ...PZ.sitS, rot: 0, ground: false, tor: .25, hd: -.25, sl: .9, el: -.3, sr: -.4, er: .3, dy: 0 }, u);
    rig(c, 980, 812, 380, P, NP.c); const pu = uu(t, .55, .8, EZ.o); if (pu < 1) { dreamBub(c, 620, 330, 160 * (1 + pu * .3), T, 1 - pu); bfly(c, 620 + pu * 900, 330 - pu * 300, .8, T, NP.b, 1 - pu); } burstP(c, t, .6, 620, 330, { c0: NP.d, n: 40, sp: 600 });
  }, [], .06],
  ['and', (c, t, T, K) => { // man dreaming butterfly, or butterfly dreaming man: the picture turns over
    const sp = uu(t, K[1] - .2, 1.3, EZ.io), an = sp * Math.PI; nl(c, cpts(960, 520, 430, 120), NP.e, 3, .5); const S = []; for (let i = 0; i <= 60; i++) { const v = i / 60, yy = -430 + 860 * v; S.push([960 + Math.sin(v * TAU) * 120 * Math.cos(an), 520 + yy]); } nl(c, S, NP.e, 3, .4);
    const L = [-260, 60], Rr = [260, -60], rotP = p => [960 + p[0] * Math.cos(an) - p[1] * Math.sin(an), 520 + p[0] * Math.sin(an) + p[1] * Math.cos(an)];
    const A = rotP(L), B = rotP(Rr), man = sp < .5 ? A : B, bf = sp < .5 ? B : A, mg = uu(t, K[0] - .3, .6) * (1 - bump(t, K[1], 1.2)), bg = uu(t, K[2] - .3, .6);
    rig(c, A[0], A[1] + 180, 330, { ...PZ.stand, hd: Math.sin(t * .9) * .08 }, NP.c, { a: 1 }); bfly(c, B[0], B[1] - 10, 1.1, T, NP.b, 1, Math.sin(t) * .1);
    const dreamer = sp < .5 ? A : B, dreamt = sp < .5 ? B : A; dreamBub(c, dreamt[0], dreamt[1] - 10, 190, T, .9); for (let k = 0; k < 3; k++) { const v = (k + 1) / 4; G(c, lerp(dreamer[0], dreamt[0], v), lerp(dreamer[1] - 120, dreamt[1], v) - Math.sin(v * Math.PI) * 60, 8 + k * 5, col(NP.d), .9); }
    G(c, man[0], man[1], 260, col(NP.c), .15 + .2 * mg); G(c, bf[0], bf[1], 260, col(NP.b), .1 + .2 * bg);
  }, [['man', 0], 'or', ['butterfly', 1]], .05],
]);
seq('s1_2', [
  [null, (c, t, T, K) => { // Plato's cave in cross-section, camera panning from the mouth to the prisoners
    const px = lerp(-420, 120, uu(t, 0, 3.7, EZ.io)); c.save(); c.translate(px, 0); caveSection(c, T);
    for (let k = 0; k < 4; k++) G(c, 2150 + k * 40, 380 + k * 90, 200, '200,220,255', .18); fireN(c, 1560, 820, 1.4, T); G(c, 1560, 760, 420, col(NP.c), .35 + .08 * Math.sin(T * 11));
    emit(c, T, { x: 1560, y: 740, sp: 160, spread: .7, n: 26, life: 1.1, r: 5, c0: NP.c, g: -60 });
    nl(c, [[1180, 860], [1180, 720], [1320, 720], [1320, 860]], NP.e, 5, .9);
    for (let i = 0; i < 2; i++) { const wx = 1050 + ((T * 70 + i * 260) % 520), J = rig(c, wx, 860, 300, walkP(T * 6 + i * 2), NP.d, { wire: 1, a: .9 }); nl(c, [J.hR, [J.hR[0], J.hR[1] - 170]], NP.e, 3, .8); if (i) bfly(c, J.hR[0], J.hR[1] - 200, .5, T, NP.d, .9); else nl(c, cpts(J.hR[0], J.hR[1] - 200, 34, 20), NP.d, 4, .9); }
    for (let i = 0; i < 3; i++) { const x = 640 + i * 150, J = seated(c, x, 860, 280, -1, NP.a, { ch: NP.e, a: uu(t, K[0] - .4 + i * .15, .5), p: { hd: -.05 } }); const cu = uu(t, K[1] - .1 + i * .12, .5, EZ.o); if (cu > 0) chainN(c, [J.lL[2][0], J.lL[2][1]], [lerp(J.lL[2][0], x + 70, cu), lerp(J.lL[2][1], 860, cu)], cu); }
    G(c, 330, 520, 330, col(NP.c), .3 + .05 * Math.sin(T * 11)); solid(c, () => { c.fillStyle = 'rgba(0,0,0,.9)'; for (let i = 0; i < 2; i++) { const wx = 1050 + ((T * 70 + i * 260) % 520), sx = 250 + (wx - 1050) * .28, sy = 470; c.save(); c.translate(sx, sy); c.scale(1.5, 1.5); if (i) { for (const sg of [-1, 1]) { c.beginPath(); cr(BW_U.map(([x, y]) => [x * sg * (.3 + .7 * Math.abs(Math.cos(T * 6))), y]), 6).forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.fill(); } } else { c.beginPath(); c.arc(0, 0, 55, 0, TAU); c.fill(); c.fillRect(-10, 50, 20, 120); } c.restore(); } });
    c.restore(); note(c, 'PLATO', 960, 236, { size: 56, k: 'w', u: (t - .2) * 1.4 });
  }, ['prisoners', 'chained'], .03],
  ['watching', (c, t, T, K) => { // the shadow show is the only world they get
    const z = lerp(1, 1.45, uu(t, K[0] - .8, 2.2, EZ.io)); c.save(); c.translate(960, 500); c.scale(z, z); c.translate(-960, -500);
    lit(c, () => { const g = c.createRadialGradient(960 + Math.sin(T * 9) * 10, 560, 50, 960, 560, 900); g.addColorStop(0, `rgba(${col(NP.c)},.42)`); g.addColorStop(.6, `rgba(${col(NP.c)},.16)`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(160, 180, 1600, 700); }); { const R = rng(3); for (let k = 0; k < 14; k++) { const x = 240 + R() * 1440, y = 220 + R() * 600; nl(c, [[x, y], [x + 40 + R() * 60, y + (R() - .5) * 40], [x + 80 + R() * 80, y + (R() - .5) * 60]], NP.e, 2, .35); } }
    nl(c, [[200, 190], [1720, 190]], NP.e, 3, .4); nl(c, [[200, 880], [1720, 880]], NP.e, 3, .4); const fl = 1 + .03 * Math.sin(T * 13);
    solid(c, () => { c.fillStyle = 'rgba(0,0,0,.85)'; const bx = 500 + ((t * 120) % 900); c.save(); c.translate(bx, 470); c.scale(fl * 2.2, fl * 2.2); for (const sg of [-1, 1]) { c.beginPath(); cr(BW_U.map(([x, y]) => [x * sg * (.3 + .7 * Math.abs(Math.cos(T * 6))), y]), 6).forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.fill(); } c.restore();
      const hx = 1400 - ((t * 90) % 700); c.beginPath(); c.ellipse(hx, 640, 130 * fl, 70 * fl, 0, 0, TAU); c.fill(); c.fillRect(hx - 20, 560, 40, 120);
      if (t > K[1] - .3) { const u = uu(t, K[1] - .3, 1.2); c.globalAlpha *= u; c.beginPath(); c.moveTo(300, 880); for (let x = 300; x <= 1620; x += 40) c.lineTo(x, 760 - 80 * Math.sin(x * .006) - 40 * Math.sin(x * .02)); c.lineTo(1620, 880); c.fill(); } });
    c.restore(); for (let i = 0; i < 5; i++) { const x = 560 + i * 200; solid(c, () => { c.fillStyle = '#000'; c.beginPath(); c.arc(x, 1020, 90, 0, TAU); c.fill(); c.fillRect(x - 130, 1060, 260, 80); }); nl(c, circlePts(x, 1020, 90, 40, Math.PI * 1.1, Math.PI * 1.9), NP.a, 4, .8); }
  }, ['shadows', ['the', 0]], .02],
  [['in', 1], (c, t, T, K) => { // 1641: Descartes at his desk by candlelight
    note(c, '1641', 340, 250, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'RENÉ DESCARTES', 1330, 280, { size: 48, k: 'w', u: (t - K[0]) * 1.2 });
    nl(c, [[200, 860], [1720, 860]], NP.e, 4, .6); box(c, 1000, 640, 640, 24, NP.a, 6); nl(c, [[740, 652], [740, 860]], NP.a, 5); nl(c, [[1260, 652], [1260, 860]], NP.a, 5);
    const fl = Math.sin(T * 12) * .5 + Math.sin(T * 7.3) * .5; nl(c, [[1200, 628], [1200, 560]], NP.you, 10); nl(c, cr([[1188, 556], [1200 + fl * 4, 500], [1212, 556]], 6), NP.c, 5); G(c, 1200, 530, 300 + fl * 20, col(NP.c), .42); emit(c, T, { x: 1200, y: 500, sp: 50, spread: .5, n: 12, life: 1.5, r: 3, c0: NP.c, g: -20 });
    pageN(c, 1010, 612, 220, 30, NP.e, 1, 0); const wu = (t * .5) % 1; for (let k = 0; k < 3; k++) nl(c, [[920, 598 - k * 3], [920 + (k === Math.floor(wu * 3) ? (wu * 3 % 1) : 1) * 180, 598 - k * 3]], NP.a, 2, .7);
    const J = seated(c, 760, 860, 400, 1, NP.d, { ch: NP.e, p: { ...PZ.writeS, ground: false, dy: 0, er: 1.0 + .18 * Math.sin(t * 8), sr: .95 + .08 * Math.sin(t * 8 + 1) } }); nl(c, [J.hR, [J.hR[0] + 14, J.hR[1] - 70]], WHT, 3, .9);
  }, ['rene'], .05],
  ['what', (c, t, T, K) => { // the demon: a presence behind him, beams painting a complete fake world
    const rise = uu(t, .1, 1.2, EZ.o); G(c, 960, 260, 700, col(NP.d), .22 * rise); for (const sg of [-1, 1]) { G(c, 960 + sg * 120, 240 - (1 - rise) * 120, 60, col(NP.b), .9 * rise); G(c, 960 + sg * 120, 240 - (1 - rise) * 120, 18, WHT, rise); }
    for (const sg of [-1, 1]) handT(c, 960 + sg * 470, 330 - (1 - rise) * 200, 2.3, col(NP.d), 6, rise * .9, sg);
    const man = [960, 860]; const J = rig(c, man[0], man[1], 380, { ...PZ.stand, hd: -.1 + Math.sin(t * 1.3) * .08 }, NP.d, { a: 1 - .6 * uu(t, K[3] - .2, .5) });
    for (let k = 0; k < 7; k++) { const sx = 960 + (k - 3) * 140, bu = uu(t, .5 + k * .08, .6); if (bu > 0) { nl(c, [[sx, 380], [lerp(sx, J.head[0], bu), lerp(380, J.head[1], bu)]], NP.d, 2.5, .55 * bu); flowP(c, [[sx, 380], [J.head[0], J.head[1]]], T + k, 2, NP.b, .8, 6, .8 * bu, k); } }
    const wu = uu(t, K[0] - .3, .8); if (wu > 0) { nl(c, [[200, 860], [1720, 860]], NP.a, 4, wu); for (let k = 1; k < 8; k++) nlF(c, [[960 + (k - 4) * 60, 860], [960 + (k - 4) * 280, 1080]], NP.a, 2, .4 * wu); mountains(c, 860, 4, NP.a, .6 * wu, 160); }
    const su = uu(t, K[1] - .2, .8); if (su > 0) { for (let r = 0; r < 4; r++) nl(c, circlePts(960, 860, 700 + r * 110, 80, Math.PI * 1.05, Math.PI * 1.95, 520 + r * 80), NP.e, 3, .5 * su); sunN2(c, 1450, 300, 50, T, su); }
    const cu = uu(t, K[2] - .2, 1.0); if (cu > 0) lit(c, () => { for (const [cx, cy, r, cc] of [[700, 420, 520, NP.b], [1250, 380, 560, NP.d], [960, 780, 600, NP.c]]) { const g = c.createRadialGradient(cx, cy, 10, cx, cy, r); g.addColorStop(0, `rgba(${col(cc)},${.16 * cu})`); g.addColorStop(1, `rgba(${col(cc)},0)`); c.fillStyle = g; c.fillRect(cx - r, cy - r, 2 * r, 2 * r); } });
    const bu = uu(t, K[3] - .2, .5); if (bu > 0) { c.save(); c.beginPath(); c.rect(700, 400, 520, 470); c.clip(); for (let k = 0; k < 14; k++) { const yy = 420 + k * 32, dx = Math.sin(T * 20 + k * 2.3) * 14 * bu; c.save(); c.beginPath(); c.rect(700, yy, 520, 16); c.clip(); rig(c, man[0] + dx, man[1], 380, { ...PZ.stand, hd: -.1 }, NP.b, { glow: 0, a: bu }); c.restore(); } c.restore(); }
  }, ['fake', ['the', 1], 'colours', 'his'], .03],
  ['none', (c, t, T, K) => { // none of it existed: the world crumbles to pixels; only the question is left
    const u = uu(t, .05, 1.2, EZ.i), R = rng(31); for (let k = 0; k < 120; k++) { const x0 = 220 + R() * 1480, y0 = 200 + R() * 660, d = R() * .5, v = cl((u - d) / .5); if (v >= 1) continue; pixT(c, x0 + (R() - .5) * 60 * v, y0 + v * v * 500, 18, col([NP.a, NP.b, NP.d, NP.c][k % 4]), 1 - v); }
    const look = Math.sin(cl((t - K[0] + .2) / 1.4) * TAU) * .35; rig(c, 960, 860, 380, { ...PZ.stand, hd: look * .3, sl: .3, el: .6, sr: .3, er: .6 }, NP.d, { wire: 1 }); floorGlow(c, 960, 860, 200, NP.d, .3);
  }, ['how'], .05],
]);
seq('s1_3', [
  [null, (c, t, T) => { // inside the dream there is only the dream: he searches the wall of it
    const C = orbit([0, 300, 0], -.6 + t * .12, .22, 2300, 1000); grid3(c, C, 0, -1200, 1200, -1200, 1200, 200, NP.e, .4);
    for (let k = 1; k < 7; k++) { const an = k / 7 * Math.PI / 2, y = Math.sin(an) * 1000, r = Math.cos(an) * 1000; nl3(c, C, circ3([0, y, 0], r, 64), NP.d, 3, .7); } for (let k = 0; k < 12; k++) nl3(c, C, Array.from({ length: 17 }, (_, i) => { const an = i / 16 * Math.PI / 2, ph = k * TAU / 12; return [Math.cos(an) * 1000 * Math.cos(ph), Math.sin(an) * 1000, Math.cos(an) * 1000 * Math.sin(ph)]; }), NP.d, 3, .6);
    const u = uu(t, 0, 2.6, EZ.io), pos = [lerp(-200, 520, u), 0, lerp(-100, 520, u)], b = bb3(C, pos); if (b) { const walking = u < .99; const J = rig(c, b.x, b.y, 330 * b.s, walking ? walkP(t * 6.5, { fac: 1 }) : { ...PZ.reachS, tor: .2, sl: .2, el: .3, sr: 1.4, er: .3 }, NP.d); magN(c, J.hR[0] + 22 * b.s, J.hR[1] - 10 * b.s, 40 * b.s, uu(t, 2.3, .4)); }
  }, [], .03],
  ['because', (c, t, T, K) => { // every instrument he builds is made of the same dream
    for (let k = 0; k < 9; k++) nl(c, circlePts(960, 980, 900 - k * 40, 90, Math.PI * 1.08, Math.PI * 1.92), NP.d, 2, .25 + .05 * k);
    rig(c, 960, 880, 360, { ...PZ.stand, sr: 1.1, er: .4, hd: .1 }, NP.d);
    const tools = [[520, 560, (x, y, a) => { box(c, x, y, 300, 46, NP.d, 5, a); for (let i = 0; i < 11; i++) nl(c, [[x - 140 + i * 28, y - 23], [x - 140 + i * 28, y - 23 + (i % 5 ? 14 : 28)]], NP.d, 3, a); }],
      [960, 420, (x, y, a) => { nl(c, [[x - 80, y - 90], [x + 80, y - 90]], NP.d, 5, a); const an = Math.sin(T * 2.6) * .5; nl(c, [[x, y - 90], [x + Math.sin(an) * 160, y - 90 + Math.cos(an) * 160]], NP.d, 4, a); G(c, x + Math.sin(an) * 160, y - 90 + Math.cos(an) * 160, 30, col(NP.d), a); }],
      [1400, 560, (x, y, a) => scaleBal(c, x, y, Math.sin(T * 1.7) * .15, a, NP.d)]];
    tools.forEach(([x, y, f], i) => { const u = uu(t, K[i] - .3, .5, EZ.o); if (u <= 0) return; const fl = .75 + .25 * Math.sin(T * 17 + i * 3); f(x, y, u * fl); for (let k = 0; k < 4; k++) G(c, x + (hash2(i, k) - .5) * 200, y + (hash2(k, i) - .5) * 100, 12, col(NP.d), u * .6 * Math.sin(T * 5 + k) ** 2);
      don(c, [[x, y + 60], [x, 900]], u, NP.d, 2, .4, 0); });
  }, ['test', 'run', 'dream'], .04],
  [['every', 1], (c, t, T, K) => { // every version of the idea walks into the same wall
    const C = cam3([-900, 380, -2300], [0, 380, 600], 1000); grid3(c, C, 0, -1600, 1600, -1600, 800, 200, NP.e, .35); occ3(c, C, [[-1500, 0, 702], [-1500, 1200, 702], [1500, 1200, 702], [1500, 0, 702]], .85); wallBricks(c, C, 700, -1500, 1500, 1200, NP.e, .8);
    [[-500, NP.c, 0], [0, NP.a, .5], [500, NP.d, 1.0]].forEach(([x, c0, d], i) => { const st = d, hit = K[0] + .1 + i * .3, u = uu(t, st, hit - st, EZ.i), z = lerp(-1200, 640, u), back = bump(t, hit, .7) * 60, b = bb3(C, [x, 0, z - back]); if (!b) return;
      rig(c, b.x, b.y, 380 * b.s, t < hit ? walkP(t * 7, { fac: 1, p: { side: .35 } }) : { ...PZ.standS, side: .35, tor: -.25 * bump(t, hit, .7), hd: -.3 * bump(t, hit, .9) }, c0); const w = bb3(C, [x, 300, 700]); if (w) shock(c, t, hit, w.x, w.y, c0, 240 * w.s, .7, .9, .8); });
  }, ['runs'], .03],
  ['and', (c, t, T) => { // ...and the wall will be back at the end: it flies to the end of the video's own timeline
    nl(c, [[300, 700], [1620, 700]], NP.e, 6, .8); const pr = 1 - uu(t, 0, 2, EZ.lin) * .02; nl(c, [[300, 700], [300 + 1320 * .11 * pr, 700]], NP.a, 8, 1); [.06, .11, .2, .33, .45, .52, .6, .7, .8, .9].forEach(v => nl(c, [[300 + 1320 * v, 685], [300 + 1320 * v, 715]], NP.e, 3, .6));
    const u = uu(t, .2, 1.4, EZ.io), arc = [[460, 430], [960, 160], [1610, 640]], p = ptAt(cr(arc, 12), u); comet(c, cr(arc, 12), u, .25, NP.c, 5, 1); c.save(); c.translate(p[0], p[1]); c.scale(lerp(1, .5, u), lerp(1, .5, u)); for (let y = -60; y <= 60; y += 30) nl(c, [[-80, y], [80, y]], NP.e, 3, 1); c.restore();
    if (u >= 1) { G(c, 1620, 700, 90, col(NP.c), .7 + .3 * Math.sin(T * 6)); shock(c, t, 1.6, 1620, 700, NP.c, 160, .7); }
  }, [], .04],
  ["what's", (c, t, T, K) => { // the old worry gets turned into an argument with numbers in it
    const cu = 1 - uu(t, K[0] + .4, 1.2, EZ.i); if (cu > 0) { const P0 = []; for (let i = 0; i <= 90; i++) { const an = i / 90 * TAU, rr = (220 + 40 * Math.sin(an * 6 + T * 1.4) + 18 * Math.sin(an * 11 - T * 2)) * cu; P0.push([960 + Math.cos(an) * rr * 1.35, 480 + Math.sin(an) * rr * .8]); } nl(c, P0, NP.d, 5, cu); for (let k = 0; k < 4; k++) nl(c, cpts(960 + Math.sin(T * .7 + k * 2) * 120 * cu, 480 + Math.cos(T * .9 + k) * 50 * cu, (50 + k * 20) * cu, 40, (30 + k * 12) * cu), NP.b, 3, .5 * cu); emit(c, T, { x: 960, y: 480, bx: 400 * cu, by: 200 * cu, sp: 40, spread: TAU, n: 20, life: 1.5, r: 5, c0: NP.d, a: cu }); }
    const pu = uu(t, K[0] + 1.0, .8, EZ.o); if (pu > 0) { pageN(c, 960, 520, 520 * pu, 640 * pu, NP.a, pu, 0); ['1', '2', '3'].forEach((n, i) => { const lu = uu(t, K[1] - .4 + i * .35, .4, EZ.o); lab(c, n, 780, 420 + i * 120, 70, lu * pu, 'g'); nl(c, [[840, 400 + i * 120], [840 + 300 * lu, 400 + i * 120]], NP.a, 8, lu * pu); }); nl(c, [[760, 760], [1160, 760]], NP.c, 6, pu * uu(t, K[1] + .8, .4)); }
    for (let k = 0; k < 10; k++) { const v = uu(t, K[0] + .3 + k * .07, .9, EZ.i); if (v > 0 && v < 1) G(c, lerp(960 + Math.cos(k) * 300, 960, v), lerp(480 + Math.sin(k * 2) * 160, 520, v), 16, col(NP.d), .9 * (1 - v)); }
  }, ['worry', 'numbers'], .04],
]);

// ---------------- II. THE ARGUMENT ----------------
seq('s2_1', [
  [null, (c, t, T, K) => { // Oxford at dusk, layered; a philosopher walks into frame
    const px = t * 26; lit(c, () => { const g = c.createLinearGradient(0, 180, 0, 820); g.addColorStop(0, 'rgba(60,40,140,0)'); g.addColorStop(1, 'rgba(255,90,170,.16)'); c.fillStyle = g; c.fillRect(0, 180, W, 640); });
    c.save(); c.translate(-px * .3, 0); spiresN(c, 780, NP.d, .7); c.restore(); c.save(); c.translate(-px, 0); skylineN(c, 860, 6, NP.a, .9, 100, 2100, 220); c.restore();
    nl(c, [[160, 880], [1760, 880]], NP.e, 4, .7); const u = uu(t, 0, 3.0, EZ.o), x = lerp(260, 900, u), J = rig(c, x, 880, 380, u < .98 ? walkP(t * 6.8) : { ...PZ.standS, hd: -.15, sr: .1 }, NP.a); floorGlow(c, x, 880, 220, NP.a, .4);
    note(c, 'NICK BOSTROM', 1230, 520, { px: J.head[0] + 30, py: J.head[1] - 10, u: (t - K[0]) * 1.2, size: 50, k: 'w' }); note(c, 'OXFORD', 600, 300, { px: 560, py: 470, u: (t - K[1]) * 1.4, size: 40 });
  }, ['nick', 'oxford'], .03],
  ['he', (c, t, T, K) => { // the paper: it lands, faces us, and its title types itself
    const C = cam3([0, 0, -1500], [0, 0, 0], 1100), u = uu(t, 0, 1.1, EZ.o), ry = lerp(-1.2, 0, u) + .04 * Math.sin(t * .8), rx = lerp(.7, 0, u), pos = [lerp(500, 0, u), lerp(-300, 0, u), lerp(1600, 0, u)], toW = ([x, y]) => add3(rotY3(rotX3([x, y, 0], rx), ry), pos);
    const pg = [[-300, -390], [300, -390], [300, 390], [-300, 390]]; occ3(c, C, pg.map(toW)); nl3(c, C, [...pg, pg[0]].map(toW), NP.a, 5, 1, { fast: false });
    const R = rng(9); for (let i = 0; i < 14; i++) { const lu = uu(t, 1.3 + i * .12, .3, EZ.lin); if (lu > 0) nl3(c, C, [toW([-240, -150 + i * 36]), toW([-240 + (200 + R() * 280) * lu, -150 + i * 36])], NP.a, 4, .6); }
    note(c, '2003', 1420, 300, { size: 70, k: 'g', u: (t - K[0]) * 1.5 }); const tb = bb3(C, toW([0, -300])); if (tb && u > .9) { typeLab(c, 'ARE YOU LIVING IN A', tb.x, tb.y - 6, 30, (t - K[1]) * 1.4, 'w'); typeLab(c, 'COMPUTER SIMULATION?', tb.x, tb.y + 34, 30, (t - K[1] - .6) * 1.4, 'w'); }
  }, [['in', 0], 'are'], .04],
  ['and', (c, t, T) => { // something almost boring: one chip, one flat line
    nl(c, [[200, 820], [1720, 820]], NP.e, 3, .5); chipN(c, 960, 520, .7, 2, 1, NP.e); const P0 = []; for (let x = 300; x <= 1620; x += 10) P0.push([x, 760]); nl(c, P0, NP.e, 3, .6); const dx = 300 + ((t * 300) % 1320); G(c, dx, 760, 24, col(NP.a), .9);
    rig(c, 1460, 820, 300, { ...PZ.think, hd: .2 + .05 * Math.sin(t) }, NP.you);
  }, [], .05],
  ['computers', (c, t, T, K) => { // more transistors, again and again; the curve climbs
    const steps = [0, .5, 1.0, 1.5, 2.0], n = 2 ** (1 + steps.filter(v => t > v).length); chipN(c, 700, 540, 1.3, n, 1, NP.a); shock(c, t, steps.filter(v => t > v).slice(-1)[0] ?? 0, 700, 540, NP.c, 300, .5, .5);
    emit(c, T, { x: 700, y: 540, bx: 400, by: 400, sp: 10, spread: TAU, n: 20, life: .8, r: 4, c0: NP.c });
    graphN(c, 1120, 820, 520, 560, v => (Math.exp(v * 3.2) - 1) / (Math.exp(3.2) - 1), uu(t, .2, 2.4, EZ.lin), NP.c, 1);
  }, [], .04],
  ['nothing', (c, t, T) => { // nothing in physics says stop: the curve punches through the ceiling and keeps climbing
    const f = v => (Math.exp(v * 3.2) - 1) / (Math.exp(3.2) - 1), tip = uu(t, 0, 3.4, EZ.lin), cy = Math.max(0, (1 + tip * 1.4 - 1) * 520) * uu(t, .6, 1.2, EZ.io);
    for (let k = 0; k < 40; k++) { const R = rng(k + 3), x = 200 + R() * 1520, y = ((R() * 1080 + cy * 1.5) % 1080); nlF(c, [[x, y], [x, y - 12 - cy * .03]], NP.a, 2, .35); }
    c.save(); c.translate(0, cy); nl(c, [[360, -3000], [360, 900], [1560, 900]], NP.e, 5, 1); const P0 = []; for (let k = 0; k <= 160; k++) { const v = k / 160 * (1 + tip * .9); if (v > 1 + tip * .9) break; P0.push([360 + Math.min(v, 1) * 1000 + Math.max(0, v - 1) * 160, 900 - (v <= 1 ? f(v) * 650 : 650 + (v - 1) * 2400)]); }
    don(c, P0, cl(tip * 1.6), NP.c, 7, 1); const lim = 900 - 700, hit = .9; const lu = 1 - uu(t, hit + .3, .6); for (let x = 380; x < 1560; x += 40) nl(c, [[x, lim], [x + 22, lim]], NRED, 4, .8 * lu); if (t > hit) { shock(c, t, hit + .15, 1395, lim, NRED, 260, .8); burstP(c, t, hit + .15, 1395, lim, { c0: NRED, n: 24 }); }
    c.restore(); }],
]);
seq('s2_2', [
  [null, (c, t, T) => { // a civilization far ahead: a flight between towers
    const z = t * 1400, C = cam3([Math.sin(t * .5) * 300, 420 + Math.sin(t * .8) * 60, z - 1500], [Math.sin(t * .5 + .4) * 200, 380, z + 1500], 1000, Math.sin(t * .5) * -.06, [800, 7000]);
    grid3(c, C, 0, -2600, 2600, -1000, 12000, 400, NP.e, .35); cityTowers(c, C, T, 3); for (let k = 0; k < 8; k++) { const R = rng(k + 50), y = 500 + R() * 700, x = (R() - .5) * 3000, zz = ((R() * 9000 - T * 2200 * (k % 2 ? 1 : -1)) % 9000 + 9000) % 9000; const A = bb3(C, [x, y, zz]), B = bb3(C, [x, y, zz + 300]); if (A && B) nlF(c, [[A.x, A.y], [B.x, B.y]], NP.b, 3, .8); }
  }, [], .02],
  ['computers', (c, t, T) => { // computers the size of planets
    const C = orbit([0, 0, 0], t * .18, .25, lerp(1800, 2600, uu(t, 0, 2.6, EZ.o)), 1000, 0, [1200, 6000]); sphere3(c, C, [0, 0, 0], 700, NP.e, .35, 8, t * .15, 2); circuitSphere(c, C, [0, 0, 0], 705, t);
    for (const [r, tl] of [[1000, .3], [1160, -.2]]) nl3(c, C, circ3([0, 0, 0], r, 90).map(p => rotX3(p, tl)), NP.d, 3, .6); G(c, 960, 540, 600, col(NP.a), .15);
  }, [], .02],
  ['enough', (c, t, T, K) => { // inside: one simulated world, its people, their minds
    const z = lerp(1.6, 1, uu(t, 0, 1.2, EZ.o)); c.save(); c.translate(960, 560); c.scale(z, z); c.translate(-960, -560);
    for (let k = 0; k < 3; k++) nl(c, cpts(960, 560, 380 + k * 60 + Math.sin(T * 2 + k) * 6, 100), NP.e, 2, .3); wireOrb(c, 960, 640, 260, t * .5, 9, 14, NP.a, .9, 40, 2.5);
    for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .28, x = 960 + Math.cos(an) * 262, y = 640 + Math.sin(an) * 262; c.save(); c.translate(x, y); c.rotate(an + Math.PI / 2); const J = rig(c, 0, 0, 110, walkP(T * 5 + i), NP.a, { wire: 1 }); c.restore();
      const mu = uu(t, K[0] - .3 + i * .06, .4); if (mu > 0) { const hx = 960 + Math.cos(an) * 390, hy = 640 + Math.sin(an) * 390; G(c, hx, hy, 30, col(NP.b), mu); G(c, hx, hy, 8, WHT, mu); } }
    c.restore();
  }, ['minds'], .03],
  ['many', (c, t, T, K) => { // many times over: the same world, copied and copied
    const C = cam3([0, 200, lerp(-900, -3600, uu(t, 0, 3.5, EZ.io))], [0, 0, 1200], 1000, 0, [1500, 9000]);
    for (let j = -2; j <= 2; j++) for (let i = -4; i <= 4; i++) for (let k = 0; k < 5; k++) { if (i === 0 && j === 0 && k === 0) continue; const st = .15 + (Math.abs(i) + Math.abs(j) + k) * .12, u = uu(t, st, .5, EZ.back); if (u <= 0) continue; const p = [i * 700, j * 650, k * 900], b = bb3(C, p); if (b && b.z > 100) { const r = 210 * b.s * u; nl(c, cpts(b.x, b.y, r, 32), NP.a, Math.max(1.5, 3 * b.s), b.f); nl(c, cpts(b.x, b.y, r, 32, r * .35), NP.a, 1.5, .6 * b.f); G(c, b.x, b.y - r, 8, col(NP.b), b.f); } }
    const b0 = bb3(C, [0, 0, 0]); if (b0) { nl(c, cpts(b0.x, b0.y, 210 * b0.s, 50), NP.c, 4, 1); G(c, b0.x, b0.y, 240 * b0.s, col(NP.c), .3); }
    note(c, 'ANCESTOR SIMULATIONS', 960, 880, { size: 54, k: 'g', u: (t - K[0]) * 1.1 });
  }, ['ancestor'], .02],
  [['and', 1], (c, t, T) => { // one big assumption, about minds
    lit(c, () => { c.fillStyle = 'rgba(255,240,210,.05)'; c.beginPath(); c.moveTo(900, 160); c.lineTo(1020, 160); c.lineTo(1260, 900); c.lineTo(660, 900); c.closePath(); c.fill(); });
    headT(c, 960, 640, 3.2, col(NP.a), 7, 1); drawNet(c, NET1, T, uu(t, .2, .8), NP.b, 0, 0, 1, 1); G(c, 960, 420, 300, col(NP.b), .2);
  }, [], .05],
  ['that', (c, t, T, K) => { // a mind is a pattern, not a material: the matter falls away, the pattern stays lit
    headT(c, 960, 640, 3.2, col(NP.a), 7, 1 - uu(t, K[0] - .2, .8)); const R = rng(66); const fall = uu(t, .5, 2.4, EZ.i);
    for (let k = 0; k < 160; k++) { const an = R() * TAU, d = Math.sqrt(R()) * 220, x = 960 + Math.cos(an) * d * 1.2, y = 430 + Math.sin(an) * d * .8, v = cl(fall * 1.5 - R() * .5); G(c, x + (R() - .5) * 60 * v, y + v * v * 600, 9, '150,150,170', .5 * (1 - v)); }
    drawNet(c, NET1, T, 1, NP.b, 0, -30 * uu(t, .5, 1.5, EZ.o), 1, 1); G(c, 960, 400, 260, col(NP.b), .25);
  }, ['not'], .04],
  [['run', 1], (c, t, T, K) => { // the same pattern running on silicon: as real as the original
    headT(c, 520, 640, 2.6, col(NP.a), 6, .5); drawNet(c, NET1, T, 1, NP.b, 520 - 960 * .8, 450 - 430 * .8, .8, 1); chipN(c, 1400, 520, 1.25, 4, 1, NP.a);
    const cu = uu(t, .2, 1.6, EZ.io); flowP(c, cr([[700, 450], [960, 300], [1220, 460]], 10), T, 10, NP.b, .5, 8, cu); drawNet(c, NET1, T, cu, NP.b, 1400 - 960 * .8, 520 - 430 * .8, .8, 1);
    note(c, 'SILICON', 1400, 820, { size: 44, u: (t - K[0]) * 1.4 }); note(c, 'NEURONS', 520, 820, { size: 44, u: (t - K[2]) * 1.4 });
    const eu = uu(t, K[1] - .2, .5, EZ.back); if (eu > 0) { nl(c, [[910, 500], [1010, 500]], NP.c, 10, eu); nl(c, [[910, 545], [1010, 545]], NP.c, 10, eu); G(c, 960, 522, 120, col(NP.c), .4 * eu); }
  }, ['silicon', 'just', 'neurons'], .04],
]);
// three doors hall (shared by s2_3, s2_4)
seq('s2_3', [
  [null, (c, t, T, K) => { t2g = T; // at least one of three things has to be true
    const C = cam3([0, 400, lerp(-1900, -1250, uu(t, 0, 5, EZ.io))], [0, 320, 900], 1000); hallDoors(c, C, T, [0, 0, 0]);
    const b = bb3(C, [0, 0, -400]); if (b) { floorGlow(c, b.x, b.y, 300 * b.s, NP.you, .5); rig(c, b.x, b.y, 340 * b.s, { ...PZ.standS, fac: 1, side: .2, hd: -.05 * Math.sin(t) }, NP.you); }
    [-700, 0, 700].forEach((x, i) => { const p = bb3(C, [x, 300, 890]); if (p) shock(c, t, K[0] + i * .25, p.x, p.y, NP.c, 200 * p.s, .7, .6); });
  }, [['three', 0]], .02, { punch: 0 }],
  [['one', 1], (c, t, T, K) => { t2g = T; // door one: civilizations that never get there
    const op = uu(t, 0, .6, EZ.o), dz = uu(t, .3, 1.0, EZ.io), C = cam3([-700 * dz, 400, lerp(-1250, 700, dz)], [-700 * dz, 330 + 50 * dz, 1600], 1000); if (dz < .98) hallDoors(c, C, T, [op, 0, 0], 1 - dz * .7, 0);
    if (dz > .5) { const a = uu(t, .9, .5), cr2 = uu(t, K[0] - .2, 1.6, EZ.i); c.save(); c.globalAlpha *= a; for (let s = 0; s < 8; s++) { const fall = cl(cr2 * 2.2 - (7 - s) * .14), x = 420 + s * 140, y = 860 - s * 70; nl(c, [[x, y], [x + 140, y], [x + 140, y - 70]], NP.a, 5, (1 - fall)); if (fall > 0) nl(c, [[x, y + fall * 300], [x + 140, y + fall * 300]], NP.e, 3, 1 - fall); }
      chipN(c, 1580, 300, .5, 4, 1, NP.c); G(c, 1580, 300, 180, col(NP.c), .4); const cx = lerp(480, 860, uu(t, 1.2, K[0] - 1.2, EZ.s)), cy = 860 - (cx - 420) * .5; skylineN(c, cy, 3, NP.a, 1 - cr2, cx - 80, cx + 80, 110); c.restore(); }
  }, ['dies'], .03, { punch: 0 }],
  ['two', (c, t, T, K) => { t2g = T; // door two: those who make it but never run the simulations
    const op = uu(t, 0, .6, EZ.o), dz = uu(t, .3, 1.0, EZ.io), C = cam3([0, 400, lerp(-1250, 700, dz)], [0, 330 + 50 * dz, 1600], 1000); if (dz < .98) hallDoors(c, C, T, [1, op, 0], 1 - dz * .7, 1);
    if (dz > .5) { const a = uu(t, .9, .5); c.save(); c.globalAlpha *= a; nl(c, [[200, 860], [1720, 860]], NP.e, 4, .6); for (let k = 0; k < 3; k++) { box(c, 1200 + k * 150, 560, 120, 600, NP.e, 5); for (let j = 0; j < 9; j++) G(c, 1200 + k * 150 - 30, 300 + j * 60, 8, '120,130,160', .4); }
      for (let i = 0; i < 3; i++) { const u = uu(t, .8 + i * .5, 3.5), x = lerp(1000 - i * 160, 300 - i * 160, u); rig(c, x, 860, 300, i === 0 && t > K[0] - .3 && t < K[0] + 1.2 ? { ...PZ.shrug, fac: -1 } : walkP(T * 6 + i, { fac: -1 }), [NP.a, NP.d, NP.b][i]); } c.restore(); }
  }, ['never'], .03, { punch: 0 }],
  ['or', (c, t, T, K) => { t2g = T; // door three: you, already inside one
    const op = uu(t, 0, .6, EZ.o), dz = uu(t, .3, 1.0, EZ.io), back = uu(t, K[0] - .5, 2.0, EZ.io); const C0 = cam3([700 * dz, 400, lerp(-1250, 700, dz)], [700 * dz, 330 + 50 * dz, 1600], 1000);
    if (dz < .98) hallDoors(c, C0, T, [1, 1, op], 1 - dz * .7, 2);
    if (dz > .5) { const C = orbit([0, 250, 0], .4 + t * .1, .2, lerp(900, 3400, back), 1000, 0, [800, 9000]); for (let j = 0; j < 3; j++) for (let i = -3; i <= 3; i++) { const cc = [i * 620, j * 620, 0], me = i === 0 && j === 0, a2 = me ? 1 : uu(t, K[0] + Math.abs(i) * .15 + j * .2, .5); if (a2 <= 0) continue; box3(c, C, add3(cc, [0, 250, 0]), [500, 500, 500], me ? NP.you : NP.a, me ? 4 : 2.5, a2 * (me ? 1 : .7), 0, { sub: 2 }); const b = bb3(C, cc); if (b) rig(c, b.x, b.y, 300 * b.s, me ? { ...PZ.stand, hd: Math.sin(t * .8) * .1 } : PZ.stand, me ? NP.you : NP.a, me ? { a: 1 } : { wire: 1, a: a2 * .8 }); } }
  }, ['living'], .03, { punch: 0 }],
]);
seq('s2_4', [
  [null, (c, t, T) => { // notice what he didn't say
    rig(c, 640, 860, 380, { ...PZ.stand, sl: .4, el: -1.9, sr: .4, er: -1.9 }, NP.a); nl(c, [[200, 860], [1720, 860]], NP.e, 4, .5);
    box(c, 1180, 430, 520, 300, NP.a, 6); nl(c, [[980, 580], [900, 660], [1040, 580]], NP.a, 6); const mx = 1180 + Math.cos(t * 2) * 140, my = 430 + Math.sin(t * 2.6) * 60; magN(c, mx, my, 70, 1); G(c, mx, my, 90, col(NP.a), .25);
  }, [], .05],
  [['he', 1], (c, t, T) => { // he didn't say we're in one
    rig(c, 640, 860, 380, { ...PZ.stand, sl: .4, el: -1.9, sr: .4, er: -1.9 }, NP.a); nl(c, [[200, 860], [1720, 860]], NP.e, 4, .5); box(c, 1180, 430, 520, 300, NP.a, 6); nl(c, [[980, 580], [900, 660], [1040, 580]], NP.a, 6);
    const C = orbit([0, 0, 0], t * .8, .4, 900, 900); c.save(); c.translate(1180 - 960, 430 - 540); box3(c, C, [0, 0, 0], [150, 150, 150], NP.c, 4, 1); c.restore(); const xu = uu(t, .8, .25, EZ.back); if (xu > 0) { crossN(c, 1180, 430, 120 * lerp(1.6, 1, xu), cl((t - .8) / .1), 22); shock(c, t, .95, 1180, 430, NRED, 300, .7); }
  }, [], .05],
  [['he', 2], (c, t, T, K) => { t2g = T; // you can't shut all three doors at once
    const C = cam3([0, 400, -1350], [0, 300, 900], 1000), d1 = cl(1 - uu(t, .3, .3, EZ.i) + uu(t, 2.3, .5, EZ.back) * .9), d2 = 1 - uu(t, 1.0, .3, EZ.i), d3 = 1 - uu(t, 1.7, .3, EZ.i);
    for (const [d, tt] of [[0, .3], [1, 1.0], [2, 1.7]]) if (t > tt + .25) { const p = bb3(C, [[-700, 0, 700][d], 280, 890]); if (p) shock(c, t, tt + .3, p.x, p.y, NP.a, 160 * p.s, .5, .6); }
    hallDoors(c, C, T, [d1, d2, d3]);
    const runTo = kf(t, [[0, -900], [.3, -700], [1.0, 0], [1.7, 700], [2.4, 700]]), b = bb3(C, [runTo, 0, 650]); if (b) rig(c, b.x, b.y, 360 * b.s, t < 1.8 ? runP(T * 9, { fac: 1 }) : t < 2.4 ? { ...PZ.pushS } : { ...PZ.shock }, NP.you);
  }, ['once'], .03],
  ['if', (c, t, T, K) => { t2g = T; // reject doors one and two, and you are already through the third
    const turn = uu(t, K[2] - .4, 1.6, EZ.io), C = cam3([lerp(0, 700, turn), 420, lerp(-1350, 1500, turn)], [lerp(0, 700, turn), 330, lerp(900, 2600, turn)], 1000); hallDoors(c, C, T, [0, 0, 1], 1, 2);
    const s1 = uu(t, K[0] - .2, .4, EZ.back), s2 = uu(t, K[1] - .2, .4, EZ.back);
    [[-700, s1], [0, s2]].forEach(([x, s]) => { if (s <= 0) return; const p = bb3(C, [x, 280, 880]); if (p) { crossN(c, p.x, p.y, 120 * p.s * lerp(1.5, 1, s), cl(s * 3), 20 * p.s); } });
    for (let k = 0; k < 6; k++) { const C2 = C; nl3(c, C2, [[300 + k * 160, 0, 1700], [300 + k * 160, 0, 3600]], NP.you, 2, .4); nl3(c, C2, [[300, 0, 1800 + k * 300], [1100, 0, 1800 + k * 300]], NP.you, 2, .4); }
    const b = bb3(C, [700, 0, 2300]); if (b) { floorGlow(c, b.x, b.y, 300 * b.s, NP.you, .5); rig(c, b.x, b.y, 360 * b.s, { ...PZ.standS, fac: -1, side: .3, hd: Math.sin(t) * .06 }, NP.you); }
  }, ['survive', 'simulations', 'already'], .03, { punch: 0 }],
]);
