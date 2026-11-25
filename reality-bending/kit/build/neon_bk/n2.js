// NEON 2 ENGINE: character rig, 3D camera, draw-on strokes, morphs, particles, crossfades, device lint.
// Loads after neon.js / ndev.js / ndev2.js. Every frame is a pure function of time (parallel chunk renders).

// ---------------- easing + keyframes ----------------
const EZ = { o: u => 1 - (1 - u) ** 3, io: u => u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, i: u => u ** 3, lin: u => u, s: u => u * u * (3 - 2 * u),
  back: u => { const s = 1.70158; return 1 + (s + 1) * (u - 1) ** 3 + s * (u - 1) ** 2; },
  el: u => u <= 0 ? 0 : u >= 1 ? 1 : 2 ** (-10 * u) * Math.sin((u * 10 - .75) * TAU / 3) + 1 };
function mixV(a, b, u) { if (typeof a === 'number') return a + (b - a) * u; if (Array.isArray(a)) return a.map((x, i) => mixV(x, b[i], u)); const o = {}; for (const k in a) o[k] = k in b ? mixV(a[k], b[k], u) : a[k]; for (const k in b) if (!(k in a)) o[k] = b[k]; return o; }
// kf(t, [[t0, v0], [t1, v1, ease], ...]) : piecewise eased interpolation of numbers, arrays or pose objects
function kf(t, K, ez = EZ.io) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [t0, v0] = K[i - 1], [t1, v1, e] = K[i]; return mixV(v0, v1, (e || ez)(cl((t - t0) / (t1 - t0)))); } return K[K.length - 1][1]; }
const uu = (t, t0, d, e = EZ.io) => e(cl((t - t0) / d)); // eased 0..1 progress
const bump = (t, t0, d) => { const u = (t - t0) / d; return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u); };
const wob = (t, f = 1, s = 0) => Math.sin(t * f + s) * .6 + Math.sin(t * f * 2.3 + s * 1.7) * .4; // organic idle motion

// ---------------- device usage log (variety lint) ----------------
const DEVUSE = {}; let CURSHOT = -1;
function use(...n) { if (CURSHOT < 0) return; const s = DEVUSE[CURSHOT] || (DEVUSE[CURSHOT] = new Set()); n.forEach(x => s.add(x)); }
const PRIM = new Set(['nl', 'box', 'call', 'cpts', 'lab', 'labs', 'seq', 'sh', 'cut', 'wg', 'col', 'stamp', 'cardShot', 'figs', 'curveN', 'stairN', 'checkPts', 'starsN', 'bgN', 'postN', 'shotAt', 'arrowN', 'dotsN']);
function wrapDevices(names) { for (const n of names) { const f = window[n]; if (typeof f !== 'function' || PRIM.has(n) || f.__w) continue; const g = function (...a) { use(n); return f.apply(this, a); }; g.__w = 1; window[n] = g; } }

// ---------------- polyline tools ----------------
function plen(P) { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L; }
function psub(P, u0, u1, L = plen(P)) { const T = L[L.length - 1]; if (P.length < 2 || T <= 0) return P.slice(); const a = cl(u0) * T, b = cl(u1) * T, o = [];
  const at = d => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const s = L[i] - L[i - 1] || 1, f = (d - L[i - 1]) / s; return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; };
  o.push(at(a)); for (let i = 1; i < P.length - 1; i++) if (L[i] > a && L[i] < b) o.push(P[i]); o.push(at(b)); return o; }
