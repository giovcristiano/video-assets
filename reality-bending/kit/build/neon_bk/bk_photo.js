// Bookatory sample: real photos worked into the Neon 2 world.
// Photos are drawn AFTER the bloom pass (so they stay crisp and true to life) but before the vignette.
// In a shot: photoN(c, key, {x,y,w,h,rot,t0,a,frame,over,...}) draws the neon frame in-shot (it blooms like every other line)
// and queues the photo itself; PHDRAW replays the queue in postN with the transform the shot used.
const PHIMG = {}; let PHQ = [], PHA = 1;
async function loadPhotos() { const P = window.PHOTOS || {}; await Promise.all(Object.entries(P).map(async ([k, src]) => { const im = new Image(); im.src = src; try { await im.decode(); PHIMG[k] = im; } catch (e) { console.error('photo ' + k + ' failed'); } })); }
function rrPath(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r); c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r); c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r); c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r); c.closePath(); }
function rrPts(x, y, w, h, r, n = 6) { const P = [], q = (cx, cy, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI / 2; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  P.push([x + w / 2, y]); q(x + w - r, y + r, -Math.PI / 2); q(x + w - r, y + h - r, 0); q(x + r, y + h - r, Math.PI / 2); q(x + r, y + r, Math.PI); P.push([x + w / 2, y]); return P; }
// t = local time since the photo's cue (seconds). Returns the reveal 0..1.
function photoN(c, key, o) { use('photoN'); const { x, y, w, h, t, rot = 0, a = 1, frame = NP.a, fw = 5, shape = 'rect', r = 14, zoom = [1.04, 1.12], pan = [0, 0, 0, 0], fx = .5, fy = .5, dur = 8, over, inset = 9, spill = .18, pdelay = 0 } = o;
  if (t < 0 || a <= .01) return 0; const M0 = c.getTransform(), fu = uu(t, 0, .55, EZ.io), pu = uu(t, pdelay + .2, .7, EZ.io), kb = cl((t - pdelay) / dur);
  c.save(); c.translate(x, y); c.rotate(rot);
  if (shape === 'rect') { const P = rrPts(-w / 2 - inset, -h / 2 - inset, w + inset * 2, h + inset * 2, r + inset); don(c, P, fu, frame, fw, a); if (fu >= 1) nl(c, P, frame, fw, a); }
  G(c, 0, 0, Math.max(w, h) * .75, col(frame), spill * a * pu);
  PHQ.push({ key, M: c.getTransform(), w, h, shape, r, a: a * pu * PHA, flash: 1 - pu, zoom: lerp(zoom[0], zoom[1], kb), px: lerp(pan[0], pan[2], EZ.io(kb)), py: lerp(pan[1], pan[3], EZ.io(kb)), fx, fy, over, ov: a * PHA, M0 });
  c.restore(); return pu; }
function PHDRAW(c) { for (const e of PHQ) { if (e.a <= .01) continue; c.save(); c.setTransform(e.M); c.globalCompositeOperation = 'source-over'; c.globalAlpha = e.a;
    if (e.shape === 'circle') { c.beginPath(); c.arc(0, 0, e.w / 2, 0, TAU); } else rrPath(c, -e.w / 2, -e.h / 2, e.w, e.h, e.r); c.clip();
    const im = PHIMG[e.key];
    if (im) { const s = Math.max(e.w / im.width, e.h / im.height) * e.zoom, dw = im.width * s, dh = im.height * s, ox = (dw - e.w), oy = (dh - e.h);
      const dx = -e.w / 2 - ox * cl(e.fx + e.px * .5), dy = -e.h / 2 - oy * cl(e.fy + e.py * .5); c.drawImage(im, dx, dy, dw, dh); }
    else { const g = c.createLinearGradient(-e.w / 2, -e.h / 2, e.w / 2, e.h / 2); g.addColorStop(0, '#2b3350'); g.addColorStop(1, '#12162a'); c.fillStyle = g; c.fillRect(-e.w / 2, -e.h / 2, e.w, e.h); c.fillStyle = 'rgba(255,255,255,.35)'; c.font = '600 26px Inter'; c.textAlign = 'center'; c.fillText('PHOTO: ' + e.key, 0, 9); }
    // sit the photo in the dark world: a soft inner vignette, and a quick light flash while it develops
    const R = Math.hypot(e.w, e.h) / 2, vg = c.createRadialGradient(0, 0, R * .45, 0, 0, R); vg.addColorStop(0, 'rgba(0,0,8,0)'); vg.addColorStop(1, 'rgba(0,0,8,.42)'); c.fillStyle = vg; c.fillRect(-e.w / 2, -e.h / 2, e.w, e.h);
    if (e.flash > .01) { c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,240,220,${.35 * e.flash})`; c.fillRect(-e.w / 2, -e.h / 2, e.w, e.h); }
    c.restore();
    if (e.over) { c.save(); c.setTransform(e.M0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = e.ov; c.lineCap = 'round'; c.lineJoin = 'round'; e.over(c); c.restore(); } } }
