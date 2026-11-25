// Flat-vector drawing kit: solid shapes, cel shading, rim light, glows. No outlines, no hollow bodies.
import { TAU, cl, lerp, rng } from '/common.js';
export const P = { SUIT: '#f3f5ff', SHADE: '#c3c9ea', SHADE2: '#9aa2d2', BOOT: '#5a5fa6', BOOTD: '#3f4384', GOLD: '#ffc95a', GOLDD: '#e09a2e', GLASS0: '#2c3f96', GLASS1: '#121a4d', SKIN: '#ffd5bd', SKIND: '#f1b49b', HAIR: '#3a2550', CHEEK: '#ff8fa3', EYE: '#1b1840', RIM: '#ffae5c', CYAN: '#62f2ff', PINK: '#ff6fb5' };
export const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
export const circ = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, TAU); return p; };
export const ell = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, TAU); return p; };
export const poly = pts => { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; };
export const ann = (r0, r1) => { const p = new Path2D(); p.arc(0, 0, r1, 0, TAU); p.moveTo(r0, 0); p.arc(0, 0, r0, 0, TAU, true); return p; };
// volume: shade colour everywhere, base colour shifted toward the light; optional rim light from a second source
export function V(c, p, base, shade, L) { const k = L.k ?? 11; c.fillStyle = shade; c.fill(p); c.save(); c.clip(p); c.translate(L.lit[0] * k, L.lit[1] * k); c.fillStyle = base; c.fill(p); c.restore();
  if (L.rim > .01) { c.save(); c.clip(p); c.translate(-L.rd[0] * 8, -L.rd[1] * 8); c.globalAlpha *= L.rim; c.strokeStyle = L.rimCol || P.RIM; c.lineWidth = 11; c.stroke(p); c.restore(); } }
