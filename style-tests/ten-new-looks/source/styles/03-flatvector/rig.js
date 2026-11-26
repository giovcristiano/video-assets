// ===== Premium Flat Vector: shared helpers + character rig =====
const TAU = Math.PI * 2, PI = Math.PI;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, f) => a + (b - a) * f;
const _cc = {};
function C3(c) { if (_cc[c]) return _cc[c]; const n = parseInt(c.slice(1), 16); return (_cc[c] = [n >> 16 & 255, n >> 8 & 255, n & 255]); }
function mix(a, b, f) {
  f = clamp(f); if (f <= 0) return a; if (f >= 1) return b;
  const A = C3(a), B = C3(b);
  const r = Math.round(A[0] + (B[0] - A[0]) * f), g = Math.round(A[1] + (B[1] - A[1]) * f), bb = Math.round(A[2] + (B[2] - A[2]) * f);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | bb).toString(16).slice(1);
}
function rgba(c, a) { const A = C3(c); return `rgba(${A[0]},${A[1]},${A[2]},${a})`; }
function mixPal(A, B, f) { const o = {}; for (const k in A) o[k] = mix(A[k], B[k], f); return o; }

// ---------- pose system ----------
const DEF = {
  x: 960, y: 640, s: 1, face: 1, rot: 0, lean: 0, sq: 1, ht: 0,
  aF: .14, eF: .22, aB: -.14, eB: .22, lF: .05, kF: 0, lB: -.05, kB: 0, ftF: 0, ftB: 0,
  lx: 0, ly: 0, bl: 0, ba: 0, br: 0, bq: 0, sm: .35, mo: 0, mw: 1, eh: 0, es: 1, blush: .35, bag: 0, sw: 0, xe: 0
};
// keyframe list -> cumulative keys (each key inherits from the previous one)
function K(list) { let cur = Object.assign({}, DEF); return list.map(([t, o, e]) => { cur = Object.assign({}, cur, o); return [t, cur, e || 'inOut']; }); }
function lp(a, b, f) { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * f; return o; }
function track(t, keys) {
  if (t <= keys[0][0]) return Object.assign({}, keys[0][1]);
  for (let i = 0; i < keys.length - 1; i++) {
    if (t < keys[i + 1][0]) { const e = keys[i + 1][2]; const f = H.ease[e](H.seg(t, keys[i][0], keys[i + 1][0])); return lp(keys[i][1], keys[i + 1][1], f); }
  }
  return Object.assign({}, keys[keys.length - 1][1]);
}
function add(p, o) { for (const k in o) p[k] = (p[k] || 0) + o[k]; return p; }
function set(p, o) { return Object.assign(p, o); }
const FOOT = 171; // pelvis height above ground for straight legs (s=1)

// jog / run cycle overlay
function cyc(c, amp = 1, run = 0) {
  const sn = Math.sin(c), cs = Math.cos(c);
  return {
    lF: .55 * amp * sn, lB: -.55 * amp * sn,
    kF: -(.15 + (0.9 + run * .5) * amp * Math.max(0, cs)), kB: -(.15 + (0.9 + run * .5) * amp * Math.max(0, -cs)),
    aF: -.6 * amp * sn, aB: .6 * amp * sn, eF: 1.5 * amp, eB: 1.5 * amp,
    y: -11 * amp * Math.abs(cs), lean: .1 * amp + run * .14, ht: -.04 * amp
  };
}

