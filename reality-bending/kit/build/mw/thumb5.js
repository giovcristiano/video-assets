// THUMBNAILS, SET 5: ten for video 5 (Time Doesn't Actually Exist). Same grammar as thumb3.js/thumb4.js: black ground, heavy neon line art, Inter Black text with one gold phrase.
function clockT(c, x, y, r, hr, mn, col, w = 7, a = 1) { glT(c, circlePts(x, y, r, 90), col, w, a); for (let k = 0; k < 12; k++) { const an = k * TAU / 12, r0 = k % 3 ? r * .84 : r * .74; glT(c, [[x + Math.cos(an) * r0, y + Math.sin(an) * r0], [x + Math.cos(an) * r * .94, y + Math.sin(an) * r * .94]], col, k % 3 ? w * .45 : w * .8, a); }
  const ah = (hr % 12 + mn / 60) / 12 * TAU - Math.PI / 2, am = mn / 60 * TAU - Math.PI / 2; glT(c, [[x, y], [x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5]], '255,250,240', w * 1.1, a); glT(c, [[x, y], [x + Math.cos(am) * r * .78, y + Math.sin(am) * r * .78]], '255,250,240', w * .8, a); G(c, x, y, r * .12, '255,250,240', a); }
// oblique box: front face centre (x, y), width w, height h, depth offset (dx, dy)
function blockT(c, x, y, w, h, dx, dy, col, wd = 6, a = 1, slices = 0, sc = CY) { const F = [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], B = F.map(p => [p[0] + dx, p[1] + dy]);
  for (let k = 1; k < slices; k++) { const yy = y - h / 2 + k * h / slices; glT(c, [[x - w / 2, yy], [x + w / 2, yy], [x + w / 2 + dx, yy + dy], [x - w / 2 + dx, yy + dy], [x - w / 2, yy]], sc, wd * .4, a * .55); }
  glT(c, [...B, B[0]], col, wd * .7, a * .7); for (let k = 0; k < 4; k++) glT(c, [F[k], B[k]], col, wd * .7, a * .8); glT(c, [...F, F[0]], col, wd, a); }
function wline(x0, y0, y1, amp, n = 80, ph = 1) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([x0 + amp * Math.sin(u * 7 + ph), lerp(y0, y1, u)]); } return P; }

TH.ap_time_1 = { black: true, glows: [[960, 700, 820, '40,110,255', .2], [960, 820, 420, '255,150,40', .18]],
  art(c) { blockT(c, 900, 690, 520, 640, 170, -110, CY, 8, 1, 9, EB); const P = wline(960, 1010, 370, 60); glT(c, P, GD, 9, 1); G(c, 960, 700, 300, OR, .25);
    for (const k of [12, 30, 48, 66]) { G(c, P[k][0], P[k][1], 46, OR, .6); G(c, P[k][0], P[k][1], 14, '255,250,240', .95); } figure(c, P[80][0], P[80][1] + 6, 120, GD, { glow: 1.2 }); },
  text(c) { sans(c, [['THE PAST ', WT], ['NEVER LEFT?', ...AC]], 960, 235, 165); } };

TH.ap_time_2 = { black: true, glows: [[560, 640, 700, '40,110,255', .2], [1360, 640, 700, '255,50,170', .2]],
  art(c) { clockT(c, 560, 650, 270, 10, 10, CY, 10); clockT(c, 1360, 650, 270, 10, 22, MG, 10); G(c, 560, 650, 330, CY, .16); G(c, 1360, 650, 330, MG, .16);
    glT(c, [[910, 650], [1010, 650]], '255,70,60', 12, 1); glT(c, [[910, 690], [1010, 610]], '255,70,60', 8, 1); },
  text(c) { sans(c, [['CLOCKS ', WT], ['DISAGREE', ...AC]], 960, 235, 180); } };

TH.ap_time_3 = { black: true, glows: [[960, 700, 900, '40,110,255', .18], [1500, 520, 500, '160,80,255', .2]],
  art(c) { const O = [430, 760]; for (const [an, col] of [[-.2, GD], [.2, MG]]) { const E = [O[0] + Math.cos(an) * 1380, O[1] + Math.sin(an) * 1380]; glT(c, [O, E], col, 9, 1); G(c, E[0] - 200, O[1] + Math.sin(an) * 1180, 60, col, .7); }
    glT(c, [[180, 1000], [1740, 1000]], CY, 4, .6); figure(c, O[0] - 60, 1000, 230, GD, { glow: 1.1 }); figure(c, O[0] + 60, 1000, 230, MG, { glow: 1.1, top: '255,200,235' });
    glT(c, [[1580, 1000], [1580, 360]], VI, 5, .8); for (let arm = 0; arm < 2; arm++) { const P = []; for (let i = 0; i <= 50; i++) { const u = i / 50, an = arm * Math.PI + u * 3.4, rr = 18 + u * 120; P.push([1580 + Math.cos(an) * rr, 380 + Math.sin(an) * rr * .45]); } glT(c, P, VI, 5, .95); } G(c, 1580, 380, 50, '255,245,225', .8); },
  text(c) { sans(c, [['NO SHARED ', WT], ['NOW', ...AC]], 960, 235, 185); } };

