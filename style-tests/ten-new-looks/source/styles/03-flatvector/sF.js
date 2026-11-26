// ===== Scene F: Strava data (lines 9-10) ; Scene G: mid-January calendar (line 11) =====
const ORANGE = '#FF6A2B';
const gx = d => 330 + (d - 1) * 42.3;
function gY(d) {
  const hi = 500 - 14 * Math.sin(d * 1.25) - 10 * Math.sin(d * 2.9 + 1) - (d < 4 ? (4 - d) * 4 : 0);
  const lo = 850 - (d - 13.4) * 2.2 - 12 * Math.sin(d * 1.7);
  const k = H.ease.inOut(clamp((d - 12.6) / .8));
  return lerp(hi, lo, k);
}
window.F_MARK = { x: gx(13.1), y: gY(13.4) };
function dataBG(ctx, t, c) {
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#100C36'); g.addColorStop(1, '#2A1766'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 1500, 300, 900, ORANGE, .14); glow(ctx, 300, 900, 900, '#6A4BFF', .18); ctx.restore();
  layer(ctx, c, .2, () => { ctx.fillStyle = 'rgba(160,140,255,.12)'; for (let x = 0; x < 2000; x += 60) for (let y = 0; y < 1200; y += 60) { ctx.beginPath(); ctx.arc(x, y, 2.5, 0, TAU); ctx.fill(); } });
  layer(ctx, c, .45, () => {
    for (let i = 0; i < 9; i++) { const x = H.hash(i) * 1900, y = (H.hash(i + 3) * 1100 - t * (14 + i * 3)) % 1100 + 50, r = 20 + H.hash(i + 6) * 40;
      ctx.strokeStyle = rgba(i % 2 ? ORANGE : '#8A6BFF', .35); ctx.lineWidth = 6; ctx.save(); ctx.translate(x, (y + 1100) % 1100); ctx.rotate(t * .3 + i);
      if (i % 3 === 0) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); } else if (i % 3 === 1) { ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke(); } else { ctx.strokeRect(-r * .7, -r * .7, r * 1.4, r * 1.4); }
      ctx.restore(); }
  });
}
function bigPhone(ctx, t, x, y, w, h, rot, sc) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.fillStyle = 'rgba(5,2,25,.45)'; rr(ctx, -w / 2 + 30, -h / 2 + 40, w, h, 56); ctx.fill();
  ctx.fillStyle = '#0D0B26'; rr(ctx, -w / 2, -h / 2, w, h, 56); ctx.fill();
  ctx.save(); rr(ctx, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 42); ctx.clip();
  ctx.fillStyle = '#F4F2FA'; ctx.fillRect(-w / 2, -h / 2, w, h);
  // feed
  const sp = 80 + 900 * H.tw(t, 29.6, 31.5, 'in');
  const off = integ(tt => 80 + 900 * H.tw(tt, 29.6, 31.5, 'in'), 27.9, t, 30);
  for (let i = -1; i < 8; i++) {
    const base = -h / 2 + 150 + i * 150 - (off % 150), idx = Math.floor(off / 150) + i;
    ctx.fillStyle = '#FFFFFF'; rr(ctx, -w / 2 + 34, base, w - 68, 132, 18); ctx.fill();
    ctx.fillStyle = mix('#C9C3E8', ORANGE, H.hash(idx) > .5 ? .7 : 0); ctx.beginPath(); ctx.arc(-w / 2 + 80, base + 40, 22, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8D4EC'; rr(ctx, -w / 2 + 116, base + 26, 130 + H.hash(idx + 2) * 60, 14, 7); ctx.fill(); rr(ctx, -w / 2 + 116, base + 50, 80, 12, 6); ctx.fill();
    ctx.strokeStyle = ORANGE; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let k = 0; k < 9; k++) { const xx = -w / 2 + 60 + k * (w - 120) / 8, yy = base + 100 - H.hash(idx * 9 + k) * 26; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
  }
  // header
  const hk = H.pop(t, 29.17, .35);
  ctx.fillStyle = ORANGE; ctx.fillRect(-w / 2, -h / 2, w, 130);
  if (hk > 0) { ctx.save(); ctx.translate(0, -h / 2 + 76); ctx.scale(hk, hk); txt(ctx, 'STRAVA', 0, 0, 72, '#FFFFFF', { w: 900 }); ctx.restore(); }
  ctx.restore();
  ctx.fillStyle = '#0D0B26'; rr(ctx, -50, -h / 2 + 22, 100, 18, 9); ctx.fill();
  ctx.restore();
}
const TF = K([
  [27.9, { x: 520, y: 960 - FOOT * 1.05, s: 1.05, face: .7, ly: -.6, lx: .4, sm: .3, ht: -.1 }],
  [29.17, { lx: .9, ly: -.2, ht: 0, br: .4 }],
  [30.2, { lx: .3, ly: -.8, ht: -.14, aF: .8, eF: 1.6 }],
  [31.1, { es: 1.4, br: 1, mo: .75, sm: .1, ht: -.18, aF: .2, eF: .3, sq: 1.05 }, 'back'],
  [31.9, { es: 1.3, mo: .5 }],
]);
function charDay(t) { // character position along graph
  if (t < 34.45) return lerp(1.5, 12.3, H.tw(t, 32.45, 34.45, 'inOut'));
  return 12.3 + .7 * H.tw(t, 34.45, 34.72, 'out');
}
function revealDay(t) {
  if (t < 32.45) return 1;
  if (t < 34.79) return Math.min(12.6, charDay(t) + .9);
  if (t < 35.0) return lerp(12.6, 13.4, H.seg(t, 34.79, 35.0));
  return lerp(13.4, 31, H.tw(t, 35.0, 35.9, 'out'));
}
function sceneF(ctx, t) {
  LIGHT = { x: .7, y: -.7 };
  const push = H.tw(t, 36.0, 38.4, 'inOut');
  let c = { x: lerp(960, 1000, H.tw(t, 27.9, 36, 'lin')), y: 540, z: 1 + .03 * H.tw(t, 27.9, 32) };
  c = { x: lerp(c.x, gx(13) - 60, push * .55), y: lerp(c.y, 640, push * .5), z: lerp(c.z, 1.22, push) };
  const s1 = H.shake(t, 37.14, .45, 18), s2 = H.shake(t, 37.68, .4, 14), s3 = H.shake(t, 35.33, .3, 10); c.x += s1[0] + s2[0] + s3[0]; c.y += s1[1] + s2[1] + s3[1];
  dataBG(ctx, t, c);
  ctx.save(); cam(ctx, c);
  // morph phone -> panel
  const m = H.tw(t, 32.1, 32.75, 'inOut');
  if (m < 1) {
    const ph = H.pop(t, 27.95, .5);
    if (m <= 0) bigPhone(ctx, t, 1480, 600, 420, 800, -.07, ph);
  }
  if (m > 0) {
    const x0 = lerp(1270, 210, m), y0 = lerp(200, 300, m), x1 = lerp(1690, 1710, m), y1 = lerp(1000, 960, m);
    ctx.fillStyle = 'rgba(5,2,25,.4)'; rr(ctx, x0 + 26, y0 + 34, x1 - x0, y1 - y0, 40); ctx.fill();
    const pg = ctx.createLinearGradient(0, y0, 0, y1); pg.addColorStop(0, '#2C2470'); pg.addColorStop(1, '#1D1752'); ctx.fillStyle = pg; rr(ctx, x0, y0, x1 - x0, y1 - y0, 40); ctx.fill();
    ctx.strokeStyle = 'rgba(160,140,255,.35)'; ctx.lineWidth = 3; ctx.stroke();
    if (m >= 1) {
      // grid + axis
      ctx.strokeStyle = 'rgba(160,140,255,.15)'; ctx.lineWidth = 2; for (let y = 420; y <= 880; y += 92) { ctx.beginPath(); ctx.moveTo(300, y); ctx.lineTo(1630, y); ctx.stroke(); }
      txt(ctx, 'JAN 1', gx(1), 915, 44, '#B9AEFF', { w: 800 }); txt(ctx, 'JAN 31', gx(31), 915, 44, '#B9AEFF', { w: 800 });
      if (t < 36.9) txt(ctx, 'WORKOUTS IN JANUARY', 330, 352, 44, rgba('#FFFFFF', 1 - H.seg(t, 36.5, 36.9)), { w: 800, align: 'left' });
      // line + area
      const rd = revealDay(t);
      const path = new Path2D(); path.moveTo(gx(1), gY(1)); for (let d = 1; d <= rd; d += .1) path.lineTo(gx(d), gY(d)); path.lineTo(gx(rd), gY(rd));
      const area = new Path2D(path); area.lineTo(gx(rd), 880); area.lineTo(gx(1), 880); area.closePath();
      const ag = ctx.createLinearGradient(0, 440, 0, 880); ag.addColorStop(0, rgba(ORANGE, .45)); ag.addColorStop(1, rgba(ORANGE, 0)); ctx.fillStyle = ag; ctx.fill(area);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = rgba(ORANGE, .3); ctx.lineWidth = 30; ctx.stroke(path);
      ctx.strokeStyle = '#FF8A4A'; ctx.lineWidth = 11; ctx.stroke(path);
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(gx(rd), gY(rd), 10, 0, TAU); ctx.fill();
      // drop marker
      const mk = H.pop(t, 35.0, .4);
      if (mk > 0) {
        const mx = F_MARK.x, my = F_MARK.y;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, mx, my, 220 * (1 + .1 * Math.sin(t * 8)), '#FF2E4D', .5 * mk); ctx.restore();
        ctx.strokeStyle = '#FF2E4D'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(mx, my, Math.max(1, 70 * mk + 10 * mk * Math.sin(t * 8)), 0, TAU); ctx.stroke();
        ctx.fillStyle = '#FF2E4D'; ctx.beginPath(); const ay = 640 + 12 * Math.sin(t * 6); ctx.moveTo(mx - 40 + 200, ay - 40); ctx.lineTo(mx + 200, ay + 20); ctx.lineTo(mx + 40 + 200, ay - 40); ctx.fill();
        ctx.fillRect(mx + 186, ay - 120, 28, 85);
      }
      // character riding the graph
      const s = .62;
      let p;
      if (t < 34.72) {
        const d = charDay(t), runv = t < 34.45 ? 1 : .6;
        p = Object.assign({}, DEF, { x: gx(d), y: gY(Math.min(d, 12.6)) - FOOT * s, s, face: .8, sm: .9, ba: .3, br: .3 });
        add(p, cyc(t * TAU * 1.9, runv, .5));
        if (t > 34.5) { set(p, { lx: -.2, ly: .6, ht: .2, es: 1.3, sm: -.2, mo: .2 }); }
      } else if (t < 35.33) {
        const k = H.seg(t, 34.95, 35.33), hang = t < 34.95;
        const x = gx(13.0), y0 = gY(12.6) - FOOT * s, y1 = gY(13.6) - 40 * s;
        p = Object.assign({}, DEF, { x, y: hang ? y0 + Math.sin((t - 34.72) * 30) * 2 : lerp(y0, y1, H.ease.in(k)), s, face: .1, lx: -.3, ly: 0, es: 1.5, br: 1.2, ba: -.6, sm: -.5, mo: hang ? .05 : .8, aF: hang ? .4 : 2.8, eF: .3, aB: hang ? -.4 : -2.8, eB: -.3, lF: .3, kF: -.6, lB: -.3, kB: -.4, rot: hang ? 0 : -k * 1.4, sw: hang ? .9 : 0 });
        if (hang) add(p, { lF: Math.sin(t * 40) * .5, lB: -Math.sin(t * 40) * .5 });
      } else {
        const k = H.tw(t, 35.33, 35.55, 'back');
        p = Object.assign({}, DEF, { x: gx(13.3), y: gY(13.8) - 30 * s, s, face: 0, rot: -1.5, sq: lerp(.7, 1, k), aF: 1.7, eF: .2, aB: -1.6, eB: .2, lF: .2, lB: -.2, xe: 1, sm: -.5, mo: .25, blush: .1 });
      }
      guy(ctx, p, t, { seed: 8 });
      if (t > 35.4) { const J = joints(p); for (let i = 0; i < 4; i++) { const a = t * 5 + i * TAU / 4; ctx.fillStyle = '#FFE14A'; const sx = J.head.x + Math.cos(a) * 70, sy = J.head.y - 50 + Math.sin(a) * 18; ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr2 = j % 2 ? 6 : 14, aa = j / 10 * TAU; ctx.lineTo(sx + Math.cos(aa) * rr2, sy + Math.sin(aa) * rr2); } ctx.fill(); } }
    }
  }
  // phase 1 character + counter
  if (t < 32.5) {
    const out = H.tw(t, 32.0, 32.45, 'in');
    if (out < 1) {
      const p = track(t, TF); p.y += out * 500;
      guy(ctx, p, t, { ground: 960, seed: 7 });
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#8A6BFF', .25); ctx.beginPath(); ctx.ellipse(520, 965, 220, 30, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
  if (t < 32.6) {
    const cnt = H.tw(t, 30.16, 31.5, 'out');
    const v = Math.round(31000000 * cnt), str = v.toLocaleString('en-US') + (cnt >= 1 ? '+' : '');
    const ex = H.tw(t, 32.05, 32.5, 'in');
    if (t > 29.9) {
      const sc = H.pop(t, 29.9, .4) * (1 - ex) * (1 + .1 * Math.sin(H.seg(t, 31.5, 31.8) * PI));
      ctx.save(); ctx.translate(640, 330); ctx.scale(sc, sc);
      big(ctx, t, str, 0, 0, { size: 150, fill: '#FFFFFF', fill2: '#FFD2B8', sh: '#2A0F3A', nopop: true });
      ctx.restore();
    }
    big(ctx, t, 'WORKOUTS', 640, 480, { t0: 31.57, t1: 32.05, size: 110, fill: '#FF9A5A', fill2: ORANGE, sh: '#2A0F3A' });
  }
  big(ctx, t, "QUITTER'S", 720, 210, { t0: 37.14, size: 175, fill: '#FFFFFF', fill2: '#FFE14A', sh: '#7A0F2A', stag: .0, pd: .3, shN: 14 });
  big(ctx, t, 'DAY', 1460, 210, { t0: 37.68, size: 175, fill: '#FF5A6E', fill2: '#FF2E4D', sh: '#4A0820', stag: .0, pd: .3, shN: 14 });
  if (t > 37.14 && t < 37.6) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 960, 200, 900, '#FFFFFF', .5 * (1 - H.seg(t, 37.14, 37.5))); ctx.restore(); }
}

