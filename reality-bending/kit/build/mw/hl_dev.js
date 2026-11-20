// YOU'RE HALLUCINATING REALITY — title + devices for this video (cards and older devices come from M0.js)
function cr(P, seg = 8) { const o = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
  for (let j = 0; j < seg; j++) { const u = j / seg, u2 = u * u, u3 = u2 * u; const f = k => .5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3); o.push([f(0), f(1)]); } }
  o.push(P[P.length - 1]); return o; }
// (colour constants from the video build are left out here: the thumbnail page already defines its own)
function arrow(c, A0, B0, p, col = GOLD, wd = 1.6, a = 1, hs = 14) { gl(c, [A0, B0], p, col, wd, a); if (p > .9) { const an = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), k = (p - .9) * 10; for (const s of [-1, 1]) gl(c, [B0, [B0[0] - Math.cos(an + s * .45) * hs, B0[1] - Math.sin(an + s * .45) * hs]], k, col, wd, a); } }
function dashed(c, A0, B0, p, col = DIM, wd = 1.2, a = 1, n = 16) { for (let k = 0; k < n; k += 2) { if (k / n > p) break; gl(c, [lerp2(A0, B0, k / n), lerp2(A0, B0, Math.min(p, (k + 1) / n))], 1, col, wd, a); } }
function dashPts(c, P, p, col = DIM, wd = 1.2, a = 1, every = 2) { for (let k = 0; k < P.length - 1; k += every * 2) { if (k / P.length > p) break; gl(c, P.slice(k, k + every + 1), 1, col, wd, a); } }
function pulses(c, pts, t, o = {}) { const { n = 5, sp = .25, col = WARM, a = 1, r = 8, rev = false, ph = 0 } = o; if (a <= 0) return; const cum = cumLen(pts);
  for (let k = 0; k < n; k++) { let u = (((t * sp + k / n + ph) % 1) + 1) % 1; const q = pointAt(pts, rev ? 1 - u : u, cum); G(c, q[0], q[1], r, col, a * Math.sin(Math.PI * u)); G(c, q[0], q[1], r * .35, '255,250,240', a * Math.sin(Math.PI * u)); } }
