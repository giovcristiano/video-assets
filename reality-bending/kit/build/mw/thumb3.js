// THUMBNAILS, SET 3: seven more for each of videos 1 and 2, ten for video 3. Same grammar as thumb2.js.
// Needs hl_dev.js (a copy of build/hl/H0.js) for the hand, head, ape, dress and brain outlines.
function ball(c, x, y, r, c0, c1, c2) { c.save(); c.globalCompositeOperation = 'source-over'; const g = c.createRadialGradient(x - r * .32, y - r * .36, r * .05, x, y, r); g.addColorStop(0, c0); g.addColorStop(.45, c1); g.addColorStop(1, c2); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore(); }
function lit(c, fn) { c.save(); c.globalCompositeOperation = 'lighter'; fn(); c.restore(); }
function solid(c, fn) { c.save(); c.globalCompositeOperation = 'source-over'; fn(); c.restore(); }
function rays(c, x, y, r0, r1, n, col, w = 3.4, a = .85) { for (let j = 0; j < n; j++) { const an = j * TAU / n, rr = j % 2 ? r1 * .8 : r1; glT(c, [[x + Math.cos(an) * r0, y + Math.sin(an) * r0], [x + Math.cos(an) * rr, y + Math.sin(an) * rr]], col, w, a); } }
function crossT(c, x, y, s, col = '255,60,60', w = 5) { glT(c, [[x - s, y - s], [x + s, y + s]], col, w, .95); glT(c, [[x - s, y + s], [x + s, y - s]], col, w, .95); }
function brainT(c, cx, cy, s, col, w = 6, a = 1, flip = false) { if (!_br.b) brain(c, 0, 0, 1, 0, ICE, 0); const B = _br.b, f = flip ? -1 : 1, T = P => P.map(q => [cx + q[0] * s * f, cy + q[1] * s]); glT(c, T(B.out), col, w, a); B.folds.forEach(fd => glT(c, T(fd), col, w * .55, a * .75)); glT(c, T(B.cereb), col, w * .7, a * .9); glT(c, T(B.stem), col, w * .7, a * .8); glT(c, T(B.stem2), col, w * .7, a * .8); }
function eyeT(c, cx, cy, s, col, iris, w = 7, o = {}) { const wd = 100 * s, h = 46 * s, ix = cx + (o.lx || 0) * s; glT(c, quadPts([cx - wd, cy], [cx, cy - h * 2], [cx + wd, cy], 30), col, w, 1); glT(c, quadPts([cx - wd, cy], [cx, cy + h * 2], [cx + wd, cy], 30), col, w, 1); G(c, ix, cy, 64 * s, iris, .5); glT(c, circlePts(ix, cy, 32 * s, 60), iris, w * .8, 1); if (!o.noPupil) G(c, ix, cy, 15 * s, '255,245,225', .95); }
function handT(c, cx, cy, s, col, w = 6, a = 1, flip = 1) { glT(c, cr(HANDP.map(q => [cx + q[0] * s * flip, cy + q[1] * s]), 4), col, w, a); }
function headT(c, cx, cy, s, col, w = 6, a = 1, flip = 1) { glT(c, HEADP.map(q => [cx + q[0] * 100 * s * flip, cy + q[1] * 100 * s]), col, w, a); }
function apeT(c, x, y, s, col, w = 6, a = 1) { APEP.forEach(P => glT(c, P.map(q => [x + q[0] * s, y + q[1] * s]), col, w, a)); }
const APEF = cr([[-95, 0], [-101, -40], [-98, -100], [-86, -148], [-100, -160], [-128, -166], [-141, -184], [-129, -205], [-106, -228], [-80, -216], [-55, -223], [-20, -233], [30, -216], [75, -172], [100, -110], [98, -50], [92, 0], [50, 0], [52, -40], [30, -80], [-10, -95], [-40, -104], [-56, -60], [-64, 0], [-95, 0]], 5);
function apeFill(c, x, y, s, col, top) { c.save(); c.globalCompositeOperation = 'source-over'; c.beginPath(); APEF.forEach((q, i) => i ? c.lineTo(x + q[0] * s, y + q[1] * s) : c.moveTo(x + q[0] * s, y + q[1] * s)); c.closePath();
  c.shadowColor = `rgba(${col},.95)`; c.shadowBlur = 70 * SCALE; c.fillStyle = `rgb(${col})`; c.fill(); c.shadowBlur = 24 * SCALE; c.fill(); c.shadowBlur = 0; const g = c.createLinearGradient(0, y - 234 * s, 0, y); g.addColorStop(0, `rgb(${top})`); g.addColorStop(.35, `rgb(${col})`); g.addColorStop(1, 'rgb(60,24,140)'); c.fillStyle = g; c.fill(); c.restore(); }