// ===== Scene G: calendar, mid-January circled, year after year =====
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
const FLIPS = [41.15, 41.47, 41.85, 42.15, 42.4];
function calPage(ctx, year, circleK, t) {
  const X = 250, Y = 160, W = 940, Hh = 840;
  ctx.fillStyle = 'rgba(30,10,50,.28)'; rr(ctx, X + 30, Y + 36, W, Hh, 36); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; rr(ctx, X, Y, W, Hh, 36); ctx.fill();
  ctx.save(); rr(ctx, X, Y, W, Hh, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, Y, 0, Y + 170); g.addColorStop(0, '#FF6B5E'); g.addColorStop(1, '#F23B5C'); ctx.fillStyle = g; ctx.fillRect(X, Y, W, 170);
  ctx.restore();
  txt(ctx, 'JANUARY', X + 50, Y + 92, 84, '#FFFFFF', { w: 900, align: 'left' });
  txt(ctx, String(year), X + W - 50, Y + 92, 80, '#FFE3E0', { w: 800, align: 'right' });
  const off = (new Date(year, 0, 1).getDay() + 6) % 7;
  const cw = (W - 80) / 7, rh = 98, gy0 = Y + 250;
  'MTWTFSS'.split('').forEach((d, i) => txt(ctx, d, X + 40 + cw * (i + .5), Y + 210, 34, '#A39CC8', { w: 800 }));
  let row15 = 0;
  for (let d = 1; d <= 31; d++) {
    const idx = off + d - 1, r = Math.floor(idx / 7), cI = idx % 7;
    if (d === 15) row15 = r;
    txt(ctx, String(d), X + 40 + cw * (cI + .5), gy0 + r * rh + 40, 50, cI >= 5 ? '#FF6B5E' : '#2A2560', { w: 800 });
  }
  if (circleK > 0) {
    const cy = gy0 + row15 * rh + 40, cx = X + W / 2;
    ctx.strokeStyle = '#FF2E4D'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); const a0 = -2.6, n = 60;
    for (let i = 0; i <= n * circleK; i++) { const a = a0 + i / n * 2.15 * PI, wob = 1 + .03 * Math.sin(a * 3); const x = cx + Math.cos(a) * 455 * wob, y = cy + Math.sin(a) * 66 * wob - Math.cos(a) * 8; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    return { x: cx + Math.cos(a0 + circleK * 2.15 * PI) * 455, y: cy + Math.sin(a0 + circleK * 2.15 * PI) * 66 };
  }
  return null;
}
const TG = K([
  [38.3, { x: 1560, y: 1000 - FOOT * 1.15, s: 1.15, face: -.75, lx: -.4, ly: -.2, sm: .2 }],
  [39.0, { aF: 1.9, eF: .1, lean: -.05, br: .4, sm: .4 }, 'back'],
  [39.9, { aF: 2.05, eF: 0, br: .8, ba: .2, sm: .5, es: 1.15 }, 'back'],
  [40.6, { aF: .4, eF: .5, es: 1, br: .3 }],
  [41.15, { br: 1, es: 1.25, sm: -.1, mo: .25, lx: -.6 }],
  [41.6, { ba: -.4, sm: -.3, mo: 0, br: .7 }],
  [41.95, { ht: .2, ly: .4, ba: -.7, sm: -.5, br: .3, es: 1 }],
  [42.9, { ht: .22 }],
]);
function sceneG(ctx, t) {
  LIGHT = { x: .7, y: -.7 };
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#FFB86B'); g.addColorStop(1, '#FF7E8A'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 720, 520, 900, '#FFF2C0', .35); ctx.restore();
  // drifting rings
  for (let i = 0; i < 8; i++) { ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(H.hash(i) * 1920, (H.hash(i + 1) * 1080 - t * 20 * (1 + i % 3)) % 1080 + 1080 * (H.hash(i + 1) * 1080 - t * 20 * (1 + i % 3) < 0 ? 1 : 0), 20 + H.hash(i + 2) * 50, 0, TAU); ctx.stroke(); }
  const z = 1 + .05 * H.tw(t, 38.3, 42.8, 'lin');
  ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540);
  // stack of pages: find current
  let fi = 0; for (const f of FLIPS) if (t >= f + .2) fi++;
  const circle1 = H.tw(t, 39.75, 40.55, 'inOut');
  // under page (next)
  if (fi < FLIPS.length && t > FLIPS[fi] - .01) calPage(ctx, YEARS[fi + 1], 1, t);
  // top page (with flip)
  let tip = null;
  if (fi < FLIPS.length && t > FLIPS[fi]) {
    const k = H.tw(t, FLIPS[fi], FLIPS[fi] + .2, 'in');
    ctx.save(); ctx.translate(0, 160); ctx.scale(1, 1 - k); ctx.translate(0, -160); calPage(ctx, YEARS[fi], 1, t); ctx.fillStyle = `rgba(40,10,60,${k * .5})`; ctx.fillRect(250, 160, 940, 840); ctx.restore();
  } else tip = calPage(ctx, YEARS[fi], fi === 0 ? circle1 : 1, t);
  // binder rings
  for (let i = 0; i < 6; i++) { ctx.fillStyle = '#5A4FD0'; rr(ctx, 330 + i * 150, 126, 26, 76, 13); ctx.fill(); }
  // marker pen following the circle
  if (tip && circle1 > 0 && circle1 < 1) {
    ctx.save(); ctx.translate(tip.x, tip.y); ctx.rotate(-.6);
    ctx.fillStyle = '#FF2E4D'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(16, -30); ctx.lineTo(-16, -30); ctx.fill();
    ctx.fillStyle = '#2A2560'; rr(ctx, -22, -190, 44, 165, 12); ctx.fill(); ctx.fillStyle = '#FF2E4D'; rr(ctx, -22, -190, 44, 50, 12); ctx.fill();
    ctx.restore();
  }
  // character
  const p = track(t, TG);
  if (t > 41.95) { const J = joints(p); ik(p, 'F', J.head.x + J.f * 50 * p.s, J.head.y + 10 * p.s, 1); }
  guy(ctx, p, t, { ground: 1000, seed: 9 });
  ctx.restore();
  big(ctx, t, 'MID-JANUARY', 1565, 230, { t0: 39.93, size: 98, fill: '#FFFFFF', fill2: '#FFF0C8', sh: '#A2264A', stag: .025 });
  if (t > 41.1) big(ctx, t, 'YEAR AFTER YEAR', 1565, 360, { t0: 41.15, size: 74, fill: '#2A1B5A', sh: '#FFFFFF', shN: 0, stag: .02 });
}
