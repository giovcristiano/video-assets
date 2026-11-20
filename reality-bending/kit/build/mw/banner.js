// CHANNEL BANNERS for "The Transurfer". The design space (1920x1080) is YouTube's 2560x1440 banner at 1.3333x.
//   TV shows the whole image.
//   Desktop shows the centre strip at full width: y 381-699.
//   Tablets show x 264-1656 of that strip, phones x 380-1540. The phone rectangle is the SAFE AREA.
// The name, the tagline and the main mark of every banner sit inside x 420-1500, y 400-685. Art may run to the edges.
// The locked profile picture is the Wave Rider (av_01), so every banner keeps its parts: black ground, blue-cyan light, one gold figure.
const BSAFE = { x0: 380, x1: 1540, y0: 381, y1: 699 };
const NAME = [['THE ', WT], ['TRANSURFER', ...AC]];
const sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
// "THE" small over "TRANSURFER" large, left-aligned. Returns the fitted size of the big word.
function bnStack(c, x, yThe, yName, sThe, sName, maxW) { const s = sans(c, [['TRANSURFER', ...AC]], x, yName, sName, { align: 'left', maxW }); sans(c, [['THE', WT]], x + 3, yThe, sThe * s / sName, { align: 'left', maxW }); return s; }
// a glow line whose brightness follows fade(x, y) of each piece
function glFade(c, pts, col, w, a, fade, step = 5) { c.save(); c.lineCap = 'butt'; for (let i = 0; i < pts.length - 1; i += step) { const seg = pts.slice(i, i + step + 1), m = seg[seg.length >> 1], f = fade(m[0], m[1]); if (f > .02) glT(c, seg, col, w, a * f); } c.restore(); }
// the small surfer: figure on a board, standing on the curve yw at x
function surfer(c, yw, fx, hh, glow = 1) { const fy = yw(fx), th = Math.atan((yw(fx + 1) - yw(fx - 1)) / 2); G(c, fx, fy - hh * .55, hh * 1.75, OR, .34 * glow); c.save(); c.translate(fx, fy); c.rotate(th);
  solid(c, () => { c.shadowColor = 'rgba(255,196,70,.95)'; c.shadowBlur = hh * .1 * SCALE; c.fillStyle = '#ffd98a'; c.beginPath(); c.ellipse(0, -hh * .022, hh * .45, hh * .045, 0, 0, TAU); c.fill(); });
  figure(c, 0, -hh * .06, hh, GD, { glow: 1 }); c.restore(); }

// 1. WAVE RIDER: the profile picture, opened out. The wave runs the full width and lifts under the surfer.
TH.bn_01 = { black: true, glows: [[1340, 860, 900, '30,80,255', .22]],
  art(c) {
    const yw = x => 676 - 118 * Math.exp(-Math.pow((x - 1345) / (x < 1345 ? 185 : 270), 2)) - 9 * Math.sin(x * .0075), top = []; for (let x = -20; x <= 1940; x += 8) top.push([x, yw(x)]);
    solid(c, () => { const g = c.createLinearGradient(0, 548, 0, 1080); g.addColorStop(0, 'rgba(40,200,255,.95)'); g.addColorStop(.2, 'rgba(36,96,255,.86)'); g.addColorStop(1, 'rgba(6,10,60,.9)'); c.fillStyle = g; c.beginPath(); c.moveTo(-20, 1100); top.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(1940, 1100); c.closePath(); c.fill(); });
    [[34, 3, .5], [78, 2.4, .32], [134, 2, .2], [204, 1.8, .14]].forEach(([d, w, a]) => glT(c, top.map(q => [q[0], q[1] + d]), '150,225,255', w, a));
    glT(c, top, CY, 7, 1);
    const fx = 1392, R = rng(4); for (let i = 0; i < 34; i++) { const x = fx - 50 - R() * 150, y = yw(x) - 5 - R() * 30 * (1 - (fx - x) / 230); G(c, x, y, 2.5 + R() * 4, R() < .5 ? GD : '190,240,255', .3 + .5 * R()); }
    surfer(c, yw, fx, 138);
  },
  text(c) { bnStack(c, 424, 480, 572, 50, 104, 700); tagline(c, 'Ideas that bend reality. (No, seriously.)', 428, 626, 40); } };