function ptAt(P, u) { const S = psub(P, 0, cl(u)); const p = S[S.length - 1], q = S[Math.max(0, S.length - 2)]; return [p[0], p[1], Math.atan2(p[1] - q[1], p[0] - q[0])]; }
function resamp(P, n) { const L = plen(P), T = L[L.length - 1], o = []; let j = 1; for (let i = 0; i < n; i++) { const d = T * i / (n - 1); while (j < L.length - 1 && L[j] < d) j++; const s = L[j] - L[j - 1] || 1, f = cl((d - L[j - 1]) / s); o.push([lerp(P[j - 1][0], P[j][0], f), lerp(P[j - 1][1], P[j][1], f)]); } return o; }
function morphP(A, B, u, n = 140) { const a = resamp(A, n), b = resamp(B, n); return a.map((p, i) => [lerp(p[0], b[i][0], u), lerp(p[1], b[i][1], u)]); }
const xf = (P, x, y, s = 1, r = 0) => P.map(([px, py]) => [x + (px * Math.cos(r) - py * Math.sin(r)) * s, y + (px * Math.sin(r) + py * Math.cos(r)) * s]);
// draw-on: a stroke that writes itself, with a hot spark riding the tip
function don(c, P, u, c0, w = 6, a = 1, spark = 1) { if (u <= 0 || a <= 0 || P.length < 2) return; const S = u >= 1 ? P : psub(P, 0, u); nl(c, S, c0, w, a); if (spark && u < 1) { const p = S[S.length - 1]; G(c, p[0], p[1], 34 + w * 4, col(c0), .8 * a * spark); G(c, p[0], p[1], 9 + w, WHT, a * spark); } }
// comet: a bright segment travelling along a path, tail fading
function comet(c, P, u, len, c0, w = 6, a = 1) { const L = plen(P); for (let k = 0; k < 5; k++) { const u1 = u - len * k / 5, u0 = u - len * (k + 1) / 5; if (u1 <= 0) break; nl(c, psub(P, Math.max(0, u0), Math.min(1, u1), L), c0, w * (1 - k * .12), a * (1 - k / 5)); } if (u > 0 && u < 1) { const p = ptAt(P, u); G(c, p[0], p[1], 40, col(c0), .8 * a); G(c, p[0], p[1], 10, WHT, a); } }
// typed label: characters appear one by one with a cursor glow
function typeLab(c, s, x, y, size, u, k = 's', a = 1) { const n = Math.floor(s.length * cl(u) + .001); if (n > 0) lab(c, s.slice(0, n), x, y, size, a, k); }
// small annotation with a leader line to the thing it names
function note(c, s, x, y, o = {}) { const { size = 38, a = 1, k = 's', px, py, u = 1 } = o; if (a <= 0 || u <= 0) return; if (px != null) { don(c, [[px, py], [lerp(px, x, .5), py], [x, y - size * .35]].map(p => p), cl(u * 1.6), NP.e, 2.5, .75 * a, 0); G(c, px, py, 14, col(NP.c), a); } typeLab(c, s, x, y, size, cl(u * 1.6 - .5), k, a); }

// ---------------- particles ----------------
// emit: deterministic emitter. continuous (cycling) unless burst. every random draw happens before any skip, so frames agree.
function emit(c, T, o) { const { seed = 1, n = 40, x = 960, y = 540, t0 = 0, period = 2, life = 2, sp = 200, ang = -Math.PI / 2, spread = Math.PI, g = 0, r = 9, c0 = NP.c, a = 1, burst = false, drag = 0, bx = 0, by = 0, fade = 1, core = .8 } = o; if (a <= 0) return;
  const R = rng(seed); for (let i = 0; i < n; i++) { const b = burst ? t0 + R() * .06 : t0 + (i + R()) * period / n, an = ang + (R() - .5) * spread, v = sp * (.35 + .65 * R()), rr = r * (.5 + R()), ox = (R() - .5) * bx, oy = (R() - .5) * by, tw = R() * 6;
    let age = T - b; if (!burst) age = ((age % period) + period) % period; if (age < 0 || age > life) continue;
    const dd = drag ? (1 - Math.exp(-drag * age)) / drag : age, px = x + ox + Math.cos(an) * v * dd, py = y + oy + Math.sin(an) * v * dd + .5 * g * age * age, f = fade ? (1 - age / life) : 1, fl = .75 + .25 * Math.sin(T * 9 + tw);
    G(c, px, py, rr * 3.2, col(c0), .45 * a * f * fl); G(c, px, py, rr, WHT, core * a * f * fl); } }
const burstP = (c, T, t0, x, y, o = {}) => emit(c, T, { n: 36, sp: 520, spread: TAU, life: 1.1, drag: 3.2, r: 8, ...o, x, y, t0, burst: true, seed: o.seed ?? Math.round(x + y) });
// shock: an expanding ring + flash for impacts
function shock(c, T, t0, x, y, c0 = NP.c, r1 = 320, d = .8, a = 1, ry = 1) { const u = (T - t0) / d; if (u < 0 || u > 1) return; const e = EZ.o(u); nl(c, cpts(x, y, 20 + r1 * e, 90, (20 + r1 * e) * ry), c0, 9 * (1 - u) + 2, a * (1 - u)); if (u < .35) G(c, x, y, r1 * .9, col(c0), a * .5 * (1 - u / .35)); }
// flowP: particles streaming along a path (signals, energy, data)
function flowP(c, P, T, n, c0 = NP.c, sp = .3, r = 9, a = 1, seed = 3) { const R = rng(seed), L = plen(P); for (let i = 0; i < n; i++) { const off = R(), j = (R() - .5) * r * 1.4; const u = ((T * sp + off) % 1 + 1) % 1, p = ptAt(P, u); G(c, p[0] + j, p[1] + j, r * 3, col(c0), .5 * a * Math.sin(Math.PI * u)); G(c, p[0] + j, p[1] + j, r, WHT, .9 * a * Math.sin(Math.PI * u)); } }
// dust: slow ambient motes for atmosphere (keeps every frame alive)
function dust(c, T, n = 40, seed = 5, a = .5, c0 = NP.e, box = [180, 160, 1740, 940]) { const R = rng(seed); for (let i = 0; i < n; i++) { const x = box[0] + R() * (box[2] - box[0]), y = box[1] + R() * (box[3] - box[1]), s = .5 + R(), ph = R() * TAU, vx = (R() - .5) * 14, vy = -4 - R() * 10;
  G(c, x + Math.sin(T * .3 + ph) * 30 + vx * T % 40, ((y + vy * T) % (box[3] - box[1]) + (box[3] - box[1])) % (box[3] - box[1]) + box[1], 6 * s, col(c0), a * (.4 + .6 * Math.sin(T * 1.3 + ph) ** 2)); } }

