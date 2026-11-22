// VIDEO 1 NEON 2 — "How You Can Bend Reality": world of the library, the tracks and the mirror.
// part 0: shared devices, cards, title, cold open, I. The Space of Variants
SH.length = 0;
// ---------- devices ----------
function trackField(c, T, o = {}) { use('trackField'); const { n = 7, VP = [960, 360], hi = -1, a = 1, sp = .15, c0 = NP.a, w0 = 1500, bend = 0 } = o; for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2), x0 = 960 + off * w0 / (n - 1), x1 = VP[0] + off * 26; const P = []; for (let j = 0; j <= 16; j++) { const u = j / 16; P.push([lerp(x0, x1, u) + bend * off * 40 * Math.sin(Math.PI * u), lerp(1080, VP[1], u)]); } nl(c, P, k === hi ? NP.you : c0, k === hi ? 7 : 4, (k === hi ? 1 : .55) * a); if (k === hi) G(c, x1, VP[1], 60, col(NP.you), .4 * a); }
  for (let j = 0; j < 10; j++) { const u = ((j / 10) + T * sp) % 1, e = u * u, y = lerp(VP[1], 1080, e), half = lerp(13 * (n - 1), w0 / 2, e) + 30; nl(c, [[960 - half, y], [960 + half, y]], NP.e, 2, .35 * a * u); } }
function trackX(k, n, y, VP = [960, 360], w0 = 1500) { const off = (k - (n - 1) / 2), u = cl((1080 - y) / (1080 - VP[1])); return lerp(960 + off * w0 / (n - 1), VP[0] + off * 26, u); }
function aisle3(c, T, o = {}) { use('aisle3'); const { a = 1, z0 = 0, hi = -1, books = 1 } = o; const C = cam3([0, 260, -900 + z0], [0, 230, 1800 + z0], 1000, 0, [800, 5200]); grid3(c, C, 0, -500, 500, -400 + z0, 5200 + z0, 200, NP.e, .5 * a, 2);
  for (const s of [-1, 1]) for (let i = 0; i < 14; i++) { const z = i * 360 + Math.floor(z0 / 360) * 360; if (z < z0 - 400) continue; const x = s * 420; box3(c, C, [x, 300, z], [140, 600, 320], NP.a, 2.4, a * .8); if (books > 0) for (let j = 0; j < 4; j++) { const R = rng(i * 7 + j + (s > 0 ? 100 : 0)); for (let b = 0; b < 5; b++) { const bz = z - 130 + b * 60, by = 60 + j * 140, h = 80 + R() * 40, on = hi >= 0 && i === hi && s > 0 && j === 2 && b === 2; nl3(c, C, [[x - s * 72, by, bz], [x - s * 72, by + h, bz]], on ? NP.you : [NP.c, NP.d, NP.b, NP.a][(b + j) % 4], on ? 6 : 3, a * books * (on ? 1 : .8)); } } } return C; }
function mirrorN(c, x, y, w, h, T, a = 1, c0 = NP.a, fn) { use('mirrorN'); const P = [[x - w / 2, y + h / 2], [x - w / 2, y - h / 2 + w / 2], ...circlePts(x, y - h / 2 + w / 2, w / 2, 40, Math.PI, TAU), [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]]; if (fn) { c.save(); c.beginPath(); P.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.clip(); c.globalAlpha *= a; fn(); c.restore(); }
  lit(c, () => { c.fillStyle = `rgba(${col(c0)},${.05 * a})`; c.beginPath(); P.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.fill(); }); nl(c, P, c0, 6, a); const sh = ((T * .25) % 1.6) - .3; c.save(); c.beginPath(); P.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.clip(); nl(c, [[x - w / 2 + sh * w - 60, y + h / 2], [x - w / 2 + sh * w + 120, y - h / 2]], WHT, 10, .12 * a); c.restore(); }
