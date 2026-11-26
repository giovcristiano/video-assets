// The charcoal man: mocap-driven body with a coat, trousers, dark hair. Drawn as charcoal mass + broken contours.
(function(){
const FG = {}; window.FG = FG;
const NORM = {};
const rgbOf = (a) => { const v = Math.round(120 - a * 90); return v + ',' + Math.round(v * 0.93) + ',' + Math.round(v * 0.86); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]), nrm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
const lerp2 = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
FG.v = { sub, add, mul, len, nrm, lerp2 };

function norm(clip) {
  if (NORM[clip]) return NORM[clip];
  const p = MC.pose(clip, 0);
  const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const leg = (d3(p.lhipjoint, p.lfemur) + d3(p.lfemur, p.ltibia) + d3(p.rhipjoint, p.rfemur) + d3(p.rfemur, p.rtibia)) / 2;
  return (NORM[clip] = 86 / leg);
}
FG.norm = norm;

// ---- segments
FG.prep = function (SEGS) {
  for (let i = 0; i < SEGS.length; i++) {
    const s = SEGS[i];
    s.t1 = i < SEGS.length - 1 ? SEGS[i + 1].t0 : 66;
    s.speed = s.speed || 1; s.xf = s.xf == null ? 0.25 : s.xf; s.nrm = norm(s.clip);
    const o = { from: s.from, to: s.to != null ? s.to : MC.dur(s.clip), speed: s.speed };
    s.o = o;
    let yaw;
    if (s.yaw === 'travel') {
      const p1 = MC.pose(s.clip, (s.t1 - s.t0), o);
      yaw = -Math.atan2(p1.root[2], p1.root[0]);
    } else if (typeof s.yaw === 'number') yaw = s.yaw;
    else yaw = -MC.facing(s.clip, 0, o);
    if (s.dir === -1) yaw += Math.PI;
    s.yawV = yaw + (s.yawOff || 0);
    if (s.chain && i > 0) {
      const pv = FG.rawProj(SEGS[i - 1], s.t0);
      s.x = pv.J.root[0] + (s.dx || 0); if (s.y == null) s.y = SEGS[i - 1].y;
    }
  }
  FG.SEGS = SEGS;
};
FG.rawProj = function (s, t) {
  const u = Math.max(0, t - s.t0);
  const P = MC.pose(s.clip, u, s.o);
  const sc = s.s * s.nrm;
  const J = MC.project(P, { x: s.x, y: s.y, scale: sc, yaw: s.yawV, flip: s.flip });
  if (s.floor) { const dy = s.floor(J.root[0], t) - s.y; if (dy) for (const k in J) J[k][1] += dy; }
  if (s.lift) { const dy = s.lift(t); if (dy) for (const k in J) J[k][1] += dy; }
  // body forward (screen) from shoulders
  const r = [P.rclavicle[0] - P.lclavicle[0], P.rclavicle[2] - P.lclavicle[2]];
  const fx = r[1], fz = -r[0], fl = Math.hypot(fx, fz) || 1, cy = Math.cos(s.yawV), sy = Math.sin(s.yawV);
  const sx = (fx * cy - fz * sy) / fl * (s.flip ? -1 : 1), sz = (fx * sy + fz * cy) / fl;
  return { J, s: sc, fwd: [sx, sz], seg: s, P };
};
FG.segAt = function (t) { const S = FG.SEGS; let k = -1; for (let i = 0; i < S.length; i++) if (t >= S[i].t0) k = i; return k; };
FG.at = function (t) {
  const S = FG.SEGS, k = FG.segAt(t); if (k < 0) return null;
  const s = S[k]; if (s.hide) return null;
  const A = FG.rawProj(s, t);
  if (k > 0 && s.xf > 0 && t < s.t0 + s.xf && !S[k - 1].hide) {
    const B = FG.rawProj(S[k - 1], t), f = H.ease.inOut((t - s.t0) / s.xf);
    for (const j in A.J) { const a = A.J[j], b = B.J[j]; A.J[j] = [b[0] + (a[0] - b[0]) * f, b[1] + (a[1] - b[1]) * f, b[2] + (a[2] - b[2]) * f]; }
    A.fwd = [B.fwd[0] + (A.fwd[0] - B.fwd[0]) * f, B.fwd[1] + (A.fwd[1] - B.fwd[1]) * f];
  }
  A.expr = s.expr ? (typeof s.expr === 'function' ? s.expr(t) : s.expr) : {};
  A.props = s.props || []; A.t = t; A.k = k;
  return A;
};

// ---- drawing
const C = CH;
function hull(pts) {
  pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  up.pop(); lo.pop(); return lo.concat(up);
}
function circ(out, c, r, n) { for (let i = 0; i < n; i++) { const a = i / n * 6.283; out.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } }
// limb outline (left & right edges) along joint chain with widths
function limbEdges(pts, ws) {
  const P = C.densify(pts, 6), n = P.length, Cm = C.cum(P), L = Cm[n - 1] || 1;
  const Lp = [], Rp = [];
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const u = Cm[i] / L, seg = u * (ws.length - 1), k = Math.min(ws.length - 2, Math.floor(seg)), w = (ws[k] + (ws[k + 1] - ws[k]) * (seg - k)) / 2;
    Lp.push([P[i][0] + nx * w, P[i][1] + ny * w]); Rp.push([P[i][0] - nx * w, P[i][1] - ny * w]);
  }
  return [Lp, Rp];
}
function jit(p, seed, a) { return [p[0] + H.noise(seed * 3.1, 1) * a, p[1] + H.noise(seed * 3.1, 2) * a]; }