// 2. THE NAME ON A WAVE: the plain one. The name, one line of light under it, the surfer at the end.
TH.bn_02 = { black: true, glows: [[960, 720, 900, '30,80,255', .15]],
  art(c) {
    const yw = x => 620 + 13 * Math.sin((x - 250) * .0078), pts = []; for (let x = -20; x <= 1940; x += 8) pts.push([x, yw(x)]);
    glT(c, pts.map(q => [q[0], q[1] + 24]), EB, 2.6, .5); glT(c, pts.map(q => [q[0], q[1] + 46]), EB, 2, .25); glT(c, pts, CY, 6, 1);
    surfer(c, yw, 1450, 108);
  },
  text(c) { sans(c, NAME, 906, 562, 112, { maxW: 940 }); } };

// 3. LANE JUMP: life lines running the full width, and one gold line that changes lanes.
TH.bn_03 = { black: true, glows: [[1400, 540, 800, '40,80,255', .2]],
  art(c) {
    const L = [424, 452, 650, 680], y0 = 680, y1 = 424, S = bez([1150, y0], [1290, y0], [1270, y1], [1410, y1], 60);
    L.forEach((y, i) => glT(c, [[-20, y], [1940, y]], i % 2 ? EB : CY, 3.6, .55));
    glT(c, [[1150, y0], [1940, y0]], GD, 3, .22);
    glT(c, [[-20, y0], ...S, [1484, y1]], GD, 10, 1);
    G(c, 1484, y1, 170, OR, .5); orbT(c, 1484, y1, 17, GD);
  },
  text(c) { bnStack(c, 424, 490, 578, 48, 100, 690); tagline(c, 'Reality has more than one lane.', 428, 624, 40); } };

// 4. THE WELL: the image from video 1. A gold figure standing in the dip it presses into a grid.
TH.bn_04 = { black: true, glows: [[1300, 760, 800, '30,70,255', .22]],
  art(c) {
    const X0 = 1300, cy = 345, k = .5, base = 330, f = 900, z0 = 900, depth = 330, sg = 230;
    const h = (x, z) => depth * Math.exp(-(x * x + z * z) / (2 * sg * sg)), P = (x, z) => { const zz = z + z0; return [X0 + k * x * f / zz, cy + k * (base + h(x, z)) * f / zz]; }, fade = x => sm((x - 1080) / 190);
    for (let z = 680; z >= -760; z -= 60) { const pts = []; for (let x = -2600; x <= 2600; x += 40) pts.push(P(x, z)); const n = Math.min(1, (680 - z) / 1320); glFade(c, pts, n < .45 ? EB : CY, 1.6 + 2 * n, .34 + .56 * n, fade, 3); }
    for (let x = -2580; x <= 2580; x += 60) { const pts = []; for (let z = 680; z >= -760; z -= 30) pts.push(P(x, z)); glFade(c, pts, CY, 1.7, .34, fade, 4); }
    [345, 250, 165, 92].forEach((r, i) => { const pts = []; for (let j = 0; j <= 90; j++) { const a = j * TAU / 90; pts.push(P(Math.cos(a) * r, Math.sin(a) * r)); } glT(c, pts, i < 2 ? OR : GD, 2.6 + i * 1.1, .6 + i * .13); });
    const b = P(0, 0); G(c, X0, b[1] - 90, 250, OR, .34); G(c, X0, b[1] - 6, 150, GD, .28);
    figure(c, X0, b[1] - 2, 176, '255,184,48', { glow: .8, top: '255,226,150' });
  },
  text(c) { bnStack(c, 424, 486, 578, 50, 104, 640); tagline(c, 'Ideas that bend reality.', 428, 630, 42); } };

