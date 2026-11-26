// Shots for "Why You Always Quit In January", pinscreen.
// Every shot paints a TONE image on the board (white = pins in, black = pins out). Body motion is CMU mocap.
(function(){
const gr = PS.gr, gra = PS.gra, glow = PS.glow;
const W = 1920, HH = 1080, PI = Math.PI;
const ss = (a, b, t) => { const k = H.clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const wd = (i, w) => H.wordAt(i, w);
const LT = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l]; };

// ---------- figure helper ----------
function fig(x, lt, o){
  const J = PS.pose(lt, o);
  if (o.shadow !== false) floorShadow(x, J, o);
  if (o.pre) o.pre(x, J);
  PS.figure(x, J, o);
  if (o.post) o.post(x, J);
  return J;
}
function floorShadow(x, J, o){
  const fy = o.y, rx = J.root[0];
  x.save(); x.translate(rx, fy); x.scale(1, 0.16);
  const r = 55 * o.s; const g = x.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, gra(0, 0.55 * (o.shadowA || 1))); g.addColorStop(1, gra(0, 0));
  x.fillStyle = g; x.fillRect(-r, -r, r * 2, r * 2); x.restore();
}
const blink = (t, s) => H.blink(t, s);

// ---------- scenery ----------
function room(x, top, bot, gx, gy, gr_, gv){ PS.vgrad(x, 0, HH, top, bot); if (gv) glow(x, gx, gy, gr_, gv, 1); }
function floor(x, y, v0, v1){ PS.vgrad(x, y, HH, v0, v1); }
function calPage(x, cx, cy, w, h, head, big, rot, o = {}){
  x.save(); x.translate(cx, cy); x.rotate(rot || 0);
  x.fillStyle = gr(0.04); x.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28);
  const g = x.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, gr(o.p0 || 0.97)); g.addColorStop(1, gr(o.p1 || 0.66));
  x.fillStyle = g; x.fillRect(-w / 2, -h / 2, w, h);
  x.fillStyle = gr(0.55); x.fillRect(-w / 2, -h / 2 + h * 0.2 - 10, w, 10);
  for (let i = 0; i < 7; i++) { x.fillStyle = gr(0.1); x.beginPath(); x.arc(-w / 2 + w * (i + 0.5) / 7, -h / 2 + 4, 13, 0, 7); x.fill(); }
  if (head) PS.press(x, head, 0, -h / 2 + h * 0.11, h * 0.15, { v: 0.05, rim: 0.97, rimW: 0.05, track: 10 });
  if (big) PS.press(x, big, 0, h * 0.1, h * 0.62, { v: 0.04, rim: 0.95, rimW: 0.04 });
  x.restore();
}
function burst(x, cx, cy, R, a, seed){
  if (a < 0 || a > 1.6) return;
  const n = 26, r = R * (1 - Math.exp(-a * 3.2));
  if (a < 0.25) glow(x, cx, cy, R * 0.5, 1, 1 - a * 4);
  for (let i = 0; i < n; i++) {
    const an = (i / n) * PI * 2 + seed, rr = r * (0.8 + 0.25 * PS.hsh(i, seed));
    const px = cx + Math.cos(an) * rr, py = cy + Math.sin(an) * rr + a * a * 60;
    const tail = R * 0.18 * (1 - a * 0.5);
    const v = Math.max(0, 1 - a / 1.6);
    x.strokeStyle = gra(1, v); x.lineWidth = 9; x.lineCap = 'round';
    x.beginPath(); x.moveTo(px - Math.cos(an) * tail, py - Math.sin(an) * tail - a * 20); x.lineTo(px, py); x.stroke();
    glow(x, px, py, 22, 1, v * 0.8);
  }
}
function skyline(x, base, v){
  const r = H.rng(5); let xx = -20;
  x.fillStyle = gr(v);
  while (xx < W) { const w = 80 + r() * 140, h = 80 + r() * 260; x.fillRect(xx, base - h, w - 8, h + 40);
    for (let k = 0; k < 6; k++) if (r() < 0.5) { x.fillStyle = gr(0.5 + r() * 0.3); x.fillRect(xx + 12 + r() * (w - 40), base - h + 20 + r() * (h - 40), 12, 16); x.fillStyle = gr(v); }
    xx += w; }
}
function barbell(x, a, b){
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
  const e0 = [a[0] - ux * 170, a[1] - uy * 170], e1 = [b[0] + ux * 170, b[1] + uy * 170];
  x.lineCap = 'round'; x.strokeStyle = gr(0.04); x.lineWidth = 26; x.beginPath(); x.moveTo(e0[0], e0[1]); x.lineTo(e1[0], e1[1]); x.stroke();
  x.strokeStyle = gr(0.85); x.lineWidth = 12; x.beginPath(); x.moveTo(e0[0], e0[1]); x.lineTo(e1[0], e1[1]); x.stroke();
  for (const [e, sg] of [[e0, 1], [e1, -1]]) for (let k = 0; k < 2; k++) {
    const px = e[0] + ux * sg * (30 + k * 42), py = e[1] + uy * sg * (30 + k * 42);
    x.save(); x.translate(px, py); x.rotate(Math.atan2(uy, ux));
    x.fillStyle = gr(0.03); x.fillRect(-22, -110 + k * 18, 44, 220 - k * 36);
    x.fillStyle = gr(0.5); x.fillRect(-14, -100 + k * 18, 10, 200 - k * 36);
    x.restore();
  }
}
function burger(x, cx, cy, s, sq){
  x.save(); x.translate(cx, cy); x.scale(s, s * (1 - sq * 0.85));
  glow(x, 0, 0, 330, 0.7, 0.6);
  const layer = (y, w, h, v, r) => { const g = x.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, gr(v + 0.12)); g.addColorStop(1, gr(v * 0.5));
    x.fillStyle = gr(0.03); x.beginPath(); x.roundRect(-w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, r + 8); x.fill();
    x.fillStyle = g; x.beginPath(); x.roundRect(-w / 2, y - h / 2, w, h, r); x.fill(); };
  x.fillStyle = gr(0.03); x.beginPath(); x.ellipse(0, -60, 238, 150, 0, PI, 0); x.fill();
  const g = x.createRadialGradient(-70, -150, 10, 0, -60, 240); g.addColorStop(0, gr(0.98)); g.addColorStop(1, gr(0.55));
  x.fillStyle = g; x.beginPath(); x.ellipse(0, -60, 228, 140, 0, PI, 0); x.fill();
  for (let i = 0; i < 9; i++) { x.fillStyle = gr(0.25); x.beginPath(); x.ellipse(-150 + i * 38, -120 - Math.sin(i) * 20 + Math.abs(i - 4) * 9, 9, 5, 0.4, 0, 7); x.fill(); }
  x.fillStyle = gr(0.8); x.beginPath(); x.moveTo(-250, -50); for (let i = 0; i <= 12; i++) x.lineTo(-250 + i * 41.6, -40 + (i % 2 ? 32 : 0)); x.lineTo(250, -60); x.closePath(); x.fill();
  layer(-10, 470, 60, 0.6, 10);
  layer(55, 500, 90, 0.18, 40);
  layer(140, 460, 80, 0.75, 30);
  x.restore();
}
function phone(x, p, ang, sc, lit){
  x.save(); x.translate(p[0], p[1]); x.rotate(ang); x.scale(sc, sc);
  if (lit) glow(x, 0, 0, 260, 1, 0.55 * lit);
  x.fillStyle = gr(0.03); x.beginPath(); x.roundRect(-34, -62, 68, 124, 12); x.fill();
  x.fillStyle = gr(0.4 + 0.6 * lit); x.beginPath(); x.roundRect(-27, -52, 54, 104, 6); x.fill();
  x.restore();
}
function rain(x, t, v, n = 140){
  const fr = Math.floor(t * 12);
  x.strokeStyle = gra(v, 0.7); x.lineWidth = 5; x.lineCap = 'round'; x.beginPath();
  for (let i = 0; i < n; i++) { const px = (PS.hsh(i, 1) * 2200 + fr * 23 * (0.8 + PS.hsh(i, 2) * 0.4)) % 2200 - 140; const py = (PS.hsh(i, 3) * 1300 + fr * 95 * (0.8 + PS.hsh(i, 4) * 0.5)) % 1300 - 120;
    x.moveTo(px, py); x.lineTo(px - 22, py + 70); }
  x.stroke();
}
function couch(x, cx, fy, s, v){
  x.save(); x.translate(cx, fy);
  const C = (px, py, w, h, r, val) => { x.fillStyle = gr(0.02); x.beginPath(); x.roundRect(px - 8, py - 8, w + 16, h + 16, r + 6); x.fill();
    const g = x.createLinearGradient(px, py, px, py + h); g.addColorStop(0, gr(val * 1.25)); g.addColorStop(1, gr(val * 0.45)); x.fillStyle = g; x.beginPath(); x.roundRect(px, py, w, h, r); x.fill(); };
  C(-330 * s, -290 * s, 660 * s, 200 * s, 40 * s, v);
  C(-380 * s, -200 * s, 110 * s, 200 * s, 40 * s, v * 1.1);
  C(270 * s, -200 * s, 110 * s, 200 * s, 40 * s, v * 1.1);
  C(-290 * s, -130 * s, 580 * s, 90 * s, 30 * s, v * 1.2);
  x.fillStyle = gr(0.02); x.fillRect(-330 * s, -40 * s, 660 * s, 40 * s);
  x.restore();
}
function counterStr(n){ return Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function handRing(x, cx, cy, rx, ry, p, v, w){
  if (p <= 0) return;
  x.strokeStyle = gr(v); x.lineWidth = w; x.lineCap = 'round'; x.beginPath();
  const n = 60, a0 = -2.2;
  for (let i = 0; i <= n * p; i++) { const a = a0 + (i / n) * PI * 2.15; const wob = 1 + H.noise(i * 0.3, 7) * 0.05;
    const px = cx + Math.cos(a) * rx * wob, py = cy + Math.sin(a) * ry * wob; i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke();
}
function rope(x, a, b, sag, v){
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag;
  x.lineCap = 'round';
  x.strokeStyle = gr(0.03); x.lineWidth = 24; x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo(mx, my, b[0], b[1]); x.stroke();
  x.strokeStyle = gr(v); x.lineWidth = 11; x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo(mx, my, b[0], b[1]); x.stroke();
}
function sunOrb(x, cx, cy, r, t){
  glow(x, cx, cy, r * 3.2, 1, 0.85);
  x.save(); x.translate(cx, cy); x.rotate(Math.floor(t * 12) / 12 * 0.15);
  x.strokeStyle = gra(1, 0.55); x.lineWidth = 16; x.lineCap = 'round'; x.beginPath();
  for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; x.moveTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25); x.lineTo(Math.cos(a) * r * (1.7 + (i % 2) * 0.4), Math.sin(a) * r * (1.7 + (i % 2) * 0.4)); }
  x.stroke(); x.restore();
  x.fillStyle = gr(1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
function voidOrb(x, cx, cy, r, t){
  glow(x, cx, cy, r * 2.2, 0.55, 0.6);
  x.fillStyle = gr(0.0); x.beginPath(); x.arc(cx, cy, r * 1.08, 0, 7); x.fill();
  x.save(); x.translate(cx, cy);
  for (let k = 0; k < 4; k++) { x.rotate(-t * 0.6 - k); x.strokeStyle = gra(0.55, 0.5 - k * 0.1); x.lineWidth = 10 - k * 2; x.beginPath(); x.arc(0, 0, r * (0.95 - k * 0.2), 0, PI * 1.2); x.stroke(); }
  x.restore();
}

// ---------- height modifiers (the artist's hand on the pins) ----------
function ripple(Hs, cx, cy, t0, t, amp = 0.35){
  const a = t - t0; if (a < 0 || a > 1.6) return;
  const R = a * 1100, N = PS.N, PX = PS.PX, PY = PS.PY, dec = (1 - a / 1.6);
  for (let k = 0; k < N; k++) { const d = Math.hypot(PX[k] - cx, PY[k] - cy) - R; if (d > 160 || d < -500) continue;
    Hs[k] = H.clamp(Hs[k] + amp * dec * Math.sin(d * 0.045) * Math.exp(-Math.abs(d) / 120)); }
}
function crumble(Hs, p){   // the picture quietly falls apart: pins slip back, bottom first
  if (p <= 0) return; const N = PS.N, PX = PS.PX, PY = PS.PY;
  for (let k = 0; k < N; k++) { const th = (1 - PY[k] / 1080) * 0.6 + PS.hsh(k, 9.1) * 0.4 + H.noise(PX[k] * 0.01, 3) * 0.1;
    if (th < p) Hs[k] = Hs[k] * 0.15 + 0.05; else if (th < p + 0.06) Hs[k] *= 0.6; }
}
function rollerBand(Hs, xpos, w){ const N = PS.N, PX = PS.PX; for (let k = 0; k < N; k++) { const d = PX[k] - xpos; if (d > -w && d < w) Hs[k] *= 0.12; else if (d >= w && d < w + 60) Hs[k] = Math.min(1, Hs[k] + 0.18); } }

const SHOTS = [];
const shot = o => SHOTS.push(o);
const cam = (z0, z1, c0, c1, a, b) => t => { const k = ss(a, b, t); return { z: z0 + (z1 - z0) * k, cx: c0[0] + (c1[0] - c0[0]) * k, cy: c0[1] + (c1[1] - c0[1]) * k }; };

// 0 ---- "You've probably made this promise before."  oath to the giant JAN 1
shot({ t0: 0, t1: 3.0,
  lens: t => { const k = ss(0.05, 1.6, t); return { z: 3.0 + (1.05 - 3.0) * k, cx: 1400 + (960 - 1400) * k, cy: 520 + (540 - 520) * k }; },
  paint(x, t){
    room(x, 0.12, 0.05, 1250, 430, 760, 0.5);
    floor(x, 980, 0.1, 0.05);
    calPage(x, 1390, 470, 560, 660, 'JAN', '1', 0.035);
    fig(x, t, { clip: '13_27', from: 14.6, x: 700, y: 1560, s: 6.8, face: 0.3, rim: 0.9, shadow: false,
      expr: { brow: -0.35, mouth: -0.15, blink: t > 1.5 && t < 2.3 ? 0.85 : blink(t, 2) } });
  }
});
// 1 ---- "This year, it's going to be different."  midnight, fireworks
shot({ t0: 3.0, t1: 5.87, tr: { kind: 'ring', c: [0.69, 0.43], dur: 0.7 },
  lens: cam(1.0, 1.14, [960, 560], [960, 500], 3.0, 5.9),
  paint(x, t){
    room(x, 0.02, 0.16);
    burst(x, 520, 260, 300, t - 3.25, 1); burst(x, 1500, 220, 260, t - 3.85, 2); burst(x, 1080, 170, 420, t - 4.7, 3);
    burst(x, 300, 420, 200, t - 5.2, 4);
    skyline(x, 1000, 0.05);
    const lt = t - 3.0;
    fig(x, lt, { clip: '79_69', from: 0.75, x: 960, y: 1210, s: 4.5, face: 0.0, L: LT(0, -1), rim: 1, shirt: 0.62, pants: 0.2, skin: 0.62, shadow: false,
      expr: { brow: -0.45, mouth: t > 4.5 ? 0.85 : 0.35, open: t > 4.6 ? 0.45 : 0, blink: blink(t, 5) } });
  }
});
// 2 ---- "You're going to hit the gym five days a week."
shot({ t0: 5.87, t1: 8.37, tr: { kind: 'roll', dir: [1, 0], dur: 0.6 },
  lens: cam(1.02, 1.1, [930, 560], [990, 540], 5.9, 8.4),
  paint(x, t){
    room(x, 0.06, 0.02);
    const g = x.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, gra(0.75, 0.9)); g.addColorStop(1, gra(0.3, 0.2));
    x.fillStyle = g; x.beginPath(); x.moveTo(660, -10); x.lineTo(880, -10); x.lineTo(1150, 1080); x.lineTo(390, 1080); x.closePath(); x.fill();
    floor(x, 1000, 0.25, 0.1);
    const lt = t - 5.87;
    const st = { clip: '79_93', from: 5.15, x: 770, y: 1110, s: 4.4, face: 0.12, rim: 0.85,
      expr: { brow: -0.7, mouth: -0.35, open: 0.15, blink: blink(t, 7) } };
    st.post = (x, J) => barbell(x, J.lhand, J.rhand);
    fig(x, lt, st);
    PS.press(x, '5 DAYS', 1450, 390, 230, { v: 0.98, rim: 0.04, reveal: H.clamp((t - wd(2, 'five') + 0.05) / 0.35) });
    PS.press(x, 'A WEEK', 1450, 610, 170, { v: 0.98, rim: 0.04, reveal: H.clamp((t - wd(2, 'a') + 0.05) / 0.3) });
  }
});
// 3 ---- "No more junk food."  the burger is pressed flat by the hand
shot({ t0: 8.37, t1: 9.67, tr: { kind: 'patch', dur: 0.45 },
  lens: cam(1.06, 1.12, [960, 540], [1000, 540], 8.3, 9.7),
  paint(x, t){
    room(x, 0.1, 0.03, 1350, 520, 600, 0.35);
    const sq = ss(wd(3, 'food') - 0.05, wd(3, 'food') + 0.2, t);
    burger(x, 1360, 560 + sq * 160, 1.25, sq);
    const lt = t - 8.37;
    fig(x, lt, { clip: '13_27', from: 4.05, x: 560, y: 1250, s: 4.8, face: 0.55, rim: 0.8,
      expr: { brow: -0.8, mouth: -0.75, open: 0.1, blink: blink(t, 9) } });
  },
  hmod(Hs, t){ ripple(Hs, 1360, 700, wd(3, 'food') + 0.15, t, 0.3); }
});
// 4 ---- "And no more scrolling on your phone until two in the morning."
shot({ t0: 9.67, t1: 13.06, tr: { kind: 'sag', dur: 0.6 },
  lens: cam(1.04, 1.24, [960, 540], [900, 500], 9.7, 13.0),
  paint(x, t){
    room(x, 0.03, 0.01);
    x.fillStyle = gr(0.12); x.fillRect(150, 140, 360, 420); x.fillStyle = gr(0.02); x.fillRect(320, 140, 18, 420); x.fillRect(150, 340, 360, 18);
    glow(x, 430, 230, 60, 0.7, 1);
    const lt = t - 9.67;
    const lit = 0.75 + 0.25 * H.noise(t * 6, 3);
    let ph = null;
    fig(x, lt, { clip: '79_36', from: 2.6, x: 840, y: 1560, s: 6.0, face: -0.2, L: LT(0.5, 0.6), rim: 0.0, shirt: 0.6, skin: 0.7, shadow: false, armBias: 30,
      expr: { brow: 0.4, mouth: -0.1, blink: 0.45 + blink(t, 3) * 0.5 }, post: (x, J) => { ph = J.rhand; } });
    if (ph) phone(x, [ph[0] + 30, ph[1] - 10], -0.3, 1.5, lit);
    const g = x.createLinearGradient(0, 930, 0, 1080); g.addColorStop(0, gr(0.32)); g.addColorStop(1, gr(0.08));
    x.fillStyle = g; x.beginPath(); x.moveTo(0, 1000); x.bezierCurveTo(500, 900, 900, 960, 1300, 920); x.lineTo(1920, 960); x.lineTo(1920, 1080); x.lineTo(0, 1080); x.fill();
    x.fillStyle = gr(0.05); x.fillRect(1150, 600, 470, 260); x.fillStyle = gr(0.13); x.fillRect(1170, 620, 430, 220);
    const on = H.clamp((t - wd(4, 'two') + 0.1) / 0.25);
    glow(x, 1385, 730, 330, 0.8, 0.5 * on + 0.15);
    PS.press(x, '2:00', 1385, 735, 190, { v: 0.35 + 0.65 * on, rim: 0.02 });
  }
});
// 5 ---- "And for the first week, it actually works."  calendar ticks, happy walk
shot({ t0: 13.06, t1: 15.84, tr: { kind: 'ring', c: [0.5, 0.42], dur: 0.6 },
  lens: cam(1.03, 1.08, [960, 540], [1000, 540], 13.0, 15.9),
  paint(x, t){
    room(x, 0.55, 0.35, 700, 300, 900, 0.85);
    floor(x, 960, 0.3, 0.2);
    const cx = 1240, cy = 400, w = 900, h = 560;
    x.fillStyle = gr(0.05); x.fillRect(cx - w / 2 - 12, cy - h / 2 - 12, w + 24, h + 24);
    x.fillStyle = gr(0.93); x.fillRect(cx - w / 2, cy - h / 2, w, h);
    x.fillStyle = gr(0.15); x.fillRect(cx - w / 2, cy - h / 2, w, 110);
    PS.press(x, 'JANUARY', cx, cy - h / 2 + 56, 80, { v: 0.97, rim: 0.12 });
    const cw = w / 7, ch = (h - 110) / 5;
    x.strokeStyle = gr(0.45); x.lineWidth = 5;
    for (let i = 0; i <= 7; i++) { x.beginPath(); x.moveTo(cx - w / 2 + i * cw, cy - h / 2 + 110); x.lineTo(cx - w / 2 + i * cw, cy + h / 2); x.stroke(); }
    for (let j = 0; j <= 5; j++) { x.beginPath(); x.moveTo(cx - w / 2, cy - h / 2 + 110 + j * ch); x.lineTo(cx + w / 2, cy - h / 2 + 110 + j * ch); x.stroke(); }
    const marks = Math.floor(H.clamp((t - 13.35) / 1.75) * 7 + 0.001);
    for (let d = 0; d < 7; d++) {
      const px = cx - w / 2 + (d + 0.5) * cw, py = cy - h / 2 + 110 + 0.5 * ch;
      if (d < marks) { x.strokeStyle = gr(0.02); x.lineWidth = 16; x.beginPath(); x.moveTo(px - 38, py - 30); x.lineTo(px + 38, py + 30); x.moveTo(px + 38, py - 30); x.lineTo(px - 38, py + 30); x.stroke(); }
    }
    const lt = t - 13.06;
    fig(x, lt, { clip: '104_11', from: 0.0, x: 280, y: 1060, s: 3.9, face: PI / 2 - 0.25, rim: 0.0, shirt: 0.9, pants: 0.22,
      expr: { brow: -0.2, mouth: 0.8, open: 0.2, blink: blink(t, 11) } });
  }
});
// 6 ---- "You're up early, you're eating clean,"  dawn stretch, apple held up
shot({ t0: 15.84, t1: 18.24, tr: { kind: 'roll', dir: [0, -1], dur: 0.55 },
  lens: cam(1.12, 1.02, [960, 520], [960, 540], 15.8, 18.3),
  paint(x, t){
    const rise = ss(15.6, 18.2, t);
    PS.vgrad(x, 0, 760, 0.25, 0.75);
    sunOrb(x, 1260, 700 - rise * 190, 120, t);
    PS.vgrad(x, 760, 1080, 0.12, 0.03);
    x.fillStyle = gr(0.08); x.beginPath(); x.moveTo(0, 820); x.bezierCurveTo(400, 720, 800, 840, 1200, 780); x.bezierCurveTo(1500, 740, 1700, 800, 1920, 770); x.lineTo(1920, 1080); x.lineTo(0, 1080); x.fill();
    const lt = t - 15.84;
    let hand = null;
    fig(x, lt, { clip: '56_05', from: 48.4, x: 760, y: 1120, s: 4.6, face: 0.15, L: LT(0.8, -0.4), rim: 1, shirt: 0.42, pants: 0.15, skin: 0.45, shadow: false,
      expr: { brow: -0.2, mouth: 0.6, open: t > wd(6, 'early') - 0.1 && t < 17.0 ? 0.6 : 0, blink: t < 16.9 && t > 16.2 ? 0.9 : blink(t, 13) },
      post: (x, J) => { hand = J.rhand; } });
    if (hand && t > wd(6, 'eating') - 0.2) {
      const a = [hand[0] + 6, hand[1] - 40];
      x.fillStyle = gr(0.03); x.beginPath(); x.arc(a[0], a[1], 44, 0, 7); x.fill();
      const g = x.createRadialGradient(a[0] - 14, a[1] - 14, 4, a[0], a[1], 40); g.addColorStop(0, gr(0.9)); g.addColorStop(1, gr(0.25));
      x.fillStyle = g; x.beginPath(); x.arc(a[0], a[1], 38, 0, 7); x.fill();
      x.strokeStyle = gr(0.05); x.lineWidth = 7; x.beginPath(); x.moveTo(a[0], a[1] - 36); x.lineTo(a[0] + 8, a[1] - 60); x.stroke();
    }
  }
});
// 7 ---- "and you feel unstoppable."  running into the morning
shot({ t0: 18.24, t1: 20.38, tr: { kind: 'roll', dir: [1, 0], dur: 0.5 },
  lens: cam(1.05, 1.1, [960, 540], [1000, 520], 18.2, 20.4),
  paint(x, t){
    PS.vgrad(x, 0, 800, 0.55, 0.9);
    glow(x, 1500, 640, 700, 1, 0.9);
    PS.vgrad(x, 800, 1080, 0.2, 0.06);
    const lt = t - 18.24;
    const off = (lt * 900) % 400;
    x.strokeStyle = gr(0.38); x.lineWidth = 10; x.beginPath();
    for (let i = -1; i < 7; i++) { const px = i * 400 - off; x.moveTo(px, 900); x.lineTo(px + 160, 900); x.moveTo(px + 200, 990); x.lineTo(px + 420, 990); }
    x.stroke();
    for (let i = -1; i < 4; i++) { const px = i * 900 - (lt * 1400) % 900; x.fillStyle = gr(0.06); x.fillRect(px, 300, 26, 520); x.fillRect(px - 60, 330, 146, 16); }
    fig(x, lt, { clip: '104_06', from: 0.45, inPlace: true, x: 860, y: 1080, s: 4.7, face: PI / 2, faceAt: 1.5, L: LT(1, -0.3), rim: 1, shirt: 0.4, pants: 0.12, skin: 0.45,
      expr: { brow: -0.6, mouth: 0.7, open: 0.3, blink: blink(t, 17) } });
  }
});
// 8 ---- "But then, somewhere around the second week of January,"  rain, depressed walk
shot({ t0: 20.38, t1: 23.9, tr: { kind: 'patch', dur: 0.8 },
  lens: cam(1.0, 1.1, [960, 540], [900, 560], 20.4, 23.9),
  paint(x, t){
    room(x, 0.3, 0.15);
    x.fillStyle = gr(0.08); x.fillRect(1280, 220, 470, 780); x.fillStyle = gr(0.2); x.fillRect(1310, 250, 410, 720);
    x.fillStyle = gr(0.05); x.fillRect(1310, 560, 410, 14);
    PS.press(x, 'GYM', 1515, 400, 130, { v: 0.6, rim: 0.05 });
    x.fillStyle = gr(0.75); x.beginPath(); x.arc(1350, 640, 14, 0, 7); x.fill();
    floor(x, 1000, 0.22, 0.12);
    rain(x, t, 0.7);
    const lt = t - 20.38;
    fig(x, lt, { clip: '91_14', from: 0.3, x: 1250, y: 1060, s: 4.0, face: -PI / 2 + 0.3, rim: 0.0, shirt: 0.55, pants: 0.2, skin: 0.55,
      expr: { brow: 0.7, mouth: -0.6, blink: 0.35 + blink(t, 19) * 0.6 } });
    rain(x, t + 0.37, 0.85, 60);
  }
});
// 9 ---- "it all quietly falls apart."  couch, pizza, the picture crumbles
shot({ t0: 23.9, t1: 26.41, tr: { kind: 'roll', dir: [0, 1], dur: 0.5 },
  lens: cam(1.02, 1.12, [960, 560], [980, 600], 23.9, 26.4),
  paint(x, t){
    room(x, 0.06, 0.03, 1700, 520, 800, 0.4);
    floor(x, 960, 0.12, 0.05);
    couch(x, 820, 1010, 1.25, 0.32);
    const lt = t - 23.9;
    fig(x, lt, { clip: '75_20', from: 1.5, x: 820, y: 1000, s: 4.3, face: 0.25, L: LT(1, -0.1), rim: 0.6, shirt: 0.6, pants: 0.25, skin: 0.6, shadow: false,
      expr: { brow: 0.6, mouth: -0.5, blink: 0.4 + blink(t, 23) * 0.5 } });
    x.save(); x.translate(1390, 1000); x.rotate(-0.06);
    x.fillStyle = gr(0.03); x.fillRect(-190, -40, 380, 60); x.fillStyle = gr(0.62); x.fillRect(-180, -32, 360, 44);
    x.fillStyle = gr(0.45); x.beginPath(); x.moveTo(-180, -32); x.lineTo(-150, -230); x.lineTo(210, -200); x.lineTo(180, -32); x.fill();
    x.restore();
  },
  hmod(Hs, t){ crumble(Hs, ss(wd(7, 'falls') - 0.1, 26.6, t) * 0.75); }
});
// 10 ---- "And you're not alone."  many windows, many couches
shot({ t0: 26.41, t1: 27.94, tr: { kind: 'patch', dur: 0.4 },
  lens: t => { const k = ss(26.3, 27.5, t); return { z: 2.4 + (1.02 - 2.4) * k, cx: 960, cy: 560 + (540 - 560) * k }; },
  paint(x, t){
    room(x, 0.04, 0.02);
    const lt = t - 26.41;
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
      const cx = 192 + i * 384, cy = 200 + j * 340;
      x.fillStyle = gr(0.01); x.fillRect(cx - 160, cy - 130, 320, 260);
      const g = x.createRadialGradient(cx + 60, cy - 30, 10, cx, cy, 220); g.addColorStop(0, gr(0.75)); g.addColorStop(1, gr(0.25));
      x.fillStyle = g; x.fillRect(cx - 145, cy - 115, 290, 230);
      x.fillStyle = gr(0.12); x.fillRect(cx - 130, cy + 30, 260, 70); x.fillRect(cx - 130, cy - 10, 260, 45);
      const sd = i * 3 + j;
      fig(x, lt + sd * 0.37, { clip: '22_03', from: 0.3 + (sd % 5) * 0.6, x: cx + (PS.hsh(sd, 2) - 0.5) * 60, y: cy + 120, s: 1.55, face: (PS.hsh(sd, 5) - 0.5) * 0.8, flip: sd % 2 === 1, rim: 0, shirt: 0.14, pants: 0.08, skin: 0.16, shadow: false, ol: 0.0, olw: 2, expr: { brow: 0.6, mouth: -0.5 } });
    }
  }
});
// 11 ---- "When the fitness app Strava looked at..."  the app on a big phone
shot({ t0: 27.94, t1: 30.3, tr: { kind: 'ring', c: [0.5, 0.5], dur: 0.6 },
  lens: cam(1.04, 1.12, [960, 540], [1020, 520], 27.9, 30.3),
  paint(x, t){
    room(x, 0.07, 0.03, 1200, 500, 700, 0.35);
    x.save(); x.translate(1210, 520); x.rotate(0.06);
    x.fillStyle = gr(0.02); x.beginPath(); x.roundRect(-300, -470, 600, 940, 70); x.fill();
    const g = x.createLinearGradient(0, -420, 0, 420); g.addColorStop(0, gr(0.95)); g.addColorStop(1, gr(0.7));
    x.fillStyle = g; x.beginPath(); x.roundRect(-260, -420, 520, 840, 30); x.fill();
    x.fillStyle = gr(0.15); x.fillRect(-260, -420, 520, 150);
    PS.press(x, 'STRAVA', 0, -342, 100, { v: 0.97, rim: 0.1, reveal: H.clamp((t - wd(9, 'strava') + 0.05) / 0.3) });
    for (let i = 0; i < 6; i++) { const hh = (80 + PS.hsh(i, 4) * 240) * ss(28.2 + i * 0.15, 28.9 + i * 0.15, t);
      x.fillStyle = gr(0.12); x.fillRect(-200 + i * 70, 330 - hh, 46, hh); }
    x.restore();
    const lt = t - 27.94;
    fig(x, lt, { clip: '14_30', from: 0.5, x: 520, y: 1150, s: 4.6, face: 0.75, rim: 0.85, shirt: 0.8, skin: 0.7, look: 0.7,
      expr: { brow: 0.1, mouth: 0.1, blink: blink(t, 29) } });
  }
});
// 12 ---- "...over thirty-one million workouts,"  the count
shot({ t0: 30.3, t1: 32.15, tr: { kind: 'roll', dir: [1, 0], dur: 0.5 },
  lens: cam(1.06, 1.0, [960, 500], [960, 540], 30.2, 32.2),
  paint(x, t){
    room(x, 0.03, 0.08, 960, 420, 900, 0.3);
    const n = 31000000 * Math.pow(ss(30.35, wd(9, 'million') + 0.25, t), 0.6);
    const done = t > wd(9, 'million') + 0.25;
    PS.press(x, counterStr(n) + (done ? '+' : ''), 960, 360, 185, { v: 0.98, rim: 0.03 });
    PS.press(x, 'WORKOUTS', 960, 600, 150, { v: 0.95, rim: 0.03, reveal: H.clamp((t - wd(9, 'workouts') + 0.05) / 0.35), track: 12 });
    const lt = t - 30.3;
    fig(x, lt, { clip: '13_27', from: 15.0, x: 260, y: 1290, s: 4.0, face: 0.6, rim: 0.9, shirt: 0.7, skin: 0.65, look: 0.6,
      expr: { brow: -0.1, raise: 1, wide: true, mouth: 0.2, open: 0.55, blink: blink(t, 31) } });
  }
});
// 13 ---- "...one day in January where activity drops the hardest."  walking the line, then the cliff
const GX0 = 120, GX1 = 1800, DROPX = 1010;
function lineY(px, t){
  const d = ss(wd(9, 'drops') - 0.1, wd(9, 'drops') + 0.35, t);
  const base = 690 + Math.sin(px * 0.012) * 24 + Math.sin(px * 0.031) * 12;
  if (px < DROPX) return base;
  const k = H.clamp((px - DROPX) / 60);
  return base + d * (250 * k - Math.max(0, (px - DROPX - 200)) * 0.3 * k);
}
shot({ t0: 32.15, t1: 36.33, tr: { kind: 'patch', dur: 0.5 },
  lens: t => { const k = ss(32.2, 34.3, t), k2 = ss(34.8, 36.0, t); return { z: 1.0 + 0.15 * k, cx: 960 + 40 * k, cy: 540 + 60 * k2 }; },
  paint(x, t){
    room(x, 0.02, 0.04);
    x.beginPath(); x.moveTo(GX0, 1000);
    for (let px = GX0; px <= GX1; px += 8) x.lineTo(px, lineY(px, t));
    x.lineTo(GX1, 1000); x.closePath();
    const g = x.createLinearGradient(0, 650, 0, 1000); g.addColorStop(0, gr(0.6)); g.addColorStop(1, gr(0.1));
    x.fillStyle = g; x.fill();
    x.strokeStyle = gr(1); x.lineWidth = 16; x.lineJoin = 'round'; x.beginPath();
    for (let px = GX0; px <= GX1; px += 8) px === GX0 ? x.moveTo(px, lineY(px, t)) : x.lineTo(px, lineY(px, t)); x.stroke();
    for (let d = 0; d < 31; d++) { const px = GX0 + (GX1 - GX0) * d / 30; x.fillStyle = gr(0.55); x.fillRect(px - 3, 1010, 6, d % 7 === 0 ? 34 : 18); }
    const tf = wd(9, 'drops') - 0.2;
    const lt = t - 32.15;
    if (t < tf) {
      const px = GX0 + 160 + (DROPX - 30 - GX0 - 160) * H.clamp((t - 32.15) / (tf - 32.15));
      fig(x, lt, { clip: '104_11', from: 0.2, inPlace: true, loop: true, x: px, y: lineY(px, t) - 4, s: 2.1, face: PI / 2, faceAt: 0.5, rim: 0.9, shirt: 0.85, pants: 0.25, skin: 0.7, shadow: false, olw: 4,
        expr: { mouth: 0.6, blink: blink(t, 33) } });
    } else {
      // real fall-on-face capture, sped up a touch; the drop carries him down into the pit
      const ft = t - tf, sp = 1.3, ct = 2.55 + ft * sp;
      const k = H.clamp((ct - 2.85) / (3.8 - 2.85));
      const px = DROPX - 40 + k * 150;
      const yy = lineY(DROPX - 30, t) + (lineY(DROPX + 120, t) - lineY(DROPX - 30, t)) * k * k;
      fig(x, ft * sp, { clip: '90_16', from: 2.55, x: px, y: yy, s: 1.65, face: PI / 2, faceAt: 1.0, rim: 0.9, shirt: 0.85, pants: 0.25, skin: 0.7, shadow: false, olw: 4,
        expr: { brow: 0.8, mouth: -0.3, open: 0.6, wide: true } });
    }
  }
});
// 14 ---- "They called it Quitter's Day."
shot({ t0: 36.33, t1: 38.39, tr: { kind: 'ring', c: [0.56, 0.75], dur: 0.5 },
  lens: cam(1.0, 1.16, [960, 540], [960, 600], 36.3, 38.4),
  paint(x, t){
    room(x, 0.02, 0.02);
    x.save(); x.translate(1000, 860); x.scale(1, 0.28); glow(x, 0, 0, 760, 0.85, 1); x.restore();
    const lt = t - 36.33;
    fig(x, lt, { clip: '90_16', from: 4.6, x: 820, y: 900, s: 3.1, face: PI / 2, faceAt: 1.0, rim: 0.0, shirt: 0.85, pants: 0.25, skin: 0.7, shadow: false,
      expr: { brow: 0.8, mouth: -0.5, blink: 1 } });
    const r1 = H.clamp((t - wd(10, "quitter's") + 0.02) / 0.3), r2 = H.clamp((t - wd(10, 'day') + 0.02) / 0.2);
    PS.press(x, "QUITTER'S", 960, 280, 240, { v: 0.98, rim: 0.0, reveal: r1, track: 6 });
    PS.press(x, 'DAY', 960, 520, 240, { v: 0.98, rim: 0.0, reveal: r2, track: 14 });
  },
  hmod(Hs, t){ ripple(Hs, 960, 400, wd(10, 'day') + 0.05, t, 0.4); }
});
// 15 ---- "And it lands around the middle of January, year after year."
shot({ t0: 38.39, t1: 42.84, tr: { kind: 'roll', dir: [1, 0], dur: 0.55 },
  lens: cam(1.0, 1.06, [960, 540], [980, 520], 38.4, 42.8),
  paint(x, t){
    room(x, 0.35, 0.2, 960, 400, 900, 0.6);
    const cx = 960, cy = 430, w = 1180, h = 700;
    x.fillStyle = gr(0.04); x.fillRect(cx - w / 2 - 14, cy - h / 2 - 14, w + 28, h + 28);
    x.fillStyle = gr(0.94); x.fillRect(cx - w / 2, cy - h / 2, w, h);
    x.fillStyle = gr(0.13); x.fillRect(cx - w / 2, cy - h / 2, w, 140);
    const ys = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'];
    const yr = t < wd(11, 'year') - 0.1 ? 0 : Math.min(ys.length - 1, Math.floor((t - wd(11, 'year') + 0.1) / 0.32) + 1);
    PS.press(x, 'JANUARY  ' + ys[yr], cx, cy - h / 2 + 72, 84, { v: 0.97, rim: 0.12 });
    const cw = w / 7, ch = (h - 140) / 5;
    x.fillStyle = gr(0.35); x.font = '44px "Abril Fatface"'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let d = 0; d < 31; d++) { const c = (d + 2) % 7, r = Math.floor((d + 2) / 7);
      x.fillText(String(d + 1), cx - w / 2 + (c + 0.5) * cw, cy - h / 2 + 140 + (r + 0.5) * ch); }
    const rp = ss(wd(11, 'middle') - 0.1, wd(11, 'middle') + 0.45, t);
    handRing(x, cx + 20, cy - h / 2 + 140 + 2.5 * ch, 330, 70, rp, 0.02, 20);
    PS.press(x, 'MID-JANUARY', 960, 950, 150, { v: 0.97, rim: 0.04, reveal: H.clamp((t - wd(11, 'middle') - 0.15) / 0.4), track: 4 });
    const lt = t - 38.39;
    fig(x, lt, { clip: '82_10', from: 0.0, x: 1780, y: 1110, s: 3.4, face: -PI / 2, faceAt: 0.8, rim: 0.0, shirt: 0.55, pants: 0.15, skin: 0.55,
      expr: { brow: 0.6, mouth: -0.5, blink: 0.3 + blink(t, 37) * 0.6 } });
  }
});
// 16 ---- "So why does this keep happening?"
shot({ t0: 42.84, t1: 44.91, tr: { kind: 'patch', dur: 0.45 },
  lens: cam(1.06, 1.18, [900, 500], [860, 470], 42.8, 44.9),
  paint(x, t){
    room(x, 0.12, 0.05, 700, 380, 700, 0.5);
    const lt = t - 42.84;
    fig(x, lt, { clip: '14_30', from: 3.4, x: 760, y: 1500, s: 6.4, face: 0.35, rim: 0.85, shirt: 0.82, skin: 0.72, look: 0.25, shadow: false,
      expr: { brow: 0.55, raise: 1, mouth: -0.25, blink: blink(t, 41) } });
    PS.press(x, '?', 1440, 470, 640, { v: 0.97, rim: 0.03, reveal: H.clamp((t - wd(12, 'why') + 0.05) / 0.35) });
  }
});
// 17 ---- "Why do we start so strong, and then quit on such a predictable schedule?"
const QT = wd(13, 'quit');
shot({ t0: 44.91, t1: 49.73, tr: { kind: 'roll', dir: [-1, 0], dur: 0.55 },
  lens: cam(1.0, 1.1, [960, 540], [1000, 560], 44.9, 49.7),
  paint(x, t){
    room(x, 0.1, 0.05);
    const cx = 1320, cy = 400, R = 300;
    glow(x, cx, cy, R * 1.6, 0.55, 0.8);
    x.fillStyle = gr(0.03); x.beginPath(); x.arc(cx, cy, R + 24, 0, 7); x.fill();
    const g = x.createRadialGradient(cx - 80, cy - 90, 20, cx, cy, R); g.addColorStop(0, gr(0.97)); g.addColorStop(1, gr(0.7));
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; x.strokeStyle = gr(0.05); x.lineWidth = i % 3 ? 12 : 24; x.beginPath(); x.moveTo(cx + Math.cos(a) * R * 0.78, cy + Math.sin(a) * R * 0.78); x.lineTo(cx + Math.cos(a) * R * 0.93, cy + Math.sin(a) * R * 0.93); x.stroke(); }
    const sec = Math.floor(t - 44.9); const ma = -PI / 2 + (sec / 60) * PI * 2 * 6 + 0.5, ha = -PI / 2 + 1.9;
    x.lineCap = 'round'; x.strokeStyle = gr(0.04);
    x.lineWidth = 26; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(ha) * R * 0.5, cy + Math.sin(ha) * R * 0.5); x.stroke();
    x.lineWidth = 16; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(ma) * R * 0.78, cy + Math.sin(ma) * R * 0.78); x.stroke();
    floor(x, 960, 0.2, 0.08);
    const lt = t - 44.91;
    const o1 = { clip: '104_06', from: 0.25, inPlace: true, x: 200 + 420 * H.clamp((Math.min(t, QT) - 45.0) / 2.0), y: 1040, s: 3.9, face: PI / 2, faceAt: 1.5, rim: 0.85, shirt: 0.85, pants: 0.22, skin: 0.7 };
    if (t < QT) fig(x, lt, Object.assign(o1, { expr: { brow: -0.7, mouth: 0.5, blink: blink(t, 43) } }));
    else {
      const Ja = PS.pose(QT - 44.91, o1);
      const o2 = { clip: '75_20', from: 1.75, x: Ja.root[0] + 40, y: 1040, s: 3.9, face: 0.4, rim: 0.85, shirt: 0.85, pants: 0.22, skin: 0.7,
        expr: { brow: 0.7, mouth: -0.55, blink: 0.4 + blink(t, 45) * 0.5 } };
      const k = H.clamp((t - QT) / 0.25);
      if (k < 1) { const Jb = PS.pose(t - QT, o2); const J = {}; for (const n in Ja) J[n] = [Ja[n][0] + (Jb[n][0] - Ja[n][0]) * k, Ja[n][1] + (Jb[n][1] - Ja[n][1]) * k, Ja[n][2] + (Jb[n][2] - Ja[n][2]) * k];
        floorShadow(x, J, o2); PS.figure(x, J, o2); }
      else fig(x, t - QT, o2);
    }
  }
});
// 18 ---- "It's not because you're lazy."  LAZY, then the roller wipes it out
const RL0 = 50.75, RL1 = 51.35;
shot({ t0: 49.73, t1: 51.53, tr: { kind: 'sag', dur: 0.5 },
  lens: cam(1.06, 1.0, [960, 540], [960, 540], 49.7, 51.5),
  paint(x, t){
    room(x, 0.3, 0.15, 960, 420, 900, 0.45);
    floor(x, 900, 0.18, 0.06);
    const rx = -100 + (W + 300) * ss(RL0, RL1, t);
    x.save(); if (t > RL0) { x.beginPath(); x.rect(rx, 0, W, HH); x.clip(); }
    PS.press(x, 'LAZY', 1290, 420, 380, { v: 0.02, rim: 0.85, rimW: 0.05, track: 20, reveal: H.clamp((t - 49.85) / 0.3) });
    x.restore();
    const lt = t - 49.73;
    fig(x, lt, { clip: '82_05', from: 2.0, x: 330, y: 980, s: 4.2, face: 0.5, rim: 0.3, shirt: 0.8, pants: 0.25, skin: 0.7,
      expr: { brow: 0.3, mouth: 0.1, blink: 0.55 + blink(t, 47) * 0.4 } });
  },
  hmod(Hs, t){ if (t > RL0 && t < RL1 + 0.1) rollerBand(Hs, -100 + (W + 300) * ss(RL0, RL1, t), 40); }
});
// 19 ---- "It's because of two forces in your brain."  a great brain pressed into the board splits in two
function brain(x, cx, cy, R, a, b, t){
  // a brain in side view (front to the right): lobes made of overlapping rounds, a little cerebellum underneath
  const lobes = [[-0.75, 0.05, 0.5], [-0.45, -0.32, 0.55], [0.05, -0.45, 0.58], [0.5, -0.3, 0.55], [0.8, 0.02, 0.45], [0.35, 0.25, 0.5], [-0.25, 0.22, 0.55], [-0.62, 0.42, 0.3]];
  const path = (g) => { x.beginPath(); for (const l of lobes) { x.moveTo(cx + l[0] * R + l[2] * R + g, cy + l[1] * R); x.arc(cx + l[0] * R, cy + l[1] * R, l[2] * R + g, 0, 7); } };
  x.fillStyle = gr(0.02); path(16); x.fill();
  const g = x.createRadialGradient(cx - R * 0.3, cy - R * 0.6, R * 0.1, cx, cy, R * 1.5); g.addColorStop(0, gr(0.9)); g.addColorStop(1, gr(0.42));
  x.fillStyle = g; path(0); x.fill();
  x.save(); path(0); x.clip();
  if (a > 0) { x.fillStyle = gra(1, a * 0.9); x.fillRect(cx + 8, cy - R * 2, R * 2, R * 4); x.fillStyle = gra(0.04, a * 0.85); x.fillRect(cx - R * 2, cy - R * 2, R * 2 - 8, R * 4); }
  x.lineCap = 'round';
  for (let k = 0; k < 8; k++) { const yy = cy - R * 0.85 + k * R * 0.22; const ph = k * 1.7;
    for (const side of [-1, 1]) { const lit = side > 0; x.strokeStyle = gr(a > 0.5 ? (lit ? 0.6 : 0.3) : 0.3); x.lineWidth = R * 0.065;
      x.beginPath(); const x0 = cx + (side > 0 ? 24 : -R * 1.4), x1 = cx + (side > 0 ? R * 1.4 : -24); x.moveTo(x0, yy);
      for (let q = 0; q < 8; q++) { const px = x0 + (x1 - x0) * (q + 1) / 8; x.quadraticCurveTo(px - (x1 - x0) / 16, yy + Math.sin(q * 2.1 + ph) * R * 0.12, px, yy + Math.sin(q + ph) * R * 0.05); }
      x.stroke(); } }
  x.restore();
  x.strokeStyle = gr(0.02); x.lineWidth = R * 0.09; x.beginPath(); x.moveTo(cx + 4, cy - R * 1.0); x.quadraticCurveTo(cx + R * 0.12, cy - R * 0.2, cx - 6, cy + R * 0.7); x.stroke();
}
shot({ t0: 51.53, t1: 54.04, tr: { kind: 'ring', c: [0.6, 0.4], dur: 0.6 },
  lens: cam(1.0, 1.1, [960, 540], [1040, 470], 51.5, 54.1),
  paint(x, t){
    room(x, 0.06, 0.02, 1150, 400, 800, 0.25);
    const a = ss(wd(15, 'two') - 0.1, wd(15, 'two') + 0.35, t);
    brain(x, 1180, 400, 280, a, 0, t);
    if (a > 0) { PS.press(x, 'START', 1430, 800, 110, { v: 0.98, rim: 0.03, reveal: H.clamp(a * 2 - 1) }); PS.press(x, 'QUIT', 900, 800, 110, { v: 0.6, rim: 0.03, reveal: H.clamp(a * 2 - 1) }); }
    const lt = t - 51.53;
    fig(x, lt, { clip: '14_30', from: 3.6, x: 330, y: 1250, s: 5.0, face: 0.55, rim: 0.85, shirt: 0.82, skin: 0.72, look: 0.7, shadow: false,
      expr: { brow: 0.3, raise: 1, mouth: -0.1, blink: blink(t, 51) } });
  }
});
// 20 ---- "One that makes you start, and one that makes you quit."  the tug of war
shot({ t0: 54.04, t1: 57.84, tr: { kind: 'roll', dir: [1, 0], dur: 0.55 },
  lens: cam(1.02, 1.08, [960, 540], [960, 520], 54.0, 57.9),
  paint(x, t){
    room(x, 0.06, 0.03);
    floor(x, 980, 0.14, 0.04);
    const sA = ss(wd(15, 'start') - 0.15, wd(15, 'start') + 0.2, t), sQ = ss(wd(15, 'quit') - 0.15, wd(15, 'quit') + 0.2, t);
    sunOrb(x, 260, 420, 110 + 20 * sA, t);
    voidOrb(x, 1660, 420, 140 + 20 * sQ, t);
    const lt = t - 54.04;
    fig(x, lt * 0.85, { clip: '19_03', from: 0.4, x: 940, y: 1050, s: 4.2, face: -0.1, L: LT(-1, -0.4), rim: 0.6, shirt: 0.82, pants: 0.22, skin: 0.7,
      expr: { brow: 0.4, mouth: -0.6, open: 0.25, blink: blink(t, 53) },
      post: (x, J) => { rope(x, J.lhand, [1590, 430], 60, 0.45); rope(x, J.rhand, [360, 430], 80, 0.85); } });
    PS.press(x, 'START', 260, 700, 120, { v: 0.98, rim: 0.03, reveal: sA });
    PS.press(x, 'QUIT', 1660, 700, 120, { v: 0.98, rim: 0.03, reveal: sQ });
  }
});
// 21 ---- "And once you understand both, you can use them to your advantage."  he hauls both
shot({ t0: 57.84, t1: 62.35, tr: { kind: 'patch', dur: 0.6 },
  lens: cam(1.0, 1.1, [960, 540], [920, 560], 57.8, 62.4),
  paint(x, t){
    room(x, 0.14, 0.05, 600, 500, 900, 0.3);
    floor(x, 980, 0.2, 0.06);
    const lt = t - 57.84;
    const bob = Math.sin(t * 2.2) * 8;
    sunOrb(x, 1420, 520 + bob, 100, t);
    voidOrb(x, 1720, 640 - bob, 110, t);
    fig(x, lt, { clip: '81_07', from: 1.2, x: 640, y: 1060, s: 4.4, face: -PI / 2 + 0.35, faceAt: 4.0, rim: 0.8, shirt: 0.82, pants: 0.22, skin: 0.7,
      expr: { brow: -0.7, mouth: 0.25, blink: blink(t, 57) },
      pre: (x, J) => { rope(x, J.rhand, [1330, 560 + bob], 40, 0.85); rope(x, J.lhand, [1620, 660 - bob], 60, 0.5); } });
  }
});
// 22 ---- "Let's start with the force that gets you going."  push in on START
shot({ t0: 62.35, t1: 65.5, tr: { kind: 'ring', c: [0.74, 0.48], dur: 0.6 },
  lens: t => { const k = ss(62.6, 65.3, t); return { z: 1.0 + 1.75 * k * k, cx: 960 + (1300 - 960) * k, cy: 540 + (470 - 540) * k }; },
  paint(x, t){
    room(x, 0.05, 0.02);
    glow(x, 1300, 470, 900, 1, 0.9);
    x.fillStyle = gr(1); x.beginPath(); x.arc(1300, 470, 300, 0, 7); x.fill();
    PS.press(x, 'START', 1300, 480, 170, { v: 0.02, rim: 0.97, rimW: 0.05, reveal: H.clamp((t - wd(17, 'start') + 0.05) / 0.35), track: 6 });
    floor(x, 980, 0.2, 0.06);
    const lt = t - 62.35;
    fig(x, lt * 0.9, { clip: '104_06', from: 0.1, inPlace: true, x: 160 + 300 * ss(62.5, 65.4, t), y: 1060, s: 3.9, face: PI / 2, faceAt: 1.5, L: LT(1, -0.2), rim: 1, shirt: 0.5, pants: 0.15, skin: 0.5,
      expr: { brow: -0.6, mouth: 0.4, blink: blink(t, 61) } });
  }
});

