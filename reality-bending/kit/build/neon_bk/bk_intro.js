// BOOKATORY SAMPLE: V1 cold open in Neon 2, with real photos worked into the drawing (photoN, bk_photo.js).
// Photos: beach (dream life), fridge (fridge magnets), basil (St Basil's, Russia), pend (Foucault pendulum, Smithsonian CC0),
// surf (surfer), rail (railway switch), amethyst (crystals). All Unsplash License or CC0.
function bkFloor(c, a = .5) { nl(c, [[160, 880], [1760, 880]], NP.e, 3, a); }
seq('intro_1', [
  [null, (c, t, T, K) => { // right now there's a version of you that already has the life you keep daydreaming about
    bkFloor(c); rig(c, 560, 880, 360, { ...PZ.think, fac: 1, hd: -.15 + .04 * Math.sin(t * 1.3) }, NP.you);
    const du = uu(t, K[0] - .8, .8, EZ.back), R = 300 * du; thinkBub(c, 1140, 440, R, NP.c, du);
    for (let k = 0; k < 3; k++) G(c, 720 + k * 60, 560 - k * 50, 10 + k * 4, col(NP.c), uu(t, K[0] - 1.2 + k * .2, .3));
    const me = g => rig(g, 1150, 620, 130, { ...PZ.cheer, hd: .08 * Math.sin(t * 2) }, NP.you, { glow: .7, a: uu(t, K[0] - .2, .5) });
    if (du > .05) { me(c); photoN(c, 'beach', { x: 1140, y: 440, w: 2 * (R - 16), h: 2 * (R - 16), shape: 'circle', t: t - (K[1] - .9), frame: NP.c, fy: .6, dur: 6, zoom: [1.02, 1.1], over: me }); }
  }, ['version', 'life'], .04],
  [['same', 0], (c, t, T, K) => { // same face. same name. same questionable sleep schedule.
    bkFloor(c); mirrorN(c, 960, 560, 6, 700, T, .5, NP.e); rig(c, 700, 880, 380, { ...PZ.standS, fac: 1 }, NP.you); rig(c, 1220, 880, 380, { ...PZ.standS, fac: -1 }, NP.c, { glow: 1.2 }); const fu = uu(t, 0, .4); for (const x of [700, 1220]) nl(c, cpts(x, 510, 56, 40), NP.you, 3, fu * .6);
    const nu = uu(t, K[0] + .4, .4, EZ.back); for (const x of [700, 1220]) { box(c, x, 640, 110 * nu, 50 * nu, NP.a, 3, nu); nl(c, [[x - 36, 640], [x + 36, 640]], NP.a, 3, nu * .7); }
    const su = uu(t, K[2] - .8, .5); if (su > 0) { moonN(c, 960, 300, 50, su); for (const x of [700, 1220]) for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; lab(c, 'z', x + 60 + ph * 60, 440 - ph * 100, 30 + ph * 10, su * (1 - ph), 'w'); } }
  }, ['face', 'name', 'schedule'], .04],
]);
seq('intro_2', [
  [null, (c, t, T, K) => { // the only real difference: that version stopped trying so hard to get there
    const sx = 560; nl(c, [[160, 900], [sx + 220, 560]], NP.e, 4, .7); const p = .5 + .03 * Math.sin(T * 3); const bx = lerp(160, sx + 220, p), by = lerp(900, 560, p); boulderN(c, bx + 70, by - 20, 70, 1); rig(c, bx - 50, by + 50, 220, { ...PZ.pushS, fac: 1, tor: .4 }, NP.you, { a: 1 });
    const su = uu(t, K[1] - .4, .6); nl(c, [[1140, 900], [1760, 900]], NP.e, 3, .6); rig(c, 1420 + 40 * Math.sin(t), 900, 300, su > .5 ? { ...PZ.standS, fac: 1, sr: -.3, er: .3 } : walkP(t * 3), NP.c, { glow: 1 }); if (su > 0) G(c, 1420, 700, 200, col(NP.c), .12 * su);
    const du = uu(t, K[2] - .3, .4); if (du > 0) for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; G(c, bx - 40 + k * 12, by - 120 + ph * 50, 7, col(NP.a), du * (1 - ph)); }
    // "get there": the same dream photo, already hanging above the relaxed version
    photoN(c, 'beach', { x: 1440, y: 400, w: 440, h: 270, rot: .03, t: t - (K[3] - .7), frame: NP.c, fy: .6, dur: 5 });
    const lu = uu(t, K[3] - .3, .6); if (lu > 0) don(c, [[1430, 590], [1430, 548]], lu, NP.c, 3, .7);
  }, ['difference', 'stopped', 'hard', 'there'], .04],
  [['that', 1], (c, t, T, K) => { // that sounds like something off a fridge magnet
    fridgeN(c, 900, 560, 1.4, 1); bkFloor(c);
    const mt = t - (K[0] - .55); photoN(c, 'fridge', { x: 900, y: 668, w: 278, h: 352, t: mt, frame: NP.b, r: 6, inset: 0, fw: 4, dur: 4, zoom: [1.0, 1.08], fx: .52, fy: .62 });
    const mu = uu(mt, 0, .4, EZ.back); 
    rig(c, 1360, 880, 300, { ...PZ.shrug, hd: .1 * Math.sin(t * 1.6) }, NP.you, { a: uu(t, .1, .4) });
    const pu = bump(t, K[1] - .1, .9); if (pu > 0) nl(c, cpts(900, 668, 210 + 90 * uu(t, K[1] - .1, .9), 70), NP.b, 3, .5 * pu);
  }, ['fridge', 'magnet'], .04],
]);
seq('intro_3', [
  [null, (c, t, T, K) => { // but stick with me: in the mid-2000s, a Russian author named Vadim Zeland
    for (let k = 0; k < 14; k++) { const R0 = rng(k + 40), x = 460 + R0() * 600, y = 340 + R0() * 360; G(c, x + 10 * Math.sin(t * .7 + k), y, 6 + R0() * 6, col(NP.a), .5 * (.6 + .4 * Math.sin(T * 2 + k))); }
    photoN(c, 'basil', { x: 720, y: 565, w: 390, h: 510, t: t - .05, pdelay: .15, frame: NP.a, fy: .3, dur: 5.5, zoom: [1.03, 1.12], pan: [0, -.2, 0, .2] });
    note(c, 'MID-2000s', 720, 252, { size: 56, k: 'g', u: (t - K[0] + .3) * 1.4 }); note(c, 'RUSSIA', 720, 880, { size: 30, k: 's', u: (t - K[1]) * 1.6 });
    const zu = uu(t, K[2] - .5, .7); if (zu > 0) { nl(c, [[1300, 720], [1620, 720]], NP.a, 4, zu * .8); nl(c, [[1330, 720], [1330, 860]], NP.a, 3, zu * .6); nl(c, [[1590, 720], [1590, 860]], NP.a, 3, zu * .6); nl(c, [[1170, 860], [1720, 860]], NP.e, 3, zu * .5);
      rig(c, 1400, 860, 300, { ...PZ.writeS, hd: .06 * Math.sin(t * 2) }, NP.a, { a: zu, wire: 1 }); const pg = (t * 1.3) % 1; nl(c, [[1460, 712], [1520 + 30 * pg, 712]], NP.c, 3, zu * .8);
      note(c, 'VADIM ZELAND', 1440, 470, { size: 40, k: 'w', u: (t - K[2]) * 1.3 }); }
  }, ['mid2000s', 'russian', 'vadim'], .03],
  ['published', (c, t, T, K) => { // published a series of books that turned this exact idea into a full system
    const bu = uu(t, K[0] - .4, 1.4); for (let k = 0; k < 5; k++) { const u = cl(bu * 5 - k); if (u > 0) bookV(c, 760 + k * 100, lerp(300, 620, EZ.o(u)), 1.0, u, [NP.c, NP.a, NP.d, NP.b, NP.c][k]); }
    nl(c, [[620, 710], [1300, 710]], NP.e, 3, .6); const su = uu(t, K[1] - .4, .6); if (su > 0) { nl(c, cpts(960, 620, 360, 80, 200), NP.you, 3, su * .6); G(c, 960, 620, 400, col(NP.you), .08 * su); for (let k = 0; k < 6; k++) { const an = T * .4 + k * TAU / 6; G(c, 960 + Math.cos(an) * 360, 620 + Math.sin(an) * 200, 12, col(NP.c), su); } }
  }, ['books', 'system'], .04],
  ['rules', (c, t, T, K) => { // rules. mechanics.
    const ru = uu(t, 0, .5); for (let k = 0; k < 6; k++) { const u = uu(t, k * .1, .3); nl(c, [[460, 360 + k * 60], [460 + 380 * u * (k % 2 ? .8 : 1), 360 + k * 60]], NP.a, 4, ru); G(c, 430, 360 + k * 60, 10, col(NP.c), u); }
    const mu = uu(t, K[0] - .4, .5); for (const [x, y, r, d] of [[1240, 460, 110, 1], [1440, 400, 70, -1], [1420, 600, 80, -1]]) gearN(c, x, y, r * mu, T * d, NP.c, mu, 10);
  }, ['mechanics'], .04],
  ['and', (c, t, T, K) => { // strange vocabulary: pendulums (a real Foucault pendulum), the space of variants, importance, outer intention
    const X = [480, 800, 1120, 1440], Y = 520, I = [null, (x, y) => { for (let k = 0; k < 4; k++) box(c, x - 60 + k * 40, y, 26, 70 + (k % 2) * 20, NP.a, 3, 1); }, (x, y) => { boulderN(c, x, y + 30, 50, 1); G(c, x, y, 60, col(NRED), .3); }, (x, y) => { arrowN(c, [x - 70, y + 30], [x + 70, y - 30], NP.c, 5, 1, 18); }];
    const vu = uu(t, 0, .4); X.forEach((x, k) => { if (uu(t, K[k] - .4, .4) < 1) box(c, x, Y, 300, 200, NP.e, 3, .4 * vu); }); note(c, 'VOCABULARY', 960, 300, { size: 48, k: 'g', u: (t - K[4] + .3) * 1.4 });
    ['PENDULUMS', 'SPACE OF VARIANTS', 'IMPORTANCE', 'OUTER INTENTION'].forEach((s, k) => { const u = uu(t, K[k] - .4, .4, EZ.back); if (u <= 0) return; const x = X[k];
      if (k === 0) photoN(c, 'pend', { x, y: Y, w: 270 * Math.min(1, u), h: 180 * Math.min(1, u), t: t - (K[0] - .4), frame: NP.b, r: 8, inset: 12, fw: 4, fy: .35, dur: 7, zoom: [1.05, 1.15] });
      else { box(c, x, Y, 300 * u, 200 * u, NP.a, 4, u); c.save(); c.globalAlpha *= cl(u); I[k](x, Y - 10); c.restore(); }
      note(c, s, x, Y + 150, { size: 28, k: k === 0 ? 'p' : 'w', u: u * 2 }); });
  }, ['pendulums', 'space', 'importance', 'intention', 'vocabulary'], .03],
]);
seq('intro_4', [
  [null, (c, t, T, K) => { // he called it Reality Transurfing; it's had a cult following ever since
    waveLine(c, 200, 1720, 640, 34, T, NP.c, .9);
    photoN(c, 'surf', { x: 960, y: 520, w: 720, h: 420, t: t - .05, frame: NP.c, fy: .45, dur: 6, zoom: [1.03, 1.12], pan: [-.25, 0, .25, 0] });
    const sx = 1530 + 40 * Math.sin(t * .8), sy = 640 + 34 * Math.sin(sx * .008 + T * 1.6) + 10 * Math.sin(sx * .021 - T * 2.3) - 14; surfN(c, sx, sy, .55, T, uu(t, .3, .6));
    note(c, 'REALITY TRANSURFING', 960, 230, { size: 58, k: 'g', u: (t - K[0] + .6) * 1.1 });
    const fu = uu(t, K[1] - .5, .8); if (fu > 0) crowd(c, 960, 900, 11, 110, 100, NP.a, fu);
  }, ['reality', 'following'], .03],
  ['so', (c, t, T, K) => { // so in this video we're breaking the whole thing down
    rig(c, 420, 880, 280, { ...PZ.point, fac: 1 }, NP.you, { a: uu(t, 0, .4) }); bkFloor(c, .4);
    const s = uu(t, K[0] - .2, 1.3, EZ.io), cx = 1060, cy = 500;
    if (s <= .02) { bookV(c, cx, cy, 2.4, 1, NP.c); G(c, cx, cy, 300, col(NP.c), .08); }
    else [[-1, -1, NP.c], [1, -1, NP.a], [-1, 1, NP.d], [1, 1, NP.b]].forEach(([dx, dy, cc], q) => { const off = 150 * s, x = cx + dx * (72 + off), y = cy + dy * (96 + off * .8); c.save(); c.translate(x, y); c.rotate(dx * dy * .12 * s); box(c, 0, 0, 144, 192, cc, 4, 1); const iu = uu(t, K[0] + .3 + q * .15, .5, EZ.back); if (iu > 0) { c.globalAlpha *= cl(iu); c.scale(iu, iu);
      if (q === 0) { for (let j = -1; j <= 1; j++) nl(c, [[j * 34, 60], [j * 10, -50]], cc, 3, .9); } else if (q === 1) pend(c, 0, -60, 70, Math.sin(T * 2.2) * .5, 1, NP.b, 20); else if (q === 2) gearN(c, 0, 0, 44, T, cc, 1, 9); else { const P = []; for (let x2 = -54; x2 <= 54; x2 += 6) P.push([x2, 12 * Math.sin(x2 * .08 + T * 3)]); nl(c, P, cc, 4, 1); } } c.restore(); });
    const sp = bump(t, K[0], .8); if (sp > 0) for (let k = 0; k < 10; k++) { const an = k * TAU / 10, r = 60 + 240 * uu(t, K[0], .8); G(c, cx + Math.cos(an) * r, cy + Math.sin(an) * r * .8, 10, col(NP.c), sp); }
  }, ['breaking', 'down'], .04],
  ['how', (c, t, T, K) => { // how it says reality is put together
    const pu = uu(t, K[0] - .6, 1.6, EZ.io); [[-1, -1, NP.c], [1, -1, NP.a], [-1, 1, NP.d], [1, 1, NP.b]].forEach(([dx, dy, cc]) => { const off = (1 - pu) * 300; c.save(); c.translate(960 + dx * (96 + off), 500 + dy * (96 + off)); c.rotate((1 - pu) * dx * dy * .5); box(c, 0, 0, 184, 184, cc, 5, 1); c.restore(); });
    const gu = uu(t, K[1] - .5, .7, EZ.back); if (gu > 0) { sph2(c, 960, 500, 160 * gu, T, NP.c, gu, 7); G(c, 960, 500, 360, col(NP.c), .1 * gu); }
    nl(c, [[560, 800], [1360, 800]], NP.e, 3, .4);
  }, [['reality', 1], 'together'], .05],
  ['why', (c, t, T, K) => { // why the harder you chase something, the faster it seems to run
    nl(c, [[200, 820], [1720, 820]], NP.e, 3, .6); for (let k = 0; k < 12; k++) { const x = ((k * 140 - t * 300) % 1700 + 1700) % 1700 + 160; nl(c, [[x, 830], [x + 40, 830]], NP.e, 2, .4); }
    const rx = lerp(380, 1000, uu(t, 0, 4, EZ.io)), ox = rx + 260 + 520 * uu(t, K[1] - .2, 1.6, EZ.i), oy = 640 + 14 * Math.sin(t * 6);
    rig(c, rx, 820, 230, { ...runP(t * (7 + 4 * uu(t, K[0], 1))), tor: .25 }, NP.you, { glow: .7 });
    G(c, ox, oy, 90, col(NP.c), .5); G(c, ox, oy, 16, WHT, 1); nl(c, cpts(ox, oy, 30, 40), NP.c, 4, 1);
    const fu = uu(t, K[1] - .2, .5); if (fu > 0) for (let k = 0; k < 4; k++) nl(c, [[ox - 60 - k * 30, oy - 24 + k * 16], [ox - 160 - k * 50, oy - 24 + k * 16]], NP.c, 3, fu * (.8 - k * .15));
    const du = uu(t, K[0] - .2, .4); if (du > 0) for (let k = 0; k < 3; k++) { const ph = (t * 1.2 + k / 3) % 1; G(c, rx - 30 - ph * 40, 600 + ph * 40 + k * 10, 6, col(NP.a), du * (1 - ph)); }
  }, ['chase', 'faster', 'run'], .04],
  ['specific', (c, t, T, K) => { // the specific moves Zeland says you can use to shift your life onto a different track
    const VP = [960, 612], n = 5, w0 = 1400; trackField(c, T, { n, VP, a: .9, w0, sp: .12 });
    photoN(c, 'rail', { x: 960, y: 400, w: 720, h: 400, t: t + .3, frame: NP.a, fx: .45, fy: .7, dur: 6, zoom: [1.03, 1.1] });
    const lu = uu(t, K[2] - .5, .7); if (lu > 0) { const P = []; for (let j = 0; j <= 16; j++) { const y = lerp(1080, VP[1], j / 16); P.push([trackX(3, n, y, VP, w0), y]); } nl(c, P, NP.you, 7, lu); G(c, trackX(3, n, VP[1] + 4, VP, w0), VP[1] + 4, 50, col(NP.you), .5 * lu); }
    const mv = uu(t, K[1] - .2, 1.0, EZ.io), fy = 1000, fx = lerp(trackX(1, n, fy, VP, w0), trackX(3, n, fy, VP, w0), mv);
    rig(c, fx, fy, 170, mv > 0 && mv < 1 ? walkP(t * 3.4) : { ...PZ.standS, fac: 1 }, NP.you, { glow: .7 });
  }, ['moves', 'shift', 'track'], .03],
]);
seq('intro_5', [
  [null, (c, t, T, K) => { // no crystals. no vision boards. just the model. let's get into it.
    const xu = uu(t, K[0], .3); photoN(c, 'amethyst', { x: 520, y: 540, w: 300, h: 300, t: t + .35, frame: NP.d, r: 10, inset: 10, fw: 4, dur: 5, zoom: [1.04, 1.12], over: g => { if (xu > 0) crossN(g, 520, 540, 100 * xu, xu, 12); } });
    const u2 = uu(t, K[0] + .4, .3, EZ.back); box(c, 960, 540, 260 * u2, 180 * u2, NP.b, 4, u2); for (let k = 0; k < 4; k++) G(c, 900 + (k % 2) * 120, 500 + Math.floor(k / 2) * 80, 16, col(NP.b), u2); if (t > K[1]) crossN(c, 960, 540, 120 * uu(t, K[1], .3), uu(t, K[1], .3), 12);
    const mu = uu(t, K[2] - .4, .6, EZ.back); if (mu > 0) sph2(c, 1400, 540, 120 * mu, T, NP.c, mu, 6); const zu = uu(t, K[3] - .3, .6, EZ.i); if (zu > 0) G(c, 1400, 540, 2000 * zu, col(NP.c), .2 * zu);
  }, ['crystals', 'boards', 'model', 'into'], .03],
]);
