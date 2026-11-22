// VIDEO 2 NEON 2 — "Every Version of You Already Exists": world of branching world-lines.
// part 0: shared devices, cards, title, cold open, I. The Experiment
SH.length = 0;
// ---------- world-line tree ----------
function wtGen(seed, O, depth = 4, len = 200, spread = .5, ang = -Math.PI / 2, kids = 2, shrink = .74) { const R = rng(seed), B = [];
  const go = (p, a, d, L) => { const e = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L], nx = -Math.sin(a), ny = Math.cos(a), bw = (R() - .5) * .35 * L, m = [lerp(p[0], e[0], .5) + nx * bw, lerp(p[1], e[1], .5) + ny * bw]; B.push({ P: cr([p, m, e], 6), d, tip: d === depth - 1, e, k: B.length });
    if (d < depth - 1) for (let k = 0; k < kids; k++) go(e, a + (k - (kids - 1) / 2) * spread * (1 + R() * .35) + (R() - .5) * .12, d + 1, L * (shrink + R() * .1)); };
  go(O, ang, 0, len); return { B, depth }; }
function wtDraw(c, W, g, T, o = {}) { use('wtDraw'); const { a = 1, c0 = NP.b, c1 = NP.d, tipC = NP.c, bub = 0, w = 5, hl = -1 } = o;
  for (const b of W.B) { const u = cl(g * W.depth - b.d); if (u <= 0) continue; const on = hl >= 0 && b.k === hl; don(c, b.P, u, on ? NP.you : (b.d % 2 ? c1 : c0), w * Math.max(.4, 1 - b.d * .13), a, u < 1 ? 1 : 0);
    if (u >= 1 && !b.tip) G(c, b.e[0], b.e[1], 9, '255,255,255', a * .7); if (b.tip && u >= 1 && bub > 0) { const r = 16 * bub * (1 + .08 * Math.sin(T * 2 + b.k)); nl(c, cpts(b.e[0], b.e[1], r, 30), tipC, 3, a); G(c, b.e[0], b.e[1], r * 2.4, col(tipC), .35 * a); } } }
// big bubble "world" frame: content clipped inside
function bubWorld(c, x, y, r, T, a, fn, c0 = NP.d) { use('bubWorld'); if (a <= 0 || r < 6) return; c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.globalAlpha *= a; fn(); c.restore(); nl(c, cpts(x, y, r, 120), c0, 5, a); G(c, x, y, r * 1.15, col(c0), .07 * a); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + T * .15; G(c, x + Math.cos(an) * r, y + Math.sin(an) * r, 12, col(c0), .6 * a); } }
function mini(c, x, y, s, fn) { c.save(); c.translate(x, y); c.scale(s, s); c.translate(-960, -560); fn(); c.restore(); }
function coin2(c, x, y, r, sp, a = 1, face = '') { use('coin2'); const w = Math.cos(sp), rx = Math.max(5, Math.abs(w) * r); nl(c, cpts(x, y, rx, 70, r), NP.c, 7, a); nl(c, cpts(x, y, rx * .78, 70, r * .78), NP.c, 3, .6 * a); G(c, x, y, r * 1.4, col(NP.c), .2 * a); if (face && Math.abs(w) > .4) lab(c, face, x, y + r * .05, r * .9 * Math.abs(w), a * Math.abs(w), 'g'); }
function deskScene(c, x, y, s, T, o = {}) { use('deskScene'); const { pose = PZ.sitS, a = 1, scr = 0, c0 = NP.you, mon = true } = o; nl(c, [[x - 40 * s, y - 120 * s], [x + 260 * s, y - 120 * s]], NP.e, 5, a); nl(c, [[x + 230 * s, y - 120 * s], [x + 230 * s, y]], NP.e, 5, a); if (mon) box(c, x + 150 * s, y - 210 * s, 180 * s, 120 * s, NP.a, 4, a); else { nl(c, [[x + 200 * s, y - 120 * s], [x + 200 * s, y - 230 * s], [x + 150 * s, y - 260 * s]], NP.e, 4, a); G(c, x + 150 * s, y - 250 * s, 60 * s, col(NP.c), .5 * a); } if (scr > 0) G(c, x + 150 * s, y - 210 * s, 100 * s, col(NP.a), .25 * scr * a);
  nl(c, [[x - 150 * s, y - 130 * s], [x - 150 * s, y]], NP.e, 4, a); return rig(c, x - 110 * s, y, 330 * s, { ...pose, fac: 1 }, c0, { a }); }
