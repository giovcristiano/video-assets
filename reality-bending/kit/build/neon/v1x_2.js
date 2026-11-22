// VIDEO 1 NEON 2 — part 2: VI. Outer Intention, VII. Slides, VIII. Dreams, IX. The Flow, X. The Film
function shelfN(c, x, y, w, rows, T, hi = -1, hu = 0, a = 1) { use('shelfN'); const R = rng(4); for (let j = 0; j < rows; j++) { const yy = y + j * 170; nl(c, [[x - w / 2, yy], [x + w / 2, yy]], NP.e, 5, a); let xx = x - w / 2 + 20, k = 0; while (xx < x + w / 2 - 40) { const bw = 26 + R() * 22, bh = 100 + R() * 46, on = j * 100 + k === hi; const dy = on ? -60 * hu : 0; box(c, xx + bw / 2, yy - bh / 2 + dy, bw, bh, on ? NP.you : [NP.a, NP.b, NP.d, NP.e][Math.floor(R() * 4)], on ? 5 : 3, on ? a : .55 * a); if (on && hu > 0) { const W = wtGen(5, [xx + bw / 2, yy - 20 + dy], 3, 26, .7); wtDraw(c, W, hu, T, { w: 2, a }); G(c, xx + bw / 2, yy - bh / 2 + dy, 120 * hu, col(NP.you), .25 * hu); } xx += bw + 6; k++; } } }
function lyingFig(c, x, y, h, c0 = NP.you, a = 1) { return rig(c, x, y, h, { ...PZ.stand, ground: false, rot: -Math.PI / 2, hd: 0 }, c0, { a }); }
function projector(c, x, y, tx, ty, w, h, a = 1, c0 = NP.c) { use('projector'); lit(c, () => { c.fillStyle = `rgba(${col(c0)},${.08 * a})`; c.beginPath(); c.moveTo(x, y); c.lineTo(tx - w / 2, ty - h / 2); c.lineTo(tx - w / 2, ty + h / 2); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x, y); c.lineTo(tx - w / 2, ty - h / 2); c.lineTo(tx + w / 2, ty - h / 2); c.lineTo(tx + w / 2, ty + h / 2); c.lineTo(tx - w / 2, ty + h / 2); c.closePath(); c.fill(); }); box(c, tx, ty, w, h, c0, 4, a); }
function frameScene(c, x, y, w, h, T, a, fn, c0 = NP.c) { if (a <= 0) return; c.save(); c.beginPath(); c.rect(x - w / 2, y - h / 2, w, h); c.clip(); c.globalAlpha *= a; fn(); c.restore(); box(c, x, y, w, h, c0, 5, a); }
function niceScene(c, x, y, s, T, a = 1) { houseN(c, x - 60 * s, y, s, a, NP.c); treeN(c, x + 90 * s, y, .25 * s, T, NP.a, a, 4, 5); sunN2(c, x + 100 * s, y - 170 * s, 18 * s, T, a); nl(c, [[x - 180 * s, y], [x + 180 * s, y]], NP.e, 3, a); }
function rowboat(c, x, y, s, T, a = 1, row = 1) { nl(c, [[x - 90 * s, y], [x + 90 * s, y], [x + 60 * s, y + 34 * s], [x - 60 * s, y + 34 * s], [x - 90 * s, y]], NP.c, 5, a); rig(c, x, y + 4, 110 * s, { ...PZ.sitS, fac: 1, sr: 1.2 + .4 * Math.sin(T * 4) * row, er: .3 }, NP.you, { a, glow: .5 }); const an = .5 * Math.sin(T * 4) * row; nl(c, [[x + 20 * s, y - 30 * s], [x + 20 * s + Math.cos(an + .6) * 130 * s, y - 30 * s + Math.sin(an + .6) * 130 * s]], NP.e, 4, a); }
function stoneN(c, x, y, r, a = 1) { nl(c, cr([[x - r, y + r * .5], [x - r * .7, y - r * .5], [x, y - r * .8], [x + r * .8, y - r * .4], [x + r, y + r * .5], [x - r, y + r * .5]], 5), NP.e, 5, a); }
function trainN(c, x, y, s, a = 1) { for (let k = 0; k < 3; k++) { box(c, x + k * 230 * s, y, 210 * s, 110 * s, NP.a, 4, a); for (let j = 0; j < 3; j++) box(c, x + k * 230 * s - 60 * s + j * 60 * s, y - 15 * s, 36 * s, 30 * s, NP.c, 2, a * .7); nl(c, cpts(x + k * 230 * s - 60 * s, y + 60 * s, 18 * s, 20), NP.a, 3, a); nl(c, cpts(x + k * 230 * s + 60 * s, y + 60 * s, 18 * s, 20), NP.a, 3, a); } }
function braidN(c, x, y0, y1, T, a = 1) { use('braidN'); for (let k = 0; k < 3; k++) { const P0 = []; for (let j = 0; j <= 40; j++) { const u = j / 40; P0.push([x + 24 * Math.sin(u * 14 + k * TAU / 3 + T * 2), lerp(y0, y1, u)]); } nl(c, P0, [NP.c, NP.you, NP.b][k], 4, a); } G(c, x, y0, 50, col(NP.you), .5 * a); }
function roomFP(c, T, a = 1) { use('roomFP'); const VP = [960, 500]; for (const [x, y] of [[260, 200], [1660, 200], [1660, 960], [260, 960]]) nl(c, [[x, y], [lerp(x, VP[0], .55), lerp(y, VP[1], .55)]], NP.e, 3, a); const B = [[260, 200], [1660, 200], [1660, 960], [260, 960]].map(([x, y]) => [lerp(x, VP[0], .55), lerp(y, VP[1], .55)]); nl(c, [...B, B[0]], NP.e, 3, a); windowN(c, 960, 430, 220, 160, T, a); box(c, 1260, 820, 300, 20, NP.a, 4, a); }

