// VIDEO 4 NEON 2 — part 2: III. The Numbers, IV. The Mind, V. How Close We Are
// ---------------- III. THE NUMBERS ----------------
seq('s3_1', [
  [null, (c, t, T, K) => { // behind the third door: counting
    const op = uu(t, .1, .8, EZ.o), C = cam3([0, 380, lerp(-1300, -500, uu(t, 0, 3.2, EZ.io))], [0, 300, 900], 1000); t2g = T; door3(c, C, 0, 900, op, NP.you, 1, 340, 600, NP.you);
    const cu = uu(t, K[0] - .3, 1.4); for (let i = 0; i < 40; i++) { const st = (K[0] - .3) + i * .03; if (t < st) continue; const gx = -560 + (i % 10) * 125, gy = 760 - Math.floor(i / 10) * 140, b = bb3(C, [gx, gy, 1300]); if (b) tallyN(c, b.x, b.y, 5, uu(t, st, .2) * b.f, .7 * b.s); }
  }, ['counting'], .04],
  [['one', 0], (c, t, T, K) => { // one civilization, millions of simulated histories, each full of people
    const C = orbit([0, 0, 1500], -.35 + t * .05, .18, 3400, 1000, 0, [1500, 9000]); circuitSphere(c, C, [-1700, 0, 0], 420, T, .9); sphere3(c, C, [-1700, 0, 0], 420, NP.e, .3, 6, T * .1, 1.5);
    const lv = Math.min(4, Math.floor(1 + (t - .2) / ((K[0] - .2) / 3))), n = [1, 4, 16, 64, 160][lv]; const R = rng(4);
    for (let i = 0; i < n; i++) { const y = (R() - .5) * 2000, z = 200 + R() * 3600, x0 = -1100 + R() * 300, x1 = x0 + 1400 + R() * 600, a = .4 + .6 * uu(t, i * .004 + .2, .4); nl3(c, C, [[-1300, 0, 0], [x0, y, z]], NP.d, 1.2, .15 * a); nl3(c, C, [[x0, y, z], [x1, y, z]], NP.a, 2, a, { sub: 3 });
      if (t > K[1] - .3 && i < 60) for (let k = 0; k < 3; k++) { const b = bb3(C, [lerp(x0, x1, (k + 1) / 4), y, z]); if (b && b.s > .12) rig(c, b.x, b.y, 140 * b.s, PZ.stand, NP.a, { wire: 1, a: uu(t, K[1] - .3 + i * .01, .4) * b.f }); } }
  }, ['millions', 'people'], .02],
  ['for', (c, t, T, K) => { // for every real mind, rings of copies with exactly the same experience
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .4); const J0 = rig(c, 960, 900, 300, { ...PZ.stand, hd: Math.sin(t) * .05 }, NP.you); const R = rng(8); let cnt = 0;
    for (let ring = 1; ring <= 4; ring++) { const n = ring * 6; for (let i = 0; i < n; i++) { const an = Math.PI + (i + .5) / n * Math.PI, rx = 160 + ring * 180, x = 960 + Math.cos(an) * rx, y = 900 + Math.sin(an) * rx * .12 - ring * 14, h = 300 * (1 - ring * .14), st = .2 + ring * .5 + i * .02; if (t < st) continue; cnt++;
      const J = rig(c, x, y, h, { ...PZ.stand, hd: Math.sin(t + i) * .05 }, NP.a, { wire: 1, a: uu(t, st, .4) * (1 - ring * .12) }); if (t > K[0]) { const u = uu(t, K[0] + ring * .1, .4); nl(c, cpts(J.head[0], J.head[1] - h * .22, 18 * (h / 300), 20), NP.c, 2.5, u * .9); G(c, J.head[0], J.head[1] - h * .22, 10, col(NP.c), u); } } }
    if (t > K[0]) { const u = uu(t, K[0], .4); nl(c, cpts(J0.head[0], J0.head[1] - 70, 24, 24), NP.c, 3.5, u); G(c, J0.head[0], J0.head[1] - 70, 16, col(NP.c), u); }
  }, ['experiences'], .04],
]);
seq('s3_2', [
  [null, (c, t, T) => { // so ask yourself
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); rig(c, 960, 880, 420, { ...PZ.stand, sr: .25, er: 2.0, hd: .1 }, NP.you); for (let k = 0; k < 3; k++) nl(c, cpts(960, 540, 300 + k * 120 + (t * 80) % 120, 80), NP.e, 2, .3 * (1 - k / 3));
  }, [], .05],
  [['of', 0], (c, t, T, K) => { // all the minds having this thought: real ones and copies look identical, until they sort
    const so = uu(t, K[0] - .2, 1.5, EZ.io), R = rng(19); let real = 0, sim = 0;
    for (let i = 0; i < 80; i++) { const isR = i % 23 === 0, x0 = 260 + R() * 1400, y0 = 300 + R() * 520, tx = isR ? 360 + (real++) * 70 : 760 + (sim % 14) * 64, ty = isR ? 780 : 820 - Math.floor(sim++ / 14) * 90;
      const x = lerp(x0 + Math.sin(T * .6 + i) * 20, tx, so), y = lerp(y0 + Math.cos(T * .5 + i) * 14, ty, so), cc = so > .5 ? (isR ? NP.you : NP.a) : NP.d; G(c, x, y, 26, col(cc), .7); G(c, x, y, 8, WHT, .8); nl(c, cpts(x + 14, y - 30, 9, 12), cc, 2, .6); }
    if (so > .9) { nl(c, [[320, 860], [560, 860]], NP.you, 4, .8); nl(c, [[730, 860], [1660, 860]], NP.a, 4, .8); }
  }, ['which'], .03],
  ['if', (c, t, T, K) => { // a million to one: the scale slams down
    const tilt = .3 * uu(t, .9, .9, EZ.back); const [lp, rp] = scaleBal(c, 960, 840, tilt, 1, NP.e); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .3);
    G(c, lp[0], lp[1] - 22, 34, col(NP.you), 1); G(c, lp[0], lp[1] - 22, 10, WHT, 1);
    const R = rng(3); for (let i = 0; i < 90; i++) { const x = rp[0] + (R() - .5) * 160 * (1 - i / 140), y = rp[1] - 14 - Math.sqrt(i) * 13 - R() * 10, st = .1 + i * .008; if (t > st) G(c, x, y - (1 - uu(t, st, .3, EZ.i)) * 300, 12, col(NP.a), .8); }
    note(c, '1,000,000 : 1', 960, 260, { size: 68, k: 'g', u: (t - K[0]) * 1.5 });
  }, ['million'], .03],
  ['then', (c, t, T, K) => { // pick a random mind: it's almost certainly a copy
    const R = rng(7), N = []; for (let j = 0; j < 12; j++) for (let i = 0; i < 26; i++) N.push([380 + i * 45 + (j % 2) * 22, 300 + j * 45]); const gold = 137;
    N.forEach((p, i) => { G(c, p[0], p[1], 16, col(i === gold ? NP.you : NP.a), i === gold ? .9 : .55); G(c, p[0], p[1], 5, WHT, .6); });
    const hops = [40, 220, 9, 301, 77, 188, 260]; const hi = Math.min(hops.length - 1, Math.floor(t / .55)), p = N[hops[hi]], q = N[hops[Math.max(0, hi - 1)]], u = uu(t, hi * .55, .3, EZ.o), x = lerp(q[0], p[0], u), y = lerp(q[1], p[1], u);
    nl(c, cpts(x, y, 34, 30), WHT, 4, 1); lit(c, () => { const g = c.createRadialGradient(x, y, 10, x, y, 110); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - 110, y - 110, 220, 220); });
    note(c, 'COPY', x + 120, y - 40, { size: 34, k: 'c', u: (t - K[0]) * 1.6 });
  }, ['copies'], .03],
  ['not', (c, t, T, K) => { // nothing you've seen: just how the numbers stack
    const eu = 1 - uu(t, K[0] - .3, .5); if (eu > 0) { eyeT(c, 960, 480, 2.2, col(NP.a), col(NP.c), 8); crossN(c, 960, 480, 160, uu(t, .3, .2) * eu, 22); }
    const su = uu(t, K[0] - .2, 1.6, EZ.o); if (su > 0) { for (let k = 0; k < Math.round(16 * su); k++) box(c, 1180, 860 - k * 38 - 19, 220, 32, NP.a, 4, .9); box(c, 740, 860 - 19, 220, 32, NP.you, 5, su); nl(c, [[560, 860], [1360, 860]], NP.e, 4, su); }
  }, ['just'], .04],
]);
seq('s3_3', [
  [null, (c, t, T) => { // back on that stage
    const C = cam3([-300 + t * 60, 330, -1100], [0, 240, 140], 1100); audience3(c, C, T, .3, .6); stage3(c, C, T);
    for (const [x, fac, c0] of [[-260, 1, NP.a], [260, -1, NP.you]]) { const b = bb3(C, [x, 82, 140]); if (b) seated(c, b.x, b.y, 330 * b.s, fac, c0, { p: fac < 0 ? { sr: 1.2 + .2 * Math.sin(t * 4), er: .6 } : {} }); }
    const b = bb3(C, [260, 300, 140]); if (b) { for (let k = 0; k < 4; k++) nl(c, [[b.x + 80 + k * 70, b.y + 60 - k * 50], [b.x + 150 + k * 70, b.y + 60 - k * 50], [b.x + 150 + k * 70, b.y + 10 - k * 50]], NP.c, 4, uu(t, .3 + k * .25, .3)); }
  }, [], .04],
  ['but', (c, t, T) => { // the careful ones: the needle comes back from "billions"
    dialN(c, 960, 640, 300, lerp(.98, .45, uu(t, .6, 2.6, EZ.io)), 1); for (const x of [420, 1500]) { rig(c, x, 900, 300, { ...PZ.think, hd: .2 }, NP.a); }
  }, [], .04],
  ['bostrom', (c, t, T) => { // Bostrom's gut feeling: about 20%
    const f = .2 * uu(t, .5, 1.4, EZ.o); donut(c, 1180, 520, 220, f, NP.you, 1, 44); lab(c, '~' + Math.round(f * 100) + '%', 1180, 550, 92, uu(t, .5, .3), 'g'); rig(c, 600, 860, 380, { ...PZ.standS, fac: 1, sr: .5, er: .9, hd: .08 }, NP.a);
    note(c, 'NICK BOSTROM', 600, 380, { size: 42, k: 'w', u: (t - .1) * 1.4 });
  }, [], .04],
  [['the', 2], (c, t, T) => { // Chalmers: around 25%
    donut(c, 640, 520, 170, .2, NP.you, .55, 34); lab(c, '~20%', 640, 545, 60, .55, 'g'); const f = .25 * uu(t, .5, 1.4, EZ.o); donut(c, 1280, 520, 220, f, NP.b, 1, 44); lab(c, '~' + Math.round(f * 100) + '%', 1280, 550, 92, uu(t, .5, .3), 'p');
    note(c, 'DAVID CHALMERS', 1280, 840, { size: 42, k: 'w', u: (t - .6) * 1.4 }); note(c, 'NICK BOSTROM', 640, 790, { size: 30, k: 's', u: 1, a: .7 });
  }, [], .04],
  ['not', (c, t, T, K) => { // not one in billions: one in four or five
    const z = uu(t, .1, 1.4, EZ.io), R = rng(77); for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) { const x = 960 + (i - 12.5) * 60 * (1 + z * 3), y = 520 + (j - 6.5) * 60 * (1 + z * 3); if (x < 0 || x > 1920 || y < 0 || y > 1080) continue; G(c, x, y, 10, col(NP.a), .5 * (1 - z)); }
    const fu = uu(t, K[0] - .3, .7, EZ.o), n = t < K[0] + 1.0 ? 5 : 4; for (let i = 0; i < n; i++) { const x = 960 + (i - (n - 1) / 2) * 190; rig(c, x, 840, 320, { ...PZ.stand, hd: Math.sin(t + i) * .06 }, i === 0 ? NP.you : NP.a, { a: fu, wire: i !== 0 }); }
    note(c, '1 IN 4 OR 5', 960, 300, { size: 64, k: 'g', u: (t - K[0]) * 1.4 });
  }, [['more', 1]], .03],
  ['and', (c, t, T, K) => { // the challenge: find the broken link. no one has.
    const P0 = []; for (let k = 0; k < 3; k++) { const x = 560 + k * 400; P0.push(x); nl(c, cpts(x, 520, 150, 60, 90), k === 2 ? NP.you : NP.a, 10, 1); lab(c, String(k + 1), x, 550, 80, 1, k === 2 ? 'g' : 'c'); }
    const mx = lerp(420, 1500, (Math.sin(t * .9 - 1.5) * .5 + .5)), my = 520 + Math.sin(t * 2.2) * 40; magN(c, mx, my, 90, 1); G(c, mx, my, 120, col(NP.a), .2); rig(c, 260, 880, 300, { ...PZ.point, fac: 1, sr: 1.3 }, NP.d, { a: uu(t, K[0] - .4, .5) });
  }, ['tell'], .04],
]);
seq('s3_4', [
  [null, (c, t, T) => { // all of it rests on one point
    const ty = lerp(-300, 120, uu(t, 0, 3.4, EZ.io)); c.save(); c.translate(0, ty); const wob2 = Math.sin(t * 1.3) * .5;
    tower(c, 960, 640, 12, 1.4, NP.a, 1, wob2); nl(c, [[700, 640], [1220, 640]], NP.c, 6); nl(c, [[700, 640], [960, 780], [1220, 640]], NP.c, 5, .8); chipN(c, 960, 840, .3, 2, 1, NP.you); G(c, 960, 800, 160, col(NP.you), .4); c.restore();
  }, [], .03],
  [['if', 0], (c, t, T, K) => { // if no program can capture it: the light slips straight through the net
    for (let i = 0; i <= 12; i++) { nl(c, [[560 + i * 66, 300], [560 + i * 66 + Math.sin(T + i) * 10, 820]], NP.a, 2.5, .6); nl(c, [[560, 300 + i * 43], [1352, 300 + i * 43 + Math.sin(T * 1.2 + i) * 8]], NP.a, 2.5, .6); }
    const u = (t * .45) % 1.2, x = lerp(300, 1650, cl(u)), y = 560 + Math.sin(u * 9) * 120; for (let k = 0; k < 14; k++) G(c, x - k * 18, y - Math.sin((u - k * .01) * 9) * 4, 40 - k * 2.5, col(NP.c), .6 * (1 - k / 14)); G(c, x, y, 70, col(NP.you), .9); G(c, x, y, 16, WHT, 1);
  }, [], .04],
  ['the', (c, t, T) => { // the counting game never starts
    const f = uu(t, .2, 1.4, EZ.i); tower(c, 960, 860, 12, 1.4, NP.a, 1 - f, 0); for (let k = 0; k < 12; k++) { const R = rng(k); const yy = 860 - (k + .5) * 62 + f * f * (300 + R() * 400), xx = 960 + (R() - .5) * 600 * f; box(c, xx, yy, 120, 56, NP.a, 4, (1 - f) * .9 + .1 * (1 - f)); }
    tallyN(c, 960, 360, 0, 1); lab(c, '0', 960, 400, 120, uu(t, 1.2, .4), 'c');
  }, [], .04],
  [['and', 1], (c, t, T) => { // nobody knows yet which way it goes: the coin never lands
    coinN(c, 960, 480 + Math.sin(t * 2) * 30, 150, T * 2.4, 1); G(c, 960, 880, 200, col(NP.c), .2); nl(c, [[600, 880], [1320, 880]], NP.e, 3, .5); emit(c, T, { x: 960, y: 480, sp: 60, spread: TAU, n: 20, life: 1.2, r: 5, c0: NP.c });
  }, [], .05],
]);

