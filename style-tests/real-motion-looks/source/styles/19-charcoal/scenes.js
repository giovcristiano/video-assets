// "Charcoal Erasure": one sheet, drawn, rubbed out and redrawn. Rostrum camera over a big world.
(function(){
const V = FG.v;
const FPS = 12;
let SETS = [], SEGS = [], CAM = [], STREAK = [];
let seedC = 100;
const S = () => (seedC += 7.31);

// ---------- item builders (world coords)
const wob = (x1, y1, x2, y2, a) => { const r = H.rng(Math.floor(seedC += 3)); a = a == null ? 4 : a; const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.min(7, Math.round(L / 120))), nx = -(y2 - y1) / (L || 1), ny = (x2 - x1) / (L || 1); const out = [];
  for (let i = 0; i <= n; i++) { const u = i / n, o = (i === 0 || i === n ? 0.5 : 1) * (r() - 0.5) * a * 1.6; out.push([x1 + (x2 - x1) * u + nx * o, y1 + (y2 - y1) * u + ny * o]); }
  const ov = 4 + r() * 10; out[0] = [out[0][0] - (x2 - x1) / (L || 1) * ov, out[0][1] - (y2 - y1) / (L || 1) * ov]; return out; };
const L = (pts, w, a, o) => ({ k: 'line', pts, w, a: a == null ? 0.9 : a, o: o || {}, seed: S() });
const HL = (x1, y1, x2, y2, w, a, o) => L(wob(x1, y1, x2, y2, Math.min(9, 2 + Math.hypot(x2 - x1, y2 - y1) * 0.012)), w, a, Object.assign({ broken: 0.07 }, o));
const T = (pts, a, o) => ({ k: 'tone', pts, a, o: o || {} });
const SM = (x, y, rx, ry, a, rot, o) => ({ k: 'smudge', x, y, rx, ry, a, rot: rot || 0, o: o || {} });
const HT = (poly, ang, sp, w, a, col) => ({ k: 'hatch', poly, ang, sp, w, a, col, seed: S() });
const ER = (pts, w, a) => ({ k: 'erase', pts, w, a: a == null ? 0.9 : a, seed: S() });
const GLOW = (x, y, r, col, a) => ({ k: 'glow', x, y, r, col, a });
const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const box = (x, y, w, h, lw, a) => { const o = 6; return [HL(x - o, y, x + w + o, y + 2, lw, a), HL(x + w, y - o, x + w - 2, y + h + o, lw, a), HL(x + w + o, y + h, x - o, y + h - 2, lw, a), HL(x, y + h + o, x + 2, y - o, lw, a)]; };
const TX = (str, x, y, h, o) => { o = o || {}; const ls = CH.letters(str, x, y, { h, seed: S(), align: o.align, slant: o.slant, track: o.track }); return ls.map(p => L(p, o.w || h * 0.11, o.a == null ? 0.95 : o.a, { col: o.col, step: 5, broken: o.broken || 0 })); };
const ellPts = (cx, cy, rx, ry, n, a0, a1) => { const out = []; n = n || 24; a0 = a0 || 0; a1 = a1 == null ? 6.283 : a1; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return out; };

function SET(name, t0, d, te, de, items, o) {
  o = o || {};
  const st = { name, t0, d, te, de: de || 0.5, items, gA: o.gA == null ? 0.42 : o.gA, dyn: o.dyn, noStreak: o.noStreak };
  // weights for progressive drawing
  let tot = 0; st.w = items.map(it => { let w = 60; if (it.k === 'line') { let l = 0; for (let i = 1; i < it.pts.length; i++) l += Math.hypot(it.pts[i][0] - it.pts[i - 1][0], it.pts[i][1] - it.pts[i - 1][1]); w = Math.max(20, l); } else if (it.k === 'tone' || it.k === 'hatch') w = 160; tot += w; return w; });
  st.tot = tot;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const ext = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  for (const it of items) { const ps = it.pts || it.poly; if (ps) ps.forEach(p => ext(p[0], p[1])); else if (it.x != null) { ext(it.x - (it.rx || it.r || 0), it.y - (it.ry || it.r || 0)); ext(it.x + (it.rx || it.r || 0), it.y + (it.ry || it.r || 0)); } }
  if (o.bbox) [x0, y0, x1, y1] = o.bbox;
  st.bb = [x0 - 40, y0 - 40, x1 + 40, y1 + 40];
  // eraser strokes across the set (deterministic)
  const r = H.rng(Math.floor(t0 * 100) + items.length * 13 + 5), W = x1 - x0, Hh = y1 - y0;
  const n = Math.max(3, Math.min(9, Math.round((W * Hh) / 90000) + 3));
  st.streaks = [];
  for (let i = 0; i < n; i++) {
    const cy = y0 + Hh * (i + 0.5) / n + (r() - 0.5) * Hh / n, ang = (r() - 0.5) * 0.7, l = Math.max(W, 200) * (0.7 + r() * 0.5), cx = x0 + W / 2 + (r() - 0.5) * W * 0.3;
    const pts = []; for (let j = 0; j <= 6; j++) { const u = j / 6 - 0.5; pts.push([cx + Math.cos(ang) * l * u + (r() - 0.5) * 20, cy + Math.sin(ang) * l * u + (r() - 0.5) * 30]); }
    st.streaks.push({ pts, w: 40 + r() * 60, seed: r() * 100 });
  }
  SETS.push(st); return st;
}

// ---------- rendering of sets
function drawItems(c, st, prog, mode) {
  const cut = prog * st.tot; let acc = 0;
  for (let i = 0; i < st.items.length; i++) {
    const it = st.items[i], w = st.w[i];
    if (acc >= cut) break;
    const p = Math.min(1, (cut - acc) / w); acc += w;
    if (it.o && it.o.ghostOnly && mode !== 'ghost') continue;
    if (it.o && it.o.inkOnly && mode === 'ghost') continue;
    if (it.k === 'line') CH.line(c, it.pts, it.w * 1.3, it.seed, it.a, Object.assign({ prog: p }, it.o));
    else if (it.k === 'tone') { if (p > 0.3) CH.tone(c, it.pts, it.a * Math.min(1, (p - 0.3) / 0.5), it.o); }
    else if (it.k === 'smudge') CH.smudge(c, it.x, it.y, it.rx, it.ry, it.a * p, it.rot);
    else if (it.k === 'hatch') { if (mode !== 'ghost') CH.hatch(c, it.poly, it.ang, it.sp, it.w, it.a * Math.min(1, p * 2), it.seed, it.col); else CH.tone(c, it.poly, it.a * 0.5); }
    else if (it.k === 'erase') { if (mode !== 'ghost') { c.save(); c.globalCompositeOperation = 'destination-out'; CH.line(c, it.pts, it.w, it.seed, it.a, { prog: p, grit: false, broken: 0.2 }); c.restore(); } }
    else if (it.k === 'lift') { if (mode !== 'ghost') { c.save(); c.globalCompositeOperation = 'destination-out'; CH.smudge(c, it.x, it.y, it.rx, it.ry, it.a * p, it.rot || 0); c.restore(); } }
    else if (it.k === 'glow') { if (mode !== 'ghost') { const g = c.createRadialGradient(it.x, it.y, 0, it.x, it.y, it.r); g.addColorStop(0, `rgba(${CH.COL[it.col]},${it.a * p})`); g.addColorStop(1, `rgba(${CH.COL[it.col]},0)`); c.fillStyle = g; c.fillRect(it.x - it.r, it.y - it.r, it.r * 2, it.r * 2); } }
  }
}
function streakCut(c, st, e, alpha) {
  if (st.noStreak) return;
  c.save(); c.globalCompositeOperation = 'destination-out';
  const n = st.streaks.length;
  for (let i = 0; i < n; i++) {
    const k = Math.max(0, Math.min(1, e * n * 1.2 - i));
    if (k <= 0) continue;
    const s = st.streaks[i];
    const prev = CH.ghost; CH.ghost = true;
    CH.line(c, s.pts, s.w, s.seed, alpha, { prog: k, taper: true, broken: 0.15, step: 12 });
    CH.ghost = prev;
  }
  c.restore();
}

// ---------- layout: compute contact points from the mocap
function figPt(t, joint) { const F = FG.at(t); return F ? [F.J[joint][0], F.J[joint][1]] : [0, 0]; }

function build() {
  SETS = []; seedC = 100;
  // ================= SEGMENTS (all body motion = CMU mocap) =================
  const s0 = 2.5;
  const graphY = (x) => { // activity line height (scene F)
    const P = [[380, 3160], [600, 2930], [760, 2860], [980, 2835], [1200, 2810], [1420, 2830], [1620, 2800], [1790, 2810], [1830, 3150], [2000, 3180], [2300, 3170], [2620, 3190]];
    if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const a = P[i - 1], b = P[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return P[P.length - 1][1];
  };
  SEGS = [
    // 0: oath, right hand raised (13_27 directing traffic: arm up)
    { t0: -1, clip: '13_27', from: 14.2, speed: 0.8, x: 1050, y: 1400, s: s0, yaw: 'face', dir: -1, yawOff: -0.5, expr: { brow: -0.5, mouth: -0.15 } },
    // 1: "this year it's going to be different": fist pump into arms up (79_69 very happy)
    { t0: 3.0, clip: '79_69', from: 4.74, x: 1050, y: 1400, s: s0, yaw: 'face', yawOff: 0.4, expr: { brow: -0.3, mouth: 0.9, open: 0.4 }, xf: 0.3 },
    // 2: weight lifting, 3/4 view with barbell
    { t0: 5.6, clip: '79_93', from: 5.0, x: 2700, y: 1400, s: s0, yaw: 'face', yawOff: 0.75, expr: { brow: -0.9, mouth: -0.4, open: 0.25 }, props: ['barbell'], xf: 0 },
    // 3: punches the burger (02_05)
    { t0: 8.3, clip: '02_05', from: 2.1, x: 2640, y: 1400, s: s0, yaw: 'face', yawOff: 0.1, expr: { brow: -1, mouth: -0.6 }, xf: 0 },
    // 4: on the bed edge, hunched over the phone at 2am (22_03 sits, hands at face)
    { t0: 9.6, clip: '22_03', from: 0.4, x: 2620, y: 1400, s: s0, yaw: 'face', yawOff: -0.15, expr: { brow: 0.4, mouth: -0.2, eye: 0.5 }, props: ['phone'], xf: 0 },
    // 5: week one, a happy walk under the calendar
    { t0: 13.0, clip: '104_11', from: 0, x: 3720, y: 1450, s: s0, yaw: 'travel', expr: { brow: -0.2, mouth: 0.8 }, xf: 0 },
    // 6: up early, a big yawn-stretch (56_07)
    { t0: 15.8, clip: '56_07', from: 3.3, chain: true, s: s0, yaw: 'face', yawOff: 0.5, expr: (t) => t < 16.9 ? { brow: 0.2, mouth: 0, open: 0.8, eyeClosed: 1 } : { brow: -0.2, mouth: 0.7 } },
    // 7: jog start
    { t0: 17.7, clip: '104_06', from: 0.45, chain: true, s: s0, yaw: 'travel', expr: { brow: -0.5, mouth: 0.5 } },
    // 8: unstoppable: arms up
    { t0: 19.05, clip: '79_69', from: 5.7, chain: true, s: s0, yaw: 'face', yawOff: 0.5, expr: { brow: -0.4, mouth: 1, open: 0.6 }, xf: 0.3 },
    // 9: week two: depressed walk
    { t0: 20.38, clip: '91_14', from: 3.2, x: 4120, y: 2760, s: s0, yaw: 'travel', expr: { brow: 0.9, mouth: -0.7, eye: 0.6 }, xf: 0 },
    // 10: drops onto the couch (75_20 low sit), stays slumped
    { t0: 22.9, clip: '14_30', from: 0.6, to: 9.0, chain: true, s: s0, yaw: 'face', yawOff: 0.7, expr: { brow: 0.8, mouth: -0.8, eye: 0.55 }, xf: 0.45 },
    // 11: graph: walking along the activity line
    { t0: 27.94, clip: '104_11', from: 0, x: 600, y: 2930, s: 1.75, yaw: 'travel', floor: graphY, expr: { brow: -0.2, mouth: 0.6 }, xf: 0 },
    { t0: 32.3, clip: '104_12', from: 0.3, chain: true, s: 1.75, yaw: 'travel', floor: graphY, expr: { brow: -0.3, mouth: 0.7 }, xf: 0.3 },
    // 12: the drop: fall on the face (90_16)
    { t0: 34.6, clip: '90_16', from: 2.15, chain: true, dx: 0, s: 1.75, yaw: 'travel', expr: { brow: 0.9, mouth: -0.3, open: 0.8 }, xf: 0.25 },
    // 13: year after year: depressed walk past the calendars
    { t0: 38.35, clip: '91_14', from: 4.4, x: 2980, y: 3500, s: s0, yaw: 'travel', expr: { brow: 0.8, mouth: -0.6, eye: 0.6 }, xf: 0 },
    // 14: why? scratches head (86_09)
    { t0: 42.8, clip: '86_09', from: 11.45, x: 5250, y: 3460, s: s0, yaw: 'face', yawOff: 0.35, expr: { brow: 0.7, mouth: -0.3 }, xf: 0 },
    // 15: start strong: jog
    { t0: 44.9, clip: '104_06', from: 0.2, chain: true, s: s0, yaw: 'travel', expr: { brow: -0.6, mouth: 0.4 }, xf: 0.35 },
    // 16: ...then run out of steam: trudge
    { t0: 46.85, clip: '91_14', from: 4.0, chain: true, s: s0, yaw: 'travel', expr: { brow: 0.9, mouth: -0.7, eye: 0.6 }, xf: 0.4 },
    // 17: not lazy: stands, shifts weight (86_09 idle)
    { t0: 49.6, clip: '86_09', from: 2.0, chain: true, s: s0, yaw: 'face', yawOff: 0.5, expr: { brow: 0.3, mouth: -0.2 }, xf: 0.35 },
    // 18: two forces: being pulled, resisting (19_03)
    { t0: 51.5, clip: '19_03', from: 0, speed: 0.86, x: 2000, y: 4960, s: 3.0, yaw: 'face', yawOff: 0.25, expr: { brow: 0.6, mouth: -0.5, open: 0.3 }, props: ['ropes15'], xf: 0 },
    // 19: harnesses both: hauling (81_07)
    { t0: 57.8, clip: '81_07', from: 0.9, x: 2000, y: 4960, s: 3.0, yaw: 'travel', expr: { brow: -0.8, mouth: -0.3 }, props: ['ropes16'], xf: 0 },
    // 20: let's start: jog toward START
    { t0: 62.3, clip: '104_06', from: 0.15, speed: 0.9, x: 1000, y: 4960, s: 3.0, yaw: 'travel', expr: { brow: -0.6, mouth: 0.5 }, xf: 0 },
  ];
  // the fall: lift the floor down the cliff while he falls
  SEGS[13].lift = (t) => { const k = H.clamp((t - 34.95) / 0.6); return k * k * (graphY(2000) - graphY(1790)); };
  SEGS[13].floor = null;
  FG.prep(SEGS);
  { // walk must arrive at the cliff edge as the fall starts
    const rx = FG.rawProj(SEGS[12], 34.6).J.root[0], d = 1735 - rx;
    SEGS[11].x += d; FG.prep(SEGS); }
  SEGS[13].y = graphY(SEGS[13].x);

  // ================= SETS (what is drawn on the sheet) =================
  // ---- rubbed grounds: every place is first laid in with the side of the stick, then lifted with the eraser
  const WASH = (name, t0, te, x0, x1, yT, yF, yB, aw, af) => {
    const r = H.rng(Math.floor(x0 + yT)), it = [];
    const jag = (y, n) => { const p = []; for (let i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / n, y + (r() - 0.5) * 60]); return p; };
    const ins = 140;
    for (let y = yT + 90; y < yF; y += 120) for (let x = x0 + 120; x < x1; x += 300) it.push(SM(x + (r() - 0.5) * 220, y + (r() - 0.5) * 60, 340 + r() * 140, 110 + r() * 50, aw * (0.55 + r() * 0.5), (r() - 0.5) * 0.12));
    for (let x = x0 + 60; x < x1; x += 330) it.push(SM(x + (r() - 0.5) * 120, (yF + yB) / 2 + (r() - 0.5) * 50, 420 + r() * 100, (yB - yF) * 0.5, af * (0.7 + r() * 0.4), (r() - 0.5) * 0.08));
    for (let i = 0; i < 4; i++) { const y = yF + 30 + r() * (yB - yF - 60); it.push(HL(x0 + r() * 200, y, x1 - r() * 200, y + (r() - 0.5) * 30, 3 + r() * 3, 0.35)); }
    for (let i = 0; i < 4; i++) { const x = x0 + (x1 - x0) * (0.15 + r() * 0.7), y = yT + (yF - yT) * (0.15 + r() * 0.6); it.push({ k: 'lift', x, y, rx: 260 + r() * 160, ry: 40 + r() * 30, a: 0.55, rot: (r() - 0.5) * 0.3 }); }
    SET(name, t0, 0.35, te, 0.6, it, { gA: 0.35 });
  };
  WASH('wA', -5, 5.6, 100, 1900, 380, 1400, 1700, 0.2, 0.42);
  WASH('wB', 5.3, 12.95, 2040, 3420, 540, 1400, 1700, 0.2, 0.45);
  WASH('wD', 12.85, 20.2, 3550, 6700, 360, 1450, 1750, 0.16, 0.42);
  WASH('wE', 20.3, 27.9, 3500, 5800, 1850, 2760, 3050, 0.26, 0.48);
  WASH('wG', 38.3, 42.65, 2500, 4900, 2250, 3500, 3800, 0.16, 0.42);
  WASH('wH', 42.75, 51.4, 4700, 7000, 2450, 3460, 3760, 0.2, 0.42);
  WASH('wI', 51.4, 99, 600, 3600, 3650, 4960, 5260, 0.16, 0.45);
  // ---- A: the oath, JAN 1 calendar
  const flA = SET('floorA', -5, 1, 5.7, 0.6, [HL(200, 1402, 1800, 1398, 5, 0.85), HL(260, 1418, 1500, 1414, 2.5, 0.5), SM(1000, 1415, 700, 14, 0.25)]);
  SET('calendar', -5, 1, 5.5, 0.7, [
    T(rectPts(330, 640, 470, 110), 0.95), ...box(330, 640, 470, 560, 6, 0.9),
    L(ellPts(410, 640, 14, 26, 14), 4), L(ellPts(560, 640, 14, 26, 14), 4), L(ellPts(710, 640, 14, 26, 14), 4),
    ER(CH.letters('JAN', 565, 697, { h: 62, seed: 3 }).flat(), 9, 0.85),
    HT(rectPts(338, 1080, 455, 110), -0.9, 22, 2.2, 0.35), SM(780, 900, 40, 260, 0.35),
  ]);
  SET('jan1', -0.25, 1.0, 5.5, 0.7, TX('1', 565, 935, 300, { w: 34 }));
  SET('fw1', 3.4, 0.35, 5.5, 0.5, burst(1450, 560, 180, 16));
  SET('fw2', 4.0, 0.35, 5.5, 0.5, burst(700, 430, 140, 13));
  SET('fw3', 4.62, 0.35, 5.5, 0.5, burst(1700, 840, 150, 14));
  // ---- B: gym
  SET('floorB', 5.3, 0.4, 9.5, 0.5, [HL(2100, 1402, 3400, 1397, 5, 0.85), SM(2700, 1414, 600, 14, 0.25)]);
  SET('gym', 5.35, 0.75, 8.3, 0.4, [
    HL(2230, 860, 2230, 1400, 7, 0.9), HL(2300, 860, 2300, 1400, 7, 0.9), HL(2200, 1000, 2330, 1000, 4), HL(2200, 1150, 2330, 1150, 4),
    HL(3080, 1240, 3380, 1240, 6), HL(3100, 1240, 3100, 1400, 5), HL(3360, 1240, 3360, 1400, 5),
    L(ellPts(3140, 1205, 22, 30, 12), 5), L(ellPts(3215, 1205, 22, 30, 12), 5), L(ellPts(3300, 1205, 22, 30, 12), 5),
    ...box(2480, 640, 260, 150, 4, 0.75), HT(rectPts(2120, 600, 1280, 260), 0.5, 30, 2, 0.22), SM(3250, 1300, 160, 80, 0.3),
  ]);
  SET('5days', 6.85, 1.0, 9.5, 0.5, TX('5 DAYS A WEEK', 2720, 735, 112, { w: 13 }));
  // ---- burger, placed where the fist lands
  const fist = figPt(9.04, 'rhand'), F9 = FG.at(9.04), sh9 = [F9.J.rclavicle[0], F9.J.rclavicle[1]], dir = V.nrm(V.sub(fist, sh9));
  const bx = fist[0] + dir[0] * 55, by = fist[1] + dir[1] * 55;
  SET('burger', 8.38, 0.4, 9.04, 0.18, [
    L(ellPts(bx, by - 14, 70, 48, 14, Math.PI, 2 * Math.PI), 6), HL(bx - 72, by - 12, bx + 72, by - 12, 5),
    L([[bx - 76, by + 4], [bx - 40, by + 14], [bx, by + 2], [bx + 40, by + 16], [bx + 78, by + 2]], 5), T(rectPts(bx - 70, by + 10, 140, 26), 0.9),
    L([[bx - 70, by + 42], [bx, by + 58], [bx + 70, by + 42]], 5), SM(bx + 10, by + 5, 70, 50, 0.4),
    SM(bx + dir[0] * 90, by + dir[1] * 90, 160, 40, 0.8, Math.atan2(dir[1], dir[0]), { ghostOnly: true }),
  ], { gA: 0.7 });
  const crumbs = []; { const r = H.rng(9); for (let i = 0; i < 16; i++) { const a = Math.atan2(dir[1], dir[0]) + (r() - 0.5) * 1.6, d = 90 + r() * 260; const x = bx + Math.cos(a) * d, y = by + Math.sin(a) * d; crumbs.push(HL(x, y, x + Math.cos(a) * (14 + r() * 26), y + Math.sin(a) * (14 + r() * 26), 4 + r() * 4, 0.85)); } }
  SET('crumbs', 9.05, 0.12, 9.55, 0.3, crumbs);
  // ---- C: bed at 2am, drawn over the rubbed-out gym
  const F10 = FG.at(10.5), hip10 = F10.J.root, seatY = hip10[1] + 8 * 2.5 * F10.seg.nrm;
  const bx0 = hip10[0] - 330, bx1 = hip10[0] + 330;
  SET('night', 9.5, 0.55, 12.95, 0.5, [
    T(rectPts(2060, 560, 1400, 860), 0.55, { step: 30 }), SM(2700, 900, 700, 400, 0.35),
    ...box(2160, 640, 300, 260, 5, 0.85), HT(rectPts(2165, 645, 290, 250), -0.8, 16, 3, 0.75, 'blue'), ER(ellPts(2240, 720, 34, 34, 16, 0.6, 5.2), 16, 0.95),
    HL(bx0, seatY, bx1, seatY - 4, 7), HL(bx0, seatY + 70, bx1, seatY + 66, 5), HL(bx0, seatY - 60, bx0, 1400, 8), HL(bx1, seatY - 10, bx1, 1400, 6),
    T([[bx0, seatY - 6], [bx1, seatY - 10], [bx1, seatY + 66], [bx0, seatY + 70]], 0.7), L(ellPts(bx0 + 90, seatY - 30, 80, 28, 14), 5),
    ...box(3150, 1150, 240, 250, 5, 0.85), ...box(3170, 990, 200, 140, 6, 0.95), HL(2050, 1402, 3450, 1398, 5, 0.85),
    { k: 'lift', x: hip10[0] + 80, y: hip10[1] - 90, rx: 330, ry: 280, a: 0.75 }, { k: 'lift', x: hip10[0] + 60, y: hip10[1] - 60, rx: 160, ry: 140, a: 0.5 },
  ], { gA: 0.35 });
  SET('clock2', 11.35, 0.45, 12.95, 0.5, TX('2:00', 3272, 1062, 96, { w: 12, slant: 0.05 }));
  // ---- D: week one calendar
  const cx0 = 3880, cy0 = 545, cw = 158, chh = 100;
  const calItems = [...box(cx0, cy0, cw * 7, chh * 5, 5, 0.9)];
  for (let i = 1; i < 7; i++) calItems.push(HL(cx0 + i * cw, cy0 + 4, cx0 + i * cw, cy0 + chh * 5 - 4, 2.6, 0.7));
  for (let j = 1; j < 5; j++) calItems.push(HL(cx0 + 4, cy0 + j * chh, cx0 + cw * 7 - 4, cy0 + j * chh, 2.6, 0.7));
  calItems.push(HL(3650, 1452, 6500, 1447, 5, 0.85), SM(4600, 1465, 1100, 14, 0.25));
  SET('calWeek', 12.85, 0.55, 20.2, 0.6, calItems);
  SET('janHdr', 13.0, 0.55, 20.2, 0.6, TX('JANUARY', cx0 + cw * 3.5, cy0 - 62, 78, { w: 9 }));
  for (let i = 0; i < 7; i++) { const x = cx0 + i * cw + cw / 2, y = cy0 + chh / 2, r = 36; SET('x' + i, 13.3 + i * 0.27, 0.16, 20.2, 0.6, [HL(x - r, y - r, x + r, y + r, 8, 0.95), HL(x + r, y - r, x - r, y + r, 8, 0.95)], { noStreak: true }); }
  SET('sun', 15.8, 0.5, 20.2, 0.6, [L(ellPts(5640, 860, 120, 120, 18, Math.PI, 2 * Math.PI), 6), ...[0, 1, 2, 3, 4, 5, 6].map(i => { const a = Math.PI + 0.25 + i * 0.44; return HL(5640 + Math.cos(a) * 160, 860 + Math.sin(a) * 160, 5640 + Math.cos(a) * 250, 860 + Math.sin(a) * 250, 5); }), HL(5300, 862, 6000, 858, 4, 0.7), SM(5640, 820, 110, 50, 0.3)]);
  // ---- E: couch, week two
  const F26 = FG.at(26.0), hip26 = F26.J.root, seatE = hip26[1] + 6 * 2.5 * F26.seg.nrm, ccx = hip26[0] + 60;
  const couch = (x, y, sc, items) => {
    const w = 420 * sc, h = 150 * sc;
    items.push(T([[x - w / 2, y - h * 1.3], [x + w / 2, y - h * 1.3], [x + w / 2, y], [x - w / 2, y]], 0.5));
    items.push(L([[x - w / 2, y], [x - w / 2 + 10, y - h * 1.25], [x, y - h * 1.35], [x + w / 2 - 10, y - h * 1.25], [x + w / 2, y]], 6 * sc));
    items.push(...box(x - w / 2 - 50 * sc, y - h * 0.55, 70 * sc, h * 1.1, 5 * sc, 0.85), ...box(x + w / 2 - 20 * sc, y - h * 0.55, 70 * sc, h * 1.1, 5 * sc, 0.85));
    items.push(HL(x - w / 2, y + h * 0.15, x + w / 2, y + h * 0.15, 6 * sc), HL(x - w / 2, y + h * 0.55, x + w / 2, y + h * 0.55, 5 * sc), HL(x - w / 2 + 20, y + h * 0.55, x - w / 2 + 20, y + h * 0.75, 6 * sc), HL(x + w / 2 - 20, y + h * 0.55, x + w / 2 - 20, y + h * 0.75, 6 * sc));
    items.push(SM(x, y + h * 0.8, w * 0.6, 14 * sc, 0.3));
  };
  const cI = []; couch(ccx, seatE, 1.15, cI);
  cI.push(HL(3700, 2762, 5600, 2758, 5, 0.85), HL(5050, 2300, 5050, 2760, 4), L(ellPts(5050, 2290, 70, 40, 12, Math.PI, 2 * Math.PI), 4), HL(4980, 2290, 5120, 2290, 4));
  SET('couch', 20.3, 0.6, 27.9, 0.6, cI);
  SET('pizza', 22.4, 0.35, 27.9, 0.6, [T([[4920, 2700], [5180, 2690], [5200, 2750], [4900, 2758]], 0.8), L([[4920, 2700], [4960, 2600], [5150, 2610], [5180, 2690]], 5), HL(4990, 2640, 5110, 2650, 3, 0.6)]);
  // other couches for "you're not alone"
  const OTH = [[3450, 2150, 0.75], [5850, 2150, 0.75], [3350, 2900, 0.8], [5950, 2900, 0.8], [4650, 3280, 0.72], [4050, 1830, 0.6], [5250, 1830, 0.6]];
  OTH.forEach((o, i) => { const it = []; couch(o[0], o[1], o[2], it); SET('oc' + i, 26.3 + i * 0.09, 0.35, 27.95, 0.5, it, { gA: 0.3 }); });
  // ---- F: Strava graph
  const gI = [HL(360, 3240, 2640, 3244, 5, 0.85), HL(370, 2350, 360, 3250, 4, 0.7), T([[300, 3245], [2700, 3240], [2700, 3420], [300, 3430]], 0.35, { step: 30 }), SM(1500, 2700, 1300, 500, 0.18)];
  SET('phone', 27.7, 0.45, 38.2, 0.6, gI);
  SET('strava', 28.9, 0.45, 38.2, 0.6, TX('STRAVA', 560, 2330, 70, { w: 9 }));
  const lp = []; for (let x = 380; x <= 2620; x += 30) lp.push([x, graphY(x)]);
  SET('graph', 28.0, 1.2, 38.2, 0.6, [L(lp, 9, 0.95, { step: 6, broken: 0.05 }), T(lp.concat([[2620, 3240], [380, 3240]]), 0.2, { step: 30 })]);
  SET('jan', 29.2, 0.4, 38.2, 0.6, TX('JANUARY', 900, 3335, 60, { w: 8 }));
  SET('31m', 30.4, 0.85, 36.55, 0.45, TX('31,000,000+', 2250, 2500, 106, { w: 13 }));
  SET('workouts', 31.5, 0.6, 36.6, 0.45, TX('WORKOUTS', 2250, 2655, 90, { w: 11 }));
  SET('dropMark', 34.75, 0.25, 38.2, 0.6, [L([[1792, 2800], [1812, 2980], [1830, 3150]], 16, 0.95), SM(1815, 3000, 40, 160, 0.4)]);
  SET('quitday', 36.95, 0.8, 38.2, 0.5, TX("QUITTER'S DAY", 1560, 2560, 150, { w: 17 }));
  SET('qdline', 37.7, 0.25, 38.2, 0.5, [L([[820, 2670], [1560, 2660], [2300, 2676]], 16, 0.85, { col: 'red' })], { noStreak: true });
  // ---- G: calendars year after year
  const yrs = ['2019', '2020', '2021', '2022'];
  yrs.forEach((y, i) => {
    const x = 2920 + i * 380, yy = 2370, it = [...box(x, yy, 330, 380, 5, 0.9), T(rectPts(x, yy, 330, 70), 0.85), ER(CH.letters(y, x + 165, yy + 37, { h: 44, seed: 11 + i }).flat(), 6, 0.9)];
    for (let k = 1; k < 7; k++) it.push(HL(x + k * 47, yy + 80, x + k * 47, yy + 370, 1.8, 0.55));
    for (let k = 1; k < 5; k++) it.push(HL(x + 6, yy + 70 + k * 62, x + 324, yy + 70 + k * 62, 1.8, 0.55));
    SET('cal' + y, 38.35 + i * 0.16, 0.4, 42.65, 0.5, it);
    const rx = x + 47 * (2 + (i % 2)) + 23, ry = yy + 70 + 62 * 2 + 31;
    SET('circ' + y, [39.85, 40.45, 41.05, 41.6][i], 0.28, 42.65, 0.5, [L(ellPts(rx, ry, 44, 38, 20, -0.4, 6.1), 9, 0.95, { col: 'red' })], { noStreak: true });
  });
  SET('midjan', 40.3, 0.9, 42.65, 0.5, TX('MID-JANUARY', 3640, 2900, 124, { w: 14 }));
  SET('floorG', 38.3, 0.4, 42.65, 0.5, [HL(2600, 3502, 4700, 3498, 5, 0.85)]);
  // ---- H: why? clock, lazy
  SET('floorH', 42.75, 0.4, 51.4, 0.5, [HL(4800, 3462, 7000, 3458, 5, 0.85), SM(5800, 3475, 900, 14, 0.25)]);
  SET('qmark', 43.0, 0.55, 44.8, 0.4, TX('?', 5560, 2860, 330, { w: 36 }));
  SET('clock', 44.85, 0.45, 49.55, 0.5, [L(ellPts(5650, 2780, 210, 210, 30), 8), SM(5650, 2780, 210, 210, 0.15), ...[...Array(12)].map((_, i) => { const a = i / 12 * 6.283; return HL(5650 + Math.cos(a) * 175, 2780 + Math.sin(a) * 175, 5650 + Math.cos(a) * 195, 2780 + Math.sin(a) * 195, 5); })],
    { dyn: (c, t) => { if (t < 45.1) return; const a = -1.57 + (t - 45.1) * 3.4, b = -1.57 + (t - 45.1) * 0.28; CH.line(c, [[5650, 2780], [5650 + Math.cos(a) * 160, 2780 + Math.sin(a) * 160]], 9, 501 + Math.floor(t * 12), 0.95); CH.line(c, [[5650, 2780], [5650 + Math.cos(b) * 105, 2780 + Math.sin(b) * 105]], 13, 502, 0.95); } });
  const F50 = FG.at(50.4), head50 = F50.J.head;
  SET('lazy', 49.95, 0.6, 51.0, 0.35, TX('LAZY', head50[0], head50[1] - 200, 200, { w: 22 }), { gA: 0.55 });
  SET('lazyX', 50.75, 0.2, 51.0, 0.35, [L([[head50[0] - 280, head50[1] - 150], [head50[0] + 290, head50[1] - 270]], 18, 0.95)], { gA: 0.55 });
  // ---- I: the brain, two forces
  const bc = [2100, 4180]; const bt = (q) => [bc[0] + (q[0] - bc[0]) * 0.72, bc[1] + (q[1] - bc[1]) * 0.72 + 30];
  const BU = [[0.48, 0.05], [0.51, -0.12], [0.43, -0.3], [0.26, -0.41], [0.05, -0.45], [-0.16, -0.42], [-0.34, -0.33], [-0.47, -0.17], [-0.51, 0.0], [-0.46, 0.15], [-0.37, 0.21], [-0.4, 0.29], [-0.3, 0.37], [-0.14, 0.36], [-0.06, 0.28], [0.03, 0.25], [0.17, 0.24], [0.28, 0.18], [0.36, 0.11], [0.43, 0.1]];
  const bp = (u) => bt([bc[0] + u[0] * 1500, bc[1] + u[1] * 1150]);
  const brainOut = BU.map(bp);
  const gyri = []; { const r = H.rng(44); for (let i = 0; i < 22; i++) { let x = (r() - 0.5) * 0.82, y = (r() - 0.6) * 0.62; if (x * x / 0.2 + y * y / 0.11 > 0.85) { i--; continue; } const p = [[x, y]]; let a = r() * 6.28; for (let k = 0; k < 5; k++) { a += (r() - 0.5) * 2.2; p.push([p[k][0] + Math.cos(a) * 0.045, p[k][1] + Math.sin(a) * 0.045]); } gyri.push(L(p.map(bp), 5, 0.65, { broken: 0.25 })); } }
  const cereb = []; for (let i = 0; i < 5; i++) cereb.push(L([bp([-0.38, 0.25 + i * 0.024]), bp([-0.25, 0.27 + i * 0.022]), bp([-0.1, 0.27 + i * 0.018])], 4, 0.7));
  SET('brain', 51.5, 0.9, 99, 1, [L(brainOut, 10, 0.95, { closed: true, step: 8 }), L([bp([0.33, 0.09]), bp([0.15, 0.02]), bp([-0.08, -0.04])], 8, 0.9), L([bp([0.04, -0.44]), bp([0.0, -0.25]), bp([-0.04, -0.06])], 7, 0.85), ...cereb, T(brainOut, 0.16), SM(...bt([2100, 4350]), 600, 90, 0.3), ...gyri, HL(800, 4962, 3500, 4958, 5, 0.85), SM(2100, 4975, 1000, 14, 0.25)]);
  SET('start', 54.55, 0.6, 99, 1, TX('START', 2400, 4150, 120, { w: 15, col: 'red' }), { gA: 0.3 });
  SET('quit', 56.35, 0.55, 99, 1, TX('QUIT', 1780, 4150, 120, { w: 15, col: 'blue' }), { gA: 0.3 });
  SET('startRub', 62.6, 0.6, 99, 1, [SM(2400, 4150, 260, 100, 0.25), L([[2170, 4235], [2400, 4245], [2630, 4230]], 14, 0.8, { col: 'red' })], { noStreak: true });
}
function burst(x, y, r, n) {
  const it = [], rr = H.rng(Math.floor(x + y));
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rr() * 0.3, r0 = r * (0.18 + rr() * 0.1), r1 = r * (0.75 + rr() * 0.45); it.push(L([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * (r0 + r1) / 2 + rr() * 6, y + Math.sin(a) * (r0 + r1) / 2 + rr() * 6 + 8], [x + Math.cos(a) * r1, y + Math.sin(a) * r1 + 14]], 5 + rr() * 3, 0.9)); }
  it.push(SM(x, y, r * 0.5, r * 0.5, 0.25));
  return it;
}