// ---------- joints ----------
function rot2(lx, ly, a) { const c = Math.cos(a), s = Math.sin(a); return [lx * c - ly * s, lx * s + ly * c]; }
function joints(p) {
  const s = p.s, f = p.face >= 0 ? 1 : -1, R = p.rot, T = p.rot + p.lean, ox = p.x, oy = p.y, sq = p.sq, sx = 1 / Math.sqrt(sq);
  const W = (lx, ly) => { const r = rot2(lx, ly, R); return { x: ox + s * r[0], y: oy + s * r[1] }; };
  const Tt = (lx, ly) => { const r = rot2(lx * sx, ly * sq, T); return { x: ox + s * r[0], y: oy + s * r[1] }; };
  const dir = (a, ang) => { const r = rot2(f * Math.sin(a), Math.cos(a), ang); return { x: r[0], y: r[1] }; };
  const ad = (q, v, l) => ({ x: q.x + v.x * l * s, y: q.y + v.y * l * s });
  const J = { s, f, R, T, Tt, W, dir, p };
  J.hipF = W(f * 12, -8); J.hipB = W(-f * 12, -8);
  J.knF = ad(J.hipF, dir(p.lF, R), 80); J.shinF = dir(p.lF + p.kF, R); J.anF = ad(J.knF, J.shinF, 78); J.toeF = dir(p.lF + p.kF + PI / 2 + p.ftF, R);
  J.knB = ad(J.hipB, dir(p.lB, R), 80); J.shinB = dir(p.lB + p.kB, R); J.anB = ad(J.knB, J.shinB, 78); J.toeB = dir(p.lB + p.kB + PI / 2 + p.ftB, R);
  J.shF = Tt(f * 36, -128); J.shB = Tt(-f * 38, -130);
  J.elF = ad(J.shF, dir(p.aF, T), 70); J.faF = dir(p.aF + p.eF, T); J.hF = ad(J.elF, J.faF, 64);
  J.elB = ad(J.shB, dir(p.aB, T), 70); J.faB = dir(p.aB + p.eB, T); J.hB = ad(J.elB, J.faB, 64);
  J.neck = Tt(0, -156);
  J.HA = T + p.ht; const hv = rot2(0, -60, J.HA); J.head = { x: J.neck.x + hv[0] * s, y: J.neck.y + hv[1] * s };
  // face point helper (head local, includes 3/4 turn)
  J.fp = (lx, ly) => { const fx = p.face * 16 + p.lx * 10, fy = 6 + p.ly * 8; const r = rot2(fx + lx, fy + ly, J.HA); return { x: J.head.x + r[0] * s, y: J.head.y + r[1] * s }; };
  J.mouth = J.fp(0, 26);
  return J;
}
// 2-bone IK: set arm angles so the hand reaches (tx,ty)
function ik(p, side, tx, ty, bend = 1) {
  const J = joints(p), S = side === 'F' ? J.shF : J.shB, s = p.s, f = J.f, T = J.T;
  const L1 = 70 * s, L2 = 64 * s; let dx = tx - S.x, dy = ty - S.y; let d = Math.hypot(dx, dy);
  const dm = (L1 + L2) * .998; if (d > dm) { dx *= dm / d; dy *= dm / d; d = dm; }
  d = Math.max(d, Math.abs(L1 - L2) + 1);
  const phi = Math.atan2(dx, dy);
  const al = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const be = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  const pu = phi - bend * al, pf = pu + bend * (PI - be);
  p['a' + side] = f * (pu + T); p['e' + side] = f * (pf - pu);
  return p;
}

