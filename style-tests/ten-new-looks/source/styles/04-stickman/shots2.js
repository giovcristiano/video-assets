// Shots 9-17
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---- 9: Strava, 31,000,000+ workouts ----
function s9(ctx, t) {
  const G = 940;
  cam(ctx, 960, 540, lerp(1, 1.05, tw(t, 27.94, 31.95, 'l')), 0, shake(t, 31.12, .3, 7));
  ground(ctx, G);
  const cnt = seg(t, 30.16, 31.08);
  phoneShape(ctx, 1380, 520, 440, 820, 0, { lw: 8, screen: (w, h) => {
    T(ctx, 'STRAVA', 0, -h / 2 + 52, 74, { col: RED });
    ink(ctx, [[-w / 2 + 20, -h / 2 + 100], [w / 2 - 20, -h / 2 + 100]], 4);
    const off = (t * 90 + EZ.io(cnt) * 2600) % 150;
    for (let i = 0; i < 6; i++) {
      const y = -h / 2 + 130 + i * 150 - off; if (y < -h / 2 + 100) continue;
      shape(ctx, rrectPts(-w / 2 + 22, y, w - 44, 128, 16), 4, PAPER, { seed: i });
      const ph = t * 12 + i;
      const rx = -w / 2 + 80, ry = y + 64;
      inkCircle(ctx, rx, ry - 32, 11, 3.5, { fill: PAPER });
      ink(ctx, [[rx, ry - 20], [rx + 4, ry + 8]], 3.5); ink(ctx, [[rx + 4, ry + 8], [rx + 4 + 14 * sin(ph), ry + 36]], 3.5); ink(ctx, [[rx + 4, ry + 8], [rx + 4 - 14 * sin(ph), ry + 36]], 3.5);
      ink(ctx, [[rx + 2, ry - 12], [rx + 2 + 14 * sin(ph + 1.6), ry + 6]], 3.5); ink(ctx, [[rx + 2, ry - 12], [rx + 2 - 14 * sin(ph + 1.6), ry + 6]], 3.5);
      ink(ctx, [[-w / 2 + 130, y + 40], [w / 2 - 60, y + 40]], 7, { taper: 0 });
      ink(ctx, [[-w / 2 + 130, y + 76], [-w / 2 + 130 + (w - 220) * (.4 + .4 * hash(i * 3.1)), y + 76]], 5, { taper: 0 });
    }
  } });
  // figure with magnifier
  const keys = [[27.94, { x: 640, gnd: G, gw: 1, fo: .45, look: .7, browA: .6, hb: 1 }], [29.1, {}], [29.32, { aR: 1.6, eR: .05, lean: .06, browY: .6 }, 'b'],
    [29.55, {}], [29.85, { tRw: 1, bR: -1, aR: 1.0, lean: .1, browY: 0, brow: -.2 }, 'io'], [30.16, {}],
    [31.0, { lean: -.12, eyeW: 1.5, mA: 1, mo: .5, brow: .5, browY: 1 }, 'io'], [31.12, { lean: -.22, dy: -16 }, 'o'], [31.35, { dy: 0 }, 'bo'], [31.95, {}]];
  const p = K(t, keys); const J0 = fk(p);
  const lens = [J0.head[0] + 90, J0.head[1] + 2];
  p.tRx = lens[0] - 40; p.tRy = lens[1] + 92;
  const mg = seg(t, 29.6, 29.85);
  fig(ctx, p, t, { seed: 11, front: (J, pp) => {
    if (mg <= 0) return;
    const L = [lerp(J.hR[0] + 40, lens[0], mg), lerp(J.hR[1] - 92, lens[1], mg)];
    ink(ctx, [J.hR, [L[0] - 32, L[1] + 66]], 9);
    ctx.save(); ctx.globalAlpha = .9; inkCircle(ctx, L[0], L[1], 58, 8, { fill: PAPER }); ctx.restore();
    // magnified eye
    const er = 13 * pp.eyeW; const bl = Math.max(pp.eyeC, H.blink(t, 11));
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(L[0] - 8, L[1] - 4, er, er * (1 - bl * .9), 0, 0, TAU); ctx.fill();
    ink(ctx, [[L[0] - 26, L[1] - 30 - pp.browY * 8], [L[0] + 8, L[1] - 34 - pp.browY * 10]], 5);
  } });
  if (t > 30.16) {
    const v = Math.floor(31000000 * EZ.o2(cnt) / 1000) * 1000;
    const ps = pop(t, 31.1, .3, 'bb');
    line2(ctx, [[fmt(v), INK], ['+', RED, ps]], 590, 215, 150, { s: pop(t, 30.16, .25) });
  }
  const wa = pop(t, 31.57, .35); if (wa > 0) T(ctx, 'WORKOUTS', 590, 370, 104, { s: wa, rot: -.02 });
}

