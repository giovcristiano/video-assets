// EVERY VERSION OF YOU — shared devices, chapter cards, title
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
function cardScene(c, t, D, it) {
  const dir = it.n % 2 ? 1 : -1, p = io(t, .05, 1.6);
  mandala(c, 960, 390, 62, t + it.n, p, .85, GOLD, dir); G(c, 960, 390, 70, WARM, .45 * p);
  gold(c, ROMAN[it.n], 960, 412, 64, ap(t, .45, .6), 4);
  gold(c, it.title.toUpperCase(), 960, 760, 58, ap(t, .7, .7), 14);
  serif(c, it.line, 960, 835, ap(t, 1.2, .8) * .95, 40);
}
for (const id of ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10', 'e11', 'e12', 'e13']) SC['card_' + id] = cardScene;

// title: one "you" with ghost versions fanning out on soft branches behind it
SC.title = (c, t, D) => {
  const O = [960, 700], g = io(t, .2, 2.4);
  for (let k = 0; k < 11; k++) {
    const an = -Math.PI / 2 + (k - 5) * .29, L = 330 + 30 * Math.sin(k * 1.7), e = [O[0] + Math.cos(an) * L * 1.45, O[1] + Math.sin(an) * L * .7 + 20];
    const pts = bez(O, [O[0] + (e[0] - O[0]) * .2, O[1] - 40], [e[0] - (e[0] - O[0]) * .3, e[1] + 30], e, 30);
    const pk = clamp(g * 1.25 - Math.abs(k - 5) * .04);
    gl(c, pts, pk, k === 5 ? GOLD : DIM, k === 5 ? 1.5 : 1, k === 5 ? .7 : .4);
    if (pk > .95) node(c, e[0], e[1], .35 * (1 - Math.abs(k - 5) * .06) * (.8 + .2 * Math.sin(t * 2 + k)), .45, k === 5 ? WARM : '200,215,255');
  }
  node(c, O[0], O[1] + 6 * Math.sin(t * 1.6), ap(t, 0, .6), 1.1);
  gold(c, 'EVERY VERSION OF YOU', 960, 262, 64, ap(t, .4, .9), 11);
  gold(c, 'ALREADY EXISTS', 960, 346, 64, ap(t, .7, .9), 11);
  serif(c, '(no, seriously)', 960, 420, ap(t, 1.4, .8), 44);
};

// ---------- double-slit kit
const SL = { x: 860, gap: 140, sw: 34, scr: 1400, src: 420 };
function slitWall(c, p, a = 1, o = {}) {
  const { x = SL.x, gap = SL.gap, sw = SL.sw, col = ICE, cy = 540, h = 340, wd = 2 } = o, y1 = cy - gap / 2, y2 = cy + gap / 2;
  gl(c, [[x, cy - h], [x, y1 - sw / 2]], p, col, wd, a); gl(c, [[x, y1 + sw / 2], [x, y2 - sw / 2]], p, col, wd, a); gl(c, [[x, y2 + sw / 2], [x, cy + h]], p, col, wd, a);
}
function screenLine(c, p, a = 1, x = SL.scr) { gl(c, [[x, 230], [x, 850]], p, DIM, 1.4, .55 * a); }
const _dots = {};
function dotSet(kind, n = 900, seed = 11) {
  const key = kind + n + seed; if (_dots[key]) return _dots[key];
  const R = rng(seed), o = [];
  while (o.length < n) {
    const y = lerp(240, 840, R());
    const pdf = kind === 'wave' ? Math.pow(Math.cos((y - 540) / 30), 2) * Math.exp(-Math.pow((y - 540) / 190, 2)) : kind === 'clumps' ? Math.exp(-Math.pow((y - 470) / 38, 2)) + Math.exp(-Math.pow((y - 610) / 38, 2)) : Math.exp(-Math.pow((y - 540) / 140, 2));
    if (R() < pdf) o.push([(R() - .5) * 16, y, R()]);
  }
  return (_dots[key] = o);
}
function drawDots(c, x, kind, count, a = 1, col = WARM, seed = 11) {
  if (a <= 0 || count <= 0) return; const D = dotSet(kind, 900, seed), n = Math.min(D.length, count | 0);
  c.fillStyle = `rgba(${col},${.16 * a})`; for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x + D[i][0], D[i][1], 5, 0, TAU); c.fill(); }
  c.fillStyle = `rgba(255,245,225,${.85 * a})`; for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x + D[i][0], D[i][1], 1.7, 0, TAU); c.fill(); }
}
// expanding wavefronts (arcs) from a point, only to the right
function ripples(c, x, y, t, a = 1, o = {}) {
  const { sp = 90, maxR = 560, n = 6, col = ICE, a0 = -1.25, a1 = 1.25 } = o; if (a <= 0) return;
  for (let k = 0; k < n; k++) { const r = ((t * sp + k * maxR / n) % maxR); const f = Math.sin(Math.PI * r / maxR); c.beginPath(); c.arc(x, y, r, a0, a1); c.lineWidth = 1.2; c.strokeStyle = `rgba(${col},${.38 * f * a})`; c.stroke(); }
}
// a wave-function curve: sum of packets
function psiPts(x0, x1, y0, f, n = 160) { const o = []; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); o.push([x, y0 - f(x)]); } return o; }
const pk = (x, cx, sg) => Math.exp(-Math.pow((x - cx) / sg, 2));

