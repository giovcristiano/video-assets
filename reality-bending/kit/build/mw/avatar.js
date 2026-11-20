// PROFILE PICTURES for the channel "The Transurfer". Same grammar as the thumbnails: black ground, heavy glow lines, gold for "you".
// Each mark sits inside a circle of radius ~430 centred on (960, 540). The render script crops the centre 1080x1080 square
// (2160x2160 at 2x); YouTube then crops that square to a circle. Lines are much heavier than in the thumbnails because the
// picture is usually seen at 24-98 px. No words: the channel name always sits next to the picture.
const AVC = [960, 540];
const NOTEXT = () => {};
function spiralT(c, x, y, r, R, sq = .8, n = 80) { for (let arm = 0; arm < 3; arm++) for (let k = 0; k < n; k++) { const u = k / n, an = arm * TAU / 3 + u * 5.2, rr = r * (.07 + .93 * u); G(c, x + Math.cos(an) * rr * 1.08 + (R() - .5) * r * .08, y + Math.sin(an) * rr * sq + (R() - .5) * r * .08, r * (.022 + .042 * (1 - u)), arm === 0 ? GD : (arm === 1 ? OR : '255,235,190'), .8 * (1 - u * .6)); } }

// 1. WAVE RIDER: the literal one. A gold figure riding a wave of light.
TH.av_01 = { black: true, glows: [[960, 760, 760, '30,80,255', .24]],
  art(c) {
    const yw = x => 700 - 118 * Math.sin((x - 630) * .0052), top = []; for (let x = 300; x <= 1620; x += 12) top.push([x, yw(x)]);
    solid(c, () => { const g = c.createLinearGradient(0, 560, 0, 1060); g.addColorStop(0, 'rgba(40,200,255,.95)'); g.addColorStop(.3, 'rgba(36,96,255,.85)'); g.addColorStop(1, 'rgba(6,10,60,.9)'); c.fillStyle = g; c.beginPath(); c.moveTo(300, 1200); top.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(1620, 1200); c.closePath(); c.fill(); });
    [[70, 6, .5], [150, 4.5, .32], [240, 3.5, .2]].forEach(([d, w, a]) => glT(c, top.map(q => [q[0], q[1] + d]), '150,225,255', w, a));
    glT(c, top, CY, 15, 1);
    const fx = 1000, th = Math.atan(-.6136 * Math.cos((fx - 630) * .0052)), fy = yw(fx);
    const R = rng(4); for (let i = 0; i < 46; i++) { const x = fx - 120 - R() * 330, y = yw(x) - 12 - R() * 70 * (1 - (fx - x) / 520); G(c, x, y, 5 + R() * 9, R() < .5 ? GD : '190,240,255', .3 + .5 * R()); }
    G(c, fx, fy - 210, 460, OR, .36);
    c.save(); c.translate(fx, fy); c.rotate(th);
    solid(c, () => { c.shadowColor = 'rgba(255,196,70,.95)'; c.shadowBlur = 40 * SCALE; c.fillStyle = '#ffd98a'; c.beginPath(); c.ellipse(0, -8, 172, 17, 0, 0, TAU); c.fill(); });
    figure(c, 0, -22, 385, GD, { glow: 1 }); c.restore();
  }, text: NOTEXT };

// 2. THE WELL: the hero image of video 1. A gold figure standing in the dip it presses into a grid.
TH.av_02 = { black: true, glows: [[960, 760, 820, '30,70,255', .24], [960, 400, 700, '40,90,255', .1]],
  art(c) {
    const cy = 90, base = 330, f = 900, z0 = 900, depth = 360, sg = 240;
    const h = (x, z) => depth * Math.exp(-(x * x + z * z) / (2 * sg * sg)), P = (x, z) => { const zz = z + z0; return [960 + x * f / zz, cy + (base + h(x, z)) * f / zz]; };
    for (let z = 680; z >= -560; z -= 62) { const pts = []; for (let x = -1700; x <= 1700; x += 34) pts.push(P(x, z)); const n = (680 - z) / 1240; glT(c, pts, n < .45 ? EB : CY, 3 + 4 * n, .34 + .6 * n); }
    for (let x = -1612; x <= 1612; x += 62) { const pts = []; for (let z = 680; z >= -560; z -= 31) pts.push(P(x, z)); glT(c, pts, CY, 3.2, .36); }
    [345, 250, 165, 92].forEach((r, i) => { const pts = []; for (let k = 0; k <= 90; k++) { const a = k * TAU / 90; pts.push(P(Math.cos(a) * r, Math.sin(a) * r)); } glT(c, pts, i < 2 ? OR : GD, 6 + i * 2.6, .6 + i * .13); });
    const b = P(0, 0); G(c, 960, b[1] - 210, 540, OR, .34); G(c, 960, b[1] - 10, 320, GD, .28);
    figure(c, 960, b[1] - 4, 420, '255,184,48', { glow: .8, top: '255,226,150' });
  }, text: NOTEXT };

