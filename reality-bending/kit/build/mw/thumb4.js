// THUMBNAILS, SET 4: ten for video 4 (You Might Be Living in a Simulation). Same grammar as thumb3.js (black ground, neon line art, Inter Black text).
function pixT(c, x, y, s, col, a = 1) { if (a <= 0) return; G(c, x, y, s * 1.3, col, .35 * a); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(${col},${.55 * a})`; c.fillRect(x - s * .42, y - s * .42, s * .84, s * .84); c.strokeStyle = `rgba(255,250,240,${.7 * a})`; c.lineWidth = 2; c.strokeRect(x - s * .42, y - s * .42, s * .84, s * .84); c.restore(); }
function rectT(c, x, y, wd, ht, col, w = 5, a = 1) { glT(c, [[x - wd / 2, y - ht / 2], [x + wd / 2, y - ht / 2], [x + wd / 2, y + ht / 2], [x - wd / 2, y + ht / 2], [x - wd / 2, y - ht / 2]], col, w, a); }
const _pfc = document.createElement('canvas').getContext('2d');
function pixFig(c, x, y, h, cell, col, a = 1) { figPath(_pfc, x, y, h); for (let py = y - h; py <= y; py += cell) for (let px = x - h * .25; px <= x + h * .25; px += cell) if (_pfc.isPointInPath(px + cell / 2, py + cell / 2)) pixT(c, px + cell / 2, py + cell / 2, cell, col, a); }
function bubbleT(c, x, y, r, col, w = 4, a = 1, seed = 1) { glT(c, circlePts(x, y, r, 90), col, w, a); G(c, x, y, r * 1.2, col, .12 * a); const R = rng(seed); for (let k = 0; k < r / 9; k++) { const an = R() * TAU, d = Math.sqrt(R()) * r * .85; G(c, x + Math.cos(an) * d, y + Math.sin(an) * d, 7, '220,235,255', .8 * a); } }
function curvePts(f, x0, x1, n = 120) { const o = []; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); o.push([x, f(x)]); } return o; }
function stairPts(f, x0, x1, cell) { const o = []; for (let x = x0; x < x1 - .01; x += cell) { const y = Math.round(f(x + cell / 2) / cell) * cell; o.push([x, y], [Math.min(x1, x + cell), y]); } return o; }
const SIMF = x => 860 + 46 * Math.sin(x / 150 + .4) + 20 * Math.sin(x / 53 + 1.9);

TH.ap_sim_1 = { black: true, glows: [[560, 760, 760, '40,110,255', .2], [1450, 700, 760, '255,50,170', .16]],
  art(c) { glT(c, curvePts(SIMF, 120, 980, 140), CY, 6, 1); const cell = 56; const st = stairPts(SIMF, 980, 1820, cell); glT(c, st, MG, 6, 1);
    const R = rng(9); for (let x = 1008; x < 1800; x += cell) { const top = Math.round(SIMF(x) / cell) * cell; for (let y = top + cell / 2; y < 1080; y += cell) pixT(c, x, y, cell, MG, .5 * (1 - (y - top) / 260)); if (R() < .55) { const fy = top - cell * (1 + Math.floor(R() * 4)); pixT(c, x + (R() - .5) * 20, fy, cell * (.6 + R() * .3), MG, .75); } }
    glT(c, circlePts(560, 600, 120, 90), GD, 5, .9); G(c, 560, 600, 200, OR, .3);
    for (let y = -150; y <= 150; y += 34) for (let x = -150; x <= 150; x += 34) { const d = Math.hypot(x, y); if (Math.abs(d - 125) < 18) pixT(c, 1500 + x, 520 + y, 30, MG, .9); }
    G(c, 820, 700, 340, OR, .3); figure(c, 820, SIMF(820) + 4, 400, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['THIS ISN’T ', WT], ['REAL', ...AC]], 960, 235, 170); } };

TH.ap_sim_2 = { black: true, glows: [[960, 700, 860, '40,110,255', .2]],
  art(c) { for (let j = 0; j < 7; j++) { const yy = 400 + j * 100, sc = .5 + j * .12; for (let i = -9; i <= 9; i++) { const x = 960 + i * 210 * sc, wd = 150 * sc, ht = 84 * sc; if (Math.abs(i) <= 1 && j >= 2 && j <= 5) continue; const d = Math.abs(i) / 9;
      rectT(c, x, yy, wd, ht, (i + j) % 4 ? CY : EB, 2.2 + j * .4, .55 - d * .25); G(c, x, yy, 10 * sc, '220,235,255', .6 - d * .3); } }
    const F = [960, 720]; G(c, F[0], F[1], 420, OR, .32); rectT(c, F[0], F[1], 440, 300, GD, 8, 1); glT(c, curvePts(x => F[1] + 70 + 22 * Math.sin(x / 40), F[0] - 200, F[0] + 200, 60), CY, 4, .8);
    figure(c, F[0], F[1] + 112, 190, GD, { glow: 1.1 }); orbT(c, F[0] + 140, F[1] - 90, 16, GD); },
  text(c) { sans(c, [['1 IN ', WT], ['BILLIONS', ...AC]], 960, 235, 170); } };

TH.ap_sim_3 = { black: true, glows: [[1400, 700, 700, '255,150,40', .22], [560, 700, 700, '40,110,255', .14]],
  art(c) { const Y = 900, X = [520, 960, 1400], W = 220, H = 440;
    lit(c, () => { const g = c.createLinearGradient(0, Y, 0, 1080); g.addColorStop(0, 'rgba(255,190,80,.45)'); g.addColorStop(1, 'rgba(255,190,80,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(X[2] - W / 2, Y); c.lineTo(X[2] + W / 2, Y); c.lineTo(X[2] + W * 1.6, 1080); c.lineTo(X[2] - W * 1.6, 1080); c.closePath(); c.fill(); });
    X.forEach((x, k) => { const hot = k === 2; if (hot) { G(c, x, Y - H / 2, 330, OR, .55); solid(c, () => { const g = c.createLinearGradient(0, Y - H, 0, Y); g.addColorStop(0, 'rgb(255,236,190)'); g.addColorStop(1, 'rgb(255,170,60)'); c.fillStyle = g; c.fillRect(x - W / 2, Y - H, W, H); }); }
      glT(c, [[x - W / 2, Y], [x - W / 2, Y - H], [x + W / 2, Y - H], [x + W / 2, Y]], hot ? GD : CY, 7, hot ? 1 : .75);
      if (hot) glT(c, [[x - W / 2, Y - H], [x - W / 2 - 90, Y - H + 40], [x - W / 2 - 90, Y - 30], [x - W / 2, Y]], GD, 6, .95); else { glT(c, [[x - W / 2 + 14, Y - H + 14], [x + W / 2 - 14, Y - H + 14], [x + W / 2 - 14, Y], [x - W / 2 + 14, Y]], CY, 3, .45); G(c, x + W / 2 - 40, Y - H / 2, 12, CY, .9); } });
    glT(c, [[200, Y], [1720, Y]], CY, 4, .6); figure(c, 1400, 1060, 300, '20,20,30', { glow: 0, dark: true }); },
  text(c) { sans(c, [['PICK A ', WT], ['DOOR', ...AC]], 960, 235, 180); } };

TH.ap_sim_4 = { black: true, glows: [[1330, 680, 700, '255,50,170', .2], [520, 680, 600, '40,120,255', .16]],
  art(c) { const E0 = [470, 680], L = [1300, 660], R0 = 300; eyeT(c, E0[0], E0[1], 2.4, CY, GD, 8, { lx: 20 });
    lit(c, () => { const g = c.createLinearGradient(E0[0] + 180, 0, L[0] - R0, 0); g.addColorStop(0, 'rgba(255,200,90,.28)'); g.addColorStop(1, 'rgba(255,200,90,.04)'); c.fillStyle = g; c.beginPath(); c.moveTo(E0[0] + 160, E0[1]); c.lineTo(L[0] - 60, L[1] - R0); c.lineTo(L[0] - 60, L[1] + R0); c.closePath(); c.fill(); });
    const R = rng(4); for (let k = 0; k < 120; k++) { const x = 760 + R() * 1100, y = 360 + R() * 680; if (Math.hypot(x - L[0], y - L[1]) > R0 + 20) G(c, x, y, 5 + R() * 6, '220,235,255', .6); }
    const cell = 50; for (let y = -R0; y <= R0; y += cell) for (let x = -R0; x <= R0; x += cell) { const d = Math.hypot(x + cell / 2, y + cell / 2); if (d < R0 - 30) pixT(c, L[0] + x + cell / 2, L[1] + y + cell / 2, cell, (R() < .25 ? GD : R() < .5 ? CY : MG), .35 + .5 * R()); }
    glT(c, circlePts(L[0], L[1], R0, 120), '255,255,255', 9, 1); glT(c, [[L[0] + R0 * .72, L[1] + R0 * .72], [L[0] + R0 * 1.15, L[1] + R0 * 1.15]], '255,255,255', 16, 1); },
  text(c) { sans(c, [['REALITY HAS ', WT], ['PIXELS?', ...AC]], 960, 235, 150); } };

TH.ap_sim_5 = { black: true, glows: [[960, 660, 800, '40,110,255', .18]],
  art(c) { const C0 = [960, 660], RR = 330; for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + k * TAU / 6, x = C0[0] + Math.cos(an) * RR * 1.45, y = C0[1] + Math.sin(an) * RR * .82, a1 = an + .3, a2 = an + TAU / 6 - .3;
      glT(c, circlePts(C0[0], C0[1], RR * 1.45, 30, a1, a2, RR * .82), GD, 4, .65); bubbleT(c, x, y, 118, k % 2 ? VI : CY, 5, 1, 30 + k); figure(c, x, y + 72, 140, hsl(195 + k * 20, 1, .62), { glow: .8, top: hsl(195 + k * 20, 1, .78) }); }
    G(c, C0[0], C0[1] + 60, 280, OR, .38); figure(c, C0[0], C0[1] + 200, 310, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['COPIES OF ', WT], ['YOU', ...AC]], 960, 200, 170); } };

TH.ap_sim_6 = { black: true, glows: [[960, 680, 760, '40,110,255', .18], [960, 680, 400, '255,40,60', .12]],
  art(c) { const C0 = [960, 690]; bubbleT(c, C0[0], C0[1], 300, CY, 8, 1, 61); G(c, C0[0], C0[1], 330, EB, .25);
    for (let k = 0; k < 3; k++) glT(c, circlePts(C0[0], C0[1], 300, 90, 0, TAU, 60 + k * 70), CY, 2.4, .35); G(c, C0[0], C0[1], 70, '255,245,225', .7);
    G(c, C0[0], C0[1], 380, '255,40,60', .25); crossT(c, C0[0], C0[1], 270, '255,60,70', 30); },
  text(c) { sans(c, [['PROVEN ', WT], ['IMPOSSIBLE?', ...AC]], 960, 235, 160); } };

TH.ap_sim_7 = { black: true, glows: [[1350, 560, 760, '160,80,255', .2], [1350, 900, 500, '255,150,40', .16]],
  art(c) { const HX = 1350, HY = 140, s = 1.55; glT(c, cr(HANDP.map(q => [HX + q[0] * s, HY - q[1] * s]), 4), VI, 7, 1); G(c, HX, HY + 160, 260, VI, .3);
    const tips = [[-51, -150], [-21, -183], [1, -197], [24, -187], [45, -160]].map(q => [HX + q[0] * s, HY - q[1] * s]), P = [1350, 1040], hd = [P[0], P[1] - 400 * .92], arms = [[P[0] - 72, P[1] - 200], [P[0] + 72, P[1] - 200]];
    const ends = [arms[0], hd, hd, arms[1], [P[0] + 40, P[1] - 80]]; tips.forEach((t, k) => glT(c, [t, ends[k]], '230,220,255', 2.4, .75));
    G(c, P[0], P[1] - 200, 320, OR, .34); figure(c, P[0], P[1], 400, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['WHO’S', WT]], 110, 470, 170, { align: 'left', maxW: 860 }); sans(c, [['RUNNING', WT]], 110, 650, 170, { align: 'left', maxW: 860 }); sans(c, [['THIS?', ...AC]], 110, 830, 170, { align: 'left', maxW: 860 }); } };

TH.ap_sim_8 = { black: true, glows: [[960, 660, 600, '255,150,40', .2], [960, 660, 900, '255,50,170', .1]],
  art(c) { const C0 = [960, 680]; for (let k = 0; k < 11; k++) { const s = Math.pow(.74, k), wd = 1700 * s, ht = 860 * s, col = [CY, MG, GD][k % 3]; rectT(c, C0[0], C0[1] + 60 * s, wd, ht, col, Math.max(2, 9 * s), .95 - k * .05); }
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) glT(c, [[C0[0] + sx * 850, C0[1] + 60 + sy * 430], [C0[0] + sx * 30, C0[1] + sy * 15]], DIM, 2, .4);
    G(c, C0[0], C0[1], 160, OR, .55); figure(c, C0[0], C0[1] + 60, 120, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['IT NEVER ', WT], ['ENDS', ...AC]], 960, 200, 170); } };

TH.ap_sim_9 = { black: true, glows: [[960, 520, 700, '255,150,40', .2], [960, 900, 700, '40,110,255', .16]],
  art(c) { const L = (y, s, col, w, a) => glT(c, [[960 - 700 * s, y], [960 + 520 * s, y], [960 + 700 * s, y + 120 * s], [960 - 520 * s, y + 120 * s], [960 - 700 * s, y]], col, w, a);
    for (let k = 3; k >= 1; k--) L(560 + k * 150, 1 - k * .1, k === 3 ? VI : CY, 6 - k, .75 - k * .15);
    lit(c, () => { c.fillStyle = 'rgba(255,190,80,.12)'; c.beginPath(); c.moveTo(260, 520); c.lineTo(1480, 520); c.lineTo(1660, 640); c.lineTo(440, 640); c.closePath(); c.fill(); }); L(520, 1, GD, 8, 1);
    sans(c, [['?', '#B070FF', '160,80,255']], 960, 1050, 150); G(c, 960, 520, 300, OR, .3); figure(c, 960, 590, 300, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['BASE ', WT], ['REALITY?', ...AC]], 960, 235, 180); } };

TH.ap_sim_10 = { black: true, glows: [[1440, 720, 520, '255,50,170', .22], [700, 720, 760, '255,150,40', .16]],
  art(c) { const Y = 1010, X = [420, 760, 1100, 1440]; glT(c, [[200, Y + 6], [1720, Y + 6]], CY, 3, .5);
    X.slice(0, 3).forEach(x => { G(c, x, Y - 200, 220, OR, .22); figure(c, x, Y, 470, GD, { glow: 1 }); });
    G(c, X[3], Y - 200, 260, MG, .35); pixFig(c, X[3], Y, 470, 24, MG, 1); },
  text(c) { sans(c, [['1 IN 4 ', ...AC], ['CHANCE', WT]], 960, 235, 180); } };
