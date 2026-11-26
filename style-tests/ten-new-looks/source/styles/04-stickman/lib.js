// Deadpan Stick Figure: drawing library + rig
const INK = '#151515', RED = '#e3202b', PAPER = '#ffffff';
const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos;
const MARK = '"Permanent Marker"', HAND = '"Patrick Hand"';
let LW = 1; // global line width multiplier (for zoomed-out shots)

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, f) => a + (b - a) * f;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const EZ = {
  l: x => x, i: x => x * x * x, i2: x => x * x, o: x => 1 - Math.pow(1 - x, 3), o2: x => 1 - (1 - x) * (1 - x),
  io: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  s: x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2,
  b: x => { const c = 1.9, c3 = c + 1; return 1 + c3 * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  bb: x => { const c = 3.2, c3 = c + 1; return 1 + c3 * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  e: x => x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -9 * x) * Math.sin((x * 9 - .75) * (TAU / 3)) + 1,
  sp: x => x >= 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(11 * x) * (1 - x) - 0 * x,
  bo: x => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; },
};
const tw = (t, a, b, e = 'io') => EZ[e](seg(t, a, b));
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noise = (x, s = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i + s * 57.3) * 2 - 1, hash(i + 1 + s * 57.3) * 2 - 1, u); };
const pop = (t, t0, d = .35, e = 'b') => t < t0 ? 0 : EZ[e](seg(t, t0, t0 + d));
// linear glide with a quadratic ease-out over the last fraction k
const glide = (u, k = .3) => { u = clamp(u); const s = 1 / (1 - k / 2); return u < 1 - k ? s * u : 1 - s * (1 - u) * (1 - u) / (2 * k); };
const wrapA = a => { while (a > PI) a -= TAU; while (a < -PI) a += TAU; return a; };
const rotv = (x, y, th) => [x * cos(th) + y * sin(th), y * cos(th) - x * sin(th)];
// decaying bump: 0 before t0, rises fast, decays
const bump = (t, t0, up = .08, down = .35) => t < t0 ? 0 : t < t0 + up ? EZ.o((t - t0) / up) : 1 - EZ.s(clamp((t - t0 - up) / down));

// ---------- ink ribbon: variable-width hand line ----------
function ink(ctx, pts, w, o = {}) {
  if (w <= 0 || pts.length < 2) return;
  w *= LW;
  const seed = o.seed || 0, taper = o.taper ?? .35, wob = o.wob ?? .14;
  const P = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.ceil(len / (o.step || 14)));
    for (let k = 0; k < n; k++) { const f = k / n; P.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
  }
  P.push(pts[pts.length - 1]);
  const n = P.length; const cum = [0];
  for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
  const tot = cum[n - 1] || 1;
  const L = [], R = [], W = [];
  for (let i = 0; i < n; i++) {
    const u = cum[i] / tot;
    const wd = w * (1 - taper * Math.pow(Math.abs(2 * u - 1), 2.2)) * (1 + wob * noise(cum[i] * .012 + seed * 13.7, seed));
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
    L.push([P[i][0] - ty * wd / 2, P[i][1] + tx * wd / 2]); R.push([P[i][0] + ty * wd / 2, P[i][1] - tx * wd / 2]); W.push(wd);
  }
  ctx.fillStyle = o.col || INK;
  ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]);
  for (let i = 1; i < n; i++) ctx.lineTo(L[i][0], L[i][1]);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
  ctx.closePath(); ctx.fill();
  if (!o.noCap) {
    ctx.beginPath(); ctx.arc(P[0][0], P[0][1], W[0] / 2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(P[n - 1][0], P[n - 1][1], W[n - 1] / 2, 0, TAU); ctx.fill();
    // round the original corners
    for (let i = 1; i < pts.length - 1; i++) { ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], w * .48, 0, TAU); ctx.fill(); }
  }
}
// sampled shapes
const circPts = (cx, cy, rx, ry, n = 40, a0 = 0, a1 = TAU) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; };
const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
function rrectPts(x, y, w, h, r) {
  const p = []; const c = [[x + w - r, y + r, -PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, PI / 2], [x + r, y + r, PI]];
  for (const [cx, cy, a0] of c) for (let i = 0; i <= 5; i++) { const a = a0 + PI / 2 * i / 5; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  p.push(p[0]); return p;
}
function fillP(ctx, pts, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); ctx.closePath(); ctx.fill(); }
function shape(ctx, pts, w, fill, o = {}) { if (fill) fillP(ctx, pts, fill); ink(ctx, pts, w, Object.assign({ taper: .1 }, o)); }
function inkCircle(ctx, cx, cy, r, w, o = {}) { if (o.fill) { ctx.fillStyle = o.fill; ctx.beginPath(); ctx.ellipse(cx, cy, r * (o.sx || 1), r, 0, 0, TAU); ctx.fill(); } ink(ctx, circPts(cx, cy, r * (o.sx || 1), r, o.n || 36), w, { taper: 0, seed: o.seed || 3, wob: .18, noCap: true }); }
function partial(pts, f) { // first fraction f of a polyline (by length)
  if (f >= 1) return pts; if (f <= 0) return [pts[0], pts[0]];
  let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  let want = tot * f, out = [pts[0]];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (want <= l) { const k = want / (l || 1); out.push([lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]); return out; } want -= l; out.push(pts[i]); }
  return out;
}
function quadPts(a, c, b, n = 16) { const p = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; p.push([v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]); } return p; }
function arrow(ctx, a, c, b, w = 6, f = 1, col) { const pts = partial(quadPts(a, c, b, 20), f); ink(ctx, pts, w, { col, taper: .2 }); if (f >= .98) { const e = pts[pts.length - 1], q = pts[pts.length - 3]; const an = Math.atan2(e[1] - q[1], e[0] - q[0]); for (const s of [-1, 1]) ink(ctx, [e, [e[0] - Math.cos(an + s * .5) * 30, e[1] - Math.sin(an + s * .5) * 30]], w, { col, taper: .2 }); } }