function feedN(c, x, y, w, h, T, sp, hiK = -1, a = 1) { use('feedN'); c.save(); c.beginPath(); c.rect(x - w / 2, y - h / 2, w, h); c.clip(); const off = (T * sp) % 120; for (let k = -1; k < h / 120 + 1; k++) { const yy = y - h / 2 + k * 120 - off + 60, idx = Math.floor((T * sp) / 120) + k; const on = idx % 7 === 3; box(c, x, yy, w - 40, 96, on ? NP.c : NP.e, on ? 4 : 3, a * (on ? 1 : .6)); if (on) nl(c, [[x - 14, yy - 18], [x + 18, yy], [x - 14, yy + 18], [x - 14, yy - 18]], NP.c, 3, a); else nl(c, [[x - w / 2 + 40, yy - 10], [x + 40, yy - 10]], NP.e, 3, .5 * a); } c.restore(); box(c, x, y, w, h, NP.a, 5, a); }
function cmtN(c, x, y, s, a = 1, c0 = NP.b, mood = 0) { use('cmtN'); box(c, x, y, 300 * s, 120 * s, c0, 4, a); nl(c, [[x - 110 * s, y + 60 * s], [x - 130 * s, y + 100 * s], [x - 70 * s, y + 60 * s]], c0, 4, a); for (let k = 0; k < 2; k++) nl(c, [[x - 110 * s, y - 20 * s + k * 34 * s], [x + (k ? 40 : 110) * s, y - 20 * s + k * 34 * s]], c0, 3, .7 * a); if (mood) lab(c, '!', x + 120 * s, y + 4 * s, 70 * s, a, 'r'); }
function shelfN(c, x, y, w, rows, T, hi = -1, hu = 0, a = 1) { use('shelfN'); const R = rng(4); for (let j = 0; j < rows; j++) { const yy = y + j * 170; nl(c, [[x - w / 2, yy], [x + w / 2, yy]], NP.e, 5, a); let xx = x - w / 2 + 20, k = 0; while (xx < x + w / 2 - 40) { const bw = 26 + R() * 22, bh = 100 + R() * 46, on = j * 100 + k === hi; const dy = on ? -60 * hu : 0; box(c, xx + bw / 2, yy - bh / 2 + dy, bw, bh, on ? NP.you : [NP.a, NP.b, NP.d, NP.e][Math.floor(R() * 4)], on ? 5 : 3, on ? a : .55 * a); if (on && hu > 0) { const W = wtGen(5, [xx + bw / 2, yy - 20 + dy], 3, 26, .7); wtDraw(c, W, hu, T, { w: 2, a }); G(c, xx + bw / 2, yy - bh / 2 + dy, 120 * hu, col(NP.you), .25 * hu); } xx += bw + 6; k++; } } }
// borrowed devices
function phoneN(c, x, y, s, a = 1, c0 = NP.a) { box(c, x, y, 240 * s, 440 * s, c0, 8, a); nl(c, [[x - 30 * s, y + 190 * s], [x + 30 * s, y + 190 * s]], c0, 5, a); }
function boxN(c, x, y, s, op = 0, a = 1) { const w = 320 * s, h = 220 * s, d = 90 * s; nl(c, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h], [x - w / 2, y]], NP.a, 7, a); nl(c, [[x - w / 2, y - h], [x - w / 2 + d, y - h - d * .6], [x + w / 2 + d, y - h - d * .6], [x + w / 2, y - h]], NP.a, 5, a * (1 - op)); nl(c, [[x + w / 2, y], [x + w / 2 + d, y - d * .6], [x + w / 2 + d, y - h - d * .6]], NP.a, 5, a); if (op > 0) nl(c, [[x - w / 2, y - h], [x - w / 2 - 20 * s, y - h - 160 * s * op], [x + w / 2 - 20 * s, y - h - 160 * s * op], [x + w / 2, y - h]], NP.c, 6, a); }
const EQ_S = 'iħ ∂ψ/∂t = Ĥψ';
// ---------- double slit (3D) ----------
const SL3 = { sx: 120, sw: 24, y0: 150, y1: 540, H: 680, W: 640, scrZ: 1300, gunZ: -1350 };
const SLD = (() => { const R = rng(77), I = [], Cc = []; while (I.length < 1500) { const x = (R() - .5) * 1300, env = Math.exp(-x * x / (2 * 290 * 290)), p = Math.pow(Math.cos(x / 50), 2) * env; if (R() < p) I.push([x, 170 + R() * 360]); } for (let k = 0; k < 1500; k++) { const sg = R() < .5 ? -1 : 1, x = sg * 170 + (R() + R() + R() - 1.5) * 120; Cc.push([x, 170 + R() * 360]); } return { I, C: Cc }; })();
function slit3(c, C, T, o = {}) { use('slit3'); const { a = 1, scr = 1, gun = 1, det = 0, wallA = 1 } = o, s = SL3, W = s.W, H = s.H;
  const panels = [[-W, -s.sx - s.sw, 0, H], [-s.sx + s.sw, s.sx - s.sw, 0, H], [s.sx + s.sw, W, 0, H], [-s.sx - s.sw, -s.sx + s.sw, 0, s.y0], [-s.sx - s.sw, -s.sx + s.sw, s.y1, H], [s.sx - s.sw, s.sx + s.sw, 0, s.y0], [s.sx - s.sw, s.sx + s.sw, s.y1, H]];
  if (wallA > 0) for (const [x0, x1, y0, y1] of panels) { const P = [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]; fill3(c, C, P, col(NP.a), .07 * a * wallA); nl3(c, C, [...P, P[0]], NP.a, 3, a * wallA); }
  if (scr > 0) { const P = [[-760, 0, s.scrZ], [760, 0, s.scrZ], [760, H, s.scrZ], [-760, H, s.scrZ]]; fill3(c, C, P, col(NP.c), .04 * a * scr); nl3(c, C, [...P, P[0]], NP.c, 4, a * scr); }
  if (gun > 0) { box3(c, C, [0, 340, s.gunZ], [180, 140, 260], NP.e, 3, a * gun); nl3(c, C, [[0, 340, s.gunZ + 130], [0, 340, s.gunZ + 200]], NP.e, 6, a * gun); }
  if (det > 0) for (const x of [-s.sx, s.sx]) { const b = bb3(C, [x, s.y1 + 60, -60]); if (b) { G(c, b.x, b.y, 60 * b.s, col(NRED), .7 * det * a); G(c, b.x, b.y, 18 * b.s, WHT, det * a); } box3(c, C, [x, s.y1 + 60, -60], [70, 50, 70], NRED, 3, det * a); }
  nl3(c, C, [[-900, 0, s.gunZ - 200], [900, 0, s.gunZ - 200], [900, 0, s.scrZ + 200], [-900, 0, s.scrZ + 200], [-900, 0, s.gunZ - 200]], NP.e, 2, .4 * a); }
function slitDots3(c, C, n, mode = 'I', a = 1, fresh = 0) { const D = SLD[mode]; for (let k = 0; k < Math.min(n, D.length); k++) { const b = bb3(C, [D[k][0], D[k][1], SL3.scrZ - 2]); if (!b) continue; const nw = fresh > 0 && k > n - fresh; G(c, b.x, b.y, (nw ? 10 : 5) * b.s * 2.2, nw ? '255,255,255' : col(NP.c), a * b.f); } }
function eFly3(c, C, u, hit, both = 0, a = 1) { // electron flight: u 0..1, hit = [x,y] on screen; both = wave through both slits
  const g = [0, 340, SL3.gunZ + 200], w1 = [-SL3.sx, (SL3.y0 + SL3.y1) / 2, 0], w2 = [SL3.sx, (SL3.y0 + SL3.y1) / 2, 0], h = [hit[0], hit[1], SL3.scrZ];
  const pt = (w, v) => v < .5 ? mixV(g, w, v * 2) : mixV(w, h, (v - .5) * 2); const paths = both ? [w1, w2] : [hit[0] < 0 ? w1 : w2];
  for (const w of paths) { const p = pt(w, u), b = bb3(C, p); if (b) { G(c, b.x, b.y, 40 * b.s * 2, col(both ? NP.d : NP.c), a * (both ? .6 : 1)); G(c, b.x, b.y, 10 * b.s * 2, WHT, a); } } }
function scr2(c, x, y, w, h, n, mode, a = 1, fresh = 0) { use('scr2'); box(c, x, y, w, h, NP.c, 4, a); const D = SLD[mode], sx = w / 1520, sy = h / SL3.H; for (let k = 0; k < Math.min(n, D.length); k++) { const nw = fresh && k > n - fresh; G(c, x + D[k][0] * sx, y + h / 2 - D[k][1] * sy, nw ? 9 : 4.5, nw ? '255,255,255' : col(NP.c), a); } }
function hist2(c, x, y, w, h, n, mode, a = 1, c0 = NP.c) { use('hist2'); const D = SLD[mode], nb = 64, Bn = new Array(nb).fill(0); for (let k = 0; k < Math.min(n, D.length); k++) { const i = Math.floor((D[k][0] / 1520 + .5) * nb); if (i >= 0 && i < nb) Bn[i]++; } const mx = Math.max(8, ...Bn); const P0 = Bn.map((v, i) => [x - w / 2 + (i + .5) * w / nb, y - v / mx * h]); nl(c, [[x - w / 2, y], [x + w / 2, y]], NP.e, 3, a); nl(c, cr(P0, 3), c0, 4, a); }
function waveFn(c, x0, x1, y, amp, peaks, T, a = 1, c0 = NP.c, fill = .1) { use('waveFn'); const P0 = []; for (let x = x0; x <= x1; x += 4) { let v = 0; for (const [m, s, wt] of peaks) v += wt * Math.exp(-Math.pow((x - m) / s, 2)); P0.push([x, y - v * amp * (1 + .03 * Math.sin(T * 3 + x * .02))]); } nl(c, P0, c0, 5, a); lit(c, () => { c.fillStyle = `rgba(${col(c0)},${fill * a})`; c.beginPath(); c.moveTo(x0, y); for (const p of P0) c.lineTo(p[0], p[1]); c.lineTo(x1, y); c.fill(); }); nl(c, [[x0, y], [x1, y]], NP.e, 3, .6 * a); return P0; }
function catV(c, x, y, s, a = 1, c0 = NP.a, st = 1) { use('catV'); const P = [[-90, 0], [-100, -80], [-70, -140], [-80, -200], [-50, -170], [-20, -175], [10, -205], [15, -150], [40, -100], [100, -80], [120, -40], [110, 0], [-90, 0]]; nl(c, cr(P.map(p => [x + p[0] * s, y + p[1] * s]), 4), c0, 6, a); nl(c, cr([[x + 110 * s, y - 20 * s], [x + 170 * s, y - 60 * s], [x + 160 * s, y - 130 * s]], 6), c0, 6, a); for (const ex of [-55, -15]) { if (st < 0) { nl(c, [[x + (ex - 8) * s, y - 150 * s], [x + (ex + 8) * s, y - 134 * s]], c0, 4, a); nl(c, [[x + (ex - 8) * s, y - 134 * s], [x + (ex + 8) * s, y - 150 * s]], c0, 4, a); } else G(c, x + ex * s, y - 142 * s, 9 * s, col(NP.c), a); } }
function slitIcon(c, x, y, s, a = 1) { for (const [y0, y1] of [[-90, -30], [-10, 10], [30, 90]]) nl(c, [[x, y + y0 * s], [x, y + y1 * s]], NP.a, 6, a); for (let k = 0; k < 5; k++) nl(c, [[x + 40 * s, y - 60 * s + k * 30 * s], [x + 60 * s, y - 60 * s + k * 30 * s]], NP.c, 4, a * (k % 2 ? .4 : 1)); }