TH.ap_time_4 = { black: true, glows: [[760, 640, 760, '255,150,40', .18], [1360, 640, 600, '160,80,255', .18]],
  art(c) { const L = [720, 650]; c.save(); c.translate(L[0], L[1]); c.rotate(-.06); rectT(c, 0, 0, 520, 640, GD, 8, 1); for (let k = 0; k < 9; k++) { const y = -230 + k * 56, R = rng(k + 3), P = []; for (let x = -200; x <= 200 - (k === 8 ? 180 : 0); x += 12) P.push([x, y + 9 * Math.sin(x * .09 + R() * 6) * R()]); glT(c, P, GD, 4, .75); } c.restore(); G(c, L[0], L[1], 380, OR, .2);
    clockT(c, 1360, 640, 190, 4, 50, VI, 9, .95); const R = rng(7); for (let k = 0; k < 26; k++) { const an = R() * TAU, d = 200 + R() * 170; G(c, 1360 + Math.cos(an) * d, 640 + Math.sin(an) * d * .9, 6 + R() * 8, VI, .7); }
    glT(c, quadPts([1000, 520], [1110, 440], [1180, 520], 20), '230,220,255', 4, .7); },
  text(c) { sans(c, [['A STUBBORN ', WT], ['ILLUSION', ...AC]], 960, 235, 170); } };

TH.ap_time_5 = { black: true, glows: [[960, 660, 900, '40,110,255', .2], [1560, 640, 400, '255,40,60', .18]],
  art(c) { solid(c, () => { c.font = '900 300px Inter'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.shadowColor = 'rgba(40,210,255,.95)'; c.shadowBlur = 60 * SCALE; c.fillStyle = 'rgb(200,240,255)'; c.fillText('ĤΨ = 0', 860, 780); c.shadowBlur = 0; c.fillText('ĤΨ = 0', 860, 780); });
    solid(c, () => { c.font = 'italic 900 260px Inter'; c.textAlign = 'center'; c.shadowColor = 'rgba(255,196,70,.9)'; c.shadowBlur = 40 * SCALE; c.fillStyle = 'rgba(255,196,70,.75)'; c.fillText('t', 1560, 760); }); crossT(c, 1560, 680, 120, '255,60,70', 24);
    glT(c, [[260, 860], [1460, 860]], CY, 4, .6); },
  text(c) { sans(c, [['WHERE DID ', WT], ['TIME', ...AC], [' GO?', WT]], 960, 235, 175); } };

TH.ap_time_6 = { black: true, glows: [[960, 700, 900, '255,150,40', .16], [960, 700, 700, '40,110,255', .14]],
  art(c) { const y = 690, fw = 300, fh = 220; glT(c, [[80, y - 160], [1840, y - 160]], CY, 6, .9); glT(c, [[80, y + 160], [1840, y + 160]], CY, 6, .9);
    for (let k = -3; k <= 3; k++) { const x = 960 + k * 340, hot = k === 0; rectT(c, x, y, fw, fh, hot ? GD : CY, hot ? 9 : 5, hot ? 1 : .8); for (const yy of [y - 135, y + 135]) for (let j = -2; j <= 2; j++) rectT(c, x + j * 58, yy, 22, 22, EB, 3, .7);
      const ages = [.55, .7, .85, 1, 1, 1, 1]; if (Math.abs(k) <= 3) figure(c, x, y + 95, 170 * ages[k + 3], hot ? GD : hsl(190 + (k + 3) * 12, 1, .62), { glow: hot ? 1.2 : .7, top: hot ? '255,240,200' : '220,245,255' }); }
    G(c, 960, y, 260, OR, .3); },
  text(c) { sans(c, [['YOUR LIFE, ', WT], ['ALL AT ONCE', ...AC]], 960, 235, 165); } };

