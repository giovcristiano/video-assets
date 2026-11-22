// VIDEO 3 NEON 2 — part 2: VI. The Shadow, VII. The Dress, VIII. The Body, IX. The Inside
const DWG = ['255,255,255', '255,196,70'], DBB = ['60,110,255', '40,40,60'];
function pipette(c, x, y, s, a = 1) { nl(c, [[x, y], [x + 60 * s, y - 60 * s]], WHT, 8, a); nl(c, [[x + 60 * s, y - 60 * s], [x + 100 * s, y - 100 * s]], NP.a, 14, a); G(c, x, y, 14, '255,255,255', a); }
function handTop(c, x, y, s, c0 = NP.a, a = 1, grip = 0) { use('handTop'); nl(c, cr([[x - 50 * s, y + 120 * s], [x - 60 * s, y], [x - 40 * s, y - 40 * s], [x + 40 * s, y - 40 * s], [x + 60 * s, y], [x + 50 * s, y + 120 * s]], 6), c0, 5, a); for (let k = 0; k < 4; k++) { const fx = x - 36 * s + k * 24 * s, L = (60 + (k === 1 || k === 2 ? 20 : 0)) * s * (1 - grip * .7); nl(c, [[fx, y - 40 * s], [fx, y - 40 * s - L]], c0, 5, a); } nl(c, [[x + 60 * s, y], [x + 100 * s, y - 50 * s * (1 - grip * .5)]], c0, 5, a); }
function waveSig(c, x0, x1, y, T, kind, c0, a = 1) { const P0 = []; for (let x = x0; x <= x1; x += 4) { const u = (x - x0) / (x1 - x0), env = Math.sin(Math.PI * u); P0.push([x, y + env * 40 * (kind === 0 ? Math.sin(x * .06 + T * 6) : kind === 1 ? Math.sign(Math.sin(x * .04 + T * 5)) * .8 : Math.sin(x * .09 + T * 4) * Math.sin(x * .02))]); } nl(c, P0, c0, 4, a); }
function painMeter(c, x, y, v, a = 1, H = 360) { use('painMeter'); box(c, x, y, 60, H, NP.e, 4, a); const h = (H - 20) * cl(v); nl(c, [[x, y + H / 2 - 10], [x, y + H / 2 - 10 - h]], v > .6 ? NRED : v > .3 ? NP.c : NP.a, 34, a); for (let k = 1; k < 5; k++) nl(c, [[x + 34, y + H / 2 - k * H / 5], [x + 50, y + H / 2 - k * H / 5]], NP.e, 3, a * .7); }

