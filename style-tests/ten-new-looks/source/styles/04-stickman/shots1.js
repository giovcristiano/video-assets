// Shots 0-8
function line2(ctx, parts, x, y, size, o = {}) { // [[text,col],...] centered
  ctx.font = `400 ${size}px ${o.f || MARK}`; const sp = size * .28;
  const ws = parts.map(p => ctx.measureText(p[0]).width); const tot = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); const s = o.s ?? 1; ctx.scale(s, s);
  let cx = -tot / 2; parts.forEach((p, i) => { const sc = p[2] ?? 1; if (sc > 0) T(ctx, p[0], cx + ws[i] / 2, 0, size, { col: p[1], s: sc, halo: o.halo, f: o.f }); cx += ws[i] + sp; });
  ctx.restore();
}
function drop(ctx, x, y, s) { fillP(ctx, [[x, y - s * 1.7], [x + s * .8, y], [x, y + s * .8], [x - s * .8, y]], INK); }
function firework(ctx, t, x, y, t0, t1, sc, col) {
  if (t > t0 && t < t1 + .03) { const u = tw(t, t0, t1, 'o'); const yy = lerp(y + 700, y, u); ink(ctx, [[x + sin(u * 9) * 6, yy + 110], [x, yy]], 4, { taper: .9 }); }
  const k = seg(t, t1, t1 + 1.3); if (k <= 0 || k >= 1) return;
  const e = EZ.o(k);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + .2; const r1 = lerp(20, 170, e) * sc, r2 = lerp(36, 250, e) * sc; const c = i % 2 ? col : INK; ink(ctx, [[x + cos(a) * r1, y + sin(a) * r1 + k * k * 50], [x + cos(a) * r2, y + sin(a) * r2 + k * k * 80]], 9 * (1 - k) * sc + .5, { col: c, taper: .6 }); }
}

// ---- 0: the oath ----
function s0(ctx, t) {
  const G = 830;
  let cx = lerp(930, 1010, tw(t, 0, 2.1)), cy = 540, z = lerp(1.22, 1.3, tw(t, 0, 2.1));
  const pan = tw(t, 2.17, 2.8); cx = lerp(cx, 760, pan); z = lerp(z, 1.0, pan); cy = lerp(cy, 540, pan);
  cam(ctx, cx, cy, z);
  ground(ctx, G);
  jan1(ctx, 1390, 430, t);
  crumple(ctx, 240, G - 38, 40, 11); crumple(ctx, 330, G - 34, 36, 12); crumple(ctx, 285, G - 104, 38, 13); crumple(ctx, 420, G - 29, 30, 14); crumple(ctx, 160, G - 30, 30, 15); crumple(ctx, 372, G - 92, 30, 16);
  const la = pop(t, 2.3, .35);
  if (la > 0) { T(ctx, 'previous promises', 300, G - 270, 66, { f: HAND, s: la, rot: -.05 }); arrow(ctx, [300, G - 225], [270, G - 190], [290, G - 150], 5, seg(t, 2.35, 2.6)); }
  const x = lerp(560, 800, glide(seg(t, 0, 1.0), .6));
  const p = K(t, [[0, { gw: 1, gnd: G, fo: .45, browA: .5 }], [1.05, {}], [1.26, { aR: -.6, eR: .5, lean: -.04, browA: 1, brow: -.3 }, 'io'],
    [1.52, { aR: 1.95, eR: 1.2, aL: .35, eL: 2.3, lean: .03, neck: .14, brow: -.4, eyeC: 1, mA: 1, m: -.1 }, 'b'], [2.17, {}],
    [2.42, { eyeC: 0, look: -1, fo: -.3, neck: 0, browY: .7, brow: .2 }, 'io']]);
  p.x = x; gait(p, x * TAU / 330, 1 - tw(t, .75, 1.05, 'o'));
  fig(ctx, p, t, { seed: 1 });
}

