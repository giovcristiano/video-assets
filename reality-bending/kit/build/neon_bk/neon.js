// STYLE TESTS for The Transurfer: the video 4 cold open + title (0:00-1:12) in five neon styles.
// Runs on the thumbnail engine (thumb.js/thumb2/thumb3/thumb4 helpers: glT, figure, figPath, sans, orbT, eyeT, pixT, rectT, crossT, rays, lit, solid).
const STYLES = {
  neon:   { bg: 'black', pal: { a: '40,210,255', b: '255,50,170', c: '255,196,70', d: '160,80,255', e: '60,110,255', you: '255,196,70' }, lw: 1, bloom: .36 },
  synth:  { bg: 'synth', pal: { a: '0,235,255', b: '255,45,190', c: '255,175,60', d: '170,70,255', e: '255,90,150', you: '255,170,80' }, lw: 1, bloom: .42, scan: .10 },
  holo:   { bg: 'holo', mono: true, pal: { a: '90,225,255', b: '60,170,255', c: '170,245,255', d: '90,200,255', e: '50,140,255', you: '190,250,255' }, lw: .8, bloom: .40, scan: .22, hud: true },
  glitch: { bg: 'black', pal: { a: '40,210,255', b: '255,50,170', c: '255,196,70', d: '160,80,255', e: '60,110,255', you: '255,196,70' }, lw: 1, bloom: .36, rgb: true },
  noir:   { bg: 'noir', pal: { a: '255,70,140', b: '70,190,255', c: '255,185,90', d: '190,90,255', e: '80,120,255', you: '255,200,120' }, lw: 1, bloom: .45, fog: true, floor: 900 },
};
let NS = STYLES.neon, NP = NS.pal;
const NRED = '255,55,70', WHT = '255,255,255';
const sm2 = u => u * u * (3 - 2 * u), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const IT = {}; for (const it of LTL.items) IT[it.id] = it;
const MISSN = new Set();
function wg(id, word, n = 0, fb) { const it = IT[id]; if (!it) { MISSN.add(id); return fb ?? 0; } let k = 0; for (const w of it.words) if (w.w === word) { if (k === n) return it.t0 + w.t0; k++; } MISSN.add(id + ':' + word + ':' + n); return fb ?? it.t0 + 1; }
const apg = (T, t0, d = .35) => E.out(cl((T - t0) / d)), iog = (T, t0, d = .8) => E.inOut(cl((T - t0) / d));
function col(c0) { return NS.mono ? (c0 === NRED ? '255,90,120' : c0 === NP.c || c0 === NP.you ? NP.c : NP.a) : c0; }
function nl(c, pts, c0, w = 6, a = 1) { glT(c, pts, col(c0), w * NS.lw, a); }
function box(c, x, y, wd, ht, c0, w = 6, a = 1) { nl(c, [[x - wd / 2, y - ht / 2], [x + wd / 2, y - ht / 2], [x + wd / 2, y + ht / 2], [x - wd / 2, y + ht / 2], [x - wd / 2, y - ht / 2]], c0, w, a); }
function fig(c, x, y, h, c0, o = {}) { if ((o.a ?? 1) <= .01) return; figure(c, x, y, h, col(c0), { glow: 1, ...o, top: o.dark ? undefined : '255,245,220' }); }
function call(c, parts, x, y, size, a = 1, o = {}) { if (a <= .01) return; c.save(); c.globalAlpha = a; sans(c, parts.map(p => NS.mono && p[1] !== WT ? ['' + p[0], '#9ff3ff', '90,225,255'] : p), x, y, size, o); c.restore(); }
function cpts(x, y, r, n = 90, ry) { return circlePts(x, y, r, n, 0, TAU, ry); }
function planetN(c, x, y, r, t, c0, a = 1, w = 5) { nl(c, cpts(x, y, r), c0, w, a); G(c, x, y, r * 1.2, col(NP.e), .25 * a);
  for (const k of [-.55, 0, .55]) { const rr = r * Math.sqrt(1 - k * k); nl(c, cpts(x, y + k * r, rr, 60, rr * .2), c0, w * .5, .6 * a); }
  for (let k = 0; k < 3; k++) { const ph = (t * .12 + k / 3) % 1, rx = Math.abs(Math.cos(ph * Math.PI)) * r; if (rx > 4) nl(c, cpts(x, y, rx, 60, r), c0, w * .5, .55 * a * Math.min(1, rx / 30)); } }
