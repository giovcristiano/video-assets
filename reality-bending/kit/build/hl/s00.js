// 01 COSMIC GEOMETRY — branching futures from a single point, sacred-geometry linework, gold + ice palette
SCENES[0] = (() => {
  const O = [520, 560];
  let neb, stars = [], segs = [], leaves = [], chosen = [], vig;
  function setup() {
    // nebula: low-res fbm clouds upscaled
    const lw = 480, lh = 270; const [lc, lg] = mk(lw, lh); const id = lg.createImageData(lw, lh); const d = id.data;
    for (let y = 0; y < lh; y++) for (let x = 0; x < lw; x++) {
      const nx = x / lw, ny = y / lh;
      const n1 = fbm(nx * 3.2 + 2, ny * 3.2, 5), n2 = fbm(nx * 2.1 - 5, ny * 2.1 + 3, 4);
      const band = Math.exp(-Math.pow((ny - 0.52 + 0.18 * (nx - .5)) * 2.6, 2));
      const a = clamp((n1 * .9 + .35) * band, 0, 1), b = clamp((n2 + .3) * band * .9, 0, 1);
      const i = (y * lw + x) * 4;
      d[i] = 8 + 70 * b * b + 30 * a * a; d[i + 1] = 10 + 40 * a * a + 18 * b; d[i + 2] = 26 + 120 * a * a + 70 * b * b; d[i + 3] = 255;
    }
    lg.putImageData(id, 0, 0);
    let g; [neb, g] = mk(W * 1.15 | 0, H * 1.15 | 0); g.imageSmoothingQuality = 'high'; g.filter = 'blur(6px)'; g.drawImage(lc, 0, 0, neb.width, neb.height);
    const R = rng(11);
    for (let i = 0; i < 340; i++) stars.push({ x: R() * W * 1.1, y: R() * H * 1.1, s: Math.pow(R(), 3) * 1.6 + .35, b: .25 + R() * .75, ph: R() * TAU, z: .2 + R() * .8 });
    // branching tree of possible futures
    const T = rng(7);
    function grow(x, y, ang, len, depth, t0, parent) {
      const bend = (T() - .5) * .5;
      const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
      const c = [x + Math.cos(ang - bend) * len * .55, y + Math.sin(ang - bend) * len * .55];
      const seg = { pts: quadPts([x, y], c, [ex, ey], 14), depth, t0, dur: .42 + T() * .12, parent, kids: [] };
      seg.cum = cumLen(seg.pts); segs.push(seg); if (parent) parent.kids.push(seg);
      if (depth >= 7) { leaves.push(seg); return; }
      const nk = depth < 1 ? 3 : (T() < .22 ? 3 : 2), spread = lerp(.5, .2, depth / 7);
      for (let k = 0; k < nk; k++) {
        let a = ang + (nk === 1 ? 0 : lerp(-spread, spread, k / (nk - 1))) + (T() - .5) * .12;
        a = clamp(a, -.85, .85);
        grow(ex, ey, a, len * (.7 + T() * .26), depth + 1, t0 + seg.dur * .82, seg);
      }
    }
    grow(O[0], O[1], 0, 250, 0, .35, null);
    // the chosen line: leaf nearest a target, traced back
    let best = leaves[0], bd = 1e9; for (const l of leaves) { const p = l.pts[l.pts.length - 1]; const dd = Math.hypot(p[0] - 1640, p[1] - 430); if (dd < bd) { bd = dd; best = l; } }
    for (let s = best; s; s = s.parent) chosen.unshift(s);
    for (const s of chosen) s.chosen = true;
    vig = makeVignette(.35, 1, .75, '2,3,10');
  }
  function geometry(ctx, t, prog, alpha) {
    const R = 118;
    ctx.save(); ctx.translate(O[0], O[1]); ctx.globalCompositeOperation = 'lighter';
    const passes = [[7, .05], [2.2, .16], [1.1, .7]];
    for (const [lw, a] of passes) {
      ctx.lineWidth = lw; ctx.strokeStyle = `rgba(255,196,120,${a * alpha})`;
      ctx.save(); ctx.rotate(t * .16);
      // flower-of-life seed
      for (let k = 0; k < 7; k++) {
        const cxk = k ? Math.cos(k * TAU / 6) * R : 0, cyk = k ? Math.sin(k * TAU / 6) * R : 0;
        const p = clamp(prog * 1.4 - k * .06);
        if (p > 0) { ctx.beginPath(); ctx.arc(cxk, cyk, R, k * 1.1, k * 1.1 + TAU * p); ctx.stroke(); }
      }
      ctx.beginPath(); ctx.arc(0, 0, R * 2, 0, TAU * prog); ctx.stroke();
      // hexagram
      for (const off of [0, Math.PI]) {
        const tri = [0, 1, 2, 0].map(i => [Math.cos(off - Math.PI / 2 + i * TAU / 3) * R * 2, Math.sin(off - Math.PI / 2 + i * TAU / 3) * R * 2]);
        ctx.beginPath(); polyPartial(ctx, tri, clamp(prog * 1.3 - .25)); ctx.stroke();
      }
      ctx.restore();
      // outer counter-rotating ring with ticks
      ctx.save(); ctx.rotate(-t * .1);
      ctx.beginPath(); ctx.arc(0, 0, R * 2.45, 0, TAU * clamp(prog * 1.2 - .2)); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, R * 2.6, 0, TAU * clamp(prog * 1.2 - .3)); ctx.stroke();
      const tp = clamp(prog * 1.2 - .35);
      for (let k = 0; k < 48 * tp; k++) { const a = k * TAU / 48, r0 = R * 2.45, r1 = R * (k % 4 ? 2.52 : 2.6); ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  }
  function glowDot(ctx, x, y, r, col, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.25, `rgba(${col},${a * .35})`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  function draw(ctx, t, D) {
    const tc = wt('chosen', 0, 4.3) - .75; // when the chosen line starts to burn in
    const hl = inv(tc, tc + 1.35, t), dim = 1 - .55 * E.sine(inv(tc, tc + .8, t));
    const k = E.sine(t / D), s = 1 + .07 * k, dx = 90 * k;
    ctx.fillStyle = '#03050c'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2 - dx, -H / 2);
    ctx.drawImage(neb, -W * .07 + dx * .55, -H * .07 + Math.sin(t * .3) * 8);
    // stars (parallax)
    ctx.globalCompositeOperation = 'lighter';
    for (const st of stars) {
      const a = st.b * (.65 + .35 * Math.sin(t * 2.2 + st.ph));
      const x = st.x - W * .05 + dx * (1 - st.z) * .9, y = st.y - H * .05;
      ctx.fillStyle = `rgba(205,220,255,${a * .8})`; ctx.beginPath(); ctx.arc(x, y, st.s, 0, TAU); ctx.fill();
      if (st.s > 1.3) glowDot(ctx, x, y, st.s * 5, '170,195,255', a * .25);
    }
    // geometry
    geometry(ctx, t, E.inOut(inv(.15, 2.0, t)), (.75 + .25 * Math.sin(t * 1.7)) * (1 - .35 * hl));
    // branches
    for (const pass of [0, 1]) {
      for (const sg of segs) {
        const p = E.out(inv(sg.t0, sg.t0 + sg.dur, t)); if (p <= 0) continue;
        const base = (1 - sg.depth / 9);
        const shimmer = .8 + .2 * Math.sin(t * 3 + sg.depth * 1.7 + sg.pts[0][1] * .02);
        const a = base * shimmer * dim * (sg.chosen ? 1 : 1);
        ctx.beginPath(); polyPartial(ctx, sg.pts, p, sg.cum);
        if (pass === 0) { ctx.lineWidth = (3.2 - sg.depth * .3) * 4; ctx.strokeStyle = `rgba(110,150,255,${a * .07})`; }
        else { ctx.lineWidth = 2.6 - sg.depth * .26; ctx.strokeStyle = `rgba(185,210,255,${a * .55})`; }
        ctx.lineCap = 'round'; ctx.stroke();
      }
    }
    // leaves: possible lives
    for (const l of leaves) {
      const p = inv(l.t0 + l.dur * .8, l.t0 + l.dur + .3, t); if (p <= 0) continue;
      const q = l.pts[l.pts.length - 1], pul = .7 + .3 * Math.sin(t * 2.6 + q[1] * .05);
      glowDot(ctx, q[0], q[1], 16 * E.outBack(p), '150,190,255', .55 * pul * dim);
      ctx.fillStyle = `rgba(235,242,255,${.9 * p * dim})`; ctx.beginPath(); ctx.arc(q[0], q[1], 2.2, 0, TAU); ctx.fill();
    }
    // chosen line burns in, gold
    if (hl > 0) {
      const all = chain(...chosen.map(c => c.pts)); const cum = cumLen(all); const hp = E.inOut(hl);
      for (const [lw, a] of [[16, .06], [7, .14], [2.6, .95]]) { ctx.beginPath(); polyPartial(ctx, all, hp, cum); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,214,150,${a})`; ctx.stroke(); }
      const head = pointAt(all, hp, cum);
      glowDot(ctx, head[0], head[1], 46, '255,220,160', .8 * (1 - inv(.92, 1, hl) * .4));
      if (hl >= .98) { const end = all[all.length - 1], b = E.out(inv(tc + 1.3, tc + 2.0, t)); glowDot(ctx, end[0], end[1], 30 + 60 * b, '255,226,175', .9); }
    }
    // you are here
    const pul = .85 + .15 * Math.sin(t * 3.1);
    glowDot(ctx, O[0], O[1], 90 * pul, '255,215,160', .55); glowDot(ctx, O[0], O[1], 22, '255,245,225', 1);
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
    ctx.drawImage(vig, 0, 0);
    if (t < .7) { ctx.fillStyle = `rgba(0,0,0,${1 - E.sine(t / .7)})`; ctx.fillRect(0, 0, W, H); }
  }
  return { setup, draw, api: { glowDot, geometry, O, get neb() { return neb; }, get stars() { return stars; }, get vig() { return vig; } } };
})();