// ---- 1: new year new me ----
function s1(ctx, t) {
  const G = 900, X = 880;
  const pz = bump(t, 4.8, .06, .6);
  const z = lerp(1.5, 1.62, tw(t, 3.06, 5.87, 'l')) + .1 * pz;
  cam(ctx, 960, 530, z, 0, shake(t, 4.8, .5, 16));
  firework(ctx, t, 560, 330, 4.3, 4.8, 1, RED); firework(ctx, t, 1290, 260, 4.95, 5.25, .6, INK);
  const keys = [[3.06, { x: X, gnd: G, gw: 1, fo: .3, browA: 1, brow: -.2, hb: 0, bR: 1, bL: 1 }], [3.34, { tRw: 1, tLw: 1 }, 'o'], [3.75, { hb: 1 }, 'io'],
    [4.25, { brow: -.6 }, 'l'], [4.48, { tRw: 0, tLw: 0, aR: -.3, eR: 1.9, aL: -.4, eL: 1.0 }, 'io'],
    [4.72, { lR: .35, kR: -.75, lL: -.15, kL: -.6, lean: .14, neck: -.1, brow: -1, aR: -.6, eR: 2.3 }, 'io'],
    [4.9, { lR: .08, kR: 0, lL: -.12, kL: -.2, lean: -.05, neck: .2, aR: 3.0, eR: .05, aL: -.6, eL: .7, dy: -60, mA: 1, m: .7 }, 'o'], [5.18, { dy: 0, kL: 0, lL: -.08 }, 'bo'], [5.87, {}]];
  const p = K(t, keys); const J0 = fk(p);
  const jig = sin(t * 26) * 9 * seg(t, 3.4, 3.6) * (1 - seg(t, 4.15, 4.3));
  p.tRx = J0.head[0] - 26 + jig; p.tRy = J0.head[1] - 30; p.tLx = J0.head[0] - 44 - jig; p.tLy = J0.head[1] - 12 + jig * .5;
  p.wind = .3 + .5 * bump(t, 4.8, .1, .5);
  fig(ctx, p, t, { seed: 2 });
  const na = pop(t, 5.0, .4);
  if (na > 0) { T(ctx, 'NEW ME', 1335, 470, 130, { s: na, rot: -.06 }); arrow(ctx, [1225, 545], [1140, 620], [1010, 590], 6, seg(t, 5.05, 5.35)); }
}

// ---- 2: gym five days a week ----
function s2(ctx, t) {
  const G = 880, X = 650;
  const z = lerp(1.08, 1.18, tw(t, 5.87, 8.37, 'l'));
  cam(ctx, 960, 560, z, 0, shake(t, 7.19, .3, 8));
  ground(ctx, G);
  const reps = [6.2, 6.62, 7.0, 7.42, 7.75]; let c = 0; for (const r of reps) c = Math.max(c, bump(t, r - .07, .14, .3));
  const p = K(t, [[5.87, { x: X, gnd: G, gw: 1, fo: .4, browA: 1, brow: -.6, hb: 1, mA: 1, m: -.3, aL: -.15, eL: -.4 }]]);
  p.aR = .15 + c * .3; p.eR = .15 + c * 2.55; p.sq = 1 - .04 * c; p.lean = -.06 * c; p.eyeC = .3 + .55 * c; p.kR = -.14 * c; p.kL = -.14 * c; p.lR = .13; p.lL = -.13; p.neck = .08 * c;
  p.aL += .2 * c; p.lookY = -.3 * c;
  const J = fig(ctx, p, t, { seed: 3, front: J => dumbbell(ctx, J.hR[0], J.hR[1], J.faR) });
  reps.forEach((r, i) => { const k = seg(t, r, r + .8); if (k > 0 && k < 1) T(ctx, String(i + 1), J.hR[0] + 70 + i * 8, J.hR[1] - 50 - k * 100, 66, { f: HAND, a: 1 - k * k }); });
  reps.forEach((r, i) => { const k = t - r; if (k > 0 && k < .55) { const x = J.head[0] + (i % 2 ? 20 : -20) + k * 200 * (i % 2 ? 1 : -.7), y = J.head[1] - 30 - k * 320 + k * k * 1400; drop(ctx, x, y, 9); } });
  const a5 = pop(t, 7.19, .4, 'bb'), ad = pop(t, 7.45, .35);
  if (a5 > 0) T(ctx, '5', 1330, 310, 300, { s: a5, col: RED, rot: -.05 });
  if (ad > 0) T(ctx, 'DAYS A WEEK', 1330, 545, 100, { s: ad, rot: -.03 });
}

