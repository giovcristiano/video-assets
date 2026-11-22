// VIDEO 5 NEON 2 — Time Doesn't Actually Exist. World: spacetime (light cones, the block, now-slices, clocks, worldlines).
// ---------------- V5 devices (prefix tm, unique across the page) ----------------
function tmCone(c, x, y, r, T, a = 1, c0 = NP.a, past = true) { use('tmCone'); if (a <= 0) return; const ry = r * .22;
  nl(c, [[x - r, y - r], [x, y], [x + r, y - r]], c0, 4, a); nl(c, cpts(x, y - r, r, 60, ry), c0, 3, a);
  if (past) { nl(c, [[x - r, y + r], [x, y], [x + r, y + r]], c0, 3, a * .6); nl(c, cpts(x, y + r, r, 60, ry), c0, 2, a * .5); }
  for (let k = 0; k < 3; k++) { const ph = (T * .25 + k / 3) % 1; nl(c, cpts(x, y - r * ph, r * ph + 1, 40, ry * ph + 1), c0, 2, a * .5 * (1 - ph)); }
  G(c, x, y, 40, col(NP.c), a); G(c, x, y, 10, WHT, a); }
function tmAxes(c, x, y, w, h, a = 1, labs = true) { use('tmAxes'); if (a <= 0) return; arrowN(c, [x - w / 2, y], [x + w / 2, y], NP.e, 3, a, 16); arrowN(c, [x, y + h * .12], [x, y - h], NP.e, 3, a, 16); if (labs) { lab(c, 'SPACE', x + w / 2 - 60, y + 40, 24, a * .8, 's'); lab(c, 'TIME', x - 60, y - h + 10, 24, a * .8, 's'); } }
function tmNow(c, cx, cy, w, tilt, c0 = NP.c, a = 1) { use('tmNow'); if (a <= 0) return; const A = [cx - w / 2, cy + tilt * w / 2], B = [cx + w / 2, cy - tilt * w / 2]; nl(c, [A, B], c0, 4, a); lit(c, () => { c.globalAlpha = a * .12; c.fillStyle = `rgba(${col(c0)},1)`; c.beginPath(); c.moveTo(A[0], A[1] - 18); c.lineTo(B[0], B[1] - 18); c.lineTo(B[0], B[1] + 18); c.lineTo(A[0], A[1] + 18); c.closePath(); c.fill(); }); }
function tmClock(c, x, y, r, T, rate = 1, a = 1, c0 = NP.a) { use('tmClock'); if (a <= 0) return; nl(c, cpts(x, y, r, 72), c0, 5, a); for (let k = 0; k < 12; k++) { const an = k * TAU / 12, r0 = k % 3 ? r * .86 : r * .78; nl(c, [[x + Math.cos(an) * r0, y + Math.sin(an) * r0], [x + Math.cos(an) * r * .95, y + Math.sin(an) * r * .95]], c0, k % 3 ? 2 : 4, a); }
  const h = T * rate * .05 - Math.PI / 2, m = T * rate * .6 - Math.PI / 2, s = T * rate * 3 - Math.PI / 2; nl(c, [[x, y], [x + Math.cos(h) * r * .5, y + Math.sin(h) * r * .5]], c0, 6, a); nl(c, [[x, y], [x + Math.cos(m) * r * .78, y + Math.sin(m) * r * .78]], c0, 4, a); nl(c, [[x, y], [x + Math.cos(s) * r * .85, y + Math.sin(s) * r * .85]], NP.c, 2, a); G(c, x, y, 14, col(NP.c), a); }
function tmPlane(c, x, y, s, ang, a = 1, c0 = NP.a) { use('tmPlane'); if (a <= 0) return; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); nl(c, [[-80, 0], [70, 0], [90, 4], [70, 10], [-80, 8], [-80, 0]], c0, 4, a); nl(c, [[-5, 4], [-35, 55], [-15, 55], [25, 6]], c0, 4, a); nl(c, [[-5, 2], [-30, -45], [-12, -45], [25, 2]], c0, 3, a * .7); nl(c, [[-70, 2], [-88, -30], [-76, -30], [-58, 2]], c0, 3, a); c.restore(); }
function tmSat(c, x, y, s, a = 1, c0 = NP.a, an = 0) { use('tmSat'); if (a <= 0) return; c.save(); c.translate(x, y); c.rotate(an); box(c, 0, 0, 40 * s, 40 * s, c0, 4, a); for (const sg of [-1, 1]) { nl(c, [[sg * 20 * s, 0], [sg * 40 * s, 0]], c0, 3, a); box(c, sg * 85 * s, 0, 90 * s, 34 * s, NP.e, 3, a); for (let k = -1; k <= 1; k++) nl(c, [[sg * 85 * s + k * 22 * s, -17 * s], [sg * 85 * s + k * 22 * s, 17 * s]], NP.e, 2, a * .7); } c.restore(); }
function tmAtoms(c, x, y, w, h, T, a = 1, n = 7, rateSpread = .35) { use('tmAtoms'); if (a <= 0) return; for (let k = 0; k < n; k++) { const yy = y - h / 2 + k * h / (n - 1), rate = 1 + rateSpread * (1 - k / (n - 1)) * 2, ph = (T * 2.2 * rate + k * .13) % 1, cc = k < n / 2 ? NP.c : NP.a;
  nl(c, cpts(x, yy, w / 2, 50, 14), cc, 2, a * (.35 + .4 * (1 - ph))); for (let j = 0; j < 9; j++) { const an = j * TAU / 9 + T * .3 * (k % 2 ? 1 : -1); G(c, x + Math.cos(an) * w * .42, yy + Math.sin(an) * 10, 7, col(cc), a * .8); } if (ph < .15) G(c, x + w / 2 + 40, yy, 16, col(cc), a * (1 - ph / .15)); } }
function tmShips(c, x, y, s, a = 1, c0 = NP.b) { use('tmShips'); if (a <= 0) return; for (let k = 0; k < 3; k++) { const xx = x + k * 50 * s, yy = y + (k % 2) * 30 * s; nl(c, [[xx - 20 * s, yy + 10 * s], [xx + 24 * s, yy], [xx - 20 * s, yy - 10 * s], [xx - 12 * s, yy], [xx - 20 * s, yy + 10 * s]], c0, 3, a); G(c, xx - 22 * s, yy, 14 * s, col(NP.c), a * .7); } }
function tmBlock(c, C, T, o = {}) { use('tmBlock'); const { a = 1, n = 8, now = -1, wl = 1, W = 700, H = 900, D = 500, tilt = 0, c0 = NP.a, fill = 0 } = o; if (a <= 0) return;
  box3(c, C, [0, 0, 0], [W, H, D], c0, 3, a);
  for (let k = 0; k <= n; k++) { const y = -H / 2 + k * H / n, on = Math.abs(k - now) < .5, P = [[-W / 2, y - tilt * W / 2, -D / 2], [W / 2, y + tilt * W / 2, -D / 2], [W / 2, y + tilt * W / 2, D / 2], [-W / 2, y - tilt * W / 2, D / 2], [-W / 2, y - tilt * W / 2, -D / 2]]; nl3(c, C, P, on ? NP.c : NP.e, on ? 4 : 2, a * (on ? 1 : .45)); if (on && fill) fill3(c, C, P.slice(0, 4), col(NP.c), .08 * a); }
  if (wl > 0) { const P = []; for (let j = 0; j <= 60; j++) { const u = j / 60; P.push([90 * Math.sin(u * 7 + 1), -H / 2 + u * H, 60 * Math.cos(u * 5)]); } nl3(c, C, P, NP.you, 4, a * wl); } }