function pend(c, x, y, L, ang, a = 1, c0 = NP.b, r = 60) { use('pend'); const bx = x + Math.sin(ang) * L, by = y + Math.cos(ang) * L; nl(c, [[x, y], [bx, by]], c0, 5, a); G(c, x, y, 16, col(c0), a); nl(c, cpts(bx, by, r, 50), c0, 7, a); G(c, bx, by, r * 1.5, col(c0), .35 * a); return [bx, by]; }
function signalRings(c, x, y, T, c0, a = 1, n = 4, r1 = 300) { for (let k = 0; k < n; k++) { const ph = (T * .5 + k / n) % 1; nl(c, cpts(x, y, 30 + ph * r1, 60), c0, 3, a * (1 - ph)); } }
function houseN(c, x, y, s, a = 1, c0 = NP.a) { use('houseN'); nl(c, [[x - 80 * s, y], [x - 80 * s, y - 90 * s], [x, y - 150 * s], [x + 80 * s, y - 90 * s], [x + 80 * s, y], [x - 80 * s, y]], c0, 4, a); box(c, x, y - 35 * s, 34 * s, 70 * s, c0, 3, a); }
function surfN(c, x, y, s, T, a = 1, c0 = NP.you) { use('surfN'); nl(c, [[x - 120 * s, y + 8 * s], [x + 120 * s, y - 8 * s]], NP.c, 8 * s, a); rig(c, x, y, 200 * s, { ...PZ.standS, fac: 1, sr: 1.1, er: .2, sl: -1.0, el: .2, kl: .5, kr: .4, tor: .15 }, c0, { a, glow: .6 }); }
function waveLine(c, x0, x1, y, amp, T, c0 = NP.c, a = 1) { const P0 = []; for (let x = x0; x <= x1; x += 6) P0.push([x, y + amp * Math.sin(x * .008 + T * 1.6) + amp * .3 * Math.sin(x * .021 - T * 2.3)]); nl(c, P0, c0, 5, a); return P0; }
function fridgeN(c, x, y, s, a = 1) { box(c, x, y, 220 * s, 420 * s, NP.e, 5, a); nl(c, [[x - 110 * s, y - 60 * s], [x + 110 * s, y - 60 * s]], NP.e, 4, a); nl(c, [[x + 80 * s, y - 140 * s], [x + 80 * s, y - 90 * s]], NP.e, 4, a); }
function boulderN(c, x, y, r, a = 1) { nl(c, cr([[x - r, y], [x - r * .9, y - r * .8], [x - r * .2, y - r * 1.1], [x + r * .8, y - r * .9], [x + r, y - r * .1], [x + r * .7, y + r * .1], [x - r, y]], 6), NP.e, 5, a); }
function vocabCard(c, s, x, y, u, icon, T) { if (u <= 0) return; box(c, x, y, 300 * u, 200 * u, NP.a, 4, u); note(c, s, x, y + 70, { size: 26, k: 'w', u: u * 2 }); c.save(); c.globalAlpha *= u; icon(x, y - 20); c.restore(); }

// ---------- chapter card: an arched mirror; the numeral surfaces in the glass ----------
function cardV1(it) { return (c, t, T) => { use('cardV1'); const n = it.n, ou = uu(t, .05, .7, EZ.o), su = uu(t, .5, .8);
  mirrorN(c, 960, 430, 300 * lerp(.6, 1, ou), 420, T, ou, NP.a, () => { const ph = Math.sin(t * 1.2); rig(c, 960 + ph * 20, 600, 220, PZ.stand, NP.you, { a: .35 * su, glow: .5 }); for (let k = 0; k < 8; k++) G(c, 860 + (k * 37) % 200, 300 + (k * 53) % 300, 8, col(NP.d), .4 * su); });
  if (su > 0) { call(c, [[ROMN[n], ...AC]], 960, 440, 84, su); G(c, 960, 430, 220, col(NP.c), .12 * su); } for (const s of [-1, 1]) { const P = [[960 + s * 170, 650], [960 + s * 400, 650 + 120], [960 + s * 760, 650 + 160]]; don(c, P, uu(t, .3, 1.0), NP.e, 3, .6); }
  call(c, [[it.title.toUpperCase(), WT]], 960, 770, it.title.length > 22 ? 92 : 118, apg(T, it.t0 + .55, .4)); typeLab(c, it.line, 960, 862, 52, (t - 1.0) * 1.6, 's', .95); }; }