// ---- 10/11: January graph, the cliff, QUITTER'S DAY ----
const CL = 2400;
function act(x) { return x < CL ? 360 + (x - 200) * .028 + 24 * noise(x / 95, 7) + 10 * noise(x / 33, 3) : 836 + 7 * noise(x / 80, 9); }
function graphFig(t) {
  const drop = 32.55, w0 = 33.25, w1 = 34.95, fall = 35.18, g = 4200;
  let x = 1650; if (t > w0) x = 1650 + 495 * (Math.min(t, w1) - w0);
  const gx = Math.min(x, CL - 8);
  const keys = [[32.0, { x: 1650, gnd: act(1650), gw: 1, fo: .4, hb: 1, browA: .5 }], [w0, {}], [w1, {}], [w1 + .1, { lookY: 1, neck: -.3, fo: .3, browA: 1, brow: .3 }, 'o'],
    [fall - .04, { lookY: 0, neck: 0, fo: 0, browY: 1, brow: .4, mA: 1, m: -.2 }, 'o'], [fall, {}], [fall + .25, { aR: 2.8, eR: .3, aL: -2.8, eL: -.3, lR: .5, kR: -.8, lL: -.4, kL: -.6, eyeW: 1.5, mA: 1, mo: .6, browY: 1.2 }, 'o']];
  const p = K(t, keys);
  p.x = x; p.gnd = act(gx);
  if (t > w0 && t < w1 + .02) gait(p, x * TAU / 330, 1);
  if (t > w1) { gait(p, w1 * 0 + (1650 + 495 * (w1 - w0)) * TAU / 330, 1 - seg(t, w1, w1 + .12)); }
  if (t < drop + .2) { const u = seg(t, drop, drop + .2); p.dy = -700 * (1 - u * u); p.sq = 1; }
  p.sq = 1 - .18 * bump(t, drop + .2, .04, .3);
  if (t > fall) {
    const d = t - fall; p.dy = .5 * g * d * d; p.aR += .3 * sin(t * 30); p.aL += .3 * sin(t * 30 + 1);
    const J0 = fk(p); const baseY = J0.y - p.dy; const h = Math.max(J0.fL[1], J0.fR[1]) - J0.y;
    const dl = Math.sqrt(2 * Math.max(1, 836 - baseY - h) / g);
    if (d > dl) { // feet hit, timber forward onto face
      const k = seg(d, dl, dl + .38); const th = -PI / 2 * EZ.bo(k);
      const q = K(0, [[0, { fo: .3, hb: 1, browA: 1, brow: .5, browY: 1, eyeW: 1.3, mA: 1, mo: .4, aR: 2.4, eR: .2, aL: -2.4, eL: -.2 }]]);
      Object.assign(q, { rot: th, gw: 0, x: x + 30 + 190 * sin(-th), y: Math.min(836 - 190 * cos(th), 836 - 13), lR: lerp(.3, 0, k), kR: lerp(-.4, -.7, k), lL: 0, kL: 0,
        aR: lerp(2.4, -.15, EZ.o(k)), aL: lerp(-2.4, .15, EZ.o(k)), eR: 0, eL: 0, mo: k > .5 ? 0 : .4, m: -.3, eyeW: 1.1 });
      q._land = fall + dl + .3; return q;
    }
    p._land = fall + dl + .3;
  }
  return p;
}
function s10(ctx, t) {
  const fall = 35.18;
  const p = graphFig(t); const landT = (p._land && t >= p._land) ? p._land : 99;
  const J0 = fk(p);
  // camera
  const wide = 1 - tw(t, 33.0, 33.55);
  let fcx = Math.min(J0.hip[0] + 120, 2700), fcy = lerp(380, 620, tw(t, fall, fall + .5, 'io'));
  const qd = tw(t, 36.0, 36.6); fcx = lerp(fcx, 2760, qd); fcy = lerp(fcy, 540, qd);
  const cx = lerp(fcx, 1800, wide), cy = lerp(fcy, 620, wide), z = lerp(lerp(1, .95, qd), .52, wide);
  cam(ctx, cx, cy, z, 0, addSh(shake(t, landT, .4, 16), shake(t, 37.3, .5, 22), shake(t, 37.84, .4, 16)));
  LW = lerp(1, 1.7, wide);
  // axes
  ink(ctx, [[200, 220], [200, 960], [3400, 960]], 6, { taper: .05, step: 30 });
  T(ctx, 'JAN 1', 200, 1015, 60, { f: HAND }); T(ctx, 'JAN 31', 3400, 1015, 60, { f: HAND });
  T(ctx, 'ACTIVITY', 130, 560, 64, { f: HAND, rot: -PI / 2 });
  const rv = tw(t, 31.95, 32.95, 'io'); const xe = 200 + rv * 3200;
  const pts = []; for (let x = 200; x <= Math.min(xe, CL - 6); x += 12) pts.push([x, act(x)]);
  if (pts.length > 1) ink(ctx, pts, 7, { taper: .05, step: 30, seed: 3 });
  if (xe > CL) { ink(ctx, partial([[CL - 6, act(CL - 6)], [CL + 4, 836]], seg(xe, CL, CL + 60)), 9, { col: RED, taper: .1 });
    const p2 = []; for (let x = CL + 4; x <= xe; x += 12) p2.push([x, act(x)]); if (p2.length > 1) ink(ctx, p2, 7, { taper: .05, step: 30 }); }
  // figure
  if (t > 32.55) fig(ctx, p, t, { seed: 12, front: J => {
    if (t > 37.85) { const k = tw(t, 37.85, 38.1, 'b'); }
  } , pre: pp => { if (t > 37.85 && pp.rot) { const k = tw(t, 37.85, 38.1, 'b'); pp.aR = lerp(pp.aR, -PI / 2 - .1, k); pp.eR = lerp(pp.eR, 0, k); } return pp; } });
  if (t > 37.85) { const J = fk(Object.assign({}, p, { aR: lerp(p.aR, -PI / 2 - .1, tw(t, 37.85, 38.1, 'b')), eR: 0 })); const h = J.hR;
    ink(ctx, [h, [h[0] + 4, h[1] - 120]], 5); const fw = sin(t * 10) * 8; const fp = [[h[0] + 4, h[1] - 120], [h[0] + 74, h[1] - 112 + fw], [h[0] + 70, h[1] - 72 + fw], [h[0] + 4, h[1] - 78]];
    shape(ctx, fp.concat([fp[0]]), 4.5, PAPER); }
  if (t > landT) { dust(ctx, J0.hip[0] - 60, 836, t, landT, 6, 1.1); }
  if (t > landT + .2 && t < 37.1) { for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; spark(ctx, J0.head[0] + cos(a) * 60, J0.head[1] - 60 + sin(a) * 16, 10, 1); } }
  LW = 1;
  // QUITTER'S DAY slams (world space)
  if (t > 36.9) {
    const q = EZ.bo(seg(t, 36.98, 37.3)); const d = EZ.bo(seg(t, 37.52, 37.84));
    T(ctx, "QUITTER'S", 2930, lerp(-500, 300, q), 200, { rot: -.03 });
    if (t > 37.5) T(ctx, 'DAY', 2950, lerp(-500, 535, d), 260, { col: RED, rot: .02 });
  }
}

