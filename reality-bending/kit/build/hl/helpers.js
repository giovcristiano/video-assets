// ---------- shared helpers ----------
const W = 1920, H = 1080, FPS = 30, TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const inv = (a, b, x) => clamp((x - a) / (b - a));
const E = {
  inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  out: t => 1 - Math.pow(1 - t, 3),
  out5: t => 1 - Math.pow(1 - t, 5),
  in: t => t * t * t,
  in2: t => t * t,
  sine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  outBack: (t, s = 1.70158) => { const c3 = s + 1; return 1 + c3 * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); },
  outElastic: t => { if (t <= 0) return 0; if (t >= 1) return 1; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1; },
};
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(x, y) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return lerp(lerp(a, b, u), lerp(c, d, u), v) * 2 - 1;
}
const noise1 = (x, s = 0) => noise2(x, s * 17.31);
function fbm(x, y, o = 4) { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * noise2(x * f + i * 31.7, y * f - i * 11.3); f *= 2; a *= .5; } return s; }
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }

// word timing for current scene
let WORDS = [];
function wt(word, n = 0, fallback = 0) { let k = 0; for (const w of WORDS) { if (w.w === word) { if (k === n) return w.t0; k++; } } return fallback; }

// polylines
function cumLen(pts) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return L; }
function polyPartial(ctx, pts, frac, cum) {
  if (frac <= 0 || pts.length < 2) return;
  cum = cum || cumLen(pts);
  const total = cum[cum.length - 1], target = total * clamp(frac);
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    if (cum[i] <= target) ctx.lineTo(pts[i][0], pts[i][1]);
    else { const s = (target - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], s), lerp(pts[i - 1][1], pts[i][1], s)); break; }
  }
}
function pointAt(pts, frac, cum) {
  cum = cum || cumLen(pts); const total = cum[cum.length - 1], target = total * clamp(frac);
  for (let i = 1; i < pts.length; i++) if (cum[i] >= target) { const s = (target - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return [lerp(pts[i - 1][0], pts[i][0], s), lerp(pts[i - 1][1], pts[i][1], s), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; }
  const n = pts.length - 1; return [pts[n][0], pts[n][1], 0];
}
function bez(p0, p1, p2, p3, n = 32) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
function quadPts(p0, c, p1, n = 16) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]); } return o; }
function circlePts(cx, cy, r, n = 64, a0 = 0, a1 = TAU, ry) { ry = ry ?? r; const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * ry]); } return o; }
function linePts(a, b, n = 12) { const o = []; for (let i = 0; i <= n; i++) o.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]); return o; }
function chain(...segs) { const o = []; for (const s of segs) for (const p of s) o.push(p); return o; }
function wobble(pts, amp, scale, seed) {
  const cum = cumLen(pts); const o = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const d = noise2(cum[i] * scale, seed * 7.13) * amp;
    o.push([pts[i][0] + nx * d, pts[i][1] + ny * d]);
  }
  return o;
}
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

// textures
function grainTiles(n, size, amp, seed = 1, mono = true) {
  const R = rng(seed), tiles = [];
  for (let k = 0; k < n; k++) {
    const [c, g] = mk(size, size); const id = g.createImageData(size, size); const d = id.data;
    for (let i = 0; i < d.length; i += 4) { const v = 128 + (R() + R() + R() - 1.5) * amp; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    g.putImageData(id, 0, 0); tiles.push(c);
  }
  return tiles;
}
function drawGrain(ctx, tiles, t, alpha = .1, op = 'overlay', scale = 1) {
  const f = Math.floor(t * FPS); const R = rng(f * 7 + 3); const tile = tiles[f % tiles.length];
  ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = op;
  const s = tile.width * scale, ox = -R() * s, oy = -R() * s;
  for (let y = oy; y < H; y += s) for (let x = ox; x < W; x += s) ctx.drawImage(tile, x, y, s, s);
  ctx.restore();
}
function makeVignette(inner = .45, outer = .95, alpha = .6, color = '0,0,0') {
  const [c, g] = mk(W, H);
  const gr = g.createRadialGradient(W / 2, H / 2, H * inner, W / 2, H / 2, W * outer * .62);
  gr.addColorStop(0, `rgba(${color},0)`); gr.addColorStop(1, `rgba(${color},${alpha})`);
  g.fillStyle = gr; g.fillRect(0, 0, W, H); return c;
}
// reveal an offscreen image left->right with a soft edge
function revealLR(ctx, img, x, y, prog, soft = 80) {
  if (prog <= 0) return; if (prog >= 1) { ctx.drawImage(img, x, y); return; }
  const [c, g] = revealLR.buf || (revealLR.buf = mk(W, H));
  g.clearRect(0, 0, img.width + 4, img.height + 4);
  g.globalCompositeOperation = 'source-over'; g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'destination-in';
  const edge = prog * (img.width + soft);
  const gr = g.createLinearGradient(edge - soft, 0, edge, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, img.width, img.height);
  g.globalCompositeOperation = 'source-over';
  ctx.drawImage(c, 0, 0, img.width, img.height, x, y, img.width, img.height);
}
function textCanvas(str, font, color, opts = {}) {
  const [m, mg] = mk(10, 10); mg.font = font; if (opts.ls) mg.letterSpacing = opts.ls;
  const w = Math.ceil(mg.measureText(str).width) + 40, h = Math.ceil(opts.h || 200);
  const [c, g] = mk(w, h); g.font = font; if (opts.ls) g.letterSpacing = opts.ls; g.fillStyle = color; g.textBaseline = 'middle';
  if (opts.shadow) { g.shadowColor = opts.shadow; g.shadowBlur = opts.blur || 0; }
  g.fillText(str, 20, h / 2); return c;
}

// style label overlay (same on every scene so it never colours the style)
function drawLabel(ctx, n, name) {
  ctx.save();
  ctx.font = '600 22px Inter'; ctx.letterSpacing = '3px';
  const num = String(n).padStart(2, '0'), txt = name.toUpperCase();
  const tw = ctx.measureText(txt).width;
  const x = 64, y = 54, h = 48, pad = 18, nw = 46;
  ctx.fillStyle = 'rgba(12,12,16,0.62)'; rrect(ctx, x, y, nw + pad * 2 + tw + 8, h, 24); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; rrect(ctx, x + 5, y + 5, nw, h - 10, 19); ctx.fill();
  ctx.fillStyle = '#101014'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.letterSpacing = '1px';
  ctx.fillText(num, x + 5 + nw / 2 + 0.5, y + h / 2 + 1);
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.letterSpacing = '3px';
  ctx.fillText(txt, x + nw + pad + 4, y + h / 2 + 1);
  ctx.restore();
}
const SCENES = [];
const FULLS = [];
let FULL = false;