// ---------- chapter card: a world-line splitting at a node ----------
function cardV2(it) { return (c, t, T) => { use('cardV2'); const n = it.n, R = rng(n * 13 + 5), nb = 3 + (n % 3), N0 = [960, 440], gu = uu(t, .05, .7, EZ.o), bu = uu(t, .45, 1.3, EZ.o);
  don(c, cr([[960, 640], [960 + 14 * Math.sin(n * 2), 540], N0], 8), gu, NP.b, 5, 1); G(c, 960, 640, 30, col(NP.b), gu);
  for (let k = 0; k < nb; k++) { const an = -Math.PI / 2 + (k - (nb - 1) / 2) * (2.3 / nb) + (R() - .5) * .14, L = 250 + R() * 70, tip = [N0[0] + Math.cos(an) * L * 1.7, N0[1] + Math.sin(an) * L * .78], P = cr([N0, [lerp(N0[0], tip[0], .35), lerp(N0[1], tip[1], .75)], tip], 10), cc = [NP.c, NP.d, NP.a, NP.b, NP.you][k % 5]; don(c, P, bu, cc, 4, .9);
    if (bu >= 1) { const r = 22 + 5 * Math.sin(t * 2 + k); nl(c, cpts(tip[0], tip[1], r, 40), cc, 3, uu(t, 1.75, .4)); G(c, tip[0], tip[1], 70, col(cc), .3 * uu(t, 1.75, .4)); } }
  const ru = uu(t, .5, .5, EZ.back); nl(c, cpts(N0[0], N0[1], 78 * ru, 60), NP.you, 5, ru); G(c, N0[0], N0[1], 200, col(NP.you), .25 * ru); if (ru > .3) call(c, [[ROMN[n], ...AC]], 960, N0[1] + 26, 70, cl((ru - .3) * 2));
  call(c, [[it.title.toUpperCase(), WT]], 960, 770, 118, apg(T, it.t0 + .55, .4)); typeLab(c, it.line, 960, 862, 52, (t - 1.0) * 1.6, 's', .95); }; }
for (const it of LTL.items) if (it.kind === 'card') SH.push({ t0: it.t0, fn: cardV2(it), push: .04, id: it.id });
// ---------- title ----------
const TW = wtGen(31, [960, 1010], 4, 100, .95, -Math.PI / 2, 2, .86);
SH.push({ t0: IT.title.t0, push: .05, id: 'title', fn: (c, t, T) => { // one you, branching into many
  wtDraw(c, TW, uu(t, 0, 1.6, EZ.o), T, { a: .55, bub: 0, w: 4 }); const tips = TW.B.filter(b => b.tip); tips.forEach((b, k) => { const u = uu(t, 1.0 + k * .08, .5); rig(c, b.e[0], b.e[1] + 30, 70, [PZ.cheer, PZ.shrug, PZ.wave, PZ.think, PZ.hips, PZ.point, PZ.slump, PZ.reach][k % 8], [NP.c, NP.d, NP.a, NP.b][k % 4], { a: .7 * u, glow: .5 }); });
  rig(c, 960, 1010, 120, PZ.stand, NP.you, { a: uu(t, 0, .4) });
  call(c, [['EVERY VERSION OF YOU', WT]], 960, 300, 104, apg(T, IT.title.t0 + .15, .4)); call(c, [['ALREADY EXISTS', ...AC]], 960, 475, 170, apg(T, IT.title.t0 + .35, .4)); call(c, [['(NO, SERIOUSLY)', WT]], 960, 570, 60, apg(T, IT.title.t0 + .9, .5)); } });