function tmStrip(c, x, y, fw, fh, n, a, fn, c0 = NP.a) { use('tmStrip'); if (a <= 0) return; const W0 = fw + 60, H0 = n * (fh + 20); box(c, x, y, W0, H0 + 20, c0, 3, a); for (let k = 0; k < n; k++) { const yy = y - H0 / 2 + (fh + 20) * (k + .5); box(c, x, yy, fw, fh, c0, 3, a); for (const sg of [-1, 1]) { box(c, x + sg * (fw / 2 + 15), yy - fh / 4, 10, 14, c0, 2, a * .6); box(c, x + sg * (fw / 2 + 15), yy + fh / 4, 10, 14, c0, 2, a * .6); } c.save(); c.beginPath(); c.rect(x - fw / 2, yy - fh / 2, fw, fh); c.clip(); fn(x, yy, k); c.restore(); } }
function tmEgg(c, x, y, s, br, a = 1) { use('tmEgg'); if (a <= 0) return; if (br < .02) { nl(c, cr([[x, y - 70 * s], [x + 48 * s, y - 20 * s], [x + 44 * s, y + 40 * s], [x, y + 62 * s], [x - 44 * s, y + 40 * s], [x - 48 * s, y - 20 * s], [x, y - 70 * s]], 6), WHT, 4, a); return; }
  const d = 50 * s * br; nl(c, [[x - 44 * s - d, y + 40 * s], [x - 48 * s - d, y - 20 * s], [x - d, y - 70 * s + d * .3], [x - 15 * s - d, y - 10 * s], [x - 4 * s - d, y + 20 * s], [x - 30 * s - d, y + 55 * s], [x - 44 * s - d, y + 40 * s]], WHT, 4, a); nl(c, [[x + 44 * s + d, y + 40 * s], [x + 48 * s + d, y - 20 * s], [x + d, y - 70 * s + d * .3], [x + 10 * s + d, y], [x + 4 * s + d, y + 30 * s], [x + 30 * s + d, y + 55 * s], [x + 44 * s + d, y + 40 * s]], WHT, 4, a); G(c, x, y + 70 * s + 30 * s * br, 40 * s * br, col(NP.c), a); nl(c, cpts(x, y + 80 * s + 20 * s * br, 70 * s * br + 1, 40, 14 * s * br + 1), NP.c, 3, a * br); }
function tmGlass(c, x, y, s, melt, T, a = 1) { use('tmGlass'); if (a <= 0) return; nl(c, [[x - 70 * s, y - 120 * s], [x - 55 * s, y + 100 * s], [x + 55 * s, y + 100 * s], [x + 70 * s, y - 120 * s]], NP.a, 4, a); const wl = y + 100 * s - (90 + 40 * melt) * s; nl(c, [[x - 62 * s, wl], [x + 62 * s, wl]], NP.a, 2, a * .6); const cs = 60 * s * (1 - .85 * melt); if (cs > 4) { c.save(); c.translate(x, wl - cs * .2 + 4 * Math.sin(T * 2)); c.rotate(.2); box(c, 0, 0, cs, cs, WHT, 3, a); c.restore(); } }
function tmCup(c, x, y, s, mix, T, a = 1) { use('tmCup'); if (a <= 0) return; nl(c, [[x - 90 * s, y - 70 * s], [x - 75 * s, y + 80 * s], [x + 75 * s, y + 80 * s], [x + 90 * s, y - 70 * s]], NP.a, 4, a); nl(c, cpts(x + 110 * s, y, 30 * s, 30).slice(8, 24), NP.a, 4, a); const R = rng(11); for (let k = 0; k < 60; k++) { const cl0 = k < 30, x0 = x + (cl0 ? -45 : 45) * s + (R() - .5) * 60 * s, y0 = y + (R() - .5) * 110 * s, x1 = x + (R() - .5) * 140 * s, y1 = y + (R() - .5) * 120 * s; G(c, lerp(x0, x1, mix) + 3 * Math.sin(T * 2 + k), lerp(y0, y1, mix), 7 * s, cl0 ? '255,240,220' : '150,90,60', a * .9); } }
function tmBalls(c, x0, x1, y, u, a = 1) { use('tmBalls'); if (a <= 0) return; const m = (x0 + x1) / 2, d = u < .5 ? 1 - u * 2 : (u - .5) * 2, xa = m - 40 - d * (m - x0), xb = m + 40 + d * (x1 - m); for (const [xx, cc] of [[xa, NP.c], [xb, NP.a]]) { nl(c, cpts(xx, y, 40, 40), cc, 4, a); G(c, xx, y, 50, col(cc), .3 * a); } if (Math.abs(u - .5) < .04) shock(c, u, .5, m, y, WHT, 80, .08, a); }
function tmDino(c, x, y, s, a = 1, c0 = NP.a) { use('tmDino'); if (a <= 0) return; nl(c, cr([[x - 160 * s, y - 20 * s], [x - 90 * s, y - 80 * s], [x + 20 * s, y - 90 * s], [x + 90 * s, y - 60 * s], [x + 120 * s, y - 150 * s], [x + 150 * s, y - 230 * s], [x + 185 * s, y - 235 * s], [x + 165 * s, y - 210 * s], [x + 140 * s, y - 140 * s], [x + 110 * s, y - 30 * s], [x - 20 * s, y - 10 * s], [x - 160 * s, y - 20 * s]], 6), c0, 4, a); for (const lx of [-70, -30, 40, 80]) nl(c, [[x + lx * s, y - 25 * s], [x + lx * s, y + 40 * s]], c0, 5, a); }
function tmPhotons(c, A, B, T, a = 1, cA = NP.c, cB = NP.b) { use('tmPhotons'); if (a <= 0) return; const P0 = []; for (let k = 0; k <= 60; k++) { const u = k / 60; P0.push([lerp(A[0], B[0], u), lerp(A[1], B[1], u) + 14 * Math.sin(u * 22 - T * 6) * Math.sin(Math.PI * u)]); } nl(c, P0, NP.d, 2, a * .7); for (const [p, cc] of [[A, cA], [B, cB]]) { G(c, p[0], p[1], 60, col(cc), a); G(c, p[0], p[1], 14, WHT, a); nl(c, cpts(p[0], p[1], 34 + 4 * Math.sin(T * 5), 40), cc, 3, a); } }
function tmCrystal(c, x, y, s, u, T, a = 1) { use('tmCrystal'); if (a <= 0) return; const rows = 7; for (let j = 0; j < rows; j++) for (let i = -4; i <= 4; i++) { const k = j * 9 + i + 4, v = cl(u * rows - j + (Math.abs(i) * .08)), cx = x + i * 52 * s + (j % 2) * 26 * s, cy = y - j * 45 * s; if (v <= 0) continue; const P0 = []; for (let m = 0; m <= 6; m++) { const an = m * TAU / 6 + Math.PI / 6; P0.push([cx + Math.cos(an) * 26 * s * v, cy + Math.sin(an) * 26 * s * v]); } nl(c, P0, j >= Math.floor(u * rows) - 1 ? NP.c : NP.a, 2, a * (.5 + .5 * v)); } }
function tmLetter(c, x, y, s, a = 1, rot = 0) { use('tmLetter'); pageN(c, x, y, 260 * s, 340 * s, NP.c, a, 1, rot); }
function tmPodium(c, x, y, s, a = 1) { use('tmPodium'); nl(c, [[x - 70 * s, y], [x - 55 * s, y - 120 * s], [x + 55 * s, y - 120 * s], [x + 70 * s, y], [x - 70 * s, y]], NP.e, 4, a); nl(c, [[x - 80 * s, y - 125 * s], [x + 80 * s, y - 125 * s]], NP.e, 4, a); }
function tmWorld(c, x, y, s, T, a = 1) { use('tmWorld'); planetN(c, x, y, 70 * s, T, NP.a, a, 4); }

