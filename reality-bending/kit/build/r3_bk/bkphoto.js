// Real photos inside the Cosmic Flat look: taped / pinned prints and photo-filled panels.
import { TAU, cl, lerp, EZ, uu } from '/common.js';
export const IMG = {}; let SC = 1;
export async function loadPhotos(map, sc = 1) { SC = sc; await Promise.all(Object.entries(map).map(async ([k, src]) => { const im = new Image(); im.src = src; await im.decode(); IMG[k] = im; })); }
// draw an image to cover a w x h box at (x, y), slowly zooming (Ken Burns); fx/fy pick the crop centre
function cover(c, im, x, y, w, h, t, o) { const z = lerp(o.zoom?.[0] ?? 1.03, o.zoom?.[1] ?? 1.11, cl(t / (o.dur ?? 8))), s = Math.max(w / im.width, h / im.height) * z, dw = im.width * s, dh = im.height * s;
  const px = (o.pan ? lerp(o.pan[0], o.pan[1], EZ.io(cl(t / (o.dur ?? 8)))) : 0); c.drawImage(im, x - (dw - w) * cl((o.fx ?? .5) + px), y - (dh - h) * cl(o.fy ?? .5), dw, dh); }
// a printed photo centred on the origin: paper border, soft drop shadow, a quick "develop" from white, tape or a fridge magnet on top
export function print(c, key, w, h, t, o = {}) { const im = IMG[key]; if (!im || t < -.05) return; const b = o.b ?? 12, bb = o.bb ?? 38, W2 = w + 2 * b, H2 = h + b + bb, x0 = -W2 / 2, y0 = -H2 / 2;
  c.save(); c.shadowColor = 'rgba(6,4,30,.55)'; c.shadowBlur = 34 * SC; c.shadowOffsetY = 14 * SC; c.fillStyle = '#f4f1ea'; c.beginPath(); c.roundRect(x0, y0, W2, H2, 7); c.fill(); c.restore();
  const pg = c.createLinearGradient(x0, y0, x0 + W2, y0 + H2); pg.addColorStop(0, 'rgba(255,255,255,.5)'); pg.addColorStop(1, 'rgba(200,196,230,.25)'); c.fillStyle = pg; c.beginPath(); c.roundRect(x0, y0, W2, H2, 7); c.fill();
  c.save(); c.beginPath(); c.rect(-w / 2, y0 + b, w, h); c.clip(); cover(c, im, -w / 2, y0 + b, w, h, t, o);
  const dv = 1 - uu(t, .1, .7, EZ.o); if (dv > 0) { c.fillStyle = `rgba(255,252,240,${.85 * dv})`; c.fillRect(-w / 2, y0 + b, w, h); }
  const gl = c.createLinearGradient(-w / 2, y0 + b, w / 2, y0 + b + h); gl.addColorStop(0, 'rgba(255,255,255,.16)'); gl.addColorStop(.45, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(20,10,60,.16)'); c.fillStyle = gl; c.fillRect(-w / 2, y0 + b, w, h); c.restore();
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1.5; c.strokeRect(-w / 2, y0 + b, w, h);
  if (o.tape) { c.save(); c.translate(0, y0 + 2); c.rotate(-.05); c.fillStyle = 'rgba(255,236,190,.62)'; c.fillRect(-46, -16, 92, 32); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-46, -16, 92, 8); c.restore(); }
  if (o.pin) { c.save(); c.translate(0, y0 + 10); c.shadowColor = 'rgba(6,4,30,.5)'; c.shadowBlur = 10 * SC; c.shadowOffsetY = 5 * SC; c.fillStyle = o.pin; c.beginPath(); c.arc(0, 0, 20, 0, TAU); c.fill(); c.restore(); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.arc(-6, y0 + 4, 7, 0, TAU); c.fill(); } }
// a photo filling a panel (already clipped by the caller), with the same develop
export function fillPhoto(c, key, x, y, w, h, t, o = {}) { const im = IMG[key]; if (!im || t < -.05) return; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); cover(c, im, x, y, w, h, t, o); const dv = 1 - uu(t, .1, .7, EZ.o); if (dv > 0) { c.fillStyle = `rgba(255,252,240,${.85 * dv})`; c.fillRect(x, y, w, h); } if (o.tint) { c.fillStyle = `rgba(14,10,52,${o.tint})`; c.fillRect(x, y, w, h); } c.restore(); }