TH.ap_time_7 = { black: true, glows: [[960, 680, 900, '160,80,255', .18], [700, 860, 400, '255,150,40', .2]],
  art(c) { const C0 = [960, 690], RX = 560, RY = 250; glT(c, circlePts(C0[0], C0[1], RX, 120, 0, TAU, RY), VI, 9, 1); for (let k = 0; k < 10; k++) { const an = k * TAU / 10, x = C0[0] + Math.cos(an) * RX, y = C0[1] + Math.sin(an) * RY, tip = an + Math.PI / 2;
      const T0 = [x + Math.cos(tip - .9) * 70, y + Math.sin(tip - .9) * 70 * .7]; glT(c, [[x, y], T0], CY, 4, .8); glT(c, [[x, y], [x + Math.cos(tip - .3) * 80, y + Math.sin(tip - .3) * 56]], CY, 4, .8); glT(c, [T0, [x + Math.cos(tip - .3) * 80, y + Math.sin(tip - .3) * 56]], CY, 4, .8); }
    const A = [C0[0] - RX * .5, C0[1] + RY * .87]; G(c, A[0], A[1] - 120, 260, OR, .35); figure(c, A[0] - 70, A[1] + 30, 230, GD, { glow: 1.2 }); figure(c, A[0] + 70, A[1] + 30, 190, '120,170,255', { glow: .9, top: '220,235,255' }); },
  text(c) { sans(c, [['MEET YOUR ', WT], ['PAST SELF?', ...AC]], 960, 235, 170); } };

TH.ap_time_8 = { black: true, glows: [[560, 680, 700, '40,110,255', .18], [1380, 660, 700, '255,50,170', .2]],
  art(c) { eyeT(c, 520, 670, 2.2, CY, GD, 9, { lx: 30 }); brainT(c, 1380, 640, 2.2, MG, 8); G(c, 1380, 640, 340, MG, .16);
    for (let k = 0; k < 7; k++) { const x = 820 + k * 70; G(c, x, 670 + 14 * Math.sin(k), 18, '255,245,225', .9 - k * .08); G(c, x, 670 + 14 * Math.sin(k), 46, GD, .5 - k * .05); }
    glT(c, [[780, 820], [1120, 820]], '255,255,255', 4, .7); glT(c, [[780, 800], [780, 840]], '255,255,255', 4, .7); glT(c, [[1120, 800], [1120, 840]], '255,255,255', 4, .7); },
  text(c) { sans(c, [['YOUR NOW IS ', WT], ['LATE', ...AC]], 960, 235, 180); } };

TH.ap_time_9 = { black: true, glows: [[700, 720, 700, '255,150,40', .2], [1360, 640, 700, '40,110,255', .16]],
  art(c) { const E = [620, 700], s = 2.6, d = 70; glT(c, cr([[E[0] - 44 * s - d, E[1] + 40 * s], [E[0] - 48 * s - d, E[1] - 20 * s], [E[0] - d, E[1] - 70 * s + 20], [E[0] - 15 * s - d, E[1] - 10 * s], [E[0] - 4 * s - d, E[1] + 20 * s], [E[0] - 30 * s - d, E[1] + 55 * s], [E[0] - 44 * s - d, E[1] + 40 * s]], 6), '255,250,240', 8, 1);
    glT(c, cr([[E[0] + 44 * s + d, E[1] + 40 * s], [E[0] + 48 * s + d, E[1] - 20 * s], [E[0] + d, E[1] - 70 * s + 20], [E[0] + 10 * s + d, E[1]], [E[0] + 4 * s + d, E[1] + 30 * s], [E[0] + 30 * s + d, E[1] + 55 * s], [E[0] + 44 * s + d, E[1] + 40 * s]], 6), '255,250,240', 8, 1);
    ball(c, E[0], E[1] + 200, 70, '#fff6d8', '#ffb020', '#6a2a00'); G(c, E[0], E[1] + 200, 200, OR, .4);
    glT(c, [[1020, 700], [1700, 700]], CY, 14, 1); glT(c, [[1600, 610], [1720, 700], [1600, 790]], CY, 14, 1); G(c, 1700, 700, 160, CY, .3); },
  text(c) { sans(c, [['WHY ONLY ', WT], ['FORWARD?', ...AC]], 960, 235, 180); } };

TH.ap_time_10 = { black: true, glows: [[960, 680, 900, '40,110,255', .2], [760, 680, 360, '255,150,40', .2]],
  art(c) { const C0 = [960, 680]; bubbleT(c, C0[0], C0[1], 330, CY, 9, 1, 77); for (let k = 0; k < 4; k++) glT(c, circlePts(C0[0], C0[1], 330, 90, 0, TAU, 70 + k * 80), CY, 2.4, .3);
    clockT(c, C0[0] - 150, C0[1], 90, 2, 40, GD, 7); G(c, C0[0] - 150, C0[1], 170, OR, .3); G(c, C0[0] + 150, C0[1], 46, MG, .8); glT(c, circlePts(C0[0] + 150, C0[1], 50, 40), MG, 6, 1);
    const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([C0[0] - 60 + u * 160, C0[1] + 18 * Math.sin(u * 18)]); } glT(c, P, VI, 4, .9);
    for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + .3; glT(c, [[C0[0] + Math.cos(an) * 360, C0[1] + Math.sin(an) * 360], [C0[0] + Math.cos(an) * 420, C0[1] + Math.sin(an) * 420]], '205,235,255', 5, .8); } },
  text(c) { sans(c, [['A FROZEN ', WT], ['UNIVERSE', ...AC]], 960, 235, 180); } };