// ---- 3: no junk food ----
function s3(ctx, t) {
  const G = 870, X = 700;
  cam(ctx, 1000, 560, 1.1, 0, shake(t, 8.86, .35, 14));
  ground(ctx, G);
  const keys = [[8.37, { x: X, gnd: G, gw: 1, fo: .4, browA: 1, brow: -.5, hb: 1, look: .6 }], [8.62, { lR: -.55, kR: -.9, lean: .12, aR: .7, eR: .6, aL: -.5, eL: .4, brow: -.9 }, 'io'],
    [8.84, { lR: 1.85, kR: -.05, lL: -.2, kL: -.08, lean: -.4, aR: -1.4, eR: .3, aL: 1.3, eL: .5, mA: 1, m: -.4, look: .3 }, 'b'], [9.15, {}],
    [9.5, { lR: .07, kR: 0, lL: -.07, kL: 0, lean: 0, aR: -.16, eR: .14, aL: .16, eL: -.14, fo: .15, look: .4, brow: .1, browY: .5, mA: 1, m: .25 }, 'io']];
  const p = K(t, keys); fig(ctx, p, t, { seed: 4 });
  const C = fk(K(8.86, keys)).fR;
  let bx, by, ba;
  if (t < 8.86) { const u = seg(t, 8.37, 8.86); bx = lerp(2150, C[0] + 50, u); by = lerp(420, C[1] - 15, u) - 170 * sin(PI * u); ba = -u * 2.5; }
  else { const d = t - 8.86; bx = C[0] + 50 + 2300 * d; by = C[1] - 15 - 1700 * d + 1500 * d * d; ba = -2.5 + 17 * d; }
  burger(ctx, bx, by, ba, 1);
  const hk = seg(t, 8.84, 9.05);
  if (hk > 0 && hk < 1) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ink(ctx, [[C[0] + 50 + cos(a) * (40 + 60 * hk), C[1] + sin(a) * (40 + 60 * hk)], [C[0] + 50 + cos(a) * (70 + 90 * hk), C[1] + sin(a) * (70 + 90 * hk)]], 7 * (1 - hk), { col: i % 2 ? RED : INK }); }
  const a1 = pop(t, 8.4, .3), a2 = pop(t, 8.84, .3);
  line2(ctx, [['NO', RED, a1], ['JUNK', INK, a2], ['FOOD', INK, pop(t, 9.07, .3)]], 960, 215, 130, { rot: -.03 });
}

// ---- 4: scrolling until 2:00 ----
function s4(ctx, t) {
  let cx = lerp(900, 770, tw(t, 9.67, 11.4)), z = lerp(1.0, 1.12, tw(t, 9.67, 11.4)), cy = 520;
  const cl = tw(t, 11.5, 11.72) * (1 - tw(t, 12.0, 12.3)); cx = lerp(cx, 640, cl); z = lerp(z, 1.2, cl);
  cam(ctx, cx, cy, z, 0, shake(t, 11.6, .3, 9));
  ground(ctx, 830);
  windowFrame(ctx, 1480, 130, 280, 270, true, t);
  bed(ctx); nightstand(ctx);
  const times = [[9.67, '11:58'], [10.25, '12:41'], [10.8, '1:17'], [11.6, '2:00']];
  let k = 0; for (let i = 0; i < times.length; i++) if (t >= times[i][0]) k = i;
  const cp = 1 + .22 * bump(t, times[k][0], .05, .25) * (k === 3 ? 2 : 1);
  ctx.save(); ctx.translate(345, 582); ctx.scale(cp, cp); ctx.rotate(k === 3 ? .06 * sin(t * 40) * (1 - seg(t, 11.6, 12)) : 0);
  shape(ctx, rrectPts(-105, -52, 210, 104, 14), 6, PAPER); T(ctx, times[k][1], 0, 4, 84, { col: k === 3 ? RED : INK }); ctx.restore();
  // phone path
  const rel = 12.33;
  const jig = sin(t * 9) * 3;
  let ph;
  if (t < 12.11) ph = [705, 468 + jig];
  else if (t < rel) { const u = seg(t, 12.11, rel); ph = u < .5 ? [lerp(705, 640, EZ.io(u * 2)), lerp(468, 400, EZ.io(u * 2))] : [lerp(640, 860, EZ.i(u * 2 - 1)), lerp(400, 380, EZ.i(u * 2 - 1))]; }
  else { const d = t - rel; ph = [860 + 2100 * d, 380 - 1000 * d + 1600 * d * d]; }
  const pa = t < rel ? -.0 + (t > 12.11 ? -.6 * seg(t, 12.11, rel) : 0) : -.6 + 15 * (t - rel);
  // light wedge
  if (t < 12.2) { ctx.save(); ctx.globalAlpha = .1 * (1 - seg(t, 12.11, 12.2)); fillP(ctx, [[ph[0] - 34, ph[1] + 40], [ph[0] + 34, ph[1] + 40], [760, 640], [640, 640]], INK); ctx.restore(); }
  const p = K(t, [[9.67, { x: 880, y: 612, rot: PI / 2, fo: 0, eyeW: 1.3, bags: 1, browA: .8, brow: .4, tRw: 1, tLw: 1, bR: 1, bL: 1, aR: .1, eR: 0, aL: .1, eL: 0 }],
    [11.6, { eyeW: 1.75 }, 'o'], [12.11, {}], [12.2, { tLw: 0 }, 'io'], [rel, { tRw: 1 }], [rel + .25, { tRw: 0, eyeW: 1.4 }, 'io'], [12.9, { brow: .7, eyeW: 1.25 }, 'io']]);
  p.tRx = ph[0] + 18; p.tRy = ph[1] + 48; p.tLx = ph[0] - 22; p.tLy = ph[1] + 48;
  p.lookY = -1;
  fig(ctx, p, t, { seed: 5, idle: .4, mid: () => {} });
  // blanket
  const bl = [[840, 602], [900, 586], [960, 572], [1000, 580], [1040, 568], [1080, 590], [1200, 598], [1445, 600], [1445, 748], [840, 748]];
  shape(ctx, bl.concat([bl[0]]), 6, PAPER, { seed: 21 });
  ink(ctx, [[1000, 640], [1080, 700]], 3); ink(ctx, [[1200, 650], [1260, 720]], 3);
  if (t < rel + 1.2) phoneShape(ctx, ph[0], ph[1], 74, 130, pa, { screen: (w, h) => {
    const off = (t * 140) % 40; ctx.fillStyle = INK;
    for (let i = -1; i < 5; i++) { const y = -h / 2 + 20 + i * 40 - off; ctx.fillRect(-w / 2 + 6, y, w - 12, 6); ctx.fillRect(-w / 2 + 6, y + 12, (w - 12) * .6, 5); }
    if (t > 11.6) { ctx.fillStyle = PAPER; ctx.fillRect(-w / 2, -h / 2, w, 28); T(ctx, '2:00', 0, -h / 2 + 14, 24, { f: HAND, col: RED }); }
  } });
  if (t > 12.85) T(ctx, '*crash*', 1700, 470, 70, { f: HAND, s: pop(t, 12.85, .3), rot: .12 });
}

