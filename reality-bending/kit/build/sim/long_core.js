// LONG-FORM COSMIC GEOMETRY ENGINE — copy for "Every Version of You Already Exists (No, Seriously)"
// Stateless: every frame is a pure function of global time T, so chunks can render in parallel.
const A = () => SCENES[0].api;
let SCALE = 1;
const GOLD = '255,196,120', ICE = '185,210,255', WARM = '255,215,160', RED = '255,105,125', VIO = '190,140,255', DIM = '150,180,255', WHITE = '240,245,255';
const G = (c, x, y, r, col, a) => { if (a > .004 && r > .5 && Number.isFinite(x + y + r)) A().glowDot(c, x, y, r, col, a); };
function gl(c, pts, p, col = ICE, w = 2.2, a = 1, cum) { if (p <= 0 || a <= 0) return; for (const [lw, aa] of [[w * 5, .06], [w * 2, .16], [w, .8]]) { c.beginPath(); polyPartial(c, pts, p, cum); c.lineWidth = lw; c.strokeStyle = `rgba(${col},${aa * a})`; c.stroke(); } }
function ring(c, x, y, r, p, col = GOLD, a = .8, w = 1.4, a0 = 0) { if (p <= 0 || a <= 0 || r <= 0) return; for (const [lw, aa] of [[w * 5, .05], [w, .7]]) { c.beginPath(); c.arc(x, y, r, a0, a0 + TAU * clamp(p)); c.lineWidth = lw; c.strokeStyle = `rgba(${col},${aa * a})`; c.stroke(); } }
function ell(c, x, y, rx, ry, p, col, a, w = 1.4, a0 = 0) { c.save(); c.translate(x, y); c.scale(1, ry / rx); ring(c, 0, 0, rx, p, col, a, w, a0); c.restore(); }
function gold(c, s, x, y, size, a, ls = 10, font = 'Cinzel', wgt = 600) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'source-over'; c.textAlign = 'center'; c.font = `${wgt} ${size}px ${font}`; c.letterSpacing = `${ls}px`; c.shadowColor = 'rgba(255,190,110,.9)'; c.shadowBlur = 24 * SCALE; c.fillStyle = `rgba(255,226,170,${a})`; c.fillText(s, x + ls / 2, y); c.restore(); }
function label(c, s, x, y, a, size = 22, col = '210,222,255', ls = 7) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'source-over'; c.textAlign = 'center'; c.font = `600 ${size}px Cinzel`; c.letterSpacing = `${ls}px`; c.shadowColor = 'rgba(140,170,255,.85)'; c.shadowBlur = 14 * SCALE; c.fillStyle = `rgba(${col},${a})`; c.fillText(s, x + ls / 2, y); c.restore(); }
function serif(c, s, x, y, a, size = 36, col = '215,226,255') { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'source-over'; c.textAlign = 'center'; c.font = `italic 400 ${size}px Cormorant`; c.letterSpacing = '1px'; c.shadowColor = 'rgba(140,170,255,.6)'; c.shadowBlur = 12 * SCALE; c.fillStyle = `rgba(${col},${a})`; c.fillText(s, x, y); c.restore(); }
function mandala(c, cx, cy, R, t, p, a = 1, col = GOLD, dir = 1) {
  c.save(); c.translate(cx, cy); c.rotate(t * .12 * dir);
  for (let k = 0; k < 7; k++) { const x = k ? Math.cos(k * TAU / 6) * R : 0, y = k ? Math.sin(k * TAU / 6) * R : 0; ring(c, x, y, R, clamp(p * 1.4 - k * .06), col, .8 * a, 1.2, k); }
  ring(c, 0, 0, R * 2, p, col, .8 * a);
  for (const off of [0, Math.PI]) { const tri = [0, 1, 2, 0].map(i => [Math.cos(off - Math.PI / 2 + i * TAU / 3) * R * 2, Math.sin(off - Math.PI / 2 + i * TAU / 3) * R * 2]); gl(c, tri, clamp(p * 1.3 - .25), col, 1.2, .8 * a); }
  c.rotate(-t * .25 * dir); ring(c, 0, 0, R * 2.45, clamp(p * 1.2 - .2), col, .6 * a); ring(c, 0, 0, R * 2.6, clamp(p * 1.2 - .3), col, .5 * a);
  const tp = clamp(p * 1.2 - .35); c.lineWidth = 1.1; c.strokeStyle = `rgba(${col},${.5 * a})`;
  for (let k = 0; k < 48 * tp; k++) { const an = k * TAU / 48, r0 = R * 2.45, r1 = R * (k % 4 ? 2.52 : 2.6); c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); c.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); c.stroke(); }
  c.restore();
}
// "you": the warm node used everywhere
function node(c, x, y, a = 1, s = 1, col = WARM) { G(c, x, y, 90 * s, col, .55 * a); G(c, x, y, 20 * s, '255,245,225', a); }
function star(c, x, y, a = 1, r = 3, col = '200,215,255') { if (a <= 0) return; G(c, x, y, r * 8, col, .6 * a); c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function orb(c, x, y, r, a, inner = '90,50,140', outer = '10,5,25', rim = VIO) {
  if (a <= 0 || r <= 0) return; G(c, x, y, r * 2.6, rim, .35 * a);
  c.save(); c.globalCompositeOperation = 'source-over'; const g = c.createRadialGradient(x - r * .3, y - r * .3, 2, x, y, r); g.addColorStop(0, `rgba(${inner},${a})`); g.addColorStop(1, `rgba(${outer},${a})`); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore();
  ring(c, x, y, r + 5, 1, rim, .7 * a, 1.6);
}
const ap = (t, t0, d = .5) => E.out(inv(t0, t0 + d, t));
const io = (t, t0, d = .8) => E.inOut(inv(t0, t0 + d, t));
const MISS = new Set(); let CUR_ID = '';
const w = (s, n = 0, fb = 0) => { const r = wt(s, n, NaN); if (Number.isNaN(r)) { MISS.add(CUR_ID + ':' + s + ':' + n); return fb; } return r; };
const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const rotP = (p, an) => [p[0] * Math.cos(an) - p[1] * Math.sin(an), p[0] * Math.sin(an) + p[1] * Math.cos(an)];

// ---- glyph library: each returns a list of polylines (drawn in order with a shared progress)
function GL(name, x, y, s = 1, rot = 0) {
  const T = pts => pts.map(p => { const q = rotP([p[0] * s, p[1] * s], rot); return [x + q[0], y + q[1]]; });
  const C = (cx, cy, r, a0 = 0, a1 = TAU, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };
  const NG = (n, r, off = -Math.PI / 2) => { const o = []; for (let i = 0; i <= n; i++) o.push([Math.cos(off + i * TAU / n) * r, Math.sin(off + i * TAU / n) * r]); return o; };
  let P;
  switch (name) {
    case 'hex': P = [NG(6, 50, 0)]; break;
    case 'tri': P = [NG(3, 55)]; break;
    case 'diamond': P = [[[0, -55], [40, 0], [0, 55], [-40, 0], [0, -55]]]; break;
    case 'square': P = [[[-42, -42], [42, -42], [42, 42], [-42, 42], [-42, -42]]]; break;
    case 'circle': P = [C(0, 0, 46)]; break;
    case 'crystal': P = [[[0, -70], [32, -30], [32, 40], [0, 72], [-32, 40], [-32, -30], [0, -70]], [[-32, -30], [0, -10], [32, -30]], [[0, -10], [0, 72]]]; break;
    case 'book': P = [[[-26, -60], [26, -60], [26, 60], [-26, 60], [-26, -60]], [[-26, -40], [26, -40]], [[-26, 40], [26, 40]]]; break;
    case 'play': P = [[[-24, -40], [46, 0], [-24, 40], [-24, -40]], C(0, 0, 64)]; break;
    case 'envelope': P = [[[-55, -36], [55, -36], [55, 36], [-55, 36], [-55, -36]], [[-55, -36], [0, 8], [55, -36]]]; break;
    case 'page': P = [[[-38, -50], [24, -50], [38, -36], [38, 50], [-38, 50], [-38, -50]], [[-24, -26], [24, -26]], [[-24, -6], [24, -6]], [[-24, 14], [24, 14]], [[-24, 34], [8, 34]]]; break;
    case 'call': P = [C(0, 0, 12), C(0, 0, 30, -.8, .8, 14), C(0, 0, 48, -.8, .8, 18), C(0, 0, 30, Math.PI - .8, Math.PI + .8, 14), C(0, 0, 48, Math.PI - .8, Math.PI + .8, 18)]; break;
    case 'door': P = [[[-48, 70], [-48, -20], ...C(0, -20, 48, Math.PI, TAU, 24).slice(1), [48, 70]], [[-70, 70], [70, 70]]]; break;
    case 'hourglass': P = [[[-40, -60], [40, -60], [4, 0], [40, 60], [-40, 60], [-4, 0], [-40, -60]], [[-50, -60], [50, -60]], [[-50, 60], [50, 60]]]; break;
    case 'crown': P = [[[-55, 30], [-55, -30], [-28, 0], [0, -40], [28, 0], [55, -30], [55, 30], [-55, 30]]]; break;
    case 'heart': { const o = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU; o.push([16 * Math.pow(Math.sin(a), 3) * 3.3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 3.3]); } P = [o]; break; }
    case 'hook': P = [[[0, -80], [0, 20], ...C(-22, 20, 22, 0, Math.PI, 16).slice(1), [-44, 4]]]; break;
    case 'eye': P = [[...quadPts([-70, 0], [0, -56], [70, 0], 16), ...quadPts([70, 0], [0, 56], [-70, 0], 16)], C(0, 0, 20)]; break;
    case 'flag': P = [[[-20, 60], [-20, -60]], [[-20, -60], [40, -40], [-20, -16]]]; break;
    case 'bolt': P = [[[10, -64], [-24, 6], [4, 6], [-10, 64], [28, -12], [0, -12], [10, -64]]]; break;
    case 'swirl': { const o = []; for (let a = 0; a < TAU * 2.2; a += .12) o.push([Math.cos(a) * a * 4.6, Math.sin(a) * a * 4.6]); P = [o]; break; }
    case 'arrowUp': P = [[[0, 60], [0, -60]], [[-30, -30], [0, -60], [30, -30]]]; break;
    case 'check': P = [[[-30, 2], [-8, 26], [34, -26]]]; break;
    case 'cross': P = [[[-30, -30], [30, 30]], [[30, -30], [-30, 30]]]; break;
    case 'q': P = [[...C(0, -22, 30, Math.PI * 1.05, Math.PI * 2.35, 24), [0, 22]], C(0, 52, 3, 0, TAU, 8)]; break;
    case 'dollar': P = [[[30, -32], ...C(0, -18, 26, -.4, Math.PI * .5, 10).reverse(), ...C(0, -18, 26, Math.PI * .5, Math.PI * 1.5, 10).slice(1), ...C(0, 18, 26, -Math.PI * .5, Math.PI * .5, 12).slice(1), [-30, 30]], [[0, -60], [0, 60]]]; break;
    case 'flask': P = [[[-14, -60], [-14, -14], [-50, 52], [50, 52], [14, -14], [14, -60]], [[-22, -60], [22, -60]], [[-34, 24], [34, 24]]]; break;
    case 'gauge': P = [C(0, 0, 60, Math.PI, TAU, 30), [[-60, 0], [60, 0]]]; break;
    case 'scales': P = [[[0, -60], [0, 60]], [[-50, 60], [50, 60]], [[-80, -40], [80, -40]]]; break;
    case 'atom': P = [C(0, 0, 8), (() => { const o = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * TAU; o.push(rotP([Math.cos(a) * 64, Math.sin(a) * 22], .5)); } return o; })(), (() => { const o = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * TAU; o.push(rotP([Math.cos(a) * 64, Math.sin(a) * 22], -.5)); } return o; })(), (() => { const o = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * TAU; o.push([Math.cos(a) * 22, Math.sin(a) * 64]); } return o; })()]; break;
    case 'train': P = [[[-80, 20], [80, 20]], [[-70, 20], [-70, -20], [-10, -20], [-10, 20]], [[0, 20], [0, -20], [60, -20], [70, 0], [70, 20]]]; break;
    case 'battery': P = [[[-60, -30], [50, -30], [50, 30], [-60, 30], [-60, -30]], [[50, -12], [62, -12], [62, 12], [50, 12]]]; break;
    case 'lens': P = [C(0, 0, 60), C(0, 0, 50, -2.4, -1.2, 14)]; break;
    case 'sun': { const o = [C(0, 0, 36)]; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; o.push([[Math.cos(a) * 50, Math.sin(a) * 50], [Math.cos(a) * (i % 2 ? 62 : 74), Math.sin(a) * (i % 2 ? 62 : 74)]]); } P = o; break; }
    case 'person': P = [C(0, -34, 16), [[-30, 40], ...C(0, 40, 30, Math.PI, TAU, 16).slice(1)]]; break;
    case 'moon': P = [[...C(0, 0, 60, Math.PI * .35, Math.PI * 1.65, 40), ...C(26, 0, 48, Math.PI * 1.5, Math.PI * .5, 40).reverse().filter((q, i) => i > 0)]]; break;
    case 'ankh': P = [C(0, -46, 26, 0, TAU, 40).map(q => [q[0] * .8, q[1] * 1.15 - 6]), [[0, -20], [0, 80]], [[-46, -6], [46, -6]]]; break;
    case 'pyramid': P = [[[-80, 50], [0, -70], [80, 50], [-80, 50]], [[0, -70], [22, 50]], [[-40, -10], [40, -10]]]; break;
    case 'phone': P = [[[-26, -50], [26, -50], [26, 50], [-26, 50], [-26, -50]], [[-8, 38], [8, 38]]]; break;
    case 'briefcase': P = [[[-60, -30], [60, -30], [60, 44], [-60, 44], [-60, -30]], [[-22, -30], [-22, -48], [22, -48], [22, -30]], [[-60, 4], [60, 4]]]; break;
    case 'mask': P = [[...quadPts([-60, -20], [0, -50], [60, -20], 16), ...quadPts([60, -20], [50, 40], [0, 50], 12), ...quadPts([0, 50], [-50, 40], [-60, -20], 12)], C(-24, -6, 10), C(24, -6, 10), quadPts([-18, 24], [0, 34], [18, 24], 8)]; break;
    case 'cat': P = [C(0, -40, 22), [[-17, -53], [-15, -74], [-4, -61]], [[17, -53], [15, -74], [4, -61]], [...quadPts([-11, -19], [-46, 38], [-26, 62], 14), [26, 62], ...quadPts([26, 62], [46, 38], [11, -19], 14).slice(1)], quadPts([26, 60], [70, 60], [58, 18], 14)]; break;
    case 'chip': { const o = [[[-50, -50], [50, -50], [50, 50], [-50, 50], [-50, -50]], [[-24, -24], [24, -24], [24, 24], [-24, 24], [-24, -24]]]; for (let i = -1.5; i <= 1.5; i++) { const v = i * 22; o.push([[v, -50], [v, -66]], [[v, 50], [v, 66]], [[-50, v], [-66, v]], [[50, v], [66, v]]); } P = o; break; }
    case 'pentagon': P = [NG(5, 64), NG(5, 36)]; break;
    case 'molecule': { const o = [NG(8, 42)]; for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * TAU / 8; o.push(C(Math.cos(a) * 42, Math.sin(a) * 42, 7, 0, TAU, 12)); o.push([[Math.cos(a) * 49, Math.sin(a) * 49], [Math.cos(a) * 64, Math.sin(a) * 64]]); } P = o; break; }
    case 'shield': P = [[[0, -60], [46, -42], [42, 16], [0, 62], [-42, 16], [-46, -42], [0, -60]]]; break;
    case 'glass': P = [[[-26, -50], [26, -50], [12, 20], [-12, 20], [-26, -50]], [[0, 20], [0, 52]], [[-22, 52], [22, 52]]]; break;
    default: P = [C(0, 0, 40)];
  }
  return P.map(T);
}
function glyph(c, name, x, y, s, p, col = GOLD, wd = 1.8, a = 1, rot = 0) {
  if (p <= 0 || a <= 0) return;
  if (name === 'dollar') { c.save(); c.translate(x, y); c.rotate(rot); c.font = `500 ${150 * s}px Cormorant`; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [lw, aa] of [[wd * 5, .06], [wd * 2, .16], [wd, .85]]) { c.lineWidth = lw; c.strokeStyle = `rgba(${col},${aa * a * p})`; c.strokeText('$', 0, 4 * s); } c.restore(); return; } const P = GL(name, x, y, s, rot); const n = P.length;
  P.forEach((pts, i) => gl(c, pts, clamp(p * n - i), col, wd, a));
}