// ---------------- 3D ----------------
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul3 = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm3 = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const rotY3 = (p, an, o = [0, 0, 0]) => { const x = p[0] - o[0], z = p[2] - o[2], c2 = Math.cos(an), s2 = Math.sin(an); return [o[0] + x * c2 + z * s2, p[1], o[2] - x * s2 + z * c2]; };
const rotX3 = (p, an, o = [0, 0, 0]) => { const y = p[1] - o[1], z = p[2] - o[2], c2 = Math.cos(an), s2 = Math.sin(an); return [p[0], o[1] + y * c2 - z * s2, o[2] + y * s2 + z * c2]; };
// world: x right, y up, z away from the viewer. cam3(position, look-at target, focal length, roll)
function cam3(pos, tgt, F = 1100, roll = 0, fog = [900, 5200]) { const f = nrm3(sub3(tgt, pos)); let r = cross3([0, 1, 0], f); if (Math.hypot(...r) < 1e-6) r = [1, 0, 0]; r = nrm3(r); return { pos, f, r, u: cross3(f, r), F, roll, near: 8, fog }; }
// orbit camera helper: around target, yaw/pitch in radians, distance
const orbit = (tgt, yaw, pitch, dist, F = 1100, roll = 0, fog) => cam3([tgt[0] + Math.sin(yaw) * Math.cos(pitch) * dist, tgt[1] + Math.sin(pitch) * dist, tgt[2] - Math.cos(yaw) * Math.cos(pitch) * dist], tgt, F, roll, fog);
function cs3(C, p) { const d = sub3(p, C.pos); let X = dot3(d, C.r), Y = dot3(d, C.u); const Z = dot3(d, C.f); if (C.roll) { const cr = Math.cos(C.roll), sr = Math.sin(C.roll); const X2 = X * cr - Y * sr; Y = X * sr + Y * cr; X = X2; } return [X, Y, Z]; }
const prj = (C, q) => [960 + C.F * q[0] / q[2], 540 - C.F * q[1] / q[2], q[2]];
function P3(C, p) { const q = cs3(C, p); return q[2] > C.near ? prj(C, q) : null; }
const fogA = (C, z) => 1 - EZ.s(cl((z - C.fog[0]) / (C.fog[1] - C.fog[0])));
// fast 3-pass neon line for dense geometry
function nlF(c, P, c0, w = 3, a = 1) { if (a <= .01 || P.length < 2) return; const cc = col(c0); for (const [lw, aa, k] of [[w * 5, .07, cc], [w * 2, .2, cc], [w, .9, cc], [w * .4, .6, '255,250,240']]) { c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.lineWidth = lw; c.strokeStyle = `rgba(${k},${aa * a})`; c.stroke(); } }
// nl3: 3D polyline -> near-plane clipped screen runs, each piece faded by depth (fog) and optionally thinned with distance
function nl3(c, C, P, c0, w = 4, a = 1, o = {}) { if (a <= .01) return; const { fast = true, ws = 0, sub = 0 } = o; let Pts = P; if (sub > 1) { Pts = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < sub; k++) Pts.push(mixV(P[i], P[i + 1], k / sub)); Pts.push(P[P.length - 1]); }
  const Q = Pts.map(p => cs3(C, p)), N = C.near, runs = []; let cur = [];
  const clip = (p, q) => { const f = (N - p[2]) / (q[2] - p[2]); return [lerp(p[0], q[0], f), lerp(p[1], q[1], f), N + .01]; };
  for (let i = 0; i < Q.length; i++) { const q = Q[i]; if (i > 0) { const p = Q[i - 1], i0 = p[2] > N, i1 = q[2] > N; if (i0 && !i1) { cur.push(clip(p, q)); runs.push(cur); cur = []; } else if (!i0 && i1) cur = [clip(p, q)]; } if (q[2] > N) cur.push(q); }
  if (cur.length) runs.push(cur);
  const draw = fast ? nlF : nl;
  for (const run of runs) { if (run.length < 2) continue; let grp = [prj(C, run[0])], ga = -1;
    for (let i = 1; i < run.length; i++) { const zm = (run[i - 1][2] + run[i][2]) / 2, fa = Math.round(fogA(C, zm) * 10) / 10, pt = prj(C, run[i]);
      if (ga < 0) ga = fa; if (fa !== ga) { if (ga > 0) draw(c, grp, c0, ws ? w * cl(ws / zm, .25, 3) : w, a * ga); grp = [grp[grp.length - 1]]; ga = fa; } grp.push(pt); }
    if (ga > 0 && grp.length > 1) { const zl = run[run.length - 1][2]; draw(c, grp, c0, ws ? w * cl(ws / zl, .25, 3) : w, a * ga); } } }