export function glow(c, x, y, r, col, a) { if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.35, `rgba(${col},${a * .35})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
// ---------------- the explorer: chibi astronaut, origin at centre of torso, ~420 units tall
export function astro(c, o = {}) {
  const L = { lit: o.lit || [-.55, -.83], rd: o.rd || [1, 0], rim: o.rim || 0, rimCol: o.rimCol, k: 11 }, T = o.T || 0, lk = o.look || [0, 0], eo = o.eyes ?? 1;
  const arm = (sx, ang, front) => { c.save(); c.translate(sx * 64, -24); c.rotate(-sx * ang); const p = rr(-22, -6, 44, 98, 22); V(c, p, P.SUIT, P.SHADE, L); c.fillStyle = P.GOLD; c.fill(rr(-23, 62, 46, 11, 5)); V(c, circ(0, 100, 26), P.BOOT, P.BOOTD, L); c.restore(); };
  // backpack + tanks
  V(c, rr(-94, -62, 188, 150, 48), '#c9cfee', '#a0a8d8', L); V(c, rr(-104, -40, 26, 96, 13), P.GOLD, P.GOLDD, { ...L, k: 6 }); V(c, rr(78, -40, 26, 96, 13), P.GOLD, P.GOLDD, { ...L, k: 6 });
  // legs
  for (const [sx, ang] of [[-1, o.legL || 0], [1, o.legR || 0]]) { c.save(); c.translate(sx * 36, 74); c.rotate(-sx * ang); V(c, rr(-27, -4, 54, 92, 25), P.SUIT, P.SHADE, L); V(c, rr(-33, 66, 66, 42, 19), P.BOOT, P.BOOTD, L); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill(rr(-26, 70, 30, 8, 4)); c.restore(); }
  // torso
  V(c, rr(-76, -46, 152, 140, 54), P.SUIT, P.SHADE, L); c.fillStyle = '#dde1f6'; c.fill(rr(-76, 50, 152, 15, 7)); c.fillStyle = P.GOLD; c.fill(rr(-12, 50, 24, 15, 5));
  V(c, rr(-44, -4, 88, 46, 13), '#3a4185', '#2a2f66', { ...L, k: 4, rim: 0 }); for (const [i, col] of [[0, '98,242,255'], [1, '255,201,90'], [2, '255,111,181']]) { const on = .65 + .35 * Math.sin(T * 3 + i * 2.1); c.fillStyle = `rgba(${col},1)`; c.beginPath(); c.arc(-24 + i * 24, 19, 7, 0, TAU); c.fill(); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, -24 + i * 24, 19, 26, col, .55 * on); c.restore(); }
  arm(-1, o.armL ?? .3); arm(1, o.armR ?? .3);
  // collar + helmet shell
  V(c, ell(0, -48, 80, 22), '#dfe3f7', '#aab2df', { ...L, k: 5 });
  const hy = -132; V(c, circ(0, hy, 106), P.SUIT, P.SHADE, { ...L, k: 15 });
  // antenna
  c.strokeStyle = '#aab2df'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(58, hy - 84); c.lineTo(72, hy - 132); c.stroke(); c.fillStyle = P.GOLD; c.beginPath(); c.arc(72, hy - 136, 11, 0, TAU); c.fill(); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 72, hy - 136, 40, '255,201,90', .5 + .3 * Math.sin(T * 4)); c.restore();
  // visor + face
  const gl = circ(0, hy + 8, 82), g = c.createLinearGradient(0, hy - 74, 0, hy + 90); g.addColorStop(0, P.GLASS0); g.addColorStop(1, P.GLASS1); c.fillStyle = g; c.fill(gl);
  c.save(); c.clip(gl); const fx = lk[0] * 12, fy = hy + 18 + lk[1] * 8; const face = circ(fx, fy, 64); c.fillStyle = P.SKIND; c.fill(face); c.save(); c.clip(face); c.fillStyle = P.SKIN; c.fill(circ(fx - 6, fy - 6, 64)); c.fillStyle = P.HAIR; c.beginPath(); c.moveTo(fx - 70, fy - 14); for (let i = 0; i <= 8; i++) { const xx = fx - 70 + i * 17.5; c.quadraticCurveTo(xx + 9, fy - 30 + (i % 2) * 14, xx + 17.5, fy - 18 + (i % 3) * 3); } c.lineTo(fx + 80, fy - 90); c.lineTo(fx - 80, fy - 90); c.fill(); c.restore();
  const ex = fx + lk[0] * 6, ey = fy + 6 + lk[1] * 5; for (const s of [-1, 1]) { c.globalAlpha = .7; c.fillStyle = P.CHEEK; c.beginPath(); c.ellipse(fx + s * 36, fy + 26, 11, 8, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    if (eo < .25) { c.strokeStyle = P.EYE; c.lineWidth = 4.5; c.beginPath(); c.arc(ex + s * 22, ey - 2, 8, .15 * Math.PI, .85 * Math.PI); c.stroke(); } else { c.fillStyle = P.EYE; c.beginPath(); c.ellipse(ex + s * 22, ey, 8, 10.5 * eo, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + s * 22 - 2.5, ey - 3.5 * eo, 2.8, 0, TAU); c.fill(); }
    if (o.mood === 'worry' || o.mood === 'o') { c.strokeStyle = P.HAIR; c.lineWidth = 4; c.beginPath(); c.moveTo(ex + s * 12, ey - 19); c.lineTo(ex + s * 30, ey - 23 + (o.mood === 'worry' ? 6 : 0)); c.stroke(); } }
  const m = o.mood || 'calm'; c.fillStyle = '#6b2a3e'; c.strokeStyle = '#6b2a3e'; c.lineWidth = 4; c.lineCap = 'round';
  if (m === 'o') { c.beginPath(); c.ellipse(fx + lk[0] * 6, fy + 36, 7, 9, 0, 0, TAU); c.fill(); } else if (m === 'worry') { c.beginPath(); for (let i = 0; i <= 6; i++) { const xx = fx - 12 + i * 4; i ? c.lineTo(xx, fy + 36 + (i % 2) * 3) : c.moveTo(xx, fy + 36); } c.stroke(); } else if (m === 'smile') { c.beginPath(); c.arc(fx, fy + 28, 10, .15 * Math.PI, .85 * Math.PI); c.stroke(); } else { c.beginPath(); c.moveTo(fx - 7, fy + 36); c.lineTo(fx + 7, fy + 36); c.stroke(); }
  c.fillStyle = 'rgba(80,110,230,.16)'; c.fill(gl); // glass tint
  c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,255,255,.42)'; c.lineWidth = 11; c.beginPath(); c.arc(0, hy + 8, 64, Math.PI * 1.12, Math.PI * 1.45); c.stroke(); c.lineWidth = 6; c.beginPath(); c.arc(0, hy + 8, 64, Math.PI * 1.52, Math.PI * 1.6); c.stroke(); if (L.rim > .01) { c.strokeStyle = `rgba(255,174,92,${.5 * L.rim})`; c.lineWidth = 9; c.beginPath(); c.arc(0, hy + 8, 68, -L.rd[1] > 0 ? -1.8 : -.6, -L.rd[1] > 0 ? -1.2 : .6); c.stroke(); }
  c.restore(); c.lineWidth = 8; c.strokeStyle = P.GOLD; c.stroke(gl); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,240,200,.7)'; c.beginPath(); c.arc(0, hy + 8, 82, Math.PI * 1.1, Math.PI * 1.5); c.stroke(); }
// ---------------- spacecraft
export function ship(c, T, o = {}) { const L = { lit: [-.55, -.83], rd: [1, 0], rim: 0, k: 9 };
  V(c, poly([[-60, -40], [-150, -120], [-110, -120], [10, -40]]), '#5a5fa6', '#3f4384', L); V(c, poly([[-60, 40], [-150, 120], [-110, 120], [10, 40]]), '#5a5fa6', '#3f4384', L);
  V(c, rr(-190, -50, 330, 100, 50), '#eef1ff', '#bfc6ea', L); V(c, poly([[120, -46], [220, 0], [120, 46]]), '#d6dbf4', '#a9b1df', L); c.fillStyle = '#c5cbec'; c.fill(rr(-140, -50, 10, 100, 3)); c.fill(rr(-20, -50, 10, 100, 3));
  for (let i = 0; i < 3; i++) { c.fillStyle = '#1b2462'; c.fill(circ(-90 + i * 50, -4, 15)); c.fillStyle = '#ffd98a'; c.fill(circ(-90 + i * 50, -4, 10)); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, -90 + i * 50, -4, 34, '255,210,120', .5); c.restore(); }
  V(c, rr(-236, -36, 54, 72, 14), '#8f96c8', '#6c73ab', L); const fl = o.flame ?? 0; if (fl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { c.fillStyle = `rgba(${[255, 255, 255][k]},${[150, 210, 250][k]},${[80, 140, 220][k]},${.55 * fl})`; c.beginPath(); c.ellipse(-250 - (60 - k * 15) * fl, 0, (70 - k * 18) * fl * (1 + .08 * Math.sin(T * 30 + k)), 24 - k * 6, 0, 0, TAU); c.fill(); } c.restore(); }
  const bl = (T % 1.2) < .2; c.fillStyle = bl ? '#ff5d6e' : '#7a2a3a'; c.fill(circ(-130, -118, 7)); c.fillStyle = bl ? '#5dff9e' : '#2a6a4a'; c.fill(circ(-130, 118, 7)); if (bl) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, -130, -118, 30, '255,93,110', .8); glow(c, -130, 118, 30, '93,255,158', .8); c.restore(); } }
// ---------------- black hole, flat-illustrated: back disk, lensed arc, shadow, photon ring, front disk
export function bhFlat(c, x, y, R, T, o = {}) { const ig = o.ig ?? 1, tilt = o.tilt ?? .23, pr = o.pr ?? 0, face = o.face || 0;
  c.save(); c.translate(x, y); c.globalCompositeOperation = 'lighter';
  let g = c.createRadialGradient(0, 0, R, 0, 0, R * 4.6); g.addColorStop(0, `rgba(255,140,70,${.3 * ig})`); g.addColorStop(.3, `rgba(220,70,130,${.12 * ig})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-R * 4.6, -R * 4.6, R * 9.2, R * 9.2);
  g = c.createRadialGradient(0, 0, R, 0, 0, R * 1.9); g.addColorStop(0, `rgba(150,120,255,${.45 * (1 - ig * .6)})`); g.addColorStop(1, 'rgba(150,120,255,0)'); c.fillStyle = g; c.fillRect(-R * 2, -R * 2, R * 4, R * 4);
  const Ri = R * 1.5, Ro = R * (face ? 2.7 : 3.3);
  const ring = (a) => { if (a <= 0) return; const rg = c.createRadialGradient(0, 0, Ri, 0, 0, Ro); rg.addColorStop(0, `rgba(255,236,190,${.85 * a})`); rg.addColorStop(.12, `rgba(255,176,80,${.7 * a})`); rg.addColorStop(.5, `rgba(240,80,60,${.45 * a})`); rg.addColorStop(1, 'rgba(140,30,110,0)'); c.fillStyle = rg; c.fill(ann(Ri, Ro), 'evenodd');
    const lg = c.createLinearGradient(-Ro, 0, Ro, 0); lg.addColorStop(0, `rgba(255,240,200,${.28 * a})`); lg.addColorStop(.5, 'rgba(255,255,235,0)'); c.fillStyle = lg; c.fill(ann(Ri, Ro), 'evenodd');
    const Rs = rng(3); c.lineCap = 'round'; for (let k = 0; k < 46; k++) { const r = lerp(Ri * 1.03, Ro * .92, Rs()), w = 1.6 + Rs() * 3.5, a0 = Rs() * TAU + T * 1.3 * Math.pow(Ri / r, 1.5), sp = .3 + Rs() * 1.1; c.strokeStyle = `rgba(255,${200 + Rs() * 55 | 0},${150 + Rs() * 80 | 0},${(.14 + Rs() * .26) * a})`; c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, a0, a0 + sp); c.stroke(); } };
  if (face) { ring(ig * .5); } else {
    c.save(); c.beginPath(); c.rect(-Ro - 9, -Ro, 2 * Ro + 18, Ro); c.clip(); c.scale(1, tilt); ring(ig); c.restore();
    // far side of the disk, bent over the top and under the bottom of the shadow by gravity
    const cg = c.createConicGradient(0, 0, 0); cg.addColorStop(0, `rgba(255,150,70,${.16 * ig})`); cg.addColorStop(.25, `rgba(255,140,70,${.1 * ig})`); cg.addColorStop(.5, `rgba(255,170,90,${.28 * ig})`); cg.addColorStop(.75, `rgba(255,196,120,${.75 * ig})`); cg.addColorStop(1, `rgba(255,150,70,${.16 * ig})`); c.fillStyle = cg; c.fill(ann(R * 1.04, R * 1.42), 'evenodd');
    const hg = c.createRadialGradient(0, 0, R * 1.04, 0, 0, R * 1.42); hg.addColorStop(0, `rgba(255,240,205,${.38 * ig})`); hg.addColorStop(1, 'rgba(255,250,230,0)'); c.fillStyle = hg; c.save(); c.beginPath(); c.rect(-R * 2, -R * 2, R * 4, R * 2); c.clip(); c.fill(ann(R * 1.04, R * 1.42), 'evenodd'); c.restore();
    c.fillStyle = `rgba(255,190,120,${.32 * ig})`; c.save(); c.beginPath(); c.rect(-R * 2, 0, R * 4, R * 2); c.clip(); c.fill(ann(R * 1.03, R * 1.14), 'evenodd'); c.restore(); }
  c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000003'; c.fill(circ(0, 0, R));
  c.globalCompositeOperation = 'lighter'; c.shadowColor = 'rgba(255,230,180,1)'; c.shadowBlur = 22 + 40 * pr; c.strokeStyle = `rgba(255,244,214,${.35 + .65 * ig + pr * .5})`; c.lineWidth = 3 + 4 * pr; c.beginPath(); c.arc(0, 0, R * 1.015, 0, TAU); c.stroke(); c.shadowBlur = 0;
  if (!face) { c.save(); c.beginPath(); c.rect(-Ro - 9, 0, 2 * Ro + 18, Ro); c.clip(); c.scale(1, tilt); ring(ig); c.restore(); }
  c.restore(); }
