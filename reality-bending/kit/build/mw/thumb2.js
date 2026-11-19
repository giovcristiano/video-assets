// THUMBNAILS, SET 2: black ground, one saturated glowing metaphor, a small figure for scale, heavy white sans with one accent word.
const CY = '40,210,255', EB = '60,110,255', MG = '255,50,170', VI = '160,80,255', GD = '255,196,70', OR = '255,130,40';
function hsl(h, s = 1, l = .6) { const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return [f(0), f(8), f(4)].map(v => Math.round(v * 255)).join(','); }
function bgBlack(c, glows = []) { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); const R = rng(77); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 240; i++) { const x = R() * W, y = R() * H, s = R(); c.fillStyle = `rgba(200,215,255,${.12 + .45 * s * s})`; c.beginPath(); c.arc(x, y, .6 + 1.2 * s * s, 0, TAU); c.fill(); } for (const [x, y, r, col, a] of glows) G(c, x, y, r, col, a); c.restore(); }
function sansFit(parts, size, maxW, wgt = 900, ls = -2) { const cc = document.createElement('canvas').getContext('2d'); for (;;) { cc.font = `${wgt} ${size}px Inter`; cc.letterSpacing = ls + 'px'; if (parts.reduce((a, p) => a + cc.measureText(p[0]).width, 0) <= maxW || size < 40) return size; size -= 2; } }
function sans(c, parts, x, y, size, o = {}) {
  const { align = 'center', wgt = 900, ls = -2, maxW = 1680 } = o; size = sansFit(parts, size, maxW, wgt, ls);
  c.save(); c.globalCompositeOperation = 'source-over'; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.font = `${wgt} ${size}px Inter`; c.letterSpacing = ls + 'px';
  const ws = parts.map(p => c.measureText(p[0]).width), tot = ws.reduce((a, b) => a + b, 0); let xx = align === 'center' ? x - tot / 2 : x;
  parts.forEach((p, i) => { c.shadowColor = 'rgba(0,0,0,.95)'; c.shadowBlur = 34 * SCALE; c.shadowOffsetY = 6 * SCALE; c.fillStyle = '#000'; c.fillText(p[0], xx, y); c.fillText(p[0], xx, y);
    c.shadowOffsetY = 0; c.shadowColor = p[2] ? `rgba(${p[2]},.55)` : 'rgba(0,0,0,0)'; c.shadowBlur = p[2] ? 30 * SCALE : 0; c.fillStyle = p[1]; c.fillText(p[0], xx, y); xx += ws[i]; });
  c.restore(); return size;
}
const WT = '#ffffff', AC = ['#FFC433', '255,170,40'];
function figPath(c, x, y, h) { const u = h / 100; c.beginPath(); c.moveTo(x + 7.2 * u, y - 91.5 * u); c.arc(x, y - 91.5 * u, 7.2 * u, 0, TAU);
  c.moveTo(x - 3.2 * u, y - 83.5 * u); c.quadraticCurveTo(x - 13 * u, y - 83 * u, x - 14.5 * u, y - 76 * u); c.lineTo(x - 18 * u, y - 50 * u); c.quadraticCurveTo(x - 18.4 * u, y - 46 * u, x - 15.4 * u, y - 46.6 * u); c.lineTo(x - 11 * u, y - 70 * u); c.lineTo(x - 9.6 * u, y - 47 * u);
  c.lineTo(x - 9.2 * u, y - 2 * u); c.quadraticCurveTo(x - 9.2 * u, y, x - 7 * u, y); c.lineTo(x - 2.8 * u, y); c.lineTo(x - 1 * u, y - 44 * u); c.lineTo(x + 1 * u, y - 44 * u); c.lineTo(x + 2.8 * u, y); c.lineTo(x + 7 * u, y); c.quadraticCurveTo(x + 9.2 * u, y, x + 9.2 * u, y - 2 * u);
  c.lineTo(x + 9.6 * u, y - 47 * u); c.lineTo(x + 11 * u, y - 70 * u); c.lineTo(x + 15.4 * u, y - 46.6 * u); c.quadraticCurveTo(x + 18.4 * u, y - 46 * u, x + 18 * u, y - 50 * u); c.lineTo(x + 14.5 * u, y - 76 * u); c.quadraticCurveTo(x + 13 * u, y - 83 * u, x + 3.2 * u, y - 83.5 * u); c.closePath(); }
