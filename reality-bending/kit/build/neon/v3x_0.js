// VIDEO 3 (perception / controlled hallucination) — NEON 2 rebuild. World motif: inside the head — eyes, nerves, pulses, the painted world.
// Part 0: chapter cards, cold open, title, I. The Dark Room, II. The Gaps.
SH.length = 0;
// ---------------- V3 shared devices ----------------
function cardV3(it) { return (c, t, T) => { use('cardV3'); const n = it.n, op = kf(t, [[0, 0], [.35, 0], [.75, 1, EZ.back], [2.6, 1], [2.72, .1], [2.86, 1]]), lk = [Math.sin(t * .9) * .25, 0];
  eyeN(c, 960, 410, 2.2, T, { open: op, look: lk, pupil: .52, c0: NP.b, iris: NP.d }); G(c, 960, 410, 360, col(NP.d), .18 * op); const ix = 960 + lk[0] * 330 * .45;
  if (op > .3) call(c, [[ROMN[n], ...AC]], ix, 446, 84, cl((op - .3) * 2)); for (let k = 0; k < 10; k++) { const an = k * TAU / 10 + t * .3, r = 380 + 30 * Math.sin(t * 2 + k); G(c, 960 + Math.cos(an) * r, 410 + Math.sin(an) * r * .45, 8, col(NP.b), .5 * op); }
  call(c, [[it.title.toUpperCase(), WT]], 960, 770, 118, apg(T, it.t0 + .55, .4)); typeLab(c, it.line, 960, 862, 52, (t - 1.0) * 1.6, 's', .95); }; }
