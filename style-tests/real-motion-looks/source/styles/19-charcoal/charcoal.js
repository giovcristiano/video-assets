// Charcoal medium: paper, tooth, tone textures, charcoal line / tone / smudge primitives, hand-lettering.
// Everything is drawn in WORLD coordinates (the big sheet); the caller sets the camera transform.
(function(){
const CH = {};
window.CH = CH;
const hash2 = (i, j, s) => { const x = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return x - Math.floor(x); };
// periodic value noise for seamless tiles
function pnoise(x, y, P, s) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const m = (a) => ((a % P) + P) % P;
  const a = hash2(m(xi), m(yi), s), b = hash2(m(xi + 1), m(yi), s), c = hash2(m(xi), m(yi + 1), s), d = hash2(m(xi + 1), m(yi + 1), s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, P, s, oct) { let t = 0, amp = 0.5, f = 1; for (let o = 0; o < oct; o++) { t += amp * pnoise(x * f, y * f, P * f, s + o * 13); amp *= 0.5; f *= 2; } return t; }
CH.hash2 = hash2;

CH.build = function (H) {
  // ---- paper tile: 1024 px, represents 1024 world px
  const N = 1024, paper = H.canvas(N, N), pc = paper.getContext('2d');
  const id = pc.createImageData(N, N), d = id.data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const lo = fbm(x / 128, y / 128, 8, 3, 3), hi = fbm(x / 8, y / 8, N / 8, 9, 2), r = hash2(x, y, 5);
    const k = (lo - 0.5) * 14 + (hi - 0.5) * 10 + (r - 0.5) * 7;
    const i = (y * N + x) * 4;
    d[i] = 233 + k; d[i + 1] = 227 + k; d[i + 2] = 214 + k * 1.05; d[i + 3] = 255;
  }
  pc.putImageData(id, 0, 0);
  // paper fibres
  const R = H.rng(77);
  for (let i = 0; i < 260; i++) {
    const x = R() * N, y = R() * N, a = R() * 6.28, l = 6 + R() * 30;
    pc.strokeStyle = R() < 0.5 ? 'rgba(255,252,240,0.35)' : 'rgba(120,110,95,0.12)'; pc.lineWidth = 0.6 + R();
    pc.beginPath(); pc.moveTo(x, y); pc.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + R() * 6, y + Math.sin(a) * l * 0.5 + R() * 6, x + Math.cos(a) * l, y + Math.sin(a) * l); pc.stroke();
  }
  CH.paper = paper;

  // ---- tooth: 512 px tile = 256 world px; alpha = where the paper's grain stays clean (removes charcoal)
  const T = 512, tooth = H.canvas(T, T), tc = tooth.getContext('2d'), tid = tc.createImageData(T, T), td = tid.data;
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const n = fbm(x / 4, y / 4, T / 4, 21, 2) * 0.75 + hash2(x, y, 8) * 0.25 + (fbm(x / 32, y / 32, T / 32, 4, 2) - 0.5) * 0.35;
    const a = Math.max(0, Math.min(1, (n - 0.52) * 3.2));
    const i = (y * T + x) * 4; td[i] = td[i + 1] = td[i + 2] = 255; td[i + 3] = a * 255;
  }
  tc.putImageData(tid, 0, 0); CH.tooth = tooth;

  // ---- tone: 512 tile = 512 world px; side-of-stick charcoal rubbing, diagonal drag marks
  const tone = H.canvas(T, T), oc = tone.getContext('2d'), oid = oc.createImageData(T, T), od = oid.data;
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const n = fbm(x / 16, y / 16, T / 16, 31, 3), g = hash2(x, y, 12);
    const st = fbm((x + y) / 4, (y - x + T) / 32, T / 4, 41, 2);
    const big = fbm(x / 64, y / 64, T / 64, 61, 2);
    const a = Math.max(0, Math.min(1, 0.45 + (n - 0.5) * 0.8 + (big - 0.5) * 0.6 + (st - 0.5) * 0.22 + (g - 0.5) * 0.3));
    const i = (y * T + x) * 4; od[i] = 24; od[i + 1] = 22; od[i + 2] = 20; od[i + 3] = a * 255;
  }
  oc.putImageData(oid, 0, 0); CH.toneC = tone;

  // ---- soft smudge sprite (finger-rubbed charcoal)
  const S = 128, sm = H.canvas(S, S), sc = sm.getContext('2d'), sid = sc.createImageData(S, S), sd = sid.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = (x - 64) / 64, dy = (y - 64) / 64, r = Math.sqrt(dx * dx + dy * dy);
    const n = fbm(x / 14, y / 14, 64, 51, 3);
    const a = Math.max(0, Math.min(1, (1 - r) * 1.4 + (n - 0.5) * 0.9 - 0.15));
    const i = (y * S + x) * 4; sd[i] = 30; sd[i + 1] = 28; sd[i + 2] = 26; sd[i + 3] = a * a * 255;
  }
  sc.putImageData(sid, 0, 0); CH.smudgeC = sm;
};