// ---------- camera (rostrum): keys [t, x, y, zoom]; x may be 'F' (follow the figure) with an offset
function follow(t, dx) { let s = 0, n = 0; for (let k = -2; k <= 2; k++) { const F = FG.at(t + k * 0.2); if (F) { s += F.J.root[0]; n++; } } return (n ? s / n : 0) + (dx || 0); }
function camAt(t) {
  const K = CAM; let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++;
  const a = K[i], b = K[Math.min(K.length - 1, i + 1)];
  const f = b[0] > a[0] ? H.clamp((t - a[0]) / (b[0] - a[0])) : 0, e = 0.5 - 0.5 * Math.cos(Math.PI * f);
  const vx = (k) => (typeof k[1] === 'number' ? k[1] : follow(t, k[4] || 0));
  return { x: vx(a) + (vx(b) - vx(a)) * e, y: a[2] + (b[2] - a[2]) * e, z: a[3] + (b[3] - a[3]) * e };
}
CAM = [
  [0, 960, 1010, 1.32], [2.9, 940, 1000, 1.46],
  [3.15, 1000, 930, 1.06], [5.45, 1020, 920, 1.12],
  [5.95, 2720, 1010, 1.18], [8.25, 2720, 1010, 1.26],
  [8.45, 2780, 1010, 1.3], [9.45, 2800, 1000, 1.36],
  [9.8, 2720, 1060, 1.3], [12.85, 2840, 1080, 1.5],
  [13.35, 4250, 1000, 1.14], [15.0, 'F', 1000, 1.18, 0], [15.8, 'F', 1010, 1.2, 0], [19.0, 'F', 1030, 1.18, 0], [20.2, 'F', 1040, 1.22, 0],
  [20.75, 4350, 2400, 1.12], [25.9, 4550, 2380, 1.3],
  [26.45, 4580, 2420, 1.22], [27.6, 4650, 2540, 0.6],
  [28.15, 1500, 2830, 0.86], [30.2, 1760, 2800, 0.9], [31.9, 1800, 2810, 0.92], [34.2, 'F', 2870, 1.0, 420], [35.6, 1900, 2950, 1.15], [36.4, 1800, 2930, 1.1], [36.95, 1560, 2800, 0.95], [38.1, 1560, 2790, 1.0],
  [38.65, 3700, 2930, 0.9], [42.5, 3690, 2930, 0.94],
  [43.0, 5420, 3060, 1.12], [44.6, 5410, 3050, 1.18], [45.2, 'F', 3000, 1.02, -200], [49.0, 'F', 3030, 1.05, -250], [49.7, 'F', 3080, 1.1, 0], [51.3, 'F', 3100, 1.16, 0],
  [51.95, 2100, 4350, 0.88], [57.4, 2120, 4370, 0.92],
  [57.9, 2150, 4380, 0.92], [61.8, 2200, 4400, 0.96],
  [62.4, 2100, 4440, 0.98], [65.4, 2280, 4440, 1.08],
];