// ---------- 3D-ish box
function box3d(c, cx, cy, s, p, col = ICE, a = 1, open = 0) {
  const dx = s * .42, dy = -s * .32, h = s / 2;
  const F = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h], [cx - h, cy - h]];
  const B = F.map(q => [q[0] + dx, q[1] + dy]);
  gl(c, B, clamp(p * 1.3 - .2), col, 1.2, .45 * a); gl(c, F, clamp(p * 1.3), col, 1.6, a);
  for (let i = 0; i < 4; i++) gl(c, [F[i], B[i]], clamp(p * 1.4 - .3), col, 1.2, .6 * a);
  if (open > 0) { const lid = [[cx - h, cy - h], [cx + h, cy - h], [cx + h + dx * .4, cy - h - s * .55 * open], [cx - h + dx * .4, cy - h - s * .55 * open], [cx - h, cy - h]]; gl(c, lid, 1, GOLD, 1.3, open * a); }
}

// ---------- neural net (deterministic)
const _nets = {};
function netGen(seed, n, cx, cy, rx, ry) {
  const key = [seed, n, cx, cy, rx, ry].join(); if (_nets[key]) return _nets[key];
  const R = rng(seed), N = [], Ed = [];
  while (N.length < n) { const x = R() * 2 - 1, y = R() * 2 - 1; if (x * x + y * y < 1) N.push([cx + x * rx, cy + y * ry]); }
  N.forEach((q, i) => { const d = N.map((r, j) => [Math.hypot(r[0] - q[0], r[1] - q[1]), j]).sort((a, b) => a[0] - b[0]); for (let k = 1; k <= 3; k++) if (d[k][1] > i) Ed.push([i, d[k][1]]); });
  return (_nets[key] = { N, Ed });
}
function drawNet(c, net, t, p, a = 1, col = ICE, pulse = 1) {
  const { N, Ed } = net;
  Ed.forEach(([i, j], k) => { const pe = clamp(p * 1.4 - k / Ed.length * .4); if (pe <= 0) return; gl(c, [N[i], N[j]], pe, col, .8, .3 * a); if (pulse > 0) { const u = (t * .6 + k * .137) % 1; const q = lerp2(N[i], N[j], u); G(c, q[0], q[1], 7, WARM, .5 * a * pulse * Math.sin(Math.PI * u)); } });
  N.forEach((q, k) => { const pn = clamp(p * 1.3 - k / N.length * .3); if (pn > 0) star(c, q[0], q[1], pn * a * (.7 + .3 * Math.sin(t * 2 + k)), 2.2, '200,215,255'); });
}

// ---------- Lorenz attractor (cached integration)
const _lz = {};
function lorenzPath(x0, n = 2600, dt = .006) {
  const key = x0 + ':' + n; if (_lz[key]) return _lz[key];
  let x = x0, y = 1, z = 1.05; const o = [];
  for (let i = 0; i < n; i++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z; x += dx * dt; y += dy * dt; z += dz * dt; o.push([x, z]); }
  return (_lz[key] = o);
}
const lzP = (q, cx = 960, cy = 560, s = 15) => [cx + q[0] * s, cy - (q[1] - 25) * s];

// ---------- wireframe sphere
function sphereWire(c, cx, cy, R, rot, p, col = DIM, a = 1) {
  ring(c, cx, cy, R, p, col, .7 * a, 1.3);
  for (let k = 1; k < 5; k++) { const yy = cy + R * Math.cos(k * Math.PI / 5), rr = R * Math.sin(k * Math.PI / 5); ell(c, cx, yy, rr, rr * .22, p, col, .35 * a, 1); }
  for (let k = 0; k < 6; k++) { const an = rot + k * Math.PI / 6, rx = Math.abs(Math.cos(an)) * R; if (rx < 2) continue; ell(c, cx, cy, rx, R, p, col, .3 * a, 1, -Math.PI / 2); }
}