function tmHouse(c, x, y, s, a = 1, c0 = NP.a) { use('tmHouse'); nl(c, [[x - 80 * s, y], [x - 80 * s, y - 90 * s], [x, y - 150 * s], [x + 80 * s, y - 90 * s], [x + 80 * s, y], [x - 80 * s, y]], c0, 4, a); box(c, x, y - 35 * s, 34 * s, 70 * s, c0, 3, a); }

// ---------------- card + title ----------------
function cardV5(it) { return (c, t, T) => { use('cardV5'); const n = it.n, ou = uu(t, .05, .8, EZ.o), su = uu(t, .45, .6);
  const r = lerp(60, 170, ou); tmCone(c, 960, 440, r, T, ou, NP.a);
  for (let k = 0; k < 4; k++) { const ph = (t * .35 + k / 4) % 1, yy = lerp(640, 230, ph), w = Math.abs(yy - 440) * 2 + 60; tmNow(c, 960, yy, Math.min(w, 520), 0, NP.e, .25 * ou * Math.sin(Math.PI * ph)); }
  if (su > 0) { call(c, [[ROMN[n], ...AC]], 960, 330, 84, su); G(c, 960, 320, 200, col(NP.c), .12 * su); }
  for (const s of [-1, 1]) don(c, [[960 + s * 220, 650], [960 + s * 460, 660], [960 + s * 760, 690]], uu(t, .3, 1.0), NP.e, 3, .6);
  call(c, [[it.title.toUpperCase(), WT]], 960, 770, it.title.length > 22 ? 92 : 118, apg(T, it.t0 + .55, .4)); typeLab(c, it.line, 960, 862, 52, (t - 1.0) * 1.6, 's', .95); }; }
for (const it of LTL.items) if (it.kind === 'card') SH.push({ t0: it.t0, fn: cardV5(it), push: .04, id: it.id });
SH.push({ t0: IT.title.t0, push: .05, id: 'title', fn: (c, t, T) => { // the block of spacetime, a gold life threading it, a now-slice sweeping up
  const C = orbit([0, 430, 0], .5 + t * .12, .26, 2700, 1000); const nw = (t * .9) % 8; tmBlock(c, C, T, { a: uu(t, 0, .8), now: Math.floor(nw), wl: uu(t, .3, 1.2), fill: 1, W: 900, H: 820, D: 600, n: 8 });
  call(c, [["TIME DOESN'T", WT]], 960, 250, 100, apg(T, IT.title.t0 + .15, .4)); call(c, [['ACTUALLY EXIST', ...AC]], 960, 400, 140, apg(T, IT.title.t0 + .35, .4)); call(c, [['(NO, SERIOUSLY)', WT]], 960, 490, 56, apg(T, IT.title.t0 + .9, .5)); } });

