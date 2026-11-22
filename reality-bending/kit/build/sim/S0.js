// YOU MIGHT BE LIVING IN A SIMULATION — title + devices for video 4 (cards come from M0.js, older devices from H0.js / M0.js / long_core.js)
const sm = u => u * u * (3 - 2 * u);
function sq(c, x, y, s, p, col = ICE, a = 1, wd = 1.2) { gl(c, [[x - s / 2, y - s / 2], [x + s / 2, y - s / 2], [x + s / 2, y + s / 2], [x - s / 2, y + s / 2], [x - s / 2, y - s / 2]], p, col, wd, a); }
function rect(c, x, y, wd, ht, p, col = ICE, a = 1, lw = 1.4) { frameRect(c, x, y, wd, ht, p, col, a, lw); }
function pix(c, x, y, s, col, a) { if (a <= .004) return; c.fillStyle = `rgba(${col},${Math.min(1, a)})`; c.fillRect(x - s / 2, y - s / 2, s, s); }
// stair-step version of a curve y=f(x): the "pixelated" look; finer cell -> smoother
function stairPts(f, x0, x1, cell) { const o = []; for (let x = x0; x < x1 - .01; x += cell) { const y = Math.round(f(x + cell / 2) / cell) * cell; o.push([x, y], [Math.min(x1, x + cell), y]); } return o; }
function curvePts(f, x0, x1, n = 120) { const o = []; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); o.push([x, f(x)]); } return o; }
// crossfade between resolution levels: res in [0, L.length-1], never pops
function resCurve(c, f, x0, x1, res, LV, col, a, wd = 1.6) {
  const k = clamp(res, 0, LV.length - 1), i0 = Math.floor(k), u = sm(k - i0);
  const draw = (i, al) => { if (al <= .01) return; const cell = LV[i]; gl(c, cell ? stairPts(f, x0, x1, cell) : curvePts(f, x0, x1), 1, col, wd, a * al); };
  draw(i0, 1 - u); if (i0 + 1 < LV.length) draw(i0 + 1, u);
}
function butterfly(c, x, y, s, fl, p, col = GOLD, a = 1) {
  const k = .28 + .72 * Math.abs(Math.cos(fl));
  for (const sg of [-1, 1]) {
    gl(c, cr([[2, -8], [26, -64], [78, -86], [102, -50], [72, -12], [2, -2]].map(q => [x + sg * q[0] * s * k, y + q[1] * s]), 6), p, col, 1.6, a);
    gl(c, cr([[2, 4], [44, 18], [72, 58], [46, 88], [14, 50], [2, 8]].map(q => [x + sg * q[0] * s * k, y + q[1] * s]), 6), p, col, 1.5, a * .9);
    gl(c, quadPts([x, y - 34 * s], [x + sg * 6 * s, y - 60 * s], [x + sg * 22 * s, y - 72 * s], 10), p, col, 1.1, a * .8);
  }
  gl(c, [[x, y - 34 * s], [x, y + 46 * s]], p, col, 2, a);
}
// a door seen from the front; open 0..1 swings the panel (hinge on the left); glow = light behind
function doorway(c, x, y, s, open, p, col = GOLD, a = 1, glow = 0, gcol = WARM) {
  const wd = 96 * s, ht = 210 * s, L = x - wd / 2, T = y - ht / 2, B = y + ht / 2;
  if (glow > 0) { G(c, x, y, 150 * s, gcol, .35 * glow * a); G(c, x, y + 20 * s, 60 * s, '255,245,225', .25 * glow * a); }
  gl(c, [[L, B], [L, T], [L + wd, T], [L + wd, B]], p, col, 1.8, a);
  gl(c, [[L - 34 * s, B], [L + wd + 34 * s, B]], p, col, 1.2, .6 * a);
  const an = open * Math.PI * .42, pw = wd * Math.cos(an), sk = 20 * s * Math.sin(an);
  gl(c, [[L, T], [L + pw, T + sk], [L + pw, B - sk], [L, B]], clamp(p * 1.2 - .15), col, 1.4, .9 * a);
  G(c, L + pw * .84, y + 6 * s, 5 * s, col, .8 * a * p);
}
function bubble(c, x, y, r, p, col = ICE, a = 1, t = 0, seed = 1, o = {}) {
  const { stars = true, rim = 1.4 } = o; if (a <= 0 || r <= 1) return;
  ring(c, x, y, r, p, col, .8 * a, rim); G(c, x, y, r * 1.15, col, .07 * a * p);
  if (stars) { const R = rng(seed), n = Math.round(clamp(r / 7, 3, 40)); for (let k = 0; k < n; k++) { const an = R() * TAU + t * .05, d = Math.sqrt(R()) * r * .82, ph = R() * 6; star(c, x + Math.cos(an) * d, y + Math.sin(an) * d, .65 * a * p * (.55 + .45 * Math.sin(t * 2 + ph)), clamp(r / 90, .8, 1.6)); } }
}
function planet(c, x, y, r, p, col = ICE, a = 1, t = 0) {
  ring(c, x, y, r, p, col, .85 * a, 1.6);
  for (const k of [-.62, -.31, 0, .31, .62]) { const rr = r * Math.sqrt(1 - k * k); gl(c, circlePts(x, y + k * r, rr, 48, 0, TAU, rr * .16), p, col, 1, .35 * a); }
  for (let k = 0; k < 4; k++) { const ph = (t * .08 + k / 4) % 1, rx = Math.abs(Math.cos(ph * Math.PI)) * r; if (rx > 3) gl(c, circlePts(x, y, rx, 48, 0, TAU, r), p, col, 1, .28 * a * Math.min(1, rx / 30)); }
}
function hbar(c, x, y, len, frac, p, col = GOLD, a = 1, ht = 16) {
  gl(c, [[x, y - ht / 2], [x + len, y - ht / 2], [x + len, y + ht / 2], [x, y + ht / 2], [x, y - ht / 2]], p, DIM, 1.1, .55 * a);
  const f = clamp(frac) * len; if (f > 1) { gl(c, [[x + 4, y], [x + Math.max(4, f - 4), y]], 1, col, ht * .42, .85 * a); G(c, x + f, y, 24, col, .4 * a); }
}
function table(c, x, y, s, p, col = ICE, a = 1) {
  const P = [[x - 300 * s, y - 42 * s], [x + 220 * s, y - 42 * s], [x + 300 * s, y], [x - 220 * s, y], [x - 300 * s, y - 42 * s]];
  gl(c, P, p, col, 1.7, a); gl(c, [[x - 220 * s, y], [x - 220 * s, y + 22 * s], [x + 300 * s, y + 22 * s], [x + 300 * s, y]], p, col, 1.3, .8 * a);
  for (const [lx, ly, h] of [[-200, 22, 220], [280, 22, 220], [-280, -42, 190], [200, -42, 190]]) gl(c, [[x + lx * s, y + ly * s], [x + lx * s, y + (ly + h) * s]], clamp(p * 1.3 - .25), col, 1.5, (ly < 0 ? .45 : .85) * a);
}
function cup(c, x, y, s, p, col = WARM, a = 1, t = 0) {
  gl(c, [[x - 42 * s, y - 78 * s], [x + 42 * s, y - 78 * s], [x + 32 * s, y], [x - 32 * s, y], [x - 42 * s, y - 78 * s]], p, col, 1.7, a);
  gl(c, circlePts(x + 46 * s, y - 42 * s, 20 * s, 20, -1.7, 1.7), p, col, 1.5, a); gl(c, circlePts(x, y + 4 * s, 62 * s, 30, 0, TAU, 10 * s), p, col, 1.2, .6 * a);
  for (let k = 0; k < 3; k++) { const P = []; for (let i = 0; i <= 16; i++) { const u = i / 16; P.push([x + (k - 1) * 18 * s + 9 * s * Math.sin(u * 7 - t * 2.2 + k * 2), y - 92 * s - u * 90 * s]); } gl(c, P, clamp(p * 1.4 - .4), WHITE, 1.1, .35 * a * (.6 + .4 * Math.sin(t * 1.3 + k))); }
}
function telescope(c, x, y, s, an, p, col = ICE, a = 1) {
  const T = (u, v) => { const r = rotP([u * s, v * s], an); return [x + r[0], y + r[1]]; };
  gl(c, [T(-110, -18), T(110, -30), T(110, 30), T(-110, 18), T(-110, -18)], p, col, 1.7, a);
  gl(c, [T(0, 24), [x - 70 * s, y + 160 * s]], p, col, 1.4, .8 * a); gl(c, [T(0, 24), [x + 70 * s, y + 160 * s]], p, col, 1.4, .8 * a); gl(c, [T(0, 24), [x, y + 170 * s]], p, col, 1.4, .8 * a);
}
// Conway's Game of Life on a torus, precomputed (deterministic): R-pentomino + two gliders
const LIFE = (() => { const NX = 46, NY = 24; let g = new Uint8Array(NX * NY); const set = (x, y) => { g[((y % NY + NY) % NY) * NX + ((x % NX + NX) % NX)] = 1; };
  for (const [x, y] of [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]]) set(22 + x, 11 + y);
  for (const [x, y] of [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]) { set(4 + x, 3 + y); set(36 + x, 16 + y); }
  const gens = [g];
  for (let k = 0; k < 220; k++) { const n = new Uint8Array(NX * NY); for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) s += g[((y + dy + NY) % NY) * NX + ((x + dx + NX) % NX)]; const al = g[y * NX + x]; n[y * NX + x] = (s === 3 || (al && s === 2)) ? 1 : 0; } gens.push(n); g = n; }
  return { NX, NY, gens }; })();