// ---------------- VI. OUTER INTENTION ----------------
seq('c5_1', [
  [null, (c, t, T, K) => { // if you're not supposed to force things, how does anything get done? inner versus outer intention
    const lu = uu(t, 0, .6); for (let k = 0; k < 4; k++) { box(c, 520, 400 + k * 80, 40, 40, NP.a, 3, lu); nl(c, [[560, 400 + k * 80], [760, 400 + k * 80]], NP.e, 3, lu * .7); } const qu = uu(t, K[1] - .3, .4, EZ.back); if (qu > 0) qN(c, 860, 360, 60 * qu, qu);
    const iu = uu(t, K[2] - .5, .5, EZ.back), ou = uu(t, K[3] - .5, .5, EZ.back); if (iu > 0) { box(c, 1180, 560, 300 * iu, 200 * iu, NRED, 4, iu); note(c, 'INNER', 1180, 520, { size: 40, k: 'r', u: iu * 2 }); arrowN(c, [1100, 600], [1260, 600], NRED, 5, iu, 18); } if (ou > 0) { box(c, 1540, 560, 300 * ou, 200 * ou, NP.c, 4, ou); note(c, 'OUTER', 1540, 520, { size: 40, k: 'g', u: ou * 2 }); arrowN(c, [1620, 600], [1460, 600], NP.c, 5, ou, 18); }
  }, ['force', 'done', ['intention', 0], ['intention', 1]], .03],
]);
seq('c5_2', [
  [null, (c, t, T, K) => { // inner intention: influence the world directly. push. grind. control.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); sph2(c, 1260, 600, 220, T * .3, NP.a, 1); rig(c, 860, 880, 340, { ...PZ.pushS, fac: 1 }, NP.you); note(c, 'INNER INTENTION', 960, 230, { size: 44, k: 'r', u: (t - .3) * 1.3 });
    const I = [(x, y) => arrowN(c, [x - 60, y], [x + 60, y], NRED, 6, 1, 22), (x, y) => gearN(c, x, y, 50, T * 2, NRED, 1, 9), (x, y) => { box(c, x, y + 30, 100, 50, NRED, 4, 1); nl(c, [[x, y + 5], [x + 20 * Math.sin(T * 5), y - 50]], NRED, 5, 1); }]; I.forEach((f, k) => { const u = uu(t, K[k + 1] - .3, .4, EZ.back); if (u > 0) { c.save(); c.globalAlpha *= u; f(420, 360 + k * 170); c.restore(); } });
  }, ['directly', 'push', 'grind', 'control'], .03],
  [['it', 1], (c, t, T, K) => { // it works a bit on what's right in front of you; but it's exhausting: you push the world, the world pushes back
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const bu = uu(t, 0, K[0], EZ.io); box(c, lerp(760, 900, bu), 840, 80, 80, NP.c, 4, 1); const eu = uu(t, K[1] - .4, .6); const pb = uu(t, K[2] - .8, 1.2, EZ.io); rig(c, lerp(660, 800, bu) - 160 * pb, 880, 300, { ...PZ.pushS, fac: 1 }, NP.you); sph2(c, 1340 - 160 * pb, 600, 240, T * .3, NP.a, 1);
    if (eu > 0) for (let k = 0; k < 4; k++) { const ph = (t * .9 + k / 4) % 1; G(c, 740 + k * 14 - 160 * pb, 600 + ph * 70, 7, col(NP.a), eu * (1 - ph)); } if (pb > 0) arrowN(c, [1100 - 160 * pb, 600], [960 - 160 * pb, 600], NRED, 6, pb, 24);
  }, ['front', 'exhausting', 'back'], .03],
]);
seq('c5_3', [
  [null, (c, t, T, K) => { // outer intention: not the intention to change the world, but to choose
    note(c, 'OUTER INTENTION', 960, 230, { size: 48, k: 'g', u: (t - .2) * 1.3 }); trackField(c, T, { n: 7, VP: [960, 420], a: .8 }); const cu = uu(t, K[0] - .4, .8); const rx = trackX(5, 7, 760, [960, 420]); if (cu > 0) { nl(c, [[700, 780], [rx, 760]], NP.e, 3, cu); rig(c, 700, 880, 200, { ...PZ.pushS, fac: 1 }, NP.you, { a: 1 - uu(t, K[1] - .5, .4) }); crossN(c, 820, 700, 60 * uu(t, K[0] + .4, .3), uu(t, K[0] + .4, .3), 10); }
    const su = uu(t, K[1] - .3, .5, EZ.back); if (su > 0) { nl(c, cpts(rx, 760, 70 * su, 30, 24 * su), NP.c, 4, su); G(c, rx, 740, 120, col(NP.c), .3 * su); }
  }, ['change', 'choose'], .03],
  ['instead', (c, t, T, K) => { // instead of dragging a life line over to you, shift yourself onto it and let the world move toward you
    trackField(c, T, { n: 7, VP: [960, 420], hi: 5, sp: .15 + .3 * uu(t, K[2] - .5, 1) }); const du = uu(t, K[0] - .4, .6); if (du > 0 && t < K[1] - .3) { nl(c, [[trackX(3, 7, 900, [960, 420]), 860], [trackX(5, 7, 600, [960, 420]), 600]], NP.e, 3, du); crossN(c, 1100, 720, 50, du, 8); }
    const su = uu(t, K[1] - .3, 1.0, EZ.io); const x = lerp(trackX(3, 7, 960, [960, 420]), trackX(5, 7, 960, [960, 420]), su); rig(c, x, 970, 150, su > 0 && su < 1 ? PZ.cheer : PZ.stand, NP.you); const mu = uu(t, K[2] - .5, 2.4, EZ.io); if (mu > 0) { const y = lerp(470, 900, mu), xx = trackX(5, 7, y, [960, 420]); niceScene(c, xx + 150, y, lerp(.2, 1, mu), T, mu); }
  }, ['dragging', 'shift', 'toward'], .03],
]);
seq('c5_4', [
  [null, (c, t, T, K) => { // intention isn't desire: wishing and hoping vs the plain determination to have, and to act
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const du = uu(t, 0, .5); rig(c, 560, 880, 320, { ...PZ.lookUpS, fac: 1, sr: 1.0, er: 1.6, sl: 1.0, el: 1.6 }, NP.d, { a: du }); for (let k = 0; k < 5; k++) G(c, 760 + Math.cos(T + k) * 60, 330 + Math.sin(T * 1.3 + k) * 40, 10, '255,220,255', du * .6); G(c, 760, 330, 30, col(NP.c), du);
    const iu = uu(t, K[2] - .3, 1.8, EZ.io); rig(c, lerp(1160, 1400, iu), 880, 320, iu > 0 && iu < 1 ? walkP(iu * 10) : (iu >= 1 ? { ...PZ.reach, fac: 1 } : PZ.standS), NP.you); box(c, 1500, 820, 80, 80, NP.c, 4, 1); if (iu >= 1) checkN(c, 1500, 680, .1, uu(t, K[3] - .2, .3));
  }, ['desire', 'wishing', 'intention', 'act'], .03],
  ['think', (c, t, T, K) => { // raising your hand: you don't want it to go up, don't hope; you decide, and up it goes
    const ru = uu(t, K[3] - .1, .8, EZ.io); rig(c, 960, 920, 560, { ...PZ.standS, fac: 1, sr: lerp(0, 2.9, ru), er: .1 }, NP.you); const wu = uu(t, K[1] - .4, .4, EZ.back); if (wu > 0 && t < K[3]) { thinkBub(c, 620, 340, 90, NP.d, wu * (1 - uu(t, K[1] + .5, .3)), () => heartN(c, 620, 340, 1.4, NP.d, 1)); } const hu = uu(t, K[2] - .4, .4, EZ.back); if (hu > 0 && t < K[3]) { thinkBub(c, 1320, 340, 90, NP.d, hu * (1 - uu(t, K[2] + .5, .3)), () => G(c, 1320, 340, 24, col(NP.c), 1)); }
    if (ru >= 1) shock(c, t, K[3] + .7, 960 + 60, 340, NP.c, 160, .5);
  }, ['hand', 'want', 'hope', 'decide', 'goes'], .03],
  [['no', 0], (c, t, T, K) => { // no drama, no importance: that calm, matter-of-fact quality is what you're after
    const P0 = []; for (let x = 360; x <= 1560; x += 6) P0.push([x, 640 + (x < 760 ? 60 * Math.sin(x * .08) * (1 - uu(t, 0, 1.2)) : 0)]); nl(c, P0, NP.c, 4, 1); const du = uu(t, K[0] - .2, .3, EZ.back); if (du > 0) crossN(c, 560, 420, 50 * du, du, 8); gaugeN(c, 1340, 420, 100, .15, uu(t, K[1] - .4, .4)); const qu = uu(t, K[2] - .5, .8); if (qu > 0) G(c, 960, 640, 500, col(NP.c), .1 * qu);
  }, ['drama', 'importance', 'after'], .03],
]);
seq('c5_5', [
  [null, (c, t, T, K) => { // outer intention only kicks in when two parts of you agree: the soul and the mind
    rig(c, 960, 900, 560, PZ.stand, NP.e, { wire: 1, a: .8 }); const su = uu(t, K[2] - .3, .5), mu = uu(t, K[3] - .3, .5); G(c, 960, 560, 90, col(NP.b), su * (.7 + .3 * Math.sin(T * 3))); heartN(c, 960, 560, 1.6, NP.b, su); G(c, 960, 380, 70, col(NP.a), mu); gearN(c, 960, 380, 30, T, NP.a, mu, 8);
    note(c, 'SOUL', 1220, 560, { size: 36, k: 'w', u: su * 2 }); note(c, 'MIND', 1220, 380, { size: 36, k: 'c', u: mu * 2 }); const au = uu(t, K[1] - .4, .5); if (au > 0) qN(c, 640, 460, 50 * au, au * (1 - su));
  }, ['catch', 'agree', 'soul', 'mind'], .03],
]);
seq('c5_6', [
  [null, (c, t, T, K) => { // the mind is the planner: prestige, logic, what people will think
    gearN(c, 760, 520, 120, T, NP.a, 1, 12); box(c, 760, 520, 160, 200, NP.a, 3, .4); const I = [(x, y) => crownN(c, x, y + 30, .7, 1, NP.c), (x, y) => gearN(c, x, y, 50, -T * 2, NP.c, 1, 9), (x, y) => { for (let k = 0; k < 3; k++) eyeN(c, x - 60 + k * 60, y, .18, T, { look: [-.6, 0] }); }];
    I.forEach((f, k) => { const u = uu(t, K[k + 1] - .3, .4, EZ.back); if (u > 0) { c.save(); c.globalAlpha *= u; f(1260, 360 + k * 170); c.restore(); } }); note(c, 'MIND', 760, 260, { size: 40, k: 'c', u: (t - K[0] + .4) * 1.3 });
  }, ['planner', 'prestige', 'logic', 'think'], .03],
  [['the', 2], (c, t, T, K) => { // the soul is quieter; it speaks in feelings
    rig(c, 960, 900, 520, PZ.stand, NP.e, { wire: 1, a: .45 }); G(c, 960, 560, 150 + 14 * Math.sin(T * 2), col(NP.b), .55); heartN(c, 960, 560, 1.8, NP.b, uu(t, 0, .6)); for (let k = 0; k < 5; k++) { const ph = (t * .3 + k / 5) % 1; nl(c, cpts(960, 560, 90 + ph * 520, 80, (90 + ph * 520) * .8), NP.b, 2, .5 * (1 - ph) * (.35 + .65 * uu(t, K[1] - .5, .8))); } note(c, 'SOUL', 960, 230, { size: 40, k: 'w', u: (t - .2) * 1.3 });
  }, ['quieter', 'feelings'], .04],
  [['and', 0], (c, t, T, K) => { // when the mind drags you toward something the soul doesn't want, you feel it as a heaviness
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); box(c, 1460, 640, 220, 480, NP.a, 4, 1); const du = uu(t, K[0] - .4, 1.0); rig(c, 960 + 60 * du, 880, 330, { ...PZ.standS, fac: -1, tor: -.3 * du }, NP.you); nl(c, [[1000 + 60 * du, 600], [1350, 600]], NP.a, 3, du); gearN(c, 1300, 520, 40, T, NP.a, du, 8);
    const hu = uu(t, K[1] - .4, .8); if (hu > 0) { nl(c, [[960 + 60 * du, 700], [960 + 60 * du, 780]], NP.e, 3, hu); box(c, 960 + 60 * du, 810, 70, 60, NP.e, 5, hu); G(c, 960 + 60 * du, 620, 140, col(NP.b), .2 * hu); } const du2 = uu(t, K[2] - .3, .6); if (du2 > 0) for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; nl(c, cpts(960 + 60 * du, 580, 40 + ph * 120, 40), NP.b, 2, du2 * (1 - ph)); }
  }, ['drags', 'heaviness', 'discomfort'], .03],
  [['he', 0], (c, t, T, K) => { // he treats that as a signal: the soul saying no. take it seriously.
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 960, 880, 380, { ...PZ.standS, fac: 1, sr: 2.6, er: 2.4, hd: .1 }, NP.you); const su = uu(t, K[0] - .3, .5); G(c, 960, 640, 120, col(NP.b), su * (.5 + .5 * Math.sin(T * 4))); const nu = uu(t, K[1] - .3, .4, EZ.back); if (nu > 0) { nl(c, cpts(1300, 460, 70 * nu, 40), NP.b, 4, nu); nl(c, [[1250, 410], [1350, 510]], NP.b, 4, nu); }
  }, ['signal', 'no', 'seriously'], .04],
]);
seq('c5_7', [
  [null, (c, t, T, K) => { // when the two want the same thing, there's no tug of war inside you, nothing scrambling your signal
    const au = uu(t, K[0] - .6, 1.2, EZ.io); c.save(); c.translate(760, 480); c.rotate(lerp(-.7, 0, au)); arrowN(c, [-140, 0], [140, 0], NP.a, 6, 1, 24); c.restore(); c.save(); c.translate(760, 560); c.rotate(lerp(.7, 0, au)); arrowN(c, [-140, 0], [140, 0], NP.b, 6, 1, 24); c.restore();
    const P0 = []; for (let x = 1060; x <= 1600; x += 5) P0.push([x, 520 + 40 * Math.sin(x * .05 + T * 4) + (1 - uu(t, K[2] - .4, .6)) * 20 * Math.sin(x * .37 + T * 13)]); nl(c, P0, NP.c, 3, 1);
  }, ['same', 'war', 'signal'], .03],
  ['and', (c, t, T, K) => { // things start lining up in ways you never could have planned
    const lu = uu(t, K[0] - .6, 1.8, EZ.io); const R = rng(9); for (let k = 0; k < 12; k++) { const sx = 300 + R() * 1320, sy = 260 + R() * 600, tx = 400 + k * 100, ty = 560; box(c, lerp(sx, tx, lu), lerp(sy, ty, lu), 70, 70, [NP.c, NP.a, NP.d, NP.b][k % 4], 3, 1); } if (lu >= 1) G(c, 960, 560, 600, col(NP.c), .08);
  }, ['lining', 'planned'], .03],
  ['so', (c, t, T, K) => { // so how do you get them pointing the same way? you show them a picture.
    const fu0 = uu(t, 0, .6), pu = uu(t, K[1] - .5, .6, EZ.back); box(c, 1260, 520, 420, 300, NP.e, 3, fu0 * .6 * (1 - pu)); frameScene(c, 1260, 520, 420, 300, T, pu, () => niceScene(c, 1260, 620, .9, T, 1)); headT(c, 420, 640, 1.2, col(NP.you), 4, 1); G(c, 430, 560, 40, col(NP.b), .7); gearN(c, 430, 470, 22, T, NP.a, 1, 8); const ru = uu(t, K[0] - .4, 1.0, EZ.io); don(c, [[480, 470], [lerp(620, 900, ru), lerp(380, 480, ru)], [1040, 500]], .35 + .65 * ru, NP.a, 4, 1); don(c, [[480, 560], [lerp(620, 900, ru), lerp(680, 560, ru)], [1040, 540]], .35 + .65 * ru, NP.b, 4, 1); qN(c, 760, 360, 50, uu(t, .2, .4) * (1 - pu));
  }, ['pointing', 'picture'], .04],
]);

