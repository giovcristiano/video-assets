// Props, all in the same line style
function crumple(ctx, x, y, r, seed) {
  const rnd = H.rng(seed); const pts = [];
  for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU; const rr = r * (.82 + rnd() * .3); pts.push([x + cos(a) * rr, y + sin(a) * rr * .92]); }
  pts[14] = pts[0];
  shape(ctx, pts, 4.5, PAPER, { seed });
  for (let k = 0; k < 3; k++) { const a = rnd() * TAU, b = a + 1.5 + rnd(); ink(ctx, [[x + cos(a) * r * .2, y + sin(a) * r * .2], [x + cos(a) * r * .75, y + sin(a) * r * .7], [x + cos(b) * r * .5, y + sin(b) * r * .5]], 2.6, { seed: seed + k }); }
}
function jan1(ctx, x, y, t, sc = 1) { // big wall calendar: JAN 1
  ctx.save(); ctx.translate(x, y); ctx.rotate(.012 * sin(t * 1.8)); ctx.scale(sc, sc);
  ink(ctx, [[-120, -265], [0, -330], [120, -265]], 3.5); inkCircle(ctx, 0, -330, 7, 4, { fill: INK });
  const w = 380, h = 470;
  shape(ctx, rectPts(-w / 2, -h / 2, w, h), 6, PAPER);
  fillP(ctx, rectPts(-w / 2 + 3, -h / 2 + 3, w - 6, 92), RED);
  ink(ctx, [[-w / 2, -h / 2 + 95], [w / 2, -h / 2 + 95]], 5);
  T(ctx, 'JANUARY', 0, -h / 2 + 50, 60, { col: PAPER });
  ink(ctx, [[-52, -40], [10, -95], [10, 170]], 30, { taper: .15 }); ink(ctx, [[-50, 172], [70, 172]], 26, { taper: .2 });
  for (const rx of [-110, 110]) ink(ctx, [[rx, -h / 2 - 18], [rx, -h / 2 + 16]], 7);
  ctx.restore();
}
function dumbbell(ctx, hx, hy, ang, sc = 1) {
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(PI - ang); ctx.scale(sc, sc);
  ink(ctx, [[-52, 0], [52, 0]], 7, { taper: 0 });
  for (const s of [-1, 1]) { shape(ctx, rrectPts(s * 50 - 13, -38, 26, 76, 7), 5, INK); }
  ctx.restore();
}
function burger(ctx, x, y, a, sc = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(sc, sc);
  shape(ctx, circPts(0, -6, 62, 44, 24, PI, TAU).concat([[62, -6]]), 5.5, PAPER);
  ink(ctx, [[-62, 2], [-46, 10], [-30, 2], [-14, 10], [2, 2], [18, 10], [34, 2], [50, 10], [64, 2]], 4);
  shape(ctx, rrectPts(-64, 8, 128, 20, 9), 5, INK);
  shape(ctx, rrectPts(-60, 30, 120, 22, 10), 5.5, PAPER);
  for (const [sx, sy] of [[-20, -30], [8, -36], [28, -22], [-38, -18]]) { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(sx, sy, 4, 2, .4, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function phoneShape(ctx, x, y, w, h, a = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  shape(ctx, rrectPts(-w / 2, -h / 2, w, h, Math.min(w, h) * .16), o.lw || 5, PAPER);
  if (o.screen) { ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 8, -h / 2 + 14, w - 16, h - 28); ctx.clip(); o.screen(w - 16, h - 28); ctx.restore(); }
  ctx.restore();
}
function couch(ctx, x, y, sq = 1) { // side view, back on the left
  const g = y + 95;
  ink(ctx, [[x - 165, g - 18], [x - 165, g]], 6); ink(ctx, [[x + 165, g - 18], [x + 165, g]], 6);
  shape(ctx, rrectPts(x - 190, y - 175, 70, 210, 26), 6, PAPER, { seed: 2 });
  shape(ctx, rrectPts(x - 190, y + 12, 390, 66, 18), 6, PAPER, { seed: 3 });
  shape(ctx, rrectPts(x - 140, y + 12 - 44 * sq, 300, 46 * sq, 18), 5.5, PAPER, { seed: 4 });
  shape(ctx, rrectPts(x + 150, y - 50, 56, 128, 22), 6, PAPER, { seed: 5 });
}
function plant(ctx, x, g, t, wilt = 0) {
  shape(ctx, [[x - 50, g - 90], [x + 50, g - 90], [x + 36, g], [x - 36, g], [x - 50, g - 90]], 5, PAPER);
  const sway = .04 * sin(t * 1.6);
  const stem = []; for (let i = 0; i <= 8; i++) { const u = i / 8; const bend = (sway + wilt * 2.3 * u * u) ; stem.push([x + sin(bend) * u * 190, g - 90 - cos(bend) * u * 190 * (1 - wilt * .2)]); }
  ink(ctx, stem, 5);
  const top = stem[8];
  for (const [i, s] of [[3, -1], [5, 1]]) { const b = stem[i]; const la = (s * .9 + wilt * 1.6 * s); ink(ctx, quadPts(b, [b[0] + s * 40, b[1] - 30 + wilt * 60], [b[0] + s * 70 * cos(wilt), b[1] - 10 + wilt * 70]), 4.5); }
  const fa = sway + wilt * 2.6;
  ctx.save(); ctx.translate(top[0], top[1]); ctx.rotate(fa);
  for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; if (wilt > .7 && k > 1) continue; ctx.fillStyle = RED; ctx.beginPath(); ctx.ellipse(cos(a) * 20, sin(a) * 20, 16, 11, a, 0, TAU); ctx.fill(); }
  inkCircle(ctx, 0, 0, 10, 4, { fill: PAPER }); ctx.restore();
}
function speedLines(ctx, t, amt, seed = 1, dir = 1) { // screen space horizontal speed lines
  if (amt <= 0) return; const rnd = H.rng(seed);
  for (let i = 0; i < 16; i++) {
    const y = rnd() * 1080, len = 120 + rnd() * 320, sp = 2200 + rnd() * 1800;
    const x = ((rnd() * 3000 - t * sp * dir) % 2600 + 2600) % 2600 - 340;
    ink(ctx, [[x, y], [x + len * amt, y]], 4 * amt, { taper: .9, seed: i });
  }
}
function dust(ctx, x, y, t, t0, n = 5, sz = 1) {
  const k = seg(t, t0, t0 + .55); if (k <= 0 || k >= 1) return;
  const e = EZ.o(k), w = 6 * (1 - k);
  for (let i = 0; i < 5; i++) { const a = PI + .25 + i / 4 * (PI - .5); const r0 = (40 + 70 * e) * sz, r1 = r0 + (30 + 30 * (1 - k)) * sz;
    ink(ctx, [[x + cos(a) * r0, y + sin(a) * r0 * .55], [x + cos(a) * r1, y + sin(a) * r1 * .55]], w, { taper: .6 }); }
  for (const s of [-1, 1]) ink(ctx, [[x + s * 40 * sz, y - 3], [x + s * (70 + 160 * e) * sz, y - 3]], w, { taper: .8 });
}
function spark(ctx, x, y, s, a = 1, col = INK) { ctx.save(); ctx.globalAlpha *= a; ink(ctx, [[x, y - s], [x, y + s]], 4, { taper: .7, col }); ink(ctx, [[x - s, y], [x + s, y]], 4, { taper: .7, col }); ctx.restore(); }
function check(ctx, x, y, s, f, col = RED, w = 9) { if (f <= 0) return; ink(ctx, partial([[x - s, y], [x - s * .3, y + s * .7], [x + s * 1.1, y - s * .9]], f), w, { col, taper: .4 }); }
function cross(ctx, x, y, s, f, col = RED, w = 14) { if (f <= 0) return; ink(ctx, partial([[x - s, y - s], [x + s, y + s]], clamp(f * 2)), w, { col, taper: .3 }); if (f > .5) ink(ctx, partial([[x + s, y - s], [x - s, y + s]], clamp(f * 2 - 1)), w, { col, taper: .3 }); }
function bed(ctx, day) {
  shape(ctx, rectPts(450, 470, 50, 360), 6, PAPER);
  shape(ctx, rectPts(1430, 560, 40, 270), 6, PAPER);
  shape(ctx, rectPts(495, 640, 940, 90), 6, PAPER);
  ink(ctx, [[520, 730], [520, 830]], 6); ink(ctx, [[1410, 730], [1410, 830]], 6);
  shape(ctx, circPts(620, 618, 100, 26, 30), 5, PAPER);
}
function nightstand(ctx) { shape(ctx, rectPts(250, 640, 190, 190), 6, PAPER); ink(ctx, [[270, 720], [420, 720]], 4); inkCircle(ctx, 345, 690, 6, 4, { fill: INK }); }
function windowFrame(ctx, x, y, w, h, night, t) {
  if (night) {
    fillP(ctx, rectPts(x, y, w, h), INK);
    ctx.fillStyle = PAPER; ctx.beginPath(); ctx.arc(x + w * .68, y + h * .34, 42, 0, TAU); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + w * .68 - 20, y + h * .34 - 12, 38, 0, TAU); ctx.fill();
    for (const [sx, sy] of [[.2, .25], [.35, .7], [.8, .78], [.15, .55]]) spark(ctx, x + w * sx, y + h * sy, 7 + 3 * sin(t * 3 + sx * 9), 1, PAPER);
  }
  shape(ctx, rectPts(x, y, w, h), 7, null);
  ink(ctx, [[x + w / 2, y], [x + w / 2, y + h]], 5); ink(ctx, [[x, y + h / 2], [x + w, y + h / 2]], 5);
}
// white sparks on dark: draw ink then recolor
