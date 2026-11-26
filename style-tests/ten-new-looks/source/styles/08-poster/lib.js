// Constructivist Poster: shared library (palette, textures, rig, props, type)
const W = 1920, HT = 1080;
const C = { pap: '#efe1c1', pap2: '#d9c49a', red: '#c9261b', redD: '#8c1811', ink: '#1a1512', ink2: '#3d322b', cr: '#f1e4c6', crD: '#cdb68a' };
const TEX = {};
const E = window.H.ease;
const clamp = window.H.clamp, lerp = window.H.lerp, seg = window.H.seg, tw = window.H.tw;
const PI = Math.PI, TAU = Math.PI * 2;

// ---------- time helpers ----------
const slam = (t, t0, d = .16, amt = 1.5) => t < t0 ? 0 : 1 + (1 - E.out(seg(t, t0, t0 + d))) * amt;
const kick = (t, t0, d = .35) => t < t0 ? 0 : Math.pow(1 - seg(t, t0, t0 + d), 3);
const on = (t, t0) => t >= t0;

// ---------- textures ----------
async function buildTextures(H) {
  const R = H.rng(11);
  // paper
  let p = H.canvas(W, HT), g = p.getContext('2d');
  g.fillStyle = C.pap; g.fillRect(0, 0, W, HT);
  for (let i = 0; i < 90; i++) {
    const x = R() * W, y = R() * HT, r = 60 + R() * 380;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const a = .03 + R() * .06;
    gr.addColorStop(0, `rgba(150,110,60,${a*.7})`); gr.addColorStop(1, 'rgba(140,96,48,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // fold creases
  g.globalAlpha = .18; g.fillStyle = '#fff6e0'; g.fillRect(958, 0, 3, HT); g.fillRect(0, 538, W, 3);
  g.fillStyle = '#7a5a30'; g.globalAlpha = .12; g.fillRect(961, 0, 2, HT); g.fillRect(0, 541, W, 2); g.globalAlpha = 1;
  // edge burn
  const vg = g.createRadialGradient(W / 2, HT / 2, HT * .45, W / 2, HT / 2, W * .62);
  vg.addColorStop(0, 'rgba(110,70,30,0)'); vg.addColorStop(1, 'rgba(110,70,30,.35)');
  g.fillStyle = vg; g.fillRect(0, 0, W, HT);
  let id = g.getImageData(0, 0, W, HT), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = (R() - .5) * 26; d[i] += n; d[i + 1] += n; d[i + 2] += n * .8; }
  g.putImageData(id, 0, 0);
  TEX.paper = p;

  // multiply overlay: grain + fibres + blotches (white = no change)
  p = H.canvas(W, HT); g = p.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, HT);
  for (let i = 0; i < 50; i++) {
    const x = R() * W, y = R() * HT, r = 100 + R() * 420;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(160,120,70,${.05 + R() * .08})`); gr.addColorStop(1, 'rgba(160,120,70,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  g.strokeStyle = 'rgba(120,90,50,.13)'; g.lineWidth = 1;
  for (let i = 0; i < 900; i++) { const x = R() * W, y = R() * HT, a = R() * TAU, l = 6 + R() * 22; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + 4, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  id = g.getImageData(0, 0, W, HT); d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = R(); const v = 255 - (n * n * 30); d[i] = v; d[i + 1] = v - 2; d[i + 2] = v - 8; }
  // re-add blotches after noise overwrite: cheap combined pass
  g.putImageData(id, 0, 0);
  for (let i = 0; i < 40; i++) {
    const x = R() * W, y = R() * HT, r = 120 + R() * 400;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(170,130,80,${.04 + R() * .07})`); gr.addColorStop(1, 'rgba(170,130,80,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const vg2 = g.createRadialGradient(W / 2, HT / 2, HT * .5, W / 2, HT / 2, W * .65);
  vg2.addColorStop(0, 'rgba(90,60,30,0)'); vg2.addColorStop(1, 'rgba(90,60,30,.22)');
  g.fillStyle = vg2; g.fillRect(0, 0, W, HT);
  TEX.mult = p;

  // wear overlay: paper-coloured specks where the ink "missed" (source-over)
  p = H.canvas(W, HT); g = p.getContext('2d');
  for (let i = 0; i < 2600; i++) { const x = R() * W, y = R() * HT, r = R() < .9 ? .6 + R() * 1.6 : 2 + R() * 4; g.fillStyle = `rgba(236,220,186,${.25 + R() * .5})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  for (let i = 0; i < 40; i++) { const y = R() * HT; g.fillStyle = `rgba(236,220,186,${.04 + R() * .06})`; g.fillRect(0, y, W, 1 + R() * 2); }
  TEX.wear = p;

  // grunge mask for stamps (alpha = holes)
  p = H.canvas(1200, 600); g = p.getContext('2d');
  for (let i = 0; i < 5000; i++) { const x = R() * 1200, y = R() * 600, r = R() < .93 ? .8 + R() * 2.4 : 3 + R() * 9; g.fillStyle = `rgba(0,0,0,${.5 + R() * .5})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  for (let i = 0; i < 26; i++) { const y = R() * 600; g.fillStyle = `rgba(0,0,0,${.3 + R() * .4})`; g.fillRect(R() * 600, y, 200 + R() * 600, 1 + R() * 3); }
  for (let i = 0; i < 12; i++) { const x = R() * 1200, y = R() * 600, r = 30 + R() * 80; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  TEX.grunge = p;

  // halftone discs (dots shrink toward the edge)
  const mkHT = (col) => {
    const S = 900, c = H.canvas(S, S), q = c.getContext('2d'); q.fillStyle = col;
    const sp = 17, R0 = S / 2; q.translate(R0, R0); q.rotate(PI / 4);
    for (let y = -S; y < S; y += sp) for (let x = -S; x < S; x += sp) {
      const dd = Math.hypot(x, y) / R0; if (dd > 1) continue; const r = sp * .62 * Math.pow(1 - dd, .7);
      if (r < .5) continue; q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill();
    }
    return c;
  };
  TEX.htRed = mkHT(C.red); TEX.htInk = mkHT(C.ink); TEX.htCr = mkHT(C.cr);
  // flat halftone tile pattern
  const tile = (col, sp, r) => { const c = H.canvas(sp, sp), q = c.getContext('2d'); q.fillStyle = col; q.beginPath(); q.arc(sp / 2, sp / 2, r, 0, TAU); q.fill(); q.beginPath(); for (const [a, b] of [[0, 0], [sp, 0], [0, sp], [sp, sp]]) { q.moveTo(a + r * .6, b); q.arc(a, b, r * .6, 0, TAU); } q.fill(); return c; };
  TEX.dotInk = tile('rgba(26,21,18,.55)', 14, 3.2);
  TEX.dotRed = tile(C.redD, 14, 3.4);
  TEX.dotCr = tile('rgba(241,228,198,.35)', 14, 3);
  TEX.scratch = H.canvas(1400, 900);
}

// ---------- basic drawing ----------
function paper(ctx) { ctx.drawImage(TEX.paper, -200, -120, W + 400, HT + 240); }
function fill(ctx, col) { ctx.fillStyle = col; ctx.fillRect(-1500, -1500, W + 3000, HT + 3000); }
function finish(ctx) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(TEX.mult, 0, 0); ctx.restore();
  ctx.save(); ctx.globalAlpha = .55; ctx.drawImage(TEX.wear, 0, 0); ctx.restore();
}
function cam(ctx, z, cx, cy, r = 0) { ctx.translate(960, 540); if (r) ctx.rotate(r); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function rays(ctx, cx, cy, n, rot, col, frac = .5, R = 2800) {
  ctx.save(); ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < n; i++) { const a = rot + i * TAU / n, h = PI / n * frac; ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a - h) * R, cy + Math.sin(a - h) * R); ctx.lineTo(cx + Math.cos(a + h) * R, cy + Math.sin(a + h) * R); ctx.closePath(); }
  ctx.fill(); ctx.restore();
}
function band(ctx, x, y, ang, len, w, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col; ctx.fillRect(-len / 2, -w / 2, len, w); ctx.restore(); }
function circ(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fill(); }
function ring(ctx, x, y, r, w, col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.stroke(); }
function ht(ctx, which, x, y, r, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.drawImage(TEX[which], x - r, y - r, r * 2, r * 2); ctx.restore(); }
function patFill(ctx, which, path) { ctx.save(); ctx.fillStyle = ctx.createPattern(TEX[which], 'repeat'); if (path) path(); ctx.fill(); ctx.restore(); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function poly(ctx, pts, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); }