// text
function T(ctx, str, x, y, size, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); const s = o.s ?? 1; ctx.scale(s * (o.sx || 1), s);
  ctx.globalAlpha *= (o.a ?? 1);
  ctx.font = `${o.wt || 400} ${size}px ${o.f || MARK}`; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle';
  if (o.halo) { ctx.lineJoin = 'round'; ctx.lineWidth = o.halo; ctx.strokeStyle = PAPER; ctx.strokeText(str, 0, 0); }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.strokeW || 6; ctx.strokeStyle = o.stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = o.col || INK; ctx.fillText(str, 0, 0); ctx.restore();
}
function tw_(ctx, str, size, f = MARK) { ctx.font = `400 ${size}px ${f}`; return ctx.measureText(str).width; }

// ---------- camera ----------
function cam(ctx, cx, cy, z, r = 0, sh = [0, 0]) { ctx.translate(960 + sh[0], 540 + sh[1]); ctx.rotate(r); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function shake(t, t0, d = .4, amp = 12) { const k = seg(t, t0, t0 + d); if (k <= 0 || k >= 1) return [0, 0]; const f = (1 - k) * (1 - k) * amp; return [noise(t * 45, 1) * f, noise(t * 45, 2) * f]; }
function addSh(...a) { return a.reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]); }
function ground(ctx, y, x0 = -3000, x1 = 6000, w = 5) { ink(ctx, [[x0, y], [x1, y]], w, { taper: 0, wob: .25, seed: 9, step: 40 }); }