// ---------- props
function drawProps(c, F, t, mode) {
  const J = F.J, s = F.s, g = mode === 'ghost';
  for (const pr of F.props) {
    if (pr === 'barbell') {
      const P = F.P, a = P.lhand, b = P.rhand, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const e0 = [a[0] - d[0] * 0.45, a[1] - d[1] * 0.45, a[2] - d[2] * 0.45], e1 = [b[0] + d[0] * 0.45, b[1] + d[1] * 0.45, b[2] + d[2] * 0.45];
      const pr2 = MC.project({ e0, e1 }, { x: F.seg.x, y: F.seg.y, scale: s, yaw: F.seg.yawV });
      const A = pr2.e0, B = pr2.e1, l2 = Math.hypot(B[0] - A[0], B[1] - A[1]), l3 = Math.hypot(d[0], d[1], d[2]) * 1.9 * s, fs = Math.min(1, l2 / (l3 || 1));
      CH.line(c, [[A[0], A[1]], [B[0], B[1]]], 6, 300, 0.95, { taper: false });
      const ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
      for (const E of [A, B]) for (const k of [0, 1]) {
        const ox = Math.cos(ang) * (k ? 14 : -2) * (E === A ? 1 : -1), oy = Math.sin(ang) * (k ? 14 : -2) * (E === A ? 1 : -1);
        c.save(); c.translate(E[0] + ox, E[1] + oy); c.rotate(ang);
        const rx = 22 * s * (1 - fs * 0.75) + 6, ry = 22 * s;
        const pts = ellPts(0, 0, rx, ry, 18).map(p => [p[0], p[1]]);
        CH.tone(c, pts, 0.9, { raw: true }); if (!g) CH.line(c, pts, 4, 301 + k, 0.9, { closed: true, raw: true });
        c.restore();
      }
    } else if (pr === 'phone') {
      const m = V.lerp2([J.lhand[0], J.lhand[1]], [J.rhand[0], J.rhand[1]], 0.5);
      if (!g) {
        const gl = c.createRadialGradient(m[0], m[1], 0, m[0], m[1], 260); gl.addColorStop(0, 'rgba(206,50,36,0.55)'); gl.addColorStop(0.5, 'rgba(196,44,34,0.18)'); gl.addColorStop(1, 'rgba(196,44,34,0)');
        c.fillStyle = gl; c.fillRect(m[0] - 260, m[1] - 260, 520, 520);
      }
      c.save(); c.translate(m[0], m[1] + 10); c.rotate(-0.4);
      CH.tone(c, rectPts(-14, -24, 28, 48), 1, { raw: true });
      if (!g) { c.fillStyle = 'rgba(230,70,50,0.9)'; c.fillRect(-9, -18, 18, 34); }
      c.restore();
    } else if (pr === 'ropes15' || pr === 'ropes16') {
      const hand = [J.rhand[0], J.rhand[1]], hand2 = [J.lhand[0], J.lhand[1]], waist = [J.root[0], J.root[1] - 4 * s];
      const rope = (a, b, sag, col, seed, prog) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag]; const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1]]); } CH.line(c, pts, 7, seed, 0.9, { prog, col, step: 10, broken: 0.1 }); };
      if (pr === 'ropes15') {
        if (t > 54.9) rope(hand, [2300, 4220], 30, 'ink', 700, H.clamp((t - 54.9) / 0.4));
        if (t > 56.6) rope(waist, [1880, 4230], 60, 'ink', 701, H.clamp((t - 56.6) / 0.4));
      } else { rope(hand, [2300, 4220], 20, 'ink', 702, 1); rope(hand2, [1880, 4230], 40, 'ink', 703, 1); }
    }
  }
}

