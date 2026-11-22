// VIDEO 3 NEON 2 — part 3: X. Off the Leash, XI. The Catch, XII. The Problems, XIII. This Guess
function quillN(c, x, y, s, a = 1, c0 = NP.a) { use('quillN'); nl(c, [[x, y], [x + 120 * s, y - 160 * s]], c0, 4, a); nl(c, cr([[x + 30 * s, y - 40 * s], [x + 70 * s, y - 130 * s], [x + 130 * s, y - 175 * s], [x + 100 * s, y - 90 * s], [x + 30 * s, y - 40 * s]], 6), c0, 4, a); G(c, x, y, 10, '255,255,255', a); }
function lyingFig(c, x, y, h, c0 = NP.you, a = 1) { return rig(c, x, y, h, { ...PZ.stand, ground: false, rot: -Math.PI / 2, hd: 0 }, c0, { a }); }
function keyN(c, x, y, s, an = 0, a = 1, c0 = NP.c) { use('keyN'); c.save(); c.translate(x, y); c.rotate(an); nl(c, cpts(-110 * s, 0, 40 * s, 40), c0, 7, a); nl(c, [[-70 * s, 0], [100 * s, 0]], c0, 7, a); nl(c, [[60 * s, 0], [60 * s, 34 * s]], c0, 7, a); nl(c, [[90 * s, 0], [90 * s, 26 * s]], c0, 7, a); c.restore(); }
function neckerN(c, x, y, s, face, a = 1, c0 = NP.a) { use('neckerN'); const d = 70 * s, w = 140 * s; const F = [[x - w / 2 - d / 2, y - w / 2 + d / 2], [x + w / 2 - d / 2, y - w / 2 + d / 2], [x + w / 2 - d / 2, y + w / 2 + d / 2], [x - w / 2 - d / 2, y + w / 2 + d / 2]], B = F.map(p => [p[0] + d, p[1] - d]);
  nl(c, [...F, F[0]], c0, 4, a * (face === 0 ? 1 : .55)); nl(c, [...B, B[0]], c0, 4, a * (face === 1 ? 1 : .55)); for (let k = 0; k < 4; k++) nl(c, [F[k], B[k]], c0, 3, a * .6);
  if (face >= 0) { const P0 = face === 0 ? F : B; lit(c, () => { c.fillStyle = `rgba(${col(c0)},${.13 * a})`; c.beginPath(); c.moveTo(P0[0][0], P0[0][1]); for (const p of P0) c.lineTo(p[0], p[1]); c.closePath(); c.fill(); }); } }
function thinkBub(c, x, y, r, c0, a = 1, fn) { if (a <= 0 || r < 8) return; nl(c, cpts(x, y, r, 70), c0, 4, a); for (let k = 0; k < 3; k++) nl(c, cpts(x - r * .55 - k * 24, y + r * .9 + k * 26, 10 - k * 2.5, 20), c0, 3, a); if (fn) { c.save(); c.beginPath(); c.arc(x, y, r - 4, 0, TAU); c.clip(); fn(); c.restore(); } }
function targetN(c, x, y, r, a = 1) { use('targetN'); for (let k = 0; k < 4; k++) nl(c, cpts(x, y, r * (1 - k * .24), 70), k % 2 ? NP.c : NP.b, 5, a); G(c, x, y, r * .2, col(NP.c), .8 * a); }
function dartN(c, x, y, an, a = 1) { const dx = Math.cos(an), dy = Math.sin(an); nl(c, [[x - dx * 90, y - dy * 90], [x, y]], WHT, 5, a); nl(c, [[x - dx * 90, y - dy * 90], [x - dx * 120 - dy * 18, y - dy * 120 + dx * 18]], NP.a, 4, a); nl(c, [[x - dx * 90, y - dy * 90], [x - dx * 120 + dy * 18, y - dy * 120 - dx * 18]], NP.a, 4, a); }
function glassBox(c, x, y, w, h, a = 1) { use('glassBox'); box(c, x, y, w, h, NP.a, 6, a); for (let k = 0; k < 3; k++) nl(c, [[x - w / 2 + 40 + k * 30, y - h / 2 + 30], [x - w / 2 + 120 + k * 30, y - h / 2 + 110]], WHT, 3, .35 * a); }
function stoneN(c, x, y, r, lit2, n, a = 1) { use('stoneN'); nl(c, cpts(x, y, r, 60, r * .32), lit2 ? NP.you : NP.e, lit2 ? 6 : 4, a); if (lit2) floorGlow(c, x, y, r * 1.6, NP.you, .5 * a); lab(c, n, x, y - r * .45, r * .45, a * (lit2 ? 1 : .5), lit2 ? 'g' : 'w'); }
function fogPanel(c, x, y, w, h, T, reveal, a = 1, seed = 2) { use('fogPanel'); box(c, x, y, w, h, NP.a, 5, a); const R = rng(seed); for (let k = 0; k < 260; k++) { const px = x + (R() - .5) * (w - 30), py = y + (R() - .5) * (h - 30), v = fbm(px * .01 + T * .05, py * .01); G(c, px, py, 10 + v * 16, '200,215,255', a * .18 * (.4 + v)); } const bx = x + w * .18, by = y - h * .12; G(c, bx, by, 60, '230,240,255', a * (.12 + .22 * reveal)); if (reveal > 0) nl(c, cpts(bx, by, 70, 50), NP.c, 4, a * reveal); }
function constel(c, x, y, s, u, T, a = 1) { use('constel'); const P0 = [[-200, 20], [-110, -40], [-20, -20], [60, -90], [150, -150], [80, -20], [200, 10], [40, 40], [-60, 60]].map(p => [x + p[0] * s, y + p[1] * s]); for (const p of P0) G(c, p[0], p[1], 14, '255,245,220', a * (.5 + .3 * Math.sin(T * 2 + p[0]))); if (u > 0) don(c, P0, u, NP.c, 3, a * .9); }
function glitch(c, amt, T, fn, n = 9, seed = 4) { if (amt <= .01) { fn(); return; } const R = rng(seed); for (let k = 0; k < n; k++) { const y0 = 150 + k * (800 / n), hh = 800 / n + 1, off = (R() - .5) * 2 * amt * 120 * Math.sin(T * (1 + R()) + R() * 6); c.save(); c.beginPath(); c.rect(0, y0, 1920, hh); c.clip(); c.translate(off, 0); fn(); c.restore(); } }
function blobAround(c, pts, T, c0, a = 1, base = 120, cx = 960, cy = 540) { const P0 = []; for (let i = 0; i <= 90; i++) { const th = i / 90 * TAU; let r = base; for (const p of pts) { const d = Math.hypot(p[0] - cx, p[1] - cy), an = Math.atan2(p[1] - cy, p[0] - cx); let dd = Math.abs(((th - an + Math.PI) % TAU + TAU) % TAU - Math.PI); r = Math.max(r, (d + 60) * Math.exp(-dd * dd * 6)); } P0.push([cx + Math.cos(th) * r * (1 + .02 * Math.sin(T * 2 + i * .3)), cy + Math.sin(th) * r]); } nl(c, P0, c0, 5, a); lit(c, () => { c.fillStyle = `rgba(${col(c0)},${.07 * a})`; c.beginPath(); P0.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.fill(); }); }

function mini(c, x, y, s, fn) { c.save(); c.translate(x, y); c.scale(s, s); c.translate(-960, -560); fn(); c.restore(); }
function clockN(c, x, y, r, T, a = 1) { use('clockN'); nl(c, cpts(x, y, r, 60), NP.a, 5, a); nl(c, [[x, y], [x + Math.cos(T * .5 - 1.57) * r * .5, y + Math.sin(T * .5 - 1.57) * r * .5]], NP.a, 5, a); nl(c, [[x, y], [x + Math.cos(T * 3 - 1.57) * r * .8, y + Math.sin(T * 3 - 1.57) * r * .8]], NP.c, 3, a); }