function figure(c, x, y, h, col = GD, o = {}) { const { glow = 1, a = 1, dark = false, top = '255,240,200' } = o;
  c.save(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = a; figPath(c, x, y, h);
  if (glow > 0) { c.shadowColor = `rgba(${col},.95)`; c.shadowBlur = h * .2 * SCALE * glow; c.fillStyle = `rgb(${col})`; c.fill(); c.shadowBlur = h * .07 * SCALE * glow; c.fill(); }
  c.shadowBlur = 0; c.shadowColor = 'transparent'; if (dark) c.fillStyle = '#000'; else { const g = c.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, `rgb(${top})`); g.addColorStop(.55, `rgb(${col})`); g.addColorStop(1, `rgb(${col})`); c.fillStyle = g; } c.fill(); c.restore(); }
function catFill(c, x, y, s, col, o = {}) { const { mirror = 1, a = 1, glow = 1, top = '255,240,200' } = o; c.save(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = a; c.translate(x, y); c.scale(s * mirror, s);
  c.beginPath(); c.arc(0, -40, 22, 0, TAU, true); c.moveTo(-18, -52); c.lineTo(-2, -61); c.lineTo(-16, -77); c.closePath(); c.moveTo(18, -52); c.lineTo(16, -77); c.lineTo(2, -61); c.closePath(); c.moveTo(-11, -24); c.quadraticCurveTo(-48, 36, -28, 62); c.lineTo(28, 62); c.quadraticCurveTo(48, 36, 11, -24); c.closePath();
  const g = c.createLinearGradient(0, -77, 0, 62); g.addColorStop(0, `rgb(${top})`); g.addColorStop(.6, `rgb(${col})`); c.shadowColor = `rgba(${col},.95)`; c.shadowBlur = 40 * SCALE * glow; c.fillStyle = `rgb(${col})`; c.fill(); c.shadowBlur = 0; c.fillStyle = g; c.fill();
  c.beginPath(); c.moveTo(22, 56); c.quadraticCurveTo(72, 62, 58, 14); c.lineWidth = 9; c.lineCap = 'round'; c.strokeStyle = `rgb(${col})`; c.shadowColor = `rgba(${col},.9)`; c.shadowBlur = 24 * SCALE * glow; c.stroke(); c.restore(); }
function dots(c, pts, col, r0, r1, a = 1) { pts.forEach((q, i) => { const u = i / Math.max(1, pts.length - 1), r = lerp(r0, r1, u); G(c, q[0], q[1], r * 3.2, col, .5 * a); G(c, q[0], q[1], r, '255,250,240', .9 * a); }); }

// ---------- VIDEO 1
TH.ap_bend_1 = { black: true, glows: [[960, 860, 900, '30,70,255', .2], [960, 500, 900, '40,90,255', .1]],
  art(c) {
    const cy = 310, base = 330, f = 900, z0 = 900, depth = 360, sg = 240;
    const h = (x, z) => depth * Math.exp(-(x * x + z * z) / (2 * sg * sg)), P = (x, z) => { const zz = z + z0; return [960 + x * f / zz, cy + (base + h(x, z)) * f / zz]; };
    for (let z = 680; z >= -560; z -= 62) { const pts = []; for (let x = -1700; x <= 1700; x += 34) pts.push(P(x, z)); const n = (680 - z) / 1240; glT(c, pts, n < .45 ? EB : CY, 1.6 + 2.4 * n, .3 + .6 * n); }
    for (let x = -1612; x <= 1612; x += 62) { const pts = []; for (let z = 680; z >= -560; z -= 31) pts.push(P(x, z)); glT(c, pts, CY, 2, .34); }
    [345, 250, 165, 92].forEach((r, i) => { const pts = []; for (let k = 0; k <= 90; k++) { const a = k * TAU / 90; pts.push(P(Math.cos(a) * r, Math.sin(a) * r)); } glT(c, pts, i < 2 ? OR : GD, 3.6 + i * 1.5, .6 + i * .13); });
    const b = P(0, 0); G(c, 960, b[1] - 190, 520, OR, .3); G(c, 960, b[1] - 10, 300, GD, .26);
    for (let y = b[1] - 380; y > 330; y -= 14) { const u = (b[1] - 380 - y) / (b[1] - 710); G(c, 960, y, lerp(120, 30, u), GD, .06 * (1 - u)); }
    const R = rng(5); for (let i = 0; i < 170; i++) { const a = R() * TAU, r = 70 + R() * 360, q = P(Math.cos(a) * r, Math.sin(a) * r * .9); G(c, q[0] + (R() - .5) * 30, q[1] - R() * 300, 3 + R() * 6, R() < .5 ? GD : OR, .5 * R()); }
    figure(c, 960, b[1] - 4, 370, '255,184,48', { glow: .8, top: '255,226,150' });
  },
  text(c) { sans(c, [['REALITY ', WT], ['BENDS', ...AC]], 960, 250, 190); } };
TH.ap_bend_2 = { black: true, glows: [[960, 1080, 760, '40,80,255', .28]],
  art(c) {
    const B = [960, 1035], N = 9, pick = 6, HU = [190, 205, 222, 250, 275, 300, 0, 322, 340];
    for (let k = 0; k < N; k++) { const ex = 170 + k * 197.5, ey = 560 - 60 * Math.cos((k - 4) / 4 * Math.PI / 2) + 60, on = k === pick, col = on ? GD : hsl(HU[k], 1, .6);
      const P = bez(B, [960 + (ex - 960) * .1, 860], [ex - (ex - 960) * .25, 700], [ex, ey], 40);
      for (let i = 0; i < P.length - 1; i++) { const u = i / (P.length - 1); glT(c, [P[i], P[i + 1]], col, lerp(on ? 30 : 20, on ? 5 : 3, Math.pow(u, .7)), on ? 1 : .55 + .2 * u); }
      if (on) { for (let j = 0; j < 14; j++) { const a = j * TAU / 14; glT(c, [[ex + Math.cos(a) * 102, ey - 30 + Math.sin(a) * 102], [ex + Math.cos(a) * (j % 2 ? 142 : 182), ey - 30 + Math.sin(a) * (j % 2 ? 142 : 182)]], GD, 3.4, .85); } G(c, ex, ey - 30, 460, OR, .42); orbT(c, ex, ey - 30, 62, GD); }
      else { G(c, ex, ey - 22, 150, col, .5); c.save(); orb(c, ex, ey - 22, 36, 1, col, '5,5,20', col); c.restore(); } }
    G(c, B[0], B[1] - 30, 300, '255,255,255', .5); figure(c, 960, 1030, 230, GD, { dark: true, glow: 1.3 });
  },
  text(c) { sans(c, [['CHOOSE YOUR ', WT], ['REALITY', ...AC]], 960, 230, 150); } };
TH.ap_bend_3 = { black: true, glows: [[1290, 500, 900, '150,30,200', .22]],
  art(c) {
    const S = [1290, 520], R0 = 250;
    glT(c, [[S[0] + 60, -20], [S[0], S[1] - R0]], '230,230,255', 3.2, .8);
    for (let k = 3; k >= 1; k--) { c.beginPath(); c.arc(S[0] - k * 70, S[1] - k * k * 7, R0 - k * 6, 0, TAU); c.lineWidth = 3; c.strokeStyle = `rgba(${MG},${.22 - k * .05})`; c.stroke(); }
    G(c, S[0], S[1], R0 * 2.5, MG, .32); c.save(); c.globalCompositeOperation = 'source-over'; const g = c.createRadialGradient(S[0] - 80, S[1] - 90, 10, S[0], S[1], R0); g.addColorStop(0, '#ffb1e6'); g.addColorStop(.28, '#f2319f'); g.addColorStop(.72, '#5c0c86'); g.addColorStop(1, '#16032a'); c.fillStyle = g; c.beginPath(); c.arc(S[0], S[1], R0, 0, TAU); c.fill(); c.restore();
    glT(c, circlePts(S[0], S[1], R0 + 4, 120), MG, 5, .9);
    const R = rng(9); for (let i = 0; i < 420; i++) { const a = R() * TAU, r = R0 * (1.03 + Math.pow(R(), 2.2) * .5); G(c, S[0] + Math.cos(a) * r, S[1] + Math.sin(a) * r, 2 + R() * 6, R() < .6 ? MG : VI, .25 + .5 * R()); }
    const F = [470, 1010], P = bez([F[0], F[1] - 262], [F[0] + 30, 520], [860, 300], [S[0] - R0 + 16, S[1] - 40], 90), pts = P.map((q, i) => { const u = i / 90, j = 26 * Math.sin(u * Math.PI); return [q[0] + (R() - .5) * j, q[1] + (R() - .5) * j]; });
    glT(c, P, GD, 6, .28); pts.forEach((q, i) => { const u = i / 90, col = u < .55 ? GD : (u < .8 ? OR : MG), r = lerp(4, 12, u); G(c, q[0], q[1], r * 3.4, col, .55); G(c, q[0], q[1], r, '255,250,240', .95); });
    figure(c, F[0], F[1], 270, GD, { glow: 1.1 });
  },
  text(c) { sans(c, [['IT FEEDS', WT]], 100, 210, 176, { align: 'left', maxW: 900 }); sans(c, [['ON ', WT], ['YOU', ...AC]], 100, 392, 176, { align: 'left', maxW: 900 }); } };

// ---------- VIDEO 2
TH.ap_mw_1 = { black: true, glows: [[1100, 660, 900, '60,60,255', .16]],
  art(c) {
    const F = [300, 960], O = [352, 700], X = [600, 900, 1170, 1410], XL = 1560, Y0 = 318, DYL = 45, WD = [13, 9, 6, 4];
    const leafY = i => Y0 + i * DYL, hue = i => 185 + (i / 15) * 215;
    (function grow(q, d, lo, hi) { const mid = (lo + hi) / 2; if (d === 4) return; for (const [a, b] of [[lo, mid], [mid, hi]]) { const cm = (a + b - 1) / 2, e = [d === 3 ? XL : X[d + 1 - 0] - 0, leafY(cm)], ee = d === 3 ? [XL, leafY(a)] : [X[d + 1], leafY(cm)]; glT(c, bez(q, [lerp(q[0], ee[0], .55), q[1]], [lerp(q[0], ee[0], .45), ee[1]], ee, 26), hsl(hue(cm) % 360, 1, .62), WD[d], .95); grow(ee, d + 1, a, b); } })([X[0], leafY(7.5)], 0, 0, 16);
    glT(c, bez(O, [470, O[1]], [500, leafY(7.5)], [X[0], leafY(7.5)], 20), GD, 15, 1);
    for (let i = 0; i < 16; i++) figure(c, XL + 46, leafY(i) + 20, 42, hsl(hue(i) % 360, 1, .62), { glow: 1.6, top: '255,255,255' });
    G(c, O[0], O[1], 260, OR, .35); figure(c, F[0], F[1], 330, GD, { glow: 1.1 });
  },
  text(c) { sans(c, [['YOU JUST ', WT], ['SPLIT', ...AC]], 960, 232, 186); } };
TH.ap_mw_2 = { black: true, glows: [[960, 900, 800, '70,50,220', .2]],
  art(c) {
    const base = 1030, H0 = 540;
    for (let k = 6; k >= 1; k--) for (const sd of [-1, 1]) { const h = H0 * Math.pow(.9, k), x = 960 + sd * (k * 150 - k * k * 5.5), col = sd < 0 ? hsl(190 + k * 9, 1, .58) : hsl(318 - k * 9, 1, .6); figure(c, x, base - (H0 - h) * .08, h, col, { a: .92 - k * .13, glow: .9, top: col }); }
    G(c, 960, base - 280, 520, OR, .28); figure(c, 960, base, H0, GD, { glow: 1.2 });
    c.save(); c.globalCompositeOperation = 'lighter'; G(c, 960, base + 6, 760, '255,255,255', .1); c.restore();
  },
  text(c) { sans(c, [['WHICH ONE ARE ', WT], ['YOU?', ...AC]], 960, 218, 160); } };
TH.ap_mw_3 = { black: true, glows: [[960, 720, 820, '30,120,255', .22]],
  art(c) {
    const cx = 848, cy = 742, s = 560, h = s / 2, dx = s * .4, dy = -s * .3;
    const F = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h], [cx - h, cy - h]], Bk = F.map(q => [q[0] + dx, q[1] + dy]);
    glT(c, Bk, CY, 3.2, .6); for (let i = 0; i < 4; i++) glT(c, [F[i], Bk[i]], CY, 3.2, .7);
    c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, cy - h, 0, cy + h); g.addColorStop(0, 'rgba(40,160,255,.04)'); g.addColorStop(1, 'rgba(40,160,255,.2)'); c.fillStyle = g; c.fillRect(cx - h, cy - h, s, s); c.restore();
    catFill(c, cx + 133, cy + 105, 2.68, CY, { mirror: -1, a: .5, glow: 1.2, top: '200,245,255' }); const R = rng(21); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 260; i++) { const x = cx + 133 + (R() - .5) * 300, y = cy + 105 + (R() - .62) * 390; G(c, x, y, 2 + R() * 5, CY, .2 + .5 * R()); } c.restore();
    G(c, cx - 117, cy + 90, 340, OR, .3); catFill(c, cx - 117, cy + 105, 2.68, GD, { glow: 1 });
    glT(c, F, '235,250,255', 6, 1);
  },
  text(c) { sans(c, [['ALIVE ', WT], ['AND', ...AC], [' DEAD', WT]], 960, 236, 190); } };