window.SHOTS = SHOTS;

function lensAt(i, t){ const l = SHOTS[i].lens ? SHOTS[i].lens(t) : { z: 1.04, cx: 960, cy: 540 };
  // a hand-cranked animation stand: tiny drift, never quite locked
  l.cx += H.noise(t * 0.35, 11) * 5 / l.z; l.cy += H.noise(t * 0.3, 12) * 4 / l.z;
  const hw = 960 / l.z, hh = 540 / l.z; l.cx = H.clamp(l.cx, hw, 1920 - hw); l.cy = H.clamp(l.cy, hh, 1080 - hh);
  return l; }

function heightsOf(i, slot, out, t){ SHOTS[i].paint(PS.begin(slot), t); PS.heights(slot, out); if (SHOTS[i].hmod) SHOTS[i].hmod(out, t); return out; }
const MIX = new Float32Array(PS.N);
function draw(ctx, t){
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1].t0) i++;
  const S = SHOTS[i];
  let A = null, B = null, tr = null;
  const nx = SHOTS[i + 1];
  if (nx && nx.tr && t > nx.t0 - (nx.tr.dur || 0.6) / 2) { A = i; B = i + 1; tr = nx.tr; }
  else if (S.tr && i > 0 && t < S.t0 + (S.tr.dur || 0.6) / 2) { A = i - 1; B = i; tr = S.tr; }
  let Hs, lens;
  if (tr) {
    const d = tr.dur || 0.6, b0 = SHOTS[B].t0 - d / 2, u = H.clamp((t - b0) / d);
    heightsOf(A, 0, PS.HA, t); heightsOf(B, 1, PS.HB, t);
    Hs = PS.mix(PS.HA, PS.HB, u, tr, MIX);
    const la = lensAt(A, t), lb = lensAt(B, t), k = u * u * (3 - 2 * u);
    lens = { z: la.z + (lb.z - la.z) * k, cx: la.cx + (lb.cx - la.cx) * k, cy: la.cy + (lb.cy - la.cy) * k };
  } else if (location.search.includes('ramp=1')) {
    const x = PS.begin(0); for (let k = 0; k < 10; k++) { x.fillStyle = gr(k / 9); x.fillRect(k * 192, 0, 192, 540); }
    const g = x.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, '#000'); g.addColorStop(1, '#fff'); x.fillStyle = g; x.fillRect(0, 540, 1920, 540);
    Hs = PS.heights(0, PS.HA); lens = { z: 1, cx: 960, cy: 540 };
  } else { Hs = heightsOf(i, 0, PS.HA, t); lens = lensAt(i, t); }
  if (location.search.includes('tone=1')) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(PS.tones[tr ? 1 : 0].c, 0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore(); return; }
  PS.render(ctx, Hs, lens, t);
  PS.post(ctx, t);
}