function chipT(c, x, y, s, col, w, a) { const h = 150 * s, sq = k => [[x - h * k, y - h * k], [x + h * k, y - h * k], [x + h * k, y + h * k], [x - h * k, y + h * k], [x - h * k, y - h * k]]; glT(c, sq(1), col, w, a); glT(c, sq(.55), col, w * .6, a * .8);
  for (let k = -2; k <= 2; k++) { const d = k * h * .36; for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { const px = x + (dx ? dx * h : d), py = y + (dy ? dy * h : d); glT(c, [[px, py], [px + dx * 44 * s, py + dy * 44 * s]], col, w * .6, a * .8); } } }

// ---------- VIDEO 1: How You Can Bend Reality
TH.ap_bend_4 = { black: true, glows: [[1400, 760, 800, '255,80,40', .2]],
  art(c) { const P = [960, 470], tl = .2, L = 520, e0 = [P[0] - Math.cos(tl) * L, P[1] - Math.sin(tl) * L], e1 = [P[0] + Math.cos(tl) * L, P[1] + Math.sin(tl) * L];
    glT(c, [P, [P[0], 990]], CY, 7, .9); glT(c, [[P[0] - 190, 990], [P[0] + 190, 990]], CY, 7, .9); glT(c, [e0, e1], CY, 8, 1); orbT(c, P[0], P[1], 16, CY);
    for (const e of [e0, e1]) { const py = e[1] + 230; glT(c, [e, [e[0] - 150, py]], CY, 3.4, .8); glT(c, [e, [e[0] + 150, py]], CY, 3.4, .8); glT(c, quadPts([e[0] - 170, py], [e[0], py + 70], [e[0] + 170, py], 20), CY, 7, 1); }
    const S = [e1[0], e1[1] + 230 + 34 - 128]; G(c, S[0], S[1], 440, OR, .42); ball(c, S[0], S[1], 128, '#ffd9a0', '#ff6a1f', '#4a0b05'); glT(c, circlePts(S[0], S[1], 130, 80), OR, 5, .95);
    figure(c, e0[0], e0[1] + 230 + 32, 180, GD, { glow: 1.1 }); },
  text(c) { sans(c, [['WANT IT ', WT], ['LESS', ...AC]], 960, 240, 190); } };
TH.ap_bend_5 = { black: true, glows: [[1250, 600, 800, '60,60,255', .16]],
  art(c) { const wav = (k, x) => 420 + k * 92 + 16 * Math.sin(x / 210 + k * 1.3), ln = k => { const P = []; for (let x = 100; x <= 1820; x += 30) P.push([x, wav(k, x)]); return P; };
    for (let k = 0; k < 7; k++) if (k !== 2) glT(c, ln(k), k % 2 ? EB : VI, 3 + k * .6, .5 + k * .05);
    const A0 = [620, wav(5, 620)], B0 = [1260, wav(2, 1260)]; G(c, B0[0], B0[1] - 100, 520, OR, .32); glT(c, ln(2), GD, 10, 1);
    dots(c, quadPts([A0[0] + 40, A0[1] - 215], [900, 330], [B0[0] - 50, B0[1] - 235], 22), GD, 5, 11);
    figure(c, A0[0], A0[1], 200, '120,150,255', { glow: .8, top: '200,215,255' }); figure(c, B0[0], B0[1], 220, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['JUMP ', WT], ['TIMELINES', ...AC]], 960, 240, 180); } };