// ---------------- COLD OPEN ----------------
seq('t0_1', [
  [null, (c, t, T, K) => { // right now feels like the most real thing there is: this moment, this sentence, this exact second
    nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5); rig(c, 960, 860, 360, PZ.standS, NP.you, { glow: 1 + .3 * Math.sin(T * 3) }); for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; nl(c, cpts(960, 680, 120 + ph * 520, 80, (120 + ph * 520) * .3), NP.c, 3, .5 * (1 - ph) * uu(t, K[0] - .5, .6)); }
    ['moment', 'sentence', 'second'].forEach((wd, k) => { const u = uu(t, K[k + 1] - .3, .4, EZ.back); if (u <= 0) return; const x = 620 + k * 340; tmClock(c, x, 300, 56 * u, T * (k + 1), 2, u, k === 2 ? NP.c : NP.a); });
  }, ['real', 'moment', 'sentence', 'second'], .03],
  [['the', 1], (c, t, T, K) => { // the past is gone, the future hasn't happened yet; you're on the thin edge, moving forward
    const mu = uu(t, K[3] - 1.5, 6, EZ.lin), ex = lerp(860, 1060, mu), pu = uu(t, K[0] - .4, .7), fu = uu(t, K[1] - .4, .7), eu = uu(t, K[2] - .5, .5); nl(c, [[200, 820], [1720, 820]], NP.e, 3, .5);
    for (let k = 1; k <= 4; k++) { const x = ex - k * 150; rig(c, x, 820, 220, walkP(t * 3 - k * .35), NP.e, { a: pu * .42 * (1 - k / 5) }); } // where you were: fading afterimages
    c.save(); c.setLineDash([7, 11]); for (let k = 1; k <= 3; k++) { const x = ex + k * 165; rig(c, x, 820, 220, walkP(t * 3 + k * .35), NP.d, { a: fu * .3 * (1 - k / 4.5) }); } c.restore(); // where you might be: not drawn in yet
    nl(c, [[ex, 290], [ex, 830]], NP.c, 5, .45 + .55 * eu); G(c, ex, 560, 140 + 40 * eu, col(NP.c), .1 + .15 * eu); rig(c, ex, 820, 220, mu > 0 ? walkP(t * 3) : PZ.standS, NP.you, { glow: 1 + .4 * eu });
    note(c, 'PAST', 480, 380, { size: 30, u: (t - K[0] + .3) * 1.4 }); note(c, 'FUTURE', 1440, 380, { size: 30, k: 'p', u: (t - K[1] + .3) * 1.4 });
  }, ['past', 'future', 'edge', 'forward'], .03],
]);
seq('t0_2', [
  [null, (c, t, T, K) => { // physics has a problem with almost every word: no experiment finds a universal now
    const pu = uu(t, K[0] - .4, .5); tmNow(c, 960, 520, 1300, 0, NP.c, 1 - .7 * uu(t, K[2] - .3, .6)); note(c, 'NOW', 960, 470, { size: 44, k: 'g', u: (t - .2) * 1.3 }); if (pu > 0) { nl(c, [[800, 430], [860, 520], [820, 560], [900, 640]], NRED, 4, pu); nl(c, [[1120, 420], [1080, 500], [1130, 540], [1090, 620]], NRED, 4, pu); }
    const eu = uu(t, K[1] - .5, .6); if (eu > 0) { flaskN(c, 520, 820, .8, T, eu, NP.a); const sx = 520 + 900 * ((t * .25) % 1); nl(c, [[520, 700], [sx, 520]], NP.a, 2, eu * .6); geigerN(c, 1400, 760, .8, 0, eu); } const xu = uu(t, K[2] + .2, .4, EZ.back); if (xu > 0) qN(c, 1400, 600, 50 * xu, xu);
  }, ['problem', 'experiment', 'universal'], .03],
  ['our', (c, t, T, K) => { // our best theory of space and time treats past and future as just as real as this moment
    const C = orbit([0, 0, 0], -.4 + t * .1, .25, 2200, 1000); const ru = uu(t, K[1] - .6, 2.5, EZ.io); tmBlock(c, C, T, { a: uu(t, K[0] - .5, .8), now: 4, wl: 1, fill: 1, W: 800, H: 900, D: 500, n: 8 });
    for (let k = 0; k <= 8; k++) { if (k === 4) continue; const b = bb3(C, [0, -450 + k * 112.5, 0]); if (b) G(c, b.x, b.y, 60 * b.s * 3, col(k < 4 ? NP.e : NP.d), .25 * ru); }
  }, ['theory', 'past', 'future', 'moment'], .03],
  [['and', 2], (c, t, T, K) => { // write down an equation for the whole universe: the letter for time quietly disappears
    chalkboard(c, 960, 520, 1100, 520, uu(t, 0, .5)); const eu = uu(t, K[0] - .4, .8); lab(c, 'Ĥ', 700, 560, 110, eu, 'w'); lab(c, 'Ψ', 820, 560, 110, eu, 'w'); lab(c, '= 0', 1180, 560, 110, eu, 'w');
    const du = uu(t, K[2] - .2, 2.2, EZ.o); const tx = lerp(1000, 1260, du), ty = lerp(560, 300, du); lab(c, 't', tx, ty, 120, eu * (1 - du), 'g'); if (du > 0) for (let k = 0; k < 14; k++) { const R = rng(k + 3); G(c, tx + (R() - .5) * 160 * du, ty - 40 + (R() - .5) * 160 * du, 6, col(NP.c), (1 - du) * .8); }
    const uu2 = uu(t, K[1] - .4, .6); if (uu2 > 0) sph2(c, 1500, 330, 70, T, NP.a, uu2);
  }, ['equation', 'universe', 'letter', 'disappears'], .03],
]);
seq('t0_3', [
  [null, (c, t, T, K) => { // in this video: clocks that disagree, Einstein's illusion, the equation with no time, two particles, and the part most get wrong
    const P = [[440, 470], [800, 470], [1160, 470], [1520, 470], [960, 760]]; const F = [(x, y, a) => { tmClock(c, x - 60, y, 54, T, 1, a); tmClock(c, x + 60, y, 54, T, 1.6, a, NP.b); }, (x, y, a) => tmLetter(c, x, y, .55, a, -.06), (x, y, a) => { lab(c, 'ĤΨ = 0', x, y + 16, 54, a, 'w'); }, (x, y, a) => tmPhotons(c, [x - 70, y], [x + 70, y], T, a), (x, y, a) => { warnN(c, x, y, 1.0, a, NRED); }];
    F.forEach((f, k) => { const u = uu(t, K[k] - .4, .5, EZ.back); if (u <= 0) return; box(c, P[k][0], P[k][1], 300, 230, k === 4 ? NRED : NP.e, 3, u * .8); f(P[k][0], P[k][1], u); });
  }, ['clocks', 'illusion', 'equation', 'particles', 'wrong'], .03],
  ["let's", (c, t, T, K) => { // let's get into it: a door of light opens and you walk through
    use('doorN'); nl(c, [[200, 860], [1720, 860]], NP.e, 3, .5); const op = uu(t, 0, .9, EZ.io), wu = uu(t, K[0] - .6, 1.6, EZ.i); lightFloor(c, 960, 860, 260 * op, op); doorN(c, 960, 860, op, true, 1.5, 1);
    rig(c, lerp(620, 960, wu), 860, 300 * (1 - .35 * wu), walkP(t * 3), NP.you, { glow: 1, a: 1 - .8 * cl((wu - .7) / .3) }); G(c, 960, 640, 300 * op, col(NP.c), .2 * op);
  }, ['into'], .04],
]);