// ---- 5: first week works ----
function s5(ctx, t) {
  const G = 880;
  const fx = lerp(100, 1430, glide(seg(t, 13.06, 15.02), .22));
  const cx = lerp(860, 1010, seg(fx, 100, 1430)); const z = lerp(1.0, 1.05, tw(t, 13.06, 15.84, 'l')) + .05 * tw(t, 15.09, 15.5);
  cam(ctx, cx, 520, z);
  ground(ctx, G);
  T(ctx, 'WEEK 1', 330, 95, 104, { al: 'left', rot: -.02 });
  for (let i = 0; i < 7; i++) { const bx = 330 + i * 180; shape(ctx, rectPts(bx, 160, 170, 170), 5, PAPER, { seed: i }); T(ctx, String(i + 1), bx + 28, 194, 50, { f: HAND }); check(ctx, bx + 78, 260, 40, seg(fx, bx + 20, bx + 120)); }
  plant(ctx, 1770, G, t, 0);
  const p = K(t, [[13.06, { gnd: G, gw: 1, fo: .45, hb: 1, browA: 1, brow: -.3, mA: 1, m: .35 }], [15.05, {}],
    [15.32, { fo: .05, aR: 1.25, eR: 1.55, mA: 1, m: .9, brow: .1, browY: .6, look: 0 }, 'b']]);
  p.x = fx; gait(p, fx * TAU / 396, 1 - tw(t, 14.85, 15.1, 'o'), .1);
  fig(ctx, p, t, { seed: 6, front: J => { if (t > 15.15) { const k = pop(t, 15.15, .25); ink(ctx, [J.hR, [J.hR[0] - 4, J.hR[1] - 26 * k]], 7); } } });
  if (t > 15.09) T(ctx, 'it works.', 1430, 160, 66, { f: HAND, s: pop(t, 15.09, .3), rot: .05 });
}