// ---- 12: mid-January, year after year ----
const FLIPS = [41.15, 41.47, 41.85, 42.22];
function calPage(ctx, x, y, year, circ) {
  shape(ctx, rectPts(x - 380, y - 400, 760, 800), 6, PAPER, { seed: year });
  ink(ctx, [[x - 380, y - 270], [x + 380, y - 270]], 5);
  T(ctx, 'JANUARY', x - 350, y - 335, 92, { al: 'left' }); T(ctx, String(year), x + 345, y - 330, 74, { al: 'right', col: RED });
  for (let d = 1; d <= 31; d++) { const idx = d - 1 + 3, c = idx % 7, r = Math.floor(idx / 7); const cx = x - 350 + c * 100, cy = y - 250 + r * 120; ink(ctx, rectPts(cx, cy, 100, 120), 2.4, { taper: 0, wob: .3 }); T(ctx, String(d), cx + 24, cy + 26, 40, { f: HAND }); }
  if (circ > 0) ink(ctx, partial(calLoop(x, y), circ), 9, { col: RED, taper: .3 });
}
function calLoop(x, y) { const c = [x, y + 50]; const p = []; for (let i = 0; i <= 40; i++) { const a = -2.6 + i / 40 * (TAU + .5); const r = 1 + .06 * sin(a * 3); p.push([c[0] + cos(a) * 128 * r, c[1] + sin(a) * 78 * r]); } return p; }
function s12(ctx, t) {
  const G = 960, CX = 1310, CY = 500;
  cam(ctx, 1000, 520, lerp(1, 1.04, tw(t, 38.39, 42.84, 'l')));
  ground(ctx, G);
  let k = 0; for (const f of FLIPS) if (t >= f) k++;
  const years = [2019, 2020, 2021, 2022, 2023];
  const circ = tw(t, 39.65, 40.45, 's');
  // next page beneath, then current (maybe flipping)
  calPage(ctx, CX, CY, years[Math.min(4, k + 1)], 1);
  const cur = years[k]; const fl = FLIPS[k] !== undefined && t > FLIPS[k] - .0 ? 0 : 0;
  calPage(ctx, CX, CY, cur, k === 0 ? circ : 1);
  // flying previous pages
  FLIPS.forEach((f, i) => { const d = t - f; if (d > 0 && d < .7) { ctx.save(); ctx.translate(CX - 380 + 900 * d, CY - 400 - 500 * d + 1300 * d * d); ctx.rotate(.9 * d + .3 * d * d * 10); ctx.translate(380, 400); calPage(ctx, 0, 0, years[i], 1); ctx.restore(); } });
  // figure with giant marker
  const keys = [[38.39, { x: 900, gnd: G, gw: 1, sc: 1.35, fo: .45, look: .6, hb: 1, browA: .7, tRw: 0, bR: 1 }], [39.3, {}], [39.6, { tRw: 1, lean: .12 }, 'io'], [40.45, {}],
    [40.7, { lean: .04, fo: .1, look: 0, brow: 0 }, 'io'], [41.15, {}], [41.3, { look: .8, fo: .4 }, 'o'], [41.45, { look: 0, fo: 0, eyeC: .4, brow: .1, mA: 1, m: -.15 }, 'o'],
    [41.6, { look: .8, fo: .4, eyeC: 0 }, 'o'], [41.78, { look: 0, fo: 0, eyeC: .45 }, 'o'], [42.84, {}]];
  const p = K(t, keys); const J0 = fk(p);
  const Lm = 300;
  const loop = calLoop(CX, CY); const tip = t < 39.65 ? lerp2(loop[0], [loop[0][0] - 120, loop[0][1] + 40], 1 - seg(t, 39.2, 39.65)) : partial(loop, Math.max(.001, circ)).pop();
  const tipRest = [J0.sh[0] + 250, J0.sh[1] + 20];
  const tipNow = t > 40.45 ? lerp2(tip, tipRest, tw(t, 40.45, 40.8)) : tip;
  const d = [tipNow[0] - J0.sh[0], tipNow[1] - J0.sh[1]]; const dl = Math.hypot(d[0], d[1]);
  const hand = [tipNow[0] - d[0] / dl * Lm, tipNow[1] - d[1] / dl * Lm];
  p.tRx = hand[0]; p.tRy = hand[1]; p.tRw = 1;
  fig(ctx, p, t, { seed: 13, halo: 14, front: J => {
    const h = J.hR; const ux = (tipNow[0] - h[0]), uy = (tipNow[1] - h[1]); const ul = Math.hypot(ux, uy) || 1; const nx = -uy / ul, ny = ux / ul;
    const back = [h[0] - ux / ul * 40, h[1] - uy / ul * 40]; const front = [h[0] + ux / ul * (ul - 40), h[1] + uy / ul * (ul - 40)];
    const body = [[back[0] + nx * 18, back[1] + ny * 18], [front[0] + nx * 18, front[1] + ny * 18], [front[0] - nx * 18, front[1] - ny * 18], [back[0] - nx * 18, back[1] - ny * 18]];
    shape(ctx, body.concat([body[0]]), 5, PAPER);
    const tp = [[front[0] + nx * 14, front[1] + ny * 14], [tipNow[0], tipNow[1]], [front[0] - nx * 14, front[1] - ny * 14]]; shape(ctx, tp.concat([tp[0]]), 4.5, RED);
    ink(ctx, [[back[0] + ux / ul * 60 + nx * 18, back[1] + uy / ul * 60 + ny * 18], [back[0] + ux / ul * 60 - nx * 18, back[1] + uy / ul * 60 - ny * 18]], 4);
  } });
  const ma = pop(t, 40.57, .35);
  if (ma > 0) { T(ctx, 'MID-JANUARY', 460, 250, 88, { s: ma, rot: -.04 }); ink(ctx, partial(quadPts([150, 310], [460, 330], [770, 300]), seg(t, 40.65, 40.9)), 9, { col: RED, taper: .7 }); }
  if (k >= 1) T(ctx, 'year after year...', 460, 375, 60, { f: HAND, s: pop(t, 41.2, .3), rot: -.04 });
}
function lerp2(a, b, f) { return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; }