for (const it of LTL.items) if (it.kind === 'card') SH.push({ t0: it.t0, fn: cardV3(it), push: .04, id: it.id });
seq('e0_1', [
  [null, (c, t, T) => { // you think you're looking at a screen
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); box(c, 1180, 760, 520, 20, NP.e, 4); nl(c, [[960, 770], [960, 880]], NP.e, 4); nl(c, [[1400, 770], [1400, 880]], NP.e, 4);
    screenN(c, 1240, 580, 300, 200, NP.a, 1); lit(c, () => { c.fillStyle = 'rgba(120,200,255,.07)'; c.beginPath(); c.moveTo(1100, 500); c.lineTo(820, 440); c.lineTo(820, 640); c.lineTo(1100, 660); c.closePath(); c.fill(); });
    seated(c, 760, 880, 400, 1, NP.you, { p: { sr: 1.1, er: .9, sl: 1.0, el: 1.0, tor: .1, hd: .05 } });
  }, [], .05],
  [["you're", 1], (c, t, T) => { // you're not
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); box(c, 1180, 760, 520, 20, NP.e, 4); seated(c, 760, 880, 400, 1, NP.you, { p: { sr: 1.1, er: .9, sl: 1.0, el: 1.0, tor: .1, hd: .05 } });
    const u = uu(t, .1, .7, EZ.i), R = rng(4); if (u < 1) screenN(c, 1240, 580, 300, 200, NP.a, 1 - u); for (let k = 0; k < 40; k++) { const v = cl(u * 1.3 - R() * .3); if (v > 0 && v < 1) pixT(c, 1100 + R() * 280 + v * 200, 490 + R() * 180 - v * 120, 16, col(NP.a), 1 - v); }
  }, [], .05],
  [["you're", 2], (c, t, T, K) => { // a picture your brain built a moment ago
    const P0 = []; headT(c, 640, 600, 3.4, col(NP.you), 6, 1, 1); brainN(c, 600, 420, .55, T, 1, NP.b); const bu = uu(t, K[0] - .5, 1.4, EZ.o);
    for (let k = 0; k < 8; k++) { const ty = 380 + k * 40; don(c, [[700, 420], [1180, ty]], cl(bu * 1.4 - k * .05), NP.b, 2, .6, 1); } box(c, 1350, 520, 340 * bu, 230 * bu, NP.a, 6, bu); if (bu > .5) { c.save(); c.beginPath(); c.rect(1180, 405, 340, 230); c.clip(); c.translate(1350, 520); c.scale(.2, .2); c.translate(-960, -540); streetScene(c, T, (bu - .5) * 2, false); c.restore(); }
    const cu = uu(t, K[1] - .3, .5); if (cu > 0) { nl(c, cpts(1590, 300, 60, 40), NP.c, 4, cu); nl(c, [[1590, 300], [1590 + Math.cos(-Math.PI / 2 - t * 4) * 45, 300 + Math.sin(-Math.PI / 2 - t * 4) * 45]], NP.c, 5, cu); }
  }, ['built', 'moment'], .04],
  [['a', 3], (c, t, T) => { // a guess about what's probably out there
    const u = uu(t, .3, 2.0, EZ.io); for (let k = 0; k < 7; k++) { const j = (1 - u) * 26; c.save(); c.translate(Math.sin(T * 7 + k) * j, Math.cos(T * 6 + k * 2) * j); c.globalAlpha *= .25 + .1 * u; streetScene(c, T, 1, false); c.restore(); } if (u > .9) streetScene(c, T, (u - .9) * 10, false);
  }, [], .03],
  [['the', 0], (c, t, T, K) => { // the colours, the edges, the feeling it's live
    const eu = uu(t, K[0] - .1, .6); streetScene(c, T, .35 + .65 * eu, true); const cu = uu(t, .0, .7); lit(c, () => { for (const [x, y, r, cc] of [[500, 500, 420, NP.b], [1300, 420, 460, NP.c], [960, 760, 520, NP.a]]) { const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${col(cc)},${.14 * cu})`); g.addColorStop(1, `rgba(${col(cc)},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } });
    const lu = uu(t, K[1] - .2, .4); if (lu > 0) { G(c, 300, 250, 30, col(NRED), lu * (.6 + .4 * Math.sin(T * 6))); G(c, 300, 250, 10, WHT, lu); lab(c, 'LIVE', 380, 266, 46, lu, 'r'); }
  }, ['edges', 'feeling'], .04],
  [['your', 1], (c, t, T) => { // the brain making it up as it goes
    brainN(c, 560, 520, 1.05, T, 1, NP.b); const bx = 900 + Math.sin(t * 3) * 120, by = 420 + Math.cos(t * 2.3) * 120; brushN(c, bx, by, -.6 + Math.sin(t * 3) * .3, 1.2, 1, NP.c);
    const R = rng(2); for (let k = 0; k < 28; k++) { const st = k * .1; if (t < st) continue; const x = 1000 + R() * 650, y = 260 + R() * 520; nl(c, [[x, y], [x + 60 + R() * 60, y + (R() - .5) * 40]], [NP.b, NP.c, NP.a, NP.d][k % 4], 8 * uu(t, st, .3), .8); }
  }, [], .04],
]);
seq('e0_2', [
  [null, (c, t, T) => { // not a metaphor: this is the actual science
    const C = orbit([0, 0, 0], t * .3, .25, 1600, 1000); for (let k = 0; k < 4; k++) nl3(c, C, circ3([0, 0, 0], 420 + k * 30, 80, 'xy'), NP.a, 3, .7); for (let k = 0; k < 4; k++) nl3(c, C, circ3([0, 0, 0], 300, 60, 'zy').map(p => add3(p, [-160 + k * 110, 0, 0])), NP.e, 2, .4);
    brainN(c, 960, 540, .8, T, 1, NP.b); const sy = 540 + Math.sin(t * 2) * 220; nl(c, [[760, sy], [1160, sy]], NP.c, 3, .6);
  }, [], .04],
  [['a', 1], (c, t, T, K) => { // a growing number of neuroscientists
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (let i = 0; i < 11; i++) { const st = i * .33; if (t < st) continue; rig(c, 260 + i * 140, 880, 240 + (i % 3) * 20, { ...PZ.stand, hd: Math.sin(T + i) * .06 }, [NP.a, NP.c, NP.d][i % 3], { a: uu(t, st, .3) }); }
    const hu = uu(t, K[0] - .3, .8); if (hu > 0) for (let k = 0; k < 5; k++) nl(c, Array.from({ length: 80 }, (_, i) => { const an = i / 80 * TAU * 2 + T * (k % 2 ? 1 : -1), r = 20 + i * 2.6 * hu; return [960 + Math.cos(an + k) * r, 320 + Math.sin(an + k) * r * .5]; }), [NP.b, NP.d, NP.c, NP.you, NP.a][k], 3, .7 * hu);
  }, ['hallucination'], .04],
  [['same', 0], (c, t, T, K) => { // same machinery, same process
    for (const [x, kind] of [[560, 0], [1360, 1]]) { brainN(c, x, 500, .8, T, 1, NP.b); gearN(c, x - 40, 480, 46, T * 1.3, NP.c, 1, 9); gearN(c, x + 40, 520, 32, -T * 1.8, NP.c, 1, 7); if (kind === 0) eyeN(c, x, 760, .5, T, { look: [Math.sin(T), 0] }); else for (let k = 0; k < 3; k++) nl(c, Array.from({ length: 40 }, (_, i) => { const an = i / 40 * TAU * 1.5 + T, r = 10 + i * 1.2; return [x + Math.cos(an + k * 2) * r, 760 + Math.sin(an + k * 2) * r * .5]; }), [NP.b, NP.d, NP.c][k], 3, .8); }
    const su = uu(t, K[0] - .2, .5); if (su > 0) { lab(c, '=', 960, 540, 120, su, 'g'); flowP(c, [[700, 400], [960, 330], [1220, 400]], T, 6, NP.c, .5, 7, su); }
  }, [['same', 1]], .04],
  [['the', 0], (c, t, T, K) => { // held in check by your eyes and ears
    const by = 400 + Math.sin(T * 1.4) * 30, bx = 960 + Math.sin(T * .9) * 60; brainN(c, bx, by, .75, T, 1, NP.b); eyeN(c, 560, 820, .55, T, { look: [.3, -.3] }); earN(c, 1380, 820, 1, 1, NP.a);
    for (const [x0, y0] of [[600, 780], [1380, 760]]) { const P0 = cr([[x0, y0], [(x0 + bx) / 2, (y0 + by) / 2 + 60 + Math.sin(T * 2) * 20], [bx, by + 90]], 10); nl(c, P0, NP.c, 3, .9); flowP(c, P0, T, 4, NP.c, .6, 7, 1); }
  }, [], .04],
  ['take', (c, t, T) => { // cut the checks: it keeps painting
    const cut = uu(t, .3, .2), by = 400 - uu(t, .5, 2.5, EZ.o) * 80; brainN(c, 960, by, .75, T, 1, NP.b); eyeN(c, 560, 820, .55, T, { open: 1 - cut * .9 }); earN(c, 1380, 820, 1, 1 - cut * .7, NP.a);
    if (cut < 1) for (const [x0, y0] of [[600, 780], [1380, 760]]) nl(c, [[x0, y0], [960, by + 90]], NP.c, 3, 1 - cut); else { shock(c, t, .5, 780, 640, NP.c, 120, .5); shock(c, t, .5, 1170, 630, NP.c, 120, .5); }
    const R = rng(9); for (let k = 0; k < 40; k++) { const st = .6 + k * .07; if (t < st) continue; const an = R() * TAU, d = 150 + R() * 520 * uu(t, st, 1.2, EZ.o); nl(c, [[960 + Math.cos(an) * d, by + Math.sin(an) * d * .6], [960 + Math.cos(an + .2) * (d + 50), by + Math.sin(an + .2) * (d + 50) * .6]], [NP.b, NP.d, NP.c, NP.you][k % 4], 7, .8); }
  }, [], .04],
]);
seq('e0_3', [
  [null, (c, t, T) => { // so in this video
    for (let k = 0; k < 3; k++) nl(c, cr([[300, 540 + k * 30], [700, 480 - k * 20], [1200, 600 + k * 10], [1620, 520]], 10), NP.e, 3, .4); flowP(c, cr([[300, 540], [700, 480], [1200, 600], [1620, 520]], 10), T, 8, NP.c, .4, 8);
  }, [], .04],
  ['what', (c, t, T, K) => { // four stops along one nerve fibre: the camera rides the signal
    const XS = [700, 1700, 2700, 3700], cx = kf(t, [[0, 0], [.3, XS[0] - 960], [K[0], XS[1] - 960], [K[1], XS[2] - 960], [K[2], XS[3] - 960], [K[3], XS[3] - 760]], EZ.io); c.save(); c.translate(-cx, 0);
    const AX = curveN(x => 640 + 60 * Math.sin(x * .004) + 20 * Math.sin(x * .013), -200, 4600, 260); for (const dy of [-22, 22]) nl(c, AX.map(p => [p[0], p[1] + dy]), NP.b, 4, .8); for (let x = 0; x < 4600; x += 140) { const y = 640 + 60 * Math.sin(x * .004) + 20 * Math.sin(x * .013); nl(c, [[x - 50, y - 26], [x + 50, y - 26]], NP.d, 3, .5); nl(c, [[x - 50, y + 26], [x + 50, y + 26]], NP.d, 3, .5); }
    const px = cx + 960 + Math.sin(T * 8) * 10, py = 640 + 60 * Math.sin(px * .004) + 20 * Math.sin(px * .013); G(c, px, py, 70, col(NP.c), .8); G(c, px, py, 16, WHT, 1); for (let k = 1; k < 10; k++) G(c, px - k * 26, 640 + 60 * Math.sin((px - k * 26) * .004) + 20 * Math.sin((px - k * 26) * .013), 30 - k * 2.5, col(NP.c), .6 * (1 - k / 10));
    const ICON = [(x, y, u) => pulseTrain(c, x - 160, x + 160, y, T, 200, 60, NP.c, u, 44), (x, y, u) => { eyeN(c, x, y, 1, T, { a: u }); solid(c, () => { c.globalAlpha *= u; c.fillStyle = '#000'; c.beginPath(); c.arc(x + 46, y, 30, 0, TAU); c.fill(); }); },
      (x, y, u) => { magN(c, x, y, 80, u); G(c, x, y, 34, col(NP.c), u); }, (x, y, u) => { box(c, x, y, 240, 150, NP.a, 4, u); nl(c, [[x - 20, y - 30], [x + 30, y], [x - 20, y + 30], [x - 20, y - 30]], NP.a, 4, u); crossN(c, x, y, 100, u, 16); }];
    XS.forEach((x, i) => { const on = uu(t, (i ? K[i - 1] : .3) - .3, .6, EZ.back), y = 640 + 60 * Math.sin(x * .004) + 20 * Math.sin(x * .013); nl(c, cpts(x, y, 46 + 20 * on, 40), NP.c, 4, .4 + .6 * on); nl(c, [[x, y - 50], [x, 470]], NP.e, 2, on); ICON[i](x, 360, on); if (on > 0) shock(c, t, (i ? K[i - 1] : .3) - .2, x, y, NP.c, 160, .6, .7); });
    c.restore();
  }, [['the', 0], ['the', 1], ['the', 4], "let's"], .02, { punch: 0 }],
  ["let's", (c, t, T) => { // into the pupil
    const z = Math.pow(8, uu(t, 0, 1.3, EZ.i)); eyeN(c, 960, 540, 2.4 * z, T, { pupil: .4 + .3 * uu(t, 0, 1), iris: NP.d, c0: NP.b }); lit(c, () => { c.fillStyle = `rgba(255,250,240,${cl((t - 1.0) / .45) * .95})`; c.fillRect(0, 0, W, H); });
  }, [], .1],
]);
SH.push({ t0: IT.title.t0, push: .05, id: 'title', fn: (c, t, T) => { // title: an eye that paints the room it is looking at
  lit(c, () => { c.fillStyle = `rgba(255,250,240,${.9 * (1 - cl(t / .35))})`; c.fillRect(0, 0, W, H); }); eyeN(c, 960, 800, 1.5, T, { look: [Math.sin(t) * .3, -.4], iris: NP.d, c0: NP.b });
  for (let k = 0; k < 9; k++) { const an = -Math.PI / 2 + (k - 4) * .22, P0 = [[960, 760], [960 + Math.cos(an) * 900, 760 + Math.sin(an) * 700]]; don(c, P0, uu(t, .2 + k * .05, 1.2), [NP.b, NP.d, NP.c][k % 3], 2, .45, 1); }
  call(c, [["YOU'RE HALLUCINATING", WT]], 960, 300, 104, apg(T, IT.title.t0 + .15, .4)); call(c, [['REALITY ', ...AC], ['RIGHT NOW', WT]], 960, 475, 170, apg(T, IT.title.t0 + .35, .4)); call(c, [['(NO, SERIOUSLY)', WT]], 960, 570, 60, apg(T, IT.title.t0 + .9, .5)); } });