// ---------------- VI. THE SHADOW ----------------
seq('e6_1', [
  [null, (c, t, T) => { // here's where you can feel it
    box(c, 960, 640, 900, 60, NP.e, 4); const p = uu(t, .5, 1.4, EZ.o); handTop(c, 960, lerp(380, 560, p), 1.3, NP.you, 1); if (p >= 1) { shock(c, t, 1.9, 960, 600, NP.c, 300, .8, .8, .3); emit(c, T, { x: 960, y: 610, sp: 200, spread: 1.4, n: 14, life: .8, r: 6, c0: NP.c }); }
  }, [], .05],
  [['in', 0], (c, t, T, K) => { // 1995: Edward Adelson draws a checkerboard with a cylinder's shadow
    note(c, '1995', 320, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'EDWARD ADELSON', 1520, 240, { size: 42, k: 'w', u: (t - K[0]) * 1.3 }); note(c, 'MIT', 1520, 296, { size: 32, u: (t - K[1]) * 1.3 });
    const du = uu(t, K[2] - .4, 1.4, EZ.o); checkerN(c, 960, 560, 92, T, du, false, uu(t, K[3] - .3, .8) > .5); if (t > K[3] - .5) { const cu = uu(t, K[3] - .5, .8, EZ.o); nl(c, cpts(1230, 420, 80, 50, 26), NP.a, 5, cu); nl(c, [[1150, 420], [1150, 600]], NP.a, 5, cu); nl(c, [[1310, 420], [1310, 600]], NP.a, 5, cu); nl(c, circlePts(1230, 600, 80, 40, 0, Math.PI, 26), NP.a, 5, cu); }
  }, ['edward', 'mit', 'checkerboard', 'shadow'], .03],
  ['two', (c, t, T, K) => { // two marked squares: one dark, one in shadow looks lighter. identical.
    checkerN(c, 960, 520, 92, T, 1, true, true); const bu = uu(t, K[0] - .3, 1.2, EZ.io); if (bu > 0) { const A = [960 - 92, 520 - 92 + 20], B = [960 + 92, 520 + 20]; c.save(); c.beginPath(); c.rect(A[0] - 30, A[1] - 40, 60, 60); c.rect(B[0] - 30, B[1] - 40, 60, 60); c.restore(); nl(c, [A, [A[0], A[1] - 300 * bu], [B[0], A[1] - 300 * bu], B], NP.you, 4, bu); }
    note(c, 'SAME SHADE', 960, 900, { size: 46, k: 'g', u: (t - K[0]) * 1.3 });
  }, ['exactly'], .04],
]);
seq('e6_2', [
  [null, (c, t, T) => { // check it with a colour picker
    checkerN(c, 760, 520, 80, T, 1, true, true); const A = [760 - 80, 520 - 80 + 20], B = [760 + 80, 520 + 20], p = kf(t, [[0, [1400, 300]], [.8, A], [1.6, A], [2.4, B], [4, B]], EZ.io); pipette(c, p[0], p[1], 1, 1);
    const v = 70 * 70 / 190; const sw = (y, u) => { if (u <= 0) return; solid(c, () => { c.globalAlpha *= u; c.fillStyle = `rgb(${v * .55},${v * .75},${v})`; c.fillRect(1320, y, 220, 90); }); box(c, 1430, y + 45, 220, 90, NP.a, 4, u); };
    sw(380, uu(t, 1.2, .3)); sw(520, uu(t, 2.8, .3)); lab(c, '=', 1600, 520, 90, uu(t, 3.1, .3), 'g');
  }, [], .04],
  [['and', 0], (c, t, T) => { // knowing doesn't help
    checkerN(c, 960, 520, 92, T, 1, true, true); for (const [x, y] of [[960 - 92, 520 - 92 + 20], [960 + 92, 520 + 20]]) nl(c, cpts(x, y - 20, 60 + 6 * Math.sin(T * 4), 40), NP.you, 3, .8);
  }, [], .04],
  ['your', (c, t, T, K) => { // the brain decides there's a shadow, corrects for it, and hands you the corrected version
    checkerN(c, 560, 540, 64, T, 1, true, true); brainN(c, 960, 360, .55, T, 1, NP.b); arrowN(c, [760, 520], [880, 440], NP.c, 4, 1, 16);
    const su = uu(t, K[0] - .3, .5); if (su > 0) { nl(c, cpts(620, 560, 110, 40, 70), NP.d, 3, su); } const cu = uu(t, K[1] - .3, .5); if (cu > 0) gearN(c, 960, 520, 50, T * 1.5, NP.c, cu, 9);
    const hu = uu(t, K[2] - .3, .6); if (hu > 0) { arrowN(c, [1040, 440], [1180, 520], NP.c, 4, hu, 16); box(c, 1380, 540, 340, 340, NP.you, 5, hu); c.save(); c.globalAlpha *= hu; checkerN(c, 1380, 540, 64, T, 1, true, false); c.restore(); }
  }, ['shadow', 'corrected', 'handed'], .04],
  [['you', 2], (c, t, T) => { // you don't get to see the raw data. ever.
    for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) lab(c, hash2(i + Math.floor(T * 6), j) < .5 ? '1' : '0', 700 + i * 46, 340 + j * 50, 30, .4, 'c'); box(c, 960, 520, 620, 480, NP.e, 5); padlockN(c, 960, 520, 1.3, 0, 1, NP.you);
  }, [], .04],
]);
seq('e6_3', [
  [null, (c, t, T) => { // a hollow mask
    const sx = Math.cos(t * .9); c.save(); c.translate(960, 520); c.scale(Math.max(.08, Math.abs(sx)), 1); c.translate(-960, -520); maskN(c, 960, 520, 2.4, sx < 0, 1, NP.c); c.restore();
  }, [], .04],
  ['turn', (c, t, T, K) => { // turn it round: it pops outward
    const r = uu(t, 0, 1.6, EZ.io), sx = Math.cos(r * Math.PI); c.save(); c.translate(960, 520); c.scale(Math.max(.08, Math.abs(sx)), 1); c.translate(-960, -520); maskN(c, 960, 520, 2.4, t < K[0] - .2 && sx < 0, 1, sx < 0 && t < K[0] ? NP.d : NP.c); c.restore(); if (t > K[0] - .2) shock(c, t, K[0] - .1, 960, 520, NP.c, 300, .6);
  }, ['pops'], .04],
  [['you', 0], (c, t, T) => { // a normal face, nose pointing at you
    maskN(c, 960, 520, 2.4, false, 1, NP.c); arrowN(c, [960, 560], [960 + 6 * Math.sin(T * 3), 820], NP.you, 6, uu(t, .5, .5), 26);
  }, [], .04],
  [['your', 0], (c, t, T, K) => { // millions of faces, all sticking out: so it overrules your eyes
    for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) { const st = (i + j * 12) * .02, u = uu(t, st, .3); maskN(c, 330 + i * 115, 230 + j * 110, .38, false, u * .6, [NP.c, NP.a, NP.b][(i + j) % 3]); }
    const ou = uu(t, K[0] - .3, .4, EZ.back); if (ou > 0) { eyeN(c, 960, 540, 1.2, T, { a: ou }); crossN(c, 960, 540, 160 * lerp(1.6, 1, ou), cl(ou * 2), 22); }
  }, ['overrules'], .03],
]);
seq('e6_4', [
  [null, (c, t, T) => { // sound works the same way
    speakerN(c, 760, 520, 1.6, 1); for (let k = 0; k < 4; k++) { const ph = (t * .9 + k / 4) % 1; nl(c, circlePts(860, 520, 60 + ph * 400, 30, -.6, .6), NP.a, 4, 1 - ph); }
  }, [], .05],
  [['in', 0], (c, t, T, K) => { // 1976: Harry McGurk: audio of one syllable over lips saying another
    note(c, '1976', 320, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'HARRY McGURK', 1520, 240, { size: 44, k: 'w', u: (t - K[0]) * 1.3 }); box(c, 700, 540, 460, 320, NP.a, 5); lipsN(c, 700, 560, 1.4, .5 + .5 * Math.sin(T * 9), 1, NP.b);
    speakerN(c, 1280, 480, 1.1, uu(t, K[1] - .3, .4)); waveSig(c, 1160, 1540, 700, T, 0, NP.c, uu(t, K[1] - .3, .4)); waveSig(c, 480, 920, 800, T, 1, NP.b, uu(t, K[2] - .3, .4));
  }, ['harry', 'recording', 'lips'], .03],
  [['people', 1], (c, t, T) => { // people heard a third sound, on neither
    waveSig(c, 300, 700, 380, T, 0, NP.c, .6); waveSig(c, 300, 700, 700, T, 1, NP.b, .6); arrowN(c, [740, 380], [960, 520], NP.e, 3, .6, 16); arrowN(c, [740, 700], [960, 560], NP.e, 3, .6, 16); headT(c, 1180, 700, 2.4, col(NP.you), 5, 1);
    const u = uu(t, .5, .6); nl(c, cpts(1420, 360, 140 * u, 40, 90 * u), NP.you, 3, u); waveSig(c, 1310, 1530, 360, T, 2, NP.you, u);
  }, [], .04],
  ['shut', (c, t, T, K) => { // shut your eyes and it changes back: hearing depends on seeing
    const cl2 = uu(t, .2, .5); eyeN(c, 640, 460, 1.0, T, { open: 1 - cl2 }); headT(c, 1180, 700, 2.4, col(NP.you), 5, 1); nl(c, cpts(1420, 360, 140, 40, 90), NP.you, 3, 1); waveSig(c, 1310, 1530, 360, T, cl2 > .5 ? 0 : 2, cl2 > .5 ? NP.c : NP.you, 1);
    if (t > K[0] - .3) { const o = uu(t, K[0] - .3, .4); eyeN(c, 640, 460, 1.0, T, { open: o, a: o }); arrowN(c, [760, 460], [1080, 400], NP.c, 4, o, 18); }
  }, ['what'], .04],
]);