TH.ap_bend_6 = { black: true, glows: [[1290, 700, 760, '40,150,255', .2]],
  art(c) { const X0 = 1080, X1 = 1500, Y0 = 320, Y1 = 1010; lit(c, () => { const g = c.createLinearGradient(X0, 0, X1, 0); g.addColorStop(0, 'rgba(40,200,255,.22)'); g.addColorStop(1, 'rgba(160,80,255,.08)'); c.fillStyle = g; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0); });
    solid(c, () => { c.beginPath(); c.rect(X0, Y0, X1 - X0, Y1 - Y0); c.clip(); for (let k = 3; k >= 1; k--) figure(c, 1290 + k * 44, 1004, 330, MG, { a: .13 * (4 - k), glow: .3, top: MG }); figure(c, 1290, 1004, 330, MG, { glow: 1, top: '255,170,230' }); });
    glT(c, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]], CY, 8, 1); glT(c, [[260, 1012], [1700, 1012]], EB, 3, .6);
    figure(c, 700, 1006, 350, GD, { glow: 1.15 }); },
  text(c) { sans(c, [['REALITY IS A ', WT], ['MIRROR', ...AC]], 960, 235, 160); } };
TH.ap_bend_7 = { black: true, glows: [[960, 620, 900, '120,40,255', .18]],
  art(c) { const C0 = [960, 620]; for (let k = 9; k >= 0; k--) { const r = 86 * Math.pow(1.36, k); glT(c, circlePts(C0[0], C0[1], r, 90, 0, TAU, r * .8), hsl(250 + k * 9, 1, .62), 2.4 + k * .7, .35 + k * .06); }
    G(c, C0[0], C0[1], 380, OR, .5); orbT(c, C0[0], C0[1], 34, GD); rays(c, C0[0], C0[1], 62, 120, 12, GD);
    figure(c, 960, 1050, 270, GD, { dark: true, glow: 1.4 }); },
  text(c) { sans(c, [['STOP ', WT], ['CHASING', ...AC]], 960, 240, 190); } };
TH.ap_bend_8 = { black: true, glows: [[960, 760, 900, '40,70,255', .2]],
  art(c) { for (let j = 0; j < 6; j++) { const u = j / 5, y = 420 + 600 * u * (.35 + .65 * u), sp = 150 + 200 * u, r = 15 + 36 * u; for (let i = -7; i <= 7; i++) { const x = 960 + i * sp; if (x < -80 || x > 2000) continue; if (j === 3 && i === 1) { G(c, x, y, 430, OR, .45); orbT(c, x, y, r * 1.5, GD); rays(c, x, y, r * 2.2, r * 3.6, 12, GD); } else { G(c, x, y, r * 2.6, EB, .26 + .12 * u); ball(c, x, y, r, '#9db8ff', '#2a49c8', '#050a2c'); } } }
    figure(c, 560, 1040, 230, GD, { dark: true, glow: 1.3 }); },
  text(c) { sans(c, [['IT ALREADY ', WT], ['EXISTS', ...AC]], 960, 240, 170); } };
TH.ap_bend_9 = { black: true, glows: [[760, 700, 800, '40,120,255', .2]],
  art(c) { const SV = '205,235,255', H = bez([700, 520], [700, 760], [760, 900], [1000, 880], 30).concat(bez([1000, 880], [1120, 870], [1230, 820], [1320, 740], 16));
    G(c, 800, 860, 380, OR, .42); glT(c, H, SV, 30, 1); glT(c, H, '255,255,255', 8, .9);
    lit(c, () => { c.fillStyle = 'rgba(160,210,255,.14)'; c.beginPath(); c.ellipse(700, 350, 124, 176, 0, 0, TAU); c.fill(); }); glT(c, circlePts(700, 350, 124, 70, 0, TAU, 176), SV, 12, 1);
    rays(c, 790, 870, 70, 150, 10, GD, 4, .8); figure(c, 1500, 1020, 250, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['NO,', WT]], 960, 290, 180, { align: 'left', maxW: 780 }); sans(c, [['SERIOUSLY', ...AC]], 960, 460, 150, { align: 'left', maxW: 800 }); } };