// ---------------- X. OFF THE LEASH ----------------
seq('e10_1', [
  [null, (c, t, T, K) => { // what happens if the checking stops?
    const A = [520, 520], B = [1360, 520], sn = uu(t, K[0] - .1, 1.2, EZ.o), th = sn * 1.25; eyeN(c, 400, 520, 1.0, T, { look: [.3, 0] }); brainN(c, 1500, 500, .75, T, 1, NP.b, .4 + .6 * sn);
    if (t < K[0]) { chainN(c, A, B, 1, NP.e); flowP(c, [A, B], T, 4, NP.c, .5, 8, 1); } else { const L = 420; chainN(c, A, [A[0] + Math.cos(th) * L, A[1] + Math.sin(th) * L], 1, NP.e); chainN(c, B, [B[0] - Math.cos(th) * L, B[1] + Math.sin(th) * L], 1, NP.e); shock(c, t, K[0], 940, 520, NP.c, 220, .7); emit(c, T, { x: 940, y: 520, burst: 1, t0: K[0], n: 26, sp: 320, life: .9, r: 6, c0: NP.c, g: 300 }); }
  }, ['stops'], .04],
  [['in', 0], (c, t, T, K) => { // 1700s: Charles Bonnet writes down what is happening to his grandfather
    note(c, '1700s', 330, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'CHARLES BONNET', 1500, 240, { size: 44, k: 'w', u: (t - K[0]) * 1.2 }); pageN(c, 860, 600, 560, 520, NP.a, 1, 0, -.04);
    const wu = cl((t - .8) / 6); for (let k = 0; k < 7; k++) { const lu = cl(wu * 7 - k); if (lu > 0) nl(c, [[640, 420 + k * 56], [640 + 420 * lu, 420 + k * 56 + 8 * Math.sin(k)]], NP.a, 3, .8); } const kk = Math.min(6, Math.floor(wu * 7)), lu = cl(wu * 7 - kk); quillN(c, 640 + 420 * lu, 420 + kk * 56, 1, 1);
    const gu = uu(t, K[1] - .3, .7); if (gu > 0) { nl(c, cpts(1400, 640, 170, 60), NP.e, 4, gu); c.save(); c.beginPath(); c.arc(1400, 640, 166, 0, TAU); c.clip(); caneFig(c, 1400, 780, 240, NP.a, gu); c.restore(); }
  }, ['charles', 'grandfather'], .03],
  [['the', 2], (c, t, T, K) => { // nearly blind from cataracts, perfectly sane
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); caneFig(c, 640, 880, 440, NP.a, 1); const fu = uu(t, K[0] - .4, 2, EZ.io); eyeN(c, 1260, 470, 1.6, T, { look: [Math.sin(T * .5) * .2, 0] }); for (let k = 0; k < 6; k++) G(c, 1260 + Math.cos(k + T * .2) * 40, 470 + Math.sin(k * 1.7) * 18, 90, '230,235,255', .16 * fu);
    note(c, 'CATARACTS', 1260, 640, { size: 36, u: (t - K[1]) * 1.4 }); const su = uu(t, K[2] - .2, .4, EZ.back); if (su > 0) checkN(c, 760, 330, .25 * su, su);
  }, ['blind', 'cataracts', 'sane'], .04],
  ['but', (c, t, T, K) => { // he started seeing things: people, birds, carriages, buildings: silent, in full detail
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const dt = uu(t, K[5] - .3, 1.2); const ga = (k) => uu(t, K[k] - .3, .7) * lerp(.55, 1, dt);
    if (t > K[3] - .4) skylineN(c, 880, 9, NP.d, .5 * ga(3), 240, 1680, 340); caneFig(c, 960, 880, 380, NP.a, 1);
    crowd(c, 520, 880, 3, 110, 230, NP.d, ga(0)); for (let k = 0; k < 3; k++) birdN(c, 600 + k * 170 + Math.sin(T * .6 + k) * 30, 300 + k * 40 + Math.cos(T * .8 + k) * 16, 1.1, T + k, ga(1), NP.d);
    carriageN(c, lerp(1660, 1420, uu(t, K[2] - .3, 2.2, EZ.o)), 860, 1.1, T, ga(2), NP.d); const su = uu(t, K[4] - .3, .5); if (su > 0) speakerN(c, 1460, 300, .8, su, true);
    if (dt > 0) emit(c, T, { x: 960, y: 560, sp: 40, spread: TAU, n: 12, life: 1.6, r: 4, c0: NP.d, a: dt * .6 });
  }, ['people', 'birds', 'carriages', 'buildings', 'silent', 'detail'], .03],
]);
seq('e10_2', [
  [null, (c, t, T, K) => { // it has a name: Charles Bonnet syndrome. it isn't rare.
    const pu = uu(t, .2, .8, EZ.back); box(c, 960, 520, 900 * pu, 220, NP.d, 6, pu); note(c, 'CHARLES BONNET SYNDROME', 960, 520, { size: 52, k: 'w', u: (t - K[0] + 1.2) * 1.0 });
    const ru = uu(t, K[1] - .3, 1.2, EZ.o); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + T * .2; G(c, 960 + Math.cos(an) * 560 * ru, 520 + Math.sin(an) * 300 * ru, 30, col(NP.d), .6 * ru); }
  }, ['syndrome', 'rare'], .04],
  [['in', 0], (c, t, T, K) => { // 2,500+ people with serious sight loss; about one in five see things
    note(c, '2,500+', 960, 210, { size: 56, k: 'g', u: (t - K[0] + .4) * 1.3 }); const cols = 70, rows = 36, sp = 16.5, x0 = 960 - (cols - 1) * sp / 2, y0 = 545 - (rows - 1) * sp / 2, hu = uu(t, K[2] - .3, 2, EZ.io);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const k = j * cols + i, st = (k / (cols * rows)) * 1.4, u = uu(t, st, .3); if (u <= 0) continue; const on = hash2(i * 1.37 + 11, j * 2.91 + 5) < .2, h = on ? uu(t, K[2] - .3 + (k % 37) * .02, .4) : 0; G(c, x0 + i * sp, y0 + j * sp, on && h > 0 ? 9 + 6 * h : 7, on && h > 0 ? col(NP.d) : (t > K[1] - .3 ? '120,140,200' : '200,215,255'), u * (on && h > 0 ? 1 : lerp(.65, .4, uu(t, K[1] - .3, .6)))); }
    note(c, '~1 IN 5', 960, 880, { size: 48, k: 'g', u: (t - K[3]) * 1.3 });
  }, ['thousand', 'loss', ['one', 1], 'five'], .03],
  [['their', 0], (c, t, T, K) => { // the eyes stopped sending; the brain did not stop predicting
    const so = 1 - uu(t, K[0] - .2, 1.0); eyeN(c, 380, 520, 1.0, T, { open: lerp(.35, 1, so) }); pulseTrain(c, 520, 1100, 520, T, 300, 120, NP.c, so, 30); if (so < .9) crossN(c, 810, 520, 60, 1 - so, 12);
    brainN(c, 1360, 500, .8, T, 1, NP.b, uu(t, K[1] - .3, .6)); const pu = uu(t, K[1] - .3, .6); for (let k = 0; k < 5; k++) { const ph = (t * .25 + k / 5) % 1, an = -1.9 + k * .75, r = 150 + ph * 240; const x = 1360 + Math.cos(an) * r * .8, y = 500 + Math.sin(an) * r * .75; if (k % 2) birdN(c, x, y, .8, T + k, pu * (1 - ph), NP.d); else rig(c, x, y + 60, 120, PZ.stand, NP.d, { a: pu * (1 - ph) * .9, glow: .4 }); }
  }, ['sending', ['their', 1], 'predicting'], .04],
]);
seq('e10_3', [
  [null, (c, t, T, K) => { // you do a version of this every night
    windowN(c, 1420, 360, 280, 320, T, 1); bedN(c, 520, 1160, 720, 1); lyingFig(c, 840, 650, 300, NP.you, 1); G(c, 840, 650, 260, col(NP.you), .08 + .04 * Math.sin(T * 1.3));
  }, ['night'], .04],
  ['in', (c, t, T, K) => { // in a dream: eyes shut, yet a whole world: places, faces, sound
    bedN(c, 320, 960, 840, .7); lyingFig(c, 640, 770, 260, NP.you, .9); const r = 330 * uu(t, .1, 1.6, EZ.o); dreamBub(c, 1180, 430, r, T, 1); for (let k = 0; k < 3; k++) G(c, 760 + k * 90, 690 - k * 70, 10 + k * 5, col(NP.d), .8 * uu(t, k * .3, .4));
    thinkBub(c, 1180, 430, r, NP.d, uu(t, .1, .4), () => { const pu = uu(t, K[2] - .3, .8); skylineN(c, 600, 7, NP.a, pu, 860, 1500, 160); treeN(c, 1080, 600, .5, T, NP.b, pu, 3, 5); const fu = uu(t, K[3] - .3, .8); for (let k = 0; k < 3; k++) maskN(c, 1030 + k * 150, 380, .32, false, fu, [NP.c, NP.you, NP.b][k]); const su = uu(t, K[4] - .3, .6); for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; nl(c, cpts(1180, 260, 40 + ph * 160, 50, 20 + ph * 60), NP.c, 3, su * (1 - ph)); } });
    const eu = uu(t, K[0] - .3, .5); if (eu > 0) eyeN(c, 640, 600, .45, T, { open: .04, a: eu });
  }, ['shut', 'world', 'places', 'faces', 'sound'], .03],
  ["that's", (c, t, T, K) => { // the same machine, running with nothing to check against
    brainN(c, 960, 500, .9, T, 1, NP.b, .6); for (const [x, y, r, d] of [[760, 360, 70, 1], [1160, 360, 60, -1], [800, 660, 50, -1], [1140, 660, 80, 1]]) gearN(c, x, y, r, T * d * lerp(.4, 1.6, uu(t, K[0] - .3, 1)), NP.a, .8, 9);
    const nu = uu(t, K[1] - .3, .8); nl(c, [[260, 500], [620, 500]], NP.e, 4, .7); flowP(c, [[260, 500], [620, 500]], T, 4, NP.c, .5, 8, 1 - nu); if (nu > 0) crossN(c, 440, 500, 60, nu, 12); flowP(c, [[1300, 500], [1680, 500]], T, 5, NP.d, .5, 9, 1);
  }, ['machine', 'nothing'], .04],
  ['waking', (c, t, T, K) => { // waking life is the dream, held on a leash by your senses
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const by = 380 + 30 * Math.sin(T * .9), bx = 960 + 40 * Math.sin(T * .6); dreamBub(c, bx, by, 200, T, 1); thinkBub(c, bx, by, 200, NP.d, 1, () => mini(c, bx, by + 20, .24, () => streetScene(c, T, .8, true)));
    const lu = uu(t, K[1] - .3, .8, EZ.io); eyeN(c, 560, 820, .6, T); earN(c, 1360, 820, .6, 1, NP.a); for (const [x, y] of [[560, 790], [1360, 780]]) { const P0 = cr([[x, y], [lerp(x, bx, .5), lerp(y, by + 200, .5) + 30], [bx + (x < 960 ? -120 : 120), by + 160]], 10); don(c, P0, cl(uu(t, .2, 1) + lu), NP.c, 3 + 3 * lu, 1); }
    const su = uu(t, K[2] - .3, .5); for (const x of [560, 1360]) G(c, x, 820, 120, col(NP.c), .3 * su);
  }, [['dream', 1], 'leash', 'senses'], .04],
]);
seq('e10_4', [
  [null, (c, t, T, K) => { // the balance can tip the other way
    const tl = kf(t, [[0, -.28], [K[0] - .3, -.28], [K[0] + .9, .18, EZ.back]]); const [L, R] = scaleBal(c, 960, 860, tl + .03 * Math.sin(T), 1, NP.a); brainN(c, L[0], L[1] - 70, .32, T, 1, NP.b); waveSig(c, R[0] - 90, R[0] + 90, R[1] - 50, T, 0, NP.c, 1);
  }, ['other'], .04],
  ['remember', (c, t, T) => { // remember the hollow mask?
    const an = t * 2.2; for (let k = 3; k >= 0; k--) { const sx = Math.cos(an - k * .12); c.save(); c.translate(960, 520); c.scale(Math.max(.08, Math.abs(sx)), 1); c.translate(-960, -520); maskN(c, 960, 520, 2.2, sx < 0, k ? .15 : 1, sx < 0 ? NP.d : NP.c); c.restore(); }
  }, [], .04],
  [['in', 0], (c, t, T, K) => { // 2009: researchers in Germany and London showed it to people with schizophrenia
    note(c, '2009', 330, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); const P1 = [1240, 420], P2 = [700, 380]; const pin = (p, u, s) => { if (u <= 0) return; nl(c, [[p[0], p[1]], [p[0], p[1] - 60]], NP.c, 5, u); G(c, p[0], p[1] - 70, 26, col(NP.c), u); note(c, s, p[0], p[1] + 46, { size: 32, u: u * 1.5 }); };
    pin(P1, uu(t, K[0] - .3, .5), 'GERMANY'); pin(P2, uu(t, K[1] - .3, .5), 'LONDON'); const au = uu(t, K[1], .8); if (au > 0) { const A = cr([[P2[0], P2[1] - 70], [970, 220], [P1[0], P1[1] - 70]], 14); don(c, A, au, NP.e, 3, .8); comet(c, A, (t * .4) % 1, .2, NP.c, 4, au); }
    const cu = uu(t, K[2] - .3, .8); crowd(c, 960, 860, 7, 120, 200, NP.b, cu);
  }, ['germany', 'london', 'people'], .03],
  ['many', (c, t, T, K) => { // many weren't fooled: they saw it as hollow
    rig(c, 520, 880, 380, { ...PZ.standS, fac: 1, hd: .1 }, NP.b); const r = uu(t, .2, 1.2, EZ.io), sx = Math.cos(r * Math.PI); c.save(); c.translate(1180, 500); c.scale(Math.max(.1, Math.abs(sx)), 1); c.translate(-1180, -500); maskN(c, 1180, 500, 1.9, sx < 0, 1, sx < 0 ? NP.d : NP.c); c.restore();
    const fu = uu(t, K[0] - .2, .4, EZ.back); if (fu > 0) checkN(c, 760, 330, .25 * fu, fu); note(c, 'HOLLOW', 1180, 900, { size: 40, k: 'g', u: (t - K[1]) * 1.4 }); if (r >= 1) arrowN(c, [1180, 600], [1180, 470], NP.d, 4, uu(t, 1.4, .5), 18);
  }, ['fooled', ['hollow', 1]], .04],
  [['it', 2], (c, t, T, K) => { // it was a small study
    const R = rng(8); for (let k = 0; k < 220; k++) G(c, 300 + R() * 1320, 260 + R() * 600, 6, '120,140,200', .35); const mx = 960 + 40 * Math.sin(T * .7), my = 540; for (let k = 0; k < 7; k++) G(c, 930 + (k % 4) * 26, 520 + Math.floor(k / 4) * 30, 9, col(NP.b), 1);
    magN(c, mx, my, 130 * uu(t, .1, .5, EZ.back), 1); note(c, 'SMALL STUDY', 960, 820, { size: 40, u: (t - K[0] + .3) * 1.4 });
  }, ['study'], .04],
  ['but', (c, t, T, K) => { // their brains lean less on expectation and more on the raw signal
    const tl = kf(t, [[0, -.25], [K[0], -.25], [K[2], .3, EZ.io]]); const [L, R] = scaleBal(c, 960, 860, tl + .02 * Math.sin(T * 1.3), 1, NP.a); const eu = uu(t, K[1] - .3, .4); brainN(c, L[0], L[1] - 70, .32, T, 1, NP.b); G(c, L[0], L[1] - 70, 110, col(NP.b), .25 * eu);
    const su = uu(t, K[2] - .3, .4); waveSig(c, R[0] - 90, R[0] + 90, R[1] - 50, T * 2, 1, NP.c, 1); G(c, R[0], R[1] - 50, 120, col(NP.c), .3 * su);
  }, ['lean', 'expectation', 'signal'], .04],
  ['which', (c, t, T, K) => { // which may be why the world can stop making sense
    const amt = uu(t, .3, K[0] + .5, EZ.io); glitch(c, amt, T, () => streetScene(c, T, 1, true));
  }, ['sense'], .03],
]);