// ---------------- COLD OPEN ----------------
const CO_W = { root: [960, 960], tips: [[560, 380], [960, 300], [1360, 380]] };
function coTree(c, T, g, a = 1, hl = -1) { const [rx, ry] = CO_W.root; G(c, rx, ry, 40, col(NP.b), a); CO_W.tips.forEach((tp, k) => { const P = cr([[rx, ry], [rx, 700], [lerp(rx, tp[0], .6), 560], tp], 10); don(c, P, g, k === hl ? NP.you : [NP.c, NP.d, NP.a][k], 5, a); if (g >= 1) { nl(c, cpts(tp[0], tp[1], 70, 60), [NP.c, NP.d, NP.a][k], 4, a); G(c, tp[0], tp[1], 150, col([NP.c, NP.d, NP.a][k]), .25 * a); rig(c, tp[0], tp[1] + 42, 70, [PZ.sitS, PZ.slump, PZ.point][k], NP.you, { a, glow: .5 }); } }); }
seq('e0_1', [
  [null, (c, t, T) => { // somewhere out there...
    coTree(c, T, uu(t, .1, 1.6, EZ.o), 1); dust(c, T, 40, 3, .4);
  }, [], .05],
  ['version', (c, t, T, K) => { // a version of you who never clicked on this video
    bubWorld(c, 960, 540, 400, T, 1, () => { nl(c, [[560, 820], [1360, 820]], NP.e, 3, .6); const J = deskScene(c, 900, 800, 1.1, T, { scr: 1 }); feedN(c, 1065, 570, 190, 126, T, 60 + 40 * Math.sin(t), -1, 1); const hu = uu(t, K[0] - .4, .4) * (1 - uu(t, K[0] + .6, .4)); if (hu > 0) G(c, 1080, 570, 30, '255,255,255', .8 * hu); }, NP.c);
  }, ['never'], .03, { fade: .5 }],
  [["there's", 1], (c, t, T, K) => { // another who clicked, got bored, and left about four seconds ago
    bubWorld(c, 960, 540, 400, T, 1, () => { nl(c, [[560, 820], [1360, 820]], NP.e, 3, .6); const lu = uu(t, K[2] - .3, 1.8, EZ.io); const ck = uu(t, K[0] - .2, .3); box(c, 1135, 610, 200, 130, NP.a, 4, 1); if (ck > 0) { G(c, 1135, 610, 90, col(NP.a), .4 * ck); nl(c, [[1120, 590], [1150, 610], [1120, 630], [1120, 590]], NP.c, 3, ck); }
      if (lu <= 0) deskScene(c, 980, 820, 1.1, T, { pose: t > K[1] - .3 ? PZ.slump : PZ.sitS, scr: ck }); else { nl(c, [[940, 690], [1240, 690]], NP.e, 5, 1); rig(c, lerp(860, 520, lu), 820, 330, walkP(lu * 16, { fac: -1 }), NP.you); } }, NP.d);
    const cu = uu(t, K[2] + .4, .5); if (cu > 0) { nl(c, cpts(1340, 230, 50, 50), NP.e, 3, cu); nl(c, [[1340, 230], [1340 + Math.sin(t * 3) * 36, 230 - Math.cos(t * 3) * 36]], NP.c, 3, cu); }
  }, [['clicked', 1], 'bored', 'left'], .03, { fade: .5 }],
  [['and', 1], (c, t, T, K) => { // one already in the comments, telling everyone this is nonsense
    bubWorld(c, 960, 540, 400, T, 1, () => { nl(c, [[560, 820], [1360, 820]], NP.e, 3, .6); deskScene(c, 870, 800, 1.0, T, { pose: { ...PZ.sitS, sr: 1.3, er: .4, sl: 1.2, el: .5 }, scr: 1 }); keyboardN(c, 990, 670, .3, T * 2, 1);
      for (let k = 0; k < 4; k++) { const u = uu(t, K[0] - .3 + k * .5, .4, EZ.back); if (u > 0) cmtN(c, 1120 + (k % 2) * 60, 360 + k * 90, .55 * u, u, [NP.b, NP.d, NP.a, NP.b][k], k === 3 ? 1 : 0); } }, NP.a);
  }, ['comments', 'nonsense'], .03, { fade: .5 }],
]);
seq('e0_2', [
  [null, (c, t, T, K) => { // not a manifestation thing, not a meditation app
    box(c, 640, 520, 440, 340, NP.d, 5, 1); for (let k = 0; k < 7; k++) { const R = rng(k + 2); G(c, 460 + R() * 360, 380 + R() * 280, 10 + 6 * Math.sin(T * 3 + k), '255,240,255', .8); } nl(c, [[600, 600], [640, 460], [680, 600], [640, 640], [600, 600]], NP.d, 4, 1); heartN(c, 760, 470, 2, NP.b, 1);
    const xu = uu(t, K[0] - .2, .3, EZ.back); if (xu > 0) crossN(c, 640, 520, 160 * xu, xu, 18);
    const pu = uu(t, K[1] - .5, .5, EZ.back); if (pu > 0) { phoneN(c, 1300, 520, 1.0 * pu, pu, NP.c); rig(c, 1300, 600, 180, { ...PZ.sitS, side: 0, sr: -.6, er: .8, sl: .6, el: -.8, kl: 1.4, kr: 1.4, hl: -1.2, hr: 1.2 }, NP.you, { a: pu, glow: .5 }); for (let k = 0; k < 3; k++) { const ph = (t * .4 + k / 3) % 1; nl(c, cpts(1300, 470, 40 + ph * 90, 40), NP.c, 3, pu * (1 - ph) * .7); } }
    const yu = uu(t, K[2] - .2, .3, EZ.back); if (yu > 0) crossN(c, 1300, 520, 160 * yu, yu, 18);
  }, ['thing', 'meditation', 'app'], .03],
  ['comes', (c, t, T, K) => { // it comes out of the most successful theory in the history of physics
    pedestal(c, 960, 840, 220, 1, NP.a); atomN(c, 960, 440, 160, T, NP.c, 1); const su = uu(t, K[0] - .5, 1.6, EZ.o); for (let k = 0; k < 18; k++) { const u = cl(su * 18 - k); if (u > 0) { const side = k % 2 ? 1 : -1, j = Math.floor(k / 2), x = 960 + side * (380 + (j % 3) * 80), y = 820 - j * 64; nl(c, [[x - 18, y], [x - 5, y + 15], [x + 22, y - 18]], NP.c, 5, u); G(c, x, y, 40, col(NP.c), .25 * u); } }
    const hu = uu(t, K[1] - .5, 1.2); nl(c, [[300, 920], [300 + 1320 * hu, 920]], NP.e, 3, .7); for (let k = 0; k < 12; k++) if (k / 12 < hu) G(c, 300 + k * 120, 920, 8, col(NP.b), .8);
  }, ['successful', 'physics'], .03],
  ['and', (c, t, T, K) => { // and a serious number of physicists think it's literally true
    for (let r = 0; r < 3; r++) nl(c, [[360 + r * 40, 900 - r * 120], [1560 - r * 40, 900 - r * 120]], NP.e, 4, .6); const R = rng(9);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 9 - r; k++) { const x = 440 + r * 40 + k * 140 + r * 30, y = 900 - r * 120, on = R() < .55, u = uu(t, K[0] - .4 + (r * 9 + k) * .06, .4); rig(c, x, y, 110, PZ.stand, on && u > 0 ? NP.c : NP.e, { glow: .4 }); if (on && u > 0) { const W = wtGen(r * 9 + k, [x, y - 135], 2, 22, .9); wtDraw(c, W, u, T, { w: 2, c0: NP.c, c1: NP.d }); } }
    const tu = uu(t, K[1] - .3, .8); G(c, 960, 640, 700 * tu, col(NP.c), .1 * tu);
  }, ['physicists', 'true'], .03],
]);
seq('e0_3', [
  [null, (c, t, T, K) => { // 1950s, Princeton, a grad student named Hugh Everett
    note(c, '1950s', 330, 240, { size: 62, k: 'g', u: (t - .3) * 1.5 }); note(c, 'PRINCETON', 1540, 240, { size: 42, u: (t - K[0]) * 1.4 }); note(c, 'HUGH EVERETT', 1540, 300, { size: 44, k: 'w', u: (t - K[1]) * 1.2 });
    const bu = uu(t, K[0] - .4, 1.2); nl(c, [[1180, 860], [1180, 560], [1240, 480], [1300, 560], [1300, 860]], NP.e, 3, .6 * bu); for (let k = 0; k < 3; k++) nl(c, cpts(1240, 620 + k * 80, 20, 30, 28).slice(15, 46), NP.e, 3, .5 * bu); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5);
    deskScene(c, 760, 860, 1.25, T, { pose: { ...PZ.sitS, hd: .25, sr: 1.0, er: 1.3 }, mon: false }); for (let k = 0; k < 3; k++) pageN(c, 900 + k * 40, 700 - k * 4, 90, 60, NP.a, 1, 1, k * .1 - .1); G(c, 1000, 560, 120, col(NP.c), .2 + .05 * Math.sin(T * 2));
  }, ['princeton', 'hugh'], .04],
  ['he', (c, t, T, K) => { // he looked at the strangest equation in science, and asked what nobody wanted to ask
    const eu = uu(t, K[0] - .6, 1.0, EZ.o); call(c, [[EQ_S, ...AC]], 960, 360, 110, eu); G(c, 960, 340, 520 * eu, col(NP.c), .12 * eu); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); rig(c, 760, 880, 330, { ...PZ.lookUpS, fac: 1 }, NP.you);
    const nu = uu(t, K[1] - .4, 1.4, EZ.io); for (let k = 0; k < 4; k++) { const x0 = 1180 + k * 110, x = x0 + 260 * nu; rig(c, x, 880, 260, nu > 0 && nu < 1 ? walkP(nu * 12 + k, { fac: 1 }) : { ...PZ.standS, fac: nu >= 1 ? 1 : -1 }, NP.e, { glow: .4, a: 1 - .4 * nu }); }
  }, ['strangest', 'nobody'], .04],
  [['what', 0], (c, t, T, K) => { // what if it's just right? what if everything it says can happen, actually happens?
    box(c, 960, 330, 760, 170, NP.c, 4, 1); call(c, [[EQ_S, ...AC]], 960, 350, 90, 1); const ru = uu(t, K[0] - .2, .4, EZ.back); if (ru > 0) checkN(c, 1400, 260, .12 * ru, ru);
    const fu = uu(t, K[1] - .3, 1.2, EZ.o); for (let k = 0; k < 9; k++) { const an = Math.PI / 2 + (k - 4) * .26, P = cr([[960, 420], [960 + Math.cos(an) * 200, 420 + Math.sin(an) * 200], [960 + Math.cos(an) * 520, 420 + Math.sin(an) * 430]], 8); don(c, P, fu, NP.d, 3, .9); const e = P[P.length - 1], hu = uu(t, K[2] - .4 + k * .04, .4); if (fu >= 1) { nl(c, cpts(e[0], e[1], 26, 30), NP.c, 3, .6 + .4 * hu); G(c, e[0], e[1], 70, col(NP.c), .4 * hu); } }
  }, ['right', ['what', 1], 'happens'], .04],
]);
const E04 = wtGen(42, [960, 960], 6, 190, .62, -Math.PI / 2, 2, .76);
seq('e0_4', [
  [null, (c, t, T, K) => { // reality never picks. it branches.
    const sp = uu(t, K[1] - .3, 1.2, EZ.io); if (sp <= 0) { coin2(c, 960, 500 + 10 * Math.sin(T * 2), 110, T * 7, 1); nl(c, [[960, 960], [960, 640]], NP.b, 5, 1); }
    else { nl(c, [[960, 960], [960, 640]], NP.b, 5, 1); for (const s of [-1, 1]) { const P = cr([[960, 640], [960 + s * 120, 520], [960 + s * 420, 420]], 10); don(c, P, sp, s < 0 ? NP.c : NP.d, 5, 1); const e = ptAt(P, sp); coin2(c, e[0], e[1] - 60, 90, sp < 1 ? T * 7 * (1 - sp) : 0, 1, s < 0 ? 'H' : 'T'); if (sp >= 1) nl(c, cpts(e[0], e[1] - 60, 170, 70), s < 0 ? NP.c : NP.d, 4, uu(t, K[1] + .9, .4)); } shock(c, t, K[1] - .3, 960, 640, NP.you, 260, .7); }
  }, ['never', 'branches'], .04],
  [['every', 0], (c, t, T, K) => { // every possible outcome of every quantum event, each in its own world
    wtDraw(c, E04, uu(t, .1, K[1] - .4, EZ.io), T, { bub: uu(t, K[1] - .4, .6), w: 5 }); G(c, 960, 960, 50, col(NP.b), 1);
  }, ['quantum', 'world'], .03],
  ['including', (c, t, T, K) => { // including the worlds with you in them
    const tips = E04.B.filter(b => b.tip), z = lerp(1, 2.0, uu(t, 0, 2.4, EZ.io)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -360); wtDraw(c, E04, 1, T, { bub: 0, w: 4, a: .6 }); c.restore();
    for (let k = 0; k < 7; k++) { const an = Math.PI + .25 + k * (Math.PI - .5) / 6, x = 960 + Math.cos(an) * 600, y = 700 + Math.sin(an) * 420, u = uu(t, .3 + k * .12, .5, EZ.back); bubWorld(c, x, y, 95 * u, T, u, () => { rig(c, x, y + 60, 110, [PZ.cheer, PZ.think, PZ.wave, PZ.hips, PZ.point, PZ.shrug, PZ.reach][k], NP.you, { glow: .5 }); }, [NP.c, NP.d, NP.a][k % 3]); }
  }, ['you'], .03],
]);
seq('e0_5', [
  [null, (c, t, T, K) => { // he was dismissed; he walked away from physics
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const du = uu(t, K[0] - .1, .6); for (let k = 0; k < 4; k++) rig(c, 1100 + k * 130, 880, 280, du > .5 ? { ...PZ.standS, fac: 1 } : { ...PZ.standS, fac: -1 }, NP.e, { glow: .4 }); if (du > 0) crossN(c, 1300, 520, 70 * du, du, 10);
    const wu = uu(t, K[1] - .2, 2.6, EZ.io); rig(c, lerp(780, 260, wu), 880, 330, wu > 0 && wu < 1 ? walkP(wu * 20, { fac: -1 }) : { ...PZ.standS, fac: 1, sr: .9, er: 1.0 }, NP.you); const pu = uu(t, K[1] - .2, 1.6); pageN(c, lerp(880, 900, pu), lerp(560, 860, EZ.i(pu)), 90, 120, NP.a, 1, 1, pu * 2.2);
  }, ['dismissed', 'walked'], .04],
  [['he', 2], (c, t, T, K) => { // he died in 1982, long before his idea went mainstream
    note(c, '1982', 960, 240, { size: 64, k: 'g', u: (t - K[0] + .2) * 1.4 }); const dim = uu(t, .5, 2.2, EZ.io); G(c, 960, 560, 160 * (1 - .6 * dim), col(NP.you), .5 * (1 - .7 * dim)); G(c, 960, 560, 18, '255,245,220', 1 - .6 * dim);
    const W = E04, mu = uu(t, K[2] - 1.0, 2.0, EZ.io); if (mu > 0) { c.save(); c.translate(960, 560); c.scale(.55, .55); c.translate(-960, -960); wtDraw(c, W, mu, T, { bub: mu, a: .9 }); c.restore(); }
  }, ['1982', 'idea', 'mainstream'], .04],
  ['and', (c, t, T, K) => { // today it's one of the most serious descriptions of reality we have
    shelfN(c, 960, 480, 1200, 3, T, 107, uu(t, K[0] - .3, 1.2, EZ.io), 1);
  }, ['serious'], .04],
]);
seq('e0_6', [
  [null, (c, t, T, K) => { // the experiment, the cat, the man, the branches
    const cx = 1080 * uu(t, K[0] - .8, K[3] - K[0] + 1.2, EZ.io); c.save(); c.translate(-cx * .5, 0); const P = cr([[260, 620], [700, 520], [1100, 640], [1500, 520], [1900, 620], [2300, 520]], 10); nl(c, P, NP.e, 4, .8);
    const st = [[600, 545, 0], [1050, 625, 1], [1500, 520, 2], [1950, 620, 3]]; st.forEach(([x, y, k]) => { const u = uu(t, K[k] - .3, .4, EZ.back); nl(c, cpts(x, y, 30, 40), u > 0 ? NP.you : NP.e, 4, 1); G(c, x, y, 60, col(NP.you), .4 * u); if (u > 0) { if (k === 0) slitIcon(c, x - 20, y - 200, 1, u); else if (k === 1) { boxN(c, x, y - 120, .6, 0, u); } else if (k === 2) rig(c, x, y - 60, 160, PZ.standS, NP.a, { a: u }); else { const W = wtGen(8, [x, y - 50], 3, 70, .8); wtDraw(c, W, u, T, { w: 3 }); } } }); c.restore();
  }, ['experiment', 'cat', 'man', 'branches'], .03],
  ['and', (c, t, T, K) => { // and what it means for the version of you watching this one. let's get into it.
    const zu = uu(t, K[2] - .3, 1.0, EZ.i), z = 1 + zu * 6; c.save(); c.translate(960, 470); c.scale(z, z); c.translate(-960, -470); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); screenN(c, 960, 470, 460, 290, NP.c, 1); G(c, 960, 470, 200, col(NP.c), .2 + .2 * zu); rig(c, 700, 880, 300, { ...PZ.standS, fac: 1, hd: -.05 }, NP.you, { a: uu(t, K[0] - .3, .5) }); c.restore();
    const ou = uu(t, K[1] - .3, .4); if (ou > 0 && zu < .3) nl(c, cpts(960, 470, 250, 60, 160), NP.you, 4, ou * (1 - zu * 3));
  }, ['version', 'one', 'into'], .03],
]);