CH.pats = function (c) { // patterns bound to a context
  if (!c.__pats) c.__pats = { paper: c.createPattern(CH.paper, 'repeat'), tooth: c.createPattern(CH.tooth, 'repeat'), tone: c.createPattern(CH.toneC, 'repeat') };
  return c.__pats;
};

// ---------- geometry helpers
CH.densify = function (pts, step, closed) {
  const n = pts.length; if (n < 2) return pts.slice();
  const out = [], segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = closed ? pts[(i - 1 + n) % n] : (pts[i - 1] || pts[i]), p1 = pts[i], p2 = pts[(i + 1) % n], p3 = closed ? pts[(i + 2) % n] : (pts[i + 2] || p2);
    const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), m = Math.max(1, Math.ceil(L / step));
    for (let j = 0; j < m; j++) {
      const t = j / m, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c2, d2) => 0.5 * ((2 * b) + (-a + c2) * t + (2 * a - 5 * b + 4 * c2 - d2) * t2 + (-a + 3 * b - 3 * c2 + d2) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(closed ? out[0].slice() : pts[n - 1].slice());
  return out;
};
function cum(P) { const c = [0]; for (let i = 1; i < P.length; i++) c.push(c[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return c; }
function cut(P, C, frac) { // first frac of polyline by length
  const L = C[C.length - 1] * frac, out = [];
  for (let i = 0; i < P.length; i++) { if (C[i] <= L) out.push(P[i]); else { const a = P[i - 1], k = (L - C[i - 1]) / Math.max(1e-6, C[i] - C[i - 1]); out.push([a[0] + (P[i][0] - a[0]) * k, a[1] + (P[i][1] - a[1]) * k]); break; } }
  return out;
}
CH.cut = cut; CH.cum = cum;
// filled ribbon with per-point widths
function ribbon(c, P, W, off) {
  const n = P.length; if (n < 2) return;
  const L = [], Rr = [];
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const o = off ? off[i] : 0, w = W[i] / 2;
    L.push([P[i][0] + nx * (o + w), P[i][1] + ny * (o + w)]); Rr.push([P[i][0] + nx * (o - w), P[i][1] + ny * (o - w)]);
  }
  c.moveTo(L[0][0], L[0][1]);
  for (let i = 1; i < n; i++) c.lineTo(L[i][0], L[i][1]);
  for (let i = n - 1; i >= 0; i--) c.lineTo(Rr[i][0], Rr[i][1]);
  c.closePath();
}
CH.INK = [20, 18, 16];
CH.COL = { ink: '20,18,16', red: '196,44,34', blue: '40,72,168', grey: '60,56,52' };
CH.ghost = false; // when true: cheaper strokes, no grit

// charcoal line. opt: {closed, broken(0..1), col, step, taper, prog(0..1), grit, press(0..1 start pressure)}
CH.line = function (c, pts, w, seed, a, opt) {
  opt = opt || {};
  let P = opt.raw ? pts : CH.densify(pts, opt.step || 7, opt.closed);
  if (P.length < 2) return;
  let C = cum(P);
  if (opt.prog != null && opt.prog < 1) { if (opt.prog <= 0) return; P = cut(P, C, opt.prog); C = cum(P); if (P.length < 2) return; }
  const L = C[C.length - 1], n = P.length, col = CH.COL[opt.col || 'ink'];
  const N = H.noise, br = opt.broken || 0, taper = opt.taper !== false;
  const W = new Array(n);
  const taper2 = taper && !(Math.hypot(P[0][0] - P[n - 1][0], P[0][1] - P[n - 1][1]) < w * 2 && L > w * 8);
  for (let i = 0; i < n; i++) {
    const s = C[i];
    let p = 1; if (taper2 && L > w * 5) p = 0.35 + 0.65 * Math.pow(Math.min(1, (s + w * 0.5) / (w * 4 + 8), (L - s + w * 0.5) / (w * 5 + 10)), 0.7);
    W[i] = Math.max(0.4, w * p * (0.45 + 0.8 * (0.5 + 0.5 * N(s / (34 + w * 2.5) + seed * 1.71, 3)) ));
  }
  // split into runs at gaps
  const runs = []; let cur = [], cw = [];
  for (let i = 0; i < n; i++) {
    const gap = br > 0 && N(C[i] / 52 + seed * 3.3, 7) > 1 - br * 0.75;
    if (gap) { if (cur.length > 1) runs.push([cur, cw]); cur = []; cw = []; }
    else { cur.push(P[i]); cw.push(W[i]); }
  }
  if (cur.length > 1) runs.push([cur, cw]);
  c.fillStyle = `rgba(${col},${a})`; c.beginPath(); for (const [rp, rw] of runs) ribbon(c, rp, rw); c.fill();
  if (CH.ghost || opt.grit === false) return;
  // grit: a dry, broken secondary drag beside the main line
  c.fillStyle = `rgba(${col},${a * 0.42})`; c.beginPath();
  for (const [rp, rw] of runs) {
    const off = rw.map((x, i) => x * 0.55 * N(i * 0.15 + seed * 5.1, 11)), w2 = rw.map(x => x * 0.38);
    ribbon(c, rp, w2, off);
  }
  c.fill();
};

// toned (rubbed) area
CH.tone = function (c, pts, a, opt) {
  opt = opt || {};
  const P = opt.raw ? pts : CH.densify(pts, opt.step || 14, true);
  c.save(); c.globalAlpha *= a;
  c.fillStyle = CH.ghost ? 'rgb(40,37,34)' : (opt.col ? `rgb(${CH.COL[opt.col]})` : CH.pats(c).tone);
  c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.closePath(); c.fill();
  c.restore();
};
// opaque mass fill (so overlapping masses read as one drawn shape)
CH.solid = function (c, pts, rgb, a) {
  c.save(); c.globalAlpha *= (a == null ? 1 : a); c.fillStyle = `rgb(${rgb})`;
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fill(); c.restore();
};
// rubbed smudge blob
CH.smudge = function (c, x, y, rx, ry, a, rot) {
  c.save(); c.globalAlpha *= a; c.translate(x, y); if (rot) c.rotate(rot); c.drawImage(CH.smudgeC, -rx, -ry, rx * 2, ry * 2); c.restore();
};
// hatching inside a polygon
CH.hatch = function (c, poly, ang, sp, w, a, seed, col) {
  if (CH.ghost) return;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of poly) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  c.save(); c.beginPath(); c.moveTo(poly[0][0], poly[0][1]); for (const p of poly) c.lineTo(p[0], p[1]); c.closePath(); c.clip();
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + 10, ca = Math.cos(ang), sa = Math.sin(ang);
  const rr = H.rng(seed); let k = 0;
  for (let d = -R; d < R; d += sp * (0.6 + rr() * 0.9), k++) {
    const a2 = ang + (rr() - 0.5) * 0.18, c2 = Math.cos(a2), s2 = Math.sin(a2);
    const ox = cx - sa * d, oy = cy + ca * d, l1 = -R * (0.3 + rr() * 0.7), l2 = R * (0.3 + rr() * 0.7);
    const bow = (rr() - 0.5) * sp * 0.8;
    CH.line(c, [[ox + c2 * l1, oy + s2 * l1], [ox + c2 * (l1 + l2) / 2 - s2 * bow, oy + s2 * (l1 + l2) / 2 + c2 * bow], [ox + c2 * l2, oy + s2 * l2]], w * (0.6 + rr() * 1.2), seed + k, a * (0.5 + rr() * 0.6), { col, broken: 0.35, step: 14 });
  }
  c.restore();
};

