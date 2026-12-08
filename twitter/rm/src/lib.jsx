// Twitter to X film: fonts and small maths. Hanken Grotesk (SIL OFL), a plain grotesk in the spirit of Twitter's own Chirp, which is not open-licensed.
// The components ask for the family 'DM Sans' (the kit's name for the text face): here that name is served by the Hanken Grotesk files. DM Mono stays for small labels.
import {staticFile, delayRender, continueRender} from 'remotion';

if (typeof document !== 'undefined' && !window.__fontsStarted) {
  window.__fontsStarted = true;
  const h = delayRender('fonts');
  const F = (fam, file, d = {}) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, d);
  const faces = [
    F('DM Sans', 'hanken-grotesk-latin-400-normal.woff2', {weight: '400'}), F('DM Sans', 'hanken-grotesk-latin-500-normal.woff2', {weight: '500'}),
    F('DM Sans', 'hanken-grotesk-latin-600-normal.woff2', {weight: '600'}), F('DM Sans', 'hanken-grotesk-latin-700-normal.woff2', {weight: '700'}),
    F('Barlow Condensed', 'barlow-condensed-latin-600-normal.woff2', {weight: '600'}), F('Barlow Condensed', 'barlow-condensed-latin-700-normal.woff2', {weight: '700'}),
    F('DM Mono', 'dm-mono-latin-400-normal.woff2', {weight: '400'}), F('DM Mono', 'dm-mono-latin-500-normal.woff2', {weight: '500'}),
  ];
  Promise.all(faces.map(f => f.load().then(ff => document.fonts.add(ff)))).then(() => continueRender(h))
    .catch(e => { console.error('font load failed', e); continueRender(h); });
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
// quadratic and cubic Bezier points
export const q2 = (p0, p1, p2, u) => [(1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]];
export const pad2 = n => String(Math.floor(n)).padStart(2, '0');
export const clock = s => { s = Math.max(0, s); return `${pad2(s / 3600)}:${pad2((s % 3600) / 60)}:${pad2(s % 60)}`; };
