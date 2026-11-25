// Shared cues (absolute seconds in the black hole sample, first 21.4 s) and physics helpers.
export const Q = { open: .80, eyes: 1.27, nothing: 2.21, beneath: 2.65, no1: 3.72, ground: 3.92, no2: 4.66, ship: 4.81, just: 5.75, perfect: 6.02, black: 6.61, circle: 6.95, swallowing: 7.66, stars: 8.26, ring: 9.59, fire: 9.95, burning: 10.41, edge: 11.23, B2: 12.14, falling: 12.56, hole: 13.57, B3: 14.32, edge3: 14.77, event: 15.58, horizon: 15.92, cross: 16.94, nothing3: 17.88, light: 18.91, out: 20.38, END: 21.4 };
export const NFRAMES = Math.round(21.4 * 30);
// Light rays past a Schwarzschild black hole, in the equatorial plane. Units: rs = 1.
// Uses the photon-orbit equation x'' = -1.5 h^2 x / r^5 (h = impact parameter), which is exact for null geodesics.
export function photonPaths(bs, x0 = 16, ymax = 12) {
  return bs.map(b => { let x = -x0, y = b, vx = 1, vy = 0; const h2 = b * b, P = [[x, y]]; let cap = false;
    for (let i = 0; i < 60000; i++) { const r = Math.hypot(x, y); if (r < 1.0) { cap = true; break; } if (x > x0 * 1.6 || Math.abs(y) > ymax || (x > 0 && r > x0 * 1.6)) break;
      const dt = Math.min(Math.max(.004 * r * r, .002), .05); const a = -1.5 * h2 / Math.pow(r, 5); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt; if (i % 3 === 0) P.push([x, y]); }
    const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { b, P, L, cap }; }); }
export function along(path, s) { const { P, L } = path; if (s <= 0) return P[0]; if (s >= L[L.length - 1]) return P[P.length - 1]; let lo = 0, hi = L.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] < s) lo = m; else hi = m; } const f = (s - L[lo]) / (L[hi] - L[lo] || 1); return [P[lo][0] + (P[hi][0] - P[lo][0]) * f, P[lo][1] + (P[hi][1] - P[lo][1]) * f]; }
export const SHADOW = 1.5 * Math.sqrt(3); // apparent shadow radius in rs (2.598)