// ---------------- I. THE EXPERIMENT ----------------
const camSlit = (t, yaw0, yawV, pitch = .22, dist = 3000, F = 1100) => orbit([0, 330, 0], yaw0 + t * yawV, pitch, dist, F);
seq('e1_1', [
  [null, (c, t, T, K) => { // a wall with two slits, and a screen behind it
    const C = camSlit(t, -.95, .04); slit3(c, C, T, { wallA: uu(t, .2, 1.0), scr: uu(t, K[1] - .3, .7), gun: 0 }); const su = uu(t, K[0] - .3, .6); for (const x of [-SL3.sx, SL3.sx]) { const b = bb3(C, [x, 345, 0]); if (b) G(c, b.x, b.y, 90 * b.s * su, col(NP.a), .5 * su); }
  }, ['slits', ['screen', 0]], .03],
  ['now', (c, t, T, K) => { // fire electrons at the wall, one at a time. tiny particles.
    const C = camSlit(t, -1.2, .05, .18, 2900); slit3(c, C, T, { gun: 1 }); const per = 1.1, k = Math.floor(t / per), u = (t % per) / per; if (t > .3) eFly3(c, C, u, SLD.I[k * 13 % 1500]); slitDots3(c, C, Math.max(0, k), 'I', 1);
    const pu = uu(t, K[0] - .3, .5); if (pu > 0) { const b = bb3(C, [0, 340, SL3.gunZ + 300]); if (b) note(c, 'e⁻', b.x, b.y - 80, { size: 40, k: 'c', u: pu * 1.4 }); }
  }, ['particles'], .03],
  ['each', (c, t, T, K) => { // each hits the screen as a single dot
    const z = lerp(1, 1.25, uu(t, 0, 3)); c.save(); c.translate(960, 540); c.scale(z, z); c.translate(-960, -540); scr2(c, 960, 540, 1000, 450, 0, 'I', 1); const per = .9, k = Math.floor(t / per), u = (t % per) / per; for (let j = 0; j <= k; j++) { const d = SLD.I[j * 17 % 1500], x = 960 + d[0] * 1000 / 1520, y = 540 + 225 - d[1] * 450 / SL3.H; if (j < k || u > .6) { G(c, x, y, j === k ? 14 : 6, j === k ? '255,255,255' : col(NP.c), 1); if (j === k) shock(c, t, k * per + .6 * per, x, y, NP.c, 60, .4); } } c.restore();
  }, ['dot'], .04],
]);
seq('e1_2', [
  [null, (c, t, T, K) => { // you'd expect two clumps of dots, one behind each slit. that's not what you get.
    slitIcon(c, 330, 470, 1.6, 1); for (let k = 0; k < 2; k++) { const y = [420, 520][k]; flowP(c, [[400, y], [600, k ? 600 : 360]], T, 3, NP.c, .5, 6, .7); } box(c, 1080, 470, 1000, 420, NP.c, 4, 1); const eu = uu(t, .3, .8); for (const s of [-1, 1]) { const P = []; for (let k = 0; k <= 40; k++) { const v = k / 40, x = 1080 + s * 220 + (v - .5) * 360; P.push([x, 840 - Math.exp(-Math.pow((v - .5) * 3.4, 2)) * 200]); } c.save(); c.setLineDash([10, 10]); nl(c, P, NP.d, 4, eu); c.restore(); lit(c, () => { c.fillStyle = `rgba(${col(NP.d)},${.12 * eu})`; c.fillRect(1080 + s * 220 - 70, 290, 140, 360); }); }
    nl(c, [[580, 840], [1580, 840]], NP.e, 3, .6); const nu = uu(t, K[0] - .3, .3, EZ.back); if (nu > 0) crossN(c, 1080, 470, 120 * nu, nu, 16);
  }, ['not'], .03],
  ['fire', (c, t, T, K) => { // fire enough and the dots build up into stripes
    const n = Math.floor(1500 * EZ.io(cl(t / (K[0] + 2.0)))); scr2(c, 960, 470, 1100, 420, n, 'I', 1, 6); hist2(c, 960, 860, 1100, 120, n, 'I', uu(t, K[0] - .6, .6));
  }, ['stripes'], .03],
  ['an', (c, t, T, K) => { // an interference pattern
    scr2(c, 960, 470, 1100, 420, 1500, 'I', 1); hist2(c, 960, 860, 1100, 120, 1500, 'I', 1); note(c, 'INTERFERENCE PATTERN', 960, 210, { size: 46, k: 'c', u: (t - .2) * 1.3 });
  }, [], .03],
  [['the', 1], (c, t, T, K) => { // the kind you only get from waves: ripples through both slits, overlapping
    nl(c, [[760, 200], [760, 470]], NP.a, 8, 1); nl(c, [[760, 520], [760, 560]], NP.a, 8, 1); nl(c, [[760, 610], [760, 880]], NP.a, 8, 1); for (let k = 0; k < 6; k++) { const ph = (t * .6 + k / 6) % 1; nl(c, [[300 + ph * 460, 220], [300 + ph * 460, 860]], NP.c, 3, .6); }
    const wu = uu(t, K[0] - .4, .6); for (const y0 of [495, 585]) for (let k = 0; k < 6; k++) { const ph = (t * .6 + k / 6) % 1, r = ph * 760; nl(c, circlePts(760, y0, r, 60, -1.3, 1.3), y0 < 540 ? NP.c : NP.d, 3, wu * (1 - ph) * .8); }
    const ou = uu(t, K[1] - .3, .8); for (let k = -4; k <= 4; k++) { const an = k * .17; nl(c, [[760, 540], [760 + Math.cos(an) * 900, 540 + Math.sin(an) * 900]], NP.you, 2, .35 * ou * (k % 2 ? .3 : 1)); }
  }, ['ripples', 'overlapping'], .03],
]);
seq('e1_3', [
  [null, (c, t, T, K) => { // but you sent them one at a time
    const C = camSlit(t, -.8, .04, .2, 2600); slit3(c, C, T, {}); slitDots3(c, C, 260, 'I', .6); const per = 1.6, u = (t % per) / per; eFly3(c, C, u, SLD.I[Math.floor(t / per) * 29 % 1500], 0, 1);
  }, [], .04],
  ['there', (c, t, T, K) => { // nothing for each electron to overlap with, except itself
    const u = uu(t, .3, 2.2, EZ.io); G(c, 960, 540, 300, col(NP.c), .05); const a1 = [lerp(560, 900, u), 540 - 140 * Math.sin(Math.PI * u)], a2 = [lerp(1360, 1020, u), 540 + 140 * Math.sin(Math.PI * u)];
    for (const [p, c0] of [[a1, NP.c], [a2, NP.d]]) { G(c, p[0], p[1], 80, col(c0), .6); G(c, p[0], p[1], 18, WHT, 1); } const iu = uu(t, K[0] - .3, .8); if (iu > 0) { for (let k = -3; k <= 3; k++) nl(c, [[960 + k * 30, 420], [960 + k * 30, 660]], NP.you, 3, iu * (k % 2 ? .25 : .9)); }
  }, ['itself'], .04],
  ['in', (c, t, T, K) => { // in some sense every single electron went through both slits
    const C = camSlit(t, .55, -.04, .25, 2500); slit3(c, C, T, {}); slitDots3(c, C, 500, 'I', .5); const per = 2.0, u = (t % per) / per; eFly3(c, C, u, SLD.I[Math.floor(t / per) * 41 % 1500], 1, 1);
    const bu = uu(t, K[0] - .3, .5); for (const x of [-SL3.sx, SL3.sx]) { const b = bb3(C, [x, 345, 0]); if (b) G(c, b.x, b.y, 120 * b.s * bu, col(NP.d), .6 * bu); }
  }, ['both'], .03],
]);
seq('e1_4', [
  [null, (c, t, T, K) => { // physicists put a detector at the slits
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); nl(c, [[1120, 200], [1120, 470]], NP.a, 10, 1); nl(c, [[1120, 520], [1120, 560]], NP.a, 10, 1); nl(c, [[1120, 610], [1120, 880]], NP.a, 10, 1);
    const du = uu(t, K[0] - .4, 1.0, EZ.io); rig(c, lerp(500, 900, du), 880, 330, du > 0 && du < 1 ? walkP(du * 14) : { ...PZ.standS, fac: 1, sr: 1.4, er: .3 }, NP.you); rig(c, 380, 880, 300, { ...PZ.point, fac: 1 }, NP.b);
    const iu = uu(t, K[0] + .5, .5, EZ.back); if (iu > 0) for (const y of [495, 585]) { box(c, 1060, y, 50 * iu, 34 * iu, NRED, 4, iu); G(c, 1060, y, 50, col(NRED), .6 * iu * (.7 + .3 * Math.sin(T * 6))); }
  }, ['detector'], .04],
  ['and', (c, t, T, K) => { // the moment they did that, the stripes vanished
    const mu = uu(t, K[0] - .3, 1.6, EZ.io), n = 1500; box(c, 960, 470, 1100, 420, NP.c, 4, 1); for (let k = 0; k < n; k += 2) { const p = mixV(SLD.I[k], SLD.C[k], mu); G(c, 960 + p[0] * 1100 / 1520, 470 + 210 - p[1] * 420 / SL3.H, 4.5, col(mu > .5 ? NP.a : NP.c), 1); }
    for (const y of [380]) { G(c, 400, y, 40, col(NRED), .7); G(c, 400, y, 10, WHT, 1); } eyeT(c, 400, 300, .25, col(NRED), col(NRED), 3);
  }, ['vanished'], .04],
  ['two', (c, t, T, K) => { // two clumps, exactly like particles
    hist2(c, 960, 700, 1100, 300, 1500, 'C', 1, NP.a); const pu = uu(t, K[0] - .4, .8); for (let k = 0; k < 6; k++) { const ph = (t * .5 + k / 6) % 1, s = k % 2 ? 1 : -1; G(c, lerp(400, 960 + s * 220, ph), lerp(300, 650, ph), 16, col(NP.a), pu * (1 - ph * .5)); }
  }, ['particles'], .04],
]);
seq('e1_5', [
  [null, (c, t, T, K) => { // most videos say the electron knows it's being watched. it doesn't.
    eyeN(c, 1360, 520, 1.3, T, { look: [-.5, 0] }); const ex = 640 + 10 * Math.sin(T * 2); G(c, ex, 540, 140, col(NP.c), .5); G(c, ex, 540, 50, WHT, .9); for (const s of [-1, 1]) { G(c, ex + s * 22, 520, 10, '20,20,40', 1); }
    const nu = uu(t, K[0] - .2, .3, EZ.back); if (nu > 0) crossN(c, 960, 520, 220 * nu, nu, 20);
  }, [["doesn't", 0]], .04],
  ['observation', (c, t, T, K) => { // observation doesn't mean a person looking; it means any interaction that leaves a record of the path
    const ou = uu(t, K[0] - .2, .3); rig(c, 420, 880, 300, { ...PZ.standS, fac: 1, hd: .1 }, NP.b, { a: 1 - ou * .6 }); eyeN(c, 560, 360, .9, T, { a: 1 - ou * .6 }); if (ou > 0) crossN(c, 560, 360, 150 * ou, ou, 14); const iu = uu(t, K[1] - .5, 1.2, EZ.io);
    const ex = lerp(640, 960, iu); comet(c, [[600, 640], [ex, 640]], 1, .5, NP.c, 6, 1); G(c, ex, 640, 90, col(NP.c), .8); G(c, ex, 640, 22, WHT, 1); const px = lerp(1420, 1000, iu); G(c, px, 600, 60, col(NP.a), 1); G(c, px, 600, 16, WHT, 1); if (iu >= 1) shock(c, t, K[1] - .5 + 1.2, 980, 620, NP.a, 220, .6);
    const ru = uu(t, K[2] - .3, .8); if (ru > 0) { pageN(c, 1420, 720, 280, 200, NP.a, ru, uu(t, K[2], 1)); don(c, cr([[1000, 620], [1200, 560], [1320, 680]], 8), ru, NP.a, 3, 1); }
  }, ['person', 'interaction', 'record'], .03],
  [['a', 2], (c, t, T, K) => { // a detector, a stray photon, anything
    const u1 = uu(t, 0, .4, EZ.back), u2 = uu(t, K[0] - .3, .4, EZ.back), u3 = uu(t, K[1] - .3, .4, EZ.back); box(c, 480, 540, 280 * u1, 200 * u1, NRED, 6, u1); G(c, 480, 540, 110, col(NRED), .5 * u1 * (.7 + .3 * Math.sin(T * 5))); nl(c, [[420, 600], [540, 600]], NRED, 4, u1);
    if (u2 > 0) { const P0 = []; for (let x = 780; x <= 1140; x += 4) P0.push([x, 540 + 46 * Math.sin(x * .07 - T * 8) * u2]); nl(c, P0, NP.c, 5, u2); G(c, 1160, 540, 50, col(NP.c), u2); G(c, 1160, 540, 14, WHT, u2); }
    if (u3 > 0) for (let k = 0; k < 9; k++) { const an = k * TAU / 9 + T * .7, r = 120 + 20 * Math.sin(T * 3 + k); G(c, 1460 + Math.cos(an) * r, 540 + Math.sin(an) * r, 22, col([NP.a, NP.b, NP.d][k % 3]), u3); G(c, 1460, 540, 30, WHT, .6 * u3); }
  }, ['photon', 'anything'], .04],
  ['once', (c, t, T, K) => { // once the information exists anywhere in the universe, the stripes are gone
    const iu = uu(t, .2, 2.6, EZ.o); for (let k = 0; k < 4; k++) { const r = iu * (200 + k * 260); nl(c, cpts(960, 540, r, 90), NP.b, 3, (1 - iu * .8) * .7); } for (let k = 0; k < 40; k++) { const an = k * 2.4, r = iu * (120 + (k * 37) % 700); lab(c, k % 2 ? '1' : '0', 960 + Math.cos(an) * r, 540 + Math.sin(an) * r * .6, 26, .5 * iu, 'c'); }
    const gu = uu(t, K[0] - .3, 1.0, EZ.io); scr2(c, 960, 540, 600, 240, Math.floor(1500 * (1 - gu)), 'I', .5);
  }, [['stripes', 0]], .03],
]);
seq('e1_6', [
  [null, (c, t, T, K) => { // the maths behind this is called the wave function
    const u = uu(t, .2, 1.4, EZ.o); waveFn(c, 360, 1560, 700, 260, [[960, 160, 1]], T, u); note(c, 'WAVE FUNCTION', 960, 240, { size: 50, k: 'c', u: (t - K[0] + .3) * 1.3 }); lab(c, 'ψ', 960, 400, 90, uu(t, K[0] - .2, .5), 'g');
  }, ['wave'], .03],
  [['it', 0], (c, t, T, K) => { // every possibility at once, each with a weight
    const pk = [[560, 70, .5], [820, 60, 1], [1100, 70, .7], [1380, 55, .35]]; waveFn(c, 360, 1560, 700, 300, pk, T, 1, NP.c); const wu = uu(t, K[0] - .3, .8);
    pk.forEach(([m, s, wt], k) => { const u = uu(t, K[0] - .3 + k * .15, .5, EZ.back); nl(c, [[m, 780], [m, 780 + 100 * wt * u]], NP.you, 26, u); }); note(c, 'WEIGHTS', 960, 920, { size: 34, u: (t - K[0]) * 1.4 });
  }, ['weight'], .03],
  ['and', (c, t, T, K) => { // it changes over time according to one equation, smoothly, every possibility carried along
    const tt = uu(t, 0, 7, EZ.lin), pk = [[560 + 200 * tt, 70 + 40 * tt, .5], [820 + 120 * tt, 60 + 50 * tt, 1], [1100 + 60 * tt, 70 + 30 * tt, .7 - .2 * tt], [1380 - 120 * tt, 55 + 40 * tt, .35 + .2 * tt]];
    for (let k = 0; k < 4; k++) { const ps = pk.map(([m, s, w]) => [m - (3 - k) * 50, s, w]); waveFn(c, 360, 1560, 820 - k * 0, 220, ps, T, .15 + .1 * k, NP.b, 0); } waveFn(c, 360, 1560, 700, 300, pk, T, 1, NP.c); call(c, [[EQ_S, ...AC]], 960, 250, 64, uu(t, K[0] - .4, .6));
    const pu = uu(t, K[1] - .3, .6); pk.forEach(([m]) => G(c, m, 700, 30, col(NP.you), pu));
  }, ['equation', ['possibility', 1]], .03],
]);
seq('e1_7', [
  [null, (c, t, T, K) => { // when you measure, you never see a smear: you see one result. one dot.
    const cu = uu(t, K[1] - .2, .6, EZ.i); const R = rng(5); for (let k = 0; k < 120; k++) { const x = 960 + (R() - .5) * 700, y = 540 + (R() - .5) * 360; const p = mixV([x, y], [1080, 500], cu); G(c, p[0], p[1], 10, col(NP.c), .5 * (1 - cu) + .1); }
    if (cu >= 1) { G(c, 1080, 500, 40, '255,255,255', 1); shock(c, t, K[1] + .4, 1080, 500, NP.c, 200, .6); } const su = uu(t, K[0] - .3, .4); if (su > 0 && cu < .1) nl(c, cpts(960, 540, 400, 80, 220), NP.e, 3, su * .7);
  }, ['smear', ['one', 0]], .04],
  ['so', (c, t, T, K) => { // the textbook rule: at measurement every possibility except one disappears. collapse.
    bookN(c, 460, 600, .7, 1, NP.a); const ku = uu(t, K[0] - .3, 1.2, EZ.io); const pk = [[760, 60, .5 * (1 - ku)], [980, 60, 1], [1220, 60, .7 * (1 - ku)], [1440, 50, .4 * (1 - ku)]]; waveFn(c, 640, 1600, 720, 300, pk, T, 1, NP.c);
    if (ku > 0) for (const x of [760, 1220, 1440]) { G(c, x, 720 - 40, 60 * (1 - ku), col(NRED), .5 * Math.sin(Math.PI * ku)); } note(c, 'COLLAPSE', 1120, 260, { size: 56, k: 'g', u: (t - K[1]) * 1.3 });
  }, ['disappears', 'collapse'], .03],
]);
seq('e1_8', [
  [null, (c, t, T, K) => { // nothing in the equation says that. collapse isn't in the maths.
    box(c, 960, 480, 900, 260, NP.c, 4, 1); call(c, [[EQ_S, ...AC]], 960, 500, 100, 1); const mx = lerp(620, 1300, (Math.sin(t * 1.1 - 1.5) + 1) / 2); magN(c, mx, 470, 110, uu(t, .3, .4)); const nu = uu(t, K[0] - .2, .4); if (nu > 0) qN(c, 960, 760, 70, nu);
  }, ['nothing'], .04],
  ['collapse', (c, t, T, K) => { // a rule bolted on from the outside
    box(c, 760, 520, 640, 300, NP.c, 5, 1); for (let k = 0; k < 3; k++) gearN(c, 640 + k * 130, 520, 40, T * (k % 2 ? -1 : 1), NP.c, .7, 8); const bu = uu(t, K[0] - .4, .8, EZ.back); c.save(); c.translate(lerp(1600, 1220, bu), 520); c.rotate(.06 * Math.sin(T * 6) * (1 - bu)); box(c, 0, 0, 160, 160, NRED, 5, bu); lab(c, '!', 0, 4, 80, bu, 'r'); c.restore();
    if (bu >= 1) for (const y of [460, 580]) { nl(c, cpts(1140, y, 14, 20), NP.a, 4, 1); nl(c, [[1128, y], [1152, y]], NP.a, 3, 1); } const ou = uu(t, K[1] - .3, .5); if (ou > 0) arrowN(c, [1560, 360], [1320, 450], NP.e, 4, ou, 18);
  }, ['bolted', 'outside'], .04],
  ['because', (c, t, T, K) => { // otherwise the theory doesn't match what we see
    waveFn(c, 300, 900, 720, 220, [[480, 60, .6], [600, 50, 1], [760, 60, .7]], T, 1, NP.c); G(c, 1360, 560, 40, '255,255,255', 1); G(c, 1360, 560, 100, col(NP.c), .4); eyeN(c, 1360, 380, .6, T); const mu = uu(t, K[0] - .3, .5); lab(c, '≠', 1060, 600, 110, mu, 'r');
  }, ['match'], .04],
]);