TH.ap_bend_10 = { black: true, glows: [[1490, 700, 760, '255,150,40', .14], [430, 800, 700, '255,40,40', .12]],
  art(c) { glT(c, [[960, 110], [960, 1050]], '255,255,255', 2.4, .5);
    const RD = '255,70,60'; for (let k = 0; k < 9; k++) { const an = -Math.PI + (k + .5) * Math.PI / 9; glT(c, [[430 + Math.cos(an) * 200, 850 + Math.sin(an) * 200], [430 + Math.cos(an) * 262, 850 + Math.sin(an) * 262]], RD, 3.4, .65); }
    figure(c, 430, 1020, 310, RD, { glow: 1, top: '255,170,150' }); dots(c, quadPts([500, 640], [640, 450], [780, 400], 8), RD, 4, 4, .7); orbT(c, 820, 380, 20, GD, .75);
    G(c, 1490, 600, 520, OR, .36); orbT(c, 1490, 500, 52, GD); rays(c, 1490, 500, 96, 170, 14, GD); glT(c, [[1490, 600], [1490, 690]], GD, 5, .7); figure(c, 1490, 1020, 310, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['WANTING', WT]], 480, 230, 110, { maxW: 800 }); sans(c, [['CHOOSING', ...AC]], 1440, 230, 110, { maxW: 800 }); } };

// ---------- VIDEO 2: Every Version of You Already Exists
TH.ap_mw_4 = { black: true, glows: [[1200, 650, 900, '60,60,255', .16]],
  art(c) { const BX = 760, S1 = 560, S2 = 740, SX = 1670, WH2 = '230,240,255';
    solid(c, () => { c.beginPath(); c.rect(BX, 300, 1200, 730); c.clip(); for (let k = 1; k <= 10; k++) { const r = k * 92; glT(c, circlePts(BX, S1, r, 40, -1.4, 1.4), CY, 3.6, .8 - k * .05); glT(c, circlePts(BX, S2, r, 40, -1.4, 1.4), MG, 3.6, .8 - k * .05); } });
    for (const [a, b] of [[300, S1 - 34], [S1 + 34, S2 - 34], [S2 + 34, 1030]]) glT(c, [[BX, a], [BX, b]], WH2, 10, 1);
    glT(c, [[SX, 300], [SX, 1030]], WH2, 4, .6); [0, 1, -1, 2, -2, 3, -3].forEach(m => { const y = 650 + m * 112, a = 1 - Math.abs(m) * .22; G(c, SX, y, 120, GD, .55 * a); G(c, SX, y, 42, '255,245,225', .85 * a); });
    glT(c, [[380, 650], [BX - 40, 650]], GD, 4, .7); orbT(c, 330, 650, 22, GD); },
  text(c) { sans(c, [['THROUGH ', WT], ['BOTH', ...AC]], 960, 240, 190); } };
TH.ap_mw_5 = { black: true, glows: [[1500, 700, 800, '255,140,40', .14]],
  art(c) { const Y = 770; for (let k = 0; k < 9; k++) { const x = 330 + k * 135, up = k % 2 ? 1 : -1, e = [x + 150, Y - up * (150 + (k % 3) * 40)]; glT(c, bez([x, Y], [x + 70, Y], [x + 90, e[1]], e, 16), '120,140,255', 4, .7); G(c, e[0], e[1], 54, '255,50,50', .38); crossT(c, e[0], e[1], 18); }
    G(c, 1570, Y - 120, 400, OR, .38); glT(c, [[240, Y], [1720, Y]], GD, 10, 1); figure(c, 1570, Y - 4, 250, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['THE ONE THAT ', WT], ['SURVIVES', ...AC]], 960, 235, 150); } };