// filled 3D polygon (light panes, glowing doorways, walls)
function fill3(c, C, P, rgb, a = 1) { const S = P.map(p => P3(C, p)); if (S.some(s => !s) || a <= 0) return; const zf = fogA(C, S.reduce((m, s) => m + s[2], 0) / S.length); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(${rgb},${a * zf})`; c.beginPath(); S.forEach((s, i) => i ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1])); c.closePath(); c.fill(); c.restore(); }
function occ3(c, C, P, a = .92) { const S = P.map(p => P3(C, p)); if (S.some(s => !s)) return; solid(c, () => { c.globalAlpha *= a; c.fillStyle = '#000'; c.beginPath(); S.forEach((s, i) => i ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1])); c.closePath(); c.fill(); }); }
const bb3 = (C, p) => { const q = cs3(C, p); if (q[2] <= C.near) return null; const s = prj(C, q); return { x: s[0], y: s[1], z: q[2], s: C.F / q[2], f: fogA(C, q[2]) }; };
const G3 = (c, C, p, r, c0, a = 1) => { const b = bb3(C, p); if (b) G(c, b.x, b.y, r * b.s, col(c0), a * b.f); };
// primitives
function grid3(c, C, y, x0, x1, z0, z1, st, c0 = NP.e, a = .6, w = 2.4) { use('grid3'); for (let x = x0; x <= x1 + .1; x += st) nl3(c, C, [[x, y, z0], [x, y, z1]], c0, w, a, { sub: 8 }); for (let z = z0; z <= z1 + .1; z += st) nl3(c, C, [[x0, y, z], [x1, y, z]], c0, w, a, { sub: 8 }); }
function box3(c, C, ctr, sz, c0, w = 4, a = 1, ry = 0, o = {}) { const [cx, cy, cz] = ctr, [sx, sy, sz2] = sz.map(v => v / 2); const V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([i, j, k]) => rotY3([cx + i * sx, cy + j * sy, cz + k * sz2], ry, ctr));
  for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) nl3(c, C, [V[i], V[j]], c0, w, a, { sub: o.sub || 3, fast: o.fast ?? true }); return V; }
function circ3(ctr, r, n = 48, plane = 'xz', a0 = 0, a1 = TAU) { const o = []; for (let i = 0; i <= n; i++) { const an = a0 + (a1 - a0) * i / n, ca = Math.cos(an) * r, sa = Math.sin(an) * r; o.push(plane === 'xz' ? [ctr[0] + ca, ctr[1], ctr[2] + sa] : plane === 'xy' ? [ctr[0] + ca, ctr[1] + sa, ctr[2]] : [ctr[0], ctr[1] + sa, ctr[2] + ca]); } return o; }
function sphere3(c, C, ctr, r, c0, a = 1, n = 6, spin = 0, w = 2.6) { for (let k = 1; k < n; k++) { const yy = -1 + 2 * k / n, rr = Math.sqrt(1 - yy * yy) * r; nl3(c, C, circ3([ctr[0], ctr[1] + yy * r, ctr[2]], rr, 48), c0, w, a * .8); } for (let k = 0; k < n; k++) { const an = spin + k * Math.PI / n; nl3(c, C, circ3([0, 0, 0], r, 48, 'xy').map(p => add3(rotY3(p, an), ctr)), c0, w, a * .6); } }

// ---------------- the character rig ----------------
// Pose angles in radians. Side view (side=1): positive = toward facing (fac). Front view (side=0): positive limb angle = outward.
// tor: torso lean. hd: head tilt. sl/el, sr/er: shoulder + elbow (left/right arm). hl/kl, hr/kr: hip + knee. rot: whole-body rotation about the pelvis.
const POSE0 = { tor: 0, hd: 0, sl: .14, el: -.12, sr: .14, er: -.12, hl: .05, kl: 0, hr: .05, kr: 0, side: 0, fac: 1, rot: 0, dy: 0, lift: 0 };
const pz = o => ({ ...POSE0, ...o });
const PZ = {
  stand: pz({}), standS: pz({ side: 1, sl: .06, el: .18, sr: -.04, er: .22, hl: .03, hr: -.02, kl: .04, kr: .02 }),
  cheer: pz({ sl: 2.55, el: .25, sr: 2.55, er: .25, hd: -.12 }), shrug: pz({ sl: .5, el: 1.05, sr: .5, er: 1.05, hd: .14 }),
  shock: pz({ sl: 2.35, el: 1.25, sr: 2.35, er: 1.25, hd: -.04 }), hips: pz({ sl: .62, el: -1.95, sr: .62, er: -1.95 }),
  point: pz({ sr: 1.5, er: 0, sl: .14, el: -.12, hd: .05 }), reach: pz({ sr: 2.75, er: .08 }), wave: pz({ sr: 2.25, er: .75 }),
  think: pz({ sr: -.18, er: 3.65, hd: .14, sl: .45, el: -1.7 }), slump: pz({ tor: .1, hd: .45, sl: .04, el: 0, sr: .04, er: 0 }),
  sitS: pz({ side: 1, tor: -.06, hl: 1.55, kl: 1.6, hr: 1.5, kr: 1.55, sl: .42, el: .95, sr: .5, er: .9, dy: .23 }),
  pushS: pz({ side: 1, tor: .42, sl: 1.32, el: .3, sr: 1.42, er: .22, hl: .45, kl: .25, hr: -.38, kr: .1 }),
  reachS: pz({ side: 1, tor: .12, sl: 1.45, el: .1, sr: 1.6, er: .05, hl: .1, hr: -.12 }),
  crouchS: pz({ side: 1, tor: .55, hl: 1.25, kl: 2.25, hr: 1.1, kr: 2.1, sl: .7, el: .6, sr: .9, er: .5 }),
  lookUpS: pz({ side: 1, hd: -.55, tor: -.08, sl: .05, el: .1, sr: -.05, er: .1 }),
  kneelS: pz({ side: 1, tor: .05, hl: 1.45, kl: 1.6, hr: -.05, kr: 1.55 }),
  writeS: pz({ side: 1, tor: .3, hd: .35, hl: 1.55, kl: 1.6, hr: 1.5, kr: 1.55, sr: .9, er: 1.0, sl: .7, el: 1.2, dy: .23 }),
};
function walkP(ph, o = {}) { const s = Math.sin(ph), s2 = Math.sin(ph + Math.PI); return pz({ side: 1, fac: o.fac ?? 1, tor: .07 + (o.lean || 0), hd: -.03,
  hl: .42 * s, kl: .95 * Math.max(0, Math.cos(ph)) ** 1.6 + .06, hr: .42 * s2, kr: .95 * Math.max(0, Math.cos(ph + Math.PI)) ** 1.6 + .06,
  sl: -.38 * s, el: .3 + .25 * Math.max(0, -s), sr: -.38 * s2, er: .3 + .25 * Math.max(0, -s2), ...(o.p || {}) }); }
function runP(ph, o = {}) { const s = Math.sin(ph), s2 = Math.sin(ph + Math.PI); return pz({ side: 1, fac: o.fac ?? 1, tor: .26, hd: -.12,
  hl: .78 * s + .12, kl: 1.7 * Math.max(0, Math.cos(ph)) ** 1.2 + .25, hr: .78 * s2 + .12, kr: 1.7 * Math.max(0, Math.cos(ph + Math.PI)) ** 1.2 + .25,
  sl: -.95 * s, el: 1.55, sr: -.95 * s2, er: 1.55, lift: .035 * Math.abs(Math.cos(ph)), ...(o.p || {}) }); }
// joints for pose P with feet on ground line y (unless P.ground === false: then y is the pelvis height)
function rigJ(x, y, h, P) { const s = P.side, fac = P.fac, ow = s, dirF = (side) => lerp(side, fac, s);
  const tor = P.tor * fac, up = [Math.sin(tor), -Math.cos(tor)], pr = [Math.cos(tor), Math.sin(tor)];
  const sw = .1 * h * (1 - .93 * s), hw = .055 * h * (1 - .93 * s);
  const pel = [0, 0], neck = [up[0] * .335 * h, up[1] * .335 * h], shC = [up[0] * .3 * h, up[1] * .3 * h];
  const hdA = tor + P.hd * fac, head = [neck[0] + Math.sin(hdA) * .085 * h, neck[1] - Math.cos(hdA) * .085 * h];
  const arm = (side, sa, ea) => { const d = dirF(side), root = [shC[0] + pr[0] * sw * side, shC[1] + pr[1] * sw * side], f1 = tor + sa * d, f2 = f1 + ea * d;
    const el = [root[0] + Math.sin(f1) * .165 * h, root[1] + Math.cos(f1) * .165 * h], ha = [el[0] + Math.sin(f2) * .155 * h, el[1] + Math.cos(f2) * .155 * h]; return [root, el, ha]; };
  const leg = (side, ha, ka) => { const d = dirF(side), root = [pr[0] * hw * side, pr[1] * hw * side], f1 = ha * d, f2 = f1 - ka * d;
    const kn = [root[0] + Math.sin(f1) * .245 * h, root[1] + Math.cos(f1) * .245 * h], an = [kn[0] + Math.sin(f2) * .235 * h, kn[1] + Math.cos(f2) * .235 * h];
    const fd = lerp(side * .55, fac, s), ft = [an[0] + Math.cos(f2) * fd * .06 * h, an[1] - Math.sin(f2) * fd * .06 * h]; return [root, kn, an, ft]; };
  const J = { pel, neck, head, shC, aL: arm(-1, P.sl, P.el), aR: arm(1, P.sr, P.er), lL: leg(-1, P.hl, P.kl), lR: leg(1, P.hr, P.kr) };
  const all = [J.pel, J.neck, J.head, J.shC, ...J.aL, ...J.aR, ...J.lL, ...J.lR];
  if (P.rot) { const cr = Math.cos(P.rot * fac), sr = Math.sin(P.rot * fac); for (const p of all) { const X = p[0] * cr - p[1] * sr, Y = p[0] * sr + p[1] * cr; p[0] = X; p[1] = Y; } }
  let oy; if (P.ground === false) oy = y + (P.dy || 0) * h; else { let my = -1e9; for (const p of [J.lL[2], J.lL[3], J.lR[2], J.lR[3]]) my = Math.max(my, p[1]); oy = y - my + (P.dy || 0) * h; }
  oy -= (P.lift || 0) * h; for (const p of all) { p[0] += x; p[1] += oy; }
  J.hL = J.aL[2]; J.hR = J.aR[2]; J.h = h; J.x = x; return J; }
const darker = (rgb, k) => rgb.split(',').map(v => Math.round(v * k)).join(',');
// rig: draw the character. o.wire = hologram / simulated person (outline only). o.ghost = faint. returns joints for props.
function rig(c, x, y, h, P, c0 = NP.you, o = {}) { use('rig'); const J = rigJ(x, y, h, P), a = o.a ?? 1; if (a <= .01) return J; const cc = col(c0), s = P.side;
  const wA = .055 * h, wL = .072 * h, wT = .155 * h, R = .068 * h, far = s > .5 ? (P.fac > 0 ? 'L' : 'R') : null;
  const limbs = [['aL', wA], ['aR', wA], ['lL', wL], ['lR', wL]].filter(([k]) => !(o.hide || []).includes(k)), back = limbs.filter(([k]) => far && k.endsWith(far)), front = limbs.filter(([k]) => !(far && k.endsWith(far)));
  const strokeL = (pts, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); };
  const torso = () => { c.lineWidth = wT; c.beginPath(); c.moveTo(J.pel[0] + (J.shC[0] - J.pel[0]) * .12, J.pel[1] + (J.shC[1] - J.pel[1]) * .12); c.lineTo(J.shC[0], J.shC[1]); c.stroke(); c.lineWidth = wT * .78; c.beginPath(); c.moveTo(J.pel[0], J.pel[1]); c.lineTo(J.shC[0], J.shC[1]); c.stroke(); c.lineWidth = wA * .9; c.beginPath(); c.moveTo(J.shC[0], J.shC[1]); c.lineTo(J.neck[0], J.neck[1]); c.stroke(); };
  const headF = () => { c.beginPath(); c.arc(J.head[0], J.head[1], R, 0, TAU); c.fill(); };
  if (o.wire) { const w = Math.max(2.5, .016 * h); for (const [k] of [...back, ...front]) nl(c, J[k].slice(0, k[0] === 'l' ? 4 : 3), c0, w, a * (far && k.endsWith(far) ? .55 : 1)); nl(c, [J.pel, J.neck], c0, w, a); nl(c, cpts(J.head[0], J.head[1], R, 40), c0, w, a);
    nl(c, [[J.aL[0][0], J.aL[0][1]], [J.aR[0][0], J.aR[0][1]]], c0, w * .8, a * .8); G(c, J.head[0], J.head[1], R * 2.4, cc, .25 * a); return J; }
  c.save(); c.globalCompositeOperation = 'source-over'; c.globalAlpha *= a; c.lineCap = 'round'; c.lineJoin = 'round';
  const g = c.createLinearGradient(0, J.head[1] - R, 0, Math.max(J.lL[2][1], J.lR[2][1], J.head[1] + h * .3)); g.addColorStop(0, `rgb(${o.top || '255,245,220'})`); g.addColorStop(.5, `rgb(${cc})`); g.addColorStop(1, `rgb(${cc})`);
  const gb = c.createLinearGradient(0, J.head[1] - R, 0, J.head[1] + h); gb.addColorStop(0, `rgb(${darker(cc, .72)})`); gb.addColorStop(1, `rgb(${darker(cc, .5)})`);
  const pass = (glow) => { for (const [part, w] of back) { c.strokeStyle = glow ? `rgb(${darker(cc, .6)})` : gb; strokeL(J[part].slice(0, part[0] === 'l' ? 4 : 3), w); }
    c.strokeStyle = glow ? `rgb(${cc})` : g; c.fillStyle = glow ? `rgb(${cc})` : g; torso(); headF(); for (const [part, w] of front) strokeL(J[part].slice(0, part[0] === 'l' ? 4 : 3), w); };
  if ((o.glow ?? 1) > 0) { c.shadowColor = `rgba(${cc},.95)`; c.shadowBlur = h * .16 * SCALE * (o.glow ?? 1); pass(true); c.shadowBlur = h * .05 * SCALE * (o.glow ?? 1); pass(true); }
  c.shadowBlur = 0; c.shadowColor = 'transparent'; pass(false); c.restore(); return J; }
// act: keyframed performance. keys = [[t, pose, ease?], ...]; poses may be functions of t (cycles)
function actP(t, keys) { const K = keys.map(([tk, p, e]) => [tk, typeof p === 'function' ? p(t) : p, e]); return kf(t, K); }

// ---------------- environments (2D, layered) ----------------
function horizon(c, T, y = 800, c0 = NP.e, a = .8, sp = .5, n = 16) { use('horizon'); nl(c, [[-100, y], [2020, y]], c0, 4, a); for (let k = -n; k <= n; k++) nlF(c, [[960 + k * 40, y], [960 + k * 300, 1180]], c0, 2, a * .35); const sc = (T * sp) % 1; for (let j = 0; j < 9; j++) { const z = (j + 1 - sc) / 9, yy = y + (1180 - y) * z ** 2.2; nlF(c, [[-100, yy], [2020, yy]], c0, 2, a * .45 * z); } }
function floorGlow(c, x, y, r, c0, a = .5) { c.save(); c.translate(x, y); c.scale(1, .22); G(c, 0, 0, r, col(c0), a); c.restore(); }

// ---------------- crossfades + per-shot options ----------------
// seq entries: [cue, fn, cues, push, opts]; opts.fade = crossfade seconds from the previous shot (no punch-in), opts.punch = 0 to disable the cut punch
const NEGK = new Set();
function seq(id, list) { const it = IT[id]; if (!it) { MISSN.add(id); return; }
  let last = -1; list.forEach(([cue, fn, cues = [], push = .06, opts = {}]) => { const t0 = cue == null ? it.t0 : typeof cue === 'number' ? it.t0 + cue : cut(id, ...[].concat(cue)); if (t0 < last + .8) MISSN.add('order:' + id + ':' + [].concat(cue).join('/')); last = t0;
    const K = cues.map(q => wg(id, ...[].concat(q)) - t0); K.forEach((k, i) => { if (k < -.3) NEGK.add(id + ':' + [].concat(cue).join('/') + ':' + [].concat(cues[i]).join('/') + '=' + k.toFixed(1)); }); SH.push({ t0, fn: (c, t, T) => fn(c, t, T, K), push, ...opts, id }); }); }
let OC1 = null, OC2 = null;
function offC(o) { const cv = document.getElementById('c'); if (!o || o.width !== cv.width) { o = document.createElement('canvas'); o.width = cv.width; o.height = cv.height; } const g = o.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, o.width, o.height); resetCtx(g); return o; }
function drawShot(c, j, T) { const S = SH[j], lt = T - S.t0, D = (SH[j + 1] ? SH[j + 1].t0 : END) - S.t0, punch = (S.fade || S.punch === 0) ? 1 : 1 + .05 * Math.exp(-lt * 7), k = (1 + S.push * sm2(cl(lt / D))) * punch;
  CURSHOT = j; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round'; c.translate(960, 540); c.scale(k, k); c.translate(-960, -540); S.fn(c, lt, T); c.restore(); }
window.frameNeon = (f, q = .92) => {
  const T = f / 30, cv = document.getElementById('c'), c = cv.getContext('2d'); resetCtx(c); bgN(c, T); if (typeof PHQ !== 'undefined') { PHQ = []; PHA = 1; }
  const i = shotAt(T), S = SH[i], lt = T - S.t0, fd = S.fade || 0;
  if (fd && lt < fd && i > 0) { const u = sm2(cl(lt / fd)); OC1 = offC(OC1); OC2 = offC(OC2); PHA = 1 - u; drawShot(OC1.getContext('2d'), i - 1, T); PHA = u; drawShot(OC2.getContext('2d'), i, T); PHA = 1;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - u; c.drawImage(OC1, 0, 0); c.globalAlpha = u; c.drawImage(OC2, 0, 0); c.restore(); }
  else drawShot(c, i, T);
  CURSHOT = -1; postN(c, T, cv, fd ? 0 : Math.exp(-lt * 10));
  resetCtx(c); const fin = 1 - cl(T / .5), fout = cl((T - (END - .6)) / .6), bk = Math.max(fin, fout); if (bk > 0) { c.fillStyle = `rgba(0,0,0,${bk})`; c.fillRect(0, 0, W, H); }
  return q ? cv.toDataURL('image/jpeg', q) : null; };
window.devReport = () => Object.fromEntries(Object.entries(DEVUSE).map(([k, s]) => [k, [...s]]));
const DEVN = 'arrowN doorN lightFloor pageN magN qN crossN checkN barN butterflyN protonN atomN galaxyN floorGrid cardsN tunnelN dotsN rackN tableN cupN rippleN heartN linkN netRing pixelBall rockN lifeN skylineN spiresN mesaN fireN chainN wallN crowd figGrid netN headBrain frustumN lattice3D rayN meterN bubbleU scaleBal padlockN blackHoleN helixN virusN diskN shellsN flaskN gearN pyramidN tallyN spiralN gamepadN mlArrows eyeSection seatsN moleculeN photonN cloudN roadN filmN coinN rippleSet sunN receiptN bitsN planetN screenN bolt earN pulsesN headDark moonN gorillaN ballN dressN maskN checkerN lipsN waveN brushN ecgN thermoN tubeN birdN carriageN caneFig mapN puzzleN speakerN bookN keyboardN forkN trashN strawN detectiveN stumpsN mirrorBoxN dialN headlineCard fig headT handT eyeT'.split(' ');
wrapDevices(DEVN);

// sprite glow dots: same radial profile as glowDot, ~10x cheaper (thousands of dots per frame)
const SPR = {};
function sprite(rgb) { let s = SPR[rgb]; if (s) return s; s = document.createElement('canvas'); s.width = s.height = 128; const g = s.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(.25, `rgba(${rgb},.35)`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return SPR[rgb] = s; }
SCENES[0].api.glowDot = function (ctx, x, y, r, rgb, a) { const ga = ctx.globalAlpha; ctx.globalAlpha = ga * Math.min(1, a); ctx.drawImage(sprite(rgb), x - r, y - r, 2 * r, 2 * r); ctx.globalAlpha = ga; };
function graphN(c, x0, y0, wd, ht, f, u, c0 = NP.c, a = 1) { use('graphN'); nl(c, [[x0, y0 - ht], [x0, y0], [x0 + wd, y0]], NP.e, 5, a); const P0 = []; for (let k = 0; k <= 80 * u; k++) { const v = k / 80; P0.push([x0 + v * wd, y0 - f(v) * ht]); } if (P0.length > 1) { nl(c, P0, c0, 7, a); const p = P0[P0.length - 1]; if (u < 1) { G(c, p[0], p[1], 40, col(c0), .8 * a); G(c, p[0], p[1], 10, WHT, a); } } }
function bulbN(c, x, y, s, a = 1, c0 = NP.a) { nl(c, circlePts(x, y - 30 * s, 60 * s, 50, Math.PI * .75, Math.PI * 2.25), c0, 6, a); nl(c, [[x - 42 * s, y + 12 * s], [x - 28 * s, y + 50 * s], [x + 28 * s, y + 50 * s], [x + 42 * s, y + 12 * s]], c0, 6, a); nl(c, [[x - 26 * s, y + 70 * s], [x + 26 * s, y + 70 * s]], c0, 6, a); G(c, x, y - 30 * s, 90 * s, col(c0), .35 * a); }
// a wireframe globe placed at a screen position (x, y) with screen radius r, spinning on its own camera
function sph2(c, x, y, r, T, c0 = NP.a, a = 1, n = 7, spin = 0, w = 2.6) { c.save(); c.translate(x - 960, y - 540); sphere3(c, orbit([0, 0, 0], T * .3, .3, 1500, 1000), [0, 0, 0], r * 1.5, c0, a, n, spin, w); c.restore(); }