// ---------- branching river delta (top -> down / left -> right)
const _deltas = {};
function deltaGen(seed, O, ang = Math.PI / 2, len = 150, depthMax = 5, spread0 = .5) {
  const key = [seed, O, ang, len, depthMax, spread0].join(); if (_deltas[key]) return _deltas[key];
  const R = rng(seed), segs = [], leaves = [];
  function grow(x, y, a, L, d, t0, parent) {
    const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, b = (R() - .5) * .6;
    const pts = wobble(quadPts([x, y], [x + Math.cos(a + b) * L * .5, y + Math.sin(a + b) * L * .5], [ex, ey], 14), 1.3, 60, seed + segs.length);
    const s = { pts, d, t0, dur: .5, parent }; s.cum = cumLen(pts); segs.push(s);
    if (d >= depthMax) { leaves.push(s); return; }
    const sp = spread0 * (1 - d / (depthMax + 2)) + (R() - .5) * .1;
    grow(ex, ey, a - sp * (.6 + R() * .4), L * (.74 + R() * .2), d + 1, t0 + .42, s); grow(ex, ey, a + sp * (.6 + R() * .4), L * (.74 + R() * .2), d + 1, t0 + .42, s);
  }
  grow(O[0], O[1], ang, len, 0, 0, null);
  const paths = leaves.map(l => { const ch = []; for (let s = l; s; s = s.parent) ch.unshift(s); const pth = chain(...ch.map(s => s.pts)); return { pth, cum: cumLen(pth) }; });
  return (_deltas[key] = { segs, leaves, paths });
}
function drawDelta(c, dl, t, grow = 1, a = 1, col = ICE, flow = 1, wm = 1) {
  for (const s of dl.segs) { const p = E.out(inv(s.t0, s.t0 + s.dur, t * grow)); if (p <= 0) continue; gl(c, s.pts, p, col, Math.max(.7, 2.6 - s.d * .38) * wm, a * (1 - s.d * .08), s.cum); }
  if (flow > 0) dl.paths.forEach((P, i) => { for (let k = 0; k < 2; k++) { const u = (t * .09 + i * .173 + k * .5) % 1; if (u > clamp(t * grow / (dl.segs.length ? 3 : 1))) continue; const q = pointAt(P.pth, u, P.cum); G(c, q[0], q[1], 9 * wm, '200,225,255', .55 * a * flow * Math.sin(Math.PI * u)); } });
}

// ---------- weighted fork: branches from O to ends, line width ~ weight
function fork(c, O, ends, wts, p, col = GOLD, a = 1, bend = .5) {
  ends.forEach((e, i) => { const pts = bez(O, [lerp(O[0], e[0], bend), O[1]], [lerp(O[0], e[0], bend * .8), e[1]], e, 30); gl(c, pts, p, col, .6 + 5 * wts[i], (.25 + .75 * Math.min(1, wts[i] * 1.6)) * a); });
}
// small "tiny label" helper: name / number labels only (never sentences)
const tag = (c, s, x, y, a, col = '210,222,255', size = 20) => label(c, s, x, y, a, size, col, 6);
// ghost: two superposed states alternating
const ghostA = (t, k = 0) => .55 + .45 * Math.sin(t * 2.4 + k * Math.PI);

// close-up of a single river channel: smooth banks + streaming water + optional rider
function channelClose(c, t, a = 1, rider = 1, col = ICE) {
  if (a <= 0) return; const B = (x, s) => 540 + s * (95 + 18 * Math.sin(x / 260 + .6)) + 60 * Math.sin(x / 420 + t * .05);
  for (const s of [-1, 1]) { const P = []; for (let x = 160; x <= 1760; x += 16) P.push([x, B(x, s)]); gl(c, P, 1, col, 1.6, .7 * a); const P2 = P.map(q => [q[0], q[1] + s * 26]); gl(c, P2, 1, DIM, 1, .2 * a); }
  for (let k = 0; k < 70; k++) { const R = rng(k + 11), lane = R() * 1.6 - .8, x = 160 + ((t * (90 + 40 * R()) + R() * 1600) % 1600), y = lerp(B(x, -1), B(x, 1), .5 + lane * .5); star(c, x, y, a * .55 * Math.sin(Math.PI * (x - 160) / 1600), 1.4, '200,225,255'); }
  if (rider > 0) { const x = 960 + 30 * Math.sin(t * .4); node(c, x, (B(x, -1) + B(x, 1)) / 2 + 8 * Math.sin(t * 1.3), rider * a, .8); }
}