// ---------------- VII. THE DRESS ----------------
seq('e7_1', [
  [null, (c, t, T) => { // February 2015: a photo of a dress
    note(c, 'FEBRUARY 2015', 960, 236, { size: 58, k: 'g', u: (t - .2) * 1.3 }); phoneFrame(c, 960, 600, 1.3, 1); const fl = (Math.sin(T * 2.2) + 1) / 2; dressN(c, 960, 620, .9, fl > .5 ? DWG[0] : DBB[0], fl > .5 ? DWG[1] : DBB[1], 1);
  }, [], .04],
  ['it', (c, t, T) => { // millions of people, all at once
    const R = rng(5); for (let k = 0; k < 120; k++) { const st = R() * 2.5, x = 220 + R() * 1480, y = 240 + R() * 620, u = uu(t, st, .3, EZ.back), w = R() < .5; if (u > 0) { phoneFrame(c, x, y, .16 * u, .8); dressN(c, x, y + 4, .06 * u, w ? DWG[0] : DBB[0], w ? DWG[1] : DBB[1], .9); } }
  }, [], .03],
  ['some', (c, t, T, K) => { // some saw white and gold; others blue and black
    nl(c, [[960, 220], [960, 880]], NP.e, 3, .6); const u1 = uu(t, .1, .5), u2 = uu(t, K[0] - .3, .5); dressN(c, 560, 560, 1.3, DWG[0], DWG[1], u1); dressN(c, 1360, 560, 1.3, DBB[0], DBB[1], u2);
    crowd(c, 560, 900, 6, 90, 110, NP.c, u1); crowd(c, 1360, 900, 6, 90, 110, NP.a, u2);
  }, ['others'], .04],
  [['and', 2], (c, t, T) => { // neither side could understand the other
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 700, 880, 380, { ...PZ.shrug, hd: .15 }, NP.you); rig(c, 1220, 880, 380, { ...PZ.hips }, NP.a); dressN(c, 520, 420, .5, DWG[0], DWG[1], 1); dressN(c, 1400, 420, .5, DBB[0], DBB[1], 1);
    for (let k = 0; k < 3; k++) bolt(c, [780, 520 + k * 20], [1140, 520 + k * 20], Math.floor(T * 8) + k, k % 2 ? NP.c : NP.b, 2, .5);
  }, [], .04],
]);
function phoneFrame(c, x, y, s, a = 1) { use('phoneFrame'); box(c, x, y, 300 * s, 520 * s, NP.e, Math.max(1.5, 5 * s), a); nl(c, [[x - 30 * s, y + 230 * s], [x + 30 * s, y + 230 * s]], NP.e, Math.max(1, 4 * s), a); }
seq('e7_2', [
  [null, (c, t, T) => { // it's blue and black
    dressN(c, 960, 560, 1.6, DBB[0], DBB[1], 1); checkN(c, 1300, 360, .3, uu(t, .6, .3));
  }, [], .04],
  ['but', (c, t, T) => { // overexposed: no way to tell the light
    phoneFrame(c, 760, 560, 1.4, 1); dressN(c, 760, 580, 1, DWG[0], DBB[0], .7); lit(c, () => { c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(560, 230, 400, 680); }); const sw = Math.sin(T * 3) > 0;
    if (sw) sunN2(c, 1360, 440, 60, T, 1); else bulbN(c, 1360, 480, 1.4, 1, NP.c); qN(c, 1360, 720, 90, 1);
  }, [], .04],
  [['and', 1], (c, t, T, K) => { // it can't give you a colour without deciding the lighting: so it guessed, silently, first
    box(c, 560, 540, 260, 160, NP.d, 5); sunN2(c, 520, 540, 30, T, .8); bulbN(c, 620, 560, .6, .8, NP.c); arrowN(c, [700, 540], [880, 540], NP.c, 4, 1, 18); box(c, 1040, 540, 260, 160, NP.a, 5); dressN(c, 1040, 560, .4, DWG[0], DWG[1], uu(t, K[0] - .2, .4));
    const gu = uu(t, K[0] - .3, .4); if (gu > 0) coinN(c, 560, 380, 50, T * 2, gu); const au = uu(t, K[1] - .3, .6); bulbN(c, 1480, 520, 1.2, au, NP.you); if (au > 0) G(c, 1480, 480, 160, col(NP.you), .4 * au);
  }, ['guessed', 'aware'], .04],
]);
seq('e7_3', [
  [null, (c, t, T, K) => { // assumed shadow -> removed blue -> white and gold
    lit(c, () => { c.fillStyle = 'rgba(80,120,255,.12)'; c.fillRect(260, 220, 600, 660); }); dressN(c, 560, 560, 1.2, DBB[0], DWG[1], 1); const ru = uu(t, K[0] - .3, .6); arrowN(c, [900, 560], [1060, 560], NP.c, 5, ru, 20); if (ru > 0) { lab(c, '−', 980, 500, 90, ru, 'c'); }
    const wu = uu(t, K[1] - .3, .6); dressN(c, 1360, 560, 1.2, DWG[0], DWG[1], wu);
  }, ['bluish', 'white'], .04],
  [['if', 1], (c, t, T, K) => { // assumed warm indoor light -> removed yellow -> blue and black
    lit(c, () => { c.fillStyle = 'rgba(255,190,80,.12)'; c.fillRect(260, 220, 600, 660); }); bulbN(c, 560, 260, 1.0, 1, NP.c); dressN(c, 560, 600, 1.1, DWG[0], DWG[1], 1); const ru = uu(t, K[0] - .3, .6); arrowN(c, [900, 560], [1060, 560], NP.c, 5, ru, 20); if (ru > 0) lab(c, '−', 980, 500, 90, ru, 'g');
    const bu = uu(t, K[1] - .3, .6); dressN(c, 1360, 560, 1.2, DBB[0], DBB[1], bu);
  }, ['yellow', 'blue'], .04],
  [['same', 0], (c, t, T) => { // same photo, same pixels, two guesses
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) pixT(c, 840 + i * 48, 330 + j * 48, 40, (i + j) % 3 ? '80,110,200' : '200,180,120', .8); for (const [x, d] of [[520, 0], [1400, 1]]) { arrowN(c, [x < 960 ? 820 : 1100, 450], [x < 960 ? 640 : 1280, 520], NP.e, 3, .7, 14); brainN(c, x, 560, .45, T, 1, NP.b); dressN(c, x, 860, .55, d ? DBB[0] : DWG[0], d ? DBB[1] : DWG[1], uu(t, .6 + d * .5, .4)); }
  }, [], .04],
]);
seq('e7_4', [
  [null, (c, t, T) => { // the guess wasn't random
    coinN(c, 960, 520, 140, T * 2, 1 - uu(t, 1.0, .4)); crossN(c, 960, 520, 160, uu(t, 1.0, .3), 22);
  }, [], .04],
  ['study', (c, t, T, K) => { // 13,000+ people: early risers more likely white and gold
    note(c, '13,000+ PEOPLE', 960, 236, { size: 52, k: 'g', u: (t - .2) * 1.3 }); const R = rng(3); for (let k = 0; k < 60; k++) G(c, 300 + R() * 1320, 300 + R() * 120, 8, col(NP.e), .5 * (1 - uu(t, K[0] - .3, .6)));
    const eu = uu(t, K[0] - .3, .6); if (eu > 0) { sunN2(c, 460, 400, 50, T, eu); rig(c, 600, 860, 320, { ...PZ.cheer }, NP.you, { a: eu }); dressN(c, 860, 620, .7, DWG[0], DWG[1], eu); }
    const nu = uu(t, K[1] - .3, .6); if (nu > 0) { moonN(c, 1180, 400, 50, nu); birdN(c, 1300, 420, .8, T, nu, NP.a); dressN(c, 1460, 620, .7, DBB[0], DBB[1], nu); }
  }, ['early', 'night'], .03],
  [['your', 0], (c, t, T, K) => { // your own history tuned your forecast; nobody chose, nobody could switch
    nl(c, [[300, 840], [1620, 840]], NP.e, 3, .6); for (let k = 0; k < 9; k++) { const x = 360 + k * 150; if (k % 2) sunN2(c, x, 800, 14, T, .7); else moonN(c, x, 800, 14, .7); } dialN(c, 960, 560, 200, .3 + .15 * Math.sin(T * .7), 1);
    const lu = uu(t, K[0] - .3, .5); if (lu > 0) padlockN(c, 1260, 460, .7, 0, lu, NP.you);
  }, [['nobody', 0]], .04],
]);