// ---------------- I. THE FEELING ----------------
seq('t1_1', [
  [null, (c, t, T, K) => { // about sixteen hundred years ago, Augustine of Hippo wrote the most honest sentence about time
    nl(c, [[260, 860], [1660, 860]], NP.e, 3, .5); deskScene(c, 860, 860, 1.25, T, { pose: PZ.writeS, mon: false, c0: NP.d, a: uu(t, .1, .6) }); const qu = uu(t, K[1] - .4, .6); if (qu > 0) { pageN(c, 1030, 690, 170, 26, NP.c, qu, 0, 0); for (let k = 0; k < 3; k++) nl(c, [[960, 676 + k * 9], [960 + 130 * cl(qu * 3 - k), 676 + k * 9]], NP.c, 2, qu * .8); }
    const fl = .8 + .2 * Math.sin(T * 9); G(c, 1047, 547, 70 * fl, col(NP.c), .3); note(c, 'AUGUSTINE', 960, 300, { size: 36, k: 'g', u: (t - K[0] + .3) * 1.3 });
  }, ['augustine', 'sentence'], .03],
  ['what', (c, t, T, K) => { // what then is time? if no one asks me, I know; if I wish to explain it, I know not
    nl(c, [[260, 860], [1660, 860]], NP.e, 3, .5); const ku = uu(t, K[1] - .3, .5), eu = uu(t, K[2] - .3, .6), nu = uu(t, K[3] - .3, .6); rig(c, 660, 860, 330, nu > 0 ? { ...PZ.shrug, fac: 1 } : (ku > 0 ? { ...PZ.cheer, fac: 1 } : PZ.standS), NP.d);
    const qx = 1240, qy = 460; nl(c, cpts(qx, qy, 150, 72), NP.a, 4, uu(t, 0, .5)); for (let k = 0; k < 12; k++) { const an = k * TAU / 12; nl(c, [[qx + Math.cos(an) * 130, qy + Math.sin(an) * 130], [qx + Math.cos(an) * 145, qy + Math.sin(an) * 145]], NP.a, 2, .7); }
    const hand = kf(t, [[0, -1.57], [K[1], -1.57 + TAU * 1.2, EZ.io], [K[2], -1.57 + TAU * 1.2], [K[3] + 1, -1.57 + TAU * 3.4, EZ.i]]); nl(c, [[qx, qy], [qx + Math.cos(hand) * 110, qy + Math.sin(hand) * 110]], NP.c, 5, 1); if (nu > 0) qN(c, qx, qy, 90 * nu, nu);
    if (eu > 0) thinkBub(c, 900, 420, 80 * eu, NP.d, eu * (1 - nu * .6), () => { for (let k = 0; k < 5; k++) G(c, 860 + k * 20, 420 + 10 * Math.sin(T * 4 + k), 8, col(NP.d), 1); });
  }, ['what', ['know', 0], 'explain', ['know', 1]], .03],
]);
seq('t1_2', [
  [null, (c, t, T, K) => { // it flows; it carries you from breakfast to bedtime whether you like it or not
    const bank = (y0, s) => { const P0 = []; for (let x = 200; x <= 1720; x += 10) P0.push([x, y0 + 18 * Math.sin(x * .007 + s)]); return P0; }; nl(c, bank(420, 1), NP.e, 3, .7); nl(c, bank(760, 3), NP.e, 3, .7); const fu = uu(t, K[0] - .5, .6);
    for (let k = 0; k < 18; k++) { const y = 450 + (k % 9) * 37, ph = (t * .32 + k * .23) % 1; nl(c, [[200 + ph * 1520, y], [300 + ph * 1520, y + 4 * Math.sin(T * 2 + k)]], k % 3 ? NP.a : NP.e, 3, .9 * fu * Math.sin(Math.PI * ph)); } flowP(c, cr([[200, 590], [960, 600], [1720, 590]], 6), T, 14, NP.a, .12, 7, .7 * fu);
    const bx = 400 + ((t * 60) % 1100); const bu = uu(t, K[1] - .4, .5); if (bu > 0) tableN(c, bx - 300, 620, .5, NP.c, bu * cl((bx - 300 - 200) / 200)); rig(c, 900 + 20 * Math.sin(t), 620 + 8 * Math.sin(T * 2), 150, { ...PZ.standS, tor: .05 * Math.sin(T * 2) }, NP.you); const mu = uu(t, K[2] - .4, .5); if (mu > 0) { bedN(c, 1300, 1500, 640, mu); moonN(c, 1560, 300, 40, mu); }
  }, ['flows', 'breakfast', 'bedtime'], .03],
  [['the', 0], (c, t, T, K) => { // the past is fixed, you can remember it but never change it; the future is open, you can change it but never remember it
    nl(c, [[960, 260], [960, 880]], NP.e, 2, .4); const fu = uu(t, K[0] - .4, .6); if (fu > 0) { for (let k = 0; k < 6; k++) box(c, 400 + (k % 3) * 150, 460 + Math.floor(k / 3) * 160, 120, 120, NP.e, 3, fu); padlockN(c, 600, 760, .4, 0, fu, NP.e); }
    const ru = uu(t, K[1] - .4, .6); if (ru > 0) { headT(c, 820, 640, 1, col(NP.you), 4, ru); G(c, 790, 560, 60, col(NP.c), .5 * ru); for (let k = 0; k < 3; k++) { const ph = (t * .6 + k / 3) % 1; G(c, lerp(560, 790, ph), lerp(520, 560, ph), 8, col(NP.c), ru * Math.sin(Math.PI * ph)); } }
    const ou = uu(t, K[2] - .4, .8); for (let k = -3; k <= 3; k++) { c.save(); c.setLineDash([8, 10]); don(c, cr([[1100, 600], [1300, 600 + k * 30], [1620, 600 + k * 90 + 20 * Math.sin(T + k)]], 6), ou, NP.d, 2, .7); c.restore(); }
    const cu = uu(t, K[3] - .4, .6); if (cu > 0) { rig(c, 1100, 860, 220, { ...PZ.reach, fac: 1 }, NP.you, { a: cu }); nl(c, cr([[1100, 600], [1300, 560], [1620, 380]], 6), NP.c, 4, cu); }
  }, ['fixed', ['remember', 0], 'open', ['change', 1]], .03],
  ['and', (c, t, T, K) => { // and now is the one moment that's actually happening
    for (let k = 0; k < 7; k++) { const x = 300 + k * 220, on = k === 3; box(c, x, 520, 170, 240, on ? NP.c : NP.e, on ? 5 : 2, on ? 1 : .25 + .1 * Math.sin(T + k)); } const hu = uu(t, K[1] - .5, .6); G(c, 960, 520, 200, col(NP.c), .2 + .2 * hu); rig(c, 960, 620, 160, PZ.cheer, NP.you, { glow: 1 + hu }); note(c, 'NOW', 960, 300, { size: 36, k: 'g', u: (t - K[0] + .2) * 1.5 });
  }, ['now', 'happening'], .04],
]);
seq('t1_3', [
  [null, (c, t, T, K) => { // that picture feels so obvious; it's just the way things are; keep it in your head
    const hu = uu(t, K[2] - .6, 1.2, EZ.io); const s = lerp(1, .35, hu), cx = lerp(960, 1000, hu), cy = lerp(520, 470, hu); c.save(); c.translate(cx, cy); c.scale(s, s); c.translate(-960, -520);
    box(c, 960, 520, 900, 420, NP.c, 5, 1); for (let k = 0; k < 6; k++) { const ph = (t * .3 + k / 6) % 1; nl(c, [[560 + ph * 800, 600], [600 + ph * 800, 600]], NP.a, 3, .7 * Math.sin(Math.PI * ph)); } nl(c, [[960, 340], [960, 700]], NP.c, 4, 1); rig(c, 960, 640, 120, PZ.standS, NP.you, { glow: .6 }); c.restore();
    const ou = uu(t, K[0] - .4, .5); if (ou > 0 && hu < .5) checkN(c, 1500, 300, .14 * ou, ou * (1 - hu * 2)); if (hu > 0) headT(c, 960, 820, 2.0, col(NP.you), 5, hu);
  }, ['obvious', 'way', 'head'], .03],
  ['because', (c, t, T, K) => { // over the next hundred years, physics took it apart piece by piece
    const R = rng(21), N = 12; for (let k = 0; k < N; k++) { const gx = k % 4, gy = Math.floor(k / 4), x = 660 + gx * 200, y = 400 + gy * 140, u = uu(t, K[1] - .6 + k * .25, 1.6, EZ.i), dx = (R() - .5) * 900 * u, dy = (R() - .3) * 600 * u; c.save(); c.translate(x + dx, y + dy); c.rotate((R() - .5) * 3 * u); box(c, 0, 0, 190, 130, k === 5 ? NP.c : NP.e, 3, 1 - u * .7); c.restore(); }
    const hu = uu(t, K[0] - .4, .6); if (hu > 0) { nl(c, [[460, 880], [1460, 880]], NP.e, 3, hu * .6); for (let k = 0; k <= 10; k++) nl(c, [[460 + k * 100, 870], [460 + k * 100, 890]], NP.e, 2, hu * .6); }
  }, ['hundred', 'apart', ['piece', 1]], .03],
]);