// 5. EVERY VERSION: one gold figure and its copies fading away to both edges.
TH.bn_05 = { black: true, glows: [[960, 780, 900, '70,50,220', .2]],
  art(c) {
    const base = 688;
    for (let k = 9; k >= 1; k--) for (const sd of [-1, 1]) { const hh = 172 * Math.pow(.935, k), x = 960 + sd * (k * 112 - k * k * 1.5); figure(c, x, base, hh, k % 2 ? EB : VI, { a: Math.max(.16, .92 - k * .085), glow: .7, top: k % 2 ? '170,200,255' : '215,180,255' }); }
    G(c, 960, base - 90, 300, OR, .42); figure(c, 960, base, 172, GD, { glow: 1.1 });
    glT(c, [[-20, base + 3], [1940, base + 3]], '120,150,255', 1.8, .35);
  },
  text(c) { sans(c, NAME, 960, 486, 100, { maxW: 1000 }); } };

// 6. THE RING: a black disc with a rim of bent light, and a streak of light through it.
TH.bn_06 = { black: true, glows: [[1345, 540, 760, '255,140,30', .16]],
  art(c) {
    const cx = 1350, cy = 540, R = 120, a0 = -2.3, B = [cx + (R + 4) * Math.cos(a0), cy + (R + 4) * Math.sin(a0)];
    const st = []; for (let x = 1100; x <= 1940; x += 20) st.push([x, cy]); glFade(c, st, '255,214,150', 2.4, .7, x => sm((x - 1100) / 110) * (1 - .55 * sm((x - 1560) / 380)), 2);
    G(c, cx, cy, R * 2.4, OR, .5); G(c, B[0], B[1], R * 1.2, GD, .4);
    glT(c, circlePts(cx, cy, R + 4, 150), GD, 10, 1); glT(c, circlePts(cx, cy, R + 4, 50, a0 - .6, a0 + .6), '255,244,214', 13, 1);
    glT(c, circlePts(cx, cy, R + 32, 150), CY, 2.4, .55);
    rays(c, B[0], B[1], 30, 66, 8, GD, 3, .75); orbT(c, B[0], B[1], 19, '255,236,190');
  },
  post(c) { c.save(); c.fillStyle = '#000'; c.beginPath(); c.arc(1350, 540, 117, 0, TAU); c.fill(); c.restore(); },
  text(c) { bnStack(c, 424, 486, 578, 50, 104, 690); tagline(c, 'Where reality bends.', 428, 630, 42); } };

// 7. MANY, THEN ONE: a tangle of possible waves on the left settling into a single gold line on the right.
TH.bn_07 = { black: true, glows: [[620, 640, 700, '60,60,255', .16], [1520, 640, 600, '255,150,40', .12]],
  art(c) {
    const y0 = 638, env = x => 44 * (1 - sm((x - 700) / 560));
    for (let j = 0; j < 9; j++) { const fr = .011 + j * .0019, ph = j * 1.7, pts = []; for (let x = -20; x <= 1290; x += 6) pts.push([x, y0 + env(x) * Math.sin(x * fr + ph)]); glT(c, pts, hsl(188 + j * 17, 1, .62), 2.4, .62); }
    const gl = []; for (let x = 1130; x <= 1940; x += 15) gl.push([x, y0]); glFade(c, gl, GD, 7, 1, x => sm((x - 1130) / 120), 2);
    G(c, 1262, y0, 150, OR, .5); orbT(c, 1262, y0, 14, GD);
  },
  text(c) { sans(c, NAME, 960, 498, 104, { maxW: 1000 }); tagline(c, 'Many possibilities. One reality.', 960, 556, 42, 'center'); } };

// 8. THE FORK: the line under the name splits, and splits again, and one path stays gold.
TH.bn_08 = { black: true, glows: [[1400, 566, 700, '60,60,255', .18]],
  art(c) {
    const O = [1120, 566], DX = [104, 98, 92, 86], DY = [62, 33, 18, 9], WD = [7.5, 6, 4.8, 3.6], gold = [1, -1, 1, 1], leaves = [];
    glT(c, [[-20, O[1]], O], GD, 8.5, 1);
    (function grow(q, d, on) { if (d === 4) { leaves.push([q, on]); return; } for (const s of [-1, 1]) { const e = [q[0] + DX[d], q[1] + s * DY[d]], g = on && s === gold[d]; glT(c, bez(q, [q[0] + DX[d] * .55, q[1]], [q[0] + DX[d] * .45, e[1]], e, 22), g ? GD : hsl(196 + 26 * d + 12 * s, 1, .62), WD[d] * (g ? 1.15 : 1), g ? 1 : .85); grow(e, d + 1, g); } })(O, 0, true);
    leaves.forEach(([q, on]) => { glT(c, [q, [1940, q[1]]], on ? GD : '110,150,255', on ? 3.2 : 1.6, on ? .8 : .3); orbT(c, q[0], q[1], on ? 10 : 4.5, on ? GD : '190,210,255', on ? 1 : .9); });
    orbT(c, O[0], O[1], 16, GD);
  },
  text(c) { bnStack(c, 424, 452, 540, 46, 98, 660); tagline(c, 'Every path already exists. Allegedly.', 428, 624, 41); } };