// ---------- thumbnail: the fall off the January cliff ----------
function thumb(ctx){
  const x = PS.begin(0);
  room(x, 0.03, 0.02);
  const ly = px => px < 760 ? 640 + Math.sin(px * 0.012) * 18 : 640 + Math.min(1, (px - 760) / 40) * 520;
  x.beginPath(); x.moveTo(0, 1100); for (let px = 0; px <= 1920; px += 8) x.lineTo(px, ly(px)); x.lineTo(1920, 1100); x.closePath();
  const g = x.createLinearGradient(0, 600, 0, 1080); g.addColorStop(0, gr(0.75)); g.addColorStop(1, gr(0.2)); x.fillStyle = g; x.fill();
  x.strokeStyle = gr(1); x.lineWidth = 24; x.beginPath(); for (let px = 0; px <= 1920; px += 8) px ? x.lineTo(px, ly(px)) : x.moveTo(px, ly(px)); x.stroke();
  glow(x, 1060, 560, 420, 0.5, 0.6);
  fig(x, 0.62, { clip: '90_16', from: 2.62, x: 1020, y: 1380, s: 3.7, face: PI / 2, faceAt: 1.0, rim: 1, shirt: 0.95, pants: 0.3, skin: 0.8, shadow: false,
    expr: { brow: 0.9, mouth: -0.5, open: 0.8, wide: true } });
  PS.press(x, "QUITTER'S DAY", 960, 190, 220, { v: 0.99, rim: 0.0, track: 2 });
  const Hs = PS.heights(0, PS.HA);
  PS.render(ctx, Hs, { z: 1.0, cx: 960, cy: 540 }, 3.3);
  PS.post(ctx, 3.3);
}