function lifeGrid(c, cx, cy, cell, gen, a = 1, col = GOLD, o = {}) {
  const { nx = LIFE.NX, ny = LIFE.NY, x0 = 0, y0 = 0, grid = .14 } = o, L = LIFE, g0 = clamp(Math.floor(gen), 0, L.gens.length - 2), u = sm(clamp(gen - g0)), A0 = L.gens[g0], A1 = L.gens[g0 + 1];
  const X = cx - nx * cell / 2, Y = cy - ny * cell / 2;
  if (grid > 0) { for (let i = 0; i <= nx; i++) gl(c, [[X + i * cell, Y], [X + i * cell, Y + ny * cell]], 1, DIM, .7, grid * a); for (let j = 0; j <= ny; j++) gl(c, [[X, Y + j * cell], [X + nx * cell, Y + j * cell]], 1, DIM, .7, grid * a); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const id = (j + y0) * L.NX + (i + x0), v = lerp(A0[id], A1[id], u); if (v > .02) { const px = X + (i + .5) * cell, py = Y + (j + .5) * cell; pix(c, px, py, cell * .74, col, .55 * v * a); G(c, px, py, cell * .9, col, .18 * v * a); } }
}
// receding "screens inside screens" (continuous, no popping)
function nestFrames(c, cx, cy, t, a = 1, o = {}) {
  const { n = 7, w0 = 980, h0 = 520, k = .62, sp = .16, col = ICE, col2 = GOLD } = o, ph = (t * sp) % 1;
  for (let i = 0; i < n; i++) { const e = i + ph, s = Math.pow(k, e), fa = clamp(e / .8) * clamp((n - e) / 1.5); if (fa <= 0) continue;
    rect(c, cx, cy, w0 * s, h0 * s, 1, (i % 2 ? col2 : col), .6 * fa * a, 1.4); }
}
function pixRing(c, cx, cy, R, cell, p, col = ICE, a = 1) { // a circle drawn in pixels
  for (let y = -R; y <= R; y += cell) for (let x = -R; x <= R; x += cell) { const d = Math.hypot(x, y); if (Math.abs(d - R) < cell * .55) pix(c, cx + x, cy + y, cell * .8, col, .5 * a * clamp(p * 1.4 - (Math.atan2(y, x) + Math.PI) / TAU * .4)); } }