// 9. THE TITLE CARD: the look of the videos themselves. Deep space, thin gold lines, the name in Cinzel, "(no, seriously)" under it.
TH.bn_09 = { glows: [[960, 640, 560, WARM, .2], [300, 420, 620, '70,110,255', .2], [1640, 520, 560, '150,70,200', .16]],
  art(c) {
    const cy = 300, base = 120, f = 900, z0 = 900, depth = 200, sg = 230;
    const h = (x, z) => depth * Math.exp(-(x * x + z * z) / (2 * sg * sg)), P = (x, z) => { const zz = z + z0; return [960 + x * f / zz, cy + (base + h(x, z)) * f / zz]; };
    const quiet = (x, y) => 1 - .74 * sm((600 - Math.abs(x - 960)) / 130) * sm((135 - Math.abs(y - 522)) / 55);
    for (let z = 700; z >= -700; z -= 50) { const pts = []; for (let x = -3200; x <= 3200; x += 40) pts.push(P(x, z)); const n = (700 - z) / 1400; glFade(c, pts, GOLD, 1.3 + 1.2 * n, .22 + .4 * n, quiet, 2); }
    for (let x = -3150; x <= 3150; x += 70) { const pts = []; for (let z = 700; z >= -700; z -= 35) pts.push(P(x, z)); glFade(c, pts, ICE, 1.2, .2, quiet, 3); }
    const b = P(0, 0); G(c, b[0], b[1] - 6, 150, WARM, .5); orbT(c, b[0], b[1] - 6, 12, WARM);
  },
  text(c) { big(c, 'THE TRANSURFER', 960, 506, 86, { align: 'center', ls: 9, wgt: 800, maxW: 1040 }); tagline(c, '(no, seriously)', 960, 566, 52, 'center'); } };

// 10. THE MIRROR: the name and its reflection, a gold figure and its cyan double.
TH.bn_10 = { black: true, glows: [[960, 720, 900, '40,90,255', .2]],
  art(c) {
    const yh = 552, fx = 1462;
    glT(c, [[-20, yh], [1940, yh]], '225,238,255', 2.6, .9);
    [[40, 760, .26], [78, 560, .17], [118, 400, .11]].forEach(([d, w, a]) => glT(c, [[960 - w, yh + d], [960 + w, yh + d]], CY, 1.8, a));
    G(c, fx, yh - 60, 190, OR, .32);
    c.save(); c.translate(0, 2 * yh); c.scale(1, -1); figure(c, fx, yh - 5, 118, CY, { a: .7, glow: .8, top: '205,246,255' }); c.restore();
    figure(c, fx, yh - 5, 118, GD, { glow: 1 });
  },
  text(c) {
    const yh = 552, s = sans(c, NAME, 912, 536, 104, { maxW: 940 });
    const o = document.createElement('canvas'); o.width = c.canvas.width; o.height = c.canvas.height; const oc = o.getContext('2d'); oc.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    sans(oc, [['THE TRANSURFER', '#46d6ff']], 912, 536, s, { maxW: 4000 });
    oc.globalCompositeOperation = 'destination-in'; const g = oc.createLinearGradient(0, 536 - s * .78, 0, 540); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.62)'); oc.fillStyle = g; oc.fillRect(0, 0, W, H);
    c.save(); c.translate(0, 2 * yh); c.scale(1, -1); c.drawImage(o, 0, 0, W, H); c.restore();
  } };
