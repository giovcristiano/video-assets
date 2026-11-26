// PINSCREEN engine: a physical board of pins lit by a low raking lamp.
// Scenes paint a TONE image (white = pins pushed in = light board, black = pins pulled out = long shadows).
// Each pin samples the tone, gets a height, and is drawn as a head + directional shadow streak.
(function(){
const PS = {};
const BW = 1920, BH = 1080;          // board units (= design space at lens zoom 1)
const P = 10;                         // pin pitch in board units -> 192 x 108 pins
const COLS = Math.round(BW / P) + 2, ROWS = Math.round(BH / P) + 2;
const TS = 0.2;                       // tone canvas scale (board -> tone px)
const TW = Math.round(BW * TS), TH = Math.round(BH * TS);
const NL = 20;                        // height levels (sprites)
const SH_ANG = 0.62;                  // shadow direction (rad below horizontal, light from the upper left)
const SDX = Math.cos(SH_ANG), SDY = Math.sin(SH_ANG);
const LMAX = 2.1;                     // longest shadow in pitches
PS.BW = BW; PS.BH = BH; PS.P = P; PS.TS = TS; PS.TW = TW; PS.TH = TH;

const hsh = (a, b) => { let x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
PS.hsh = hsh;

// ---------- pins: fixed positions on the board (staggered rows, slight hand-made irregularity) ----------
const N = COLS * ROWS;
const PX = new Float32Array(N), PY = new Float32Array(N), PB = new Float32Array(N), PR = new Float32Array(N);
for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
  const k = j * COLS + i;
  PX[k] = (i - 1) * P + (j & 1 ? P * 0.5 : 0) + (hsh(i, j) - 0.5) * P * 0.10;
  PY[k] = (j - 1) * P + (hsh(j + 7, i) - 0.5) * P * 0.10;
  PB[k] = (hsh(i * 3.1, j * 1.7) - 0.5);                  // static bias (a pin that never sits quite right)
  PR[k] = hsh(i + 91.3, j + 13.7);                          // random per pin
}
PS.N = N; PS.PX = PX; PS.PY = PY; PS.COLS = COLS; PS.ROWS = ROWS;

// ---------- tone canvases ----------
function mkTone(){ const c = document.createElement('canvas'); c.width = TW; c.height = TH;
  const x = c.getContext('2d', { willReadFrequently: true }); return { c, x }; }
PS.tones = [mkTone(), mkTone()];

// begin painting a tone image in board coordinates
PS.begin = function(slot){
  const T = PS.tones[slot], x = T.x;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none';
  x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH);
  x.setTransform(TS, 0, 0, TS, 0, 0);
  return x;
};
// read heights for all pins: h = darkness (0 = flush, 1 = fully out)
PS.heights = function(slot, out){
  const d = PS.tones[slot].x.getImageData(0, 0, TW, TH).data;
  for (let k = 0; k < N; k++) {
    let fx = (PX[k] + SDX * P * 0.8) * TS - 0.5, fy = (PY[k] + SDY * P * 0.8) * TS - 0.5;   // sample where the shadow will land
    if (fx < 0) fx = 0; if (fy < 0) fy = 0; if (fx > TW - 1.001) fx = TW - 1.001; if (fy > TH - 1.001) fy = TH - 1.001;
    const x0 = fx | 0, y0 = fy | 0, ax = fx - x0, ay = fy - y0, i = (y0 * TW + x0) * 4;
    const a = d[i + 1], b = d[i + 5], c = d[i + TW * 4 + 1], e = d[i + TW * 4 + 5];
    const v = (a + (b - a) * ax) * (1 - ay) + (c + (e - c) * ax) * ay;
    out[k] = 1 - v / 255;
  }
  return out;
};
PS.HA = new Float32Array(N); PS.HB = new Float32Array(N);

// ---------- transitions: the artist re-pins the board ----------
// kind: 'roll' (roller sweep, dir [dx,dy]), 'ring' (hand presses from a point, ripples outward),
//       'sag' (pins drop, image sinks away), 'patch' (re-pinned area by area)
PS.mix = function(HA, HB, u, tr, out){
  const kind = tr.kind || 'roll';
  const band = tr.band || 0.035;
  for (let k = 0; k < N; k++) {
    const x = PX[k] / BW, y = PY[k] / BH;
    let s;
    if (kind === 'roll') { const dx = tr.dir ? tr.dir[0] : 1, dy = tr.dir ? tr.dir[1] : 0;
      s = (dx >= 0 ? x : 1 - x) * Math.abs(dx) + (dy >= 0 ? y : 1 - y) * Math.abs(dy);
      s /= (Math.abs(dx) + Math.abs(dy)); s += (H.noise(y * 9 + x * 3, 4) * 0.018); }
    else if (kind === 'ring') { const cx = tr.c ? tr.c[0] : 0.5, cy = tr.c ? tr.c[1] : 0.5;
      s = Math.hypot((x - cx) * 1.78, y - cy) / 1.6 + H.noise(Math.atan2(y - cy, x - cx) * 3, 2) * 0.02; }
    else if (kind === 'sag') { s = y * 0.55 + PR[k] * 0.45; }
    else { s = (H.noise(x * 6 + 0.5, 3) * 0.5 + H.noise(y * 5 + 0.5, 8) * 0.5) * 0.5 + 0.5; s = s * 0.8 + PR[k] * 0.2; }
    const f = u * (1 + 2 * band) - band;            // front position
    const dd = f - s;                                 // >0 : already re-pinned
    let h;
    if (dd > band) { const q = dd - band; h = HB[k] * (1 + 0.32 * Math.sin(q * 70) * Math.exp(-q * 14)); }
    else if (dd < -band) { const q = -dd - band; h = HA[k] + 0.22 * Math.exp(-q * 30) * (kind === 'sag' ? -1 : 1); }
    else { const w = (dd + band) / (2 * band); h = (kind === 'sag' ? 0.0 : 0.04) + (1 - Math.sin(w * Math.PI)) * 0.1 * (w < .5 ? HA[k] : HB[k]); }
    out[k] = h;
  }
  return out;
};

// ---------- sprites: pin head + shadow streak, cached per on-screen pitch ----------
let spriteCache = { key: -1 };
const ATL = document.createElement('canvas'); ATL.width = 2048; ATL.height = 1024; const AX = ATL.getContext('2d');
function makeSprites(pd){   // pd = pitch in device px; all levels packed into one atlas (one GPU texture)
  const key = Math.round(pd * 4);
  if (spriteCache.key === key) return spriteCache;
  const L = LMAX * pd, padL = pd * 0.7, w = Math.ceil(padL + L * SDX + pd * 1.4), hgt = Math.ceil(padL + L * SDY + pd * 1.4);
  const ox = padL, oy = padL, perRow = Math.max(1, Math.floor(4096 / w)), rows = Math.ceil(NL / perRow);
  const needW = Math.min(4096, perRow * w), needH = rows * hgt;
  if (ATL.width < needW || ATL.height < needH) { ATL.width = Math.max(ATL.width, needW); ATL.height = Math.max(ATL.height, needH); }
  const x = AX; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, ATL.width, ATL.height);
  const cells = [];
  for (let l = 0; l < NL; l++) {
    const h = l / (NL - 1), cxp = (l % perRow) * w, cyp = Math.floor(l / perRow) * hgt;
    cells.push([cxp, cyp]);
    x.save(); x.beginPath(); x.rect(cxp, cyp, w, hgt); x.clip(); x.translate(cxp + ox, cyp + oy);
    drawPin(x, h, pd, L);
    x.restore();
  }
  spriteCache = { key, cells, ox, oy, w, h: hgt };
  return spriteCache;
}
function drawPin(x, h, pd, L){
    // shadow: a tapered wedge from the pin base along the light direction, soft at the far end (penumbra)
    const len = 0.15 * pd + h * L, w0 = pd * (0.2 + 0.25 * h), w1 = pd * (0.3 + 1.25 * h);
    if (h > 0.01) {
      const nx = -SDY, ny = SDX, ex = SDX * len, ey = SDY * len;
      const g = x.createLinearGradient(0, 0, ex, ey);
      const a0 = 0.5 + 0.5 * h;
      g.addColorStop(0, `rgba(16,10,6,${a0})`); g.addColorStop(0.6, `rgba(18,12,7,${a0 * 0.92})`); g.addColorStop(1, `rgba(26,17,10,${0.05 + 0.5 * h * h})`);
      x.fillStyle = g; x.beginPath();
      x.moveTo(nx * w0 * 0.5, ny * w0 * 0.5); x.lineTo(ex + nx * w1 * 0.5, ey + ny * w1 * 0.5);
      x.lineTo(ex - nx * w1 * 0.5, ey - ny * w1 * 0.5); x.lineTo(-nx * w0 * 0.5, -ny * w0 * 0.5); x.closePath(); x.fill();
    }
    // pin head: steel, lit from the upper left; pins standing out catch more light
    const r = pd * (0.13 + 0.05 * h);
    x.fillStyle = `rgba(30,22,14,${0.12 + 0.55 * h})`; x.beginPath(); x.arc(r * 0.3, r * 0.3, r * 1.1, 0, 7); x.fill();
    const hg = x.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.05, 0, 0, r);
    const hi = 205 + 50 * h, lo = 150 - 70 * h;
    hg.addColorStop(0, `rgb(${hi},${hi - 8},${hi - 26})`); hg.addColorStop(0.5, `rgb(${lo + 40},${lo + 32},${lo + 18})`); hg.addColorStop(1, `rgb(${lo - 30},${lo - 36},${lo - 44})`);
    x.fillStyle = hg; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
}