// ---- reusable devices
function tracksFrom(o, ends, bend = .55) { return ends.map(e => bez(o, [lerp(o[0], e[0], bend), o[1]], [lerp(o[0], e[0], bend * .85), e[1]], e, 48)); }
function lattice(c, t, p, o = {}) {
  const { cx = 960, cy = 520, nx = 4, ny = 2, nz = 4, sp = 120, ry = t * .18 + .4, rx = .32, f = 900, zoff = 1300, hl = null, hlA = 0, col = '150,180,255' } = o; const pts = [];
  for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) for (let k = -nz; k <= nz; k++) { let x = i * sp, y = j * sp, z = k * sp;[x, z] = [x * Math.cos(ry) - z * Math.sin(ry), x * Math.sin(ry) + z * Math.cos(ry)];[y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)]; const zz = z + zoff; pts.push([cx + x * f / zz, cy + y * f / zz, zz, i, j, k]); }
  const idx = (i, j, k) => ((i + nx) * (2 * ny + 1) + (j + ny)) * (2 * nz + 1) + (k + nz);
  c.lineWidth = 1; for (const q of pts) if (q[3] < nx) { const r = pts[idx(q[3] + 1, q[4], q[5])]; c.strokeStyle = `rgba(${col},${.1 * p * zoff / q[2]})`; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(r[0], r[1]); c.stroke(); }
  pts.forEach((q, n) => { if (n / pts.length > p * 1.15) return; const a = clamp(zoff / q[2] - .3); G(c, q[0], q[1], 14 * zoff / q[2], '170,200,255', .45 * a); c.fillStyle = `rgba(235,242,255,${.9 * a})`; c.beginPath(); c.arc(q[0], q[1], 2.2 * zoff / q[2], 0, TAU); c.fill(); });
  if (hl) for (const [i, j, k] of hl) { const q = pts[idx(i, j, k)]; G(c, q[0], q[1], 70 * zoff / q[2], WARM, .8 * hlA); star(c, q[0], q[1], hlA, 4 * zoff / q[2], WARM); }
  return { pts, idx };
}
// perspective fabric grid with a height function h(x,z) (positive = down into the screen)
function fabric(c, h, o = {}) {
  const { cy = 520, base = 260, f = 800, z0 = 900, xs = 1100, zs = 600, a = 1, col = '150,180,255' } = o;
  const P = (x, z) => { const d = h(x, z), zz = z + z0; return [960 + x * f / zz, cy + (base + d) * f / zz]; };
  for (let z = -zs; z <= zs; z += 60) { const pts = []; for (let x = -xs; x <= xs; x += 40) pts.push(P(x, z)); gl(c, pts, 1, col, 1, .33 * a); }
  for (let x = -xs; x <= xs; x += 80) { const pts = []; for (let z = -zs; z <= zs; z += 40) pts.push(P(x, z)); gl(c, pts, 1, col, 1, .22 * a); }
  return P;
}
function pendulum(c, PV, L, ang, a = 1, o = {}) {
  const { col = '255,200,130', bob = null, r = 16, trail = null, rod = '220,230,255' } = o; if (a <= 0) return;
  const b = [PV[0] + Math.sin(ang) * L, PV[1] + Math.cos(ang) * L];
  if (trail) { for (let i = 1; i < trail.length; i++) { c.beginPath(); c.moveTo(trail[i - 1][0], trail[i - 1][1]); c.lineTo(trail[i][0], trail[i][1]); c.lineWidth = 3 * r * (1 - i / trail.length); c.strokeStyle = `rgba(${col},${.16 * a * (1 - i / trail.length)})`; c.stroke(); } }
  gl(c, [PV, b], 1, rod, 1.3, .75 * a); G(c, PV[0], PV[1], 26, '200,215,255', .7 * a);
  G(c, b[0], b[1], r * 9, col, .32 * a); G(c, b[0], b[1], r * 3, '255,235,200', .85 * a);
  if (bob) glyph(c, bob, b[0], b[1], r / 30, 1, col, 1.6, a); else { c.fillStyle = `rgba(255,250,240,${a})`; c.beginPath(); c.arc(b[0], b[1], r, 0, TAU); c.fill(); }
  return b;
}
function frameRect(c, x, y, wd, ht, p, col = GOLD, a = 1, wl = 2) { gl(c, [[x - wd / 2, y - ht / 2], [x + wd / 2, y - ht / 2], [x + wd / 2, y + ht / 2], [x - wd / 2, y + ht / 2], [x - wd / 2, y - ht / 2]], p, col, wl, a); }
function wave(x, ph, amp, k = 170, y0 = 600) { return y0 + amp * Math.sin(x / k - ph); }
// cached branching tree (for "surfing across the variants")
const _trees = {};
function treeGen(seed, O, len = 230, depthMax = 6, target = [1640, 430]) {
  const key = seed + ':' + O; if (_trees[key]) return _trees[key];
  const T = rng(seed), segs = [], leaves = [];
  function grow(x, y, ang, L, d, t0, parent) {
    const bend = (T() - .5) * .5, ex = x + Math.cos(ang) * L, ey = y + Math.sin(ang) * L, cc = [x + Math.cos(ang - bend) * L * .55, y + Math.sin(ang - bend) * L * .55];
    const s = { pts: quadPts([x, y], cc, [ex, ey], 12), d, t0, dur: .45, parent }; s.cum = cumLen(s.pts); segs.push(s);
    if (d >= depthMax) { leaves.push(s); return; }
    const nk = d < 1 ? 3 : (T() < .22 ? 3 : 2), spread = lerp(.55, .22, d / depthMax);
    for (let k = 0; k < nk; k++) { let a = ang + lerp(-spread, spread, k / (nk - 1)) + (T() - .5) * .12; a = clamp(a, -.9, .9); grow(ex, ey, a, L * (.72 + T() * .24), d + 1, t0 + .38, s); }
  }
  grow(O[0], O[1], 0, len, 0, 0, null);
  let best = leaves[0], bd = 1e9; for (const l of leaves) { const q = l.pts[l.pts.length - 1], dd = Math.hypot(q[0] - target[0], q[1] - target[1]); if (dd < bd) { bd = dd; best = l; } }
  const chosen = []; for (let s = best; s; s = s.parent) chosen.unshift(s);
  const path = chain(...chosen.map(s => s.pts)); const res = { segs, leaves, chosen, path, cum: cumLen(path) }; _trees[key] = res; return res;
}
function drawTree(c, tr, t, grow = 1, dim = 1, hl = 0) {
  for (const s of tr.segs) { const p = E.out(inv(s.t0, s.t0 + s.dur, t * grow)); if (p <= 0) continue; const a = (1 - s.d / 8) * dim * (.8 + .2 * Math.sin(t * 3 + s.d * 1.7 + s.pts[0][1] * .02)); c.beginPath(); polyPartial(c, s.pts, p, s.cum); c.lineWidth = 2.4 - s.d * .25; c.strokeStyle = `rgba(185,210,255,${a * .55})`; c.stroke(); c.lineWidth = (2.4 - s.d * .25) * 5; c.strokeStyle = `rgba(110,150,255,${a * .06})`; c.stroke(); }
  for (const l of tr.leaves) { const p = inv(l.t0 + .4, l.t0 + .8, t * grow); if (p <= 0) continue; const q = l.pts[l.pts.length - 1]; G(c, q[0], q[1], 14 * p, '150,190,255', .5 * dim); }
  if (hl > 0) { gl(c, tr.path, E.inOut(hl), '255,214,150', 2.6, 1, tr.cum); const h = pointAt(tr.path, E.inOut(hl), tr.cum); G(c, h[0], h[1], 46, '255,220,160', .8); }
}