// ---------- character drawing ----------
let LIGHT = { x: -.7, y: -.7 };
const CHAR = { hood: '#FF5A4E', hoodD: '#D63A4C', pants: '#2B2E6E', pantsD: '#1E2056', skin: '#FFC9A0', skinD: '#F0A585', hair: '#2A1B3D', shoe: '#F7F5FF', sole: '#FFB12B', ink: '#2A1330', blush: '#FF7F8F' };
function crescents(ctx, path, s, dS, dR, shadeA = .22, rimA = .35, rimCol = '#ffffff') {
  ctx.save(); ctx.clip(path);
  const sh = new Path2D(); sh.rect(-5000, -5000, 12000, 12000);
  sh.addPath(path, new DOMMatrix().translate(LIGHT.x * dS * s, LIGHT.y * dS * s));
  ctx.fillStyle = `rgba(30,8,60,${shadeA})`; ctx.fill(sh, 'evenodd');
  if (dR) {
    const rm = new Path2D(); rm.rect(-5000, -5000, 12000, 12000);
    rm.addPath(path, new DOMMatrix().translate(-LIGHT.x * dR * s, -LIGHT.y * dR * s));
    ctx.fillStyle = rgba(rimCol, rimA); ctx.fill(rm, 'evenodd');
  }
  ctx.restore();
}
function seg(ctx, pts, w, col) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y); ctx.stroke();
}
function shoe(ctx, an, toe, shin, s, back) {
  const a = { x: an.x - toe.x * 7 * s + shin.x * 4 * s, y: an.y - toe.y * 7 * s + shin.y * 4 * s }, b = { x: an.x + toe.x * 26 * s + shin.x * 4 * s, y: an.y + toe.y * 26 * s + shin.y * 4 * s };
  seg(ctx, [{ x: a.x + shin.x * 9 * s, y: a.y + shin.y * 9 * s }, { x: b.x + shin.x * 9 * s, y: b.y + shin.y * 9 * s }], 12 * s, back ? mix(CHAR.sole, '#000000', .25) : CHAR.sole);
  seg(ctx, [a, b], 26 * s, back ? '#D9D6EA' : CHAR.shoe);
}
// o: {seed, ground (y), hook:{behind,mid,top}(ctx,J), col (override palette), shadowA}
function guy(ctx, p, t, o = {}) {
  const J = joints(p), s = p.s, f = J.f, Cc = o.col || CHAR;
  // ground contact shadow
  if (o.ground != null) {
    const gx = (J.anF.x + J.anB.x) / 2, w = 95 * s * (1 - clamp((o.ground - Math.max(J.anF.y, J.anB.y)) / 400, 0, .6));
    const g = ctx.createRadialGradient(gx, o.ground, 0, gx, o.ground, w);
    g.addColorStop(0, `rgba(15,5,40,${o.shadowA ?? .35})`); g.addColorStop(1, 'rgba(15,5,40,0)');
    ctx.save(); ctx.translate(gx, o.ground); ctx.scale(1, .22); ctx.translate(-gx, -o.ground); ctx.fillStyle = g; ctx.fillRect(gx - w, o.ground - w, w * 2, w * 2); ctx.restore();
  }
  if (o.behind) o.behind(ctx, J);
  // back arm
  seg(ctx, [J.shB, J.elB, J.hB], 27 * s, Cc.hoodD);
  ctx.fillStyle = Cc.skinD; ctx.beginPath(); ctx.arc(J.hB.x, J.hB.y, 15 * s, 0, TAU); ctx.fill();
  if (o.backHand) o.backHand(ctx, J);
  // legs
  seg(ctx, [J.hipB, J.knB, J.anB], 31 * s, Cc.pantsD); shoe(ctx, J.anB, J.toeB, J.shinB, s, true);
  seg(ctx, [J.hipF, J.knF, J.anF], 31 * s, Cc.pants); shoe(ctx, J.anF, J.toeF, J.shinF, s, false);
  // hood collar behind head
  const T = J.Tt;
  const nk = T(0, -150);
  ctx.fillStyle = Cc.hoodD; ctx.beginPath(); ctx.ellipse(nk.x, nk.y, 52 * s, 26 * s, J.T, 0, TAU); ctx.fill();
  // torso
  const tp = new Path2D(); const m0 = T(0, -162); tp.moveTo(m0.x, m0.y);
  const SG = [[40, -162, 57, -142, 58, -100], [60, -60, 69, -12, 65, 6], [61, 22, 32, 27, 0, 27], [-32, 27, -61, 22, -65, 6], [-69, -12, -60, -60, -58, -100], [-57, -142, -40, -162, 0, -162]];
  for (const g of SG) { const a = T(g[0], g[1]), b = T(g[2], g[3]), c = T(g[4], g[5]); tp.bezierCurveTo(a.x, a.y, b.x, b.y, c.x, c.y); }
  tp.closePath();
  ctx.fillStyle = Cc.hood; ctx.fill(tp);
  ctx.save(); ctx.clip(tp);
  // pants band
  let q = [T(-90, -6), T(90, -6), T(90, 60), T(-90, 60)];
  ctx.fillStyle = Cc.pants; ctx.beginPath(); q.forEach((v, i) => i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)); ctx.fill();
  // waistband
  q = [T(-90, -14), T(90, -14), T(90, -4), T(-90, -4)];
  ctx.fillStyle = Cc.hoodD; ctx.beginPath(); q.forEach((v, i) => i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)); ctx.fill();
  // pocket
  const pk = [T(f * 6 - 34, -64), T(f * 6 + 34, -64), T(f * 6 + 42, -24), T(f * 6 - 42, -24)];
  ctx.fillStyle = rgba(Cc.hoodD, .55); ctx.beginPath(); pk.forEach((v, i) => i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)); ctx.closePath(); ctx.fill();
  ctx.restore();
  crescents(ctx, tp, s, 14, 5);
  // hood strings
  for (const sx of [-11, 11]) { const a = T(f * 6 + sx, -148), b = T(f * 6 + sx, -112); seg(ctx, [a, b], 4 * s, '#FFE9DD'); ctx.fillStyle = '#FFE9DD'; ctx.beginPath(); ctx.arc(b.x, b.y, 4 * s, 0, TAU); ctx.fill(); }
  // head
  drawHead(ctx, J, p, t, o, Cc);
  if (o.mid) o.mid(ctx, J);
  // front arm
  seg(ctx, [J.shF, J.elF, J.hF], 27 * s, Cc.hood);
  ctx.fillStyle = Cc.skin; ctx.beginPath(); ctx.arc(J.hF.x, J.hF.y, 15.5 * s, 0, TAU); ctx.fill();
  if (o.top) o.top(ctx, J);
  return J;
}
function drawHead(ctx, J, p, t, o, Cc) {
  const s = p.s, f = J.f;
  ctx.save(); ctx.translate(J.head.x, J.head.y); ctx.rotate(J.HA); ctx.scale(s, s);
  // ear (back side)
  const ex = -f * 54 + p.face * 6;
  ctx.fillStyle = Cc.skinD; ctx.beginPath(); ctx.ellipse(ex, 10, 12, 15, 0, 0, TAU); ctx.fill();
  const hp = new Path2D(); hp.arc(0, 0, 64, 0, TAU);
  ctx.fillStyle = Cc.skin; ctx.fill(hp);
  // hair cap
  ctx.save(); ctx.clip(hp);
  ctx.fillStyle = Cc.hair; ctx.beginPath(); ctx.ellipse(-p.face * 14, -62, 82, 32, -p.face * .22, 0, TAU); ctx.fill();
  if (Math.abs(p.face) > .05) { ctx.beginPath(); ctx.ellipse(-Math.sign(p.face) * 62, -10, 30 * Math.abs(p.face), 46, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  // tuft
  ctx.fillStyle = Cc.hair; ctx.beginPath(); ctx.moveTo(-20 - p.face * 10, -58); ctx.quadraticCurveTo(p.face * 4, -92, p.face * 30 + 4, -76); ctx.quadraticCurveTo(p.face * 12, -66, p.face * 20, -54); ctx.closePath(); ctx.fill();
  ctx.restore();
  // shading on head (world space)
  const hw = new Path2D(); hw.arc(J.head.x, J.head.y, 64 * s, 0, TAU);
  crescents(ctx, hw, s, 12, 5, .16, .3);
  // face
  ctx.save(); ctx.translate(J.head.x, J.head.y); ctx.rotate(J.HA); ctx.scale(s, s);
  ctx.translate(p.face * 16 + p.lx * 10, 6 + p.ly * 8);
  const bl = Math.max(p.bl, H.blink(t, o.seed || 0)), ink = Cc.ink;
  // blush
  if (p.blush > 0) { ctx.fillStyle = rgba(Cc.blush, p.blush * .55); for (const sx of [-31, 31]) { ctx.beginPath(); ctx.ellipse(sx, 16, 10, 6, 0, 0, TAU); ctx.fill(); } }
  // eyes
  for (const sx of [-19, 19]) {
    const far = (sx * p.face < 0) ? .9 : 1, r = 8.5 * p.es * far;
    if (p.xe > .5) { ctx.strokeStyle = ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx - 7, -7); ctx.lineTo(sx + 7, 7); ctx.moveTo(sx + 7, -7); ctx.lineTo(sx - 7, 7); ctx.stroke(); continue; }
    if (p.eh > .5) { ctx.strokeStyle = ink; ctx.lineWidth = 5.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx - 9, 3); ctx.quadraticCurveTo(sx, -9, sx + 9, 3); ctx.stroke(); continue; }
    const ry = Math.max(.6, r * (1 - bl * .93));
    ctx.fillStyle = ink; ctx.beginPath(); ctx.ellipse(sx, 0, r, ry, 0, 0, TAU); ctx.fill();
    if (bl < .5) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx + 2.6, -3, 2.6 * p.es, 0, TAU); ctx.fill(); }
    if (p.bag > 0) { ctx.strokeStyle = rgba('#7A4A8A', p.bag * .7); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(sx, 4, 11, .35, PI - .35); ctx.stroke(); }
  }
  // brows
  const by = -20 - p.br * 7;
  ctx.strokeStyle = Cc.hair; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-31, by - p.ba * 5); ctx.quadraticCurveTo(-20, by - 4 - p.ba * 1, -9, by + p.ba * 6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, by + p.ba * 6 - p.bq * 7); ctx.quadraticCurveTo(20, by - 4 - p.ba - p.bq * 8, 31, by - p.ba * 5 - p.bq * 7); ctx.stroke();
  // mouth
  const w = 15 * p.mw, sm = p.sm, mo = p.mo;
  ctx.translate(0, 26);
  if (mo < .06) {
    ctx.strokeStyle = ink; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-w, -sm * 4); ctx.quadraticCurveTo(0, sm * 15, w, -sm * 4); ctx.stroke();
  } else {
    const cy = sm < 0 ? -sm * 6 : -sm * 4 - mo * 3, ty = sm < 0 ? cy - mo * 22 : -mo * 5 + sm * 4, byy = sm < 0 ? cy + mo * 30 : mo * 34 + sm * 12; const ww = sm < 0 ? w * (.8 + mo * .2) : w;
    const mp = new Path2D(); mp.moveTo(-ww, cy); mp.quadraticCurveTo(0, ty, ww, cy); mp.quadraticCurveTo(0, byy, -ww, cy); mp.closePath();
    ctx.fillStyle = ink; ctx.fill(mp);
    ctx.save(); ctx.clip(mp); ctx.fillStyle = '#FF6F86'; ctx.beginPath(); ctx.ellipse(0, mo * 22 + sm * 6, w * .7, mo * 10 + 3, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  // sweat drop
  if (p.sw > .02) {
    ctx.fillStyle = rgba('#8FE3FF', p.sw); ctx.beginPath(); const sx = -p.face * 40 - 10, sy = -34;
    ctx.moveTo(sx, sy - 14); ctx.quadraticCurveTo(sx + 9, sy + 2, sx, sy + 6); ctx.quadraticCurveTo(sx - 9, sy + 2, sx, sy - 14); ctx.fill();
  }
  ctx.restore();
}

// ---------- text ----------
// big kinetic caption with long flat shadow. o:{t0,t1,size,fill,fill2,sh (shadow col),shN,stag,rot,align,w,ls,pd,od,plate}
function big(ctx, t, str, x, y, o = {}) {
  const size = o.size || 120, t0 = o.t0 ?? -9, t1 = o.t1 ?? 1e9, st = o.stag ?? .035;
  if (t < t0) return;
  const out = t > t1 ? H.tw(t, t1, t1 + (o.od || .25), 'in') : 0; if (out >= 1) return;
  ctx.save(); ctx.font = `${o.w || 900} ${size}px Outfit`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  const ls = (o.ls ?? .01) * size, ch = [...str], ws = ch.map(c => ctx.measureText(c).width);
  const tot = ws.reduce((a, b) => a + b, 0) + ls * (ws.length - 1);
  ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  if (o.scale) ctx.scale(o.scale, o.scale);
  let cx = -tot * (o.align === 'left' ? 0 : o.align === 'right' ? 1 : .5);
  const shN = Math.min(7, o.shN ?? 7), shc = o.sh || '#1a0f3a';
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i], w = ws[i];
    const k = o.nopop ? 1 : H.pop(t, t0 + i * st, o.pd || .42);
    const kk = k * (1 - (o.exitUp ? 0 : out));
    if (kk > .001 && c !== ' ') {
      ctx.save(); ctx.translate(cx + w / 2, -size * .36 - (o.exitUp ? out * 200 : 0)); ctx.scale(kk, kk); ctx.rotate((1 - Math.min(1, k)) * .5 * (i % 2 ? 1 : -1));
      if (o.exitUp) ctx.globalAlpha = 1 - out;
      const bx = -w / 2, byy = size * .36;
      for (let j = shN; j >= 1; j--) { ctx.fillStyle = rgba(shc, .9 * (1 - j / (shN + 2))); ctx.fillText(c, bx + j * size * .017, byy + j * size * .022); }
      if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.strokeW || size * .08; ctx.strokeStyle = o.stroke; ctx.strokeText(c, bx, byy); }
      if (o.fill2) { const g = ctx.createLinearGradient(0, -size * .4, 0, size * .4); g.addColorStop(0, o.fill || '#fff'); g.addColorStop(1, o.fill2); ctx.fillStyle = g; } else ctx.fillStyle = o.fill || '#fff';
      ctx.fillText(c, bx, byy);
      ctx.restore();
    }
    cx += w + ls;
  }
  ctx.restore();
}
function txt(ctx, s, x, y, size, col, o = {}) { ctx.save(); ctx.font = `${o.w || 800} ${size}px Outfit`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function glow(ctx, x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(.4, rgba(col, a * .45)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; const m = ctx.getTransform(), sc = Math.hypot(m.a, m.b) / 1.3333; let x0 = x - r, y0 = y - r, x1 = x + r, y1 = y + r;
  if (Math.abs(m.b) < 1e-6) { const ix = v => (v * 1.3333 - m.e) / m.a, iy = v => (v * 1.3333 - m.f) / m.d; x0 = Math.max(x0, ix(-10)); x1 = Math.min(x1, ix(1930)); y0 = Math.max(y0, iy(-10)); y1 = Math.min(y1, iy(1090)); }
  if (x1 > x0 && y1 > y0) ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
// camera
function cam(ctx, c) { ctx.translate(960, 540); if (c.r) ctx.rotate(c.r); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); }
function layer(ctx, c, d, fn) { ctx.save(); const z = 1 + (c.z - 1) * d; ctx.translate(960, 540); if (c.r) ctx.rotate(c.r * d); ctx.scale(z, z); ctx.translate(-(960 + (c.x - 960) * d), -(540 + (c.y - 540) * d)); fn(); ctx.restore(); }
function integ(fn, a, b, n = 48) { if (b <= a) return 0; const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += fn(a + (i + .5) * h); return s * h; }