// ---- 6a: up early ----
function alarm(ctx, x, y, t, ring) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(.12 * sin(t * 70) * ring); ctx.translate(ring * 3 * sin(t * 55), 0);
  ink(ctx, [[-30, 40], [-42, 62]], 6); ink(ctx, [[30, 40], [42, 62]], 6);
  inkCircle(ctx, -32, -44, 18, 5, { fill: INK }); inkCircle(ctx, 32, -44, 18, 5, { fill: INK });
  inkCircle(ctx, 0, 0, 52, 6, { fill: PAPER });
  ink(ctx, [[0, 0], [0, -32]], 5); ink(ctx, [[0, 0], [22, 8]], 5);
  ctx.restore();
  if (ring > 0) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 80 + i * 26 + 6 * sin(t * 30); ink(ctx, circPts(x, y, r, r, 8, s > 0 ? -.5 : PI - .5, s > 0 ? .5 : PI + .5), 4); }
}
function s6a(ctx, t) {
  const up = 16.28;
  cam(ctx, 880, 520, 1.04, 0, shake(t, up, .3, 10));
  ground(ctx, 830);
  // sunrise in window
  ctx.save(); ctx.beginPath(); ctx.rect(1480, 130, 280, 270); ctx.clip();
  const sy = lerp(450, 300, tw(t, 15.84, 17.2, 'o'));
  inkCircle(ctx, 1620, sy, 55, 6, { fill: PAPER });
  for (let i = 0; i < 9; i++) { const a = PI + i / 8 * PI; ink(ctx, [[1620 + cos(a) * 75, sy + sin(a) * 75], [1620 + cos(a) * 105, sy + sin(a) * 105]], 5); }
  ctx.restore();
  windowFrame(ctx, 1480, 130, 280, 270, false, t);
  bed(ctx); nightstand(ctx);
  alarm(ctx, 345, 565, t, t < up + .05 ? 1 : 0);
  const p = K(t, [[15.84, { x: 880, y: 612, rot: PI / 2, fo: 0, eyeC: 1, hb: 0, aR: .1, eR: 0, aL: .05, eL: 0 }], [16.1, { eyeC: 0, eyeW: 1.5, browA: 1, browY: 1 }, 'o'], [up, {}],
    [up + .3, { x: 980, y: 480, rot: 0, gw: 1, gnd: 640, eyeW: 1.2, fo: .1, aR: .25, aL: -.25 }, 'b'],
    [up + .62, { aR: 2.75, eR: .2, aL: -2.75, eL: -.2, mA: 1, mo: .5, hap: 1, lR: .15, lL: -.15, neck: .15 }, 'b'], [17.0, { mo: 0, m: .9 }], [17.25, {}]]);
  fig(ctx, p, t, { seed: 7 });
  // blanket flies off
  let bx = 0, by = 0, ba = 0; if (t > up) { const d = t - up; bx = 900 * d; by = -1300 * d + 2600 * d * d; ba = 3 * d; }
  if (by < 400) { ctx.save(); ctx.translate(1140 + bx, 660 + by); ctx.rotate(ba);
    const bl = [[-300, -58], [-240, -74], [-180, -88], [-140, -80], [-100, -92], [-60, -70], [60, -62], [305, -60], [305, 88], [-300, 88]];
    shape(ctx, bl.concat([bl[0]]), 6, PAPER, { seed: 21 }); ctx.restore(); }
  if (t > up) T(ctx, 'UP EARLY', 640, 250, 110, { s: pop(t, up + .05, .35), rot: -.03 });
}