// ---------------- VIII. THE BODY ----------------
seq('e8_1', [
  [null, (c, t, T) => { // surely you know your own body
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 960, 880, 440, { ...PZ.standS, sr: 1.2, er: 1.4, sl: 1.1, el: 1.5, hd: .4 }, NP.you);
  }, [], .05],
  [['in', 0], (c, t, T, K) => { // 1998, Pittsburgh: two researchers test it
    note(c, '1998', 320, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'PITTSBURGH', 1560, 240, { size: 44, u: (t - K[0]) * 1.3 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
    rig(c, 760, 880, 360, { ...PZ.standS, fac: 1, sr: .5, er: 1.7 }, NP.a); rig(c, 1160, 880, 360, { ...PZ.standS, fac: -1 }, NP.d); for (let k = 0; k < 2; k++) brushN(c, 900 + k * 120, 600, -.5 + k, .6, uu(t, 1.4 + k * .3, .4), NP.c);
  }, ['pittsburgh'], .03],
  [['a', 0], (c, t, T, K) => { // one hand hidden behind a screen, a rubber hand in front (top view)
    box(c, 960, 560, 1000, 520, NP.e, 4); const sc = uu(t, .3, .6, EZ.o); nl(c, [[760, 300], [760, 300 + 520 * sc]], NP.a, 10, 1); handTop(c, 540, 600, 1.4, NP.you, 1); handTop(c, 1240, 600, 1.4, NP.you, 1); const ru = uu(t, K[0] - .3, .7, EZ.back); handTop(c, 960, 600, 1.4, NP.d, ru);
    G(c, 400, 840, 20, col(NP.you), 1); note(c, 'RUBBER', 960, 900, { size: 36, u: (t - K[0]) * 1.4 });
  }, ['rubber'], .04],
  ['then', (c, t, T) => { // both stroked in perfect time
    box(c, 960, 560, 1000, 520, NP.e, 4); nl(c, [[760, 300], [760, 820]], NP.a, 10, 1); handTop(c, 540, 600, 1.4, NP.you, 1); handTop(c, 1240, 600, 1.4, NP.you, 1); handTop(c, 960, 600, 1.4, NP.d, 1);
    const s = Math.sin(t * 4) * 70; brushN(c, 540 + s, 520, -.7, .7, 1, NP.c); brushN(c, 960 + s, 520, -.7, .7, 1, NP.c); for (const x of [540, 960]) G(c, x + s, 560, 30, col(NP.c), .5);
  }, [], .03],
]);
seq('e8_2', [
  [null, (c, t, T, K) => { // the touch is felt in the rubber hand; it starts to feel like theirs
    box(c, 960, 560, 1000, 520, NP.e, 4); nl(c, [[760, 300], [760, 820]], NP.a, 10, 1); handTop(c, 540, 600, 1.4, NP.you, 1); const ow = uu(t, .6, 3, EZ.io); handTop(c, 960, 600, 1.4, mixV(NP.d.split(',').map(Number), NP.you.split(',').map(Number), ow).map(Math.round).join(','), 1);
    G(c, 960, 600, 260, col(NP.you), .35 * ow); const s = Math.sin(t * 4) * 70; brushN(c, 540 + s, 520, -.7, .7, 1, NP.c); brushN(c, 960 + s, 520, -.7, .7, 1, NP.c);
  }, [], .03],
  ['threaten', (c, t, T, K) => { // threaten it: the body reacts
    box(c, 960, 560, 1000, 520, NP.e, 4); handTop(c, 960, 640, 1.4, NP.you, 1); const hu = uu(t, .2, .8, EZ.i); c.save(); c.translate(960, lerp(160, 440, hu)); nl(c, [[-20, -140], [-20, 0], [20, 0], [20, -140]], NP.e, 6, 1); box(c, 0, 20, 160, 60, NRED, 6, 1); c.restore(); if (hu >= 1) shock(c, t, 1.0, 960, 480, NRED, 300, .6);
    ecgN(c, 1180, 1660, 300, T * (1 + 2 * uu(t, 1.0, .3)), NRED, 1, 1.6); rig(c, 300, 900, 300, t > 1.0 ? PZ.shock : PZ.stand, NP.you);
  }, [], .04],
  ['sight', (c, t, T, K) => { // sight + touch timing -> the brain moves the edge of your body
    eyeN(c, 420, 360, .6, T); brushN(c, 420, 640, -.5, .7, 1, NP.c); arrowN(c, [560, 380], [820, 460], NP.e, 3, .8, 14); arrowN(c, [520, 640], [820, 540], NP.e, 3, .8, 14); brainN(c, 960, 500, .5, T, 1, NP.b);
    const u = uu(t, K[0] - .3, 1.6, EZ.io); const J = rig(c, 1400, 880, 360, { ...PZ.standS, sr: 1.4, er: .2 }, NP.you, { a: .7 }); nl(c, cpts(J.hR[0] + 80 * u, J.hR[1], 60 + 40 * u, 30), NP.c, 3, .8); handTop(c, J.hR[0] + 160 * u, J.hR[1] + 10, .5, NP.d, u);
  }, ['updates'], .04],
]);
seq('e8_3', [
  [null, (c, t, T) => { // a lost limb that is still felt
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const fu = uu(t, .2, 1.6, EZ.io), J = rig(c, 960, 880, 440, { ...PZ.stand, sr: .9, er: .3 }, NP.you, { a: 1, hide: ['aR'] });
    const ph = .55 + .45 * Math.sin(T * 2); don(c, cr([J.aR[0], J.aR[1], J.aR[2]], 6), fu, NP.c, 4, .7 * ph); G(c, J.aR[2][0], J.aR[2][1], 50, col(NP.c), .45 * ph * fu); for (let k = 0; k < 5; k++) { const u = (t * .5 + k / 5) % 1; G(c, lerp(J.aR[0][0], J.aR[2][0], u), lerp(J.aR[0][1], J.aR[2][1], u), 8, col(NP.c), .8 * fu * Math.sin(Math.PI * u)); }
  }, [], .04],
  [['a', 1], (c, t, T, K) => { // it can itch, clench, hurt
    const J = rig(c, 900, 880, 440, { ...PZ.stand, sr: .9, er: .3 }, NP.you, { a: 1, hide: ['aR'] }); nl(c, [J.aR[0], J.aR[1], J.aR[2]], NP.c, 3, .6 + .2 * Math.sin(T * 2));
    const h = J.aR[2]; emit(c, T, { x: h[0], y: h[1], sp: 60, spread: TAU, n: 14, life: .6, r: 5, c0: NP.c, a: uu(t, .1, .3) * (1 - uu(t, K[0], .3)) }); if (t > K[0] - .2) handTop(c, h[0] + 30, h[1] + 30, .5, NP.c, 1 - uu(t, K[1], .3), 1);
    if (t > K[1] - .2) { for (let k = 0; k < 3; k++) bolt(c, [h[0] + 20, h[1] - 60], [h[0] + 100, h[1] + 40 - k * 40], Math.floor(T * 10) + k, NRED, 3, .9); G(c, h[0], h[1], 80, col(NRED), .5); }
  }, ['clench', 'hurt'], .04],
  [['the', 1], (c, t, T, K) => { // the brain's body model keeps predicting a hand; nothing comes back to correct it
    brainN(c, 760, 500, 1.1, T, 1, NP.b); rig(c, 760, 600, 220, { ...PZ.stand, sr: .9, er: .3 }, NP.c, { wire: 1 }); G(c, 830, 520, 30, col(NP.c), .6 + .4 * Math.sin(T * 5));
    const P0 = [[1500, 760], [1200, 700], [900, 560]]; nl(c, P0, NP.e, 3, .5); crossN(c, 1350, 730, 50, uu(t, K[0] - .3, .3), 10); flowP(c, P0.slice().reverse(), T, 3, NP.b, .5, 7, .8);
  }, ['no'], .04],
]);
seq('e8_4', [
  [null, (c, t, T, K) => { // V. S. Ramachandran, the 1990s
    note(c, '1990s', 320, 240, { size: 62, k: 'g', u: (t - .3) * 1.5 }); note(c, 'V. S. RAMACHANDRAN', 1440, 300, { size: 44, k: 'w', u: (t - K[0]) * 1.2 }); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 1100, 880, 400, { ...PZ.standS, fac: -1, sr: .5, er: 1.8 }, NP.a);
  }, ['s'], .04],
  [['he', 0], (c, t, T, K) => { // a mirror reflects the remaining hand so the missing one looks back
    box(c, 960, 560, 900, 420, NP.e, 4); nl(c, [[960, 350], [960, 770]], WHT, 6, 1); G(c, 960, 560, 200, '255,255,255', .12); handTop(c, 1180, 620, 1.2, NP.you, 1); const ru = uu(t, K[0] - .3, .8); c.save(); c.translate(1920, 0); c.scale(-1, 1); handTop(c, 1180, 620, 1.2, NP.c, ru * .8); c.restore();
    note(c, 'MIRROR', 960, 300, { size: 36, u: (t - .2) * 1.4 });
  }, ['missing'], .04],
  [['for', 0], (c, t, T, K) => { // watching it open lets the phantom unclench
    box(c, 960, 560, 900, 420, NP.e, 4); nl(c, [[960, 350], [960, 770]], WHT, 6, 1); const op = uu(t, .6, 1.4, EZ.io); handTop(c, 1180, 620, 1.2, NP.you, 1, 1 - op); c.save(); c.translate(1920, 0); c.scale(-1, 1); handTop(c, 1180, 620, 1.2, op > .8 ? NP.c : NRED, .8, 1 - op); c.restore();
    if (op > .8) shock(c, t, 2.0, 740, 600, NP.c, 200, .8);
  }, [], .04],
  [['he', 1], (c, t, T) => { // pain eased by updating a prediction
    painMeter(c, 600, 540, lerp(.85, .2, uu(t, .3, 2, EZ.io)), 1); brainN(c, 1200, 480, .7, T, 1, NP.b); checkN(c, 1200, 760, .3, uu(t, 1.6, .3));
  }, [], .05],
]);

