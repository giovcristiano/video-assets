// Text check (only when rendered with inputProps {probe: true}): after each frame lays out, report every piece of text that runs
// outside its own box (a pill, card or panel with a background), outside a clipping parent, or off the frame.
import React, {useLayoutEffect} from 'react';
import {getInputProps, delayRender, continueRender, useCurrentFrame} from 'remotion';
const ON = !!getInputProps().probe;
const boxy = cs => (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') || cs.overflow === 'hidden' || cs.backgroundImage !== 'none';
export const Probe = () => { const f = useCurrentFrame();
  useLayoutEffect(() => { if (!ON) return; const h = delayRender('probe'); requestAnimationFrame(() => requestAnimationFrame(() => {
    const out = []; const seen = []; const root = document.getElementById('remotion-probe-root') || document.body; const fr = root.getBoundingClientRect();
    const sx = fr.width / 1920, sy = fr.height / 1080;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const txt = n.textContent.trim(); if (!txt) continue; const el = n.parentElement; const cs = getComputedStyle(el);
      if (cs.opacity === '0' || cs.visibility === 'hidden') continue; let op = 1, e2 = el; while (e2) { op *= +getComputedStyle(e2).opacity; e2 = e2.parentElement; } if (op < .5) continue;
      const r = document.createRange(); r.selectNodeContents(n); const rects = [...r.getClientRects()].filter(q => q.width > 0); if (!rects.length) continue;
      const L = Math.min(...rects.map(q => q.left)), R = Math.max(...rects.map(q => q.right)), T = Math.min(...rects.map(q => q.top)), B = Math.max(...rects.map(q => q.bottom));
      const rel = v => Math.round(v); seen.push({txt: txt.slice(0, 40), rects});
      if (L < fr.left - 2 || R > fr.right + 2 || T < fr.top - 2 || B > fr.bottom + 2) out.push({k: 'frame', txt: txt.slice(0, 60), L: rel((L - fr.left) / sx), R: rel((R - fr.left) / sx), T: rel((T - fr.top) / sy), B: rel((B - fr.top) / sy)});
      let p = el; while (p && p !== document.body) { const pc = getComputedStyle(p); if (p !== el || true) { if (boxy(pc) && p.getBoundingClientRect().width < fr.width * .98) { const b = p.getBoundingClientRect();
            const pl = parseFloat(pc.paddingLeft) * .4, pr = parseFloat(pc.paddingRight) * .4;
            const over = Math.max(b.left + pl - L, R - (b.right - pr), b.top - T - 2, B - b.bottom - 2);
            if (over > 3 * sx) out.push({k: 'box', txt: txt.slice(0, 60), over: rel(over / sx), box: [rel((b.left - fr.left) / sx), rel((b.top - fr.top) / sy), rel(b.width / sx), rel(b.height / sy)]});
            break; } }
        p = p.parentElement; } }
    for (let i = 0; i < seen.length; i++) for (let j = i + 1; j < seen.length; j++) { let ov = 0, ai = 0, aj = 0;
      for (const p of seen[i].rects) { ai += p.width * p.height; for (const q of seen[j].rects) { const w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top); if (w > 0 && h > 0) ov += w * h; } }
      for (const q of seen[j].rects) aj += q.width * q.height;
      if (ov > .15 * Math.min(ai, aj)) out.push({k: 'overlap', a: seen[i].txt, b: seen[j].txt}); }
    if (out.length) console.log('PROBE ' + JSON.stringify(out)); continueRender(h); })); }, [f]);
  return null; };