// ---------- frame
let LAY = null;
function layers(cw, ch) {
  if (LAY && LAY.w === cw) return LAY;
  const ink = H.canvas(cw, ch), gh = H.canvas(cw >> 1, ch >> 1), vig = H.canvas(cw, ch);
  const vc = vig.getContext('2d'), g = vc.createRadialGradient(cw / 2, ch * 0.48, ch * 0.3, cw / 2, ch / 2, cw * 0.62);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,14,8,0.42)'); vc.fillStyle = g; vc.fillRect(0, 0, cw, ch);
  LAY = { w: cw, ink, gh, vig, ic: ink.getContext('2d'), gc: gh.getContext('2d') };
  return LAY;
}
function stainCanvas() {
  const W = 480, Hh = 380, cv = H.canvas(W, Hh), c = cv.getContext('2d'), r = H.rng(5);
  for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * Hh, rr = 8 + r() * 50; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(60,55,48,${0.07 + r() * 0.12})`); g.addColorStop(1, 'rgba(60,55,48,0)'); c.fillStyle = g; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(250,246,236,${0.12 + r() * 0.12})`; c.lineWidth = 2 + r() * 5; const x = r() * W, y = r() * Hh, a = (r() - 0.5) * 0.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 60, y + Math.sin(a) * 60); c.stroke(); }
  return cv;
}
let STAIN;
const WORLD = [0, 0, 7680, 6080];