// ---------------- VII. SLIDES ----------------
seq('c6_1', [
  [null, (c, t, T, K) => { // yes, I said no vision boards. stay with me: this is different.
    box(c, 640, 520, 300, 220, NP.b, 4, 1); for (let k = 0; k < 4; k++) G(c, 580 + (k % 2) * 120, 480 + Math.floor(k / 2) * 80, 16, col(NP.b), 1); const xu = uu(t, K[0] - .3, .3, EZ.back); if (xu > 0) crossN(c, 640, 520, 140 * xu, xu, 14); const du = uu(t, K[1] - .5, .6); if (du > 0) projector(c, 1060, 560, 1440, 520, 300 * du, 200 * du, du, NP.c);
  }, ['boards', 'different'], .04],
]);
seq('c6_2', [
  [null, (c, t, T, K) => { // we're all running slides: mental pictures of ourselves and others, projected onto reality
    note(c, 'SLIDES', 960, 230, { size: 56, k: 'g', u: (t - K[0] + .5) * 1.3 }); headT(c, 520, 760, 2.2, col(NP.you), 5, 1); const pu = uu(t, K[2] - .5, .8); if (pu > 0) projector(c, 620, 560, 1260, 540, 520 * pu, 360 * pu, pu, NP.c); if (pu > .5) { c.save(); c.globalAlpha *= pu; rig(c, 1260, 700, 280, { ...PZ.slump, fac: -1 }, NP.you, { glow: .5 }); c.restore(); }
  }, ['slides', 'picture', 'project'], .03],
  [['and', 0], (c, t, T, K) => { // most of them are distorted
    for (let k = 0; k < 3; k++) { const x = 520 + k * 440; box(c, x, 540, 340, 300, NP.c, 4, 1); c.save(); c.beginPath(); c.rect(x - 170, 390, 340, 300); c.clip(); const P = { ...PZ.standS, fac: 1, tor: .3 * Math.sin(T * 2 + k) }; c.translate(x, 680); c.transform(1, 0, .4 * Math.sin(T * 1.5 + k), 1 + .2 * Math.sin(T + k), 0, 0); rig(c, 0, 0, 240, P, NP.you, { glow: .5 }); c.restore(); }
  }, ['distorted'], .04],
  ['someone', (c, t, T, K) => { // someone glances a second too long and you're already running it: they think I'm weird
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 600, 880, 330, { ...PZ.standS, fac: 1 }, NP.you); const gu = uu(t, K[0] - .3, .4); rig(c, 1360, 880, 330, { ...PZ.standS, fac: -1, hd: gu * .1 }, NP.b); if (gu > 0) eyeN(c, 1360, 480, .3, T, { look: [-.7, 0], a: gu });
    const ru = uu(t, K[1] - .4, .6); if (ru > 0) { projector(c, 640, 520, 960, 380, 300 * ru, 200 * ru, ru, NRED); c.save(); c.globalAlpha *= ru; rig(c, 960, 470, 160, PZ.shrug, NRED, { glow: .4 }); for (let k = 0; k < 3; k++) lab(c, '?', 880 + k * 80, 320 + (k % 2) * 30, 34, 1, 'r'); c.restore(); } const su = uu(t, K[3] - .4, .5); if (su > 0) crossN(c, 1360, 480, 40 * su, su, 8);
  }, ['glances', ['running', 1], 'weird', ['slide', 1]], .03],
  ['but', (c, t, T, K) => { // but you're acting it out, and the mirror reflects it
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 700, 900, 340, { ...PZ.slump, fac: 1 }, NP.you); projector(c, 740, 560, 960, 360, 200, 140, .7, NRED); const mu = uu(t, K[1] - .5, .8); mirrorN(c, 1300, 560, 440, 660, T, mu, NP.a, () => rig(c, 1300, 900, 340, { ...PZ.slump, fac: -1 }, NP.you, { a: .7, glow: .5 }));
  }, ['acting', 'mirror'], .04],
]);
seq('c6_3', [
  [null, (c, t, T, K) => { // negative slides are the default; you can run a good one on purpose: a target slide
    for (let k = 0; k < 6; k++) { const x = 400 + (k % 3) * 200, y = 420 + Math.floor(k / 3) * 220; box(c, x, y, 160, 120, NRED, 3, .5); rig(c, x, y + 50, 70, PZ.slump, NRED, { glow: .3, a: .6 }); } const tu = uu(t, K[1] - .5, .8, EZ.back); frameScene(c, 1300, 530, 440 * tu, 320 * tu, T, tu, () => { niceScene(c, 1300, 640, .9, T, 1); rig(c, 1240, 640, 130, PZ.cheer, NP.you, { glow: .5 }); });
    note(c, 'TARGET SLIDE', 1300, 800, { size: 44, k: 'g', u: (t - K[2] + .3) * 1.3 });
  }, ['default', 'purpose', 'target'], .03],
]);
seq('c6_4', [
  [null, (c, t, T, K) => { // a picture of the life you've chosen, with you already in it; not a movie about someone else; you're inside the scene
    const z = lerp(1, 2.2, uu(t, K[2] - .8, 1.6, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); frameScene(c, 960, 520, 620, 420, T, 1, () => { niceScene(c, 960, 660, 1.2, T, 1); const yu = uu(t, K[0] - .6, .5); rig(c, 880, 660, 180, PZ.cheer, NP.you, { a: yu, glow: .6 }); const eu = uu(t, K[1] - .6, .4) * (1 - uu(t, K[1] + .2, .3)); rig(c, 1080, 660, 180, PZ.stand, NP.e, { a: eu, glow: .4 }); }); c.restore();
    const xu = uu(t, K[1] - .2, .3) * (1 - uu(t, K[1] + .4, .3)); if (xu > 0) crossN(c, 1080, 560, 50, xu, 8);
  }, ['chosen', 'else', 'inside'], .03],
  [['what', 0], (c, t, T, K) => { // what does the room look like? what does a normal Tuesday feel like, when this is just ordinary?
    roomFP(c, T, uu(t, 0, .6)); const du = uu(t, K[1] - .4, .5, EZ.back); if (du > 0) { box(c, 520, 380, 140 * du, 150 * du, NP.c, 4, du); lab(c, 'TUE', 520, 394, 44 * du, du, 'g'); } const ou = uu(t, K[2] - .6, .8); if (ou > 0) G(c, 960, 560, 600, col(NP.c), .08 * ou);
  }, ['room', 'tuesday', 'ordinary'], .03],
]);
seq('c6_5', [
  [null, (c, t, T, K) => { // you come back to it often; not desperately (that's importance again) but calmly
    frameScene(c, 1300, 500, 420, 300, T, 1, () => niceScene(c, 1300, 600, .9, T, 1)); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const du = uu(t, K[1] - .4, .4) * (1 - uu(t, K[3] - .5, .5)); rig(c, 760, 880, 330, du > 0 ? { ...PZ.reach, fac: 1, tor: .3 } : { ...PZ.standS, fac: 1, sr: -.2 }, NP.you); if (du > 0) { for (let k = 0; k < 3; k++) G(c, 720 + k * 14, 560 + ((t * 50 + k * 20) % 70), 7, col(NP.a), du); gaugeN(c, 520, 380, 70, .9, du); } const ou = uu(t, K[0] - .4, .4); for (let k = 0; k < 5; k++) G(c, 1060 + k * 120, 720, 12, col(NP.c), ou * (k / 5 < (t * .3) % 1 ? 1 : .3));
  }, ['often', 'desperately', 'importance', 'calmly'], .03],
  [['like', 0], (c, t, T, K) => { // like visiting a place you live; over time the slide stops feeling like a fantasy and starts feeling like home
    const hu = uu(t, K[2] - 1.5, 2.0, EZ.io); frameScene(c, 960, 520, lerp(420, 1500, hu), lerp(300, 760, hu), T, 1, () => { niceScene(c, 960, 700, lerp(.9, 1.8, hu), T, 1); }, lerp(0, 1, hu) > .5 ? NP.e : NP.c); rig(c, lerp(560, 860, uu(t, 0, 2, EZ.io)), 880, 300, walkP(t * 4), NP.you); const fu = uu(t, K[1] - .3, .5); if (fu > 0) for (let k = 0; k < 4; k++) G(c, 760 + Math.cos(k + T) * 300, 400 + Math.sin(k * 2 + T) * 100, 10, '255,220,255', fu * (1 - hu));
  }, ['visiting', 'fantasy', 'home'], .03],
]);
seq('c6_6', [
  [null, (c, t, T, K) => { // visualize the process, the step you're on right now: the email sent, the draft finished, the call made
    frameScene(c, 1460, 340, 340, 240, T, 1, () => niceScene(c, 1460, 420, .7, T, 1)); for (let k = 0; k < 5; k++) { const x = 360 + k * 220, y = 820 - k * 90, on = k === 1; nl(c, cpts(x, y, 80, 40, 24), on ? NP.you : NP.e, on ? 5 : 3, 1); if (on) G(c, x, y, 120, col(NP.you), .3 * uu(t, K[1] - .4, .5)); }
    rig(c, 580, 730, 160, PZ.standS, NP.you); const I = [(x, y) => { box(c, x, y, 100, 70, NP.c, 4, 1); nl(c, [[x - 50, y - 35], [x, y], [x + 50, y - 35]], NP.c, 3, 1); }, (x, y) => pageN(c, x, y, 80, 100, NP.c, 1, 1), (x, y) => phoneN(c, x, y, .3, 1, NP.c)];
    I.forEach((f, k) => { const u = uu(t, K[k + 2] - .4, .4, EZ.back); if (u > 0) { c.save(); c.globalAlpha *= u; f(760 + k * 200, 420); c.restore(); nl(c, [[740 + k * 200, 500], [752 + k * 200, 514], [776 + k * 200, 488]], NP.c, 5, u); } });
  }, ['process', 'step', 'email', 'draft', 'call'], .03],
]);
seq('c6_7', [
  [null, (c, t, T, K) => { // the goal slide gives you direction; the process gives you movement
    const du = uu(t, K[0] - .4, .6); nl(c, cpts(620, 520, 140, 60), NP.c, 5, du); const an = -1.1 + .1 * Math.sin(T * 2); c.save(); c.translate(620, 520); c.rotate(an); nl(c, [[-110, 0], [110, 0]], NP.c, 6, du); nl(c, [[110, 0], [80, -14], [80, 14], [110, 0]], NP.c, 5, du); c.restore(); note(c, 'DIRECTION', 620, 740, { size: 32, u: du * 2 });
    const mu = uu(t, K[1] - .4, .6); rig(c, 1300, 760, 260, walkP(t * 4), NP.you, { a: mu }); note(c, 'MOVEMENT', 1300, 820, { size: 32, u: mu * 2 }); nl(c, [[1100, 760], [1500, 760]], NP.e, 3, mu * .6);
  }, ['direction', 'movement'], .04],
  ["that's", (c, t, T, K) => { // the difference from a vision board: you don't stare at it and wait; you live in it while you do the next thing
    box(c, 520, 460, 260, 190, NP.b, 4, 1); rig(c, 520, 880, 280, { ...PZ.standS, fac: 1 }, NP.e, { glow: .3 }); nl(c, cpts(700, 360, 50, 30), NP.e, 3, .7); nl(c, [[700, 360], [700 + Math.cos(T) * 40, 360 + Math.sin(T) * 40]], NP.e, 3, .7); const xu = uu(t, K[1] - .3, .3, EZ.back); if (xu > 0) crossN(c, 560, 640, 120 * xu, xu, 14);
    const lu = uu(t, K[2] - .5, .8); if (lu > 0) { frameScene(c, 1300, 520, 520, 420, T, lu, () => { niceScene(c, 1300, 680, 1.1, T, 1); }); rig(c, 1240 + ((t * 30) % 120), 880, 280, walkP(t * 4), NP.you, { a: lu }); } nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5);
  }, ['board', 'stare', 'live', 'next'], .03],
]);