// ---- 6b: eating clean ----
function s6b(ctx, t) {
  const G = 900; cam(ctx, 960, 470, 1.45);
  const bites = [17.48, 17.86, 18.24];
  const p = K(t, [[17.25, { x: 860, gnd: G, gw: 1, fo: .45, hb: 1, hap: 1, mA: 1, m: .5, tRw: 1, tLw: 1, bR: -1, bL: -1, neck: -.05 }]]);
  const J0 = fk(p);
  const bowl = [J0.sh[0] + 105, J0.sh[1] + 75];
  let lift = 0; for (const b of bites) lift = Math.max(lift, bump(t, b - .2, .2, .22));
  const mouth = [J0.head[0] + 22, J0.head[1] + 16];
  const fork = [lerp(bowl[0] + 20, mouth[0] + 16, lift), lerp(bowl[1] - 30, mouth[1] + 4, lift)];
  p.tRx = fork[0]; p.tRy = fork[1] + 40; p.tLx = bowl[0] - 25; p.tLy = bowl[1] + 30;
  p.mo = lift > .75 ? (lift - .75) * 3 : 0; p.neck += -.06 * lift;
  if (t > bites[0] + .1) p.m = .5 + .3 * sin(t * 30);
  fig(ctx, p, t, { seed: 8, front: J => {
    const h = J.hR; ink(ctx, [h, [h[0] + 4, h[1] - 42]], 4.5);
    for (const dx of [-5, 0, 5]) ink(ctx, [[h[0] + 4 + dx, h[1] - 42], [h[0] + 4 + dx, h[1] - 54]], 2.4);
    if (lift > .05 && lift < .95) { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(h[0] + 4, h[1] - 52, 11, 6, .5, 0, TAU); ctx.fill(); }
    const b = bowl; shape(ctx, circPts(b[0], b[1] - 8, 72, 50, 20, 0, PI).concat([[b[0] + 72, b[1] - 8]]), 6, PAPER);
    for (let i = 0; i < 5; i++) { const lx = b[0] - 50 + i * 25; ink(ctx, quadPts([lx, b[1] - 8], [lx + 8, b[1] - 40 - (i % 2) * 10], [lx + 22, b[1] - 10]), 4); }
    inkCircle(ctx, b[0] + 20, b[1] - 22, 11, 4, { fill: RED });
  } });
  const ca = pop(t, 17.79, .35);
  if (ca > 0) { T(ctx, 'CLEAN', 1290, 300, 150, { s: ca, rot: .04 }); for (let i = 0; i < 3; i++) spark(ctx, 1090 + i * 210, 200 + (i % 2) * 210, 16 * (1 + .3 * sin(t * 8 + i)), ca); }
}