function ghostTimes(t) {
  const out = [], q = 1 / 6, base = Math.floor(t / q) * q;
  const q1 = 0.25, b1 = Math.floor(t / q1) * q1;
  for (let k = 1; k <= 5; k++) { const tg = b1 - k * q1; out.push([tg, 0.2 * (1 - k / 6.5) * (0.55 + 0.9 * H.hash(Math.round(tg * 4) * 1.3))]); }
  const q2 = 0.5, b2 = Math.floor(t / q2) * q2;
  for (let k = 3; k <= 14; k++) out.push([b2 - k * q2, 0.075 * (1 - k / 16)]);
  return out;
}

function render(ctx, t, opt) {
  opt = opt || {};
  const cw = ctx.canvas.width, ch = ctx.canvas.height, k = cw / 1920;
  const L = layers(cw, ch), cam = opt.cam || camAt(t);
  const fi = Math.round(t * FPS);
  // rostrum creep: tiny mechanical drift
  const cx = cam.x + H.noise(t * 0.3, 4) * 6, cy = cam.y + H.noise(t * 0.3, 5) * 4, z = cam.z;
  const A = z * k, E = k * 960 - cx * A, F_ = k * 540 - cy * A;
  const vx0 = cx - 960 / z - 50, vx1 = cx + 960 / z + 50, vy0 = cy - 540 / z - 50, vy1 = cy + 540 / z + 50;
  const inView = (bb) => !(bb[2] < vx0 || bb[0] > vx1 || bb[3] < vy0 || bb[1] > vy1);
  // ---- paper
  ctx.setTransform(A, 0, 0, A, E, F_);
  const P = CH.pats(ctx);
  ctx.fillStyle = P.paper; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  ctx.globalAlpha = 1; ctx.drawImage(STAIN, WORLD[0], WORLD[1], WORLD[2], WORLD[3]);
  // ---- ghost layer (half res, blurred): rubbed-out history
  const gc = L.gc; gc.setTransform(1, 0, 0, 1, 0, 0); gc.clearRect(0, 0, L.gh.width, L.gh.height);
  gc.setTransform(A / 2, 0, 0, A / 2, E / 2, F_ / 2);
  CH.ghost = true;
  for (const st of SETS) {
    if (opt.bare) break;
    if (!st.te || t < st.te || !inView(st.bb)) continue;
    const e = H.clamp((t - st.te) / st.de), age = t - st.te;
    gc.globalAlpha = st.gA * Math.min(1, e * 1.4) * (0.55 + 0.45 * Math.exp(-age / 6));
    drawItems(gc, st, 1, 'ghost');
    gc.globalAlpha = 1; streakCut(gc, st, 1, 0.6);
  }
  if (!opt.noFigure) {
    for (const [tg, a] of ghostTimes(t)) {
      if (tg < -1) continue;
      const G = FG.at(tg); if (!G) continue;
      const bx = G.J.root[0], by = G.J.root[1]; if (bx < vx0 - 300 || bx > vx1 + 300 || by < vy0 - 300 || by > vy1 + 500) continue;
      FG.draw(gc, G, 'ghost', a, 0);
      // eraser pass through the old pose
      const r = H.rng(Math.round(tg * 12) + 3); const ang = (r() - 0.5) * 1.2, l = 180 * G.s / 2.5;
      gc.save(); gc.globalCompositeOperation = 'destination-out'; gc.globalAlpha = 0.5;
      const ox = G.J.thorax[0] + (r() - 0.5) * 60, oy = G.J.thorax[1] + (r() - 0.5) * 120;
      CH.line(gc, [[ox - Math.cos(ang) * l, oy - Math.sin(ang) * l], [ox, oy + (r() - 0.5) * 20], [ox + Math.cos(ang) * l, oy + Math.sin(ang) * l]], 26 + r() * 20, 9, 1, { grit: false });
      gc.restore();
    }
  }
  CH.ghost = false;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.filter = `blur(${(3.4 * k * z).toFixed(1)}px)`; ctx.globalAlpha = 1; ctx.drawImage(L.gh, 0, 0, cw, ch); ctx.restore();
  // ---- ink layer: current charcoal
  const ic = L.ic; ic.setTransform(1, 0, 0, 1, 0, 0); ic.clearRect(0, 0, cw, ch);
  ic.setTransform(A, 0, 0, A, E, F_);
  for (const st of SETS) {
    if (opt.bare) break;
    if (t < st.t0 || !inView(st.bb)) continue;
    const e = st.te ? H.clamp((t - st.te) / st.de) : 0; if (e >= 1) continue;
    const p = H.clamp((t - st.t0) / st.d);
    ic.globalAlpha = 1 - 0.55 * e;
    drawItems(ic, st, p, 'ink');
    if (st.dyn) st.dyn(ic, t);
    ic.globalAlpha = 1;
    if (e > 0) streakCut(ic, st, e, 1);
  }
  // other sofa-sitters (line 8): drawn figures that appear with their couches
  if (!opt.bare && t > 26.3 && t < 28.6) drawOthers(ic, t);
  let fig = null;
  if (!opt.noFigure) {
    fig = FG.at(t);
    if (fig) {
      const pv = FG.at(t - 1 / 12); if (pv) { const hd = [fig.J.head[0] - pv.J.head[0], fig.J.head[1] - pv.J.head[1]]; fig.hairLag = [-hd[0] * 0.5, -hd[1] * 0.5]; }
      if (fig.props.includes('phone')) drawProps(ic, fig, t, 'ink');
      FG.draw(ic, fig, 'ink', 1, fi * 13.7);
      if (!fig.props.includes('phone')) drawProps(ic, fig, t, 'ink');
      else { // phone light on the face: red pastel rubbed over the near side of the face
        const hp = [fig.J.head[0], fig.J.head[1] + 10];
        const gl = ic.createRadialGradient(hp[0], hp[1], 0, hp[0], hp[1], 90); gl.addColorStop(0, 'rgba(210,60,40,0.4)'); gl.addColorStop(1, 'rgba(210,60,40,0)'); ic.fillStyle = gl; ic.fillRect(hp[0] - 90, hp[1] - 90, 180, 180);
      }
    }
  }
  if (opt.extra) opt.extra(ic);
  // paper tooth bites into fresh charcoal
  ic.globalCompositeOperation = 'destination-out'; ic.fillStyle = CH.pats(ic).tooth; ic.globalAlpha = 0.85;
  ic.save(); ic.scale(0.5, 0.5); ic.fillRect(vx0 * 2, vy0 * 2, (vx1 - vx0) * 2, (vy1 - vy0) * 2); ic.restore();
  ic.globalAlpha = 1; ic.globalCompositeOperation = 'source-over';
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(L.ink, 0, 0);
  // ---- projection: lamp vignette, exposure flicker of a frame-by-frame shoot, dust
  ctx.drawImage(L.vig, 0, 0);
  const fl = H.hash(fi * 1.37) - 0.5;
  ctx.fillStyle = fl > 0 ? `rgba(255,250,235,${fl * 0.05})` : `rgba(30,20,10,${-fl * 0.06})`; ctx.fillRect(0, 0, cw, ch);
  const r = H.rng(fi + 999); ctx.fillStyle = 'rgba(25,20,15,0.5)';
  for (let i = 0; i < 3; i++) if (r() < 0.5) { ctx.beginPath(); ctx.arc(r() * cw, r() * ch, (0.6 + r() * 1.4) * k, 0, 6.283); ctx.fill(); }
}