// 3. THE DOOR: a dark figure standing in a ring of gold light.
TH.av_03 = { black: true, glows: [[960, 540, 820, '255,120,30', .18]],
  art(c) {
    const [cx, cy] = AVC, R = 325;
    G(c, cx, cy, R * 2.3, OR, .42);
    solid(c, () => { const g = c.createRadialGradient(cx, cy + 30, 10, cx, cy, R); g.addColorStop(0, '#fff6d8'); g.addColorStop(.36, '#ffc94d'); g.addColorStop(.8, '#ff8a1f'); g.addColorStop(1, '#a84300'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill(); });
    glT(c, circlePts(cx, cy, R, 160), GD, 20, 1);
    glT(c, circlePts(cx, cy, R + 78, 160), CY, 6, .7);
    figure(c, cx, cy + R - 60, 430, GD, { dark: true, glow: 1.1 });
  }, text: NOTEXT };

// 4. THE MIRROR: a gold figure and its cyan reflection.
TH.av_04 = { black: true, glows: [[960, 540, 780, '40,90,255', .2]],
  art(c) {
    const [cx, cy] = AVC, hh = 350;
    G(c, cx, cy - 180, 440, OR, .34); G(c, cx, cy + 190, 440, CY, .2);
    c.save(); c.translate(0, 2 * cy); c.scale(1, -1); figure(c, cx, cy - 16, hh, CY, { a: .9, glow: .9, top: '205,246,255' }); c.restore();
    figure(c, cx, cy - 16, hh, GD, { glow: 1 });
    G(c, cx, cy, 430, CY, .12); glT(c, circlePts(cx, cy, 400, 150, 0, TAU, 66), '225,238,255', 10, 1);
  }, text: NOTEXT };

// 5. BETWEEN WORLDS: two overlapping worlds, a figure standing in the overlap.
TH.av_05 = { black: true, glows: [[790, 540, 620, '40,150,255', .16], [1130, 540, 620, '255,50,170', .14]],
  art(c) {
    const [cx, cy] = AVC, R = 262, d = 158;
    solid(c, () => { c.beginPath(); c.arc(cx - d, cy, R, 0, TAU); c.clip(); const g = c.createRadialGradient(cx, cy, 10, cx, cy, R * .9); g.addColorStop(0, 'rgba(255,238,180,1)'); g.addColorStop(.55, 'rgba(255,176,50,.95)'); g.addColorStop(1, 'rgba(255,120,30,.6)'); c.fillStyle = g; c.beginPath(); c.arc(cx + d, cy, R, 0, TAU); c.fill(); });
    G(c, cx, cy, 330, OR, .4);
    glT(c, circlePts(cx - d, cy, R, 160), CY, 16, 1); glT(c, circlePts(cx + d, cy, R, 160), MG, 16, 1);
    figure(c, cx, cy + 168, 336, GD, { dark: true, glow: 1 });
  }, text: NOTEXT };

// 6. THE MONOGRAM: a gold T in Cinzel, the title font of the videos, inside a ring.
TH.av_06 = { black: true, glows: [[960, 540, 820, '255,150,40', .18], [960, 540, 900, '40,70,255', .12]],
  art(c) {
    const [cx, cy] = AVC;
    G(c, cx, cy, 430, OR, .28); glT(c, circlePts(cx, cy, 408, 190), GD, 13, 1); glT(c, circlePts(cx, cy, 356, 190), CY, 4.5, .6);
    big(c, 'T', cx, cy + 208, 600, { align: 'center', ls: 0, wgt: 800, maxW: 900 });
  }, text: NOTEXT };

// 7. T-WAVE: a gold disc with a black T whose bar is a wave. The only inverted one: it stays a readable dot at 24 px.
TH.av_07 = { black: true, glows: [[960, 540, 900, '255,140,30', .22]],
  art(c) { const [cx, cy] = AVC, R = 440; solid(c, () => { const g = c.createRadialGradient(cx - 150, cy - 170, 20, cx, cy, R); g.addColorStop(0, '#fff0b8'); g.addColorStop(.4, '#ffc433'); g.addColorStop(.85, '#f08a12'); g.addColorStop(1, '#b85a00'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill(); }); },
  post(c) { const [cx] = AVC, yb = 338, lw = 122; c.save(); c.strokeStyle = '#060606'; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); for (let x = -255; x <= 255; x += 5) { const y = yb + 46 * Math.sin(x / 255 * Math.PI); x === -255 ? c.moveTo(cx + x, y) : c.lineTo(cx + x, y); } c.stroke();
    c.beginPath(); c.moveTo(cx, yb); c.lineTo(cx, 800); c.stroke(); c.restore(); },
  text: NOTEXT };

// 8. LANE JUMP: parallel life lines, and one gold line that changes lanes.
TH.av_08 = { black: true, glows: [[960, 540, 820, '40,80,255', .22]],
  art(c) {
    const [cx, cy] = AVC, g = 128;
    [-2, -1, 0, 1, 2].forEach((k, i) => glT(c, [[cx - 640, cy + k * g], [cx + 640, cy + k * g]], i % 2 ? EB : CY, 8, .5));
    const y0 = cy + g, y1 = cy - g, S = bez([cx - 190, y0], [cx - 30, y0], [cx + 10, y1], [cx + 170, y1], 50);
    glT(c, [[cx - 190, y0], [cx + 640, y0]], GD, 7, .22);
    glT(c, [[cx - 640, y0], ...S, [cx + 290, y1]], GD, 26, 1);
    G(c, cx + 290, y1, 330, OR, .5); orbT(c, cx + 290, y1, 46, GD);
  }, text: NOTEXT };

// 9. SIX AROUND ONE: many possible worlds, one of them lit.
TH.av_09 = { black: true, glows: [[960, 540, 820, '40,70,255', .24]],
  art(c) {
    const [cx, cy] = AVC, D = 258, r = 100;
    for (let k = 0; k < 6; k++) { const a = k * TAU / 6 - Math.PI / 2, x = cx + Math.cos(a) * D, y = cy + Math.sin(a) * D; G(c, x, y, r * 2.3, EB, .3); ball(c, x, y, r, '#a9c1ff', '#2a49c8', '#050a2c'); }
    G(c, cx, cy, 470, OR, .5); ball(c, cx, cy, r * 1.14, '#fff6cf', '#ffc433', '#c2640a'); glT(c, circlePts(cx, cy, r * 1.14 + 5, 100), GD, 7, .9);
  }, text: NOTEXT };

// 10. THE SEAL: the seven-ring emblem from the chapter cards, drawn heavy. (No triangles: two of them make a six-pointed star.)
TH.av_10 = { black: true, glows: [[960, 540, 820, '255,150,40', .16], [960, 540, 900, '40,70,255', .12]],
  art(c) {
    const [cx, cy] = AVC, R = 142;
    for (let k = 0; k < 7; k++) { const x = k ? cx + Math.cos(k * TAU / 6) * R : cx, y = k ? cy + Math.sin(k * TAU / 6) * R : cy; glT(c, circlePts(x, y, R, 110), GD, 9, .95); }
    glT(c, circlePts(cx, cy, R * 2, 170), GD, 14, 1); glT(c, circlePts(cx, cy, R * 2.62, 170), CY, 6, .8);
    for (let k = 0; k < 24; k++) { const a = k * TAU / 24; glT(c, [[cx + Math.cos(a) * R * 2.2, cy + Math.sin(a) * R * 2.2], [cx + Math.cos(a) * R * (k % 2 ? 2.34 : 2.44), cy + Math.sin(a) * R * (k % 2 ? 2.34 : 2.44)]], GD, 5, .8); }
    G(c, cx, cy, 300, OR, .32); orbT(c, cx, cy, 26, GD);
  }, text: NOTEXT };

// 11. THE RING: a black disc with a rim of bent light. Bending reality as one shape.
TH.av_11 = { black: true, glows: [[960, 540, 900, '255,140,30', .18]],
  art(c) {
    const [cx, cy] = AVC, R = 290, a0 = -.74, B = [cx + (R + 6) * Math.cos(a0), cy + (R + 6) * Math.sin(a0)];
    G(c, cx, cy, R * 2.2, OR, .5); G(c, B[0], B[1], R * 1.3, GD, .4);
    glT(c, circlePts(cx, cy, R + 6, 170), GD, 20, 1); glT(c, circlePts(cx, cy, R + 6, 60, a0 - .6, a0 + .6), '255,244,214', 26, 1);
    glT(c, circlePts(cx, cy, R + 92, 170), CY, 5, .55);
    rays(c, B[0], B[1], 70, 158, 8, GD, 6, .75); orbT(c, B[0], B[1], 44, '255,236,190');
  },
  post(c) { const [cx, cy] = AVC; c.save(); c.fillStyle = '#000'; c.beginPath(); c.arc(cx, cy, 284, 0, TAU); c.fill(); c.restore(); },
  text: NOTEXT };

// 12. THE TUNNEL: rings falling away toward a gold light.
TH.av_12 = { black: true, glows: [[960, 540, 900, '40,80,255', .24]],
  art(c) {
    const [cx, cy] = AVC;
    for (let k = 6; k >= 0; k--) { const r = 64 * Math.pow(1.35, k); glT(c, circlePts(cx + k * 9, cy - k * 7, r, 120), hsl(188 + k * 11, 1, .6), 6 + k * 2.3, .5 + k * .07); }
    G(c, cx, cy, 300, OR, .55); orbT(c, cx, cy, 36, GD); rays(c, cx, cy, 58, 104, 12, GD, 5, .85);
  }, text: NOTEXT };

// 13. THE PENDULUM: the Transurfing idea the channel started with.
TH.av_13 = { black: true, glows: [[1080, 640, 780, '150,30,200', .24]],
  art(c) {
    const P0 = [960, 140], L = 500, R0 = 150, at = a => [P0[0] + Math.sin(a) * L, P0[1] + Math.cos(a) * L], arc = []; for (let k = 0; k <= 40; k++) arc.push(at(-.62 + 1.24 * k / 40));
    glT(c, arc, VI, 4, .4);
    [[-.5, .22], [-.2, .42]].forEach(([a, al]) => { const q = at(a); glT(c, [P0, q], '215,215,255', 3, al); glT(c, circlePts(q[0], q[1], R0 - 8, 90), MG, 6, al + .1); });
    const S = at(.3); glT(c, [P0, [S[0] - Math.sin(.3) * R0, S[1] - Math.cos(.3) * R0]], '235,235,255', 8, .95);
    G(c, S[0], S[1], R0 * 2.4, MG, .42); ball(c, S[0], S[1], R0, '#ffc0ea', '#f2319f', '#3a0a66'); glT(c, circlePts(S[0], S[1], R0 + 4, 110), MG, 8, .95);
    orbT(c, P0[0], P0[1], 18, '235,235,255');
  }, text: NOTEXT };

// 14. THE EYE: an eye with a galaxy for an iris.
TH.av_14 = { black: true, glows: [[960, 540, 820, '40,120,255', .24]],
  art(c) {
    const [cx, cy] = AVC, S = 4.1; eyeT(c, cx, cy, S, CY, GD, 17, { noPupil: true });
    G(c, cx, cy, 250, OR, .4); spiralT(c, cx, cy, 108, rng(23), 1, 60); orbT(c, cx, cy, 24, GD);
  }, text: NOTEXT };

// 15. THE HEAD: a head in profile with a galaxy inside. The world is in here.
TH.av_15 = { black: true, glows: [[930, 460, 780, '255,150,40', .18]],
  art(c) {
    const HC = [925, 548], S = 2.55, GC = [HC[0] - 8, HC[1] - 122];
    G(c, GC[0], GC[1], 320, OR, .46); spiralT(c, GC[0], GC[1], 196, rng(23)); orbT(c, GC[0], GC[1], 23, GD);
    headT(c, HC[0], HC[1], S, CY, 15, 1);
  }, text: NOTEXT };