// ---- timeline engine
let STY = {}; const SC = {};
let NEB, STARS, VIG;
function bg(c, T, warp = 0) {
  c.fillStyle = '#03050c'; c.fillRect(0, 0, W, H);
  const s = 1.05 + .03 * Math.sin(T * .029), dx = 70 * Math.sin(T * .017), dy = 22 * Math.sin(T * .021);
  c.save(); c.translate(W / 2, H / 2); c.scale(s, s); c.translate(-W / 2 - dx, -H / 2 - dy);
  c.drawImage(NEB, -W * .07 + dx * .5, -H * .07 + dy * .5);
  c.globalCompositeOperation = 'lighter';
  for (const st of STARS) {
    const a = st.b * (.65 + .35 * Math.sin(T * 2.2 + st.ph)), x = st.x - W * .05 + dx * (1 - st.z) * .9, y = st.y - H * .05 + dy * (1 - st.z) * .6;
    if (warp > .01) { const vx = x - W / 2 - dx, vy = y - H / 2 - dy, L = warp * (.25 + st.z) * .45; c.strokeStyle = `rgba(205,220,255,${a * .75})`; c.lineWidth = st.s * 1.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + vx * L, y + vy * L); c.stroke(); }
    else { c.fillStyle = `rgba(205,220,255,${a * .8})`; c.beginPath(); c.arc(x, y, st.s, 0, TAU); c.fill(); }
  }
  c.restore(); c.globalCompositeOperation = 'source-over';
}
function resetCtx(g) { g.setTransform(SCALE, 0, 0, SCALE, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.shadowBlur = 0; g.shadowColor = 'transparent'; g.letterSpacing = '0px'; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash([]); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; }
function drawItem(c, it, lt, alpha, sc = 1, dx = 0) {
  if (alpha <= .002) return; WORDS = it.words || []; CUR_ID = it.id;
  c.save(); c.globalAlpha = alpha; c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
  const push = 1 + .035 * E.sine(clamp(lt / Math.max(it.dur, 1))); const k = sc * push;
  c.translate(W / 2 + dx, H / 2); c.scale(k, k); c.translate(-W / 2, -H / 2);
  const fn = SC[it.id]; if (fn) fn(c, lt, it.dur, it); else { gold(c, it.id, 960, 540, 40, 1); }
  c.restore();
}
function itemAt(T) { const I = LTL.items; let lo = 0, hi = I.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (I[m].t0 <= T) lo = m; else hi = m - 1; } return lo; }
window.frameLong = (f, q = .92) => {
  const T = f / FPS, cv = document.getElementById('c'), c = cv.getContext('2d'); resetCtx(c);
  const I = LTL.items, i = itemAt(T), it = I[i], lt = T - it.t0;
  const TR = it.trans || 'zoom', td = TR === 'cut' ? 0 : .7, prev = I[i - 1];
  // warp streaks around card boundaries
  let warp = 0; for (const j of [i, i + 1]) { const x = I[j]; if (x && x.kind === 'card') warp = Math.max(warp, Math.exp(-Math.pow((T - x.t0) / .28, 2)) * 1.1); }
  bg(c, T, warp);
  if (prev && lt < td) {
    const e = E.inOut(lt / td), plt = T - prev.t0;
    if (TR === 'drift') { drawItem(c, prev, plt, 1 - e, 1, -160 * e); drawItem(c, it, lt, e, 1, 160 * (1 - e)); }
    else { drawItem(c, prev, plt, 1 - e, 1 + .22 * e); drawItem(c, it, lt, e, .9 + .1 * e); }
  } else drawItem(c, it, lt, 1);
  resetCtx(c); c.drawImage(VIG, 0, 0);
  // fade from black at the very start, and out at the very end
  const fin = 1 - E.sine(clamp(T / .8)), fout = E.sine(clamp((T - (LTL.total - 1.2)) / 1.2)), bk = Math.max(fin, fout);
  if (bk > 0) { c.fillStyle = `rgba(0,0,0,${bk})`; c.fillRect(0, 0, W, H); }
  return q ? cv.toDataURL('image/jpeg', q) : null;
};
window.initLong = async (sc = 1) => {
  SCALE = sc; const cv0 = document.getElementById('c'); cv0.width = Math.round(W * sc); cv0.height = Math.round(H * sc);
  await Promise.all(['600 40px Cinzel', 'italic 400 40px Cormorant', '500 40px Cormorant'].map(f => document.fonts.load(f, 'Aa')));
  SCENES[0].setup(); NEB = A().neb; STARS = A().stars; VIG = A().vig; window.READY = true; return LTL.total;
};