function drawOthers(c, t) {
  const OTH = [[3450, 2150, 0.75], [5850, 2150, 0.75], [3350, 2900, 0.8], [5950, 2900, 0.8], [4650, 3280, 0.72], [4050, 1830, 0.6], [5250, 1830, 0.6]];
  OTH.forEach((o, i) => {
    const t0 = 26.45 + i * 0.09; if (t < t0) return;
    const e = H.clamp((t - 27.95) / 0.5); if (e >= 1) return;
    const clip = i % 3 === 1 ? '22_03' : '14_30', ct = clip === '22_03' ? 1 + i * 0.3 + (t - 26) * 0.6 : [3.6, 0, 13.5, 15.5, 0, 17.0, 4.4][i] + (t - 26) * 0.5;
    const P = MC.pose(clip, ct), n = FG.norm(clip), sc = 2.5 * o[2] * n;
    const yaw = -MC.facing(clip, ct) + (clip === '22_03' ? -0.2 : 0.7) + (i % 2 ? Math.PI * 0.15 : 0);
    const J0 = MC.project(P, { x: 0, y: 0, scale: sc, yaw, flip: i % 2 === 1 });
    const hipY = J0.root[1];
    const seat = o[1] + 6 * 2.5 * o[2] * n;
    const J = MC.project(P, { x: o[0] - J0.root[0], y: seat - hipY + 0 , scale: sc, yaw, flip: i % 2 === 1 });
    // move so the hip sits on the seat
    const dy = o[1] + 12 * o[2] - J.root[1]; for (const k in J) J[k][1] += dy;
    c.globalAlpha = (1 - e) * H.clamp((t - t0) / 0.3);
    FG.draw(c, { J, s: sc, fwd: [i % 2 ? -0.6 : 0.6, 0.6], expr: { brow: 0.8, mouth: -0.7, eye: 0.6 }, props: [], t, noShadow: true }, 'ink', 0.85, Math.round(t * 12) * 3 + i * 50);
    c.globalAlpha = 1;
  });
}