// ---- 13: why? ----
function s13(ctx, t) {
  const G = 900;
  cam(ctx, 960, 500, lerp(1.25, 1.42, tw(t, 42.84, 44.91, 'l')));
  ground(ctx, G);
  const keys = [[42.84, { x: 900, gnd: G, gw: 1, fo: .1, browA: 1, bq: 1, brow: .3, tRw: 1, bR: 1, mA: 1, m: -.2, neck: .15, hb: 1, lookY: -.6, look: .4 }], [44.0, {}],
    [44.25, { tRw: 0, aR: 1.0, eR: 1.65, aL: -1.0, eL: -1.65, neck: 0, bq: 0, browY: 1, brow: .6, m: 0, lookY: 0, look: 0, fo: 0, lR: .14, lL: -.14 }, 'b'], [44.91, {}]];
  const p = K(t, keys); const J0 = fk(p);
  p.tRx = J0.head[0] + 22 + sin(t * 28) * 9; p.tRy = J0.head[1] - 44 + cos(t * 28) * 5;
  const J = fig(ctx, p, t, { seed: 14 });
  const q1 = pop(t, 42.99, .45, 'bb'); if (q1 > 0) T(ctx, '?', J0.head[0] + 200, J0.head[1] - 170, 280, { s: q1, col: RED, rot: .15 * sin(t * 4) });
  const q2 = pop(t, 43.91, .4, 'bb'); if (q2 > 0) T(ctx, '?', J0.head[0] - 190, J0.head[1] - 120, 170, { s: q2, rot: -.2 + .1 * sin(t * 5) });
  const q3 = pop(t, 44.3, .4, 'bb'); if (q3 > 0) T(ctx, '?', J0.head[0] + 30, J0.head[1] - 260, 110, { s: q3, rot: .1 });
}