TH.ap_mw_6 = { black: true, glows: [[960, 700, 900, '60,60,255', .14]],
  art(c) { const T0 = [960, 400], L = [590, 760], R2 = [1330, 760];
    glT(c, circlePts(T0[0], T0[1], 120, 60, 0, TAU, 26), '235,240,255', 7, 1); for (let k = 1; k <= 3; k++) glT(c, circlePts(T0[0], T0[1], 120 + k * 30, 30, Math.PI * 1.08, Math.PI * 1.92, 26 + k * 34), '235,240,255', 2.4, .5 - k * .1);
    glT(c, bez([T0[0] - 60, T0[1] + 30], [820, 520], [700, 520], [L[0] + 60, L[1] - 215], 20), GD, 4, .8); glT(c, bez([T0[0] + 60, T0[1] + 30], [1100, 520], [1220, 520], [R2[0] - 60, R2[1] - 215], 20), CY, 4, .8);
    G(c, L[0], L[1], 430, OR, .36); ball(c, L[0], L[1], 200, '#fff0b8', '#f4a51c', '#4b2600'); glT(c, circlePts(L[0], L[1], 202, 80), GD, 6, 1); glT(c, circlePts(L[0], L[1], 160, 70), '255,235,170', 2.6, .7);
    G(c, R2[0], R2[1], 430, EB, .36); ball(c, R2[0], R2[1], 200, '#c9f3ff', '#1c9ad6', '#032033'); glT(c, circlePts(R2[0], R2[1], 202, 80), CY, 6, 1); glT(c, circlePts(R2[0], R2[1], 160, 70), '200,245,255', 2.6, .7);
    sans(c, [['H', '#3a1d00']], L[0], L[1] + 74, 210); sans(c, [['T', '#031e30']], R2[0], R2[1] + 74, 210); },
  text(c) { sans(c, [['BOTH ', WT], ['HAPPENED', ...AC]], 960, 235, 180); } };
TH.ap_mw_7 = { black: true, glows: [[960, 900, 800, '70,50,220', .2]],
  art(c) { for (let j = 0; j < 5; j++) { const h = 78 + j * 44, y = 500 + j * 132, sp = h * .7, n = Math.ceil(1920 / sp / 2) + 1; for (let i = -n; i <= n; i++) { if (j >= 3 && Math.abs((i + (j % 2) * .5) * sp) < 150) continue; const hu = 200 + (((i * 37 + j * 61) % 140) + 140) % 140; figure(c, 960 + (i + (j % 2) * .5) * sp, y, h, hsl(hu, 1, .6), { a: .22 + j * .15, glow: .5, top: hsl(hu, 1, .75) }); } }
    G(c, 960, 860, 480, OR, .45); figure(c, 960, 1046, 420, GD, { glow: 1.3 }); },
  text(c) { sans(c, [['HOW MANY OF ', WT], ['YOU?', ...AC]], 960, 235, 170); } };
TH.ap_mw_8 = { black: true, glows: [[960, 740, 800, '60,60,255', .16]],
  art(c) { for (let k = 4; k >= 1; k--) for (const sx of [-1, 1]) chipT(c, 960 + sx * k * 190, 730 - k * 26, 1 - k * .1, sx < 0 ? hsl(195 + k * 12, 1, .6) : hsl(315 - k * 12, 1, .62), 4, .78 - k * .15);
    G(c, 960, 730, 540, OR, .42); solid(c, () => { c.fillStyle = '#000'; c.fillRect(960 - 172, 730 - 172, 344, 344); }); lit(c, () => { c.fillStyle = 'rgba(255,170,40,.12)'; c.fillRect(960 - 172, 730 - 172, 344, 344); });
    chipT(c, 960, 730, 1.15, GD, 8, 1); orbT(c, 960, 730, 30, GD); },
  text(c) { sans(c, [['DID A CHIP ', WT], ['PROVE IT?', ...AC]], 960, 235, 160); } };
TH.ap_mw_9 = { black: true, glows: [[960, 760, 800, '70,50,220', .16]],
  art(c) { G(c, 640, 760, 480, OR, .3); G(c, 1280, 760, 480, '40,160,255', .3);
    figure(c, 640, 1050, 640, GD, { glow: 1.1 }); figure(c, 1280, 1050, 640, CY, { glow: 1.1, top: '210,250,255' });
    glT(c, [[960, 300], [960, 1050]], '255,255,255', 5, .95); G(c, 960, 640, 150, '255,255,255', .5); orbT(c, 960, 640, 12, '255,255,255'); },
  text(c) { sans(c, [['THE OTHER ', WT], ['YOU', ...AC]], 960, 235, 190); } };