function eye(c, cx, cy, s, p, col = ICE, a = 1, o = {}) {
  const { look = [0, 0], open = 1, iris = GOLD, ir = 30, pupil = 1, lash = 0 } = o, wd = 100 * s, h = 46 * s * Math.max(.03, open);
  gl(c, quadPts([cx - wd, cy], [cx, cy - h * 2], [cx + wd, cy], 24), p, col, 1.8, a); gl(c, quadPts([cx - wd, cy], [cx, cy + h * 2], [cx + wd, cy], 24), p, col, 1.8, a);
  const ia = a * clamp((open - .3) * 2.2); if (ia > 0) { const ix = cx + look[0] * s, iy = cy + look[1] * s; ring(c, ix, iy, ir * s, clamp(p * 1.4 - .3), iris, .85 * ia, 1.6); G(c, ix, iy, ir * s * 1.1, iris, .22 * ia * p); if (pupil) G(c, ix, iy, 9 * s, '255,245,225', .9 * ia * p); }
  if (lash > 0) for (let k = -3; k <= 3; k++) { const x = cx + k * wd * .26, y = cy + h * (1 - Math.pow(k / 3.85, 2)); gl(c, [[x, y], [x + k * 3 * s, y + 16 * s]], p, col, 1.2, .7 * a * lash); }
}
const _br = {};
function brain(c, cx, cy, s, p, col = ICE, a = 1, o = {}) {
  let B = _br.b; if (!B) { const out = [], n = 240;
    for (let i = 0; i <= n; i++) { const u = -Math.PI + i / n * TAU, cs = Math.cos(u), sn = Math.sin(u), top = clamp(-sn * 1.6 + .6), r = 1 + .055 * top * Math.abs(Math.sin(u * 6.5 + .4)); out.push([190 * r * cs, (sn > 0 ? 112 : 150) * r * sn]); }
    B = _br.b = { out, folds: [bez([-150, -10], [-90, -70], [-40, 10], [20, -50], 20), bez([-60, -120], [-20, -80], [30, -110], [70, -60], 20), bez([40, -20], [80, -60], [120, -10], [160, -40], 20), bez([-110, 50], [-60, 20], [-10, 70], [50, 40], 20), bez([-10, -135], [0, -95], [-30, -60], [-5, -25], 16)],
      cereb: circlePts(118, 92, 60, 20, -.6, 2.5, 42), stem: [[28, 104], [46, 150], [58, 190]], stem2: [[76, 128], [86, 162], [94, 190]] }; }
  const f = o.flip ? -1 : 1, T = P => P.map(q => [cx + q[0] * s * f, cy + q[1] * s]);
  if (o.glow) G(c, cx, cy - 10 * s, 250 * s, o.glowCol || col, o.glow * a * p);
  gl(c, T(B.out), p, col, 2, a); B.folds.forEach((fd, i) => gl(c, T(fd), clamp(p * 1.5 - .3 - i * .08), col, 1.2, .5 * a));
  gl(c, T(B.cereb), clamp(p * 1.4 - .3), col, 1.5, .8 * a); gl(c, T(B.stem), clamp(p * 1.4 - .4), col, 1.5, .7 * a); gl(c, T(B.stem2), clamp(p * 1.4 - .4), col, 1.5, .7 * a);
}
const HEADP = cr([[-.5, 1.62], [-.62, 1.1], [-.95, .6], [-1.06, -.1], [-.9, -.8], [-.45, -1.25], [.15, -1.36], [.65, -1.12], [.92, -.62], [.99, -.2], [1.03, -.04], [.99, .12], [1.25, .44], [1.03, .52], [1.09, .64], [.98, .71], [1.06, .82], [.96, .93], [.99, 1.12], [.72, 1.29], [.3, 1.24], [.22, 1.62]], 6);
function head(c, cx, cy, s, p, col = DIM, a = 1, flip = 1) { gl(c, HEADP.map(q => [cx + q[0] * 100 * s * flip, cy + q[1] * 100 * s]), p, col, 1.8, a); }
const HANDP = [[-38, 0], [-46, -70], [-50, -96], [-51, -150], [-42, -161], [-33, -150], [-32, -102], [-31, -172], [-21, -183], [-11, -172], [-10, -105], [-9, -186], [1, -197], [11, -186], [12, -104], [14, -176], [24, -187], [34, -176], [35, -98], [41, -78], [72, -112], [84, -116], [88, -103], [63, -52], [45, -20], [38, 0]];
function hand(c, cx, cy, s, p, col = ICE, a = 1, o = {}) { const { flip = 1, rot = 0, curl = 0, wd = 1.7 } = o;
  gl(c, cr(HANDP.map(q => { let x = q[0], y = q[1]; if (y < -100) y = -100 + (y + 100) * (1 - .62 * curl); else if (x > 45) { x = 45 + (x - 45) * (1 - .5 * curl); } const r = rotP([x * s * flip, y * s], rot); return [cx + r[0], cy + r[1]]; }), 4), p, col, wd, a); }
