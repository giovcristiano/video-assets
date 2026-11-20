// THUMBNAILS for the Cosmic Geometry channel. Same palette, fonts and glow-line grammar as the videos,
// drawn much heavier so they still read at phone size. Design space is 1920x1080; rendered at 2x (3840x2160).
const TH = {}, BLUE = '110,150,255';
function glT(c, pts, col = ICE, w = 6, a = 1) {
  if (a <= 0 || pts.length < 2) return;
  for (const [lw, aa, cl] of [[w * 9, .04, col], [w * 4.5, .08, col], [w * 2.2, .2, col], [w, .95, col], [w * .36, .75, '255,250,240']]) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.lineWidth = lw; c.strokeStyle = `rgba(${cl},${aa * a})`; c.stroke(); }
}
const polyT = (c, polys, col, w, a = 1) => polys.forEach(p => glT(c, p, col, w, a));
function orbT(c, x, y, r, col = WARM, a = 1) { G(c, x, y, r * 8, col, .25 * a); G(c, x, y, r * 3.4, col, .55 * a); G(c, x, y, r * 1.6, '255,245,225', .95 * a); c.fillStyle = `rgba(255,252,245,${a})`; c.beginPath(); c.arc(x, y, r * .5, 0, TAU); c.fill(); }
function fitSize(c, s, size, maxW, wgt, ls) { for (;;) { c.font = `${wgt} ${size}px Cinzel`; c.letterSpacing = ls + 'px'; if (c.measureText(s).width <= maxW || size < 40) return size; size -= 2; } }
function big(c, s, x, y, size, o = {}) {
  const { align = 'left', ls = 8, wgt = 800, maxW = 1700, top = '255,246,220', bot = '255,186,96', glow = 1 } = o;
  c.save(); c.globalCompositeOperation = 'source-over'; c.textAlign = align; c.textBaseline = 'alphabetic';
  size = fitSize(c, s, size, maxW, wgt, ls); c.font = `${wgt} ${size}px Cinzel`; c.letterSpacing = ls + 'px';
  const xx = align === 'center' ? x + ls / 2 : x;
  c.shadowColor = 'rgba(2,3,10,.95)'; c.shadowBlur = 46 * SCALE; c.fillStyle = 'rgba(2,3,10,.8)'; c.fillText(s, xx, y); c.fillText(s, xx, y);
  c.shadowColor = 'rgba(255,160,70,.7)'; c.shadowBlur = 38 * SCALE * glow;
  const g = c.createLinearGradient(0, y - size * .74, 0, y + size * .04); g.addColorStop(0, `rgb(${top})`); g.addColorStop(1, `rgb(${bot})`); c.fillStyle = g; c.fillText(s, xx, y);
  c.shadowBlur = 0; c.shadowColor = 'transparent'; c.fillText(s, xx, y);
  c.restore(); return size;
}
function stack(c, lines, x, y0, size, gap, o = {}) { const cc = document.createElement('canvas').getContext('2d'); let s = size; for (const l of lines) s = Math.min(s, fitSize(cc, l, size, o.maxW || 1700, o.wgt || 800, o.ls ?? 8)); lines.forEach((l, i) => big(c, l, x, y0 + i * gap * s / size, s, o)); return s; }
function tagline(c, s, x, y, size = 64, align = 'left') { c.save(); c.globalCompositeOperation = 'source-over'; c.textAlign = align; c.font = `italic 500 ${size}px Cormorant`; c.letterSpacing = '1px'; c.shadowColor = 'rgba(2,3,10,.95)'; c.shadowBlur = 22 * SCALE; c.fillStyle = 'rgba(228,234,255,.96)'; c.fillText(s, x, y); c.fillText(s, x, y); c.restore(); }
function bgT(c, glows = []) { bg(c, 37, 0); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .55; c.drawImage(NEB, -W * .07, -H * .07); c.globalAlpha = 1; for (const [x, y, r, col, a] of glows) G(c, x, y, r, col, a); c.restore(); }