// ---------------- IX. THE INSIDE ----------------
seq('e9_1', [
  [null, (c, t, T, K) => { // the outside world... and a second job: running your body
    const iu = uu(t, K[0] - .3, 1.2, EZ.io); const J = rig(c, 960, 880, 440, PZ.stand, NP.you, { a: 1 }); for (let k = 0; k < 8; k++) { const an = k * TAU / 8, r0 = 260, r1 = 520; const A = [960 + Math.cos(an) * lerp(r0, r1, 1 - iu), 620 + Math.sin(an) * lerp(r0, r1, 1 - iu) * .7], B = [960 + Math.cos(an) * lerp(r1, r0 * .3, iu), 620 + Math.sin(an) * lerp(r1, r0 * .3, iu) * .7]; arrowN(c, A, B, iu > .5 ? NP.b : NP.a, 4, .7, 16); }
  }, ['running'], .04],
  ['heart', (c, t, T, K) => { // heart rate, blood sugar, temperature
    const u1 = uu(t, 0, .4, EZ.back), u2 = uu(t, K[0] - .2, .4, EZ.back), u3 = uu(t, K[1] - .2, .4, EZ.back); heartN(c, 560, 500, 6 * (1 + .08 * Math.max(0, Math.sin(T * 8))), NP.b, u1); ecgN(c, 380, 740, 760, T, NRED, u1);
    nl(c, cr([[960, 300], [860, 480], [870, 600], [960, 660], [1050, 600], [1060, 480], [960, 300]], 8), NP.c, 6, u2); note(c, 'BLOOD SUGAR', 960, 760, { size: 30, u: (t - K[0]) * 1.4 }); thermoN(c, 1380, 560, 1.5, .5 + .1 * Math.sin(T), u3);
  }, ['blood', 'temperature'], .04],
  ['and', (c, t, T) => { // faint, noisy signals the brain has to interpret
    brainN(c, 960, 330, .55, T, 1, NP.b); for (const [x, y] of [[560, 760], [960, 820], [1360, 760]]) { const P0 = []; for (let k = 0; k <= 30; k++) { const v = k / 30; P0.push([lerp(x, 960, v) + (hash2(k, Math.floor(T * 8)) - .5) * 30, lerp(y, 420, v)]); } nl(c, P0, NP.b, 2, .5); G(c, x, y, 30, col(NP.b), .6); }
  }, [], .04],
]);
seq('e9_2', [
  [null, (c, t, T, K) => { // Anil Seth and others: emotions are what those interpretations feel like
    note(c, 'ANIL SETH', 960, 236, { size: 48, k: 'w', u: (t - K[0]) * 1.3 }); heartN(c, 460, 600, 6 * (1 + .06 * Math.max(0, Math.sin(T * 7))), NP.b, 1); flowP(c, [[620, 600], [820, 560]], T, 3, NP.b, .6, 6, .8); brainN(c, 960, 540, .9, T, 1, NP.b); const eu = uu(t, K[1] - .3, .8); flowP(c, [[1110, 540], [1300, 560]], T, 3, NP.c, .6, 6, eu);
    for (let k = 0; k < 5; k++) { const an = k * TAU / 5 + T * .4, r = 90 * eu; G(c, 1460 + Math.cos(an) * r, 560 + Math.sin(an) * r, 70, col([NP.b, NP.c, NP.d, NP.a, NP.you][k]), .35 * eu); } G(c, 1460, 560, 40, WHT, .5 * eu);
  }, ['anil', 'emotions'], .04],
  [['a', 1], (c, t, T) => { // a pounding heart means nothing on its own: the brain has to guess the cause
    heartN(c, 960, 520, 4 * (1 + .12 * Math.max(0, Math.sin(T * 10))), NP.b, 1); ecgN(c, 560, 1360, 820, T * 1.8, NRED, 1); qN(c, 1300, 360, 90, uu(t, 2.0, .4));
  }, [], .04],
  ['danger', (c, t, T, K) => { // danger? excitement? too much coffee?
    const u1 = uu(t, 0, .3, EZ.back), u2 = uu(t, K[0] - .2, .3, EZ.back), u3 = uu(t, K[1] - .2, .3, EZ.back); nl(c, [[520 - 140 * u1, 660], [520, 660 - 240 * u1], [520 + 140 * u1, 660], [520 - 140 * u1, 660]], NRED, 8, u1); lab(c, '!', 520, 620, 130 * u1, u1, 'r');
    for (let k = 0; k < 10; k++) { const an = k * TAU / 10 + T; G(c, 960 + Math.cos(an) * 140 * u2, 560 + Math.sin(an) * 140 * u2, 22, col([NP.c, NP.b, NP.a][k % 3]), u2); } G(c, 960, 560, 60, col(NP.you), u2); cupN(c, 1400, 580, 2.2 * u3, T, u3);
  }, ['excitement', 'too'], .04],
  [['the', 1], (c, t, T) => { // the guess it lands on is the feeling
    const sel = uu(t, .3, .6, EZ.back); for (const [x, k] of [[560, 0], [960, 1], [1360, 2]]) { const on = k === 1; box(c, x, 330, 220, 160, on ? NP.you : NP.e, on ? 6 : 3, on ? 1 : .4); } nl(c, cpts(960, 330, 150 * sel, 40), NP.you, 4, sel); lab(c, '!', 560, 330, 70, .4, 'r'); lab(c, '?', 1360, 330, 70, .4, 'c'); G(c, 960, 330, 40, col(NP.you), .6 * sel);
    rig(c, 960, 900, 300, t > 1 ? PZ.cheer : PZ.stand, NP.you);
  }, [], .04],
  ['this', (c, t, T, K) => { // newer, more disputed; but it fits something well tested
    scaleBal(c, 700, 820, Math.sin(T * 1.6) * .15, 1, NP.e); const su = uu(t, K[0] - .3, .4, EZ.back); stampN(c, 'TESTED', 1300, 520, lerp(1.6, .7, su), -.1, cl((t - K[0] + .3) / .1), 'g');
  }, ['tested'], .04],
]);
seq('e9_3', [
  [null, (c, t, T) => { // expectation changes pain
    brainN(c, 760, 460, .6, T, 1, NP.b); arrowN(c, [900, 460], [1080, 520], NP.c, 4, 1, 16); painMeter(c, 1300, 540, .7 - .15 * Math.sin(T), 1);
  }, [], .04],
  ['give', (c, t, T, K) => { // a cream with nothing in it, called a painkiller: less pain reported
    tubeN(c, 520, 560, 1.0, 1); note(c, 'PAINKILLER', 560, 380, { size: 40, k: 'c', u: (t - K[0]) * 1.4 }); painMeter(c, 1440, 540, lerp(.8, .35, uu(t, K[1] - .3, 1.0, EZ.io)), 1); rig(c, 1060, 880, 340, { ...PZ.standS, fac: -1, sr: .6, er: 1.2 }, NP.you);
  }, ['painkiller', 'less'], .04],
  [['and', 1], (c, t, T, K) => { // in brain scans the pain regions really are quieter
    nl(c, BRAINP(960, 540, 2.1), NP.b, 5, .8); const q = uu(t, K[0] - .3, 1.4, EZ.io); for (const [x, y] of [[860, 460], [1080, 420], [980, 600]]) { G(c, x, y, 120, col(NRED), .6 * (1 - q * .7)); G(c, x, y, 30, WHT, .5 * (1 - q * .7)); }
  }, ['quieter'], .04],
  [['the', 1], (c, t, T) => { // the prediction becomes part of the pain
    const C = [[960, 360], [1260, 620], [660, 620]]; nl(c, cr([...C, C[0]], 12), NP.e, 3, .6); comet(c, cr([...C, C[0]], 12), (t * .4) % 1, .2, NP.c, 5, 1); brainN(c, 960, 360, .3, T, 1, NP.b); painMeter(c, 1260, 620, .4, .9); lab(c, '?', 660, 640, 60, .8, 'c');
  }, [], .04],
]);
seq('e9_4', [
  [null, (c, t, T) => { // tell people it will hurt more, and it does
    painMeter(c, 960, 540, lerp(.35, .9, uu(t, .5, 2.4, EZ.io)), 1); brainN(c, 560, 440, .5, T, 1, NP.b);
  }, [], .04],
  [['the', 1], (c, t, T) => { // the body signal is the same: the forecast it's compared against changed
    for (const [y, f] of [[380, .3], [700, .8]]) { waveSig(c, 300, 900, y, T, 0, NP.b, 1); nl(c, [[300, y + 60 - f * 120], [900, y + 60 - f * 120]], NP.c, 3, .8); arrowN(c, [940, y], [1140, y], NP.e, 3, .7, 14); painMeter(c, 1360, y, f, .9, 240); }
    lab(c, '=', 600, 560, 70, uu(t, .8, .4), 'w');
  }, [], .04],
  ['even', (c, t, T) => { // even inside, you read the model
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 700, 880, 400, { ...PZ.standS, fac: 1, hd: .05 }, NP.you); box(c, 1260, 600, 360, 520, NP.a, 4); rig(c, 1260, 820, 340, { ...PZ.standS, fac: -1, hd: .05 }, NP.a, { wire: 1, a: .9 }); for (let k = 0; k < 4; k++) G(c, 1260 + (k - 1.5) * 40, 500, 10, col(NP.c), .5 + .5 * Math.sin(T * 3 + k));
  }, [], .04],
]);