const DRESSP = [[-28, -150], [-52, -150], [-44, -100], [-34, -40], [-88, 150], [88, 150], [34, -40], [44, -100], [52, -150], [28, -150], [0, -126], [-28, -150]];
function dress(c, cx, cy, s, p, colA, colB, a = 1, o = {}) { const P = DRESSP.map(q => [cx + q[0] * s, cy + q[1] * s]), fa = clamp((p - .3) * 1.6) * a;
  if (fa > 0) { c.save(); c.beginPath(); P.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.clip();
    for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(${k % 2 ? colB : colA},${(k % 2 ? (o.bB ?? .5) : (o.bA ?? .5)) * fa})`; c.fillRect(cx - 100 * s, cy + (-150 + k * 34) * s, 200 * s, 34 * s + 1); } c.restore(); }
  gl(c, P, p, o.line || ICE, 1.6, a); }
function maskFace(c, cx, cy, s, ang, p, col = ICE, a = 1, conv = 1) { const kx = Math.cos(ang), ak = Math.max(.04, Math.abs(kx)), sh = Math.sin(ang) * 26 * s * conv, X = x => cx + x * s * kx;
  gl(c, circlePts(cx, cy, 112 * s * ak, 48, 0, TAU, 150 * s), p, col, 1.8, a); const q = clamp(p * 1.4 - .3) , fa = a * clamp(ak * 4 - .3);
  for (const sx of [-1, 1]) gl(c, circlePts(X(sx * 42) + sh * .6, cy - 38 * s, 20 * s * ak, 20, 0, TAU, 11 * s), q, col, 1.4, .9 * fa);
  gl(c, [[X(0) + sh * .3, cy - 30 * s], [X(0) + sh * 1.5, cy + 30 * s], [X(-14) + sh, cy + 36 * s]], q, col, 1.4, .9 * fa);
  gl(c, quadPts([X(-36) + sh * .8, cy + 78 * s], [X(0) + sh * .9, cy + 98 * s], [X(36) + sh * .8, cy + 78 * s], 12), q, col, 1.4, .9 * fa); }
const APEP = [cr([[-58, -168], [-20, -205], [40, -190], [78, -120], [70, -40], [62, 0]]), cr([[-52, -150], [-78, -90], [-70, -30], [-84, 0]]), cr([[-34, -120], [-50, -60], [-52, 0]]), cr([[-30, -112], [0, -70], [22, -30], [20, 0]]), [[-84, 0], [-52, 0]], [[20, 0], [62, 0]], circlePts(-62, -186, 27, 28), [[-86, -192], [-66, -200], [-48, -192]]];
function ape(c, x, y, s, p, col = VIO, a = 1, bob = 0) { APEP.forEach((P, i) => gl(c, P.map(q => [x + q[0] * s, y + q[1] * s + (i === 1 || i === 2 ? 0 : bob)]), clamp(p * 1.3 - i * .04), col, 1.8, a)); }
function stick(c, x, y, s, p, col = ICE, a = 1, o = {}) { const S = q => [x + q[0] * s, y + q[1] * s]; ring(c, x, y - 150 * s, 24 * s, p, col, .9 * a, 1.6);
  gl(c, [S([0, -126]), S([0, 0])], p, col, 1.7, a); gl(c, [S([0, 0]), S([-38, 112])], p, col, 1.7, a); gl(c, [S([0, 0]), S([38, 112])], p, col, 1.7, a);
  gl(c, [S([0, -104]), S([-52, -58]), S([-70, 4])], p, col, 1.7, a); gl(c, [S([0, -104]), S([52, -58])], p, col, 1.7, a); if (!o.noFore) gl(c, [S([52, -58]), S([70, 4])], p, col, 1.7, a);
  return { head: S([0, -150]), elbow: S([52, -58]), handR: S([70, 4]), handL: S([-70, 4]), toe: S([38, 112]), hip: S([0, 0]), neck: S([0, -126]) }; }
function bird(c, x, y, s, fl, a = 1, col = VIO) { for (const sx of [-1, 1]) gl(c, quadPts([x, y], [x + sx * 22 * s, y - (16 + 12 * fl) * s], [x + sx * 44 * s, y - 2 * s + 8 * fl * s], 8), 1, col, 1.3, a); }
function inCircle(c, x, y, r, fn) { c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); fn(); c.restore(); }
// Adelson-style board: 5x5 skewed tiles. A = dark tile in the light, B = light tile in the shadow (drawn at the same brightness).
const CK = { x0: 725, y0: 365 };
const ckP = (i, j) => [CK.x0 + i * 110 - j * 40, CK.y0 + j * 62 + i * 8];
const ckC = (i, j) => { const a0 = ckP(i, j), b0 = ckP(i + 1, j + 1); return [(a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2]; };
const ckSh = (i, j) => (i + j === 4 || i + j === 5) && i <= 3;
function checker(c, p, a = 1, sh = 1) { for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const q = clamp(p * 1.6 - (i + j) * .07); if (q <= 0) continue; const P = [ckP(i, j), ckP(i + 1, j), ckP(i + 1, j + 1), ckP(i, j + 1)], light = (i + j) % 2 === 0, s = ckSh(i, j) ? sh : 0;
    const al = lerp(light ? .3 : .115, light ? .115 : .035, s); c.fillStyle = `rgba(${ICE},${al * q * a})`; c.beginPath(); P.forEach((v, k) => k ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath(); c.fill(); gl(c, [...P, P[0]], q, DIM, .8, .25 * a); } }

SC.title = (c, t, D) => {
  const C0 = [960, 700], g = io(t, .2, 2.2);
  for (let k = 0; k < 13; k++) { const an = -Math.PI + (k + .5) * Math.PI / 13, pk2 = clamp(g * 1.3 - Math.abs(k - 6) * .05), r0 = 1.25, r1 = 1.25 + 1.1 * pk2 + .05 * Math.sin(t * 1.4 + k);
    dashed(c, [C0[0] + Math.cos(an) * 210 * r0, C0[1] + Math.sin(an) * 110 * r0], [C0[0] + Math.cos(an) * 210 * r1, C0[1] + Math.sin(an) * 110 * r1], 1, k % 2 ? GOLD : DIM, 1.1, .5 * pk2, 10); }
  eye(c, C0[0], C0[1], 2, g, ICE, .95, { iris: GOLD, ir: 34, look: [7 * Math.sin(t * .8), 0] });
  gold(c, 'YOU’RE HALLUCINATING REALITY', 960, 262, 52, ap(t, .4, .9), 8);
  gold(c, 'RIGHT NOW', 960, 346, 60, ap(t, .7, .9), 12);
  serif(c, '(no, seriously)', 960, 420, ap(t, 1.4, .8), 44);
};