// ---------- VIDEO 1: How You Can Bend Reality
TH.bend_A = { glows: [[960, 760, 760, WARM, .2], [260, 260, 620, '70,110,255', .2], [1680, 560, 560, '150,70,200', .16]],
  art(c) {
    const cy = 300, base = 330, f = 900, z0 = 900, depth = 300, sg = 215;
    const h = (x, z) => depth * Math.exp(-(x * x + z * z) / (2 * sg * sg)), P = (x, z) => { const zz = z + z0; return [960 + x * f / zz, cy + (base + h(x, z)) * f / zz]; };
    for (let z = 680; z >= -560; z -= 62) { const pts = []; for (let x = -1700; x <= 1700; x += 34) pts.push(P(x, z)); const n = (680 - z) / 1240; glT(c, pts, BLUE, 1.6 + 1.8 * n, .3 + .5 * n); }
    for (let x = -1612; x <= 1612; x += 62) { const pts = []; for (let z = 680; z >= -560; z -= 31) pts.push(P(x, z)); glT(c, pts, BLUE, 2, .32); }
    [300, 215, 140, 78].forEach((r, i) => { const pts = []; for (let k = 0; k <= 90; k++) { const a = k * TAU / 90; pts.push(P(Math.cos(a) * r, Math.sin(a) * r)); } glT(c, pts, GOLD, 3 + i * .9, .55 + i * .15); });
    const q = P(0, 0); G(c, q[0], q[1] - 60, 300, WARM, .35); orbT(c, 960, 660, 44);
  },
  text(c) { big(c, 'BEND REALITY', 960, 300, 200, { align: 'center', maxW: 1660 }); tagline(c, '(no, seriously)', 960, 392, 70, 'center'); } };
TH.bend_B = { glows: [[1700, 230, 620, WARM, .22], [250, 820, 520, '70,110,255', .22], [1500, 900, 560, '150,70,200', .14]],
  art(c) {
    const O = [250, 820];
    for (let k = 0; k < 8; k++) { const e = [1960, 560 + k * 78]; glT(c, bez(O, [900, O[1]], [1250, e[1]], e, 50), BLUE, 2.6, .8 - k * .05); }
    const gp = bez(O, [1000, 820], [1380, 520], [1700, 230], 70); glT(c, gp, GOLD, 8, 1);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; glT(c, [[1700 + Math.cos(a) * 78, 230 + Math.sin(a) * 78], [1700 + Math.cos(a) * (k % 2 ? 118 : 150), 230 + Math.sin(a) * (k % 2 ? 118 : 150)]], GOLD, 3, .8); }
    orbT(c, 1700, 230, 42); orbT(c, O[0], O[1], 28);
  },
  text(c) { const s = big(c, 'PICK YOUR', 110, 265, 176, { maxW: 1180 }); big(c, 'REALITY', 110, 500, 250, { maxW: 1180 }); } };
TH.bend_C = { glows: [[1560, 720, 620, '170,90,255', .26], [300, 300, 620, '70,110,255', .18], [1250, 1000, 500, WARM, .12]],
  art(c) {
    const PV = [1400, 70], L = 660, ang = .25, B = [PV[0] + Math.sin(ang) * L, PV[1] + Math.cos(ang) * L];
    for (let k = 0; k < 26; k++) { const a0 = -.62 + k * .033, a1 = a0 + .034; glT(c, [[PV[0] + Math.sin(a0) * L, PV[1] + Math.cos(a0) * L], [PV[0] + Math.sin(a1) * L, PV[1] + Math.cos(a1) * L]], VIO, 2 + k * .22, .1 + k * .028); }
    glT(c, [PV, B], ICE, 4.2, .95); orbT(c, PV[0], PV[1], 14, ICE);
    [[980, 930], [1230, 990], [1470, 985]].forEach((s, i) => { const P = bez(s, [s[0] + 40, s[1] - 160], [B[0] - 120 + i * 90, B[1] + 200], B, 30); for (let k = 2; k < 27; k += 2) { const u = k / 30; G(c, P[k][0], P[k][1], 22 + 30 * u, GOLD, .8); G(c, P[k][0], P[k][1], 8 + 10 * u, '255,245,225', .95); } orbT(c, s[0], s[1], 22, WARM, 1); });
    G(c, B[0], B[1], 520, VIO, .55); G(c, B[0], B[1], 260, '215,170,255', .5); c.save(); orb(c, B[0], B[1], 112, 1, '205,150,255', '44,16,96', '225,185,255'); c.restore(); for (const k of [0, 1]) { c.beginPath(); c.arc(B[0], B[1], 126 + k * 26, 0, TAU); c.lineWidth = 4.5 - k * 2; c.strokeStyle = `rgba(228,195,255,${.9 - k * .45})`; c.stroke(); }
  },
  text(c) { stack(c, ["DON'T", 'FEED IT'], 110, 350, 260, 250, { maxW: 1020 }); } };

