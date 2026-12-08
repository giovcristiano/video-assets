// Subway Surfers film: fonts (Lilita One and Nunito for the game-style devices, Permanent Marker for graffiti, Montserrat; all SIL OFL / Apache). Earlier list: (VT323 for the security-monitor devices, Montserrat for labels, Source Serif 4 for paper, IBM Plex Mono; all SIL OFL) and small maths.
import {staticFile, delayRender, continueRender} from 'remotion';
if (typeof document !== 'undefined' && !window.__fontsStarted) {
  window.__fontsStarted = true;
  const h = delayRender('fonts');
  const F = (fam, file, d = {}) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, d);
  const faces = [F('Montserrat', 'montserrat-latin-wght-normal.woff2', {weight: '100 900'}), F('IBM Plex Mono', 'ibm-plex-mono-latin-400-normal.woff2', {weight: '400'}), F('IBM Plex Mono', 'ibm-plex-mono-latin-600-normal.woff2', {weight: '600'}), F('Nunito', 'nunito-latin-700-normal.woff2', {weight: '700'}), F('Nunito', 'nunito-latin-800-normal.woff2', {weight: '800'}), F('Nunito', 'nunito-latin-900-normal.woff2', {weight: '900'}), F('Nunito', 'nunito-latin-400-normal.woff2', {weight: '400'}), F('Nunito', 'nunito-latin-600-normal.woff2', {weight: '600'}), F('Lilita One', 'lilita-one-latin-400-normal.woff2', {weight: '400'}), F('Permanent Marker', 'permanent-marker-latin-400-normal.woff2', {weight: '400'}), F('Pixelify Sans', 'pixelify-sans-latin-400-normal.woff2', {weight: '400'}), F('Pixelify Sans', 'pixelify-sans-latin-500-normal.woff2', {weight: '500'}), F('Pixelify Sans', 'pixelify-sans-latin-600-normal.woff2', {weight: '600'}), F('Pixelify Sans', 'pixelify-sans-latin-700-normal.woff2', {weight: '700'}), F('VT323', 'vt323-latin-400-normal.woff2', {weight: '400'}), F('Source Serif 4', 'source-serif-4-latin-400-normal.woff2', {weight: '400'}), F('Source Serif 4', 'source-serif-4-latin-700-normal.woff2', {weight: '700'}), F('Source Serif 4', 'source-serif-4-latin-800-normal.woff2', {weight: '800'})];
  Promise.all(faces.map(f => f.load().then(ff => document.fonts.add(ff)))).then(() => continueRender(h)).catch(e => { console.error('font load failed', e); continueRender(h); });
}
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = x => 1 - Math.pow(1 - clamp(x), 3);
export const eo5 = x => 1 - Math.pow(1 - clamp(x), 5);
export const ei = x => Math.pow(clamp(x), 2.2);
export const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const lerp = (a, b, k) => a + (b - a) * k;
export const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