// ---- 14/15: start strong, quit on schedule, not lazy ----
const XQ = 1860;
function sprintX(t) { const t0 = 45.49; if (t < t0) return 300; const u = Math.min(t, 46.99) - t0; return 300 + (u < .4 ? 1500 * u * u : 240 + 1200 * (u - .4)); }
function sprintPose(t) {
  const G = 880, t0 = 45.49, tq = 46.99, esc = 50.55, land2 = 50.86;
  if (t < tq) {
    const x = sprintX(t);
    const crouch = { x: 300, gnd: G, gw: 1, fo: .6, hb: 1, browA: 1, brow: -.7, lean: 1.05, neck: .75, lR: .95, kR: -2.1, lL: -.25, kL: -1.25, tRw: 1, tLw: 1, bR: 1, bL: 1 };
    const p = K(t, [[44.91, crouch], [t0 - .02, {}], [t0 + .25, { tRw: 0, tLw: 0, lean: .25, neck: -.1, lR: 0, kR: 0, lL: 0, kL: 0, mA: 1, m: -.2 }, 'o']]);
    const J0 = fk(p); p.tRx = 300 + 120; p.tRy = G - 4; p.tLx = 300 + 95; p.tLy = G - 4;
    p.x = x; if (t > t0) gait(p, (x - 300) * TAU / 456, seg(t, t0, t0 + .2), 1);
    return p;
  }
  if (t < esc) {
    const k = seg(t, tq, tq + .4); const th = -PI / 2 * EZ.bo(k);
    const p = K(t, [[tq, { gnd: G, gw: 0, fo: .6, hb: 1, browA: 1, brow: -.3, lR: 0, kR: 0, lL: 0, kL: 0, aR: 0, eR: 0, aL: 0, eL: 0, mA: 0 }],
      [49.0, {}], [49.97, {}], [50.2, { aR: -PI / 2, eR: -.1, neck: .3, eyeW: 1 }, 'b'], [50.42, {}], [50.5, { lookY: -1, eyeW: 1.6, browY: 1, brow: .5 }, 'o']]);
    p.rot = th; p.x = XQ - 190 * sin(th); p.y = Math.min(G - 190 * cos(th), G - 13); p.kR = -.8 * EZ.o(seg(t, tq + .35, tq + .6)); p.lR = .25 * EZ.o(seg(t, tq + .35, tq + .6));
    if (t < tq + .1) { const f = seg(t, tq, tq + .1); }
    return p;
  }
  const p = K(t, [[esc, { x: XQ + 190, y: G - 13, rot: -PI / 2, gnd: G, gw: 0, fo: .6, hb: 1, aR: -PI / 2, eR: -.1, eyeW: 1.6, browA: 1, browY: 1, brow: .5 }],
    [land2, { x: XQ + 520, y: G - 160, rot: 0, gw: 1, aR: -.9, eR: .3, aL: .9, eL: .3, lR: .3, kR: -.5, lL: -.3, kL: -.4, flip: -1, fo: .5, eyeW: 1.4 }, 'o'],
    [51.05, { lR: .1, kR: 0, lL: -.1, kL: 0, aR: -.16, eR: .14, aL: .16, eL: -.14, eyeW: 1 }, 'io'], [51.3, { fo: 0, brow: 0, browY: .4, mA: 1, m: -.1 }, 'io']]);
  p.dy = -170 * sin(PI * seg(t, esc, land2));
  return p;
}
function s14(ctx, t) {
  const G = 880, tq = 46.99, hit = 50.89;
  const p = sprintPose(t); const J0 = fk(p);
  let cx = clamp(sprintX(t) + 260, 960, XQ + 300); const cz = tw(t, 49.6, 50.2); cx = lerp(cx, XQ + 380, cz);
  ctx.save(); speedLines(ctx, t, t > 45.6 && t < tq ? 1 : 0, 3); ctx.restore();
  cam(ctx, cx, 520, 1, 0, addSh(shake(t, tq + .32, .35, 14), shake(t, hit, .5, 24)));
  ground(ctx, G);
  // starting block
  shape(ctx, [[220, G], [300, G - 50], [330, G - 50], [330, G], [220, G]], 5, PAPER);
  T(ctx, 'START', 300, G + 50, 54, { f: HAND });
  // clock
  const ca = Math.max(0, tq - t);
  const ck = [XQ - 220, 250]; const cb = bump(t, tq, .05, .3);
  ctx.save(); ctx.translate(ck[0], ck[1] - 12 * cb); inkCircle(ctx, 0, 0, 88, 7, { fill: PAPER });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ink(ctx, [[sin(a) * 70, -cos(a) * 70], [sin(a) * 80, -cos(a) * 80]], 4); }
  const ma = -ca * 5.5; ink(ctx, [[0, 0], [sin(ma) * 66, -cos(ma) * 66]], 6, { col: t >= tq ? RED : INK }); const ha = ma / 12 + 1.2; ink(ctx, [[0, 0], [sin(ha) * 42, -cos(ha) * 42]], 7);
  ctx.restore();
  if (cb > 0) for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * .45; ink(ctx, [[ck[0] + cos(a) * 110, ck[1] + sin(a) * 110], [ck[0] + cos(a) * (130 + 40 * cb), ck[1] + sin(a) * (130 + 40 * cb)]], 5 * cb); }
  const sa = pop(t, 48.55, .35);
  if (sa > 0) { line2(ctx, [['ON SCHEDULE', INK]], XQ + 560, 230, 96, { s: sa, rot: -.03 }); check(ctx, XQ + 900, 215, 36, seg(t, 48.7, 48.95), RED, 11); }
  // stamp + LAZY
  if (t > 50.3) {
    let sy; if (t < 50.6) sy = lerp(-420, 120, EZ.o(seg(t, 50.3, 50.6))); else if (t < hit) sy = lerp(120, G, EZ.i(seg(t, 50.6, hit))); else sy = lerp(G, -500, EZ.i2(seg(t, 51.05, 51.4)));
    const sx = XQ + 150;
    if (t > hit) { T(ctx, 'LAZY', sx, G - 75, 170, { col: RED }); cross(ctx, sx, G - 75, 140, seg(t, 51.15, 51.45), INK, 14); }
    if (sy > -480) { shape(ctx, rrectPts(sx - 230, sy - 120, 460, 120, 14), 7, PAPER); fillP(ctx, rectPts(sx - 222, sy - 22, 444, 20), RED);
      ink(ctx, [[sx - 26, sy - 120], [sx - 26, sy - 300]], 6); ink(ctx, [[sx + 26, sy - 120], [sx + 26, sy - 300]], 6); inkCircle(ctx, sx, sy - 350, 62, 7, { fill: PAPER }); }
    if (t > hit) { const k = seg(t, hit, hit + .4); for (let i = 0; i < 10; i++) { const a = PI + i / 9 * PI; ink(ctx, [[sx + cos(a) * (250 + 100 * k), G + sin(a) * (30 + 80 * k)], [sx + cos(a) * (280 + 160 * k), G + sin(a) * (40 + 120 * k)]], 6 * (1 - k)); } }
  }
  fig(ctx, p, t, { seed: 15, idle: t > tq && t < 50.5 ? .3 : 1 });
  if (t > tq + .3 && t < 49.9) dust(ctx, XQ + 160, G, t, tq + .32, 6, 1.1);
}