// ---------- hand lettering: single-stroke glyphs on a 6x10 grid (y down)
const G = {
  A: '0,10 3,0 6,10|1.1,6.6 4.9,6.6', B: '0,10 0,0 3.8,0 5.4,1 5.6,2.8 4.2,4.6 0,4.8|3.6,4.7 5.6,5.9 6,8 4.6,9.8 0,10', C: '6,1.6 4.5,0.1 2,0 0.5,1.6 0,5 0.5,8.4 2,10 4.5,9.9 6,8.4',
  D: '0,0 0,10 3,10 5.3,8.5 6,5 5.3,1.5 3,0 0,0', E: '5.8,0 0,0 0,10 6,10|0,4.9 4.4,4.9', F: '6,0 0,0 0,10|0,4.9 4.4,4.9',
  G: '6,1.6 4.5,0.1 2,0 0.5,1.6 0,5 0.5,8.4 2,10 4.5,9.9 6,8.4 6,5.6 3.4,5.6', H: '0,0 0,10|6,0 6,10|0,5 6,5', I: '2,0 2,10|0,0 4,0|0,10 4,10',
  J: '6,0 6,7.5 5,9.6 3,10 1,9.5 0,7.6', K: '0,0 0,10|5.8,0 0,6.2|1.9,4.4 6,10', L: '0,0 0,10 6,10', M: '0,10 0.3,0 3.5,6.5 6.7,0 7,10',
  N: '0,10 0,0 6,10 6,0', O: '3,0 0.9,1.1 0,5 0.9,8.9 3,10 5.1,8.9 6,5 5.1,1.1 3,0', P: '0,10 0,0 4,0 5.7,1.1 6,2.9 5.6,4.6 4,5.5 0,5.5',
  Q: '3,0 0.9,1.1 0,5 0.9,8.9 3,10 5.1,8.9 6,5 5.1,1.1 3,0|3.6,7 6.4,10.6', R: '0,10 0,0 4,0 5.7,1.1 6,2.9 5.6,4.6 4,5.5 0,5.5|2.8,5.5 6,10',
  S: '5.8,1.4 4.4,0 1.6,0 0.1,1.4 0.2,3.4 1.6,4.6 4.4,5.3 5.9,6.6 6,8.6 4.5,10 1.5,10 0,8.6', T: '0,0 6.4,0|3.2,0 3.2,10', U: '0,0 0,7.4 1,9.4 3,10 5,9.4 6,7.4 6,0',
  V: '0,0 3,10 6,0', W: '0,0 1.8,10 3.9,3.2 6,10 7.8,0', X: '0,0 6,10|6,0 0,10', Y: '0,0 3.1,5 6.2,0|3.1,5 3.1,10', Z: '0,0 6,0 0,10 6,10',
  '0': '3,0 0.9,1.1 0,5 0.9,8.9 3,10 5.1,8.9 6,5 5.1,1.1 3,0', '1': '0.8,2 3,0 3,10', '2': '0,2 1.5,0.1 4.5,0 6,1.8 5.8,3.9 0,10 6.2,10',
  '3': '0.2,1 2,0 4.4,0 5.9,1.4 5.8,3.4 4,4.8 2,4.9|4,4.8 5.9,6.3 6,8.5 4.5,10 1.6,10 0,9', '4': '4.6,10 4.6,0 0,7 6.2,7',
  '5': '5.8,0 0.6,0 0.2,4.5 3.4,3.9 5.4,4.9 6,7.4 5,9.5 3,10 0.2,9', '6': '5.4,0.6 3,0 1,1.5 0,5 0.1,8 1.5,10 4.5,10 6,8.5 5.9,6.5 4.5,5 1.5,5 0,6.5',
  '7': '0,0 6,0 2,10', '8': '3,4.9 1,4 0.6,2 1.5,0.3 3,0 4.5,0.3 5.5,2 5,4 3,4.9 0.8,6 0,8 1,9.7 3,10 5,9.7 6,8 5.2,6 3,4.9',
  '9': '6,4 4.5,5.3 1.5,5.3 0,3.8 0,1.5 1.5,0 4.5,0 6,1.5 6,5 5,8.5 3,10 0.5,9.5', '+': '3,2.6 3,8.6|0,5.6 6,5.6', ',': '1,9.2 0.4,11.8',
  ':': '1,3 1,3.7|1,8.2 1,8.9', "'": '1,0 0.6,2.8', '?': '0,2.2 1.4,0.1 4.4,0 6,1.7 6,3.6 3,5.6 3,7.4|3,9.3 3,10', '-': '0,5.4 4,5.4', '.': '0.8,9.4 1,10', '!': '1,0 1,7|1,9.3 1,10'
};
const GW = { M: 7, W: 7.8, I: 4, '1': 4, ',': 1.5, ':': 1.5, "'": 1.5, '.': 1.5, '-': 4, '!': 1.5, ' ': 3.6 };
const GL = {}; for (const k in G) GL[k] = G[k].split('|').map(s => s.split(' ').map(p => p.split(',').map(Number)));
// returns array of polylines (world coords), in writing order. o: {h, align, seed, slant, wob}
CH.letters = function (str, x, y, o) {
  o = o || {}; const h = o.h || 100, sc = h / 10, rr = H.rng(o.seed || 1), sl = o.slant == null ? 0.12 : o.slant, track = o.track == null ? 2.1 : o.track;
  let total = 0; for (const ch of str) total += (GW[ch] || 6) + track; total -= track;
  let cx = o.align === 'left' ? x : x - total * sc / 2; const out = [];
  for (const ch of str) {
    const gw = GW[ch] || 6, gl = GL[ch];
    if (gl) {
      const rot = (rr() - 0.5) * 0.16, s2 = sc * (0.88 + rr() * 0.24), by = (rr() - 0.5) * h * 0.1, cr = Math.cos(rot), sr = Math.sin(rot);
      for (const stroke of gl) {
        out.push(stroke.map(([gx, gy]) => {
          gx += (rr() - 0.5) * 0.7; gy += (rr() - 0.5) * 0.6;
          const lx = (gx - gw / 2) * s2 + (5 - gy) * s2 * sl, ly = (gy - 5) * s2;
          return [cx + gw * sc / 2 + lx * cr - ly * sr, y + by + lx * sr + ly * cr];
        }));
      }
    }
    cx += (gw + track) * sc;
  }
  return out;
};
})();