// stars bent into arcs around a black hole (gravitational lensing look), and stars being pulled in
export function lensArcs(c, x, y, R, T, a, n = 80, seed = 4) { if (a <= 0) return; const Rs = rng(seed); c.save(); c.translate(x, y); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const r = R * (1.12 + Math.pow(Rs(), 1.6) * 2.8), an = Rs() * TAU + T * .03, len = Math.min(1.1, .09 * R / (r - R + .03 * R)), w = 1 + Rs() * 2.2, b = Rs(); c.strokeStyle = `rgba(${b > .7 ? '255,230,190' : '200,220,255'},${a * (.35 + .55 * Rs())})`; c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, an, an + len); c.stroke(); } c.restore(); }
export function swallow(c, x, y, R, t, a, n = 60) { if (a <= 0) return; const Rs = rng(19); c.save(); c.translate(x, y); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ph = (t * .32 + Rs()) % 1, r = lerp(R * 4.4, R * 1.02, Math.pow(ph, 1.7)), an = Rs() * TAU + ph * 4.2, len = .04 + ph * .5, fade = Math.sin(Math.PI * ph); c.strokeStyle = `rgba(230,236,255,${a * fade * .9})`; c.lineWidth = 2.6 - ph * 1.4; c.beginPath(); c.arc(0, 0, r, an, an + len); c.stroke(); } c.restore(); }
export function label(c, txt, s, ax, ay, lx, ly, a, o = {}) { if (a <= 0) return; const u = cl(a * 1.6); c.save(); c.globalAlpha = cl(a * 2); c.strokeStyle = o.col || 'rgba(255,255,255,.9)'; c.lineWidth = 2.5; c.lineCap = 'round'; c.fillStyle = o.col || '#fff'; c.beginPath(); c.arc(ax, ay, 6, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(ax, ay); const mx = lerp(ax, lx, u), my = lerp(ay, ly, u); c.lineTo(mx, my); if (u >= 1) c.lineTo(lx + (o.left ? -40 : 40) * cl(a * 1.6 - 1), ly); c.stroke(); c.restore();
  txt(c, s, lx + (o.left ? -56 : 56), ly + 12, { font: o.font || 'Nunito', w: 900, size: o.size || 36, sp: o.sp ?? 5, align: o.left ? 'right' : 'left', a: cl(a * 1.6 - .8), col: o.tcol || '#fff', sh: [0, 4, 'rgba(10,8,40,.6)', 14] });
  if (o.sub) txt(c, o.sub, lx + (o.left ? -56 : 56), ly + 48, { font: o.font || 'Nunito', w: 700, size: 22, sp: 3, align: o.left ? 'right' : 'left', a: cl(a * 1.6 - 1), col: o.subCol || '#c9c4ff' }); }