// ---------- rig ----------
const LEN = { th: 80, sh: 78, to: 128, ua: 66, fa: 62, hr: 40, nk: 12 };
const DEF = {
  x: 960, y: 600, gnd: 830, gw: 0, dy: 0, rot: 0, lean: 0, neck: 0, sc: 1.2, flip: 1, sq: 1,
  aR: -.16, eR: .14, aL: .16, eL: -.14, lR: .07, kR: 0, lL: -.07, kL: 0,
  fo: .35, look: 0, lookY: 0, eyeW: 1, eyeC: 0, hap: 0, browA: 0, brow: 0, bq: 0, browY: 0, mA: 0, m: 0, mo: 0,
  tRx: 0, tRy: 0, tRw: 0, tLx: 0, tLy: 0, tLw: 0, bR: -1, bL: 1, hb: 0, cape: 0, brain: 0, bags: 0,
};
function lerpP(a, b, f) { const o = {}; for (const k in b) { const va = a[k], vb = b[k]; o[k] = (typeof vb === 'number' && typeof va === 'number') ? va + (vb - va) * f : (f < .5 ? va : vb); } return o; }
// keyframes: [[time, partialPose, ease], ...]  (ease = transition INTO that key)
function K(t, keys, base) {
  let cur = Object.assign({}, DEF, base || {}, keys[0][1]);
  if (t <= keys[0][0]) return cur;
  for (let i = 1; i < keys.length; i++) {
    const nxt = Object.assign({}, cur, keys[i][1]);
    if (t < keys[i][0]) { const f = EZ[keys[i][2] || 'io'](seg(t, keys[i - 1][0], keys[i][0])); return lerpP(cur, nxt, f); }
    cur = nxt;
  }
  return cur;
}
function ik2(S, Tg, l1, l2, bend) {
  let dx = Tg[0] - S[0], dy = Tg[1] - S[1]; let d = Math.hypot(dx, dy); const mx = (l1 + l2) * .999; d = clamp(d, 1e-3, mx);
  const base = Math.atan2(dx, dy);
  const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const ua = base + bend * al; const E = [S[0] + sin(ua) * l1, S[1] + cos(ua) * l1];
  const tx = S[0] + sin(base) * d, ty = S[1] + cos(base) * d;
  return [ua, Math.atan2(tx - E[0], ty - E[1])];
}
// forward kinematics -> world joints
function fk(p) {
  const s = p.sc; let f = p.flip; if (Math.abs(f) < .06) f = .06 * (f < 0 ? -1 : 1);
  const R = p.rot, td = R - p.lean;
  const v = (a, l) => [sin(a) * l * s, cos(a) * l * s];
  const ad = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const tl = LEN.to * p.sq * (1 + (p.br || 0));
  const neck = v(td + PI, tl);
  const hA = td + p.neck;
  const nt = ad(neck, v(hA + PI, LEN.nk));
  const head = ad(neck, v(hA + PI, LEN.nk + LEN.hr));
  const sh = v(td + PI, tl * .86);
  const kL = v(R + p.lL, LEN.th), fL = ad(kL, v(R + p.lL + p.kL, LEN.sh));
  const kR = v(R + p.lR, LEN.th), fR = ad(kR, v(R + p.lR + p.kR, LEN.sh));
  let y = p.y;
  if (p.gw > 0) {
    const my = Math.max(0, kL[1], fL[1], kR[1], fR[1], neck[1], head[1] + LEN.hr * s);
    y = lerp(p.y, p.gnd - my - 3.6 * s * LW, p.gw);
  }
  y += p.dy;
  const x = p.x;
  const W = q => [x + q[0] * f, y + q[1]];
  // arms (with IK)
  const arm = (a, e, tw_, tx, ty, bend) => {
    let ua = td + a, fa = ua + e;
    if (tw_ > 0) {
      const tg = [(tx - x) / f, ty - y];
      const [iu, ifa] = ik2(sh, tg, LEN.ua * s, LEN.fa * s, bend * (f < 0 ? -1 : 1));
      ua = ua + wrapA(iu - ua) * tw_; fa = fa + wrapA(ifa - fa) * tw_;
    }
    const el = ad(sh, v(ua, LEN.ua)), ha = ad(el, v(fa, LEN.fa));
    return [el, ha, fa];
  };
  const [eR, hR, faR] = arm(p.aR, p.eR, p.tRw, p.tRx, p.tRy, p.bR);
  const [eL, hL, faL] = arm(p.aL, p.eL, p.tLw, p.tLx, p.tLy, p.bL);
  const ma = a => f > 0 ? a : -a;
  return { s, f, x, y, r: LEN.hr * s, hA: ma(hA), td: ma(td), hip: W([0, 0]), neck: W(neck), nt: W(nt), head: W(head), sh: W(sh),
    kL: W(kL), fL: W(fL), kR: W(kR), fR: W(fR), eR: W(eR), hR: W(hR), eL: W(eL), hL: W(hL), faR: ma(faR), faL: ma(faL) };
}
// face drawn in head-local space
function face(ctx, p, J, t, seed) {
  const s = J.s, r = J.r;
  ctx.save(); ctx.translate(J.head[0], J.head[1]); ctx.rotate(-J.hA); ctx.scale((J.f < 0 ? -1 : 1) * s, s);
  if (Math.abs(J.f) < 1) ctx.scale(Math.abs(J.f), 1);
  const fo = p.fo, lk = p.look, ly = p.lookY;
  if (p.brain > .5) { ctx.restore(); drawBrain(ctx, p, J); return; }
  const cx = fo * 14 + lk * 7, ey = -3 + ly * 6;
  const eyes = [cx - 9 - fo * 2, cx + 9 - fo * 2];
  const blink = p.eyeC < 0 ? 0 : Math.max(p.eyeC, H.blink(t, seed));
  ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  const er = 4.6 * p.eyeW;
  for (let i = 0; i < 2; i++) {
    const ex = eyes[i];
    if (p.hap > .5) { ctx.lineWidth = 3.4 * LW; ctx.beginPath(); ctx.arc(ex, ey + 3, 5.5, PI * 1.1, PI * 1.9); ctx.stroke(); continue; }
    if (p.dead) { ctx.lineWidth = 3 * LW; ctx.beginPath(); ctx.moveTo(ex - 4, ey - 4); ctx.lineTo(ex + 4, ey + 4); ctx.moveTo(ex + 4, ey - 4); ctx.lineTo(ex - 4, ey + 4); ctx.stroke(); continue; }
    if (blink > .8) { ctx.lineWidth = 3.2 * LW; ctx.beginPath(); ctx.moveTo(ex - 5, ey); ctx.lineTo(ex + 5, ey); ctx.stroke(); }
    else { ctx.beginPath(); ctx.ellipse(ex, ey, er, er * (1 - blink), 0, 0, TAU); ctx.fill(); }
    if (p.bags > 0) { ctx.lineWidth = 2 * LW; ctx.globalAlpha = p.bags; ctx.beginPath(); ctx.arc(ex, ey + 4, 6, PI * .2, PI * .8); ctx.stroke(); ctx.globalAlpha = 1; }
  }
  if (p.browA > .02) {
    ctx.lineWidth = 3.6 * LW; ctx.globalAlpha = clamp(p.browA);
    const mid = (eyes[0] + eyes[1]) / 2;
    for (let i = 0; i < 2; i++) {
      const ex = eyes[i], by = ey - 12 - p.browY * 6 - (i === 0 ? p.bq * 7 : 0);
      const inner = ex < mid ? ex + 6 : ex - 6, outer = ex < mid ? ex - 6 : ex + 6;
      ctx.beginPath(); ctx.moveTo(outer, by + p.brow * 2.5); ctx.lineTo(inner, by - p.brow * 5); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  if (p.mA > .02) {
    ctx.globalAlpha = clamp(p.mA); const mx = cx - fo * 3, my = 15;
    if (p.mo > .05) { ctx.beginPath(); ctx.ellipse(mx, my, 4 + 3 * p.mo, 2 + 7 * p.mo, 0, 0, TAU); ctx.fill(); }
    else { ctx.lineWidth = 3.4 * LW; ctx.beginPath(); ctx.moveTo(mx - 8, my - p.m * 2); ctx.quadraticCurveTo(mx, my + p.m * 8, mx + 8, my - p.m * 2); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  // headband
  if (p.hb > .01) {
    ctx.globalAlpha = clamp(p.hb * 2);
    ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(-31, -25); ctx.quadraticCurveTo(0, -20, 31, -25); ctx.stroke();
    // tails behind (left side of head-local = back)
    ctx.lineCap = 'round'; ctx.lineWidth = 7;
    for (let k = 0; k < 2; k++) {
      ctx.beginPath(); const bx = -30, by = -24; ctx.moveTo(bx, by);
      const wind = p.wind || 0, L = 34 * p.hb;
      for (let i = 1; i <= 4; i++) { const u = i / 4; ctx.lineTo(bx - u * L * (.6 + wind * .5), by + u * L * (.55 - wind * .5) + k * 9 * u + sin(t * (9 + wind * 12) - u * 3 + k) * 4 * u); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  if (p.brain > .01) drawBrain(ctx, p, J);
}
function drawBrain(ctx, p, J) {
  const b = p.brain, R0 = J.r * .66 * b, hx = J.head[0], hy = J.head[1] - J.r * .04, w = 3.4 * J.s;
  const pts = []; for (let i = 0; i <= 72; i++) { const a = i / 72 * TAU; const lob = Math.abs(sin(a * 4.5)); const rr = R0 * (.86 + .14 * lob); pts.push([hx + cos(a) * rr * 1.12, hy + sin(a) * rr * .86]); }
  ink(ctx, pts, w, { taper: 0, noCap: true });
  ink(ctx, [[hx, hy - R0 * .82], [hx + 4, hy - R0 * .3], [hx - 3, hy + R0 * .2], [hx + 2, hy + R0 * .7]], w * .8, { taper: .3 });
  for (const s of [-1, 1]) {
    ink(ctx, quadPts([hx + s * R0 * .25, hy - R0 * .5], [hx + s * R0 * .7, hy - R0 * .55], [hx + s * R0 * .55, hy - R0 * .1]), w * .7);
    ink(ctx, quadPts([hx + s * R0 * .3, hy + R0 * .05], [hx + s * R0 * .8, hy + R0 * .1], [hx + s * R0 * .6, hy + R0 * .5]), w * .7);
  }
}
function drawCape(ctx, J, p, t) {
  if (p.cape <= .01) return;
  const a = J.sh, dirA = p.capeA ?? -2.2; // world dir angle of cape flow
  const L = 200 * J.s * p.cape;
  const pts = [], pts2 = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10; const wv = sin(t * (p.capeF || 8) - u * 4.2) * 22 * u * (p.capeW ?? 1);
    const d = dirA + wv * .004; const cx = a[0] + sin(d) * L * u, cy = a[1] + cos(d) * L * u;
    const nx = cos(d), ny = -sin(d); const wd = (10 + 46 * u) * J.s;
    pts.push([cx + nx * wd + nx * wv * .3, cy + ny * wd + wv]); pts2.push([cx - nx * wd + nx * wv * .3, cy - ny * wd + wv * .6]);
  }
  const poly = pts.concat(pts2.reverse()); fillP(ctx, poly, RED); ink(ctx, poly.concat([poly[0]]), 3.2 * J.s, { taper: 0 });
}
// draw a full figure; returns joints
function fig(ctx, p, t, o = {}) {
  const seed = o.seed || 1, k = o.idle ?? 1;
  if (k > 0) {
    p = Object.assign({}, p);
    p.br = .014 * sin(t * 2.3 + seed) * k;
    p.aR += .05 * noise(t * .8, seed + 1) * k; p.aL += .05 * noise(t * .8, seed + 2) * k;
    p.neck += .035 * noise(t * .55, seed + 3) * k;
  }
  if (o.pre) p = o.pre(p) || p;
  const J = fk(p); const w = 7.4 * J.s;
  if (o.behind) o.behind(J, p);
  drawCape(ctx, J, p, t);
  const sd = seed * 10;
  if (o.halo) { const hw = w + o.halo; for (const L of [[J.hip, J.kL, J.fL], [J.hip, J.kR, J.fR], [J.hip, J.neck, J.nt], [J.sh, J.eL, J.hL], [J.sh, J.eR, J.hR]]) ink(ctx, L, hw, { col: PAPER, taper: 0 }); inkCircle(ctx, J.head[0], J.head[1], J.r + o.halo / 2, w, { fill: PAPER }); ctx.fillStyle = PAPER; ctx.beginPath(); ctx.arc(J.head[0], J.head[1], J.r + o.halo / 2 + w / 2, 0, TAU); ctx.fill(); }
  if (!o.noLegs) { ink(ctx, [J.hip, J.kL, J.fL], w, { seed: sd + 1 }); ink(ctx, [J.hip, J.kR, J.fR], w, { seed: sd + 2 }); }
  if (o.mid) o.mid(J, p);
  ink(ctx, [J.hip, J.neck, J.nt], w * 1.05, { seed: sd + 3, taper: .2 });
  ink(ctx, [J.sh, J.eL, J.hL], w * .95, { seed: sd + 4 });
  ink(ctx, [J.sh, J.eR, J.hR], w * .95, { seed: sd + 5 });
  inkCircle(ctx, J.head[0], J.head[1], J.r, w * .95, { fill: PAPER, sx: Math.min(1, Math.abs(J.f) * 1.0 + .0), seed: sd + 6 });
  face(ctx, p, J, t, seed);
  if (o.front) o.front(J, p);
  return J;
}
// walk / run cycle overlay (phase from distance travelled)
function gait(p, ph, amt, run = 0) {
  if (amt <= 0) return p;
  const A = lerp(.46, .78, run), s1 = sin(ph), c1 = cos(ph);
  p.lR = lerp(p.lR, A * s1, amt); p.lL = lerp(p.lL, -A * s1, amt);
  p.kR = lerp(p.kR, -lerp(.85, 1.7, run) * Math.max(0, c1) - .12, amt);
  p.kL = lerp(p.kL, -lerp(.85, 1.7, run) * Math.max(0, -c1) - .12, amt);
  p.aR = lerp(p.aR, -A * .85 * s1 + run * .2, amt); p.aL = lerp(p.aL, A * .85 * s1 + run * .2, amt);
  p.eR = lerp(p.eR, lerp(.35, 1.6, run), amt); p.eL = lerp(p.eL, lerp(.35, 1.6, run), amt);
  p.lean += lerp(.03, .28, run) * amt; p.neck -= run * .15 * amt;
  return p;
}
// physics: rigid pieces falling onto ground (deterministic re-simulation)
function simPieces(pieces, T, G) {
  const dt = 1 / 120, g = 2600; const out = pieces.map(q => Object.assign({}, q));
  const steps = Math.floor(T / dt);
  for (let s = 0; s < steps; s++) {
    const tt = s * dt;
    for (const q of out) {
      if (tt < (q.delay || 0)) continue;
      q.vy += g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.va * dt;
      if (q.r) { // circle
        if (q.y + q.r > G) { q.y = G - q.r; if (q.vy > 0) q.vy = -q.vy * .32; q.vx *= .9; q.va = q.vx / q.r; if (Math.abs(q.vy) < 40) q.vy = 0; }
      } else {
        const low = q.y + q.hl * Math.abs(cos(q.a)) + 9;
        if (low > G) {
          q.y -= (low - G); if (q.vy > 0) q.vy = -q.vy * .28; if (Math.abs(q.vy) < 40) q.vy = 0; q.vx *= .8;
          let d = wrapA(q.a - PI / 2); if (d > PI / 2) d -= PI; if (d < -PI / 2) d += PI;
          q.va = q.va * .82 - d * 26 * dt * 60 * .15;
        }
      }
    }
  }
  return out;
}
function makePieces(J, rnd, G) {
  const segs = [[J.hip, J.kL], [J.kL, J.fL], [J.hip, J.kR], [J.kR, J.fR], [J.hip, J.nt], [J.sh, J.eL], [J.eL, J.hL], [J.sh, J.eR], [J.eR, J.hR]];
  const P = segs.map(([a, b], i) => ({ x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, a: Math.atan2(b[0] - a[0], b[1] - a[1]), hl: Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
    vx: (rnd() - .5) * 260, vy: -rnd() * 160, va: (rnd() - .5) * 3, delay: [.12, .02, .1, 0, .2, .26, .16, .3, .2][i] }));
  P.push({ head: 1, x: J.head[0], y: J.head[1], a: 0, r: J.r, vx: -70, vy: -80, va: 0, delay: .42 });
  return P;
}
function drawPieces(ctx, ps, p, t, J0) {
  for (const q of ps) {
    if (q.head) continue;
    const dx = sin(q.a) * q.hl, dy = cos(q.a) * q.hl;
    ink(ctx, [[q.x - dx, q.y - dy], [q.x + dx, q.y + dy]], 7.2, { seed: q.hl });
  }
  const h = ps.find(q => q.head);
  if (h) { const J = Object.assign({}, J0, { head: [h.x, h.y], hA: h.a + (J0.hA || 0) }); inkCircle(ctx, h.x, h.y, h.r, 7, { fill: PAPER }); face(ctx, p, J, t, 4); }
}