for (const it of LTL.items) if (it.kind === 'card') SH.push({ t0: it.t0, fn: cardV1(it), push: .04, id: it.id });
// ---------- title ----------
SH.push({ t0: IT.title.t0, push: .05, id: 'title', fn: (c, t, T) => { // tracks bending; you crossing to a lit one
  trackField(c, T, { n: 9, VP: [960, 640], hi: 6, a: .7, bend: uu(t, 0, 2, EZ.io) }); const x = lerp(trackX(4, 9, 980, [960, 640]), trackX(6, 9, 980, [960, 640]), uu(t, 1.2, 1.4, EZ.io)); rig(c, x, 990, 110, PZ.stand, NP.you, { glow: .8 });
  call(c, [['HOW YOU CAN', WT]], 960, 300, 110, apg(T, IT.title.t0 + .15, .4)); call(c, [['BEND REALITY', ...AC]], 960, 475, 180, apg(T, IT.title.t0 + .35, .4)); call(c, [['(NO, SERIOUSLY)', WT]], 960, 570, 60, apg(T, IT.title.t0 + .9, .5)); } });

// ---------------- COLD OPEN ----------------
seq('intro_1', [
  [null, (c, t, T, K) => { // right now there's a version of you that already has the life you keep daydreaming about
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 560, 880, 360, { ...PZ.think, fac: 1, hd: -.15 }, NP.you); const du = uu(t, K[1] - .8, .8, EZ.back); thinkBub(c, 1080, 420, 260 * du, NP.c, du, () => { nl(c, [[840, 560], [1320, 560]], NP.e, 3, .6); houseN(c, 1000, 560, .8, 1, NP.c); treeN(c, 1180, 560, .3, T, NP.a, 1, 4, 5); sunN2(c, 1220, 330, 26, T, 1); rig(c, 1100, 560, 110, PZ.cheer, NP.you, { glow: .5 }); });
    for (let k = 0; k < 3; k++) G(c, 700 + k * 60, 560 - k * 50, 10 + k * 4, col(NP.c), uu(t, K[1] - 1.2 + k * .2, .3));
  }, ['version', 'daydreaming'], .04],
  [['same', 0], (c, t, T, K) => { // same face. same name. same questionable sleep schedule.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); mirrorN(c, 960, 560, 6, 700, T, .5, NP.e); rig(c, 700, 880, 380, { ...PZ.standS, fac: 1 }, NP.you); rig(c, 1220, 880, 380, { ...PZ.standS, fac: -1 }, NP.c, { glow: 1.2 }); const fu = uu(t, 0, .4); for (const x of [700, 1220]) nl(c, cpts(x, 510, 56, 40), NP.you, 3, fu * .6);
    const nu = uu(t, K[0] + .4, .4, EZ.back); for (const x of [700, 1220]) { box(c, x, 640, 110 * nu, 50 * nu, NP.a, 3, nu); nl(c, [[x - 36, 640], [x + 36, 640]], NP.a, 3, nu * .7); }
    const su = uu(t, K[2] - .8, .5); if (su > 0) { moonN(c, 960, 300, 50, su); for (const x of [700, 1220]) for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; lab(c, 'z', x + 60 + ph * 60, 440 - ph * 100, 30 + ph * 10, su * (1 - ph), 'w'); } }
  }, ['face', 'name', 'schedule'], .04],
]);
seq('intro_2', [
  [null, (c, t, T, K) => { // the only real difference: that version stopped trying so hard
    const sx = 560; nl(c, [[160, 900], [sx + 220, 560]], NP.e, 4, .7); const p = .5 + .03 * Math.sin(T * 3); const bx = lerp(160, sx + 220, p), by = lerp(900, 560, p); boulderN(c, bx + 70, by - 20, 70, 1); rig(c, bx - 50, by + 50, 220, { ...PZ.pushS, fac: 1, tor: .4 }, NP.you, { a: 1 });
    const su = uu(t, K[1] - .4, .6); nl(c, [[1140, 900], [1760, 900]], NP.e, 3, .6); rig(c, 1420 + 40 * Math.sin(t), 900, 300, su > .5 ? { ...PZ.standS, fac: 1, sr: -.3, er: .3 } : walkP(t * 3), NP.c, { glow: 1 }); if (su > 0) G(c, 1420, 700, 200, col(NP.c), .12 * su);
    const du = uu(t, K[2] - .3, .4); if (du > 0) for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; G(c, bx - 40 + k * 12, by - 120 + ph * 50, 7, col(NP.a), du * (1 - ph)); }
  }, ['difference', 'stopped', 'hard'], .04],
  [['that', 1], (c, t, T, K) => { // that sounds like something off a fridge magnet
    fridgeN(c, 960, 560, 1.4, 1); const mu = uu(t, K[1] - .5, .5, EZ.back); if (mu > 0) { box(c, 900, 420, 110 * mu, 80 * mu, NP.b, 3, mu); heartN(c, 900, 420, 1.2 * mu, NP.b, mu); sunN2(c, 1020, 380, 14 * mu, T, mu); } rig(c, 1360, 880, 300, PZ.shrug, NP.you, { a: uu(t, .1, .4) }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['fridge', 'magnet'], .04],
]);
seq('intro_3', [
  [null, (c, t, T, K) => { // mid-2000s: Russian author Vadim Zeland published a series of books: a full system
    note(c, 'MID-2000s', 330, 240, { size: 56, k: 'g', u: (t - 1.8) * 1.4 }); note(c, 'VADIM ZELAND', 1500, 240, { size: 44, k: 'w', u: (t - K[0]) * 1.3 }); const bu = uu(t, K[1] - .4, 1.4); for (let k = 0; k < 5; k++) { const u = cl(bu * 5 - k); if (u > 0) bookV(c, 760 + k * 100, lerp(300, 620, EZ.o(u)), 1.0, u, [NP.c, NP.a, NP.d, NP.b, NP.c][k]); }
    const su = uu(t, K[2] - .4, .6); if (su > 0) { nl(c, cpts(960, 620, 360, 80, 200), NP.you, 3, su * .6); G(c, 960, 620, 400, col(NP.you), .08 * su); }
  }, ['vadim', 'books', 'system'], .03],
  ['rules', (c, t, T, K) => { // rules. mechanics.
    const ru = uu(t, 0, .5); for (let k = 0; k < 6; k++) { const u = uu(t, k * .1, .3); nl(c, [[460, 360 + k * 60], [460 + 380 * u * (k % 2 ? .8 : 1), 360 + k * 60]], NP.a, 4, ru); G(c, 430, 360 + k * 60, 10, col(NP.c), u); }
    const mu = uu(t, K[1] - .4, .5); for (const [x, y, r, d] of [[1240, 460, 110, 1], [1440, 400, 70, -1], [1420, 600, 80, -1]]) gearN(c, x, y, r * mu, T * d, NP.c, mu, 10);
  }, ['mechanics'], .04],
  ['and', (c, t, T, K) => { // strange vocabulary: pendulums, the space of variants, importance, outer intention
    const I = [(x, y) => pend(c, x, y - 60, 80, Math.sin(T * 2) * .6, 1, NP.b, 22), (x, y) => { for (let k = 0; k < 4; k++) box(c, x - 60 + k * 40, y, 26, 70 + (k % 2) * 20, NP.a, 3, 1); }, (x, y) => { boulderN(c, x, y + 30, 50, 1); G(c, x, y, 60, col(NRED), .3); }, (x, y) => { arrowN(c, [x - 70, y + 30], [x + 70, y - 30], NP.c, 5, 1, 18); }];
    ['PENDULUMS', 'SPACE OF VARIANTS', 'IMPORTANCE', 'OUTER INTENTION'].forEach((s, k) => vocabCard(c, s, 480 + k * 320, 560, uu(t, K[k] - .4, .4, EZ.back), I[k], T));
  }, ['pendulums', 'space', 'importance', 'intention'], .03],
]);
seq('intro_4', [
  [null, (c, t, T, K) => { // he called it Reality Transurfing; a cult following
    note(c, 'REALITY TRANSURFING', 960, 260, { size: 58, k: 'g', u: (t - K[0] + .8) * 1.1 }); const P = waveLine(c, 260, 1660, 640, 60, T, NP.c, 1); const x = 960 + 300 * Math.sin(t * .4), y = 640 + 60 * Math.sin(x * .008 + T * 1.6) + 18 * Math.sin(x * .021 - T * 2.3) - 20; surfN(c, x, y, 1, T, 1);
    const fu = uu(t, K[1] - .5, .8); if (fu > 0) crowd(c, 960, 900, 9, 90, 120, NP.a, fu);
  }, ['transurfing', 'following'], .03],
  ['so', (c, t, T, K) => { // how it says reality is put together; why chasing makes it run; how to shift your life onto a different track
    const pu = uu(t, K[0] - 1.2, 1.2, EZ.io); const Pz = [[-1, -1], [1, -1], [-1, 1], [1, 1]]; Pz.forEach(([dx, dy], k) => { const off = (1 - pu) * 120; box(c, 420 + dx * (55 + off), 420 + dy * (55 + off), 104, 104, [NP.c, NP.a, NP.d, NP.b][k], 4, 1); });
    const cu = uu(t, K[1] - .6, .6); if (cu > 0) { const rx = lerp(820, 1180, (t - K[1] + .6) / 4 % 1); rig(c, rx, 560, 160, runP(t * 10), NP.you, { a: cu, glow: .5 }); G(c, rx + 180 + 40 * Math.sin(t * 3), 420, 30, col(NP.c), cu); }
    const tu = uu(t, K[3] - .6, .8); if (tu > 0) { for (let k = 0; k < 3; k++) nl(c, [[1360 + k * 90, 900], [1430 + k * 30, 620]], NP.a, 4, tu * .7); const hx = lerp(1360, 1540, uu(t, K[3] - .2, .8, EZ.io)); rig(c, hx, 880, 130, PZ.stand, NP.you, { a: tu, glow: .5 }); }
  }, ['together', 'chase', 'run', 'track'], .03],
]);
seq('intro_5', [
  [null, (c, t, T, K) => { // no crystals. no vision boards. just the model. let's get into it.
    const u1 = uu(t, 0, .3, EZ.back); nl(c, [[520, 520 - 90 * u1], [580, 460], [560, 620], [480, 620], [460, 460], [520, 520 - 90 * u1]], NP.d, 4, u1); if (t > K[0]) crossN(c, 520, 540, 100 * uu(t, K[0], .3), uu(t, K[0], .3), 12);
    const u2 = uu(t, K[0] + .4, .3, EZ.back); box(c, 960, 540, 260 * u2, 180 * u2, NP.b, 4, u2); for (let k = 0; k < 4; k++) G(c, 900 + (k % 2) * 120, 500 + Math.floor(k / 2) * 80, 16, col(NP.b), u2); if (t > K[1]) crossN(c, 960, 540, 120 * uu(t, K[1], .3), uu(t, K[1], .3), 12);
    const mu = uu(t, K[2] - .4, .6, EZ.back); if (mu > 0) sph2(c, 1400, 540, 120 * mu, T, NP.c, mu, 6); const zu = uu(t, K[3] - .3, .6, EZ.i); if (zu > 0) G(c, 1400, 540, 2000 * zu, col(NP.c), .2 * zu);
  }, ['crystals', 'boards', 'model', 'into'], .03],
]);

// ---------------- I. THE SPACE OF VARIANTS ----------------
seq('c1_1', [
  [null, (c, t, T, K) => { // picture the biggest library you can imagine: every shelf holds a version of your life
    aisle3(c, T, { z0: t * 200, a: uu(t, 0, .8) }); const su = uu(t, K[1] - .4, .6); if (su > 0) { G(c, 1240, 520, 200, col(NP.you), .12 * su); }
  }, ['library', 'shelf'], .03],
  [['the', 1], (c, t, T, K) => { // the job; didn't; the text at 2am; did not
    const P = [[400, 0], [800, 1], [1180, 2], [1560, 3]]; P.forEach(([x, k]) => { const u = uu(t, K[k] - .5, .5, EZ.back); if (u <= 0) return; box(c, x, 540, 300 * u, 380 * u, [NP.c, NP.a, NP.d, NP.b][k], 4, u); c.save(); c.globalAlpha *= u;
      if (k === 0) { box(c, x, 500, 120, 90, NP.c, 4, 1); nl(c, [[x - 20, 455], [x - 20, 440], [x + 20, 440], [x + 20, 455]], NP.c, 4, 1); rig(c, x - 70, 680, 150, PZ.cheer, NP.you, { glow: .4 }); } else if (k === 1) { houseN(c, x, 640, .8, 1, NP.a); rig(c, x + 80, 680, 130, PZ.shrug, NP.you, { glow: .4 }); } else if (k === 2) { phoneN(c, x, 530, .55, 1, NP.d); box(c, x, 480, 90, 40, NP.d, 3, 1); lab(c, '2AM', x, 640, 34, 1, 'w'); } else { phoneN(c, x, 560, .55, 1, NP.b); crossN(c, x, 500, 40, 1, 8); rig(c, x - 80, 700, 110, PZ.hips, NP.you, { glow: .4 }); } c.restore(); });
  }, ['job', "didn't", 'text', 'not'], .03],
]);
seq('c1_2', [
  [null, (c, t, T, K) => { // the space of variants: an information field holding every possible event
    note(c, 'SPACE OF VARIANTS', 960, 230, { size: 56, k: 'g', u: (t - K[0] + .8) * 1.2 }); const fu = uu(t, K[1] - .6, 1.2); for (let j = 0; j < 14; j++) for (let i = 0; i < 30; i++) { const x = 320 + i * 44, y = 340 + j * 40, f = Math.sin(T * 2 + i * .7 + j * 1.3); G(c, x, y, 6 + 3 * f, col([NP.a, NP.d, NP.c][(i + j) % 3]), fu * (.35 + .3 * f)); }
    const eu = uu(t, K[2] - .3, .5); if (eu > 0) { G(c, 320 + 17 * 44, 340 + 6 * 40, 60, col(NP.you), eu); nl(c, cpts(320 + 17 * 44, 340 + 6 * 40, 40, 30), NP.you, 3, eu); }
  }, ['space', 'field', 'event'], .03],
  ['past', (c, t, T, K) => { // past, present, future
    nl(c, [[300, 560], [1620, 560]], NP.e, 4, .8); ['PAST', 'PRESENT', 'FUTURE'].forEach((s, k) => { const u = uu(t, K[k] - .4, .4); const x = 520 + k * 440; box(c, x, 560, 380, 300, [NP.d, NP.you, NP.c][k], 4, u); note(c, s, x, 380, { size: 38, k: k === 1 ? 'g' : 'w', u: u * 2 }); for (let j = 0; j < 6; j++) G(c, x - 140 + j * 56, 560 + Math.sin(T * 2 + j + k) * 30, 10, col([NP.d, NP.you, NP.c][k]), u * .7); });
  }, ['past', 'present', 'future'], .03],
  ['all', (c, t, T, K) => { // all already written, the way a film is on the reel before anyone presses play
    for (const x of [460, 1460]) { nl(c, cpts(x, 400, 130, 60), NP.a, 5, 1); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + T * .5 * (uu(t, K[2] - .3, .4)); nl(c, [[x, 400], [x + Math.cos(an) * 120, 400 + Math.sin(an) * 120]], NP.a, 3, .6); } }
    filmN(c, 720, T * uu(t, K[2] - .3, .4), uu(t, K[0] - .5, .6), (x, y, k) => { rig(c, x, y + 70, 110, [PZ.wave, PZ.cheer, PZ.think, PZ.point, PZ.hips, PZ.shrug][(k + 12) % 6], NP.you, { glow: .3 }); }); const pu = uu(t, K[2] - .4, .4, EZ.back); if (pu > 0) { nl(c, cpts(960, 400, 70 * pu, 40), NP.c, 4, pu); nl(c, [[940, 370], [990, 400], [940, 430], [940, 370]], NP.c, 4, pu); }
  }, ['film', 'reel', 'play'], .03],
]);
seq('c1_3', [
  [null, (c, t, T, K) => { // similar versions line up into life lines: tracks where things tend to go a certain way
    const lu = uu(t, K[0] - 1.0, 1.6, EZ.io); const R = rng(4); for (let k = 0; k < 120; k++) { const tr = k % 6, sx = 300 + R() * 1320, sy = 260 + R() * 600, tx = 300 + (Math.floor(k / 6) / 20) * 1320, ty = 320 + tr * 100; G(c, lerp(sx, tx, lu), lerp(sy, ty, lu), 9, col([NP.c, NP.a, NP.d, NP.b, NP.you, NP.c][tr]), .85); }
    const tu = uu(t, K[1] - .3, .6); if (tu > 0) for (let k = 0; k < 6; k++) nl(c, [[300, 320 + k * 100], [1620, 320 + k * 100]], [NP.c, NP.a, NP.d, NP.b, NP.you, NP.c][k], 3, tu * .7);
  }, ['lines', 'tracks'], .03],
  [['on', 0], (c, t, T, K) => { // on one line money's always tight; on another, opportunities keep landing in your lap
    for (const [y, c0] of [[420, NP.d], [740, NP.c]]) nl(c, [[260, y], [1660, y]], c0, 4, .8); rig(c, 760, 420, 200, { ...PZ.slump, fac: 1 }, NP.you); const wu = uu(t, K[1] - .5, .6); if (wu > 0) { box(c, 900, 360, 90, 60, NP.d, 4, wu); for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; coin2(c, 900 + k * 10, 380 + ph * 120, 16, 0, wu * (1 - ph)); } }
    rig(c, 760, 740, 200, { ...PZ.cheer, fac: 1 }, NP.you); const ou = uu(t, K[3] - .5, .6); if (ou > 0) for (let k = 0; k < 6; k++) { const ph = (t * .4 + k / 6) % 1; const x = 720 + (k % 3) * 40; if (k % 2) coin2(c, x, lerp(480, 640, ph), 18, T * 3 + k, ou); else box(c, x + 60, lerp(480, 640, ph), 40, 34, NP.c, 3, ou); }
  }, ['money', 'tight', ['on', 1], 'opportunities', 'lap'], .03],
  ['same', (c, t, T, K) => { // same you. different track.
    nl(c, [[260, 860], [900, 860]], NP.d, 4, .8); nl(c, [[1020, 860], [1660, 860]], NP.c, 4, .8); rig(c, 580, 860, 400, PZ.standS, NP.you); rig(c, 1340, 860, 400, { ...PZ.standS, fac: -1 }, NP.you); nl(c, [[960, 220], [960, 900]], NP.e, 2, .4);
    const du = uu(t, K[0] - .3, .5); if (du > 0) { G(c, 580, 860, 260, col(NP.d), .15 * du); G(c, 1340, 860, 260, col(NP.c), .15 * du); }
  }, ['different'], .04],
]);
seq('c1_4', [
  [null, (c, t, T, K) => { // what decides which track you're on? according to Zeland: you.
    trackField(c, T, { n: 7, VP: [960, 360] }); rig(c, 960, 1000, 200, PZ.think, NP.you); const qu = uu(t, K[0] - .3, .4, EZ.back); if (qu > 0) qN(c, 960, 640, 60 * qu, qu); const yu = uu(t, K[1] - .3, .5); if (yu > 0) { G(c, 960, 900, 300, col(NP.you), .2 * yu); }
  }, ['decides', 'you'], .04],
  [['your', 0], (c, t, T, K) => { // your thoughts, your attitude, the way you react: they work like a signal
    rig(c, 960, 900, 380, PZ.standS, NP.you); const H = [960, 480]; const I = [(x, y) => thinkBub(c, x, y, 50, NP.c, 1), (x, y) => { nl(c, cpts(x, y, 40, 40), NP.a, 4, 1); nl(c, quadPts([x - 20, y + 10], [x, y + 26], [x + 20, y + 10]), NP.a, 4, 1); G(c, x - 14, y - 10, 6, col(NP.a), 1); G(c, x + 14, y - 10, 6, col(NP.a), 1); }, (x, y) => bolt(c, [x - 30, y - 40], [x + 30, y + 40], Math.floor(T * 6), NP.c, 4, 1)];
    [[560, 380], [960, 260], [1360, 380]].forEach(([x, y], k) => { const u = uu(t, K[k] - .4, .4, EZ.back); if (u > 0) { c.save(); c.globalAlpha *= u; I[k](x, y); c.restore(); } }); const su = uu(t, K[3] - .5, .6); if (su > 0) signalRings(c, H[0], H[1], T, NP.c, su, 5, 600);
  }, ['thoughts', 'attitude', 'react', 'signal'], .03],
  [['and', 0], (c, t, T, K) => { // whatever your signal is tuned to, that version lights up and becomes your physical reality
    trackField(c, T, { n: 7, VP: [960, 360], hi: uu(t, K[1] - .4, .3) > 0 ? 5 : -1 }); dialN(c, 360, 860, 120, lerp(.2, .75, uu(t, K[0] - 1, 1.2, EZ.io)), 1);
    const ru = uu(t, K[2] - .5, 1.2, EZ.o); if (ru > 0) { const x = trackX(5, 7, 640); houseN(c, x, 640, .9 * ru, ru, NP.you); treeN(c, x + 120, 640, .3, T, NP.c, ru, 6, 5); G(c, x, 560, 200, col(NP.you), .2 * ru); }
  }, ['tuned', 'lights', 'reality'], .03],
]);
seq('c1_5', [
  [null, (c, t, T, K) => { // you don't build the better life from scratch: it already exists
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const bu = uu(t, 0, 2.2); for (let k = 0; k < 6; k++) if (k / 6 < bu) box(c, 560 + (k % 3) * 70, 860 - Math.floor(k / 3) * 44, 64, 40, NP.e, 3, 1); rig(c, 400, 880, 300, { ...PZ.pushS, fac: 1 }, NP.you); const xu = uu(t, K[1] - .3, .3, EZ.back); if (xu > 0) crossN(c, 620, 780, 100 * xu, xu, 12);
    const eu = uu(t, K[2] - .5, .8, EZ.o); if (eu > 0) { mirrorN(c, 1260, 600, 360, 520, T, eu, NP.c, () => { houseN(c, 1260, 820, 1.2, 1, NP.c); sunN2(c, 1340, 520, 30, T, 1); }); }
  }, ['build', 'scratch', 'exists'], .04],
  ['your', (c, t, T, K) => { // your job is to select it: to move across to the track where it's already true
    trackField(c, T, { n: 7, VP: [960, 360], hi: 5 }); const su = uu(t, K[0] - .4, .4, EZ.back); if (su > 0) { const x = trackX(5, 7, 720); nl(c, cpts(x, 720, 50 * su, 30), NP.you, 4, su); }
    const mu = uu(t, K[1] - .2, 1.4, EZ.io); const x = lerp(trackX(3, 7, 980), trackX(5, 7, 980), mu); rig(c, x, 990 - Math.sin(Math.PI * mu) * 60, 160, mu > 0 && mu < 1 ? PZ.cheer : PZ.stand, NP.you); const tu = uu(t, K[2] - .3, .5); if (tu > 0) G(c, trackX(5, 7, 900), 900, 300, col(NP.you), .2 * tu);
  }, ['select', 'move', 'true'], .03],
  ["that's", (c, t, T, K) => { // that's what Transurfing means: surfing across the variants
    trackField(c, T, { n: 9, VP: [960, 420], a: .5 }); waveLine(c, 260, 1660, 620, 50, T, NP.c, 1); const x = 400 + ((t * 160) % 1100), y = 620 + 50 * Math.sin(x * .008 + T * 1.6) + 15 * Math.sin(x * .021 - T * 2.3) - 20; surfN(c, x, y, 1.1, T, 1); note(c, 'TRANSURFING', 960, 260, { size: 50, k: 'g', u: (t - K[0] + .3) * 1.3 });
  }, ['transurfing', 'surfing', 'variants'], .03],
]);
seq('c1_6', [
  [null, (c, t, T, K) => { // why isn't everyone picking the good track? most of us are pushing ourselves off it. the main way has a name.
    trackField(c, T, { n: 7, VP: [960, 360], hi: 3 }); for (let k = 0; k < 5; k++) { const tr = [1, 2, 4, 5, 3][k], pu = uu(t, K[1] - .5 + k * .1, 1.2, EZ.io); const x0 = trackX(3, 7, 900), x1 = trackX(tr, 7, 900); rig(c, lerp(x0, x1, tr === 3 ? 0 : pu) + (k - 2) * 20, 900 + (k % 2) * 40, 120, tr === 3 ? PZ.stand : { ...PZ.pushS, fac: x1 > x0 ? -1 : 1 }, [NP.c, NP.a, NP.d, NP.b, NP.you][k], { glow: .5 }); }
    const nu = uu(t, K[3] - .4, .5, EZ.back); if (nu > 0) { box(c, 960, 260, 360 * nu, 90 * nu, NRED, 4, nu); qN(c, 960, 260, 50 * nu, nu); }
  }, ['picking', 'pushing', 'off', 'name'], .03],
]);