// ---------------- IV. THE MIND ----------------
const PATW = (x, t, k) => Math.sin(x * .03 + t * 3 + k) * 18 + Math.sin(x * .011 - t * 2 + k * 2) * 12;
seq('s4_1', [
  [null, (c, t, T, K) => { // substrate independence: one pattern, three different bases
    const xs = [520, 960, 1400], hop = Math.min(2, Math.floor(t / 1.2)), u = uu(t, hop * 1.2, .5, EZ.io);
    xs.forEach((x, i) => { pedestal(c, x, 760, 150, 1); if (i === 0) { for (let k = 0; k < 5; k++) nl(c, curveN(xx => 700 + k * 12 + Math.sin(xx * .05 + k) * 6, x - 130, x + 130, 30), NP.b, 3, .6); } if (i === 1) chipN(c, x, 690, .45, 4, 1, NP.a); if (i === 2) { gearN(c, x - 40, 690, 50, T, NP.d, 1, 8); gearN(c, x + 50, 700, 38, -T * 1.3, NP.d, 1, 7); } });
    const from = xs[Math.max(0, hop - (u < 1 ? 1 : 0))], to = xs[hop], px = lerp(xs[Math.max(0, hop - 1)], to, hop ? u : 1); drawNet(c, NET1, T, 1, NP.you, px - 960 * .55, 420 - 430 * .55 - Math.sin(Math.PI * u) * 80, .55, 1);
    note(c, 'SUBSTRATE INDEPENDENCE', 960, 250, { size: 56, k: 'g', u: (t - K[0]) * 1.1 });
  }, ['substrate'], .03],
  [['the', 0], (c, t, T, K) => { // the pattern of activity, not the wet stuff
    const wet = 1 - uu(t, K[0] - .2, 1.2); headT(c, 960, 700, 3.4, col(NP.a), 6, 1); for (let k = 0; k < 6; k++) { const R = rng(k + 3); nl(c, cr(Array.from({ length: 7 }, (_, i) => [820 + i * 46 + R() * 20, 420 + k * 28 + (R() - .5) * 30]), 6), '170,120,200', 4, .55 * wet); }
    for (let k = 0; k < 4; k++) nl(c, curveN(x => 380 + k * 36 + PATW(x, T, k), 790, 1130, 60), [NP.c, NP.you, NP.b, NP.a][k], 3.5, .9);
  }, ['not'], .04],
  ['copy', (c, t, T, K) => { // copy it across: the feelings come along
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); const J1 = rig(c, 560, 880, 380, PZ.stand, NP.you); pedestal(c, 1360, 880, 160, 1, NP.a); const cu = uu(t, .2, 1.6, EZ.io); const J2 = rig(c, 1360, 860, 380, PZ.stand, NP.a, { wire: 1, a: cu });
    const sy = lerp(J1.head[1] - 60, 880, (t * .8) % 1); nl(c, [[440, sy], [680, sy]], NP.c, 4, .8 * (1 - uu(t, 2, .4))); flowP(c, cr([[620, 560], [960, 380], [1300, 560]], 10), T, 10, NP.c, .5, 7, cu);
    const hu = uu(t, K[0] - .2, .5, EZ.back); for (const J of [J1, J2]) { heartN(c, J.shC[0], J.shC[1] + 40, 1.3 * hu, NP.b, hu); G(c, J.shC[0], J.shC[1] + 40, 90 * hu, col(NP.b), .4 * hu * (.7 + .3 * Math.sin(T * 6))); }
  }, ['feelings'], .04],
  [['plenty', 0], (c, t, T, K) => { // plenty agree; plenty don't
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); for (let i = 0; i < 5; i++) { const x = 300 + i * 120, J = rig(c, x, 880, 270, { ...PZ.stand, hd: .12 * Math.sin(t * 5 + i) }, NP.a); checkN(c, J.head[0], J.head[1] - 90, .22, uu(t, .3 + i * .1, .3)); }
    for (let i = 0; i < 5; i++) { const x = 1140 + i * 120, J = rig(c, x, 880, 270, { ...PZ.stand, hd: .14 * Math.sin(t * 7 + i) * uu(t, K[0] - .2, .3) }, NP.b); crossN(c, J.head[0], J.head[1] - 90, 30, uu(t, K[0] + i * .1, .3), 8); }
  }, [['plenty', 1]], .04],
]);
seq('s4_2', [
  [null, (c, t, T, K) => { // the Chinese room, 1980: a man, a locked room, a rulebook
    note(c, '1980', 330, 240, { size: 62, k: 'g', u: (t - .2) * 1.5 }); note(c, 'JOHN SEARLE', 1500, 240, { size: 46, k: 'w', u: (t - K[0]) * 1.3 });
    const C = orbit([0, 250, 0], -.55 + t * .07, .3, 1900, 1000); const W2 = 520, H2 = 520; for (const [a2, b2] of [[[-W2, 0, -W2], [W2, 0, -W2]], [[W2, 0, -W2], [W2, 0, W2]], [[W2, 0, W2], [-W2, 0, W2]], [[-W2, 0, W2], [-W2, 0, -W2]]]) nl3(c, C, [a2, b2], NP.a, 4, 1);
    for (const p of [[-W2, -W2], [W2, -W2], [W2, W2], [-W2, W2]]) nl3(c, C, [[p[0], 0, p[1]], [p[0], H2, p[1]]], NP.a, 4, .9); nl3(c, C, [[-W2, H2, W2], [W2, H2, W2], [W2, H2, -W2]], NP.a, 4, .8); nl3(c, C, [[W2, 0, -150], [W2, 60, -150], [W2, 60, 150], [W2, 0, 150]], NP.c, 5, 1);
    const b = bb3(C, [0, 0, 0]); if (b) { box3(c, C, [-50, 150, 120], [380, 20, 220], NP.e, 3, 1); seated(c, b.x - 60 * b.s, b.y, 330 * b.s, 1, NP.d, { p: { ...PZ.writeS, ground: false, dy: 0 } }); const bk = bb3(C, [-20, 170, 120]); if (bk) bookN(c, bk.x, bk.y - 30 * bk.s, .55 * bk.s, uu(t, K[1] - .3, .5), NP.c); }
  }, ['john', 'rulebook'], .03],
  ['notes', (c, t, T) => { // notes slide in under the door
    nl(c, [[200, 860], [1720, 860]], NP.e, 4, .5); nl(c, [[1300, 200], [1300, 800]], NP.a, 8); nl(c, [[1300, 820], [1300, 860]], NP.a, 8, .3); box(c, 860, 650, 380, 20, NP.e, 4); seated(c, 700, 860, 380, 1, NP.d, { p: { ...PZ.writeS, ground: false, dy: 0, hd: .1 } });
    for (let k = 0; k < 3; k++) { const st = .2 + k * .7, u = uu(t, st, 1.0, EZ.o); if (t < st) continue; glyphNote(c, lerp(1620, 1100 - k * 40, u), lerp(845, 845 - (u > .98 ? 0 : 0), u), .9, 1, 0); }
  }, [], .04],
  ['he', (c, t, T, K) => { // he follows the rules, answers perfectly, understands nothing
    nl(c, [[200, 860], [1720, 860]], NP.e, 4, .5); nl(c, [[1240, 200], [1240, 800]], NP.a, 8); box(c, 800, 650, 380, 20, NP.e, 4); const J = seated(c, 640, 860, 380, 1, NP.d, { p: { ...PZ.writeS, ground: false, dy: 0, sr: .9 + .25 * Math.sin(t * 5), er: 1.1 } });
    bookN(c, 860, 600, .7, 1, NP.c); const fl = (t * 1.6) % 1; nl(c, [[860, 560], [860 + Math.cos(fl * Math.PI) * 90, 560 - Math.sin(fl * Math.PI) * 50]], NP.c, 3, .8);
    const ou = uu(t, 1.2, 1.4, EZ.io); glyphNote(c, lerp(980, 1500, ou), 845, .9, 1, 0, NP.a); const ok = uu(t, 2.4, .4); rig(c, 1560, 860, 360, { ...PZ.standS, fac: -1, hd: .3, sr: .8, er: 1.4 }, NP.a, { a: 1 }); checkN(c, 1560, 380, .3, ok);
    const bu = uu(t, K[0] - .2, .5); if (bu > 0) { nl(c, cpts(J.head[0] + 60, J.head[1] - 150, 70 * bu, 40), NP.d, 3, bu); for (let k = 0; k < 18; k++) G(c, J.head[0] + 60 + (hash2(k, Math.floor(T * 12)) - .5) * 100 * bu, J.head[1] - 150 + (hash2(Math.floor(T * 12), k) - .5) * 90 * bu, 5, '180,180,200', .7 * bu); }
  }, ['understands'], .04],
  ['his', (c, t, T) => { // running the program is not the same as understanding
    gearN(c, 620, 520, 120, T * 1.2, NP.a, 1, 12); gearN(c, 780, 400, 80, -T * 1.8, NP.a, 1, 9); flowP(c, [[760, 600], [900, 700], [880, 820]], T, 6, NP.a, .6);
    const nu = uu(t, .4, .5, EZ.back); nl(c, [[930, 500], [1010, 500]], NRED, 10, nu); nl(c, [[930, 550], [1010, 550]], NRED, 10, nu); nl(c, [[950, 600], [990, 450]], NRED, 8, nu);
    bulbN(c, 1310, 500, 1.6, uu(t, .8, .5)); G(c, 1310, 450, 220, col(NP.c), .5 * uu(t, .8, .5));
  }, [], .04],
  [['a', 3], (c, t, T) => { // a computer could do the first without ever having the second
    screenN(c, 960, 480, 560, 360, NP.a, 1); gearN(c, 860, 480, 80, T * 1.4, NP.a, .9, 10); for (let k = 0; k < 4; k++) { const lu = ((t * .7) + k * .25) % 1; nl(c, [[980, 400 + k * 50], [980 + 160 * lu, 400 + k * 50]], NP.c, 4, .8); }
    bulbN(c, 960, 230, 1.0, .4, NP.e); G(c, 960, 210, 30, '120,120,140', .3);
  }, [], .05],
]);
seq('s4_3', [
  [null, (c, t, T, K) => { // integrated information theory: what matters is how tightly the parts feed back into each other
    const C = orbit([0, 0, 0], t * .2, .25, 1500, 1000); const R = rng(41), N = []; for (let i = 0; i < 26; i++) N.push([(R() - .5) * 900, (R() - .5) * 600, (R() - .5) * 900]);
    N.forEach((p, i) => N.forEach((q, j) => { if (j <= i || Math.hypot(...sub3(p, q)) > 480) return; nl3(c, C, [p, q], NP.d, 2, .5); const u = (T * .7 + i * .13 + j * .07) % 1; G3(c, C, mixV(p, q, u), 8, NP.b, .8); })); N.forEach(p => G3(c, C, p, 22, NP.c, .9));
    note(c, 'INTEGRATED INFORMATION THEORY', 960, 880, { size: 48, k: 'w', u: (t - K[0]) * 1.0 });
  }, ['integrated'], .03],
  [['on', 0], (c, t, T, K) => { // on that theory: a perfect simulated brain on ordinary hardware is dark inside
    drawNet(c, NET1, T, 1, NP.b, 520 - 960 * .9, 520 - 430 * .9, .9, 1); G(c, 520, 520, 300, col(NP.b), .3); headT(c, 520, 760, 3.0, col(NP.a), 6, .6);
    screenN(c, 1400, 480, 520, 360, NP.a, 1); drawNet(c, NET1, T, .6, NP.a, 1400 - 960 * .6, 480 - 430 * .6, .6, 0); const bus = [[1180, 700], [1620, 700]]; nl(c, bus, NP.e, 6, .8); for (let k = 0; k < 8; k++) pixT(c, 1180 + ((T * 160 + k * 55) % 440), 700, 16, col(NP.a), .8);
    const du = uu(t, K[0] - .2, .6); if (du > 0) { solid(c, () => { c.globalAlpha *= .55 * du; c.fillStyle = '#000'; c.fillRect(1140, 300, 520, 360); }); note(c, 'NOT CONSCIOUS', 1400, 880, { size: 40, k: 's', u: (t - K[0]) * 1.4 }); }
  }, ["wouldn't"], .04],
  ['if', (c, t, T, K) => { // a whole simulation full of people who talk and laugh and feel nothing
    const C = orbit([0, 0, 0], .3 + t * .05, .25, 1900, 1000); grid3(c, C, 0, -1400, 1400, -1000, 1400, 200, NP.e, .35); const R = rng(12);
    for (let i = 0; i < 12; i++) { const p = [(R() - .5) * 1800, 0, (R() - .5) * 1600], b = bb3(C, p), ph = R() * 6; if (!b) continue; const laugh = t > K[1] - .3 && i % 3 === 0; const J = rig(c, b.x, b.y - (laugh ? Math.abs(Math.sin(T * 9 + ph)) * 20 * b.s : 0), 300 * b.s, { ...PZ.stand, sr: .5 + .4 * Math.sin(T * 4 + ph), er: .8, hd: .1 * Math.sin(T * 3 + ph) }, NP.a, { wire: 1, a: b.f });
      if (t > K[0] - .3 && i % 2 === 0) nl(c, circlePts(J.head[0] + 30 * b.s, J.head[1], 30 * b.s * (1 + (T * 2 + ph) % 1), 12, -.7, .7), NP.a, 2, .6 * b.f); const sc = uu(t, K[2] - .3, .5); if (sc > 0) { nl(c, cpts(J.shC[0], J.shC[1] + 30 * b.s, 26 * b.s, 20), NRED, 2, sc * b.f); } }
  }, ['talk', 'laugh', 'nothing'], .03],
  [['and', 3], (c, t, T) => { // but you, feeling things right now, could not be one of them
    const R = rng(12); for (let i = 0; i < 9; i++) { const x = 260 + i * 175, fade = 1 - uu(t, 1.2, 1.2); rig(c, x, 880, 260, PZ.stand, NP.a, { wire: 1, a: .7 * fade }); }
    const u = uu(t, .2, 1.4, EZ.o), J = rig(c, 960, lerp(880, 860, u), lerp(260, 420, u), walkP(T * 5 * (1 - u)), NP.you); heartN(c, J.shC[0], J.shC[1] + 50, 1.4, NP.b, 1); G(c, J.shC[0], J.shC[1] + 50, 160, col(NP.b), .5 + .2 * Math.sin(T * 6)); floorGlow(c, 960, 880, 300, NP.you, .5);
  }, [], .05],
]);