// ---- 6c + 7: unstoppable... falls apart ----
const UNS = 'UNSTOPPABLE';
const DROPT = [24.98, 24.98, 22.75, 24.98, 23.3, 24.98, 24.98, 24.98, 21.95, 23.75, 21.25];
const DROPR = [1.3, -.4, 1.57, -1.2, .4, 1.57, -.2, .9, -1.57, .5, 1.1];
function heroKeys() {
  return [[18.55, { gnd: 830, gw: 1, fo: .5, hb: 1, browA: 1, brow: -.5, mA: 1, m: .3, cape: 1, capeA: -1.65, capeF: 14 }],
    [19.02, {}], [19.12, { lR: .7, kR: -1.4, lL: -.5, kL: -.9, aR: 2.3, eR: .4, aL: 1.6, eL: .3, lean: .2 }, 'o'],
    [19.32, { lR: .26, kR: 0, lL: -.26, kL: 0, lean: -.04, neck: .12, fo: .05, mA: 1, m: .6, browA: 1, brow: -.5, tRw: 1, tLw: 1, bR: 1, bL: -1, capeA: -1.95, capeF: 6, aR: .6, aL: -.6 }, 'o'],
    [21.0, {}], [21.9, { tRw: 0, tLw: 0, aR: .12, eR: .1, aL: -.12, eL: -.1, m: -.05, brow: .3, capeA: -.9 }, 'io'],
    [24.5, { lean: .26, neck: -.5, lR: .12, kR: -.28, lL: -.12, kL: -.3, eyeC: .45, brow: .9, m: -.35, capeA: -.3, fo: .2 }, 's']];
}
function heroPose(t) {
  const land = 19.32;
  const p = K(t, heroKeys());
  let x;
  if (t < 19.02) { x = lerp(80, 820, seg(t, 18.55, 19.02)); gait(p, x * TAU / 456, 1, 1); }
  else if (t < land) { const u = seg(t, 19.02, land); x = lerp(820, 960, u); p.dy = -150 * sin(PI * u); }
  else x = 960;
  p.x = x;
  p.sq = 1 - .2 * bump(t, land, .04, .35);
  { const J0 = fk(p); p.tRx = J0.hip[0] + 36; p.tRy = J0.hip[1] - 12; p.tLx = J0.hip[0] - 36; p.tLy = J0.hip[1] - 12; }
  return p;
}
function s7(ctx, t) {
  const G = 830, land = 19.32, brk = 24.98;
  const pz = tw(t, 20.38, 24.9, 's');
  const pc = tw(t, 25.25, 25.9, 'io'); const z = lerp(lerp(1, 1.13, pz), 1.75, pc), cy = lerp(lerp(520, 560, pz), 700, pc), cxx = lerp(960, 900, pc);
  ctx.save(); speedLines(ctx, t, 1 - seg(t, 19.0, 19.3), 7); ctx.restore();
  cam(ctx, cxx, cy, z, 0, addSh(shake(t, land, .45, 18), shake(t, 25.1, .35, 7)));
  ground(ctx, G);
  plant(ctx, 1760, G, t, tw(t, 21.0, 24.6, 's'));
  // WEEK 2 sign
  if (t > 22.2) {
    const k = tw(t, 22.25, 22.62, 'b'); const sy = lerp(-250, 330, k); const sw = .1 * Math.exp(-Math.max(0, t - 22.62) * 1.8) * sin(Math.max(0, t - 22.62) * 6);
    ctx.save(); ctx.translate(1480, sy); ctx.rotate(sw);
    ink(ctx, [[-120, -75], [-120, -800]], 3); ink(ctx, [[120, -75], [120, -800]], 3);
    shape(ctx, rectPts(-170, -75, 340, 150), 6, PAPER); line2(ctx, [['WEEK', INK], ['2', RED]], 0, 4, 100);
    ctx.restore();
  }
  // UNSTOPPABLE letters
  if (t > 19.06) {
    const ts = 1 + 1.4 * (1 - EZ.o(seg(t, 19.06, 19.26)));
    ctx.font = `400 150px ${MARK}`; const ws = [...UNS].map(c => ctx.measureText(c).width); const tot = ws.reduce((a, b) => a + b, 0);
    let lx = 960 - tot / 2;
    for (let i = 0; i < UNS.length; i++) {
      const hx = lx + ws[i] / 2; lx += ws[i];
      let x = 960 + (hx - 960) * ts, y = 190, a = 0;
      const td = DROPT[i];
      if (t > td) { const d = t - td, H0 = G - 52 - 190, tf = Math.sqrt(2 * H0 / 2600);
        const push = (hx - 960) * .9 + (hx >= 960 ? 330 : -330);
        if (d < tf) { y = 190 + 1300 * d * d; a = DROPR[i] * d / tf; x += push * EZ.o2(d / tf); }
        else { const b = seg(d, tf, tf + .28); y = G - 52 - 46 * sin(PI * b) * (b < 1 ? 1 : 0); a = DROPR[i]; x += push; } }
      T(ctx, UNS[i], x, y, 150, { rot: a });
    }
    // red underline swoosh
    const uf = seg(t, 19.2, 19.45);
    if (t < 23.2) ink(ctx, partial(quadPts([960 - tot / 2, 268], [960, 290], [960 + tot / 2, 262]), uf), 10, { col: RED, taper: .7 });
    else { const pf = 1 - tw(t, 23.2, 23.7, 'io'); if (pf > 0) { const pts = quadPts([960 - tot / 2, 268], [960, 290], [960 + tot / 2, 262]); ink(ctx, partial(pts, pf), 10, { col: RED, taper: .7 }); } }
  }
  if (t < brk) {
    const p = heroPose(t);
    // cape falls off
    const cf = 22.3;
    if (t > cf) p.cape = 0;
    const J = fig(ctx, p, t, { seed: 9, behind: (J, pp) => {
      if (t > cf) { const k = tw(t, cf, cf + .55, 'i2'); const cx = J.sh[0] - 10, top = lerp(J.sh[1], G - 14, k);
        const hgt = lerp(190, 12, k), wd = lerp(70, 150, k);
        const poly = [[cx - 10 - k * 40, top], [cx + 10 + k * 40, top], [cx + wd / 2 + 10 * sin(t * 3), top + hgt], [cx - wd / 2, top + hgt]];
        fillP(ctx, poly, RED); ink(ctx, poly.concat([poly[0]]), 3.2, { taper: 0 }); }
    } });
    if (t > land) dust(ctx, 960, G, t, land, 5, 1.2);
  } else {
    const p0 = heroPose(brk); p0.cape = 0; const J0 = fk(p0);
    const ps = simPieces(makePieces(J0, H.rng(77), G), t - brk, G);
    // cape puddle stays
    const cx = J0.sh[0] - 10; const poly = [[cx - 50, G - 14], [cx + 50, G - 14], [cx + 85, G - 2], [cx - 75, G - 2]];
    fillP(ctx, poly, RED); ink(ctx, poly.concat([poly[0]]), 3.2, { taper: 0 });
    const fp = Object.assign({}, p0, { eyeC: t > 25.75 ? 0 : .45, fo: t > 25.75 ? 0 : .2, browA: 1, brow: t > 25.75 ? 0 : .9, browY: t > 25.75 ? .3 : 0, mA: 1, m: -.2 });
    drawPieces(ctx, ps, fp, t, J0);
  }
}