function screenN(c, x, y, wd, ht, c0, a = 1) { box(c, x, y, wd, ht, c0, 7, a); nl(c, [[x, y + ht / 2], [x, y + ht / 2 + 90]], c0, 6, a); nl(c, [[x - 140, y + ht / 2 + 90], [x + 140, y + ht / 2 + 90]], c0, 6, a); }
function stairN(f, x0, x1, cell) { const o = []; for (let x = x0; x < x1 - .01; x += cell) { const y = Math.round(f(x + cell / 2) / cell) * cell; o.push([x, y], [Math.min(x1, x + cell), y]); } return o; }
function curveN(f, x0, x1, n = 120) { const o = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; o.push([x, f(x)]); } return o; }
function checkPts(x, y, s) { return [[x - 110 * s, y], [x - 30 * s, y + 85 * s], [x + 130 * s, y - 95 * s]]; }
function bolt(c, A0, B0, seed, c0, w = 4, a = 1) { const R = rng(seed), P0 = [A0]; for (let i = 1; i < 9; i++) { const u = i / 9; P0.push([lerp(A0[0], B0[0], u) + (R() - .5) * 40, lerp(A0[1], B0[1], u) + (R() - .5) * 90]); } P0.push(B0); nl(c, P0, c0, w, a); }
const TERRN = x => 700 + 70 * Math.sin(x / 140 + .6) + 28 * Math.sin(x / 47 + 2.1);

const SH = [];
const shot = (t0, fn, push = .06) => SH.push({ t0, fn, push });
let END = LTL.total;