// ---------------- V. HOW CLOSE WE ARE ----------------
seq('s5_1', [
  [null, (c, t, T, K) => { // how close are we? not close.
    const z = uu(t, K[0] - .4, 1.6, EZ.io), sc = lerp(1, .16, z); c.save(); c.translate(960, 560); c.scale(sc, sc); c.translate(-960, -560);
    nl(c, [[400, 600], [400 + 7000, 600]], NP.e, 6 / sc * .5, 1); rig(c, 460, 600, 260, PZ.lookUpS, NP.you); for (let k = 0; k < 40; k++) nl(c, [[400 + k * 180, 585], [400 + k * 180, 615]], NP.e, 3 / sc * .5, .6);
    const gx = 7400; G(c, gx, 520, 260, col(NP.c), .8); for (let k = 0; k < 3; k++) nl(c, cpts(gx, 520, 120 + k * 60, 40), NP.c, 6 / sc * .5, .8); c.restore();
  }, [['close', 1]], .03],
  [['the', 0], (c, t, T, K) => { // the most detailed simulations of matter: quarks inside a proton, on a lattice
    const C = orbit([0, 0, 0], t * .25, .3, lerp(2600, 1700, uu(t, 0, 4, EZ.io)), 1000); for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { nl3(c, C, [[i * 160, j * 160, -480], [i * 160, j * 160, 480]], NP.e, 1.5, .4); nl3(c, C, [[-480, i * 160, j * 160], [480, i * 160, j * 160]], NP.e, 1.5, .4); }
    sphere3(c, C, [0, 0, 0], 420, NP.a, .5, 6, t * .2, 1.8); const qs = [0, 1, 2].map(k => [Math.cos(T * 1.3 + k * 2.1) * 200, Math.sin(T * 1.7 + k * 2.1) * 160, Math.sin(T * .9 + k) * 180]);
    const qu = uu(t, K[0] - .4, .6); qs.forEach((p, k) => { const q2 = qs[(k + 1) % 3]; const P0 = []; for (let s = 0; s <= 20; s++) { const v = s / 20, m = mixV(p, q2, v); P0.push(add3(m, [0, Math.sin(v * 18 + T * 8) * 14, 0])); } nl3(c, C, P0, NP.c, 2.5, .7 * qu); G3(c, C, p, 60, [NRED, '80,255,120', '90,140,255'][k], qu); G3(c, C, p, 18, WHT, qu); });
  }, ['quarks'], .03],
  ['run', (c, t, T) => { // on some of the biggest supercomputers on Earth
    const C = cam3([0, 420, -900 + t * 260], [0, 300, 2000 + t * 260], 1000, 0, [800, 6000]); grid3(c, C, 0, -1200, 1200, -1000, 6000, 300, NP.e, .4); rackRow3(c, C, T, -500, 0, 20); rackRow3(c, C, T, 500, 0, 20); rackRow3(c, C, T, -900, 130, 20, .7); rackRow3(c, C, T, 900, 130, 20, .7);
  }, [], .02],
  ['and', (c, t, T) => { // a box only a little larger than the nucleus of an atom
    const z = lerp(1, 7, uu(t, .2, 2.6, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); for (let k = 0; k < 3; k++) nl(c, cpts(960, 540, 300, 80, 110).map(p => { const an = k * Math.PI / 3 + T * .3, dx = p[0] - 960, dy = p[1] - 540; return [960 + dx * Math.cos(an) - dy * Math.sin(an), 540 + dx * Math.sin(an) + dy * Math.cos(an)]; }), NP.a, 2 / z, .6);
    for (let k = 0; k < 3; k++) { const an = T * 2 + k * 2.1; G(c, 960 + Math.cos(an) * 300, 540 + Math.sin(an) * 110, 16 / z * 2, col(NP.a), .9); } G(c, 960, 540, 14, col(NP.b), 1); G(c, 960, 540, 4, WHT, 1); const bx = 18; c.restore();
    const s2 = 26 * z; box(c, 960, 540, s2 * 1.2, s2 * 1.2, NP.you, 4, uu(t, 1.6, .5)); for (const [dx, dy] of [[1, 1], [-1, -1]]) nl(c, [[960 + dx * s2 * .6, 540 - dy * s2 * .6], [960 + dx * s2 * .6 + s2 * .3, 540 - dy * s2 * .6 - s2 * .3]], NP.you, 3, uu(t, 1.6, .5) * .7);
  }, [], .04],
]);
seq('s5_2', [
  [null, (c, t, T, K) => { // bigger simulations exist, but they cheat
    const C = orbit([0, 0, 0], t * .2, .35, 2400, 1000); box3(c, C, [0, 0, 0], [1200, 1200, 1200], NP.a, 3, .8); const R = rng(5); for (let i = 0; i < 60; i++) { const p = [(R() - .5) * 1100, (R() - .5) * 1100, (R() - .5) * 1100]; box3(c, C, p, [90, 90, 90], NP.d, 2, .6, 0, { sub: 1 }); }
    if (t > K[0] - .2) { const b = bb3(C, [0, 0, 0]); if (b) { magN(c, b.x + 40, b.y - 20, 130, uu(t, K[0] - .2, .4)); } }
  }, ['cheat'], .03],
  ['models', (c, t, T, K) => { // the cosmos in chunks heavier than whole stars
    const C = orbit([0, 0, 0], t * .12, .3, lerp(3200, 900, uu(t, 2.4, 2.6, EZ.io)), 1000, 0, [500, 6000]); const R = rng(9), F = []; for (let i = 0; i < 26; i++) F.push([(R() - .5) * 2600, (R() - .5) * 1600, (R() - .5) * 2600]);
    F.forEach((p, i) => F.forEach((q, j) => { if (j <= i || Math.hypot(...sub3(p, q)) > 900) return; nl3(c, C, [p, q], NP.d, 2, .45); for (let s = 1; s < 6; s++) G3(c, C, mixV(p, q, s / 6), 14, NP.a, .7); })); F.forEach(p => G3(c, C, p, 40, NP.b, .9));
    const zu = uu(t, 3.6, .8); if (zu > 0) { G(c, 960, 540, 200, col(NP.a), .4 * zu); nl(c, cpts(960, 540, 150, 60), NP.a, 5, zu); for (let k = 0; k < 12; k++) { const an = k * TAU / 12 + T * .2, r2 = 30 + (k % 3) * 35; sunN2(c, 960 + Math.cos(an) * r2 * 1.2, 540 + Math.sin(an) * r2, 8, T, zu * .9); } }
  }, [], .03],
  ['video', (c, t, T, K) => { // video games: draw only what the camera sees, fake the light, skip the rest
    const C = cam3([0, 1900, -900], [0, 0, 500], 1000); grid3(c, C, 0, -1500, 1500, -600, 2400, 300, NP.e, .35); const an = Math.sin(t * .8) * .5, half = .42, apex = [0, 0, -200];
    const fr = [apex, [Math.sin(an - half) * 2600, 0, -200 + Math.cos(an - half) * 2600], [Math.sin(an + half) * 2600, 0, -200 + Math.cos(an + half) * 2600]]; fill3(c, C, fr, col(NP.c), .06); nl3(c, C, [fr[1], apex, fr[2]], NP.c, 3, .8);
    const R = rng(21); for (let i = 0; i < 26; i++) { const p = [(R() - .5) * 2800, 0, R() * 2400], d = sub3(p, apex), ang = Math.atan2(d[0], d[2]), inside = Math.abs(ang - an) < half && Math.hypot(d[0], d[2]) < 2600, far = Math.hypot(d[0], d[2]) > 1700, h = 120 + R() * 260;
      if (inside && !(far && t > K[2])) box3(c, C, add3(p, [0, h / 2, 0]), [110, h, 110], NP.a, 3, 1, 0, { sub: 2 }); else box3(c, C, add3(p, [0, h / 2, 0]), [110, h, 110], NP.e, 1.2, .18, 0, { sub: 1 }); }
    const b = bb3(C, apex); if (b) rig(c, b.x, b.y, 260 * b.s, { ...PZ.standS, side: .6 }, NP.you); const lu = uu(t, K[1] - .3, .6); if (lu > 0) { const s = bb3(C, [700, 900, 1600]); if (s) { sunN2(c, s.x, s.y, 40, T, lu); for (let k = 0; k < 5; k++) nl(c, [[s.x, s.y], [s.x - 200 - k * 60, s.y + 300]], NP.c, 2, .25 * lu); } }
  }, ['draw', 'fake', 'skip'], .03],
  ['which', (c, t, T) => { // a sensible simulator of us might cheat exactly the same way
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); for (let i = 0; i < 14; i++) for (let j = 0; j < 8; j++) { const x = 220 + i * 115, y = 220 + j * 85; const d = Math.hypot(x - 1200, y - 520), ang = Math.atan2(y - 520, x - 760); const inside = x > 760 && Math.abs(ang) < .38 + .02 * Math.sin(t); if (inside) pixT(c, x, y, 60, col(NP.a), .5); else nlF(c, [[x - 28, y - 28], [x + 28, y - 28], [x + 28, y + 28], [x - 28, y + 28], [x - 28, y - 28]], NP.e, 1, .2); }
    rig(c, 700, 880, 380, { ...PZ.standS, hd: -.08 }, NP.you); nl(c, [[740, 520], [1760, 520 - Math.tan(.4) * 1020]], NP.c, 3, .7); nl(c, [[740, 520], [1760, 520 + Math.tan(.4) * 1020]], NP.c, 3, .7);
  }, [], .04],
]);
seq('s5_3', [
  [null, (c, t, T) => { // the point Bostrom leans on
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .4); box(c, 1120, 660, 260, 440, NP.c, 7); G(c, 1120, 660, 200, col(NP.c), .25); rig(c, 900, 880, 380, { ...PZ.standS, tor: .22, sr: 1.3, er: .3, sl: 1.2, el: .4, hd: -.05 }, NP.a);
  }, [], .05],
  [['a', 0], (c, t, T, K) => { // not every atom: only enough to fool the minds inside
    const off = uu(t, K[0] - .3, 1.4); for (let j = 0; j < 16; j++) for (let i = 0; i < 30; i++) { const x = 230 + i * 50, y = 210 + j * 44, d = Math.hypot(x - 960, (y - 620) * 1.5), keep = d < 250 + 30 * Math.sin(T * 2); const a = keep ? 1 : 1 - off; if (a > 0.02) { G(c, x, y, 12, col(keep ? NP.c : NP.a), .7 * a); G(c, x, y, 4, WHT, .7 * a); } }
    rig(c, 960, 760, 200, { ...PZ.stand, hd: Math.sin(t) * .1 }, NP.you);
  }, ['only'], .03],
  [['the', 3], (c, t, T, K) => { // the stars as a painted backdrop until someone builds a telescope
    box(c, 960, 420, 1300, 420, NP.e, 5); for (let k = 0; k < 60; k++) { const R = rng(k + 2); G(c, 330 + R() * 1260, 230 + R() * 380, 6, '220,225,255', .6); } nl(c, [[160, 860], [1760, 860]], NP.e, 3, .4);
    const tu = uu(t, .6, 2.6, EZ.o); const J = rig(c, 620, 860, 320, { ...PZ.standS, sr: 1.1, er: .5, hd: -.3 }, NP.you); don(c, [[700, 760], [920, 640]], tu, NP.c, 14, 1); nl(c, [[790, 700], [740, 860]], NP.e, 4, tu); nl(c, [[790, 700], [840, 860]], NP.e, 4, tu);
    const vu = uu(t, K[0] - .2, .6, EZ.o); if (vu > 0) { const cx = 1260, cy = 380, r = 150 * vu; nl(c, cpts(cx, cy, r, 60), NP.c, 4, vu); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.clip(); solid(c, () => { c.fillStyle = 'rgba(0,0,0,.9)'; c.fillRect(cx - r, cy - r, 2 * r, 2 * r); }); galaxyN(c, cx, cy, 110, T, vu); c.restore(); nl(c, [[920, 640], [cx - r * .7, cy + r * .7]], NP.c, 2, .5 * vu); }
  }, ['telescope'], .04],
  [['the', 4], (c, t, T, K) => { // the inside of a rock stays blank until someone cracks it
    nl(c, [[160, 860], [1760, 860]], NP.e, 3, .4); const op = uu(t, K[0] - .1, .6, EZ.back); rockN(c, 1000, 800, 1.6, op, 1); const sw = t < K[0] ? Math.sin(t * 7) : 0;
    rig(c, 700, 860, 360, { ...PZ.standS, sr: 2.2 + 1.2 * Math.max(0, sw), er: .3, tor: .15 }, NP.you); if (op > 0) { shock(c, t, K[0], 1000, 720, NP.c, 300, .7); for (let k = 0; k < 7; k++) { const R = rng(k + 30), x = 1000 + (R() - .5) * 160 * op, y = 720 - R() * 80; nl(c, [[x, y + 30], [x - 14, y], [x, y - 30], [x + 14, y], [x, y + 30]], [NP.c, NP.b, NP.a][k % 3], 4, op); } }
  }, ['cracks'], .04],
]);