// ---------- board render ----------
// lens: {z, cx, cy} board point at the screen centre, z = zoom
PS.render = function(ctx, Hs, lens, t){
  const k = ctx.canvas.width / 1920;            // device px per design unit
  const z = lens.z, cx = lens.cx, cy = lens.cy;
  const pd = P * z * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const W = ctx.canvas.width, Hh = ctx.canvas.height;
  // the white board under a raking lamp: bright pool upper left, falling off to the right
  const lx = (-0.05 * W), ly = -0.1 * Hh;
  const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, W * 1.35);
  g.addColorStop(0, '#f6ecd8'); g.addColorStop(0.5, '#e8dbc1'); g.addColorStop(0.9, '#cdbd9f'); g.addColorStop(1, '#bcaa8b');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Hh);
  const S = makeSprites(pd), cells = S.cells, ox = S.ox, oy = S.oy, sw = S.w, sh = S.h;
  // visible pin range
  const bx0 = cx - 960 / z - P * 4, bx1 = cx + 960 / z + P, by0 = cy - 540 / z - P * 2, by1 = cy + 540 / z + P;
  const i0 = Math.max(0, Math.floor(bx0 / P)), i1 = Math.min(COLS - 1, Math.ceil(bx1 / P) + 1);
  const j0 = Math.max(0, Math.floor(by0 / P)), j1 = Math.min(ROWS - 1, Math.ceil(by1 / P) + 1);
  const fr = Math.floor(t * 12 + 1e-6);
  const sx = z * k, offx = (960 - cx * z) * k - ox, offy = (540 - cy * z) * k - oy;
  // draw from bottom-right to top-left so shadows fall over the pins they reach
  for (let j = j1; j >= j0; j--) {
    for (let i = i1; i >= i0; i--) {
      const q = j * COLS + i;
      // hand-pinning boil: each frame the artist re-sets pins, never exactly the same
      let h = Hs[q] + PB[q] * 0.07 + (hsh(q, fr) - 0.5) * 0.07;
      if (h < 0) h = 0; else if (h > 1) h = 1;
      h = Math.pow(h, 1.3);
      const l = (h * (NL - 1) + 0.5) | 0;
      const c = cells[l]; ctx.drawImage(ATL, c[0], c[1], sw, sh, (PX[q] * sx + offx) | 0, (PY[q] * sx + offy) | 0, sw, sh);
    }
  }
  ctx.restore();
};