// ---------------- I. THE DARK ROOM ----------------
seq('e1_1', [
  [null, (c, t, T, K) => { // into the skull: dark, silent
    const z = lerp(.6, 1.6, uu(t, 0, 3.2, EZ.io)), dk = uu(t, K[0] - .4, 1.0); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); headT(c, 960, 660, 4.2, col(NP.you), 6, 1 - dk * .7); brainN(c, 900, 420, .8, T, 1 - dk * .6, NP.b, 1 - dk); c.restore();
    const su = uu(t, K[1] - .3, .6); if (su > 0) for (let k = 0; k < 4; k++) { const ph = (t * .7 + k / 4) % 1, r = 900 - ph * 400; if (r > 560) nl(c, circlePts(960, 540, r, 40, -.5, .5), NP.a, 3, su * (1 - ph)); else shock(c, ph, .85, 1520, 540, NP.a, 60, .15, su); }
  }, ['dark', 'silent'], .03],
  [['no', 0], (c, t, T, K) => { // no light has touched it; no sound has reached it
    skullN(c, 960, 540, 1.2, 1); brainN(c, 930, 520, .75, T, .7, NP.b, .3); const lu = uu(t, .1, .6, EZ.i); nl(c, [[200, 300], [lerp(200, 640, lu), lerp(300, 420, lu)]], NP.you, 8, 1); if (lu >= 1) { shock(c, t, .7, 640, 420, NP.you, 120, .5); emit(c, T, { x: 640, y: 420, sp: 200, spread: 1.6, ang: Math.PI * 1.2, n: 10, life: .5, r: 5, c0: NP.you, burst: true, t0: .7 }); }
    const su = uu(t, K[0] - .3, .3); if (su > 0) for (let k = 0; k < 4; k++) { const ph = ((t - K[0]) * .9 + k / 4) % 1; if (t > K[0]) nl(c, circlePts(1760 - ph * 450, 540, 60 + ph * 120, 30, Math.PI * .7, Math.PI * 1.3), NP.a, 4, su * (1 - ph)); }
  }, [['no', 1]], .04],
  ['everything', (c, t, T) => { // everything arrives as tiny electrical pulses along nerves
    skullN(c, 960, 540, 1.2, .6); brainN(c, 930, 520, .75, T, 1, NP.b, 1); const ends = [[420, 300, 'eye'], [380, 620, 'ear'], [560, 900, 'hand'], [1560, 860, 'skin']];
    ends.forEach(([x, y, k], i) => { const P0 = cr([[x, y], [(x + 930) / 2 + (i - 1.5) * 40, (y + 520) / 2], [930 + (x - 930) * .12, 520 + (y - 520) * .12]], 10); nerve(c, P0, T + i, NP.c, 1, .55, i); if (k === 'eye') eyeN(c, x - 60, y, .35, T); if (k === 'ear') earN(c, x - 60, y, .7, 1, NP.a); if (k === 'hand') handT(c, x - 40, y, .6, col(NP.a), 4, 1); if (k === 'skin') G(c, x, y, 40, col(NP.a), .6); });
  }, [], .04],
]);
seq('e1_2', [
  [null, (c, t, T) => { // here's the problem
    skullN(c, 960, 540, 1.2, .6); brainN(c, 930, 520, .75, T, 1, NP.b, .5); qN(c, 1330, 300, 90, uu(t, .3, .4));
  }, [], .05],
  [['a', 0], (c, t, T, K) => { // a pulse from the eye looks exactly like one from the ear or a fingertip
    const ov = uu(t, K[0] - .2, 1.2, EZ.io); const ys = [330, 540, 750]; eyeN(c, 300, ys[0], .4, T); earN(c, 300, ys[1], .7, 1, NP.a); handT(c, 300, ys[2], .55, col(NP.a), 4, 1);
    ys.forEach((y, i) => { const yy = lerp(y, 540, ov); nl(c, [[400, y], [lerp(1300, 1300, ov), yy]], NP.e, 3, .5); pulseTrain(c, 400 + 0 * ov, 1500, yy, T + i * .0, 260, 160, [NP.c, NP.b, NP.you][i], 1 - .5 * ov * (i > 0)); });
    if (ov > .9) lab(c, '=', 1640, 560, 90, (ov - .9) * 10, 'w');
  }, ['exactly'], .03],
  ["there's", (c, t, T, K) => { // no label saying red, or voice
    pulseTrain(c, 300, 1620, 540, T, 260, 200, NP.c, 1, 50); const x = 820 + ((T * 260) % 200); nl(c, [[x, 490], [x - 30, 380]], NP.e, 2, .7); box(c, x - 60, 340, 160, 80, NP.e, 4, 1);
    const ru = uu(t, K[0] - .3, .4); if (ru > 0) { box(c, x - 90, 340, 40, 40, NRED, 6, ru); lab(c, 'RED', x - 10, 356, 34, ru, 'r'); crossN(c, x - 60, 340, 60, uu(t, K[0] + .4, .2), 10); }
    const vu = uu(t, K[1] - .3, .4); if (vu > 0) { box(c, x + 260, 340, 200, 80, NP.e, 4, vu); lab(c, 'VOICE', x + 260, 356, 34, vu, 'c'); crossN(c, x + 260, 340, 60, uu(t, K[1] + .4, .2), 10); }
  }, ['red', 'voice'], .04],
  ['just', (c, t, T) => { // just clicks, millions
    const n = Math.floor(lerp(6, 46, uu(t, .1, 2.6, EZ.i))); for (let j = 0; j < 18; j++) for (let i = 0; i < n; i++) { const R = rng(j * 100 + i), x = 260 + ((R() * 1400 + T * 220 * (1 + j % 3)) % 1400), y = 230 + j * 36; nl(c, [[x, y - 12], [x, y + 12]], [NP.c, NP.a, NP.b][j % 3], 3, .8); }
  }, [], .03],
  [['the', 3], (c, t, T) => { // the brain must work out what could be causing them
    for (let j = 0; j < 8; j++) for (let i = 0; i < 20; i++) { const R = rng(j * 40 + i), x = 300 + ((R() * 700 + T * 120) % 700), y = 300 + j * 50; nl(c, [[x, y - 10], [x, y + 10]], NP.c, 3, .6); }
    brainN(c, 1300, 480, .7, T, 1, NP.b); magN(c, 1080, 450, 80, 1); const sw = Math.floor(t * 1.4) % 3, x = 1300, y = 800; if (sw === 0) treeN(c, x, y + 60, .5, T, NP.a, .9, 3, 5); if (sw === 1) { nl(c, cpts(x, y, 50, 30), NP.you, 5); nl(c, [[x, y + 50], [x, y + 80]], NP.you, 5); } if (sw === 2) headT(c, x, y + 60, .9, col(NP.d), 4, .9);
  }, [], .04],
]);
seq('e1_3', [
  [null, (c, t, T, K) => { // Hermann von Helmholtz
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 400, { ...PZ.standS, hd: .1, sr: .4, er: 2.2 }, NP.a); note(c, 'HERMANN VON HELMHOLTZ', 1200, 420, { px: 800, py: 470, size: 46, k: 'w', u: (t - K[0]) * 1.1 });
    eyeSection(c, 1380, 700, 120, T, uu(t, 1.2, .6));
  }, ['hermann'], .04],
  ['in', (c, t, T, K) => { // 1867: seeing is not a recording, it's a conclusion
    note(c, '1867', 320, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); const ru = 1 - uu(t, K[0] + .4, .5); if (ru > 0) { box(c, 760, 540, 340, 200, NP.a, 6, ru); for (const x of [690, 830]) { nl(c, cpts(x, 460, 50, 30), NP.a, 5, ru); nl(c, [[x, 460], [x + Math.cos(T * 4) * 45, 460 + Math.sin(T * 4) * 45]], NP.a, 3, ru); } crossN(c, 760, 540, 150, uu(t, K[0], .25) * ru, 22); }
    const cu = uu(t, K[1] - .4, .7, EZ.o); if (cu > 0) { for (let k = 0; k < 3; k++) { box(c, 1080, 380 + k * 90, 160, 60, NP.c, 4, cu); } nl(c, [[1170, 470], [1300, 470]], NP.c, 4, cu); arrowN(c, [1230, 470], [1330, 470], NP.c, 4, cu, 18); box(c, 1440, 470, 180, 100, NP.you, 6, cu); G(c, 1440, 470, 120, col(NP.you), .35 * cu); }
  }, ['recording', "it's"], .04],
  ['your', (c, t, T, K) => { // messy signals -> the most likely cause, instantly, silently
    const R = rng(12), fit = uu(t, 1.4, 2.4, EZ.io), F = resamp(HEADP.map(q => [960 + q[0] * 260, 640 + q[1] * 260]), 46); for (let i = 0; i < 70; i++) { const p = F[i % 46], jx = (R() - .5) * 240 * (1 - fit), jy = (R() - .5) * 240 * (1 - fit), miss = R() < .3; if (miss && fit > .5) continue; G(c, p[0] + jx, p[1] + jy, 12, col(NP.c), .8); }
    nl(c, F, NP.you, 6, fit);
    const iu = uu(t, K[0] - .2, .25); if (iu > 0 && iu < 1) G(c, 960, 520, 600, '255,255,255', .25 * (1 - iu)); const du = uu(t, K[1] - .2, .6); if (du > 0) { box(c, 1500, 540, 160, 300, NP.e, 6, du); nl(c, [[1420, 390], [1420, 690]], NP.e, 6, du); }
  }, ['instantly', 'without'], .04],
  [['he', 1], (c, t, T) => { // unconscious inference
    brainN(c, 960, 480, .85, T, 1, NP.b); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + T * .4; G(c, 960 + Math.cos(an) * 260, 480 + Math.sin(an) * 150, 16, col(NP.c), .8); } note(c, 'UNCONSCIOUS INFERENCE', 960, 820, { size: 58, k: 'g', u: (t - .3) * 1.1 });
  }, [], .05],
]);
seq('e1_4', [
  [null, (c, t, T, K) => { // a detective in your head, working from clues
    headT(c, 960, 700, 4.2, col(NP.you), 6, .7); detectiveN(c, 900, 560, .8, T, uu(t, K[0] - .4, .6)); for (let k = 0; k < 5; k++) { const u = uu(t, K[1] - .3 + k * .25, .3); nl(c, [[720 + k * 60, 760 - (k % 2) * 20], [740 + k * 60, 740 - (k % 2) * 20]], NP.c, 6, u); }
  }, ['detective', 'clues'], .04],
  [['and', 0], (c, t, T, K) => { // it can be wrong, be fooled, and fill gaps with what seems likely
    const st = t < K[0] ? 0 : t < K[1] ? 1 : 2; if (st === 0) { detectiveN(c, 600, 600, .8, T, 1); for (let k = 0; k < 3; k++) rig(c, 1100 + k * 200, 880, 300, PZ.stand, k === 1 ? NRED : NP.e, { wire: k !== 1 }); nl(c, [[700, 560], [1290, 520]], NRED, 3, .7); }
    if (st === 1) { detectiveN(c, 600, 600, .8, T, 1); maskN(c, 1300, 520, 1.4, false, 1, NP.b); rig(c, 1300, 880, 300, PZ.stand, NP.b, { wire: 1 }); }
    if (st === 2) { const f = uu(t, K[1] + .2, 1.6); puzzleN(c, 960, 540, 110, [1, 5, 6, 10], f, 1); }
  }, ['fooled', 'fill'], .04],
  ['hold', (c, t, T) => { // the gaps are enormous
    const z = lerp(1, .3, uu(t, .5, 2.6, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); puzzleN(c, 960, 540, 110, [1, 5, 6, 10], 0, 1); for (let j = -6; j < 7; j++) for (let i = -9; i < 10; i++) { if (Math.abs(i) < 3 && Math.abs(j) < 3) continue; if (hash2(i + 20, j + 20) < .7) nl(c, [[960 + i * 220 - 90, 540 + j * 220 - 90], [960 + i * 220 + 90, 540 + j * 220 - 90], [960 + i * 220 + 90, 540 + j * 220 + 90], [960 + i * 220 - 90, 540 + j * 220 + 90], [960 + i * 220 - 90, 540 + j * 220 - 90]], NP.e, 3 / z, .4); } c.restore();
  }, [], .03],
]);

// ---------------- II. THE GAPS ----------------
seq('e2_1', [
  [null, (c, t, T) => { // a hole in each eye
    const C = orbit([0, 0, 0], .9 + t * .1, .15, 1600, 1000); sphere3(c, C, [0, 0, 0], 420, NP.a, .7, 7, 0); nl3(c, C, [[-420, 0, 0], [-900, -60, 0]], NP.d, 18, 1); const h = bb3(C, [-400, 0, 0]); if (h) { G(c, h.x, h.y, 80 * h.s, col(NRED), .7 + .3 * Math.sin(T * 4)); shock(c, (t * .6) % 1, 0, h.x, h.y, NRED, 140 * h.s, 1, .7); }
  }, [], .04],
  ["it's", (c, t, T) => { // where the optic nerve leaves: no light sensors at all
    for (let j = -8; j <= 8; j++) for (let i = -14; i <= 14; i++) { const x = 960 + i * 48 + (j % 2) * 24, y = 540 + j * 42, d = Math.hypot(x - 1100, y - 560); if (d < 150) continue; G(c, x, y, 12, col(i % 3 ? NP.a : NP.b), .7); G(c, x, y, 4, WHT, .7); }
    nl(c, cpts(1100, 560, 150, 60), NRED, 4, .8); for (let k = 0; k < 10; k++) { const an = k * TAU / 10 + T * .1; const P0 = cr([[1100 + Math.cos(an) * 600, 560 + Math.sin(an) * 400], [1100 + Math.cos(an) * 260, 560 + Math.sin(an) * 180], [1100 + Math.cos(an) * 40, 560 + Math.sin(an) * 30]], 8); nl(c, P0, NP.d, 3, .6); flowP(c, P0, T + k, 2, NP.d, .6, 6, .8, k); }
  }, [], .04],
  [['a', 1], (c, t, T, K) => { // Mariotte, the 1660s
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 400, { ...PZ.standS, sr: 1.4, er: .3, hd: -.05 }, NP.a); note(c, 'MARIOTTE', 760, 400, { size: 52, k: 'w', u: (t - K[0]) * 1.3 }); note(c, '1660s', 320, 240, { size: 62, k: 'g', u: (t - K[1]) * 1.4 });
    nl(c, [[1100, 760], [1100, 690]], NP.you, 10); nl(c, cr([[1088, 686], [1100 + Math.sin(T * 12) * 4, 630], [1112, 686]], 6), NP.c, 5); G(c, 1100, 660, 160, col(NP.c), .4); box(c, 1300, 600, 120, 160, NP.e, 4, 1);
  }, ['mariotte', '1660s'], .04],
  [['and', 1], (c, t, T, K) => { // about ten full moons wide
    for (let k = 0; k < 60; k++) { const R = rng(k + 4); G(c, 200 + R() * 1520, 200 + R() * 660, 5, '220,230,255', .6); } const du = uu(t, .2, .6, EZ.o); solid(c, () => { c.globalAlpha *= du; c.fillStyle = '#000'; c.beginPath(); c.arc(960, 520, 330, 0, TAU); c.fill(); }); nl(c, cpts(960, 520, 330, 90), NRED, 3, .6 * du);
    for (let k = 0; k < 10; k++) { const u = uu(t, K[0] - .3 + k * .08, .3, EZ.back); if (u > 0) moonN(c, 960 + (k - 4.5) * 66, 520, 31 * u, 1); } note(c, '≈ 10 FULL MOONS', 960, 920, { size: 40, k: 'w', u: (t - K[0]) * 1.2 });
  }, ['ten'], .04],
  ['you', (c, t, T) => { // you have never once seen it
    for (let k = 0; k < 60; k++) { const R = rng(k + 4); G(c, 200 + R() * 1520, 200 + R() * 660, 5, '220,230,255', .6); } const fu = uu(t, .2, 1.2, EZ.io); solid(c, () => { c.globalAlpha *= 1 - fu; c.fillStyle = '#000'; c.beginPath(); c.arc(960, 520, 330, 0, TAU); c.fill(); });
    if (fu > 0) for (let k = 0; k < 16; k++) { const R = rng(k + 90); G(c, 960 + (R() - .5) * 560, 520 + (R() - .5) * 560, 5, '220,230,255', .6 * fu); }
  }, [], .04],
]);
seq('e2_2', [
  [null, (c, t, T) => { // and that's the small problem
    eyeN(c, 960, 540, 1.6, T, { look: [Math.sin(T) * .5, 0] }); solid(c, () => { c.fillStyle = '#000'; c.beginPath(); c.arc(960 + 70, 540, 22, 0, TAU); c.fill(); });
  }, [], .05],
  ['only', (c, t, T, K) => { // only the very centre is sharp; the rest blurry and weak on colour
    graphN(c, 360, 860, 1200, 520, v => Math.exp(-Math.pow((v - .5) * 22, 2)) * .95 + .05, uu(t, .2, 1.8, EZ.lin), NP.c, 1); handT(c, 960, 260, .7, col(NP.you), 4, uu(t, K[0] - .3, .4));
    const gu = uu(t, K[1] - .4, .7); if (gu > 0) { for (let k = 0; k < 14; k++) { const x = 400 + k * 85, d = Math.abs(x - 960) / 560, cc = d < .08 ? NP.b : '120,120,140'; box(c, x, 930, 60, 30, cc, 4, gu); } }
  }, ['thumbnail', 'everything'], .04],
  ['right', (c, t, T) => { // most of this screen is technically a smear
    const fx = 960 + Math.sin(t * 1.5) * 200, fy = 540 + Math.cos(t * 1.1) * 100; pixelate(c, 22, g => streetScene(g, T, 1, true)); c.save(); c.beginPath(); c.arc(fx, fy, 90, 0, TAU); c.clip(); solid(c, () => { c.fillStyle = '#000'; c.fillRect(fx - 90, fy - 90, 180, 180); }); c.globalCompositeOperation = 'lighter'; streetScene(c, T, 1, true); c.restore(); nl(c, cpts(fx, fy, 92, 40), NP.c, 2, .6);
    box(c, 960, 540, 1560, 860, NP.a, 4, .6);
  }, [], .03],
]);
seq('e2_3', [
  [null, (c, t, T) => { // eyes jump three times a second
    const pts = [[700, 380], [1180, 340], [980, 520], [760, 640], [1220, 660], [960, 780], [1100, 430]]; headT(c, 960, 720, 4.6, col(NP.e), 4, .5); const k = Math.floor(t * 3), f = (t * 3) % 1, a2 = pts[k % 7], b2 = pts[(k + 1) % 7], m = f < .2 ? EZ.io(f / .2) : 1;
    const P0 = []; for (let i = 0; i <= Math.min(k, 30); i++) P0.push(pts[i % 7]); if (P0.length > 1) nl(c, P0.slice(-6), NP.c, 2, .5); const cx = lerp(a2[0], b2[0], m), cy = lerp(a2[1], b2[1], m); G(c, cx, cy, 60, col(NP.c), .8); G(c, cx, cy, 14, WHT, 1); eyeN(c, 960, 960, .55, T, { look: [(cx - 960) / 400, (cy - 540) / 300] });
  }, [], .04],
  ['and', (c, t, T) => { // during each flick, a blur the brain throws away
    const fr = Math.floor(t * 3); for (let k = 0; k < 7; k++) { const x = 300 + k * 220 - ((t * 3) % 1) * 220, blur = (fr + k) % 2 === 1; box(c, x, 520, 180, 130, blur ? NRED : NP.a, 4, blur ? .5 : 1); if (blur) for (let s = 0; s < 6; s++) nl(c, [[x - 70, 470 + s * 20], [x + 70, 470 + s * 20 + 6]], NRED, 2, .4); else { treeN(c, x - 30, 570, .35, T, NP.a, 1, 3, 4); sunN2(c, x + 50, 480, 14, T, 1); } }
    trashN(c, 1400, 800, 1.1, 1); for (let k = 0; k < 3; k++) { const u = ((t * 1.5 + k / 3) % 1); box(c, lerp(900, 1400, u), lerp(620, 760, u) - Math.sin(u * Math.PI) * 120, 90, 64, NRED, 3, (1 - u) * .7); }
  }, [], .04],
  ["that's", (c, t, T) => { // about ten thousand tiny cuts an hour
    const n = Math.floor(10000 * uu(t, .2, 3, EZ.io)); lab(c, '~' + n.toLocaleString('en-US'), 960, 520, 160, 1, 'g'); lab(c, 'CUTS PER HOUR', 960, 620, 48, uu(t, .3, .4), 'w'); for (let k = 0; k < 20; k++) { const x = 300 + k * 70, cut = hash2(k, Math.floor(t * 6)) < .3; nl(c, [[x, 800], [x + 50, 800]], NP.a, 4, 1); if (cut) nl(c, [[x + 55, 780], [x + 62, 820]], NRED, 4, 1); }
  }, [], .04],
  ["you've", (c, t, T) => { // never noticed one
    filmN(c, 540, T * 2, 1); for (let k = 0; k < 3; k++) G(c, 600 + k * 360, 540, 50, col(NP.c), .3);
  }, [], .04],
]);
seq('e2_4', [
  [null, (c, t, T) => { // what your eyes really deliver
    eyeN(c, 960, 540, 1.6, T, { look: [Math.sin(T * 3) * .5, Math.cos(T * 2.3) * .3] }); for (let k = 0; k < 6; k++) { const u = ((t * .8 + k / 6) % 1); G(c, lerp(1200, 1700, u), 540 + (k - 2.5) * 30, 10, col(NP.c), 1 - u); }
  }, [], .05],
  [['a', 0], (c, t, T, K) => { // the raw feed: a darting dot, blur, a hole, cut three times a second
    const fx = 960 + Math.sin(T * 2.1) * 300 + Math.sin(T * 7) * 60, fy = 520 + Math.cos(T * 1.7) * 160, bl = uu(t, K[1] - .3, .4), hole = uu(t, K[2] - .3, .4), cuts = uu(t, K[3] - .3, .3);
    pixelate(c, lerp(1, 26, bl), g => streetScene(g, T, bl, true)); c.save(); c.beginPath(); c.arc(fx, fy, 80, 0, TAU); c.clip(); solid(c, () => { c.fillStyle = '#000'; c.fillRect(fx - 80, fy - 80, 160, 160); }); c.globalCompositeOperation = 'lighter'; streetScene(c, T, 1, true); c.restore(); nl(c, cpts(fx, fy, 82, 40), NP.c, 2, .7);
    if (hole > 0) solid(c, () => { c.globalAlpha *= hole; c.fillStyle = '#000'; c.beginPath(); c.arc(1280, 520, 110, 0, TAU); c.fill(); }); if (cuts > 0 && (T * 3) % 1 < .12) solid(c, () => { c.globalAlpha *= cuts; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  }, ['darting', 'blur', 'hole', 'cut'], .02],
  ['and', (c, t, T) => { // what you experience: wide, steady, detailed, full colour
    streetScene(c, T, 1, true); lit(c, () => { for (const [x, y, r, cc] of [[500, 500, 520, NP.b], [1300, 420, 560, NP.c], [960, 780, 600, NP.a]]) { const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${col(cc)},.14)`); g.addColorStop(1, `rgba(${col(cc)},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } });
  }, [], .04],
  ['that', (c, t, T, K) => { // never sent: assembled
    const u = uu(t, .2, K[0] + .6, EZ.io), R = rng(11); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x1 = 435 + i * 210, y1 = 300 + j * 160, x0 = x1 + (R() - .5) * 1600, y0 = y1 + (R() - .5) * 1000, rr = (R() - .5) * 3, x = lerp(x0, x1, u), y = lerp(y0, y1, u);
      c.save(); c.beginPath(); c.rect(x - 105, y - 80, 210, 160); c.clip(); c.translate(x - x1, y - y1); c.translate(x1, y1); c.rotate(rr * (1 - u)); c.translate(-x1, -y1); streetScene(c, T, 1, false); c.restore(); box(c, x, y, 210, 160, NP.e, 2, .5 * (1 - u)); }
  }, ['assembled'], .03],
]);