TH.ap_mw_10 = { black: true, glows: [[960, 700, 900, '70,50,220', .16]],
  art(c) { for (let k = 5; k >= 0; k--) { const cy = 900 - k * 106, hw = 580 - k * 40, col = k === 0 ? GD : hsl(190 + k * 26, 1, .62), P = [[960 - hw - 90, cy + 46], [960 + hw - 90, cy + 46], [960 + hw + 90, cy - 46], [960 - hw + 90, cy - 46]];
      lit(c, () => { c.fillStyle = `rgba(${col},${k === 0 ? .16 : .07})`; c.beginPath(); P.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); });
      glT(c, [...P, P[0]], col, k === 0 ? 7 : 3.6, k === 0 ? 1 : .85 - k * .08); if (k) figure(c, 760 + k * 26, cy + 8, 150 - k * 12, col, { a: .8 - k * .1, glow: .6, top: col }); }
    G(c, 760, 800, 320, OR, .4); figure(c, 760, 908, 190, GD, { glow: 1.3 }); },
  text(c) { sans(c, [['WORLDS ', WT], ['NEXT DOOR', ...AC]], 960, 235, 170); } };

// ---------- VIDEO 3: You're Hallucinating Reality Right Now
TH.ap_hl_1 = { black: true, glows: [[1380, 660, 760, '255,150,40', .14]],
  art(c) { const E0 = [540, 660], F = [1400, 660], fw = 540, fh = 380, ix = E0[0] + 18 * 3;
    lit(c, () => { const g = c.createLinearGradient(ix, 0, F[0] - fw / 2, 0); g.addColorStop(0, 'rgba(255,190,70,.34)'); g.addColorStop(1, 'rgba(255,190,70,.06)'); c.fillStyle = g; c.beginPath(); c.moveTo(ix + 60, E0[1]); c.lineTo(F[0] - fw / 2, F[1] - fh / 2); c.lineTo(F[0] - fw / 2, F[1] + fh / 2); c.closePath(); c.fill(); });
    glT(c, [[ix + 60, E0[1]], [F[0] - fw / 2, F[1] - fh / 2]], GD, 3, .7); glT(c, [[ix + 60, E0[1]], [F[0] - fw / 2, F[1] + fh / 2]], GD, 3, .7);
    eyeT(c, E0[0], E0[1], 3, CY, GD, 8, { lx: 18 });
    glT(c, [[F[0] - fw / 2, F[1] - fh / 2], [F[0] + fw / 2, F[1] - fh / 2], [F[0] + fw / 2, F[1] + fh / 2], [F[0] - fw / 2, F[1] + fh / 2], [F[0] - fw / 2, F[1] - fh / 2]], GD, 7, 1);
    glT(c, [[F[0] - 230, F[1] + 120], [F[0] - 90, F[1] - 60], [F[0] - 10, F[1] + 30], [F[0] + 80, F[1] - 40], [F[0] + 220, F[1] + 120]], MG, 5, .95); glT(c, [[F[0] - 250, F[1] + 120], [F[0] + 250, F[1] + 120]], CY, 3.4, .8); orbT(c, F[0] + 150, F[1] - 110, 22, GD); },
  text(c) { sans(c, [['YOU’RE NOT ', WT], ['SEEING', ...AC], [' THIS', WT]], 960, 235, 150); } };
TH.ap_hl_2 = { black: true, glows: [[1000, 680, 760, '40,120,255', .18]],
  art(c) { const cx = 930, cy = 700, h = 270, dx = 170, dy = -120, F = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h], [cx - h, cy - h]], Bk = F.map(q => [q[0] + dx, q[1] + dy]);
    for (let k = 0; k < 4; k++) { const y = 520 + k * 110, e = [cx - h - 14, y]; glT(c, [[200, y - 60 + k * 14], e], GD, 3.4, .7); G(c, e[0], e[1], 44, '255,60,60', .5); glT(c, [[e[0], e[1] - 20], [e[0], e[1] + 20]], '255,70,60', 5, .95); }
    orbT(c, 200, 470, 30, GD); glT(c, Bk, CY, 3.2, .55); for (let i = 0; i < 4; i++) glT(c, [F[i], Bk[i]], CY, 3.2, .65);
    G(c, cx + 60, cy - 30, 300, OR, .34); brainT(c, cx + 70, cy - 30, .98, GD, 7, 1); glT(c, F, CY, 8, 1); },
  text(c) { sans(c, [['LOCKED IN THE ', WT], ['DARK', ...AC]], 960, 235, 160); } };