// ---------------- II. NEWTON'S RIVER ----------------
seq('t2_1', [
  [null, (c, t, T, K) => { // in 1687, Isaac Newton wrote it down officially
    nl(c, [[260, 860], [1660, 860]], NP.e, 3, .5); deskScene(c, 760, 860, 1.25, T, { pose: PZ.writeS, mon: false, c0: NP.a }); const bu = uu(t, K[2] - .6, .8, EZ.back); if (bu > 0) { bookV(c, 1290, 560, 1.5 * bu, bu, NP.c); G(c, 1290, 560, 200, col(NP.c), .2 * bu); }
    note(c, '1687', 960, 300, { size: 44, k: 'g', u: (t - K[0] + .2) * 1.4 }); note(c, 'NEWTON', 960, 360, { size: 30, u: (t - K[1] + .2) * 1.4 });
  }, ['1687', 'newton', 'officially'], .03],
  ['absolute', (c, t, T, K) => { // absolute, true and mathematical time flows equably, without relation to anything external
    const fu = uu(t, K[1] - .5, .6); nl(c, [[260, 540], [1660, 540]], NP.c, 4, uu(t, 0, .6)); for (let k = 0; k < 16; k++) { const x = 260 + ((k * 90 + t * 90) % 1400); nl(c, [[x, 520], [x, 560]], NP.c, 3, .8 * fu); }
    const xu = uu(t, K[2] - .5, .8); const objs = [[500, 330, (x, y, a) => planetN(c, x, y, 50, T, NP.a, a, 3)], [1400, 330, (x, y, a) => galaxyN(c, x, y, 70, T, a)], [800, 760, (x, y, a) => rig(c, x, y + 60, 120, walkP(T * 3), NP.b, { a })], [1200, 760, (x, y, a) => coin2(c, x, y, 40, T * 2, a)]]; objs.forEach(([x, y, f], k) => { f(x + 30 * Math.sin(T * .8 + k), y, .8); if (xu > 0) { c.save(); c.setLineDash([6, 10]); nl(c, [[x, y + (y < 540 ? 60 : -60)], [x, 540]], NRED, 2, xu * .7); c.restore(); crossN(c, x, (y + 540) / 2, 20 * xu, xu, 4); } });
  }, ['absolute', 'flows', 'external'], .03],
  ['one', (c, t, T, K) => { // one giant cosmic clock, ticking at the same rate everywhere
    const gu = uu(t, K[0] - .5, 1.0, EZ.back); tmClock(c, 960, 380, 160 * gu, T, 1, gu, NP.c); const eu = uu(t, K[2] - .8, 1.2); const L = [[420, 740, 40], [700, 790, 30], [1220, 790, 34], [1500, 740, 44]];
    L.forEach(([x, y, r], k) => { const u = cl(eu * 1.6 - k * .2); if (u <= 0) return; planetN(c, x, y + 60, r, T + k, NP.a, u, 3); tmClock(c, x, y - 30, 44, T, 1, u, NP.a); don(c, [[x, y - 74], [960, 540]], u, NP.e, 2, .4); });
  }, ['giant', 'clock', 'everywhere'], .03],
]);
seq('t2_2', [
  [null, (c, t, T, K) => { // if it's noon here, there's a single fact about what's happening on Mars, or in a galaxy far away
    planetN(c, 460, 620, 90, T, NP.a, 1, 4); tmClock(c, 460, 380, 60, 0, 1, uu(t, K[0] - .4, .5), NP.c); const mu = uu(t, K[1] - .4, .6); if (mu > 0) { planetN(c, 960, 620, 60, T + 2, NRED, mu, 3); tmClock(c, 960, 430, 46, 0, 1, mu, NP.c); } const gu = uu(t, K[2] - .4, .6); if (gu > 0) { galaxyN(c, 1460, 600, 110, T, gu); tmClock(c, 1460, 400, 46, 0, 1, gu, NP.c); }
    const lu = uu(t, K[0] + .2, 3.0); don(c, [[340, 380], [1580, 380]], lu, NP.c, 3, .6);
  }, ['noon', 'mars', 'galaxy'], .03],
  ['everyone', (c, t, T, K) => { // everyone everywhere shares one present moment, sliding forward together like a line across a page
    tmAxes(c, 960, 860, 1300, 640, uu(t, 0, .6)); for (let k = 0; k < 6; k++) { const x = 460 + k * 200; nl(c, [[x, 860], [x + 20 * Math.sin(k), 260]], [NP.a, NP.b, NP.d, NP.you, NP.a, NP.b][k], 3, .6); }
    const su = uu(t, K[1] - .6, 4.5, EZ.lin); const y = lerp(800, 300, su); tmNow(c, 960, y, 1300, 0, NP.c, uu(t, K[0] - .4, .5)); for (let k = 0; k < 6; k++) G(c, 460 + k * 200 + 20 * Math.sin(k) * (860 - y) / 600, y, 16, col(NP.c), .9);
  }, ['shares', 'sliding', 'page'], .03],
]);
seq('t2_3', [
  [null, (c, t, T, K) => { // a river carrying everything along at the same speed, with you bobbing in the middle
    const P0 = (o) => { const P = []; for (let x = 200; x <= 1720; x += 10) P.push([x, 540 + o + 24 * Math.sin(x * .006 + T * .6)]); return P; }; nl(c, P0(-200), NP.e, 3, .7); nl(c, P0(200), NP.e, 3, .7); const ru = uu(t, K[0] - .4, .6);
    for (let k = 0; k < 11; k++) { const y = 360 + k * 36, ph = (t * .22 + k * .13) % 1; nl(c, [[200 + ph * 1520, y], [280 + ph * 1520, y]], NP.a, 2, .5 * ru * Math.sin(Math.PI * ph)); }
    const items = [(x, y) => planetN(c, x, y, 34, T, NP.a, 1, 3), (x, y) => tmHouse(c, x, y + 30, .35, 1, NP.a), (x, y) => tmClock(c, x, y, 30, T, 1, 1), (x, y) => rig(c, x, y + 40, 80, PZ.stand, NP.b)];
    for (let k = 0; k < 6; k++) { const x = 200 + ((k * 260 + t * 90) % 1520), y = 540 + (k % 3 - 1) * 110; if (Math.abs(x - 960) < 120) continue; c.save(); c.globalAlpha *= uu(t, K[1] - .5, .6); items[k % 4](x, y); c.restore(); }
    const bu = uu(t, K[2] - .4, .5); rig(c, 960, 600 + 14 * Math.sin(T * 2.4) * bu, 150, { ...PZ.standS, tor: .08 * Math.sin(T * 2.4) }, NP.you, { glow: 1 });
  }, ['river', 'speed', 'bobbing'], .03],
]);
seq('t2_4', [
  [null, (c, t, T, K) => { // it worked for two hundred years: the tides, the planets and the cannonball
    const P = [520, 960, 1400]; P.forEach((x, k) => box(c, x, 540, 380, 380, NP.e, 3, uu(t, K[k] - .5, .5) * .6));
    { const u = uu(t, K[0] - .5, .5); if (u > 0) { moonN(c, 520, 420, 34, u); const P0 = []; for (let x = 350; x <= 690; x += 6) P0.push([x, 620 + 30 * Math.sin(x * .03 - T * 2)]); nl(c, P0, NP.a, 4, u); } }
    { const u = uu(t, K[1] - .5, .5); if (u > 0) { sunN2(c, 960, 540, 30, T, u); for (let k = 1; k <= 3; k++) { nl(c, cpts(960, 540, 50 * k + 20, 60, (50 * k + 20) * .6), NP.e, 2, u * .7); const an = T * (1.5 / k); G(c, 960 + Math.cos(an) * (50 * k + 20), 540 + Math.sin(an) * (50 * k + 20) * .6, 10, col(NP.a), u); } } }
    { const u = uu(t, K[2] - .5, .5); if (u > 0) { nl(c, [[1240, 700], [1560, 700]], NP.e, 3, u); const ph = (t * .5) % 1, P0 = []; for (let i = 0; i <= 30; i++) { const v = i / 30 * ph; P0.push([1260 + v * 300, 680 - 260 * v * (1 - v) * 4 * .5]); } nl(c, P0, NP.c, 3, u * .7); const p = P0[P0.length - 1]; G(c, p[0], p[1], 16, col(NP.c), u); } }
  }, ['tides', 'planets', 'cannonball'], .03],
  [['and', 1], (c, t, T, K) => { // and it was wrong
    const cu = uu(t, K[0] - .2, .3); tmClock(c, 960, 520, 220, T * (1 - cu), 1, 1, NP.c); if (cu > 0) { nl(c, [[900, 300], [990, 450], [930, 560], [1030, 720]], NRED, 6, cu); shock(c, t, K[0], 960, 520, NRED, 400, .7); } G(c, 960, 520, 300, col(cu > 0 ? NRED : NP.c), .12);
  }, ['wrong'], .04],
]);