// ---------- the lamp, the lens, the film ----------
let grain = null;
PS.setup = function(){
  grain = [];
  for (let n = 0; n < 4; n++) {
    const c = document.createElement('canvas'); c.width = 480; c.height = 270; const x = c.getContext('2d');
    const im = x.createImageData(480, 270), r = H.rng(77 + n);
    for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (r() - 0.5) * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    x.putImageData(im, 0, 0); grain.push(c);
  }
};
PS.post = function(ctx, t, o = {}){
  const fr = Math.floor(t * 12 + 1e-6);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const W = ctx.canvas.width, Hh = ctx.canvas.height;
  // lamp flicker (each frame photographed separately)
  const fl = (hsh(fr, 3.3) - 0.5) * 0.07 + (o.dim || 0);
  if (fl > 0) { ctx.fillStyle = `rgba(20,12,6,${fl})`; ctx.fillRect(0, 0, W, Hh); }
  else { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,236,200,${-fl * 0.6})`; ctx.fillRect(0, 0, W, Hh); ctx.globalCompositeOperation = 'source-over'; }
  // vignette of the lens
  const v = ctx.createRadialGradient(W * 0.48, Hh * 0.46, Hh * 0.35, W * 0.5, Hh * 0.5, W * 0.72);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(18,10,4,0.5)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, Hh);
  // film grain
  ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.16;
  const gi = grain[fr % 4]; ctx.drawImage(gi, -(fr * 37 % 60), -(fr * 23 % 40), W + 80, Hh + 60);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
};

// ---------- tone painting helpers (board coords) ----------
PS.gr = v => { v = Math.max(0, Math.min(1, v)); const c = Math.round(v * 255); return `rgb(${c},${c},${c})`; };
PS.gra = (v, a) => { v = Math.max(0, Math.min(1, v)); const c = Math.round(v * 255); return `rgba(${c},${c},${c},${a})`; };
PS.glow = function(x, cx, cy, r, v, a = 1){
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, PS.gra(v, a)); g.addColorStop(1, PS.gra(v, 0));
  x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2);
};
PS.vgrad = function(x, y0, y1, v0, v1, X0 = 0, X1 = BW){
  const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, PS.gr(v0)); g.addColorStop(1, PS.gr(v1));
  x.fillStyle = g; x.fillRect(X0, y0, X1 - X0, y1 - y0);
};
// words pressed into the pins: letters pushed in (light) with a dark rim the press leaves around them
PS.press = function(x, str, cx, cy, size, o = {}){
  x.save();
  x.font = `${size}px "Abril Fatface", serif`; x.textAlign = o.align || 'center'; x.textBaseline = 'middle';
  if (o.track) x.letterSpacing = o.track + 'px';
  if (o.rot) { x.translate(cx, cy); x.rotate(o.rot); cx = 0; cy = 0; }
  const v = o.v != null ? o.v : 1, rim = o.rim != null ? o.rim : 0;
  if (o.reveal != null && o.reveal < 1) {   // pressed letter by letter, left to right
    const m = x.measureText(str).width; const xl = (o.align === 'left' ? cx : cx - m / 2);
    x.beginPath(); x.rect(xl - 20, cy - size, (m + 40) * o.reveal, size * 2); x.clip();
  }
  x.lineJoin = 'round';
  x.strokeStyle = PS.gr(rim); x.lineWidth = size * (o.rimW || 0.16); x.strokeText(str, cx, cy);
  x.fillStyle = PS.gr(v * 0.8); x.fillText(str, cx + size * 0.02, cy + size * 0.02);
  x.fillStyle = PS.gr(v); x.fillText(str, cx, cy);
  x.restore();
};
window.PS = PS;
})();