// ---------------- XI. THE CATCH ----------------
seq('e11_1', [
  [null, (c, t, T, K) => { // this is where most videos get it wrong
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const k = j * 4 + i, x = 510 + i * 300, y = 330 + j * 210, u = uu(t, K[0] - .6 + k * .06, .4, EZ.back); if (u <= 0) continue; box(c, x, y, 240 * u, 140 * u, NP.a, 4, u); nl(c, [[x - 20, y - 26], [x + 26, y], [x - 20, y + 26], [x - 20, y - 26]], NP.c, 4, u); const w = uu(t, K[1] - .3 + k * .05, .3, EZ.back); if (w > 0) crossN(c, x, y, 80 * w, w, 10); }
  }, ['videos', 'wrong'], .03],
  ['they', (c, t, T, K) => { // they hear "the brain hallucinates reality" and jump to: nothing is out there, you create the world
    nl(c, [[160, 860], [700, 860]], NP.e, 4, .8); const pu = 1 - uu(t, K[2] - .3, 1.2); const R = rng(3); for (let k = 0; k < 18; k++) { const x = 1100 + k * 30, dy = (1 - pu) * (80 + R() * 200); G(c, x, 860 + dy, 8, col(NP.e), pu > 0 ? .8 : .8 * (1 - uu(t, K[2] + .9, .5))); } nl(c, [[1100, 860], [1640, 860]], NP.e, 4, pu);
    earN(c, 420, 640, .5, uu(t, 0, .5), NP.a); const ju = uu(t, K[0] - .1, 1.0, EZ.io), x = lerp(560, 1300, ju), y = 860 - Math.sin(Math.PI * ju) * 260; const P = ju <= 0 ? PZ.crouchS : ju < 1 ? { ...PZ.cheer } : PZ.stand; const J = rig(c, x, y, 260, P, NP.you);
    const cu = uu(t, K[3] - .3, 1.4, EZ.o); if (cu > 0) { sph2(c, x + 10, y - 360, 120 * cu, T, NP.d, cu); for (const h of [J.hL, J.hR]) flowP(c, [h, [x + 10, y - 360]], T, 3, NP.d, .6, 6, cu); }
  }, ['jump', ['reality', 1], 'nothing', 'create', 'mind'], .04],
  ['none', (c, t, T, K) => { // none of that follows; the science says close to the opposite
    earN(c, 460, 520, .55, 1, NP.a); brainN(c, 960, 500, .5, T, 1, NP.b); sph2(c, 1460, 500, 100, T, NP.d, .6); arrowN(c, [580, 520], [820, 510], NP.c, 4, 1, 16); const bu = uu(t, K[0] - .3, .4); arrowN(c, [1100, 510], [1330, 510], NP.e, 4, 1 - bu * .7, 16); if (bu > 0) crossN(c, 1215, 510, 50, bu, 10);
    const su = uu(t, K[1] - .3, 1.0, EZ.io); if (su > 0) { const A = cr([[1460, 640], [1210, 760], [960, 640]], 12); don(c, A, su, NP.c, 6, 1); sph2(c, 1460, 500, 100, T, NP.c, su); } const ou = uu(t, K[2] - .3, .5); if (ou > 0) { nl(c, [[960, 640], [990, 680]], NP.c, 6, ou); nl(c, [[960, 640], [1004, 630]], NP.c, 6, ou); G(c, 960, 640, 60, col(NP.c), .5 * ou); }
  }, ['follows', 'science', 'opposite'], .04],
]);
seq('e11_2', [
  [null, (c, t, T, K) => { // the key word is "controlled"
    const ku = uu(t, .2, 1.0, EZ.io), tu = uu(t, K[0] - .4, .5, EZ.io); padlockN(c, 1080, 500, 1.3, tu, 1, NP.a); keyN(c, lerp(560, 860, ku), 560, 1.1, tu * Math.PI / 2, 1, NP.c); if (tu >= 1) shock(c, t, K[0] + .1, 1080, 520, NP.c, 200, .6);
    note(c, 'CONTROLLED', 960, 840, { size: 50, k: 'c', u: (t - K[0]) * 1.2 });
  }, ['controlled'], .04],
  ['your', (c, t, T, K) => { // the guess is tested against the world many times a second
    headT(c, 520, 700, 2.0, col(NP.you), 5, 1); sph2(c, 1420, 520, 150, T, NP.c, 1); const sp = lerp(.6, 2.6, uu(t, K[1] - .3, 1)); const U = cr([[640, 420], [1000, 260], [1300, 420]], 14), D = cr([[1300, 640], [1000, 780], [640, 640]], 14); nl(c, U, NP.e, 3, .5); nl(c, D, NP.e, 3, .5);
    const tu = uu(t, K[0] - .3, .4); if (tu > 0) { for (let k = 0; k < 2; k++) { comet(c, U, (t * sp + k * .5) % 1, .14, NP.you, 5, tu); comet(c, D, (t * sp + .25 + k * .5) % 1, .14, NP.c, 5, tu); } const n = Math.min(30, Math.floor(Math.max(0, t - K[0]) * sp * 2)); tallyN(c, 360, 900 - 20, n, .8, .32); }
  }, ['tested', 'second'], .04],
  [['and', 0], (c, t, T, K) => { // when it's wrong, the error comes straight back
    headT(c, 520, 700, 2.0, col(NP.you), 5, 1); const D = cr([[1300, 640], [1000, 780], [640, 640]], 14); nl(c, D, NP.e, 3, .5); const mu = uu(t, K[2] - .2, 1.0, EZ.io);
    const sq = [[-80, -80], [80, -80], [80, 80], [-80, 80], [-80, -80]].map(p => [1420 + p[0], 500 + p[1]]), ci = cpts(1420, 500, 90, 40); nl(c, ci, NP.c, 6, 1); nl(c, morphP(sq, ci, 0, 60), NP.d, 4, .8 * (1 - mu));
    const ex = morphP(sq.map(p => [p[0] - 860, p[1] - 160]), cpts(560, 340, 70, 40), mu, 60); nl(c, ex, NP.you, 5, 1); thinkBub(c, 560, 340, 130, NP.you, .5);
    const eu = uu(t, K[1] - .3, .4); if (eu > 0 && t < K[2] + .5) comet(c, D, cl((t - K[1] + .3) / 1.2), .2, NRED, 7, eu); if (t > K[0] - .2) crossN(c, 1420, 300, 40, uu(t, K[0] - .2, .3) * (1 - mu), 8);
  }, ['wrong', 'error', 'back'], .04],
  ['walk', (c, t, T, K) => { // walk towards a wall expecting a door, and the wall will correct you
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (let j = 0; j < 9; j++) for (let i = 0; i < 2; i++) box(c, 1340 + i * 120 + (j % 2) * 60 - 60, 260 + j * 70 + 35, 116, 66, NP.e, 3, .7);
    const du = uu(t, K[1] - .3, .7), bu = uu(t, K[2] - .3, .2); if (du > 0) { c.save(); c.setLineDash([14, 14]); nl(c, [[1240, 880], [1240, 500], [1420, 500], [1420, 880]], NP.d, 5, du * (1 - bu)); c.restore(); } if (bu > 0) emit(c, T, { x: 1330, y: 680, burst: 1, t0: K[2] - .1, n: 30, sp: 260, life: 1, r: 6, c0: NP.d, g: 200 });
    const wx = lerp(420, 1190, uu(t, .1, K[2] - .2)), P = t < K[2] - .1 ? walkP(wx * .03) : { ...PZ.shock, fac: 1 }; rig(c, wx - 30 * uu(t, K[2] - .1, .4, EZ.o), 880, 380, P, NP.you); if (bu > 0) shock(c, t, K[2] - .1, 1240, 700, NP.c, 160, .5);
  }, [['wall', 0], 'door', 'correct'], .03],
  [['the', 4], (c, t, T, K) => { // the hallucination is yours; what it's about is not
    headT(c, 640, 720, 3.0, col(NP.you), 5, 1); const yu = uu(t, K[0] - .3, .6); treeN(c, 700, 560, .45, T, NP.you, .7 + .3 * yu, 3, 5); G(c, 700, 470, 160, col(NP.you), .2 * yu);
    nl(c, [[1100, 860], [1700, 860]], NP.e, 3, .6); const nu = uu(t, K[1] - .3, .6); treeN(c, 1400, 860, 1.0, T, NP.c, 1, 3, 6); G(c, 1400, 640, 300, col(NP.c), .15 + .2 * nu); for (let k = 0; k < 4; k++) { const v = k / 3; nl(c, [[680 + v * 60, 480 + v * 60], [1360 + v * 90, 560 + v * 100]], NP.e, 2, .35); }
  }, ['yours', 'not'], .04],
]);
seq('e11_3', [
  [null, (c, t, T, K) => { // tuned by hundreds of millions of years of evolution, and every day of your life
    const dl = DL_EVO || (DL_EVO = deltaGen(11, [960, 820], -Math.PI / 2, 120, 6, .7)); drawDelta(c, dl, T, uu(t, .2, K[0] + .5, EZ.io), 1 - .5 * uu(t, K[1] - .3, .6), NP.b, 1, 1.6);
    const du = uu(t, K[1] - .3, .4); if (du > 0) { nl(c, [[360, 880], [1560, 880]], NP.e, 3, du); const n = Math.floor(cl((t - K[1] + .3) / 1.4) * 120); for (let k = 0; k < n; k++) nl(c, [[360 + k * 10, 868], [360 + k * 10, 892]], k % 7 ? NP.c : NP.a, 2, du * .8); } const lu = uu(t, K[2] - .2, .4, EZ.back); if (lu > 0) { G(c, 1560, 880, 90 * lu, col(NP.you), .6); G(c, 1560, 880, 20, '255,245,220', lu); }
  }, ['evolution', 'every', 'life'], .03],
  ['an', (c, t, T, K) => { // an animal that predicted badly didn't leave descendants
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); box(c, 1330, 630, 70, 500, NP.a, 5, 1); const xa = lerp(260, 1660, cl(t / 3.4)), ya = 560 - 340 * EZ.io(cl((xa - 900) / 340)); birdN(c, xa, ya, 1.3, T, 1, NP.you);
    const xb = Math.min(lerp(200, 1600, cl((t - .2) / 3.4)), 1262), fb = 1 - uu(t, .2 + 3.4 * (1062 / 1400), .6); birdN(c, xb, 680, 1.3, T + 1, fb, NP.b); if (fb < 1 && fb > 0) G(c, 1262, 680, 60, col(NP.b), .5 * fb);
    const pu = uu(t, .3, .6) * (1 - uu(t, 1.8, .5)); if (pu > 0) { c.save(); c.setLineDash([12, 12]); nl(c, cr([[xa + 60, ya], [1000, 450], [1300, 240], [1500, 220]], 8), NP.you, 3, .6 * pu); c.restore(); }
    const du = uu(t, K[1] - .3, .8); for (let k = 0; k < 3; k++) birdN(c, xa - 130 - k * 100, ya + (k % 2 ? 40 : -30) + 10 * Math.sin(T * 2 + k), .6, T + k, du * (1 - k * .2), NP.you);
  }, ['badly', 'descendants'], .04],
  ['so', (c, t, T, K) => { // the picture isn't the world, but it's tightly tied to it: a map drawn by something that needed to survive
    mountains(c, 880, 6, NP.c, 1, 220); box(c, 960, 360, 1000, 300, NP.you, 4, uu(t, .2, .5)); const mu = uu(t, K[2] - .5, 1.4, EZ.io); c.save(); c.translate(960, 360); c.scale(1000 / 1600, .45); c.translate(-960, -880 + 160); c.beginPath(); c.rect(160, 0, 1600, 1200); c.clip(); c.globalAlpha *= mu; mountains(c, 880, 6, NP.you, 1, 220); c.restore();
    const tu = uu(t, K[1] - .3, .8); for (let k = 0; k < 6; k++) { const x = 360 + k * 240; nl(c, [[960 + (x - 960) * 1000 / 1600, 460], [x, 700]], NP.e, 2, .5 * tu); }
    const su = uu(t, K[3] - .5, .6); if (su > 0) { const J = rig(c, 1580, 880, 240, { ...PZ.writeS, fac: -1 }, NP.you, { a: su }); }
  }, ['world', 'tied', 'map', 'survive'], .04],
]);
let DL_EVO = null;
seq('e11_4', [
  [null, (c, t, T, K) => { // it's not a superpower
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const fz = uu(t, K[0] - .2, .8); rig(c, 960, 880, 420, fz < .5 ? PZ.hips : PZ.shrug, NP.you); emit(c, T, { x: 960, y: 660, sp: 220, spread: TAU, n: 24, life: .9, r: 6, c0: NP.c, a: 1 - fz }); if (fz > 0) G(c, 960, 640, 300 * (1 - fz), col(NP.c), .3 * (1 - fz));
  }, ['superpower'], .04],
  [['you', 0], (c, t, T, K) => { // you can't decide to see the dress the other way
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 620, 880, 380, { ...PZ.think, fac: 1 }, NP.you); for (let k = 0; k < 3; k++) bolt(c, [700, 450 - k * 30], [1060, 470 - k * 20], Math.floor(T * 8) + k, NP.c, 2, .4 + .3 * Math.sin(T * 6 + k));
    const p = .08 * Math.max(0, Math.sin(T * 2.4)); dressN(c, 1300, 560, 1.2, mixV(DBB[0].split(',').map(Number), DWG[0].split(',').map(Number), p).map(Math.round).join(','), DBB[1], 1);
  }, ['dress'], .04],
  [['you', 1], (c, t, T, K) => { // you can't make the two grey squares match by wanting it
    checkerN(c, 1180, 520, 80, T, 1, true, true); const wu = uu(t, K[1] - .2, .6); rig(c, 560, 880, 340, wu < .5 ? { ...PZ.pushS, fac: 1 } : PZ.slump, NP.you); const A = [1180 - 80, 520 - 80 + 20], B = [1180 + 80, 520 + 20]; const pu = (Math.sin(T * 3) + 1) / 2 * (1 - wu); c.save(); c.setLineDash([10, 10]); nl(c, [B, lerp2(B, A, .2 + .3 * pu)], NP.you, 4, 1 - wu); c.restore();
  }, ['match', 'wanting'], .04],
  [['the', 3], (c, t, T, K) => { // the predicting happens below the level you control
    const pan = 260 * uu(t, K[0] - .6, 1.6, EZ.io); c.save(); c.translate(0, -pan); for (let k = 0; k < 40; k++) { const x = 200 + k * 40; nl(c, [[x, 470 + 6 * Math.sin(T * 1.5 + k * .6)], [x + 40, 470 + 6 * Math.sin(T * 1.5 + (k + 1) * .6)]], NP.c, 3, .6); }
    nl(c, [[860, 470], [940, 330], [990, 360], [1060, 470]], NP.a, 5, 1); nl(c, cr([[860, 470], [700, 640], [620, 900], [800, 1150], [1120, 1180], [1320, 960], [1220, 680], [1060, 470]], 10), NP.a, 4, .7); const wl = [960, 300]; nl(c, cpts(wl[0], wl[1], 30, 30), NP.you, 4, 1); rig(c, 930, 340, 80, PZ.stand, NP.you, { glow: .5 });
    for (const [x, y, r, d] of [[840, 760, 90, 1], [1060, 800, 70, -1], [940, 980, 110, 1], [1160, 1000, 60, -1]]) gearN(c, x, y, r, T * d * .8, NP.b, .9, 10); const cu = uu(t, K[1] - .3, .5); if (cu > 0) { c.save(); c.setLineDash([8, 10]); nl(c, [[960, 320], [960, 640]], NP.e, 3, cu); c.restore(); crossN(c, 960, 520, 40, cu, 8); } c.restore();
  }, ['below', 'control'], .04],
  ['knowing', (c, t, T, K) => { // knowing how the trick works doesn't let you out
    glassBox(c, 960, 560, 640, 600, 1); bookN(c, 1120, 760, .35, 1, NP.c); const ou = uu(t, K[1] - .3, .3); rig(c, 860 - 40 * Math.max(0, Math.sin(T * 3)) * (1 - ou), 860, 380, { ...PZ.pushS, fac: -1 }, NP.you); if (ou > 0) shock(c, t, K[1] - .1, 640, 600, NP.a, 160, .5);
  }, ["doesn't", 'out'], .04],
]);