// ---------- type ----------
function TX(ctx, str, x, y, size, col, o = {}) {
  const sc = o.sc == null ? 1 : o.sc; if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(sc, sc);
  ctx.font = `${o.w || 400} ${size}px ${o.f || '"Anton"'}`; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'alphabetic';
  if (o.ls) ctx.letterSpacing = o.ls + 'px';
  let sx = o.sx || 1; if (o.maxW) { const mw = ctx.measureText(str).width; if (mw * sx > o.maxW) sx = o.maxW / mw; }
  ctx.scale(sx, 1);
  const yo = size * .36;
  if (o.sh) { ctx.fillStyle = o.sh; const so = o.so || [size * .045, size * .045]; ctx.fillText(str, so[0] / sx, yo + so[1]); }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.strokeW || 12; ctx.strokeStyle = o.stroke; ctx.strokeText(str, 0, yo); }
  ctx.fillStyle = col; ctx.fillText(str, 0, yo);
  ctx.restore();
}
function tw_(ctx, str, size, o = {}) { ctx.save(); ctx.font = `${o.w || 400} ${size}px ${o.f || '"Anton"'}`; if (o.ls) ctx.letterSpacing = o.ls + 'px'; const w = ctx.measureText(str).width; ctx.restore(); return w; }
// slam word: scales down from big, tiny rotation settle
function SLAM(ctx, t, t0, str, x, y, size, col, o = {}) {
  if (t < t0) return; const k = E.out(seg(t, t0, t0 + (o.d || .15)));
  TX(ctx, str, x, y, size, col, Object.assign({}, o, { sc: 1 + (1 - k) * (o.amt || 1.4), rot: (o.rot || 0) + (1 - k) * (o.spin || .12) }));
}
// slide word in from a side along its own axis
function SLIDE(ctx, t, t0, str, x, y, size, col, o = {}) {
  if (t < t0) return; const k = E.out(seg(t, t0, t0 + (o.d || .22))); const dx = (1 - k) * (o.from || -1400);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); TX(ctx, str, dx, 0, size, col, Object.assign({}, o, { rot: 0 })); ctx.restore();
}
// official rubber stamp
function stamp(ctx, lines, x, y, rot, sc, col, o = {}) {
  if (sc <= 0) return;
  const S = TEX.scratch, g = S.getContext('2d'); const SW = S.width, SH = S.height;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SW, SH); g.globalCompositeOperation = 'source-over';
  const bw = o.w || 1200, bh = o.h || 520; g.translate(SW / 2, SH / 2);
  g.strokeStyle = col; g.fillStyle = col; g.lineJoin = 'round';
  g.lineWidth = 22; g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, 26); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.roundRect(-bw / 2 + 30, -bh / 2 + 30, bw - 60, bh - 60, 14); g.stroke();
  for (const L of lines) { g.font = `${L.w || 400} ${L.size}px ${L.f || '"Anton"'}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; if (L.ls) g.letterSpacing = L.ls + 'px'; else g.letterSpacing = '0px'; let sx = 1; const mw = g.measureText(L.s).width; if (L.maxW && mw > L.maxW) sx = L.maxW / mw; g.save(); g.scale(sx, 1); g.fillText(L.s, 0, L.y + L.size * .36); g.restore(); }
  g.letterSpacing = '0px';
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out';
  g.globalAlpha = o.grunge == null ? .55 : o.grunge; g.drawImage(TEX.grunge, (o.gx || 0) % 200 - 100, 0, SW + 200, SH); g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); if (o.alpha != null) ctx.globalAlpha = o.alpha; ctx.drawImage(S, -SW / 2, -SH / 2); ctx.restore();
}

// ---------- rig: "the Citizen" ----------
const L = { tor: 232, ua: 124, fa: 114, th: 142, sh: 134 };
const BASE = { x: 960, y: 700, s: 1, flip: 1, rot: 0, lean: 0, neck: 0, sx: 1, sy: 1, aR: [.12, .25], aL: [-.1, .3], lR: [.05, -.04], lL: [-.06, -.04], brow: 0, raise: 0, mc: 0, mo: 0, lid: 0, look: 0, hR: 0, hL: 0, teeth: 0, sweat: 0 };
function P(o) { const p = {}; for (const k in BASE) p[k] = Array.isArray(BASE[k]) ? BASE[k].slice() : BASE[k]; for (const k in o) p[k] = Array.isArray(o[k]) ? o[k].slice() : o[k]; return p; }
function lerpP(a, b, f) { const o = {}; for (const k in a) { const va = a[k], vb = b[k] !== undefined ? b[k] : va; if (typeof va === 'number') o[k] = va + (vb - va) * f; else if (Array.isArray(va)) o[k] = va.map((v, i) => v + (vb[i] - v) * f); else o[k] = f < .5 ? va : vb; } return o; }
function KEY(t, ks) {
  if (t <= ks[0][0]) return P(ks[0][1]);
  for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) { const f = tw(t, ks[i][0], ks[i + 1][0], ks[i + 1][2] || 'inOut'); return lerpP(P(ks[i][1]), P(ks[i + 1][1]), f); }
  return P(ks[ks.length - 1][1]);
}
// merge: keyed pose with overrides
function MIX(p, o) { for (const k in o) p[k] = o[k]; return p; }
const dir = a => [Math.sin(a), Math.cos(a)];
const rp = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
function J(p, t = 0) {
  const lean = p.lean, tl = L.tor * (1 + .014 * Math.sin(t * 2.6));
  const shN = rp(26, -tl + 34, lean), shF = rp(-40, -tl + 34, lean), neck = rp(8, -tl + 2, lean);
  const eN = add(shN, dir(lean + p.aR[0]), L.ua), hN = add(eN, dir(lean + p.aR[0] + p.aR[1]), L.fa);
  const eF = add(shF, dir(lean + p.aL[0]), L.ua), hF = add(eF, dir(lean + p.aL[0] + p.aL[1]), L.fa);
  const hipN = [14, 0], hipF = [-14, 0];
  const kN = add(hipN, dir(p.lR[0]), L.th), fN = add(kN, dir(p.lR[0] + p.lR[1]), L.sh);
  const kF = add(hipF, dir(p.lL[0]), L.th), fF = add(kF, dir(p.lL[0] + p.lL[1]), L.sh);
  return { lean, tl, shN, shF, neck, eN, hN, eF, hF, hipN, hipF, kN, fN, kF, fF, angN: lean + p.aR[0] + p.aR[1], angF: lean + p.aL[0] + p.aL[1] };
}
// local -> world for a point of the rig
function W_(p, pt) { const fy = L.th + L.sh + 20; let x = pt[0] * p.sx, y = (pt[1] - fy) * p.sy + fy; x *= p.s * p.flip; y *= p.s; const r = rp(x, y, p.rot); return [p.x + r[0], p.y + r[1]]; }
function toLocal(p, w) { const fy = L.th + L.sh + 20; let d = [w[0] - p.x, w[1] - p.y]; d = rp(d[0], d[1], -p.rot); let x = d[0] / (p.s * p.flip), y = d[1] / p.s; x /= p.sx; y = (y - fy) / p.sy + fy; return [x, y]; }
// two-bone IK; returns [a1 (relative to torso lean), a2]
function IK(p, side, target, bend = 1, t = 0) {
  const j = J(p, t); const S = side === 'R' ? j.shN : j.shF; const T = toLocal(p, target);
  const l1 = L.ua, l2 = L.fa; const dx = T[0] - S[0], dy = T[1] - S[1]; const d = Math.min(Math.hypot(dx, dy), l1 + l2 - .5);
  const a = Math.atan2(dx, dy); const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); const B = Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
  return [a - bend * A - p.lean, bend * (PI - B)];
}
function reach(p, side, target, bend = 1, t = 0) { const r = IK(p, side, target, bend, t); if (side === 'R') p.aR = r; else p.aL = r; return p; }
function handW(p, side, t = 0) { const j = J(p, t); return W_(p, side === 'R' ? j.hN : j.hF); }
function headW(p, t = 0) { const j = J(p, t); const hc = add(j.neck, rp(4, -60, j.lean + p.neck)); return W_(p, hc); }

function limb(ctx, pts, ws, col, ex) { ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (let i = 0; i < pts.length - 1; i++) { ctx.lineWidth = ws[i] + ex; ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke(); } }
function handShape(ctx, type, col, ex, pass) {
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = ex; ctx.lineJoin = 'round';
  ctx.scale(1.15,1.15); const F = (x, y, w, h, r) => { rr(ctx, x, y, w, h, r); ctx.fill(); if (ex) ctx.stroke(); };
  if (type < .5 || type > 2.5) { F(-27, -10, 54, 56, 14); if (pass && col === C.ink) { ctx.strokeStyle = C.ink2; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-14, 36); ctx.lineTo(16, 36); ctx.stroke(); } }
  else if (type < 1.5) { F(-24, -10, 48, 44, 12); for (let i = 0; i < 4; i++) F(-23 + i * 12.4, 22, 10.5, 40 - Math.abs(i - 1.5) * 5, 5); F(18, -2, 26, 12, 6); }
  else { F(-27, -10, 54, 50, 14); F(-8, 30, 16, 52, 8); }
}
function headPath(ctx) {
  ctx.beginPath(); ctx.moveTo(-50, -40); ctx.bezierCurveTo(-64, -96, -20, -128, 20, -122); ctx.bezierCurveTo(52, -116, 62, -92, 60, -70);
  ctx.lineTo(74, -48); ctx.lineTo(60, -42); ctx.lineTo(62, -24); ctx.lineTo(54, -4); ctx.lineTo(24, 6); ctx.lineTo(-24, -6); ctx.closePath();
}
function drawHead(ctx, p, t, col, ex, pass, o) {
  if (!pass) { ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = ex; ctx.lineJoin = 'round'; headPath(ctx); ctx.fill(); ctx.stroke(); capPath(ctx); ctx.fill(); ctx.stroke(); return; }
  const skin = o.skin || C.cr, shade = o.shade || C.red;
  ctx.fillStyle = skin; headPath(ctx); ctx.fill();
  ctx.save(); headPath(ctx); ctx.clip();
  ctx.fillStyle = shade; ctx.beginPath(); ctx.moveTo(-80, -140); ctx.lineTo(-16, -140); ctx.bezierCurveTo(-30, -90, -14, -30, 6, 20); ctx.lineTo(-80, 20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = ctx.createPattern(TEX.dotRed, 'repeat'); ctx.fillRect(-80, -140, 60, 160);
  ctx.restore();
  // ear
  circ(ctx, -8, -56, 14, skin); circ(ctx, -8, -56, 6, C.redD);
  // eye
  const blink = Math.max(p.lid, window.H.blink(t, o.seed || 0)), lx = p.look * 5;
  const eh = 15 * (1 - blink) + 2.5; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(34 + lx, -66 - p.raise * 3, 10, eh / 2 + .5, 0, 0, TAU); ctx.fill();
  if (blink < .5) circ(ctx, 37 + lx, -69 - p.raise * 3, 3, skin);
  // brow
  ctx.save(); ctx.translate(34, -88 - p.raise * 9); ctx.rotate(p.brow * .42); ctx.fillStyle = C.ink; ctx.fillRect(-20, -6, 42, 12); ctx.restore();
  // mouth
  ctx.save(); ctx.translate(44, -24);
  if (p.mo > .05) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, 2 - p.mc * 2, 12, 3 + p.mo * 12, 0, 0, TAU); ctx.fill(); if (p.mo > .4) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(0, 6 + p.mo * 5, 7, p.mo * 4, 0, 0, TAU); ctx.fill(); } }
  else { ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-15, -p.mc * 7); ctx.quadraticCurveTo(0, p.mc * 9, 14, -p.mc * 4); ctx.stroke(); if (p.teeth > .3) { ctx.fillStyle = skin; ctx.fillRect(-9, -2, 18, 4); } }
  ctx.restore();
  // sweat
  if (p.sweat > .05) { ctx.fillStyle = '#fff6e4'; ctx.globalAlpha = p.sweat; const k = (t * 1.4) % 1; ctx.beginPath(); const sx = 62, sy = -96 + k * 50; ctx.moveTo(sx, sy - 14); ctx.quadraticCurveTo(sx + 9, sy, sx, sy + 6); ctx.quadraticCurveTo(sx - 9, sy, sx, sy - 14); ctx.fill(); ctx.globalAlpha = 1; }
  // cap
  ctx.fillStyle = o.cap || C.ink; capPath(ctx); ctx.fill();
  ctx.fillStyle = C.red; ctx.fillRect(-46, -108, 4, 0);
}
function capPath(ctx) { ctx.beginPath(); ctx.moveTo(-60, -66); ctx.bezierCurveTo(-70, -126, 0, -150, 52, -112); ctx.lineTo(94, -100); ctx.lineTo(90, -88); ctx.lineTo(44, -92); ctx.bezierCurveTo(10, -98, -30, -90, -60, -66); ctx.closePath(); }
function boot(ctx, f, a, col, ex) { ctx.save(); ctx.translate(f[0], f[1]); ctx.rotate(-a * .5); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = ex; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-26, -16); ctx.lineTo(30, -14); ctx.quadraticCurveTo(54, -8, 54, 14); ctx.lineTo(-26, 14); ctx.closePath(); ctx.fill(); if (ex) ctx.stroke(); ctx.restore(); }

// o: {rim, holdR(ctx), holdL(ctx), seed, shirt, skin, far}
function citizen(ctx, p, t, o = {}) {
  const j = J(p, t), fy = L.th + L.sh + 20;
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(p.s * p.flip, p.s);
  ctx.translate(0, fy); ctx.scale(p.sx, p.sy); ctx.translate(0, -fy);
  const passes = o.rim ? [0, 1] : [1];
  for (const pass of passes) {
    const ex = pass ? 0 : (o.rimW || 18), col = c => pass ? c : o.rim;
    const farC = o.far || C.ink2;
    // far leg + arm
    limb(ctx, [j.hipF, j.kF, j.fF], [66, 58], col(farC), ex); boot(ctx, j.fF, p.lL[0] + p.lL[1], col(farC), ex);
    if (pass && o.holdL && o.holdBehindL) { ctx.save(); ctx.translate(j.hF[0], j.hF[1]); ctx.rotate(-j.angF); o.holdL(ctx); ctx.restore(); }
    limb(ctx, [j.shF, j.eF, j.hF], [54, 48], col(farC), ex);
    ctx.save(); ctx.translate(j.hF[0], j.hF[1]); ctx.rotate(-j.angF); if (pass && o.holdL && !o.holdBehindL) o.holdL(ctx); handShape(ctx, p.hL, col(farC), ex, pass); ctx.restore();
    // pelvis
    ctx.fillStyle = col(C.ink); ctx.strokeStyle = col(C.ink); ctx.lineWidth = ex; rr(ctx, -44, -18, 90, 46, 16); ctx.fill(); if (ex) ctx.stroke();
    // neck
    ctx.save(); ctx.rotate(j.lean); ctx.fillStyle = col(o.skin || C.cr); ctx.fillRect(-14, -j.tl - 14, 40, 30); if (pass) { ctx.fillStyle = C.redD; ctx.fillRect(-14, -j.tl - 14, 12, 30); }
    // torso
    ctx.fillStyle = col(o.shirt || C.red); ctx.strokeStyle = col(C.ink); ctx.lineWidth = ex;
    ctx.beginPath(); ctx.moveTo(-48, 8); ctx.lineTo(54, 8); ctx.lineTo(84, -j.tl + 96); ctx.quadraticCurveTo(102, -j.tl + 6, 44, -j.tl - 4); ctx.lineTo(-62, -j.tl - 4); ctx.quadraticCurveTo(-112, -j.tl + 10, -90, -j.tl + 96); ctx.closePath(); ctx.fill(); if (ex) ctx.stroke();
    if (pass) {
      ctx.save(); ctx.clip();
      ctx.fillStyle = o.shirtShade || C.redD; ctx.beginPath(); ctx.moveTo(-120, -j.tl - 10); ctx.lineTo(-40, -j.tl - 10); ctx.lineTo(-14, 20); ctx.lineTo(-120, 20); ctx.closePath(); ctx.fill();
      ctx.fillStyle = ctx.createPattern(TEX.dotInk, 'repeat'); ctx.fillRect(-120, -j.tl, 96, j.tl + 20);
      // collar + chest stripe
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-30, -j.tl - 2); ctx.lineTo(8, -j.tl + 46); ctx.lineTo(40, -j.tl - 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = o.skin || C.cr; ctx.beginPath(); ctx.moveTo(-18, -j.tl - 2); ctx.lineTo(8, -j.tl + 32); ctx.lineTo(30, -j.tl - 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.ink; ctx.fillRect(-90, -16, 180, 26); // belt
      ctx.fillStyle = o.skin || C.cr; ctx.fillRect(16, -12, 22, 18); ctx.fillStyle = C.ink; ctx.fillRect(21, -7, 12, 8);
      ctx.restore();
    }
    ctx.restore();
    // head
    ctx.save(); ctx.translate(j.neck[0], j.neck[1]); ctx.rotate(j.lean + p.neck); ctx.scale(1.22, 1.22); drawHead(ctx, p, t, col(C.cr), ex, pass, o); ctx.restore();
    // near leg
    limb(ctx, [j.hipN, j.kN, j.fN], [68, 60], col(C.ink), ex); boot(ctx, j.fN, p.lR[0] + p.lR[1], col(C.ink), ex);
    if (pass) { ctx.fillStyle = C.ink; }
    // near arm
    limb(ctx, [j.shN, j.eN, j.hN], [56, 50], col(C.ink), ex);
    if (pass) { // sleeve
      ctx.save(); ctx.strokeStyle = o.shirt || C.red; ctx.lineCap = 'round'; ctx.lineWidth = 64; const m = add(j.shN, [j.eN[0] - j.shN[0], j.eN[1] - j.shN[1]], .38); ctx.beginPath(); ctx.moveTo(j.shN[0], j.shN[1]); ctx.lineTo(m[0], m[1]); ctx.stroke(); ctx.restore();
    }
    ctx.save(); ctx.translate(j.hN[0], j.hN[1]); ctx.rotate(-j.angN); if (pass && o.holdR) o.holdR(ctx); handShape(ctx, p.hR, col(C.ink), ex, pass); if (pass && o.holdRFront) o.holdRFront(ctx); ctx.restore();
  }
  ctx.restore();
}
// cycles
function walk(p, ph, amp = 1, high = 0) {
  const s = Math.sin(ph), c = Math.cos(ph);
  p.lR = [(.42 + high * .5) * amp * s, -Math.max(0, -c) * (.9 + high * .7) * amp - .05];
  p.lL = [-(.42 + high * .5) * amp * s, -Math.max(0, c) * (.9 + high * .7) * amp - .05];
  p.y -= Math.abs(Math.sin(ph)) * 0 + (Math.cos(ph * 2) * -.5 + .5) * 12 * amp;
  return p;
}
function armSwing(p, ph, amp = 1) { const s = Math.sin(ph); p.aR = [-.55 * amp * s, .5 + .3 * amp * Math.max(0, -s)]; p.aL = [.55 * amp * s, .5 + .3 * amp * Math.max(0, s)]; return p; }
// standing hip height above ground for a pose (so feet touch ground)
function footDrop(p) { const j = J(p); return Math.max(j.fN[1], j.fF[1]) + 14; }
function ground(p, gy) { p.y = gy - footDrop(p) * p.s * p.sy; return p; }

// ---------- props ----------
function burger(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, 70, 210, 26, 0, 0, TAU); ctx.fill();
  rr(ctx, -200, 30, 400, 44, 22); ctx.fillStyle = C.cr; ctx.fill(); // bottom bun
  rr(ctx, -215, -14, 430, 54, 24); ctx.fillStyle = C.ink; ctx.fill(); // patty
  ctx.fillStyle = C.red; ctx.beginPath(); for (let i = 0; i < 9; i++) { ctx.moveTo(-210 + i * 48, -20); ctx.lineTo(-186 + i * 48, 10); ctx.lineTo(-162 + i * 48, -20); } ctx.fill(); // tomato zigzag
  ctx.fillStyle = C.cr; ctx.beginPath(); ctx.moveTo(-210, -20); ctx.bezierCurveTo(-210, -190, 210, -190, 210, -20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.crD; ctx.beginPath(); ctx.moveTo(-210, -20); ctx.bezierCurveTo(-210, -120, -60, -170, 0, -168); ctx.bezierCurveTo(-90, -140, -150, -90, -150, -20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.ink; for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(-120 + i * 40, -95 - Math.sin(i * 1.7) * 30 - (i % 2) * 20); ctx.rotate(.5); ctx.fillRect(-8, -3, 16, 6); ctx.restore(); }
  ctx.restore();
}
function phone(ctx, w, h, screen = C.cr) { rr(ctx, -w / 2, -h / 2, w, h, w * .14); ctx.fillStyle = C.ink; ctx.fill(); rr(ctx, -w / 2 + w * .07, -h / 2 + w * .14, w * .86, h - w * .28, w * .05); ctx.fillStyle = screen; ctx.fill(); }
function gear(ctx, x, y, r, n, rot, col, hole = C.pap) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < n; i++) { const a = i * TAU / n, h = TAU / n; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(a + h * .25) * r * 1.2, Math.sin(a + h * .25) * r * 1.2); ctx.lineTo(Math.cos(a + h * .5) * r * 1.2, Math.sin(a + h * .5) * r * 1.2); ctx.lineTo(Math.cos(a + h * .75) * r, Math.sin(a + h * .75) * r); }
  ctx.closePath(); ctx.fill(); circ(ctx, 0, 0, r * .35, hole); ctx.restore();
}
function arrowShape(ctx, len, w, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(len - w * 1.1, -w / 2); ctx.lineTo(len - w * 1.1, -w); ctx.lineTo(len, 0); ctx.lineTo(len - w * 1.1, w); ctx.lineTo(len - w * 1.1, w / 2); ctx.lineTo(0, w / 2); ctx.closePath(); ctx.fill(); }
function couch(ctx, x, y, s, col = C.red, dark = C.redD) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -330, -330, 660, 230, 30); ctx.fillStyle = dark; ctx.fill();
  rr(ctx, -340, -130, 680, 130, 22); ctx.fillStyle = col; ctx.fill();
  rr(ctx, -390, -230, 90, 230, 30); ctx.fillStyle = col; ctx.fill(); rr(ctx, 300, -230, 90, 230, 30); ctx.fill();
  ctx.fillStyle = C.ink; ctx.fillRect(-330, 0, 40, 40); ctx.fillRect(290, 0, 40, 40);
  ctx.restore();
}
function burst(ctx, x, y, t, t0, col, n = 14, R = 220, dur = 1) {
  const k = seg(t, t0, t0 + dur); if (k <= 0 || k >= 1) return; const r1 = R * E.out(k), r0 = r1 * clamp((k - .2) / .8) ;
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'butt'; ctx.lineWidth = 14 * (1 - k) + 3;
  ctx.beginPath(); for (let i = 0; i < n; i++) { const a = i * TAU / n + t0; ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); } ctx.stroke();
  ctx.fillStyle = col; for (let i = 0; i < n; i++) { const a = i * TAU / n + t0 + PI / n; circ(ctx, x + Math.cos(a) * r1 * .7, y + Math.sin(a) * r1 * .7, 9 * (1 - k)); }
  ctx.restore();
}
function header(ctx, txt = 'MINISTRY OF RESOLUTIONS', x = 70, y = 64, col = C.ink, fg = C.cr) {
  ctx.save(); ctx.font = '600 34px "Oswald"'; ctx.letterSpacing = '6px'; const w = ctx.measureText(txt).width; ctx.fillStyle = col; ctx.fillRect(x - 18, y - 30, w + 36, 58); ctx.fillStyle = fg; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y + 1); ctx.restore();
}
// constructivist target: broken concentric arcs that rotate (replaces sunbursts)
function target(ctx, x, y, rot, col, R = 900, n = 5, w = 46) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineCap = 'butt';
  for (let i = 0; i < n; i++) { const r = R * (i + 1) / n; ctx.lineWidth = w * (1 - i * .08); const dir_ = i % 2 ? 1 : -1; const a0 = rot * dir_ * (1 + i * .25) + i * 1.3;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(0, 0, r, a0 + k * TAU / 3, a0 + k * TAU / 3 + TAU / 3 * .62); ctx.stroke(); } }
  ctx.restore();
}