TH.ap_hl_3 = { black: true, glows: [[600, 660, 620, '255,170,60', .16], [1320, 660, 620, '50,90,255', .2]],
  art(c) { const S = 2.25, Y = 668, ol = (x, col) => glT(c, DRESSP.map(q => [x + q[0] * S, Y + q[1] * S]), col, 7, 1);
    lit(c, () => { dress(c, 600, Y, S, 1, '255,255,255', '255,190,80', 1, { bA: .95, bB: .7, line: GD }); dress(c, 1320, Y, S, 1, '70,110,255', '18,20,44', 1, { bA: .8, bB: .9, line: '80,120,255' }); });
    ol(600, GD); ol(1320, '90,130,255'); glT(c, [[910, 640], [1010, 640]], '255,255,255', 8, 1); glT(c, [[910, 700], [1010, 700]], '255,255,255', 8, 1); },
  text(c) { sans(c, [['SAME ', WT], ['DRESS', ...AC]], 960, 240, 200); } };
TH.ap_hl_4 = { black: true, glows: [],
  art(c) { solid(c, () => { c.fillStyle = '#ccd6f0'; c.fillRect(250, 330, 660, 640); c.fillStyle = '#10152c'; c.fillRect(1010, 330, 660, 640); });
    glT(c, [[1010, 330], [1670, 330], [1670, 970], [1010, 970], [1010, 330]], EB, 4, .8); for (const x of [460, 1220]) glT(c, [[x - 8, 522], [x + 248, 522], [x + 248, 778], [x - 8, 778], [x - 8, 522]], GD, 5, 1);
    solid(c, () => { c.strokeStyle = '#FFC433'; c.lineWidth = 7; c.setLineDash([22, 16]); c.beginPath(); c.moveTo(706, 650); c.lineTo(1214, 650); c.stroke(); }); },
  post(c) { solid(c, () => { c.fillStyle = '#6f7896'; c.fillRect(460, 530, 240, 240); c.fillRect(1220, 530, 240, 240); }); },
  text(c) { sans(c, [['SAME ', WT], ['GREY', ...AC]], 960, 240, 200); } };
TH.ap_hl_5 = { black: true, glows: [[960, 760, 820, '120,40,255', .18]],
  art(c) { const C0 = [960, 800], P = k => [C0[0] + Math.cos(k * TAU / 6 + .5) * 640, C0[1] + Math.sin(k * TAU / 6 + .5) * 210];
    for (let k = 0; k < 6; k++) { const q = P(k), wh = k % 2 === 0; G(c, q[0], q[1], 90, wh ? '255,255,255' : EB, .4); ball(c, q[0], q[1], 34, wh ? '#ffffff' : '#9db8ff', wh ? '#cfd6ea' : '#2a49c8', wh ? '#5b6072' : '#050a2c'); }
    dots(c, quadPts(P(0), [C0[0] + 200, C0[1] - 260], P(4), 14), GD, 6, 6, .9); orbT(c, (P(0)[0] + P(4)[0]) / 2 + 60, C0[1] - 150, 18, GD);
    G(c, 960, 740, 440, VI, .36); apeFill(c, 1010, 1040, 2.9, '140,70,250', '195,150,255'); },
  text(c) { sans(c, [['YOU ', WT], ['MISSED', ...AC], [' IT', WT]], 960, 240, 190); } };
TH.ap_hl_6 = { black: true, glows: [[1290, 760, 700, '255,60,170', .2]],
  art(c) { glT(c, [[960, 330], [960, 1040]], '255,255,255', 4, .7); G(c, 640, 780, 420, '40,160,255', .25); handT(c, 640, 1030, 2.7, CY, 7, 1, -1);
    G(c, 1290, 780, 460, MG, .36); for (let k = 0; k < 3; k++) glT(c, circlePts(1290, 760, 300 + k * 44, 80), MG, 2.6, .45 - k * .12); handT(c, 1290, 1030, 2.7, GD, 8, 1, 1); },
  text(c) { sans(c, [['NOT YOUR ', WT], ['HAND', ...AC]], 960, 240, 190); } };