function scorecard(c, rows, x, y, gap, t, a = 1) { // rows: [glyph, mark('check'|'cross'|'q'|'dash'), t0, col]
  rows.forEach(([g, m, t0, col], i) => { const yy = y + i * gap, q = ap(t, Math.min(t0 - .4, .3 + i * .25), .7), mq = ap(t, t0 + .3, .5);
    glyph(c, g, x, yy, .5, q, ICE, 1.5, .9 * a); dashed(c, [x + 70, yy], [x + 420, yy], q, DIM, 1, .45 * a, 18);
    const mc = col || (m === 'check' ? GOLD : m === 'cross' ? RED : ICE);
    if (m === 'dash') gl(c, [[x + 470, yy], [x + 530, yy]], mq, mc, 2, .9 * a); else glyph(c, m, x + 500, yy, .42, mq, mc, 1.8, .95 * a);
    if (mq > 0) G(c, x + 500, yy, 40, mc, .25 * mq * a); });
}

SC.title = (c, t, D) => {
  const C0 = [960, 690], g = io(t, .1, 1.8);
  nestFrames(c, C0[0], C0[1], t + 2, g, { w0: 1040, h0: 360, k: .6, sp: .22 });
  for (let k = 0; k < 9; k++) { const x = 360 + k * 150, d = Math.abs(k - 4); pix(c, x, 930, 10, DIM, .25 * g * (1 - d / 6)); }
  node(c, C0[0], C0[1], g * (.85 + .15 * Math.sin(t * 2)), .9);
  gold(c, 'YOU MIGHT BE LIVING', 960, 262, 54, ap(t, .4, .9), 9);
  gold(c, 'IN A SIMULATION', 960, 346, 64, ap(t, .7, .9), 12);
  serif(c, '(no, seriously)', 960, 420, ap(t, 1.4, .8), 44);
};
function dotsFill(c, pts, r, col, a) { if (a <= .004) return; c.fillStyle = `rgba(${col},${Math.min(1, a)})`; c.beginPath(); for (const [x, y] of pts) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } c.fill(); }
function lemPts(cx, cy, A, n = 160) { const o = []; for (let i = 0; i <= n; i++) { const u = i / n * TAU, d = 1 + Math.sin(u) ** 2; o.push([cx + A * Math.cos(u) / d, cy + A * .9 * Math.sin(u) * Math.cos(u) / d]); } return o; }
function xfade(c, items, t, fn) { /* items: [[t0, value]...]; draws crossfaded values with fn(value, alpha) */ for (let i = 0; i < items.length; i++) { const a0 = ap(t, items[i][0], .5), a1 = i + 1 < items.length ? ap(t, items[i + 1][0], .5) : 0, al = a0 * (1 - a1); if (al > .01) fn(items[i][1], al); } }