// ---------------- III. CLOCKS THAT DISAGREE ----------------
seq('t3_1', [
  [null, (c, t, T, K) => { // in 1905, Einstein showed that time isn't the same for everyone
    use('arrowN'); const du = uu(t, K[1] - .5, 1.2); tmClock(c, 720, 520, 150, T, 1, 1, NP.a); tmClock(c, 1200, 520, 150, T * lerp(1, .55, du), 1, 1, NP.b); note(c, '1905', 960, 280, { size: 44, k: 'g', u: (t - K[0] + .2) * 1.4 }); if (du > 0) { arrowN(c, [900, 520], [1020, 520], NP.e, 3, du, 16); }
  }, ['1905', 'everyone'], .03],
  ['move', (c, t, T, K) => { // move fast enough and your clock runs slow compared to someone standing still
    use('tmTrack'); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5); for (let k = 0; k < 10; k++) { const x = 1760 - ((t * 500 + k * 180) % 1600); nl(c, [[x, 860], [x + 60, 860]], NP.a, 2, .4); } const fu = uu(t, K[0] - .4, .6); rig(c, 700, 860, 280, fu > 0 ? runP(t * 8) : PZ.standS, NP.you); tmClock(c, 700, 440, 80, T * lerp(1, .35, uu(t, K[1] - .5, .8)), 1, 1, NP.c); for (let k = 0; k < 3; k++) nl(c, [[540 - k * 40, 600 + k * 40], [600 - k * 40, 600 + k * 40]], NP.a, 2, fu * .6);
    const su = uu(t, K[2] - .5, .5); rig(c, 1300, 860, 280, PZ.standS, NP.b, { a: .4 + .6 * su }); tmClock(c, 1300, 440, 80, T, 1, .4 + .6 * su, NP.b);
  }, ['fast', 'slow', 'still'], .03],
  ['ten', (c, t, T, K) => { // ten years later he added gravity: clocks lower down, closer to a heavy mass, tick slower
    use('bumpGrid'); const gu = uu(t, K[0] - .5, 1.0, EZ.io); bumpGrid(c, T, -260 * gu, 1, 960, 560, NP.a); G(c, 960, 820, 120, col(NP.d), .5 * gu); const lu = uu(t, K[1] - .4, .6); tmClock(c, 960, lerp(560, 760, gu), 60, T * lerp(1, .45, uu(t, K[2] - .5, .8)), 1, lu, NP.c); tmClock(c, 520, 330, 60, T, 1, lu, NP.a); tmClock(c, 1400, 330, 60, T, 1, lu, NP.a);
  }, ['gravity', 'lower', 'slower'], .03],
]);
seq('t3_2', [
  [null, (c, t, T, K) => { // this isn't philosophy: October 1971, seats on ordinary flights for themselves and four atomic clocks
    const pu = uu(t, K[0] - .3, .3, EZ.back) * (1 - uu(t, K[1] - .5, .4)); if (pu > 0) { bookV(c, 960, 520, 1.6, pu, NP.e); crossN(c, 960, 520, 120 * pu, pu, 12); }
    const cu = uu(t, K[1] - .3, .6); if (cu > 0) { use('tmCabin'); nl(c, cr([[300, 640], [380, 520], [1540, 520], [1640, 600], [1540, 700], [380, 700], [300, 640]], 4), NP.a, 4, cu); for (let k = 0; k < 8; k++) { const x = 480 + k * 130; chairS(c, x, 690, 120, 1, NP.e, cu * .8); }
      const su = uu(t, K[2] - .5, .6); rig(c, 480, 690, 110, PZ.sitS, NP.you, { a: su }); rig(c, 610, 690, 110, PZ.sitS, NP.a, { a: su }); const ku = uu(t, K[3] - .4, .6); for (let k = 0; k < 4; k++) { const x = 740 + k * 130; tmClock(c, x, 620, 26, T, 1, cl(ku * 2 - k * .3), NP.c); } }
    note(c, '1971', 960, 300, { size: 44, k: 'g', u: (t - K[1] + .2) * 1.4 });
  }, ['philosophy', '1971', 'seats', 'clocks'], .03],
  ['flew', (c, t, T, K) => { // flew them around the world: once heading east, once heading west
    const C = orbit([0, 0, 0], .3, .5, 2200, 1000); sphere3(c, C, [0, 0, 0], 420, NP.a, uu(t, 0, .6), 8, T * .2, 2); const eu = uu(t, K[1] - .5, 3.0, EZ.lin), wu = uu(t, K[2] - .5, 3.0, EZ.lin);
    const ring = (dir, u, c0) => { const P = []; for (let k = 0; k <= 60 * u; k++) { const an = dir * k / 60 * TAU; P.push([Math.cos(an) * 470, 140, Math.sin(an) * 470]); } if (P.length > 1) nl3(c, C, P, c0, 3, .8); if (u > 0) { const an = dir * u * TAU, b = bb3(C, [Math.cos(an) * 470, 140, Math.sin(an) * 470]); if (b) tmPlane(c, b.x, b.y, .5 * b.s * 2.2, -dir * 0.3, 1, c0); } };
    ring(1, eu, NP.c); ring(-1, wu, NP.b); note(c, 'EAST', 640, 300, { size: 30, k: 'g', u: (t - K[1]) * 1.4 }); note(c, 'WEST', 1280, 300, { size: 30, k: 'p', u: (t - K[2]) * 1.4 });
  }, ['world', 'east', 'west'], .03],
]);
seq('t3_3', [
  [null, (c, t, T, K) => { // compared the clocks to the ones that stayed home: they didn't match; eastbound lost ~59 ns, westbound gained ~273
    const P = [[520, 'HOME', NP.a, 1, 0], [960, 'EAST', NP.c, 1, K[2]], [1400, 'WEST', NP.b, 1, K[3]]]; const cu = uu(t, K[0] - .5, .6);
    P.forEach(([x, nm, c0, r, k0], k) => { tmClock(c, x, 500, 110, T * (1 + (k === 1 ? -.06 : k === 2 ? .06 : 0) * uu(t, K[1] - .3, .6)), 1, cu, c0); lab(c, nm, x, 680, 28, cu * .8, k === 1 ? 'g' : k === 2 ? 'p' : 's'); });
    const mu = uu(t, K[1] - .3, .4, EZ.back); if (mu > 0) { lab(c, '≠', 740, 515, 70, mu, 'r'); lab(c, '≠', 1180, 515, 70, mu, 'r'); }
    note(c, '−59 ns', 960, 780, { size: 40, k: 'g', u: (t - K[2] - .3) * 1.4 }); note(c, '+273 ns', 1400, 780, { size: 40, k: 'p', u: (t - K[3] - .3) * 1.4 });
  }, ['compared', 'match', 'eastbound', 'westbound'], .03],
  ['right', (c, t, T, K) => { // right in line with what relativity predicted
    const lu = uu(t, 0, 1.0); const f = x => 540 - 160 * Math.sin((x - 400) / 1100 * Math.PI * 1.3); const P0 = []; for (let x = 400; x <= 1520; x += 10) P0.push([x, f(x)]); c.save(); c.setLineDash([12, 10]); don(c, P0, lu, NP.a, 3, .8); c.restore();
    [[700, f(700) + 4], [1200, f(1200) - 6]].forEach(([x, y], k) => { const u = uu(t, K[0] - .4 + k * .4, .4, EZ.back); if (u > 0) { G(c, x, y, 40, col(NP.c), u); nl(c, cpts(x, y, 20, 30), NP.c, 4, u); } }); const pu = uu(t, K[1] - .2, .4, EZ.back); if (pu > 0) checkN(c, 1500, 300, .16 * pu, pu);
  }, ['line', 'predicted'], .04],
]);
seq('t3_4', [
  [null, (c, t, T, K) => { // your phone relies on this: GPS satellite clocks run fast by ~38 millionths of a second a day, mostly because gravity is weaker up there
    planetN(c, 960, 640, 180, T * .3, NP.a, 1, 4); for (let k = 0; k < 3; k++) { const an = T * .25 + k * TAU / 3, x = 960 + Math.cos(an) * 520, y = 600 + Math.sin(an) * 230; tmSat(c, x, y, .6, uu(t, K[1] - .5 + k * .2, .5), NP.a, .2 * Math.sin(an)); } nl(c, cpts(960, 600, 520, 90, 230), NP.e, 2, .4);
    const pu = uu(t, K[0] - .4, .5, EZ.back); if (pu > 0) phoneN(c, 400, 780, .5 * pu, pu, NP.c); const fu = uu(t, K[2] - .4, .6); if (fu > 0) { tmClock(c, 1500, 300, 60, T * 1.6, 1, fu, NP.c); note(c, '+38 µs / DAY', 1500, 410, { size: 30, k: 'g', u: fu * 2 }); } const gu = uu(t, K[3] - .4, .6); if (gu > 0) for (let k = 0; k < 4; k++) nl(c, cpts(960, 640, 220 + k * 70, 80, (220 + k * 70) * .9), NP.d, 2, gu * .3 * (1 - k / 4));
  }, ['phone', 'satellite', 'thirtyeight', 'gravity'], .03],
  ['leave', (c, t, T, K) => { // leave that uncorrected and your position drifts by around ten kilometres in a single day
    for (let k = 0; k < 9; k++) { nl(c, [[360 + k * 150, 260], [360 + k * 150, 860]], NP.e, 2, .35); nl(c, [[360, 260 + k * 75], [1560, 260 + k * 75]], NP.e, 2, .35); } nl(c, cr([[400, 800], [700, 620], [900, 700], [1200, 420], [1500, 360]], 6), NP.a, 4, .6);
    const du = uu(t, K[1] - .4, 3.0, EZ.io); const p0 = [620, 660], p1 = [1420, 320], p = mixV(p0, p1, du); G(c, p0[0], p0[1], 30, col(NP.a), .8); nl(c, cpts(p0[0], p0[1], 22, 30), NP.a, 3, 1); if (du > 0) { c.save(); c.setLineDash([10, 10]); nl(c, [p0, p], NRED, 3, .8); c.restore(); } nl(c, [[p[0], p[1]], [p[0] - 20, p[1] - 40], [p[0] + 20, p[1] - 40], [p[0], p[1]]], NRED, 4, 1); G(c, p[0], p[1] - 30, 40, col(NRED), .6);
    note(c, '~10 KM', 1100, 560, { size: 38, k: 'r', u: (t - K[2]) * 1.4 }); const xu = uu(t, K[0] - .3, .4, EZ.back); if (xu > 0) crossN(c, 480, 340, 40 * xu, xu * (1 - uu(t, K[1], .5)), 6);
  }, ['uncorrected', 'drift', 'kilometres'], .03],
]);
seq('t3_5', [
  [null, (c, t, T, K) => { // in 2022, a team at JILA in Colorado: a single cloud of strontium atoms, about a millimetre tall
    note(c, '2022', 760, 280, { size: 40, k: 'g', u: (t - K[0] + .2) * 1.4 }); note(c, 'JILA', 1160, 280, { size: 40, u: (t - K[1] + .2) * 1.4 }); const lu = uu(t, K[1] - .2, .8); if (lu > 0) { nl(c, [[260, 560], [lerp(260, 900, lu), 560]], NRED, 3, lu); nl(c, [[1020, 560], [lerp(1020, 1660, lu), 560]], NRED, 3, lu * .6); box(c, 260, 560, 60, 80, NP.e, 3, lu); }
    const su = uu(t, K[2] - .5, .8, EZ.back); tmAtoms(c, 960, 560, 260 * Math.max(.05, su), 300 * su, T, su, 7, .3); const mu = uu(t, K[3] - .4, .6); if (mu > 0) { nl(c, [[1200, 410], [1200, 710]], NP.c, 3, mu); nl(c, [[1180, 410], [1220, 410]], NP.c, 3, mu); nl(c, [[1180, 710], [1220, 710]], NP.c, 3, mu); note(c, '≈1 mm', 1320, 570, { size: 32, k: 'g', u: mu * 2 }); }
  }, ['2022', 'jila', 'strontium', 'millimetre'], .03],
  ['they', (c, t, T, K) => { // they measured the top of the cloud ticking faster than the bottom
    const z = uu(t, 0, 1.2, EZ.io); tmAtoms(c, 960, 560, lerp(300, 700, z), lerp(320, 560, z), T, 1, 7, .5); const tu = uu(t, K[0] - .4, .5), fu = uu(t, K[1] - .4, .5), bu = uu(t, K[2] - .4, .5);
    if (tu > 0) { tmClock(c, 1540, 300, 54, T * 1.6, 1, tu, NP.c); arrowN(c, [1460, 300], [1340, 300], NP.c, 3, tu, 14); } if (bu > 0) { tmClock(c, 1540, 820, 54, T, 1, bu, NP.a); arrowN(c, [1460, 820], [1340, 820], NP.a, 3, bu, 14); } if (fu > 0) note(c, 'FASTER', 420, 300, { size: 34, k: 'g', u: fu * 2 });
  }, ['top', 'faster', 'bottom'], .03],
  ['time', (c, t, T, K) => { // time runs at different rates across a distance about the size of a grain of sand
    const gu = uu(t, K[1] - .6, .8, EZ.back); nl(c, cr([[900, 600], [940, 520], [1010, 500], [1060, 560], [1040, 640], [960, 660], [900, 600]], 6), NP.c, 4, gu); G(c, 980, 580, 120, col(NP.c), .2 * gu);
    const ru = uu(t, K[0] - .4, .6); if (ru > 0) { tmClock(c, 980, 420, 44, T * 1.3, 1, ru, NP.c); tmClock(c, 980, 760, 44, T, 1, ru, NP.a); } for (let k = 0; k <= 10; k++) nl(c, [[620 + k * 68, 880], [620 + k * 68, k % 5 ? 860 : 845]], NP.e, 2, .7 * uu(t, K[2] - .5, .5)); nl(c, [[620, 880], [1300, 880]], NP.e, 3, .7 * uu(t, K[2] - .5, .5));
  }, ['rates', 'grain', 'sand'], .03],
]);
