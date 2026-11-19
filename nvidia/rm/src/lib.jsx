// Nvidia film: fonts and small maths. Archivo (open licence) stands in for Nvidia's own typeface; JetBrains Mono for the terminal.
import {staticFile, delayRender, continueRender} from 'remotion';

if (typeof document !== 'undefined' && !window.__fontsStarted) {
  window.__fontsStarted = true;
  const h = delayRender('fonts');
  const faces = [
    new FontFace('Archivo', `url(${staticFile('archivo.woff2')})`, {weight: '100 900', stretch: '62% 125%'}),
    new FontFace('JBMono', `url(${staticFile('jbmono.woff2')})`, {weight: '100 800'}),
  ];
  Promise.all(faces.map(f => f.load().then(ff => document.fonts.add(ff)))).then(() => continueRender(h))
    .catch(e => { console.error('font load failed', e); continueRender(h); });
}

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = x => 1 - Math.pow(1 - clamp(x), 3);
export const eo5 = x => 1 - Math.pow(1 - clamp(x), 5);
export const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const lerp = (a, b, k) => a + (b - a) * k;
export const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
// deterministic pseudo-random in [0,1)
export const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