// ---- 8: not alone ----
function sitPose(x, seatY, k, t, seed) {
  return K(0, [[0, { x: x - 60, y: seatY - 8, sc: 1, fo: .45, lR: 1.45, kR: -1.35, lL: 1.52, kL: -1.42, lean: -.34 + .05 * k, neck: -.42, tRw: 1, tLw: 1, bR: -1, bL: -1, eyeW: 1, bags: .8, browA: .6, brow: .5 }]]);
}
function sitFig(ctx, x, seatY, t, seed, extra) {
  const p = sitPose(x, seatY, hash(seed) - .5, t, seed); if (extra) Object.assign(p, extra);
  const J0 = fk(p); const ph = [J0.head[0] + 70, J0.head[1] + 30];
  p.tRx = ph[0] - 4; p.tRy = ph[1] + 26; p.tLx = ph[0] - 16; p.tLy = ph[1] + 30;
  const J = fig(ctx, p, t, { seed });
  ctx.save(); ctx.globalAlpha = .08; fillP(ctx, [[ph[0] - 8, ph[1] - 26], [ph[0] - 8, ph[1] + 26], [J.head[0] + 18, J.head[1] + 14], [J.head[0] + 18, J.head[1] - 14]], INK); ctx.restore();
  phoneShape(ctx, ph[0], ph[1], 22, 56, -.25, { lw: 4 });
  return J;
}
function s8(ctx, t) {
  const zo = tw(t, 26.85, 27.6, 'io'); const z = lerp(1.9, .5, zo) * (1 - .04 * seg(t, 27.6, 27.94));
  const sh = shake(t, 26.62, .3, 12);
  ctx.save();
  cam(ctx, 960, lerp(500, 560, zo), z, 0, sh);
  LW = lerp(1, 1.75, zo);
  const vw = 1920 / z / 2 + 300, vh = 1080 / z / 2 + 300;
  for (let j = -2; j <= 2; j++) {
    const cyy = 600 + j * 430; if (Math.abs(cyy - 560) > vh) continue;
    ink(ctx, [[960 - vw, cyy + 95], [960 + vw, cyy + 95]], 5, { taper: 0, step: 60 });
    for (let i = -3; i <= 3; i++) {
      const cxx = 960 + i * 620; if (Math.abs(cxx - 960) > vw) continue;
      const main = i === 0 && j === 0;
      if (main) {
        const land = 26.6; const sq = 1 - .25 * bump(t, land, .03, .3);
        couch(ctx, cxx, cyy, sq);
        if (t < land) {
          const u = seg(t, 26.41, land);
          const p = K(0, [[0, { x: cxx - 60, sc: 1, y: lerp(-200, cyy - 8, EZ.i2(u)), fo: .45, lR: 1.2, kR: -.6, lL: .9, kL: -.4, lean: -.1, aR: 2.6, eR: .3, aL: -2.6, eL: -.3, eyeW: 1.4, mA: 1, mo: .5, browA: 1, brow: .6 }]]);
          fig(ctx, p, t, { seed: 10 });
        } else {
          const ex = { sq: 1 - .12 * bump(t, land, .03, .3) };
          if (t < 26.95) Object.assign(ex, { eyeW: 1.2, brow: .7 });
          sitFig(ctx, cxx, cyy - 44 * (sq - 1) * 0, t, 10, ex);
        }
      } else if (i === 2 && j === -1) {
        couch(ctx, cxx, cyy);
        const rnd = H.rng(5); for (let q = 0; q < 9; q++) { const a = rnd() * PI, l = 30 + rnd() * 25, px = cxx - 120 + rnd() * 230, py = cyy - 2 - rnd() * 10; ink(ctx, [[px - cos(a) * l, py - sin(a) * 6], [px + cos(a) * l, py + sin(a) * 6]], 7.2); }
        inkCircle(ctx, cxx + 60, cyy - 40, 40, 7, { fill: PAPER }); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cxx + 55, cyy - 42, 4.5, 0, TAU); ctx.arc(cxx + 73, cyy - 42, 4.5, 0, TAU); ctx.fill();
      } else {
        couch(ctx, cxx, cyy);
        sitFig(ctx, cxx, cyy, t + i * 1.7 + j * 2.3, 20 + (i + 3) * 7 + (j + 2) * 3);
      }
    }
  }
  LW = 1;
  ctx.restore();
  const a = pop(t, 27.07, .35);
  if (a > 0) T(ctx, 'NOT ALONE.', 960, 540, 150, { s: a, halo: 34, rot: -.03 });
}