// ---------------- XII. THE PROBLEMS ----------------
seq('e12_1', [
  [null, (c, t, T, K) => { // a leading theory, not a finished one
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); nl(c, [[1360, 880], [1360, 220], [760, 220]], NP.a, 7, 1); nl(c, [[1360, 300], [1460, 220]], NP.a, 4, .7); const hy = 230 + 260 * uu(t, .3, 2.4, EZ.io) * (1 - uu(t, 3.4, 1.2)), hx = 960;
    nl(c, [[hx, 220], [hx, hy]], NP.e, 3, .8); box(c, hx, hy + 40, 120, 70, NP.c, 5, 1); for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) box(c, 780 + r * 60 + k * 120, 845 - r * 72, 116, 68, NP.b, 4, 1);
    const fu = uu(t, K[1] - .3, .6); if (fu > 0) { c.save(); c.setLineDash([10, 12]); nl(c, [[720, 880], [720, 520], [1200, 520], [1200, 880]], NP.e, 3, fu); c.restore(); }
  }, ['leading', 'finished'], .04],
  [['the', 0], (c, t, T, K) => { // the broad idea, that the brain predicts, is widely accepted
    brainN(c, 960, 380, .6, T, 1, NP.b); const pu = uu(t, K[0] - .3, .6); if (pu > 0) flowP(c, [[1100, 380], [1500, 380]], T, 4, NP.c, .6, 8, pu); crowd(c, 960, 900, 14, 100, 170, NP.a, 1, 2);
    for (let k = 0; k < 14; k++) { const u = uu(t, K[1] - .5 + k * .05, .3, EZ.back); if (k !== 4 && k !== 11 && u > 0) checkN(c, 310 + k * 100, 640, .1 * u, u); }
  }, ['predicts', 'accepted'], .03],
  [['the', 2], (c, t, T, K) => { // the strong version: prediction explains everything; still argued over
    const eu = uu(t, K[0] - .4, 1.0, EZ.o); nl(c, cpts(960, 470, lerp(120, 300, eu), 80), NP.you, 5, 1); brainN(c, 960, 470, .4, T, 1, NP.b); const ic = [[eyeN, 0], [earN, 1], [heartN, 2], [gearN, 3]]; for (let k = 0; k < 4; k++) { const an = k * TAU / 4 + T * .2, x = 960 + Math.cos(an) * 220 * eu, y = 470 + Math.sin(an) * 220 * eu * .8; if (k === 0) eyeN(c, x, y, .3, T, { a: eu }); else if (k === 1) earN(c, x, y, .25, eu, NP.a); else if (k === 2) heartN(c, x, y, 2, NP.b, eu); else gearN(c, x, y, 30, T, NP.a, eu, 8); }
    const au = uu(t, K[1] - .3, .5); crowd(c, 380, 900, 3, 100, 200, NP.c, 1); crowd(c, 1540, 900, 3, 100, 200, NP.a, 1); if (au > 0) for (let k = 0; k < 2; k++) { bolt(c, [520, 700 + k * 30], [700, 620], Math.floor(T * 8) + k, NP.c, 3, au); bolt(c, [1400, 700 + k * 30], [1220, 620], Math.floor(T * 8) + k + 3, NP.a, 3, au); }
  }, ['everything', 'argued'], .04],
]);
seq('e12_2', [
  [null, (c, t, T, K) => { // it's too flexible: the theory stretches around any result
    const R = rng(13), pts = []; for (let k = 0; k < 9; k++) { const u = uu(t, .3 + k * .35, .3, EZ.back), p = [960 + (R() - .5) * 1100, 540 + (R() - .5) * 560]; if (u > 0) { pts.push(p); G(c, p[0], p[1], 14 * u, col(NP.c), 1); } } blobAround(c, pts, T, NP.d, 1, 140);
  }, ['flexible'], .03],
  [['if', 0], (c, t, T, K) => { // expected: prediction. surprising: prediction error.
    const U = cr([[300, 560], [700, 560], [1000, 360], [1300, 360]], 12), D = cr([[300, 560], [700, 560], [1000, 760], [1300, 760]], 12); nl(c, U, NP.e, 4, .8); nl(c, D, NP.e, 4, .8);
    const b1 = uu(t, K[0] - 1.6, 1.6, EZ.io); if (b1 > 0 && b1 < 1) G(c, ...ptAt(U, b1).slice(0, 2), 24, col(NP.c), 1); const c1 = uu(t, K[1] - .2, .3, EZ.back); if (c1 > 0) { checkN(c, 1420, 360, .14 * c1, c1); note(c, 'PREDICTION', 1420, 270, { size: 32, u: c1 * 1.4 }); }
    const b2 = uu(t, K[3] - 1.2, 1.4, EZ.io); if (b2 > 0 && b2 < 1) G(c, ...ptAt(D, b2).slice(0, 2), 24, col(NP.b), 1); const c2 = uu(t, K[4] - .2, .3, EZ.back); if (c2 > 0) { checkN(c, 1420, 760, .14 * c2, c2); note(c, 'PREDICTION ERROR', 1420, 670, { size: 32, u: c2 * 1.4 }); }
  }, ['expect', ['prediction', 0], ['if', 1], 'surprising', 'error'], .03],
  [['a', 0], (c, t, T, K) => { // a theory that can explain any result is very hard to prove wrong
    const R = rng(21), TG = []; for (let k = 0; k < 6; k++) TG.push([1200 + (R() - .5) * 380, 540 + (R() - .5) * 440]); let cur = [1300, 540];
    for (let k = 0; k < 6; k++) { const t0 = .3 + k * .9; if (t < t0) break; const prev = k ? TG[k - 1] : [1300, 540], u = uu(t, t0, .5, EZ.i), an = Math.atan2(TG[k][1] - 560, TG[k][0] - 360); cur = mixV(prev, TG[k], uu(t, t0, .48, EZ.io)); if (u < 1) dartN(c, lerp(360, TG[k][0], u), lerp(560, TG[k][1], u) - Math.sin(Math.PI * u) * 90, an, 1); else dartN(c, TG[k][0], TG[k][1], an, lerp(1, .3, uu(t, t0 + .9, .3))); }
    targetN(c, cur[0], cur[1], 110, 1); rig(c, 300, 880, 300, { ...PZ.point, fac: 1 }, NP.you); const wu = uu(t, K[1] - .3, .6); if (wu > 0) G(c, cur[0], cur[1], 200, col(NP.d), .25 * wu);
  }, ['result', ['wrong', 0]], .03],
  ['and', (c, t, T, K) => { // a theory you can't prove wrong should make you nervous
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); nl(c, cpts(1260, 520, 200, 60, 260).slice(15, 46), NP.d, 8, 1); for (let k = 0; k < 4; k++) { const ph = (t * .8 + k / 4) % 1, x = lerp(400, 1080, ph), y = 380 + k * 70; if (ph < .9) arrowN(c, [x - 80, y], [x, y], NP.e, 3, .7, 12); else G(c, 1080, y, 30, col(NP.d), .6); }
    const nu = uu(t, K[0] - .4, .8); rig(c, 620 + 4 * Math.sin(T * 20) * nu, 880, 380, nu > .5 ? { ...PZ.think, fac: 1 } : { ...PZ.standS, fac: 1 }, NP.you); for (let k = 0; k < 3; k++) { const ph = (t * .7 + k / 3) % 1; G(c, 690 + k * 14, 520 + ph * 80, 7, col(NP.c), nu * (1 - ph)); }
  }, ['nervous'], .04],
]);
seq('e12_3', [
  [null, (c, t, T, K) => { // another is the evidence itself
    for (let k = 0; k < 14; k++) { const u = uu(t, k * .12, .3, EZ.o); if (u > 0) pageN(c, 960 + Math.sin(k * 1.7) * 14, lerp(400, 860 - k * 34, u), 360, 60, NP.a, u, 0, Math.sin(k * 2.3) * .05); }
  }, [], .04],
  ['in', (c, t, T, K) => { // 2016: two Yale psychologists went through decades of studies
    note(c, '2016', 330, 240, { size: 62, k: 'g', u: (t - .1) * 1.5 }); note(c, 'YALE', 1500, 240, { size: 46, u: (t - K[0]) * 1.4 }); note(c, 'FIRESTONE & SCHOLL', 1500, 296, { size: 30, u: (t - K[0] - .4) * 1.2 });
    for (let k = 0; k < 8; k++) pageN(c, 520 + Math.sin(k) * 8, 860 - k * 30, 300, 50, NP.a, 1, 0, Math.sin(k * 2.1) * .05); const du = uu(t, K[1] - .5, .5); for (let k = 0; k < 6; k++) { const ph = ((t - K[1]) * .45 + k / 6) % 1; if (t > K[1] - .5) pageN(c, lerp(520, 1280, ph), 640 - Math.sin(Math.PI * ph) * 260, 140, 90, NP.a, du * (1 - ph * .3), 1, ph * 3); }
    rig(c, 1360, 880, 300, { ...PZ.standS, fac: -1, sr: .5, er: 1.6 }, NP.c); rig(c, 1540, 880, 300, { ...PZ.think, fac: -1 }, NP.a); const su = uu(t, K[4] - .3, .5); if (su > 0) eyeN(c, 520, 420, .5, T, { a: su });
  }, ['yale', 'decades', 'believe', 'want', 'see'], .03],
  ['they', (c, t, T, K) => { // none of them held up cleanly
    nl(c, cr([[700, 420], [760, 600], [1160, 600], [1220, 420]], 10), NP.a, 6, 1); for (let k = 0; k < 9; k++) nl(c, [[740 + k * 55, 430], [770 + k * 48, 595]], NP.a, 2, .5); for (let k = 0; k < 7; k++) { const ph = cl((t - k * .3) / 1.0); if (ph > 0) pageN(c, 800 + k * 50, lerp(160, 470, EZ.i(ph)), 110, 70, NP.a, 1, 1, k * .4); }
    box(c, 960, 800, 360, 80, NP.e, 4, .8); const cu = uu(t, K[1] - .3, .4, EZ.back); if (cu > 0) crossN(c, 960, 800, 50 * cu, cu, 10);
  }, ['none', 'cleanly'], .04],
  ['most', (c, t, T, K) => { // explained by memory, attention, or how people answer questions
    const bins = [[560, 'memory'], [960, 'attention'], [1360, 'answer']]; bins.forEach(([x], k) => { const u = uu(t, K[k] - .5, .4); nl(c, [[x - 140, 680], [x - 110, 880], [x + 110, 880], [x + 140, 680]], NP.e, 5, .8); if (k === 0) { clockN(c, x, 540, 80, T, u); } else if (k === 1) frustumN(c, x, 300, Math.PI / 2, .3, 320, NP.c, u); else { qN(c, x, 560, 90, u); }
      const pu = uu(t, K[k] - .3, .8, EZ.io); if (pu > 0) pageN(c, lerp(960, x, pu), lerp(220, 800, pu), 120, 80, NP.a, 1, 1, pu * 2); });
  }, ['memory', 'attention', 'answer'], .03],
]);
seq('e12_4', [
  [null, (c, t, T, K) => { // none of it touches the hardest question
    for (const [x, y, r, d] of [[760, 560, 110, 1], [960, 480, 70, -1], [1120, 620, 90, 1], [900, 700, 50, -1]]) gearN(c, x, y, r, T * d * .6, NP.e, .7, 10); bitsN(c, 960, 860, 30, 2, 22, T, .4); const qu = uu(t, K[0] - .3, .8, EZ.o); qN(c, 960, 280, 140 * qu, qu);
  }, ['question'], .04],
  ['even', (c, t, T, K) => { // even a prediction machine: why does predicting feel like anything?
    headT(c, 960, 760, 4.2, col(NP.e), 5, 1); for (const [x, y, r, d] of [[880, 460, 60, 1], [1010, 420, 44, -1], [990, 540, 36, 1]]) gearN(c, x, y, r, T * d, NP.a, .7, 9); const su = uu(t, K[1] - .3, .6), fu = uu(t, K[2] - .3, 1.2, EZ.io);
    if (su > 0) { G(c, 940, 500, 40 + 220 * fu, col(NP.you), .35 * su); G(c, 940, 500, 16, '255,245,220', su); }
  }, ['machine', ['why', 0], 'feel'], .04],
  [['why', 1], (c, t, T, K) => { // an experience of red, not just processing in the dark
    const du = uu(t, K[2] - .3, 1.0); bitsN(c, 600, 540, 12, 12, 34, T, lerp(1, .25, du), 7); 
    const ru = uu(t, K[0] - .3, .8, EZ.o); solid(c, () => { c.globalAlpha = ru; c.fillStyle = 'rgb(235,40,60)'; c.fillRect(1300 - 160 * ru, 540 - 160 * ru, 320 * ru, 320 * ru); }); G(c, 1300, 540, 300, '255,60,80', .35 * ru); const pu = uu(t, K[1] - .3, .5); box(c, 600, 540, 460, 460, NP.e, 4, .6 + .4 * pu * (1 - du));
  }, ['red', 'processing', 'dark'], .04],
  ['nobody', (c, t, T, K) => { // nobody has an answer. not yet.
    roadN(c, 1, .92); qN(c, 960, 330, 80, .9); const yu = uu(t, K[1] - .3, 1.6, EZ.o); c.save(); c.translate(960, 400); c.scale(1, .2); G(c, 0, 0, 900 * yu, '255,190,120', .35 * yu); c.restore(); nl(c, [[260, 400], [1660, 400]], NP.a, 3, .5 + .4 * yu);
  }, [['not', 1], 'yet'], .04],
]);