window.STYLE = {
  name: 'Pinscreen',
  fps: 12,
  fonts: ['400 100px "Abril Fatface"'],
  setup: async () => { PS.setup(); },
  draw: (ctx, t) => draw(ctx, t),
  thumb: (ctx) => thumb(ctx),
  sfx: [
    [0.3, 'scratch'], [3.0, 'swish'], [4.72, 'chime'], [5.85, 'paper'], [7.2, 'thud'], [8.35, 'swish'], [9.1, 'thud'],
    [9.65, 'slidedown'], [11.6, 'tick'], [13.05, 'paper'], [13.5, 'tick'], [14.2, 'tick'], [14.8, 'tick'],
    [15.84, 'swish'], [18.24, 'whoosh'], [20.4, 'paper'], [23.9, 'paper'], [24.98, 'slidedown'], [26.41, 'swish'],
    [27.94, 'paper'], [30.3, 'swish'], [31.6, 'ding'], [32.15, 'paper'], [34.8, 'impact'], [36.33, 'swish'], [37.68, 'thud'],
    [38.39, 'paper'], [40.0, 'scratch'], [41.2, 'tick'], [42.84, 'paper'], [44.91, 'swish'], [46.0, 'tick'], [47.0, 'thud'],
    [49.73, 'slidedown'], [50.8, 'scratch'], [51.53, 'swish'], [52.5, 'chime'], [54.04, 'paper'], [55.2, 'tick'], [57.0, 'buzz'],
    [57.84, 'paper'], [62.35, 'swish'], [62.65, 'riser'],
  ],
};
})();