// ---- 16: two forces ----
function ropePts(a, b, sag, f = 1) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag]; return partial(quadPts(a, m, b, 24), f); }
function tag(ctx, x, y, label, red, s = 1, rot = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  shape(ctx, rrectPts(-170, -75, 340, 150, 18), 7, red ? RED : PAPER); T(ctx, label, 0, 6, 110, { col: red ? PAPER : INK }); ctx.restore();
}
function forceKeys() {
  return [[51.53, { x: 960, gnd: 880, gw: 1, fo: .05, hb: 1, browA: 1, brow: 0, aR: 1.1, eR: 1.6, aL: -.2, eL: -.1 }], [52.49, {}],
    [52.75, { aR: -.5, eR: .3, aL: .5, eL: -.3, eyeW: 1.35, brow: .5, browY: .8, mA: 1, mo: .35 }, 'b'], [53.2, { eyeW: 1, mo: 0, m: 0, browY: 0 }],
    [55.12, {}], [55.45, { x: 590, lean: .5, lR: .55, kR: -.25, lL: .35, kL: -.35, aR: 2.1, eR: .3, aL: 1.7, eL: .5, eyeW: 1.5, mo: .6, brow: .7, fo: -.2 }, 'b'],
    [56.6, { x: 640, lean: .25, lR: .25, kR: -.1, lL: .15, kL: -.15, aR: 1.1, eR: .3, aL: .8, eL: .3, mo: .25 }, 'io'], [56.92, {}],
    [57.3, { x: 1320, lean: -.55, lR: -.55, kR: -.25, lL: -.38, kL: -.35, aR: -1.7, eR: -.4, aL: -2.1, eL: -.3, mo: .6, fo: .25 }, 'b'],
    // ride
    [58.25, { x: 1010, lean: 0, lR: .14, kR: 0, lL: -.14, kL: 0, aR: -.4, eR: .2, aL: .4, eL: -.2, mo: 0, m: 0, eyeW: 1, brow: -.2, fo: .1 }, 'io'],
    [58.8, { tRw: 1, tLw: 1, bR: -1, bL: -1, brow: -.7, mA: 1, m: .5, fo: .3 }, 'b'], [59.16, {}], [59.4, { lean: -.15, lR: .3, kR: -.5, lL: -.2, kL: -.5 }, 'io'],
    [59.55, { dy: -70, kR: -.9, kL: -.9 }, 'o'], [59.75, { dy: 0, gnd: 850, lean: -.38, lR: .4, kR: -.45, lL: -.28, kL: -.3, fo: .55, m: .9, wind: 1 }, 'bo'], [60.85, {}], [61.1, { lean: -.5 }, 'b'], [62.35, {}]];
}
function s16(ctx, t) {
  const G = 880;
  const p = K(t, forceKeys()); const J0 = fk(p);
  const zin = tw(t, 53.15, 53.62, 'io') * (1 - tw(t, 53.98, 54.4, 'io'));
  const ride = t > 59.7;
  const z = lerp(1.13, 3.0, zin) * (1 + .07 * bump(t, 60.85, .08, .6)), cx = lerp(960, J0.head[0], zin), cy = lerp(600, J0.head[1], zin);
  ctx.save(); speedLines(ctx, t, ride ? .6 + .4 * bump(t, 60.85, .1, 1) : 0, 9); ctx.restore();
  cam(ctx, cx, cy, z, ride ? -.015 : 0, addSh(shake(t, 55.15, .3, 8), shake(t, 56.95, .3, 10), ride ? [noise(t * 20, 4) * 3, noise(t * 20, 5) * 3] : [0, 0]));
  if (!ride) ground(ctx, G);
  else { const sc = (t - 59.7) * 1700 + 900 * EZ.o(seg(t, 60.85, 61.6)); ink(ctx, [[-2000, G], [4000, G]], 5, { taper: 0, step: 60 }); for (let i = 0; i < 12; i++) { const x = ((i * 330 - sc) % 3960 + 3960) % 3960 - 1000; ink(ctx, [[x, G + 30], [x + 120, G + 30]], 4); } }
  p.brain = pop(t, 53.45, .3) * (1 - tw(t, 54.25, 54.45));
  // anchors / tags
  const sw = tw(t, 59.16, 59.75, 'io');
  const st0 = [270, 620], qt0 = [1650, 620];
  const st = [lerp(st0[0], 1560, sw), lerp(st0[1], 380, sw) - 520 * sin(PI * sw)], qt = [lerp(qt0[0], 1600, sw), lerp(qt0[1], 630, sw)];
  const bob = ride ? [noise(t * 3, 1) * 20, noise(t * 3, 2) * 18] : [0, 0];
  st[0] += bob[0]; st[1] += bob[1]; qt[0] -= bob[1]; qt[1] += bob[0];
  const rp = tw(t, 52.49, 52.8, 'o');
  const hip = J0.hip;
  let hR = hip, hL = hip;
  if (t > 58.4) {
    const g = tw(t, 58.45, 58.8, 'io');
    const toward = (a, d) => { const v = [a[0] - hip[0], a[1] - hip[1]]; const l = Math.hypot(v[0], v[1]); return [hip[0] + v[0] / l * d, hip[1] + v[1] / l * d - 20]; };
    const gL = toward(st, 110), gR = toward(qt, 120);
    p.tLx = gL[0]; p.tLy = gL[1]; p.tRx = gR[0]; p.tRy = gR[1];
  }
  const Jt = fk(p);
  if (t > 58.8) { hL = Jt.hL; hR = Jt.hR; }
  const tL = clamp(1 - Math.abs(hip[0] - 590) / 400), tR = clamp(1 - Math.abs(hip[0] - 1320) / 400);
  if (t > 52.49) {
    const aS = [st[0] + 170, st[1]], aQ = [qt[0] - 170, qt[1]];
    const ss = (t > 59.16 ? 0 : 60 * (1 - tL)) , qs = t > 59.16 ? 0 : 60 * (1 - tR);
    const lA = [-400, 620], rA = [2400, 620];
    if (t < 54.2) ink(ctx, ropePts(lA, hL, 40, rp).reverse().length ? ropePts(lA, hL, 40, rp) : [], 5);
    else { ink(ctx, ropePts(aS, hL, ss), 5); ink(ctx, [[lA[0], st[1]], [st[0] - 170, st[1]]], 5); }
    if (t < 55.9) ink(ctx, ropePts(rA, hR, 40, rp), 5);
    else { ink(ctx, ropePts(aQ, hR, qs), 5); ink(ctx, [[qt[0] + 170, qt[1]], [rA[0], qt[1]]], 5); }
    // knot at hip
    if (t < 58.8) inkCircle(ctx, hip[0], hip[1] - 6, 12, 5, { fill: PAPER });
  }
  if (ride) { // skateboard
    const bx = J0.hip[0] + 10; const wr = (t * 30);
    ink(ctx, [[bx - 110, G - 34], [bx + 110, G - 34]], 8, { taper: 0 }); ink(ctx, [[bx - 110, G - 34], [bx - 135, G - 50]], 7); ink(ctx, [[bx + 110, G - 34], [bx + 135, G - 50]], 7);
    for (const s of [-1, 1]) { inkCircle(ctx, bx + s * 75, G - 14, 14, 5, { fill: PAPER }); ink(ctx, [[bx + s * 75, G - 14], [bx + s * 75 + cos(wr) * 12, G - 14 + sin(wr) * 12]], 3); }
  } else if (t > 59.3) { const u = tw(t, 59.3, 59.7, 'o'); const bx = lerp(-300, J0.hip[0] + 10, u); ink(ctx, [[bx - 110, G - 34], [bx + 110, G - 34]], 8, { taper: 0 }); for (const s of [-1, 1]) inkCircle(ctx, bx + s * 75, G - 14, 14, 5, { fill: PAPER }); }
  fig(ctx, p, t, { seed: 16 });
  tag(ctx, st[0], st[1], 'START', true, pop(t, 54.2, .35), (ride ? .05 * sin(t * 4) : 0));
  tag(ctx, qt[0], qt[1], 'QUIT', false, pop(t, 55.9, .35), (ride ? -.05 * sin(t * 4 + 1) : 0));
  if (t > 52.5 && t < 53.2) T(ctx, 'TWO FORCES', 960, 200, 120, { s: pop(t, 52.6, .3), rot: -.03 });
  if (t > 53.5 && t < 54.05) T(ctx, 'brain', J0.head[0] + 78, J0.head[1] - 58, 30, { f: HAND, rot: .1, s: pop(t, 53.6, .25) });
  if (t > 60.85) T(ctx, 'ADVANTAGE', 760, 200, 120, { s: pop(t, 60.85, .35), rot: -.04 });
}