window.STYLE = {
  name: 'Charcoal Erasure',
  fps: FPS,
  setup: async (H) => { CH.build(H); STAIN = stainCanvas(); build(); },
  draw: (ctx, t, H) => render(ctx, t),
  thumb: (ctx, H) => thumb(ctx),
  sfx: [
    [0.05, 'scratch'], [3.42, 'whoosh'], [5.6, 'paper'], [7.0, 'scratch'], [9.04, 'thud'], [9.55, 'paper'], [11.38, 'scratch'], [11.0, 'buzz'],
    [13.1, 'paper'], [13.32, 'tick'], [14.4, 'tick'], [15.2, 'tick'], [19.3, 'whoosh'], [20.4, 'paper'], [24.3, 'thud'], [26.45, 'scratch'],
    [28.0, 'paper'], [30.45, 'scratch'], [34.95, 'slidedown'], [35.5, 'thud'], [37.0, 'scratch'], [38.4, 'paper'], [39.88, 'scratch'], [40.5, 'scratch'],
    [42.8, 'paper'], [43.05, 'scratch'], [45.0, 'tick'], [45.9, 'tick'], [46.85, 'slidedown'], [50.0, 'scratch'], [50.78, 'scratch'], [51.05, 'paper'],
    [51.6, 'paper'], [54.6, 'scratch'], [56.4, 'scratch'], [58.0, 'heartbeat'], [62.4, 'riser'],
  ],
};
STYLE._render = render; STYLE._camAt = camAt;

