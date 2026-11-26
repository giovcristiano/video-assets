// Figure: real mocap skeleton dressed as a soft, lit body (tone image for the pins).
// Volume comes from limb thickness and the light direction; a thin rim light catches the back edge.
(function(){
const gr = PS.gr;
function N2(x, y){ const l = Math.hypot(x, y) || 1; return [x / l, y / l]; }

// shaded chain of capsules, drawn pass by pass so the joints melt into one soft form
function chain(x, segs, L, o){
  x.lineCap = 'round'; x.lineJoin = 'round';
  const nrm = sg => { const dx = sg[1][0] - sg[0][0], dy = sg[1][1] - sg[0][1], l = Math.hypot(dx, dy) || 1; let nx = -dy / l, ny = dx / l; if (nx * L[0] + ny * L[1] < 0) { nx = -nx; ny = -ny; } return [nx, ny]; };
  const pass = (f, wk, v) => { for (const sg of segs) { const n = nrm(sg), w = sg[2]; x.strokeStyle = gr(v(sg[3])); x.lineWidth = w * wk; x.beginPath();
    x.moveTo(sg[0][0] + n[0] * w * f, sg[0][1] + n[1] * w * f); x.lineTo(sg[1][0] + n[0] * w * f, sg[1][1] + n[1] * w * f); x.stroke(); } };
  if (o.ol != null) { for (const sg of segs) { x.strokeStyle = gr(o.ol); x.lineWidth = sg[2] + o.olw; x.beginPath(); x.moveTo(sg[0][0], sg[0][1]); x.lineTo(sg[1][0], sg[1][1]); x.stroke(); } }
  pass(0, 1, v => v * o.sh);
  pass(0.12, 0.78, v => v * 0.8);
  if (!o.soft) pass(0.22, 0.42, v => Math.min(1, v * 0.97 + 0.05)); else pass(0.2, 0.5, v => Math.min(1, v * 0.9 + 0.04));
  if (o.rim) pass(-0.41, 0.12, () => o.rim);
}

// pose for a clip track. o: {clip, from, to, speed, loop, inPlace, x, y, s, face, faceAt, pitch, flip}
PS.pose = function(t, o){
  const p = MC.pose(o.clip, t, { from: o.from || 0, to: o.to, speed: o.speed || 1, loop: o.loop, inPlace: o.inPlace });
  const phi = o.phi != null ? o.phi : MC.facing(o.clip, 0, { from: o.faceAt != null ? o.faceAt : (o.from || 0) });
  const yaw = Math.PI / 2 - phi - (o.face || 0);
  return MC.project(p, { x: o.x, y: o.y, scale: o.s, yaw, pitch: o.pitch || 0, flip: o.flip });
};

// draw a projected figure. o: {s, L (light dir), shirt, pants, skin, hair, rim, ol, expr:{brow,mouth,open,blink}, hide:{}}
PS.figure = function(x, J, o){
  const s = o.s, L = o.L || N2(-0.62, -0.78);
  const st = { sh: o.sh != null ? o.sh : 0.42, ol: o.ol != null ? o.ol : 0.04, olw: s * (o.olw || 3.2), rim: o.rim || 0 };
  const shirt = o.shirt != null ? o.shirt : 0.86, pants = o.pants != null ? o.pants : 0.3, skin = o.skin != null ? o.skin : 0.74;
  const P = n => J[n];
  const dep = (...n) => n.reduce((a, k) => a + J[k][2], 0) / n.length;
  const items = [];
  for (const sd of ['l', 'r']) {
    items.push({ d: dep(sd + 'femur', sd + 'tibia') - 0.01, f: () => {
      chain(x, [[P(sd + 'hipjoint'), P(sd + 'femur'), 17.5 * s, pants], [P(sd + 'femur'), P(sd + 'tibia'), 13 * s, pants]], L, st);
      chain(x, [[P(sd + 'tibia'), P(sd + 'toes'), 10.5 * s, 0.1]], L, st);
    }});
    items.push({ d: dep(sd + 'humerus', sd + 'radius') + (o.armBias || 0), f: () => {
      chain(x, [[P(sd + 'clavicle'), P(sd + 'humerus'), 12 * s, shirt], [P(sd + 'humerus'), P(sd + 'radius'), 10 * s, o.sleeve != null ? o.sleeve : shirt * 0.97], [P(sd + 'radius'), P(sd + 'hand'), 8.5 * s, skin]], L, st);
      if (o.hold && o.hold[sd]) o.hold[sd](x, J);
    }});
  }
  items.push({ d: dep('root', 'thorax'), f: () => torso(x, J, o, L, st, shirt, pants, skin) });
  items.sort((a, b) => a.d - b.d);
  for (const it of items) it.f();
  return J;
};

function torso(x, J, o, L, st, shirt, pants, skin){
  const s = o.s;
  x.lineCap = 'round';
  x.strokeStyle = gr(st.ol); x.lineWidth = 27 * s + st.olw; x.beginPath(); x.moveTo(J.lhipjoint[0], J.lhipjoint[1]); x.lineTo(J.rhipjoint[0], J.rhipjoint[1]); x.stroke();
  x.strokeStyle = gr(pants * 0.75); x.lineWidth = 27 * s; x.beginPath(); x.moveTo(J.lhipjoint[0], J.lhipjoint[1]); x.lineTo(J.rhipjoint[0], J.rhipjoint[1]); x.stroke();
  const mid = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, 0];
  const belly = mid(J.root, J.thorax, 0.1), chest = mid(J.root, J.thorax, 0.85);
  const lsh = mid(J.lclavicle, J.thorax, 0.15), rsh = mid(J.rclavicle, J.thorax, 0.15);
  chain(x, [[belly, chest, 36 * s, shirt], [lsh, rsh, 22 * s, shirt]], L, Object.assign({}, st, { soft: true }));
  chain(x, [[J.lowerneck, J.upperneck, 10 * s, skin * 0.85]], L, Object.assign({}, st, { ol: null }));
  head(x, J, o, L, st, skin);
}

function head(x, J, o, L, st, skin){
  const s = o.s, un = J.upperneck, hd = J.head;
  const u = N2(hd[0] - un[0], hd[1] - un[1]); const r = [-u[1], u[0]];        // screen up, screen right of the head
  const R = 14.5 * s * (o.headScale || 1.15);
  skin = Math.min(1, skin * 1.15 + 0.05);
  const C = [un[0] + (hd[0] - un[0]) * 0.5 + u[0] * 2 * s, un[1] + (hd[1] - un[1]) * 0.5 + u[1] * 2 * s];
  // facing from the shoulders (3D cross product in camera space)
  const R3 = [J.rclavicle[0] - J.lclavicle[0], -(J.rclavicle[1] - J.lclavicle[1]), J.rclavicle[2] - J.lclavicle[2]];
  const U3 = [hd[0] - un[0], -(hd[1] - un[1]), hd[2] - un[2]];
  let F = [U3[1] * R3[2] - U3[2] * R3[1], U3[2] * R3[0] - U3[0] * R3[2], U3[0] * R3[1] - U3[1] * R3[0]];
  const fl = Math.hypot(F[0], F[1], F[2]) || 1; F = F.map(v => v / fl);
  let fx = F[0] * (o.flip ? -1 : 1), fz = F[2];
  if (o.look != null) fx = H.clamp(fx * 0.4 + o.look, -0.95, 0.95);
  const fxr = fx * r[0] + 0;   // horizontal on screen
  // skull
  if (st.ol != null) { x.fillStyle = gr(st.ol); x.beginPath(); x.ellipse(C[0], C[1], R * 0.95 + st.olw / 2, R * 1.08 + st.olw / 2, Math.atan2(r[1], r[0]), 0, 7); x.fill(); }
  const g = x.createRadialGradient(C[0] + L[0] * R * 0.45, C[1] + L[1] * R * 0.45, R * 0.1, C[0], C[1], R * 1.1);
  g.addColorStop(0, gr(Math.min(1, skin * 1.08 + 0.08))); g.addColorStop(0.65, gr(skin * 0.9)); g.addColorStop(1, gr(skin * 0.62));
  x.fillStyle = g; x.beginPath(); x.ellipse(C[0], C[1], R * 0.95, R * 1.08, Math.atan2(r[1], r[0]), 0, 7); x.fill();
  const E = o.expr || {};
  const P = (a, b) => [C[0] + r[0] * a * R + u[0] * b * R, C[1] + r[1] * a * R + u[1] * b * R];
  const front = fz > -0.25 || o.look != null;
  // hair: a dark cap pushed toward the back of the head
  x.save(); x.beginPath(); x.ellipse(C[0], C[1], R * 0.97, R * 1.1, Math.atan2(r[1], r[0]), 0, 7); x.clip();
  const hc = P(-fx * 0.55, front ? 0.78 : 0.45);
  x.fillStyle = gr(o.hair != null ? o.hair : 0.2); x.beginPath(); x.ellipse(hc[0], hc[1], R * 1.05, R * (front ? 0.5 : 0.85), Math.atan2(r[1], r[0]), 0, 7); x.fill();
  x.restore();
  if (st.rim) { const ra = Math.atan2(-L[1], -L[0]); x.strokeStyle = gr(st.rim); x.lineWidth = R * 0.13; x.beginPath(); x.arc(C[0], C[1], R * 0.98, ra - 1.2, ra + 1.2); x.stroke(); }
  // tuft
  x.strokeStyle = gr(o.hair != null ? o.hair : 0.2); x.lineWidth = R * 0.28; x.lineCap = 'round';
  const t0 = P(-fx * 0.2, 0.95), t1 = P(-fx * 0.2 + 0.35, 1.35);
  x.beginPath(); x.moveTo(t0[0], t0[1]); x.quadraticCurveTo(P(0.05, 1.3)[0], P(0.05, 1.3)[1], t1[0], t1[1]); x.stroke();
  if (!front) return;
  const sx = fx * 0.52, spread = 0.36 * (0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - fx * fx)));
  const dark = 0.04;
  // ear on the far side when turned
  if (Math.abs(fx) > 0.25) { const e = P(-Math.sign(fx) * 0.55, 0.0); x.fillStyle = gr(skin * 0.7); x.beginPath(); x.ellipse(e[0], e[1], R * 0.16, R * 0.24, 0, 0, 7); x.fill(); }
  // nose shadow + profile bump
  const nz = P(sx + fx * 0.32, -0.1);
  x.fillStyle = gr(skin * 0.5); x.beginPath(); x.ellipse(nz[0], nz[1] + R * 0.06, R * 0.13, R * 0.09, 0, 0, 7); x.fill();
  if (Math.abs(fx) > 0.6) { const nb = P(Math.sign(fx) * 0.98, -0.08); x.fillStyle = gr(skin * 0.9); x.beginPath(); x.arc(nb[0], nb[1], R * 0.17, 0, 7); x.fill(); }
  // eyes
  const blink = E.blink || 0;
  for (const sd of [-1, 1]) {
    if (Math.abs(fx) > 0.7 && sd === -Math.sign(fx)) continue;
    const ec = P(sx + sd * spread, 0.12);
    const ew = R * 0.16 * (1 - Math.abs(fx) * 0.3), eh = R * (0.19 * (1 - blink) + 0.03) * (E.wide ? 1.4 : 1);
    // socket shadow
    x.fillStyle = gr(skin * 0.8); x.beginPath(); x.ellipse(ec[0], ec[1] - R * 0.02, ew * 1.6, R * 0.18, 0, 0, 7); x.fill();
    x.fillStyle = gr(dark); x.beginPath(); x.ellipse(ec[0], ec[1], ew, eh, 0, 0, 7); x.fill();
    if (E.shine !== false && blink < 0.5) { x.fillStyle = gr(0.95); x.beginPath(); x.arc(ec[0] - ew * 0.3, ec[1] - eh * 0.35, ew * 0.35, 0, 7); x.fill(); }
    // brow: brow>0 worried (inner end up), brow<0 determined/angry (inner end down)
    const bro = E.brow || 0, inner = sd * -1;
    const b0 = P(sx + sd * spread + inner * 0.16, 0.36 + (bro > 0 ? bro * 0.14 : bro * 0.1)), b1 = P(sx + sd * spread - inner * 0.18, 0.36 - (bro > 0 ? bro * 0.04 : bro * -0.06) + (E.raise || 0) * 0.1);
    x.strokeStyle = gr(dark + 0.04); x.lineWidth = R * 0.16; x.beginPath(); x.moveTo(b0[0], b0[1]); x.lineTo(b1[0], b1[1]); x.stroke();
  }
  // mouth: mouth>0 smile, <0 frown; open 0..1
  const m = E.mouth || 0, op = E.open || 0, mw = R * 0.4 * (1 - Math.abs(fx) * 0.35) * (1 + Math.abs(m) * 0.15);
  const mc = P(sx + fx * 0.1, -0.5);
  x.fillStyle = gr(0.05); x.strokeStyle = gr(0.05); x.lineWidth = R * 0.14;
  x.beginPath();
  x.moveTo(mc[0] - mw, mc[1] - m * R * 0.1);
  x.quadraticCurveTo(mc[0], mc[1] + m * R * 0.22 + op * R * 0.28, mc[0] + mw, mc[1] - m * R * 0.1);
  if (op > 0.05) { x.quadraticCurveTo(mc[0], mc[1] - op * R * 0.12, mc[0] - mw, mc[1] - m * R * 0.1); x.fill(); }
  else x.stroke();
}
})();