// ---------- VIDEO 2: Every Version of You Already Exists
TH.mw_A = { glows: [[900, 560, 640, WARM, .2], [1560, 560, 700, '70,110,255', .24], [300, 900, 520, '150,70,200', .14]],
  art(c) {
    const O = [880, 560], DX = [205, 190, 172, 150], DY = [232, 120, 62, 32], WD = [9, 7, 5.2, 4], gold = [1, -1, -1, 1], leaves = [];
    (function grow(q, d, on) { if (d === 4) { leaves.push([q, on]); return; } for (const s of [-1, 1]) { const e = [q[0] + DX[d], q[1] + s * DY[d]], g = on && s === gold[d]; glT(c, bez(q, [q[0] + DX[d] * .55, q[1]], [q[0] + DX[d] * .45, e[1]], e, 24), g ? GOLD : BLUE, WD[d] * (g ? 1.15 : 1), g ? 1 : .85); grow(e, d + 1, g); } })(O, 0, true);
    leaves.forEach(([q, on]) => orbT(c, q[0], q[1], on ? 20 : 9, on ? WARM : '190,210,255', on ? 1 : .9));
    orbT(c, O[0], O[1], 38);
  },
  text(c) { const s = stack(c, ['YOU', 'JUST', 'SPLIT'], 110, 330, 240, 232, { maxW: 690 }); tagline(c, '(no, seriously)', 116, 330 + 2 * 232 * s / 240 + 96, 66); } };
TH.mw_B = { glows: [[960, 800, 720, WARM, .2], [300, 760, 560, '70,110,255', .22], [1640, 760, 560, '150,70,200', .2]],
  art(c) {
    const base = 935;
    for (let k = 4; k >= 1; k--) for (const sd of [-1, 1]) { const s = 3.5 * Math.pow(.86, k), x = 960 + sd * (k * 196 - k * k * 6); polyT(c, GL('person', x, base - 40 * s, s), sd < 0 ? BLUE : '170,130,255', 6.5 - k, .95 - k * .19); }
    G(c, 960, base - 150, 330, WARM, .4); polyT(c, GL('person', 960, base - 40 * 3.5, 3.5), GOLD, 10, 1);
  },
  text(c) { stack(c, ['WHICH ONE', 'ARE YOU?'], 960, 232, 186, 200, { align: 'center', maxW: 1500 }); } };
TH.mw_C = { glows: [[1330, 640, 640, WARM, .16], [1500, 760, 520, '70,110,255', .24], [280, 300, 600, '150,70,200', .14]],
  art(c) {
    const cx = 1330, cy = 620, s = 500, h = s / 2, dx = s * .42, dy = -s * .32;
    const F = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h], [cx - h, cy - h]], Bk = F.map(q => [q[0] + dx, q[1] + dy]);
    glT(c, Bk, BLUE, 3, .55); for (let i = 0; i < 4; i++) glT(c, [F[i], Bk[i]], BLUE, 3, .6);
    polyT(c, GL('cat', 1412, 700, 2.25), '150,185,255', 5.5, .62);
    G(c, 1215, 680, 250, WARM, .34); polyT(c, GL('cat', 1215, 700, 2.25), GOLD, 8, 1);
    glT(c, F, ICE, 5, 1);
  },
  text(c) { big(c, 'WHAT IF', 114, 280, 150, { maxW: 880 }); big(c, 'BOTH', 110, 560, 310, { maxW: 880 }); big(c, 'HAPPEN?', 112, 770, 190, { maxW: 880 }); } };

window.initThumb = async () => { await initLong(2); await Promise.all(['800 100px Cinzel', 'italic 500 60px Cormorant', '900 100px Inter'].map(f => document.fonts.load(f, 'Aa'))); return Object.keys(TH); };
window.thumb = (name, txt = true) => {
  const cv = document.getElementById('c'), c = cv.getContext('2d'), sp = TH[name]; resetCtx(c); if (sp.black) bgBlack(c, sp.glows); else bgT(c, sp.glows);
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round'; sp.art(c); c.restore();
  resetCtx(c); if (!sp.black) { c.globalAlpha = .75; c.drawImage(VIG, 0, 0); c.globalAlpha = 1; }
  if (sp.black) { const o = document.createElement('canvas'); o.width = cv.width / 4; o.height = cv.height / 4; const oc = o.getContext('2d'); oc.filter = 'blur(16px)'; oc.drawImage(cv, 0, 0, o.width, o.height); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .34; c.drawImage(o, 0, 0, cv.width, cv.height); c.restore(); }
  if (sp.post) { resetCtx(c); sp.post(c); }
  if (txt) { resetCtx(c); sp.text(c); }
  return cv.toDataURL('image/png');
};