// ---------------- backgrounds and post ----------------
let STARF = null;
function starsN(c, T, a = 1) { if (!STARF) { const R = rng(77); STARF = []; for (let i = 0; i < 260; i++) STARF.push([R() * W, R() * H, R(), R() * 6]); } c.save(); c.globalCompositeOperation = 'lighter'; for (const [x, y, s, ph] of STARF) { c.fillStyle = `rgba(200,215,255,${a * (.1 + .45 * s * s) * (.7 + .3 * Math.sin(T * 2 + ph))})`; c.beginPath(); c.arc((x - T * 6 * s + W) % W, y, .6 + 1.3 * s * s, 0, TAU); c.fill(); } c.restore(); }
function bgN(c, T) {
  if (NS.bg === 'black') { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); starsN(c, T); }
  if (NS.bg === 'synth') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#07000f'); g.addColorStop(.62, '#2a0838'); g.addColorStop(.66, '#4a0f4a'); g.addColorStop(1, '#07000f'); c.fillStyle = g; c.fillRect(0, 0, W, H); starsN(c, T, .7);
    const hz = 700; c.save(); c.globalCompositeOperation = 'lighter'; const sg = c.createLinearGradient(0, hz - 300, 0, hz); sg.addColorStop(0, 'rgba(255,200,80,.55)'); sg.addColorStop(1, 'rgba(255,40,160,.55)'); c.fillStyle = sg; c.beginPath(); c.arc(960, hz, 260, Math.PI, TAU); c.fill(); c.restore();
    c.fillStyle = '#2a0838'; for (let k = 0; k < 6; k++) c.fillRect(600, hz - 30 - k * 34, 720, 6 + k * 2.2);
    c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,60,200,.35)'; c.lineWidth = 2; for (let k = -24; k <= 24; k++) { c.beginPath(); c.moveTo(960 + k * 40, hz); c.lineTo(960 + k * 260, H); c.stroke(); }
    const sc = (T * .6) % 1; for (let j = 0; j < 14; j++) { const z = (j + 1 - sc) / 14, y = hz + (H - hz) * Math.pow(z, 2.2); c.globalAlpha = .9 * z; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); G(c, 960, hz, 700, '255,60,180', .22); }
  if (NS.bg === 'holo') { c.fillStyle = '#00070d'; c.fillRect(0, 0, W, H); c.save(); c.strokeStyle = 'rgba(80,200,255,.06)'; c.lineWidth = 1; for (let x = 0; x < W; x += 48) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); G(c, 960, 540, 900, '40,140,255', .12); }
  if (NS.bg === 'noir') { c.fillStyle = '#040208'; c.fillRect(0, 0, W, H); starsN(c, T, .35);
    c.save(); c.globalCompositeOperation = 'lighter'; for (const [x0, cc] of [[260, '255,70,140'], [1660, '70,190,255']]) { const g = c.createLinearGradient(x0, 0, 960, H); g.addColorStop(0, `rgba(${cc},.16)`); g.addColorStop(1, `rgba(${cc},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(x0 - 30, -20); c.lineTo(x0 + 30, -20); c.lineTo(960 + (x0 < 960 ? 260 : -260) + 200, H); c.lineTo(960 + (x0 < 960 ? 260 : -260) - 200, H); c.closePath(); c.fill(); } c.restore(); }
}
function postN(c, T, cv, cut) {
  resetCtx(c); c.setTransform(1, 0, 0, 1, 0, 0); const w = cv.width, h = cv.height, k = w / W;
  if (NS.floor) { const fy = Math.round(NS.floor * k); c.save(); c.globalAlpha = .28; c.translate(0, 2 * fy); c.scale(1, -1); c.drawImage(cv, 0, fy - (h - fy), w, h - fy, 0, fy - (h - fy), w, h - fy); c.restore();
    const g = c.createLinearGradient(0, fy, 0, h); g.addColorStop(0, 'rgba(4,2,8,.35)'); g.addColorStop(1, 'rgba(4,2,8,.92)'); c.fillStyle = g; c.fillRect(0, fy, w, h - fy); c.strokeStyle = 'rgba(255,120,180,.25)'; c.lineWidth = 2 * k; c.beginPath(); c.moveTo(0, fy); c.lineTo(w, fy); c.stroke(); }
  const o = document.createElement('canvas'); o.width = w / 4; o.height = h / 4; const oc = o.getContext('2d'); oc.filter = 'blur(16px)'; oc.drawImage(cv, 0, 0, o.width, o.height); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = NS.bloom; c.drawImage(o, 0, 0, w, h); c.restore();
  if (typeof PHDRAW === 'function') { PHDRAW(c); resetCtx(c); c.setTransform(1, 0, 0, 1, 0, 0); }
  if (NS.fog) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const y = h * (.35 + .17 * i), x = ((T * 22 * (i % 2 ? 1 : -1) + i * 500) % (w * 1.4)) - w * .2, g = c.createRadialGradient(x, y, 10, x, y, w * .45); g.addColorStop(0, 'rgba(140,120,200,.07)'); g.addColorStop(1, 'rgba(140,120,200,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } c.restore(); }
  if (NS.rgb) { const amt = (5 + 22 * cut) * k; const cp = document.createElement('canvas'); cp.width = w; cp.height = h; const pc = cp.getContext('2d'); pc.drawImage(cv, 0, 0);
    const tint = (rgb) => { const t2 = document.createElement('canvas'); t2.width = w; t2.height = h; const tc = t2.getContext('2d'); tc.drawImage(cp, 0, 0); tc.globalCompositeOperation = 'multiply'; tc.fillStyle = rgb; tc.fillRect(0, 0, w, h); return t2; };
    const r = tint('rgb(255,0,0)'), gb = tint('rgb(0,255,255)'); c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(r, -amt, 0); c.drawImage(gb, amt, 0); c.restore();
    if (cut > .05) { const R = rng(Math.floor(T * 30)); for (let i = 0; i < 6; i++) { const y = R() * h, bh = (8 + R() * 60) * k, dx = (R() - .5) * 160 * k * cut; c.drawImage(cp, 0, y, w, bh, dx, y, w, bh); } } }
  if (NS.scan) { c.fillStyle = `rgba(0,0,0,${NS.scan})`; for (let y = 0; y < h; y += 4 * k) c.fillRect(0, y, w, 1.6 * k); }
  if (NS.hud) { const fl = .85 + .15 * Math.sin(T * 37) * Math.sin(T * 13); c.globalAlpha = fl; c.strokeStyle = 'rgba(120,230,255,.7)'; c.lineWidth = 3 * k; const m = 70 * k, L0 = 90 * k; for (const [x, y, sx, sy] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * L0); c.lineTo(x, y); c.lineTo(x + sx * L0, y); c.stroke(); }
    c.font = `600 ${22 * k}px Inter`; c.fillStyle = 'rgba(140,235,255,.75)'; c.textAlign = 'left'; c.fillText(`SIM-04  ·  T ${T.toFixed(2)}`, m + 20 * k, m + 40 * k); c.textAlign = 'right'; c.fillText('RENDER  ' + (60 + Math.floor(T * 7) % 40) + '%', w - m - 20 * k, h - m - 24 * k); c.globalAlpha = 1; }
  const vg = c.createRadialGradient(w / 2, h / 2, h * .35, w / 2, h / 2, h * .95); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = vg; c.fillRect(0, 0, w, h);
}
function shotAt(T) { let i = 0; for (let k = 0; k < SH.length; k++) if (SH[k].t0 <= T) i = k; return i; }
window.initNeon = async (sc = 1, style = 'neon') => { SH.sort((a, b) => a.t0 - b.t0); await initLong(sc); await Promise.all(['900 100px Inter', '600 40px Inter', '400 40px Inter'].map(f => document.fonts.load(f, 'Aa'))); NS = STYLES[style]; NP = NS.pal; return END; };
window.frameNeon = (f, q = .92) => {
  const T = f / 30, cv = document.getElementById('c'), c = cv.getContext('2d'); resetCtx(c); bgN(c, T);
  const i = shotAt(T), sh = SH[i], lt = T - sh.t0, D = (SH[i + 1] ? SH[i + 1].t0 : END) - sh.t0, punch = 1 + .05 * Math.exp(-lt * 7), k = (1 + sh.push * sm2(cl(lt / D))) * punch;
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round'; c.translate(960, 540); c.scale(k, k); c.translate(-960, -540); sh.fn(c, lt, T); c.restore();
  const hb = (() => { const k = Math.floor(T * 3), h = hash2(k, 7); return h < .3 ? Math.exp(-Math.pow((T * 3 - k) * 3 - .2, 2) * 20) * (.5 + h) : 0; })();
  postN(c, T, cv, Math.max(Math.exp(-lt * 10), NS.rgb ? hb : 0));
  resetCtx(c); const fin = 1 - cl(T / .5), fout = cl((T - (END - .6)) / .6), bk = Math.max(fin, fout); if (bk > 0) { c.fillStyle = `rgba(0,0,0,${bk})`; c.fillRect(0, 0, W, H); }
  return q ? cv.toDataURL('image/jpeg', q) : null;
};