// ---------------- XIII. THIS GUESS ----------------
seq('e13_1', [
  [null, (c, t, T, K) => { // so what do you do with this? start with the obvious one
    for (let k = 0; k < 3; k++) stoneN(c, 560 + k * 400, 760 - k * 120, 150 - k * 30, t > K[1] - .2 && k === 0, ['1', '2', '3'][k], uu(t, k * .3, .5)); const su = uu(t, K[0], 1.4, EZ.io); rig(c, lerp(260, 560, su), lerp(860, 760, su), 260, su > 0 && su < 1 ? walkP(su * 12) : PZ.stand, NP.you);
  }, ['start', 'one'], .04],
  ['feeling', (c, t, T, K) => { // feeling certain isn't evidence
    meterN(c, 520, 820, 520, lerp(.1, 1, uu(t, 0, 1.2, EZ.io)), NP.c, 1); const [L, R] = scaleBal(c, 1240, 860, 0 + .02 * Math.sin(T), 1, NP.a); const wu = uu(t, .9, 1.0, EZ.io); G(c, lerp(560, L[0], wu), lerp(320, L[1] - 30, wu) - Math.sin(Math.PI * wu) * 100, 40, col(NP.c), 1);
    const eu = uu(t, K[0] - .2, .4); if (eu > 0) qN(c, R[0], R[1] - 80, 60, eu);
  }, ['evidence'], .04],
  ['half', (c, t, T, K) => { // half the internet was completely certain about a dress
    nl(c, [[960, 220], [960, 900]], NP.e, 3, .5); crowd(c, 560, 900, 6, 90, 180, NP.c, 1); crowd(c, 1360, 900, 6, 90, 180, NP.a, 1); const mu = uu(t, K[0] - .6, .8); meterN(c, 300, 700, 300, mu, NP.c, 1, 60); meterN(c, 1620, 700, 300, mu, NP.a, 1, 60);
    const du = uu(t, K[1] - .3, .6); dressN(c, 560, 440, .9, DWG[0], DWG[1], du); dressN(c, 1360, 440, .9, DBB[0], DBB[1], du);
  }, [['certain', 1], 'dress'], .04],
  ['seeing', (c, t, T, K) => { // seeing clearly tells you your brain is confident, not right
    eyeN(c, 420, 520, .9, T); flowP(c, [[560, 520], [900, 520]], T, 3, NP.c, .5, 7, 1); nl(c, [[1000, 680], [1160, 360], [1320, 680], [1000, 680]], NP.you, 6, 1); G(c, 1160, 560, 180, col(NP.you), .2); dialN(c, 1540, 760, 110, lerp(.2, 1, uu(t, K[0] - 1, 1.2, EZ.io)), 1);
    const ru = uu(t, K[1] - .3, .8); if (ru > 0) { c.save(); c.setLineDash([10, 10]); nl(c, [[1060, 700], [1210, 400], [1360, 700], [1060, 700]], NP.c, 3, ru); c.restore(); qN(c, 1240, 300, 50, ru); }
  }, ['confident', 'right'], .04],
]);
seq('e13_2', [
  [null, (c, t, T, K) => { // the person next to you is running a different model
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 360, { ...PZ.standS, fac: 1 }, NP.you); rig(c, 1160, 880, 360, { ...PZ.standS, fac: -1 }, NP.b); const mu = uu(t, K[0] - .4, .6, EZ.back);
    thinkBub(c, 620, 330, 120 * mu, NP.you, mu, () => sph2(c, 620, 330, 80, T, NP.you, 1)); thinkBub(c, 1300, 330, 120 * mu, NP.b, mu, () => sph2(c, 1300, 330, 80, -T, NP.b, 1, 5));
  }, ['model'], .04],
  [['a', 1], (c, t, T, K) => { // a different history, different expectations, a slightly different world
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 300, { ...PZ.standS, fac: 1 }, NP.you); rig(c, 1160, 880, 300, { ...PZ.standS, fac: -1 }, NP.b); const hu = uu(t, K[0] - .4, 1.0);
    const S1 = cr([[740, 600], [560, 480], [380, 560], [300, 380]], 10), S2 = cr([[1180, 600], [1360, 440], [1540, 560], [1620, 360]], 10); don(c, S1, hu, NP.you, 3, .8); don(c, S2, hu, NP.b, 3, .8); if (hu > .5) { sunN2(c, ...ptAt(S1, .4).slice(0, 2), 16, T, 1); bookN(c, ...ptAt(S1, .8).slice(0, 2), .12, 1, NP.you); moonN(c, ...ptAt(S2, .4).slice(0, 2), 18, 1); heartN(c, ...ptAt(S2, .8).slice(0, 2), 1.4, NP.b, 1); }
    const eu = uu(t, K[1] - .3, .6); if (eu > 0) { arrowN(c, [820, 560], [900, 500], NP.you, 4, eu, 14); arrowN(c, [1100, 560], [1020, 500], NP.b, 4, eu, 14); } const wu = uu(t, K[2] - .3, .6); thinkBub(c, 760, 300, 110 * wu, NP.you, wu, () => mini(c, 760, 300, .13, () => streetScene(c, T, .9, false))); thinkBub(c, 1160, 300, 110 * wu, NP.b, wu, () => { lit(c, () => { c.fillStyle = 'rgba(60,110,255,.12)'; c.fillRect(1040, 180, 240, 240); }); mini(c, 1160, 300, .13, () => streetScene(c, T + 3, .9, false)); });
  }, ['history', 'expectations', 'world'], .04],
  ['when', (c, t, T, K) => { // someone sees it in a way that seems impossible to you: not lying, not stupid, just a different guess
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); neckerN(c, 960, 560, 1.4, -1, 1, NP.a); const gu = uu(t, K[3] - .3, .8); const calm = uu(t, K[1] - .3, 1.6);
    rig(c, 460, 880, 340, calm > .6 ? { ...PZ.standS, fac: 1 } : { ...PZ.point, fac: 1 }, NP.you); rig(c, 1460, 880, 340, calm > .6 ? { ...PZ.standS, fac: -1 } : { ...PZ.point, fac: -1 }, NP.b);
    thinkBub(c, 420, 340, 110, NP.you, 1, () => neckerN(c, 420, 350, .6, 0, 1 + gu * .5, NP.you)); thinkBub(c, 1500, 340, 110, NP.b, 1, () => neckerN(c, 1500, 350, .6, 1, 1 + gu * .5, NP.b));
    const iu = uu(t, K[0] - .3, .4) * (1 - calm); if (iu > 0) for (let k = 0; k < 2; k++) { bolt(c, [560, 520 + k * 40], [800, 540], Math.floor(T * 9) + k, NP.you, 3, iu); bolt(c, [1360, 520 + k * 40], [1120, 540], Math.floor(T * 9) + k + 4, NP.b, 3, iu); }
    if (gu > 0) { G(c, 420, 340, 160, col(NP.you), .25 * gu); G(c, 1500, 340, 160, col(NP.b), .25 * gu); }
  }, ['impossible', 'lying', 'stupid', 'guess'], .04],
]);
seq('e13_3', [
  [null, (c, t, T, K) => { // the model can be retrained
    const ru = uu(t, K[0] - .8, 2.4, EZ.io); netN(c, 960, 520, 2.2, T, NP.b, .5 + .5 * ru, 9, 26, true); G(c, 960, 520, 340 * ru, col(NP.b), .12 * ru);
  }, ['retrained'], .04],
  [['a', 0], (c, t, T, K) => { // a radiologist sees a tumour in a scan that looks like fog to you
    fogPanel(c, 960, 480, 620, 440, T, uu(t, K[0] - .3, .8), 1); rig(c, 400, 880, 300, { ...PZ.point, fac: 1 }, NP.c); const fu = uu(t, K[1] - .3, .5); rig(c, 1520, 880, 300, { ...PZ.shrug, fac: -1 }, NP.you, { a: fu }); if (fu > 0) qN(c, 1520, 480, 60, fu);
  }, ['tumour', 'fog'], .04],
  [['a', 3], (c, t, T, K) => { // a musician hears four instruments where you hear one sound
    const su = uu(t, K[0] - .3, 1.0, EZ.io), F = [[.035, 40, NP.c], [.06, 30, NP.b], [.09, 22, NP.a], [.017, 50, NP.d]]; for (let k = 0; k < 4; k++) { const [f, A, c0] = F[k], P0 = []; for (let x = 300; x <= 1620; x += 6) { const y0 = lerp(500, 260 + k * 140, su); let y = y0; if (su < 1) { let s = 0; for (const [ff, AA] of F) s += Math.sin(x * ff + T * 3) * AA * .5; y += s * (1 - su); } y += Math.sin(x * f + T * 3) * A * su; P0.push([x, y]); } nl(c, P0, su > .02 ? c0 : '255,255,255', 4, su > .02 ? 1 : .9); }
    const ou = uu(t, K[1] - .3, .6); if (ou > 0) { const P0 = []; for (let x = 420; x <= 1500; x += 6) { let s = 0; for (const [ff, AA] of F) s += Math.sin(x * ff + T * 3) * AA * .25; P0.push([x, 880 + s]); } nl(c, P0, WHT, 3, ou * .8); G(c, 340, 880, 50, col(NP.you), ou); G(c, 340, 880, 14, '255,245,220', ou); }
  }, ['four', 'one'], .04],
  [['same', 0], (c, t, T, K) => { // same eyes, same ears, better predictions
    headT(c, 540, 760, 2.6, col(NP.e), 5, 1); headT(c, 1380, 760, 2.6, col(NP.e), 5, 1, -1); const eu = uu(t, .1, .4); eyeN(c, 745, 690, .3, T, { a: eu }); eyeN(c, 1175, 690, .3, T, { a: eu }); const au = uu(t, K[0] - .3, .4); earN(c, 560, 760, .25, au, NP.a); earN(c, 1360, 760, .25, au, NP.a);
    const bu = uu(t, K[1] - .3, 1.0); netN(c, 560, 520, .5, T, NP.b, .5, 4, 10, false); netN(c, 1360, 520, .5, T, NP.b, .5 + .5 * bu, 4, 10 + Math.round(12 * bu), true); G(c, 1360, 520, 160 * bu, col(NP.b), .25 * bu);
  }, [['same', 1], 'better'], .04],
  ['what', (c, t, T, K) => { // what you practise noticing, you start to actually see
    constel(c, 960, 420, 2.2, uu(t, K[0] - .3, K[1] - K[0] + .3, EZ.io), T, 1); const ph = t * .5; nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const x = 960 + Math.sin(ph) * 520; rig(c, x, 880, 220, walkP(t * 5, { fac: Math.cos(ph) > 0 ? 1 : -1 }), NP.you);
    const su = uu(t, K[1] - .3, .8); if (su > 0) G(c, 960, 420, 500, col(NP.c), .12 * su);
  }, ['noticing', 'see'], .04],
]);
seq('e13_4', [
  [null, (c, t, T, K) => { // you'll never step outside the picture and compare it with the real thing. nobody can.
    const nu = uu(t, K[2] - .3, 1.4, EZ.io), zs = lerp(1, .42, nu); c.save(); c.translate(960, 540); c.scale(zs, zs); c.translate(-960, -540); const ex = uu(t, K[0] - .6, 2.2, EZ.io); const wx = lerp(860, 1180, ex); box(c, 960 + (wx - 860) / 2, 540, 760 + (wx - 860) * 1.2, 560, NP.you, 6, 1); rig(c, wx, 760, 300, ex > 0 && ex < 1 ? walkP(ex * 14) : PZ.stand, NP.you);
    const cu = uu(t, K[1] - .3, .8); if (cu > 0) { treeN(c, 1640, 800, .5, T, NP.c, cu * .45 * (1 - nu), 3, 5); qN(c, 1640, 480, 50, cu * (1 - nu)); }
    if (nu > 0) for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) { if (!i && !j) continue; const x = 960 + i * 900, y = 540 + j * 700; box(c, x, y, 760, 560, NP.e, 6, nu); rig(c, x - 60 + 40 * Math.sin(T + i), y + 220, 300, PZ.stand, [NP.c, NP.b, NP.a][(i + j + 6) % 3], { a: nu, glow: .4 }); } c.restore();
  }, ['outside', 'compare', 'nobody'], .04],
  ['but', (c, t, T, K) => { // but you can hold it a little more loosely
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const lu = uu(t, K[0] - .8, 1.6, EZ.io); const J = rig(c, 820, 880, 420, mixV({ ...PZ.standS, fac: 1, sr: 1.35, er: .35, sl: 1.25, el: .45 }, { ...PZ.standS, fac: 1, sr: .95, er: .5, sl: .85, el: .6 }, lu), NP.you); const hx = J.hR[0] + 90, hy = J.hR[1] - 80 - 50 * lu + 10 * Math.sin(T * 1.2);
    sph2(c, hx, hy, 80, T, NP.c, 1); G(c, hx, hy, 160, col(NP.c), .15 + .15 * lu);
  }, ['loosely'], .04],
  [['and', 1], (c, t, T, K) => { // and you can keep checking it against the world
    eyeN(c, 520, 520, .9, T); sph2(c, 1400, 520, 140, T, NP.c, 1); const U = cr([[640, 460], [960, 340], [1260, 460]], 12), D = cr([[1260, 600], [960, 720], [640, 600]], 12); nl(c, U, NP.e, 3, .5); nl(c, D, NP.e, 3, .5); const cu = uu(t, K[0] - .3, .4);
    if (cu > 0) { comet(c, U, (t * .7) % 1, .16, NP.you, 5, cu); comet(c, D, (t * .7 + .5) % 1, .16, NP.c, 5, cu); } const wu = uu(t, K[1] - .3, .6); G(c, 1400, 520, 260, col(NP.c), .2 * wu);
  }, ['checking', 'world'], .04],
  ["that's", (c, t, T, K) => { // that's all your brain was ever doing anyway
    brainN(c, 960, 520, .9, T, 1, NP.b, .5); for (let k = 0; k < 3; k++) { const L = cpts(960, 520, 260 + k * 70, 80, 180 + k * 50); comet(c, L, (t * (.25 - k * .05) + k * .3) % 1, .2, [NP.c, NP.you, NP.b][k], 4, .9); }
  }, ['anyway'], .04],
  ['this', (c, t, T, K) => { // this is your best guess. make it a good one.
    const op = uu(t, .2, 1.4, EZ.io); eyeN(c, 960, 500, 2.4, T, { open: op, pupil: .3 }); const gu = uu(t, K[0] - .4, .8); c.save(); c.beginPath(); c.arc(960, 500, 120 * op, 0, TAU); c.clip(); sph2(c, 960, 500, 70, T, NP.c, gu); c.restore();
    const mu = uu(t, K[1] - .3, .6); G(c, 960, 500, 140 * mu, col(NP.you), .4 * mu); const bu = uu(t, K[2] - .2, 1.6, EZ.o); G(c, 960, 500, 700 * bu, col(NP.you), .18 * bu * (1 - uu(t, K[2] + 2.5, 2))); if (bu > 0) shock(c, t, K[2], 960, 500, NP.you, 700, 1.4, .6);
  }, ['guess', 'make', 'good'], .03],
]);