TH.ap_hl_7 = { black: true, glows: [[560, 700, 800, '40,90,255', .2]],
  art(c) { const Y = 700, top = [[190, 370], [900, 370], [1180, Y - 26], [1470, Y - 26]], bot = top.map(q => [q[0], 2 * Y - q[1]]), R = rng(17);
    for (let k = 0; k < 340; k++) { const x = 210 + R() * 950, hw = x < 900 ? 320 : lerp(320, 22, (x - 900) / 280), y = Y + (R() - .5) * 2 * hw * .94, s = R(); G(c, x, y, 6 + 11 * s, hsl(190 + R() * 90, 1, .64), .5 + .5 * s); }
    glT(c, top, CY, 7, 1); glT(c, bot, CY, 7, 1); [1235, 1345, 1455].forEach(x => orbT(c, x, Y, 9, GD)); G(c, 1620, Y + 80, 300, OR, .3); figure(c, 1640, 1030, 250, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['YOU RUN ON ', WT], ['10 BITS', ...AC]], 960, 235, 160); } };
TH.ap_hl_8 = { black: true, glows: [[960, 680, 800, '40,120,255', .2]],
  art(c) { const E0 = [960, 680], S = 4.2, HO = [E0[0] + 262, E0[1] - 24]; eyeT(c, E0[0], E0[1], S, CY, GD, 9, {}); rays(c, E0[0], E0[1], 70, 124, 24, GD, 2.6, .55);
    solid(c, () => { c.fillStyle = '#000'; c.beginPath(); c.arc(HO[0], HO[1], 66, 0, TAU); c.fill(); }); G(c, HO[0], HO[1], 150, '255,50,50', .5); glT(c, circlePts(HO[0], HO[1], 68, 60), '255,70,60', 7, 1); },
  text(c) { sans(c, [['A ', WT], ['HOLE', ...AC], [' IN YOUR EYE', WT]], 960, 235, 150); } };
TH.ap_hl_9 = { black: true, glows: [[1380, 760, 760, '255,150,40', .16]],
  art(c) { const X = 1390, CL = [X, 660]; glT(c, circlePts(CL[0], CL[1], 330, 100), CY, 4, .7); for (let k = 0; k < 12; k++) { const an = k * TAU / 12; glT(c, [[CL[0] + Math.cos(an) * 300, CL[1] + Math.sin(an) * 300], [CL[0] + Math.cos(an) * 326, CL[1] + Math.sin(an) * 326]], CY, 4, .8); }
    glT(c, [CL, [CL[0] + Math.cos(-1.92) * 250, CL[1] + Math.sin(-1.92) * 250]], '255,255,255', 5, .9);
    for (let k = 6; k >= 1; k--) figure(c, X - k * 158, 1040, 470, hsl(205 + k * 8, 1, .6), { a: .62 - k * .09, glow: .5, top: hsl(205 + k * 8, 1, .72) });
    G(c, X, 800, 420, OR, .36); figure(c, X, 1040, 480, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['YOU LIVE IN THE ', WT], ['PAST', ...AC]], 960, 235, 150); } };
TH.ap_hl_10 = { black: true, glows: [[1090, 600, 760, '255,150,40', .16]],
  art(c) { const HC = [1130, 700], S = 3.1, GC = [HC[0] - 10, HC[1] - 140], R = rng(23);
    G(c, GC[0], GC[1], 330, OR, .42); for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 90; k++) { const u = k / 90, an = arm * TAU / 3 + u * 5.2, r = 14 + 220 * u, x = GC[0] + Math.cos(an) * r * 1.1 + (R() - .5) * 18, y = GC[1] + Math.sin(an) * r * .78 + (R() - .5) * 18; G(c, x, y, 4 + 7 * (1 - u), arm === 0 ? GD : (arm === 1 ? OR : '255,235,190'), .75 * (1 - u * .6)); }
    orbT(c, GC[0], GC[1], 20, GD); headT(c, HC[0], HC[1], S, CY, 8, 1); },
  text(c) { sans(c, [['IT’S ALL', WT]], 120, 480, 170, { align: 'left', maxW: 640 }); sans(c, [['IN ', WT], ['HERE', ...AC]], 120, 660, 170, { align: 'left', maxW: 640 }); } };