// mode: 'ink' | 'ghost'. al: alpha. seed: per-frame boil seed
// a searching double contour: main line + a lighter, wandering second pass (redrawn every frame)
function contour(c, pts, w, seed, a, o) {
  o = o || {};
  C.line(c, pts, w, seed, a, Object.assign({ broken: 0.3, step: 9 }, o));
  const off = pts.map((pt, i) => [pt[0] + H.noise(i * 0.7 + seed * 0.13, 21) * w * 0.9, pt[1] + H.noise(i * 0.7 + seed * 0.13, 22) * w * 0.9]);
  C.line(c, off, w * 0.45, seed + 0.5, a * 0.55, Object.assign({ broken: 0.55, step: 9, grit: false }, o));
}
FG.draw = function (c, F, mode, al, seed) {
  const J = F.J, s = F.s, g = mode === 'ghost';
  const p = (n) => [J[n][0], J[n][1]];
  const bo = g ? 0 : 1.1 * s / 2.5; // boil amplitude
  const q = (n, k) => bo ? jit(p(n), seed + k * 7.7, bo) : p(n);
  const lw = 2.4 * s; // contour weight
  const nearL = J.lclavicle[2] > J.rclavicle[2];
  const near = nearL ? 'l' : 'r', far = nearL ? 'r' : 'l';
  const prev = C.ghost; C.ghost = g;
  c.save(); c.globalAlpha = al;
  const ex = F.expr || {};
  const fsgn = (F.fwd[0] >= 0 ? 1 : -1);
  // shadow on the floor: rubbed charcoal pool
  if (!F.noShadow) {
    const fy = Math.max(J.ltoes[1], J.rtoes[1], J.ltibia[1], J.rtibia[1]);
    C.smudge(c, (J.ltibia[0] + J.rtibia[0]) / 2 - fsgn * 8 * s, fy + 2 * s, 42 * s, 6 * s, g ? 0.5 : 0.7);
  }
  const limb = (pts, ws, toneA, k, lwm) => {
    const [Lp, Rp] = limbEdges(pts, ws);
    const poly = Lp.concat(Rp.slice().reverse());
    if (g) C.tone(c, poly, toneA, { raw: true });
    else { C.solid(c, poly, rgbOf(toneA)); C.tone(c, poly, 0.35, { raw: true }); contour(c, Lp, lw * (lwm || 1), seed + k, 0.95); contour(c, Rp, lw * 0.75 * (lwm || 1), seed + k + 3, 0.9, { broken: 0.45 }); }
  };
  const leg = (sd, k) => {
    limb([q(sd + 'hipjoint', k), q(sd + 'femur', k + 1), q(sd + 'tibia', k + 2)], [17 * s, 13.5 * s, 11 * s], g ? 0.9 : 0.95, k);
    const a = p(sd + 'tibia'), b = p(sd + 'toes'), d = sub(b, a), e = add(b, mul(d, 0.3));
    const [Ls, Rs] = limbEdges([lerp2(a, b, -0.1), lerp2(a, b, 0.5), e], [11 * s, 9.5 * s, 6 * s]);
    const sp = Ls.concat(Rs.reverse());
    C.tone(c, sp, 1, { raw: true }); if (!g) { C.solid(c, sp, '28,26,24'); contour(c, sp, lw * 0.8, seed + k + 5, 0.9, { closed: true }); }
  };
  const arm = (sd, k, toneA) => {
    const sh = q(sd + 'clavicle', k), el = q(sd + 'humerus', k + 1), wr = q(sd + 'radius', k + 2), hd = p(sd + 'hand');
    limb([sh, el, wr], [15 * s, 12 * s, 11 * s], toneA, k);
    // hand: a pale charcoal mitten, knuckles hinted
    const dir = sub(hd, wr), u = nrm(dir), n = [-u[1], u[0]];
    const cx = add(wr, mul(u, 6.5 * s)), hw = 4.4 * s, hl = 8.5 * s;
    const hp = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; hp.push(add(cx, add(mul(u, Math.cos(a) * hl * 0.62), mul(n, Math.sin(a) * hw * (Math.cos(a) > 0 ? 1 : 0.85))))); }
    if (g) C.tone(c, hp, 0.6, { raw: true });
    else { C.solid(c, hp, '150,140,126'); C.line(c, hp, lw * 0.75, seed + k + 9, 0.9, { closed: true, broken: 0.3 }); }
    // cuff
    if (!g) C.line(c, [add(wr, mul(n, 5.5 * s)), add(wr, mul(n, -5.5 * s))], lw * 0.9, seed + k + 11, 0.9);
  };
  arm(far, 40, g ? 0.85 : 0.68);
  leg(far, 10); leg(near, 20);
  // ---- coat (heavy wool mass)
  const cpts = [];
  const cc = (n, r) => circ(cpts, p(n), r * s, 10);
  cc('root', 14); cc('lowerback', 13); cc('upperback', 14); cc('thorax', 13.5); cc('lclavicle', 7); cc('rclavicle', 7);
  for (const sd of ['l', 'r']) { const hp = p(sd + 'hipjoint'), kn = p(sd + 'femur'); circ(cpts, lerp2(hp, kn, 0.62), 9.5 * s, 8); }
  let hl = hull(cpts);
  if (bo) hl = hl.map((pt, i) => jit(pt, seed + i * 0.37, bo * 0.8));
  if (g) C.tone(c, hl, 0.85, { raw: false, step: 10 });
  else { const hp2 = C.densify(hl, 10, true); C.solid(c, hp2, '74,68,62'); C.tone(c, hp2, 0.45, { raw: true }); }
  if (!g) {
    // finger-rubbed shadow that spills past the contour on the back side
    const ub = p('upperback'), lb = p('root');
    C.smudge(c, ub[0] - fsgn * 12 * s, ub[1], 18 * s, 30 * s, 0.55);
    C.smudge(c, lb[0] - fsgn * 12 * s, lb[1] + 6 * s, 16 * s, 26 * s, 0.45);
    contour(c, hl, lw * 1.3, seed + 60, 0.95, { closed: true, broken: 0.22, step: 10 });
    // lapel / opening of the coat, a fold line on the back
    const nk = p('lowerneck'), rt = p('root'), fs = F.fwd[0];
    const fr = mul([fs, 0], 10 * s * Math.min(1, Math.abs(fs) + 0.25));
    const hemMid = lerp2(p('lfemur'), p('rfemur'), 0.5);
    C.line(c, [add(nk, fr), add(lerp2(nk, rt, 0.5), mul(fr, 1.1)), add(lerp2(rt, hemMid, 0.5), mul(fr, 0.8))], lw * 0.8, seed + 61, 0.75, { broken: 0.4 });
    C.line(c, [add(lerp2(nk, rt, 0.3), mul(fr, -1.2)), add(lerp2(nk, rt, 0.75), mul(fr, -1.0))], lw * 0.6, seed + 62, 0.6, { broken: 0.5 });
    // light catching the front of the coat: a few eraser lifts
    c.save(); c.globalCompositeOperation = 'destination-out';
    const fl = add(lerp2(nk, rt, 0.35), mul(fr, 0.55));
    C.line(c, [add(fl, [0, -8 * s]), add(fl, mul(fr, 0.2)), add(fl, [fs * 2 * s, 14 * s])], 3.2 * s, seed + 63, 0.55, { grit: false, broken: 0.4 });
    c.restore();
  }
  // ---- head
  const un = p('upperneck'), hd = p('head');
  let ax = nrm(sub(hd, un)); if (!isFinite(ax[0])) ax = [0, -1];
  const R = 12.6 * s;
  const hc = add(un, mul(ax, R * 0.32));
  const fs = F.fwd[0], side = fs >= 0 ? 1 : -1, pf = Math.min(1, Math.abs(fs) * 1.3);
  const sv = [-ax[1] * side, ax[0] * side];
  const hpt = (a, b) => add(hc, add(mul(sv, a * R), mul(ax, b * R)));
  const fp = (a, b) => hpt(a * (0.6 + 0.4 * pf), b);
  // neck in shadow
  {
    const nb = p('lowerneck'), nt = hpt(-0.05, -0.6);
    const [Ln, Rn] = limbEdges([nb, nt], [9.5 * s, 8.5 * s]);
    const np = Ln.concat(Rn.reverse());
    if (g) C.tone(c, np, 0.6, { raw: true }); else C.solid(c, np, '120,112,100');
  }
  const skull = [];
  for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.35 + i / 10 * Math.PI * 1.22; skull.push(hpt(Math.cos(a) * 0.9, Math.sin(a) * 1.02)); }
  const m0 = ex.mouth || 0;
  const face = [[0.4, -0.98], [0.68, -0.9], [0.84, -0.66], [0.9 + 0.03 * m0, -0.45], [0.92, -0.3], [1.0, -0.2], [1.2, -0.06], [1.12, 0.06], [1.0, 0.2], [0.96, 0.34], [0.92, 0.62], [0.7, 0.92]];
  const facePts = face.map(([a, b]) => fp(a, b));
  const headPoly = skull.concat(facePts);
  if (g) { C.tone(c, headPoly, 0.6, { raw: true }); }
  else {
    c.save(); c.fillStyle = '#e2dbcd'; c.beginPath(); headPoly.forEach((pt, i) => i ? c.lineTo(pt[0], pt[1]) : c.moveTo(pt[0], pt[1])); c.closePath(); c.fill(); c.restore();
    // modelling: rubbed shadow on the back of the face, under the cheekbone, eye socket
    const sh = hpt(-0.15, -0.3); C.smudge(c, sh[0], sh[1], R * 0.85, R * 0.65, 0.6);
    const so = fp(0.5, 0.14); C.smudge(c, so[0], so[1], R * 0.3, R * 0.2, 0.28);
    const jw = fp(0.3, -0.75); C.smudge(c, jw[0], jw[1], R * 0.45, R * 0.25, 0.4);
    contour(c, facePts, lw * 0.95, seed + 80, 0.95, { broken: 0.12, step: 5 });
    contour(c, [hpt(-0.55, -0.62), hpt(-0.1, -0.9), facePts[0]], lw * 0.8, seed + 81, 0.85, { broken: 0.3, step: 6 });
    const blink = Math.max(H.blink(F.t || 0, 3), ex.eyeClosed || 0);
    const eo = ex.eye == null ? 1 : ex.eye;
    const eye = fp(0.62, 0.08), er = 1.25 * s;
    if (blink > 0.5 || eo < 0.2) C.line(c, [add(eye, mul(sv, -er * 1.5)), add(add(eye, mul(sv, er * 1.2)), mul(ax, -er * 0.4))], lw * 0.6, seed + 82, 0.95, { taper: false });
    else { c.save(); c.fillStyle = 'rgba(18,16,14,0.95)'; c.beginPath(); c.ellipse(eye[0], eye[1], er * 0.9, er * (0.5 + 0.55 * eo), 0, 0, 6.283); c.fill(); c.restore(); C.line(c, [add(eye, add(mul(sv, -er * 1.6), mul(ax, er * 0.6))), add(eye, mul(ax, er * 1.0)), add(eye, add(mul(sv, er * 1.4), mul(ax, er * 0.5)))], lw * 0.45, seed + 87, 0.8); }
    const bw = ex.brow || 0;
    const b1 = fp(0.36, 0.36 + 0.05 * -bw), b2 = fp(0.9, 0.36 + 0.14 * bw);
    C.line(c, [b1, add(lerp2(b1, b2, 0.5), mul(ax, 0.04 * R)), b2], lw * 0.8, seed + 83, 0.95);
    const m = m0, op = ex.open || 0;
    const m1 = fp(0.6, -0.5 + 0.06 * m), m2 = fp(0.92, -0.45), mm = add(lerp2(m1, m2, 0.5), mul(ax, -m * 0.1 * R));
    C.line(c, [m1, mm, m2], lw * 0.7, seed + 84, 0.95);
    if (op > 0.05) { const mo = add(lerp2(m1, m2, 0.62), mul(ax, -op * 0.07 * R)); c.save(); c.fillStyle = 'rgba(18,16,14,0.9)'; c.beginPath(); c.ellipse(mo[0], mo[1], 0.12 * R, 0.15 * R * op + 1, Math.atan2(ax[1], ax[0]), 0, 6.283); c.fill(); c.restore(); }
    if (pf > 0.4) { const e1 = hpt(-0.05, 0.1), e2 = hpt(-0.25, 0.0), e3 = hpt(-0.08, -0.25); C.line(c, [e1, e2, e3], lw * 0.65, seed + 85, 0.85); }
  }
  // hair: heavy black mass, strands lag behind motion
  const lag = F.hairLag || [0, 0];
  const hairL = [[0.66, 0.6], [0.88, 0.56], [0.78, 0.88], [0.3, 1.16], [-0.35, 1.14], [-0.88, 0.84], [-1.08, 0.35], [-1.02, -0.18], [-0.82, -0.55], [-0.5, -0.5], [-0.32, -0.08], [-0.05, 0.38], [0.35, 0.52]];
  const hair = hairL.map(([a, b]) => { const pt = hpt(a, b); const w = Math.max(0, -a) * 0.6 + (b > 0.8 ? 0.3 : 0); return add(pt, mul(lag, w)); });
  if (g) C.tone(c, hair, 1, { step: 8 });
  if (!g) {
    C.solid(c, C.densify(hair, 8, true), '22,20,18');
    for (let i = 0; i < 6; i++) { const a0 = hpt(0.55 - i * 0.3, 1.02 - i * 0.12), a1 = add(hpt(-0.2 - i * 0.22, 0.62 - i * 0.25), mul(lag, 0.6)), a2 = add(hpt(-0.75 - i * 0.1, 0.1 - i * 0.3), mul(lag, 1)); C.line(c, [a0, a1, a2], lw * 0.8, seed + 90 + i, 0.85, { broken: 0.3 }); }
    C.line(c, [hpt(0.15, 1.05), hpt(0.75, 0.82), add(hpt(0.98, 0.5), mul(lag, 0.3))], lw * 1.1, seed + 96, 0.95);
    // eraser lift: a highlight dragged through the hair
    c.save(); c.globalCompositeOperation = 'destination-out'; C.line(c, [hpt(0.3, 0.95), hpt(-0.3, 0.9), hpt(-0.75, 0.55)], 2.2 * s, seed + 97, 0.5, { grit: false, broken: 0.4 }); c.restore();
  }
  arm(near, 30, g ? 0.85 : 0.56);
  C.ghost = prev;
  c.restore();
  return { hc, R, sv, ax };
};
})();