// ---------- thumbnail
function thumb(ctx) {
  const cam = { x: 7000, y: 5560, z: 1 };
  render(ctx, 0, { cam, noFigure: true, bare: true, extra: (c) => {
    const W = (fn) => { c.save(); fn(); c.restore(); };
    // heavy rubbed ground, darker to the right, eraser-lifted light behind the head
    for (let i = 0; i < 26; i++) { const r = H.rng(i + 5); CH.smudge(c, 6000 + r() * 2000, 4950 + r() * 1100, 380 + r() * 200, 120 + r() * 60, 0.35 + r() * 0.3, (r() - 0.5) * 0.2); }
    CH.tone(c, [[5980, 5930], [8000, 5900], [8000, 6100], [5980, 6100]], 0.6);
    W(() => { c.globalCompositeOperation = 'destination-out'; CH.smudge(c, 6450, 5300, 520, 380, 0.75, 0); CH.smudge(c, 6420, 5260, 260, 200, 0.6, 0); });
    // the January-1st self: arms up, rubbed out into a ghost
    const gp = MC.pose('79_69', 7.0), gn = FG.norm('79_69');
    const GJ = MC.project(gp, { x: 6330, y: 6080, scale: 5.0 * gn, yaw: -MC.facing('79_69', 7.0) + 0.6 });
    W(() => { c.filter = 'blur(7px)'; FG.draw(c, { J: GJ, s: 5.0 * gn, fwd: [0.6, 0.6], expr: {}, props: [], t: 0, noShadow: true }, 'ghost', 0.55, 0); });
    W(() => { c.globalCompositeOperation = 'destination-out'; const tj = GJ.thorax; for (let k = 0; k < 4; k++) CH.line(c, [[tj[0] - 300, tj[1] - 330 + k * 190], [tj[0], tj[1] - 300 + k * 190], [tj[0] + 300, tj[1] - 270 + k * 185]], 44, 40 + k, 0.45, { grit: false }); });
    // couch
    CH.tone(c, [[6150, 5500], [6930, 5480], [6940, 5810], [6140, 5830]], 0.5);
    CH.line(c, [[6140, 5830], [6160, 5520], [6540, 5470], [6930, 5500], [6950, 5820]], 14, 11, 0.95);
    CH.line(c, [[6090, 5815], [7000, 5800]], 16, 12, 0.95); CH.line(c, [[6100, 5900], [6990, 5895]], 12, 13, 0.9); CH.line(c, [[6120, 5905], [6125, 5990]], 14, 14, 0.9); CH.line(c, [[6960, 5900], [6965, 5985]], 14, 15, 0.9);
    // the man, head in hands (22_03 mocap), drawn big
    const fp = MC.pose('22_03', 2.2), fn = FG.norm('22_03'), sc = 5.0 * fn, yaw = -MC.facing('22_03', 2.2) - 0.3;
    const J0 = MC.project(fp, { x: 0, y: 0, scale: sc, yaw });
    const J = MC.project(fp, { x: 6560 - J0.root[0], y: 5790 + 8 * sc - J0.root[1] + 0 * sc, scale: sc, yaw });
    const dy = 5800 - J.root[1]; for (const k in J) J[k][1] += dy;
    const rj = MC.project({ a: fp.rclavicle, b: fp.lclavicle }, { scale: 1, yaw });
    FG.draw(c, { J, s: sc, fwd: [0.55, 0.5], expr: { brow: 0.9, mouth: -0.8, eye: 0.3 }, props: [], t: 0.5 }, 'ink', 1, 77);
    // words
    for (const it of TX('I QUIT', 7480, 5230, 225, { w: 28, slant: 0.08 })) CH.line(c, it.pts, it.w * 1.3, it.seed, 1, it.o);
    CH.line(c, [[7060, 5390], [7480, 5378], [7900, 5395]], 28, 9, 0.9, { col: 'red' });
  } });
}
})();