// ---------------- VIII. DREAMS ----------------
seq('c12_1', [
  [null, (c, t, T, K) => { // pictures in your head: and an even stranger take on the ones you see at night
    windowN(c, 1460, 330, 240, 260, T, 1); bedN(c, 420, 1060, 760, 1); lyingFig(c, 740, 690, 300, NP.you, 1); const du = uu(t, K[1] - .8, .8); dreamBub(c, 960, 380, 160 * du, T, du);
  }, ['pictures', 'night'], .04],
]);
seq('c12_2', [
  [null, (c, t, T, K) => { // most explanations: your brain making stuff up, replaying the day, shuffling memories
    brainN(c, 960, 500, .8, T, 1, NP.b, 1); const ru = uu(t, K[1] - .4, .5); if (ru > 0) filmN(c, 820, T * .5, ru * .7, (x, y, k) => rig(c, x, y + 60, 90, [PZ.wave, PZ.point, PZ.stand][(k + 9) % 3], NP.you, { glow: .3 })); const su = uu(t, K[2] - .3, .6); if (su > 0) for (let k = 0; k < 5; k++) { const an = T * 1.6 + k * TAU / 5; box(c, 960 + Math.cos(an) * 300, 480 + Math.sin(an) * 120, 80, 110, [NP.c, NP.a, NP.d, NP.b, NP.c][k], 3, su); }
  }, ['brain', 'replaying', 'shuffling'], .03],
  ['zeland', (c, t, T, K) => { // Zeland disagrees: a dream is the soul taking a flight through the space of variants
    const fu = uu(t, K[1] - .6, 3.0, EZ.io); const C = aisle3(c, T, { z0: t * 160 * fu, a: fu }); const b = bb3(C, [lerp(-200, 0, fu), 220 + 60 * Math.sin(T * 2), 400 + t * 160 * fu]); if (b) { G(c, b.x, b.y, 80 * b.s, col(NP.b), .8); G(c, b.x, b.y, 20 * b.s, WHT, 1); } if (fu < .6) { bedN(c, 420, 1060, 860, 1 - fu * 1.6); lyingFig(c, 740, 790, 300, NP.you, 1 - fu * 1.6); }
  }, ['soul', 'flight', 'variants'], .03],
  ['he', (c, t, T, K) => { // the mind doesn't invent dreams; it actually sees them
    const iu = uu(t, K[0] - .3, .3, EZ.back); pageN(c, 560, 520, 220, 280, NP.e, 1, 1); nl(c, [[620, 640], [520, 420]], NP.c, 5, 1); if (iu > 0) crossN(c, 560, 520, 120 * iu, iu, 14); const su = uu(t, K[1] - .5, .8); eyeN(c, 1260, 520, 1.3, T, { open: su }); if (su > .3) G(c, 1260, 520, 300, col(NP.b), .12 * su);
  }, ['invent', 'sees'], .04],
]);
seq('c12_3', [
  [null, (c, t, T, K) => { // a place you've never been, a life that never happened: a real sector of the library, just never lit up
    const pu = uu(t, K[0] - .5, .6); dreamBub(c, 640, 460, 220 * pu, T, pu); thinkBub(c, 640, 460, 220 * pu, NP.d, pu, () => { mini(c, 640, 480, .28, () => { skylineN(c, 820, 21, NP.d, 1, 260, 1660, 360); }); });
    const lu = uu(t, K[2] - .6, 1.0); if (lu > 0) { shelfN(c, 1360, 360, 520, 3, T, -1, 0, lu); const by = 360 + 170 - 60; box(c, 1360, by, 30, 120, NP.e, 4, lu); nl(c, cpts(1360, by, 50, 30, 80), NP.d, 3, lu); } const ku = uu(t, K[3] - .3, .5); if (ku > 0) G(c, 1360, 470, 60, col(NP.d), .15 * ku);
  }, ['place', 'happened', 'library', 'lit'], .03],
]);
seq('c12_4', [
  [null, (c, t, T, K) => { // the raw material for scientific discoveries and great works of art comes from the same place
    for (let k = 0; k < 60; k++) { const R = rng(k + 2); G(c, 260 + R() * 1400, 200 + R() * 300, 5, '255,250,230', .4 + .3 * Math.sin(T * 2 + k)); } const du = uu(t, K[0] - .4, .6); atomN(c, 620, 640, 100 * du, T, NP.c, du); const au = uu(t, K[1] - .4, .6); if (au > 0) { nl(c, cpts(1300, 640, 100 * au, 40, 80 * au), NP.b, 4, au); for (let k = 0; k < 4; k++) G(c, 1260 + k * 30, 610 + (k % 2) * 30, 14, col([NP.c, NP.b, NP.a, NP.d][k]), au); }
  }, ['discoveries', 'art', 'place'], .03],
  [['the', 2], (c, t, T, K) => { // the soul picks it up; the mind translates it into something we can use
    const su = uu(t, 0, 1.6, EZ.io); G(c, 600, 520, 80, col(NP.b), .7); const P = cr([[600, 200], [640, 360], [600, 520]], 8); don(c, P, su, NP.c, 3, 1); const tu = uu(t, K[1] - .5, 1.0); gearN(c, 960, 520, 70, T * 2 * tu, NP.a, 1, 10); flowP(c, [[680, 520], [890, 520]], T, 3, NP.c, .6, 6, tu); const bu = uu(t, K[2] - .4, .5, EZ.back); if (bu > 0) { flowP(c, [[1030, 520], [1250, 520]], T, 3, NP.c, .6, 6, bu); bulbN(c, 1340, 520, 1.2 * bu, bu, NP.c); }
  }, ['soul', 'translates', 'use'], .03],
  ['inspiration', (c, t, T, K) => { // inspiration isn't invention: it's reception
    const iu = uu(t, K[0] - .3, .3, EZ.back); gearN(c, 640, 540, 90, T, NP.e, 1, 10); if (iu > 0) crossN(c, 640, 540, 110 * iu, iu, 14); const ru = uu(t, K[1] - .5, .6); nl(c, [[1300, 800], [1300, 460]], NP.a, 6, ru); nl(c, circlePts(1300, 460, 90, 30, Math.PI + .5, TAU - .5), NP.a, 5, ru); for (let k = 0; k < 4; k++) { const ph = (t * .6 + k / 4) % 1; nl(c, circlePts(1300, 360, 40 + (1 - ph) * 260, 40, Math.PI * 1.2, Math.PI * 1.8), NP.c, 3, ru * ph); }
  }, ['invention', 'reception'], .04],
]);
seq('c12_5', [
  [null, (c, t, T, K) => { // faint signals: the soul's hints that arrive before the mind has an argument for them
    rig(c, 960, 900, 340, PZ.standS, NP.you); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); for (let k = 0; k < 12; k++) { const R = rng(k), x = 400 + R() * 1120, y = 260 + R() * 400, ph = (t * .4 + R()) % 1; G(c, x, y, 8, '255,250,230', .7 * Math.sin(Math.PI * ph) * uu(t, K[0] - .4, .6)); }
    const au = uu(t, K[2] - .4, .5); gearN(c, 1300, 400, 50, T * .5, NP.a, au * .6, 9); G(c, 960, 620, 100, col(NP.b), .5 * uu(t, K[1] - .4, .5));
  }, ['signals', 'hints', 'argument'], .03],
  ['he', (c, t, T, K) => { // he calls it the rustle of the morning stars: the title of his second book
    lit(c, () => { const g = c.createLinearGradient(0, 300, 0, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(255,150,90,${.18 * uu(t, K[1] - .5, 2)})`); c.fillStyle = g; c.fillRect(160, 300, 1600, 600); }); for (let k = 0; k < 40; k++) { const R = rng(k + 7), x = 260 + R() * 1400, y = 220 + R() * 420; G(c, x, y, 5 + 4 * Math.sin(T * 6 + k * 1.7), '255,250,230', .8 * uu(t, K[0] - .3, .5)); } nl(c, [[160, 860], [1760, 860]], NP.c, 3, .6);
    const bu = uu(t, K[2] - .4, .5, EZ.back); if (bu > 0) { bookV(c, 1460, 720, 1.0 * bu, bu, NP.c); lab(c, '2', 1474, 724, 40 * bu, bu, 'g'); }
  }, ['rustle', 'stars', 'book'], .03],
]);
seq('c12_6', [
  [null, (c, t, T, K) => { // before you make life decisions based on last night's dream, a big caveat
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 320, { ...PZ.think, fac: 1 }, NP.you); dreamBub(c, 960, 420, 150, T, 1); const cu = uu(t, K[1] - .4, .5, EZ.back); if (cu > 0) warnN(c, 1400, 520, 1.6 * cu, cu, NP.c);
  }, ['dream', 'caveat'], .04],
  ["there's", (c, t, T, K) => { // no guarantee the dream is the version that becomes real; it shows a variant, not a prophecy
    dreamBub(c, 560, 460, 140, T, 1); arrowN(c, [720, 460], [1000, 460], NP.e, 4, 1, 18); const gu = uu(t, K[0] - .3, .4, EZ.back); if (gu > 0) qN(c, 860, 360, 50 * gu, gu); niceScene(c, 1240, 540, .8, T, uu(t, K[1] - .5, .5)); const vu = uu(t, K[2] - .5, .6); if (vu > 0) { shelfN(c, 960, 760, 700, 1, T, 7, vu, vu); }
    const pu = uu(t, K[3] - .4, .4, EZ.back); if (pu > 0) { nl(c, cpts(1560, 420, 70, 40), NP.d, 4, pu); G(c, 1560, 420, 60, col(NP.d), .4 * pu); crossN(c, 1560, 420, 90 * uu(t, K[3], .3), uu(t, K[3], .3), 12); }
  }, ['guarantee', 'real', 'variant', 'prophecy'], .03],
]);
seq('c12_7', [
  [null, (c, t, T, K) => { // pay attention to the feeling a dream leaves you with: the lightness or heaviness about a goal
    bedN(c, 360, 900, 840, .6); rig(c, 760, 840, 300, { ...PZ.sitS, fac: 1, hd: -.1 }, NP.you); const fu = uu(t, K[0] - .4, .5); G(c, 760, 640, 120, col(NP.b), .4 * fu); const lu = uu(t, K[1] - .4, .5); if (lu > 0) { for (let k = 0; k < 2; k++) nl(c, cr([[1200, 400 - k * 10], [1260, 360 - k * 10], [1330, 380 - k * 10]], 6), WHT, 3, lu); const y = 420 + 20 * Math.sin(T * 1.5); nl(c, [[1180, y], [1340, y - 40]], WHT, 3, lu); }
    const hu = uu(t, K[2] - .4, .5); if (hu > 0) { box(c, 1300, 760, 110, 90, NP.e, 5, hu); nl(c, cpts(1300, 700, 20, 20), NP.e, 3, hu); }
  }, ['feeling', 'lightness', 'heaviness'], .03],
  ['and', (c, t, T, K) => { // take your ideas seriously when they show up out of nowhere: in the shower, on a walk, half asleep
    const S = [(x, y) => { nl(c, [[x - 60, y - 160], [x + 60, y - 160]], NP.a, 4, 1); for (let k = 0; k < 10; k++) { const ph = (t * 1.4 + k / 10) % 1; nl(c, [[x - 50 + k * 10, y - 150 + ph * 220], [x - 52 + k * 10, y - 136 + ph * 220]], NP.a, 2, (1 - ph) * .8); } rig(c, x, y + 120, 200, PZ.stand, NP.you, { glow: .4 }); }, (x, y) => { rig(c, x, y + 120, 200, walkP(t * 4), NP.you, { glow: .4 }); nl(c, [[x - 120, y + 120], [x + 120, y + 120]], NP.e, 3, .6); }, (x, y) => { bedN(c, x - 140, x + 140, y + 60, .8); lyingFig(c, x, y, 160, NP.you, 1); }];
    S.forEach((f, k) => { const u = uu(t, K[k] - .5, .5); if (u <= 0) return; const x = 460 + k * 500, y = 560; c.save(); c.globalAlpha *= u; f(x, y); c.restore(); const bu = uu(t, K[k], .4, EZ.back); if (bu > 0) bulbN(c, x + 90, y - 200, .7 * bu, bu, NP.c); });
  }, ['shower', 'walk', 'asleep'], .03],
  [['in', 1], (c, t, T, K) => { // in Zeland's model those aren't random: that's the soul bringing something back
    const ru = uu(t, K[0] - .3, .3, EZ.back); for (let k = 0; k < 4; k++) coin2(c, 520 + k * 50, 400 + (k % 2) * 30, 30, T * 3 + k, .6 * (1 - ru)); if (ru > 0) crossN(c, 600, 410, 90 * ru, ru, 12);
    headT(c, 1200, 720, 2.2, col(NP.you), 5, 1); const bu = uu(t, K[1] - .6, 2.0, EZ.io); const p = mixV([1700, 240], [1190, 560], bu); G(c, p[0], p[1], 60, col(NP.b), .8); G(c, p[0], p[1], 14, WHT, 1); if (bu > .3) comet(c, cr([[1700, 240], [1500, 300], p], 6), 1, .6, NP.b, 4, 1); if (bu >= 1) G(c, 1190, 560, 220, col(NP.b), .2);
  }, ['random', 'soul', 'back'], .03],
]);
seq('c12_8', [
  [null, (c, t, T, K) => { // is any of that literally true? we'll get to it at the end; as a way to respect your intuition, not a bad one
    const qu = uu(t, K[0] - .3, .4, EZ.back); qN(c, 760, 460, 140 * qu, qu); const eu = uu(t, K[1] - .4, .6); nl(c, [[400, 800], [1520, 800]], NP.e, 3, eu); if (eu > 0) { G(c, 1520, 800, 30, col(NP.c), eu); arrowN(c, [1360, 720], [1500, 790], NP.c, 4, eu, 16); } const iu = uu(t, K[2] - .3, .6); if (iu > 0) { G(c, 1260, 460, 100, col(NP.b), .6 * iu); heartN(c, 1260, 460, 2.4, NP.b, iu); }
  }, ['true', 'end', 'intuition', 'respect'], .04],
]);

// ---------------- IX. THE FLOW ----------------
seq('c7_1', [
  [null, (c, t, T, K) => { // once you've picked a direction, the worst thing you can do is fight the current
    for (let k = 0; k < 7; k++) { const y = 360 + k * 80, ph = (t * .6 + k * .13) % 1; nl(c, [[1700 - ph * 1500, y], [1640 - ph * 1500, y]], NP.a, 3, .7); } rowboat(c, 960 - 20 * Math.sin(t), 620, 1.6, T, 1, 1); const fu = uu(t, K[1] - .3, .5); if (fu > 0) for (let k = 0; k < 3; k++) G(c, 900 + k * 20, 400 + ((t * 40 + k * 20) % 60), 8, col(NP.a), fu);
  }, ['direction', 'fight', 'current'], .04],
]);
seq('c7_2', [
  [null, (c, t, T, K) => { // events move like water: a flow of variants taking the path of least resistance
    const bank = (y0, s) => { const P0 = []; for (let x = 200; x <= 1720; x += 10) P0.push([x, y0 + 26 * Math.sin(x * .006 + s)]); return P0; }; nl(c, bank(340, 0), NP.e, 4, .8); nl(c, bank(820, 2), NP.e, 4, .8); for (let k = 0; k < 9; k++) { const y = 400 + k * 46, ph = (t * .5 + k * .17) % 1; nl(c, [[1720 - (1 - ph) * 1500, y], [1720 - (1 - ph) * 1500 + 90, y]], NP.a, 2, .35 * Math.sin(Math.PI * ph)); } const rocks = [[700, 460, 70], [960, 640, 90], [1240, 420, 60], [1300, 720, 80]]; rocks.forEach(([x, y, r]) => stoneN(c, x, y, r, 1)); const P1 = cr([[260, 540], [560, 560], [820, 560], [1100, 540], [1420, 560], [1700, 540]], 10), P2 = cr([[260, 600], [560, 640], [800, 760], [1100, 560], [1500, 600], [1700, 620]], 10);
    flowP(c, P1, T, 26, NP.c, .25, 9, uu(t, K[0] - .4, .6)); flowP(c, P2, T, 20, NP.a, .2, 8, uu(t, K[1] - .4, .6), 5); const ru = uu(t, K[2] - .4, .6); if (ru > 0) nl(c, P1, NP.c, 3, ru * .5);
  }, ['water', 'flow', 'resistance'], .03],
  [['the', 1], (c, t, T, K) => { // trouble starts when your mind insists on its own route: every step locked in, every detour a disaster
    const rocks = [[700, 540, 70], [1100, 540, 90]]; rocks.forEach(([x, y, r]) => stoneN(c, x, y, r, 1)); c.save(); c.setLineDash([12, 12]); nl(c, [[300, 540], [1620, 540]], NP.a, 4, uu(t, K[0] - .4, .6)); c.restore(); gearN(c, 300, 400, 50, 0, NP.a, uu(t, K[1] - .4, .4), 8); padlockN(c, 420, 400, .3, 0, uu(t, K[1] - .4, .4), NP.a);
    const du = uu(t, K[2] - .4, .5); for (const [x] of rocks) if (du > 0) { G(c, x, 540, 120, col(NRED), .35 * du * (.6 + .4 * Math.sin(T * 8))); lab(c, '!', x, 400, 60, du, 'r'); }
  }, ['route', 'locked', 'disaster'], .03],
]);
seq('c7_3', [
  [null, (c, t, T, K) => { // loosen your grip: know where you're going, but stop micromanaging the how
    const lu = uu(t, K[0] - .4, 1.0, EZ.io); handOpen(c, 700, 600, 2, lu, 1, NP.you); nl(c, [[700, 540], [700, 300]], NP.e, 3, 1 - lu * .7); const gu = uu(t, K[1] - .4, .5); if (gu > 0) { G(c, 1400, 300, 60, col(NP.c), gu); nl(c, cpts(1400, 300, 40, 30), NP.c, 3, gu); }
    const mu = uu(t, K[2] - .4, .5); if (mu > 0) { const P0 = []; for (let k = 0; k <= 40; k++) P0.push([900 + k * 12, 600 - k * 7 + 30 * Math.sin(k * 1.9)]); nl(c, P0, NRED, 3, mu * (1 - uu(t, K[2] + .4, .5))); crossN(c, 1100, 450, 50 * uu(t, K[2] + .2, .3), uu(t, K[2] + .2, .3), 8); }
  }, ['loosen', 'going', 'micromanaging'], .03],
  ['let', (c, t, T, K) => { // let things unfold, and look for the opening instead of fighting the rock
    stoneN(c, 900, 520, 110, 1); stoneN(c, 1100, 700, 90, 1); stoneN(c, 860, 760, 80, 1); const u = cl(t / 4.6); const P = cr([[300, 620], [700, 620], [1000, 610], [1300, 620], [1700, 600]], 10); for (let k = 0; k < 6; k++) { const ph = (t * .4 + k / 6) % 1; nl(c, [[300 + ph * 1400, 560 + k * 20], [360 + ph * 1400, 560 + k * 20]], NP.a, 2, .4); }
    const p = ptAt(P, u); rowboat(c, p[0], p[1] - 20, 1.0, T, 1, 0); const ou = uu(t, K[1] - .4, .5); if (ou > 0) { nl(c, cpts(1000, 612, 60, 40, 30), NP.c, 3, ou); G(c, 1000, 612, 80, col(NP.c), .3 * ou); }
  }, ['unfold', 'opening', 'rock'], .03],
]);
seq('c7_4', [
  [null, (c, t, T, K) => { // coordinating intention: when something negative happens, decide it's actually positive
    note(c, 'COORDINATING INTENTION', 960, 230, { size: 44, k: 'g', u: (t - K[0] + .8) * 1.1 }); const nu = uu(t, K[1] - .4, .5); const fu = uu(t, K[2] - .2, 1.0, EZ.io); c.save(); c.translate(960, 560); c.scale(Math.max(.05, Math.abs(Math.cos(fu * Math.PI))), 1); if (fu < .5) { cloudN(c, 0, 0, 130 * nu, T, 0, nu, NRED, 3); } else { sunN2(c, 0, 0, 70, T, 1); } c.restore();
    const pu = uu(t, K[3] - .3, .5); if (pu > 0) G(c, 960, 560, 300, col(NP.c), .15 * pu);
  }, ['coordinating', 'negative', 'decide', 'positive'], .03],
]);
seq('c7_5', [
  [null, (c, t, T, K) => { // missed the train? fine: something better's lining up
    nl(c, [[160, 700], [1760, 700]], NP.e, 4, .8); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); const tu = uu(t, 0, 2.4, EZ.i); trainN(c, lerp(760, 1900, tu), 630, 1, 1); rig(c, 380, 900, 260, t > K[1] - .3 ? { ...PZ.shrug, fac: 1 } : { ...PZ.reach, fac: 1 }, NP.you); const bu = uu(t, K[2] - .8, 1.4, EZ.o); if (bu > 0) { trainN(c, lerp(-900, 700, bu), 630, 1, bu); G(c, lerp(-700, 930, bu), 630, 260, col(NP.c), .15 * bu); }
  }, ['train', 'fine', "better's"], .04],
  [['the', 1], (c, t, T, K) => { // the deal fell through? good: that one would've been a mess
    const fu = uu(t, K[0] - .3, .8, EZ.i); for (const s of [-1, 1]) { c.save(); c.translate(760 + s * 40 * fu, 520 + 200 * fu * fu); c.rotate(s * .4 * fu); pageN(c, s * 50, 0, 100, 260, NP.a, 1, 1); c.restore(); } const gu = uu(t, K[1] - .3, .4, EZ.back); if (gu > 0) checkN(c, 1100, 400, .14 * gu, gu); const mu = uu(t, K[2] - .5, .6); if (mu > 0) { const P0 = []; for (let k = 0; k < 40; k++) P0.push([1260 + 80 * Math.sin(k * 1.3) + k * 4, 600 + 70 * Math.cos(k * 2.1)]); nl(c, P0, NRED, 2, mu * .6); }
  }, ['deal', 'good', 'mess'], .04],
  [["it's", 0], (c, t, T, K) => { // not pretending it's all sunshine: choosing how you hold an event, because the mirror reflects whichever way you hold it
    const xu = uu(t, K[0] - .3, .3, EZ.back); sunN2(c, 420, 360, 50, T, .6); if (xu > 0) crossN(c, 420, 360, 70 * xu, xu, 10); const ru = uu(t, K[1] - .4, 1.2, EZ.io); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 760, 900, 340, { ...PZ.standS, fac: 1, sr: 1.5, er: .3 }, NP.you); c.save(); c.translate(960, 560); c.scale(Math.max(.05, Math.abs(Math.cos(ru * Math.PI))), 1); box(c, 0, 0, 150, 110, ru < .5 ? NRED : NP.c, 5, 1); if (ru >= .5) sunN2(c, 0, 0, 22, T, 1); c.restore();
    const mu = uu(t, K[3] - .5, .6); mirrorN(c, 1380, 560, 400, 640, T, mu, NP.a, () => { rig(c, 1380, 900, 340, { ...PZ.standS, fac: -1, sr: 1.5, er: .3 }, NP.you, { a: .7, glow: .5 }); box(c, 1180, 560, 150, 110, ru < .5 ? NRED : NP.c, 5, .7); if (ru >= .5) sunN2(c, 1180, 560, 22, T, .7); });
  }, ['sunshine', 'choosing', 'hold', 'mirror'], .03],
]);
seq('c7_6', [
  [null, (c, t, T, K) => { // remember the spiral? bad event, bad reaction, worse event. break it at the very first link.
    const P = [[520, 540, 'event'], [960, 540, 'reaction'], [1400, 540, 'worse']]; P.forEach(([x, y], k) => { const u = uu(t, K[k + 1] - .4, .4, EZ.back); if (u > 0) { nl(c, cpts(x, y, 110 * u, 50, 70 * u), NRED, 6, u); G(c, x, y, 120, col(NRED), .2 * u); } }); for (let k = 0; k < 2; k++) chainN(c, [P[k][0] + 110, 540], [P[k + 1][0] - 110, 540], uu(t, K[k + 2] - .4, .4), NRED);
    const bu = uu(t, K[4] - .4, .5, EZ.back); if (bu > 0) { scissorsN(c, 740, 540, 1.2, (Math.sin(t * 10) + 1) / 2 * (1 - bu), 1); shock(c, t, K[4], 740, 540, NP.c, 200, .6); }
  }, ['spiral', ['bad', 0], 'reaction', 'worse', 'break'], .03],
]);
seq('c7_7', [
  [null, (c, t, T, K) => { // when something goes right, don't brace for the other shoe to drop
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 960, 900, 360, t > K[1] - .3 && t < K[2] + .6 ? { ...PZ.shock, fac: 1 } : PZ.cheer, NP.you); const su = uu(t, K[2] - .8, .9, EZ.i); if (su > 0) { const y = lerp(150, 420, su); nl(c, cr([[920, y], [1000, y], [1020, y + 30], [900, y + 30], [920, y]], 3), NP.e, 5, 1); } const xu = uu(t, K[2] + .2, .3, EZ.back); if (xu > 0) crossN(c, 960, 380, 90 * xu, xu, 12);
  }, ['right', 'brace', 'shoe'], .04],
  ['he', (c, t, T, K) => { // waves of fortune: good events arrive in runs. stay open, keep your signal steady, and ride it.
    const P = waveLine(c, 160, 1760, 620, 90, T, NP.c, 1); for (let k = 0; k < 6; k++) { const x = 260 + ((k * 280 + t * 120) % 1500), y = 620 + 90 * Math.sin(x * .008 + T * 1.6) + 27 * Math.sin(x * .021 - T * 2.3) - 60; G(c, x, y, 20, col(NP.c), uu(t, K[0] - .3, .5)); G(c, x, y, 6, WHT, uu(t, K[0] - .3, .5)); }
    const x = 960, y = 620 + 90 * Math.sin(x * .008 + T * 1.6) + 27 * Math.sin(x * .021 - T * 2.3) - 24; surfN(c, x, y, 1.1, T, uu(t, K[2] - 1.2, .8));
  }, ['fortune', 'runs', 'ride'], .03],
]);

// ---------------- X. THE FILM ----------------
seq('c13_1', [
  [null, (c, t, T, K) => { // years after the original books, Zeland released something stranger: Tufti the Priestess
    for (let k = 0; k < 5; k++) bookV(c, 460 + k * 90, 560, .8, .5, [NP.c, NP.a, NP.d, NP.b, NP.c][k]); const nu = uu(t, K[0] - .4, .6, EZ.back); if (nu > 0) { bookV(c, 1300, 540, 1.6 * nu, nu, NP.you); G(c, 1300, 540, 240, col(NP.you), .15 * nu); } note(c, 'TUFTI THE PRIESTESS', 1300, 820, { size: 44, k: 'g', u: (t - K[1] + .2) * 1.2 });
  }, ['released', 'tufti', ['priestess', 0]], .03],
  ['and', (c, t, T, K) => { // narrated by a priestess of the Temple of Isis from 3,000 years ago, who calls her readers her little freaks
    const tu = uu(t, K[0] - .5, .8); for (let k = 0; k < 6; k++) { nl(c, [[620 + k * 136, 860], [620 + k * 136, 520]], NP.a, 5, tu); } nl(c, [[560, 520], [1360, 520], [960, 360], [560, 520]], NP.a, 5, tu); nl(c, [[560, 870], [1360, 870]], NP.a, 5, tu); note(c, '3,000 YEARS AGO', 960, 260, { size: 44, k: 'g', u: (t - K[1]) * 1.3 });
    const fu = uu(t, K[2] - .4, .6); if (fu > 0) for (let k = 0; k < 10; k++) { const an = k * TAU / 10 + T; G(c, 960 + Math.cos(an) * 200, 700 + Math.sin(an) * 60, 10, col([NP.c, NP.b, NP.d][k % 3]), fu); }
  }, ['temple', 'thousand', 'freaks'], .03],
]);
seq('c13_2', [
  [null, (c, t, T, K) => { // one image: reality as a film. you're a character walking through a movie.
    const fu = uu(t, K[1] - .5, .6); filmN(c, 540, T * fu, uu(t, K[0] - .4, .5), (x, y, k) => { nl(c, [[x - 120, y + 80], [x + 120, y + 80]], NP.e, 2, .6); treeN(c, x + 60, y + 80, .15, T, NP.a, .7, k + 3, 4); }); const cu = uu(t, K[2] - .4, .5); if (cu > 0) rig(c, 960, 620, 150, walkP(t * 4), NP.you, { a: cu });
  }, ['image', 'film', 'character'], .03],
  ['most', (c, t, T, K) => { // most of the time, you don't know you're in one
    box(c, 960, 500, 1100, 620, NP.a, 5, 1); for (const s of [-1, 1]) { nl(c, cr([[960 + s * 550, 190], [960 + s * 500, 420], [960 + s * 530, 810]], 6), NP.b, 4, .7); } c.save(); c.beginPath(); c.rect(410, 190, 1100, 620); c.clip(); c.translate(-(t * 60 % 400), 0); mini(c, 960, 520, .55, () => streetScene(c, T, 1, false)); c.restore(); for (let k = 0; k < 12; k++) nl(c, cpts(470 + k * 90, 950, 40, 30, 20), NP.e, 3, .5); rig(c, 960, 760, 200, { ...PZ.reach, fac: 1, hd: .15 }, NP.you, { glow: .6 }); for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; lab(c, 'z', 1020 + ph * 60, 520 - ph * 70, 34, 1 - ph, 'w'); }
  }, ['know'], .04],
]);
seq('c13_3', [
  [null, (c, t, T, K) => { // two screens: the outer screen (the world in front of you) and the inner screen (the thoughts in your head)
    const ou = uu(t, K[0] - .4, .6); box(c, 1260, 540, 560, 380, NP.a, 5, ou); c.save(); c.globalAlpha *= ou; mini(c, 1260, 560, .28, () => streetScene(c, T, 1, true)); c.restore(); note(c, 'OUTER SCREEN', 1260, 800, { size: 32, u: ou * 2 });
    headT(c, 600, 830, 1.6, col(NP.you), 5, 1); const iu = uu(t, K[1] - .4, .6); thinkBub(c, 600, 360, 115 * iu, NP.d, iu, () => { for (let k = 0; k < 6; k++) G(c, 540 + (k % 3) * 60, 330 + Math.floor(k / 3) * 60, 14, col([NP.d, NRED, NP.b][k % 3]), .8 + .2 * Math.sin(T * 3 + k)); }); note(c, 'INNER SCREEN', 640, 548, { size: 30, u: (t - K[1]) * 1.4 });
  }, ['outer', 'inner', 'thoughts'], .03],
  ['most', (c, t, T, K) => { // dissolved in one or the other: swept along outside, or lost in our own heads: asleep inside the movie
    const su = uu(t, K[1] - .5, 1.2, EZ.io), lu = uu(t, K[2] - .5, 1.2, EZ.io); box(c, 1300, 540, 520, 360, NP.a, 4, 1); thinkBub(c, 560, 380, 160, NP.d, 1); const p = t < K[2] - .5 ? mixV([960, 760], [1300, 600], su) : mixV([1300, 600], [560, 380], lu); rig(c, p[0], p[1] + 80, 140 * (1 - .3 * Math.max(su, lu)), PZ.slump, NP.you, { glow: .5, a: lerp(1, .6, Math.max(su, lu)) });
    const au = uu(t, K[3] - .4, .6); if (au > 0) for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; lab(c, 'z', p[0] + 40 + ph * 50, p[1] - 80 - ph * 60, 30, au * (1 - ph), 'w'); }
  }, ['dissolved', 'swept', 'lost', 'asleep'], .03],
]);
seq('c13_4', [
  [null, (c, t, T, K) => { // the first move: wake up. notice where your attention is right now.
    const wu = uu(t, K[0] - .3, .8, EZ.back); eyeN(c, 960, 480, 2.0, T, { open: wu }); if (wu >= 1) shock(c, t, K[0] + .5, 960, 480, NP.c, 400, .8); const nu = uu(t, K[2] - .4, .5); if (nu > 0) { const P = [960 + 300 * Math.cos(t * 1.3), 760 + 60 * Math.sin(t * 2.1)]; G(c, P[0], P[1], 30, col(NP.c), nu); nl(c, cpts(P[0], P[1], 40, 30), NP.c, 3, nu); }
  }, ['wake', 'notice', ['attention', 0]], .03],
  [['am', 0], (c, t, T, K) => { // am I in the scene, or am I being dragged by it?
    box(c, 960, 540, 1100, 560, NP.a, 4, .7); const du = uu(t, K[1] - .5, 1.6, EZ.io); rig(c, lerp(760, 1300, du), 760, 260, du > 0 ? { ...PZ.shock, fac: 1, tor: -.3 } : PZ.standS, NP.you); if (du > 0) nl(c, [[lerp(760, 1300, du) + 40, 620], [1500, 600]], NP.e, 3, du); G(c, 760, 760, 120, col(NP.c), .25 * (1 - du));
  }, ['scene', 'dragged'], .04],
  [['the', 2], (c, t, T, K) => { // track your attention, like suddenly realizing you're in a dream
    const P0 = []; for (let k = 0; k <= 80; k++) { const s = t - k * .05; P0.push([960 + 420 * Math.sin(s * 1.1), 540 + 220 * Math.sin(s * 1.7 + 1)]); } nl(c, P0, NP.c, 3, .6); G(c, P0[0][0], P0[0][1], 30, col(NP.c), 1); const du = uu(t, K[1] - .4, .6); if (du > 0) { rig(c, 960, 900, 200, PZ.standS, NP.you, { glow: 1 + du }); G(c, 960, 800, 260, col(NP.you), .25 * du); }
  }, ['tracking', 'dream'], .03],
]);
seq('c13_5', [
  [null, (c, t, T, K) => { // pick a cue: every time you walk through a doorway, or unlock your phone, ask one question
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); doorN(c, 640, 880, .7, false, 1.1, uu(t, K[1] - .5, .5)); const wu = uu(t, K[1] - .3, 1.6, EZ.io); rig(c, lerp(460, 820, wu), 880, 300, wu > 0 && wu < 1 ? walkP(wu * 12) : PZ.standS, NP.you); const pu = uu(t, K[2] - .4, .5); if (pu > 0) { phoneN(c, 1300, 600, .9 * pu, pu, NP.c); nl(c, cpts(1300, 580, 40, 30), NP.c, 3, pu); }
    const qu = uu(t, K[3] - .4, .4, EZ.back); if (qu > 0) thinkBub(c, 960, 360, 80 * qu, NP.c, qu, () => qN(c, 960, 360, 50, 1));
  }, ['cue', 'doorway', 'phone', 'question'], .03],
  [['am'], (c, t, T, K) => { // am I awake right now? most people are surprised how rarely the answer is yes
    eyeN(c, 760, 480, 1.0, T, { open: .5 + .5 * Math.sin(T * .7) }); const R = rng(4); for (let k = 0; k < 20; k++) { const yes = k === 6 || k === 15, u = uu(t, K[1] - .5 + k * .05, .3); if (u <= 0) continue; const x = 1100 + (k % 5) * 90, y = 360 + Math.floor(k / 5) * 100; if (yes) nl(c, [[x - 16, y], [x - 4, y + 14], [x + 20, y - 16]], NP.c, 5, u); else { nl(c, [[x - 12, y - 12], [x + 12, y + 12]], NP.e, 3, u * .7); nl(c, [[x + 12, y - 12], [x - 12, y + 12]], NP.e, 3, u * .7); } }
  }, ['awake', 'surprised', 'yes'], .03],
]);
seq('c13_6', [
  [null, (c, t, T, K) => { // the second move: composing. stop arguing with the scene you're already standing in. that frame is done.
    note(c, 'COMPOSING', 960, 230, { size: 48, k: 'g', u: (t - K[0] + .3) * 1.3 }); for (let k = 0; k < 4; k++) { const x = 420 + k * 360; box(c, x, 560, 300, 220, k === 1 ? NP.you : NP.e, k === 1 ? 5 : 3, 1); } rig(c, 780, 640, 120, t > K[1] - .3 && t < K[2] - .3 ? { ...PZ.point, fac: 1 } : PZ.stand, NP.you, { glow: .6 });
    const au = uu(t, K[1] - .3, .3, EZ.back) * (1 - uu(t, K[2] - .3, .4)); if (au > 0) crossN(c, 780, 460, 60 * au, au, 10); const du = uu(t, K[2] - .3, .4, EZ.back); if (du > 0) padlockN(c, 780, 400, .35, 0, du, NP.a);
  }, ['composing', 'arguing', 'done'], .03],
  ['instead', (c, t, T, K) => { // instead you set the frames ahead of you: the scene you want to walk into next
    const pz = uu(t, 0, 3.5, EZ.io); c.save(); c.translate(960, 560); c.scale(1 + .35 * pz, 1 + .35 * pz); c.translate(-960 - 240 * pz, -560); for (let k = 0; k < 4; k++) { const x = 420 + k * 360; const fill = k >= 2 ? uu(t, K[0] - .5 + (k - 2) * .6, .8) : 0; frameScene(c, x, 560, 300, 220, T, 1, () => { if (k >= 2) niceScene(c, x, 640, .55, T, fill); }, k === 1 ? NP.you : (k >= 2 ? NP.c : NP.e)); } rig(c, 780, 640, 120, PZ.point, NP.you, { glow: .6 }); const nu = uu(t, K[1] - .4, .5); if (nu > 0) arrowN(c, [860, 700], [1050, 700], NP.c, 5, nu, 20); c.restore();
  }, ['frames', 'next'], .03],
]);
seq('c13_7', [
  [null, (c, t, T, K) => { // the weirdest part: an invisible braid, the intention plait, felt behind you around your shoulder blades
    rig(c, 960, 920, 600, { ...PZ.stand, side: 0 }, NP.e, { a: .5, glow: .3 }); const bu = uu(t, K[1] - .5, 1.0); if (bu > 0) braidN(c, 960, 520, lerp(520, 760, bu), T, bu); note(c, 'INTENTION PLAIT', 960, 230, { size: 46, k: 'g', u: (t - K[2] + .5) * 1.3 }); const su = uu(t, K[3] - .4, .5); if (su > 0) { G(c, 900, 520, 60, col(NP.c), su); G(c, 1020, 520, 60, col(NP.c), su); }
  }, ['weirdest', 'braid', ['plait', 0], 'blades'], .03],
  [['you', 2], (c, t, T, K) => { // wake up, activate the plait, hold the image of the scene you want, then let it go and carry on
    const au = uu(t, K[0] - .3, .5), iu = uu(t, K[1] - .4, .5), gu = uu(t, K[2] - .3, 1.4, EZ.o), cu = uu(t, K[3] - .4, 1.6); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); const x = 760 + 300 * cu; rig(c, x, 900, 340, cu > 0 ? walkP(t * 4) : PZ.standS, NP.you); eyeN(c, 560, 300, .4, T, { open: uu(t, 0, .5) });
    if (au > 0) braidN(c, x - 6, 640, 750, T, au); if (iu > 0) frameScene(c, lerp(1060, 1500, gu), lerp(460, 260, gu), 280, 200, T, iu * (1 - gu * .6), () => niceScene(c, lerp(1060, 1500, gu), lerp(530, 330, gu), .5, T, 1));
  }, ['activate', 'image', 'go', 'carry'], .03],
]);
seq('c13_8', [
  [null, (c, t, T, K) => { // strip away the costume and notice how neatly it fits everything else
    const cu = uu(t, K[0] - .4, 1.0, EZ.io); rig(c, 960, 900, 420, PZ.standS, NP.you); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); c.save(); c.translate(0, -300 * cu); c.globalAlpha *= 1 - cu * .6; nl(c, [[900, 470], [930, 330], [990, 330], [1020, 470]], NP.d, 5, 1); nl(c, cr([[880, 560], [840, 900], [1080, 900], [1040, 560]], 4), NP.d, 4, 1); c.restore();
  }, ['costume', 'fits'], .04],
  ['waking', (c, t, T, K) => { // waking up = noticing pendulums; not fighting the frame = the mirror's delay; composing the next = the target slide
    const rows = [[eyeN, K[0], (x, y) => pend(c, x, y - 90, 90, .5 * Math.sin(T * 1.6), 1, NP.b, 24)], [null, K[1], (x, y) => { mirrorN(c, x - 30, y, 90, 140, T, 1, NP.a); hourglassN(c, x + 60, y, .3, T, 1, NP.c); }], [null, K[2], (x, y) => frameScene(c, x, y, 160, 110, T, 1, () => niceScene(c, x, y + 40, .3, T, 1))]];
    rows.forEach(([, k0, f], k) => { const y = 360 + k * 200, u = uu(t, k0 - .5, .6); if (u <= 0) return; if (k === 0) eyeN(c, 640, y, .4, T, { a: u }); else if (k === 1) box(c, 640, y, 140, 100, NP.e, 4, u); else { box(c, 600, y, 100, 70, NP.you, 4, u); arrowN(c, [660, y], [720, y], NP.c, 3, u, 12); } don(c, [[760, y], [1160, y]], u, NP.e, 3, .8); c.save(); c.globalAlpha *= u; f(1300, y); c.restore(); });
  }, ['pendulums', 'delay', 'slide'], .03],
  ['same', (c, t, T, K) => { // same model, new outfit
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); rig(c, 760, 900, 380, PZ.standS, NP.e, { wire: 1 }); rig(c, 1160, 900, 380, { ...PZ.standS, fac: -1 }, NP.you); const ou = uu(t, K[1] - .4, .6); if (ou > 0) { nl(c, [[1100, 470], [1130, 360], [1190, 360], [1220, 470]], NP.d, 5, ou); }
    const eu = uu(t, 0, .5); lab(c, '=', 960, 700, 90, eu, 'w');
  }, ['model', 'outfit'], .04],
]);