// ---- 17: the force that gets you going ----
function s17(ctx, t) {
  const G = 880, go = 64.25;
  const wh = 1 - tw(t, 62.35, 62.62, 'o');
  const z = lerp(1.0, 1.2, tw(t, 62.6, 65.4, 'io'));
  ctx.save(); speedLines(ctx, t, wh, 11); ctx.restore();
  ctx.save();
  cam(ctx, lerp(980, 1080, tw(t, 62.6, 65.4)) + wh * 1400, lerp(540, 500, tw(t, 62.6, 65.4)), z, 0, shake(t, 62.63, .3, 8));
  ground(ctx, G);
  // big START arrow sign
  const sp = 1 + .25 * bump(t, 62.63, .06, .4);
  ctx.save(); ctx.translate(1180, 420); ctx.scale(sp, sp);
  ink(ctx, [[0, 125], [0, 460]], 9);
  const ar = [[-380, -110], [200, -110], [200, -175], [420, 0], [200, 175], [200, 110], [-380, 110], [-380, -110]];
  shape(ctx, ar, 8, RED); T(ctx, 'START', -40, 8, 190, { col: PAPER });
  ctx.restore();
  const keys = [[62.35, { x: 520, gnd: G, gw: 1, fo: .35, look: .6, aR: 1.9, eR: .1, browA: 1, browY: .6, brow: 0, mA: 1, m: .4, hb: 1 }], [63.4, {}],
    [63.65, { fo: 0, look: 0, aR: -.2, eR: .2, m: .2 }, 'io'], [63.83, {}], [64.15, { fo: .6, lean: .55, lR: .55, kR: -1.1, lL: -.5, kL: -.7, aR: -1.2, eR: .4, aL: 1.0, eL: .6, brow: -.6, m: .6, wind: 1 }, 'io']];
  const p = K(t, keys);
  if (t > go) { const u = seg(t, go, go + .22); p.x = lerp(520, 2900, EZ.i2(u)); gait(p, p.x * TAU / 456, 1, 1); }
  if (t < go + .25) fig(ctx, p, t, { seed: 17 });
  if (t > go) { const u = seg(t, go, go + .3); for (let i = 0; i < 5; i++) { const y = G - 120 - i * 50; ink(ctx, [[lerp(560, 1500, u), y], [Math.min(p.x, 2400), y]], 6 * (1 - seg(t, go + .2, go + .6)), { taper: .9 }); } dust(ctx, 520, G, t, go, 6, 1.3); }
  ctx.restore();
  // peek back in from right edge (screen space)
  if (t > 64.85) {
    const u = tw(t, 64.85, 65.1, 'o'); const hx = lerp(2040, 1810, u), hy = 470;
    ink(ctx, [[1925, hy + 170], [1862, hy + 140], [1850, hy + 160]], 11);
    const J = { head: [hx, hy], hA: -.35, s: 2.1, f: -1, r: 84 };
    inkCircle(ctx, hx, hy, 84, 13, { fill: PAPER });
    const fp = Object.assign({}, DEF, { fo: .5, look: .4, browA: 1, browY: 1, brow: .2, hb: 1, mA: 1, m: .2 });
    LW = 1.8; face(ctx, fp, J, t, 17); LW = 1;
    T(ctx, 'coming?', 1640, 300, 80, { f: HAND, s: pop(t, 65.05, .3), rot: -.06 });
  }
}
