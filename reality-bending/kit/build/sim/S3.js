// VIDEO 4 scenes: VIII The Grid (s8), IX The Bill (s9), X The Proof (s10)
function gridLevels(c, cx, cy, wd, ht, lev, LV, col, a, lw = 1) { // crossfaded grid densities (never pops)
  const k = clamp(lev, 0, LV.length - 1), i0 = Math.floor(k), u = sm(k - i0);
  const draw = (sp, al) => { if (al <= .01) return; for (let x = cx - wd / 2; x <= cx + wd / 2 + .1; x += sp) gl(c, [[x, cy - ht / 2], [x, cy + ht / 2]], 1, col, lw, al * a); for (let y = cy - ht / 2; y <= cy + ht / 2 + .1; y += sp) gl(c, [[cx - wd / 2, y], [cx + wd / 2, y]], 1, col, lw, al * a); };
  draw(LV[i0], 1 - u); if (i0 + 1 < LV.length) draw(LV[i0 + 1], u);
}
function proton(c, x, y, r, p, a = 1, t = 0) { ring(c, x, y, r, p, ICE, .8 * a, 1.5); [GOLD, ICE, VIO].forEach((col, k) => { const an = t * .7 + k * TAU / 3; G(c, x + Math.cos(an) * r * .45, y + Math.sin(an) * r * .45, r * .35, col, .85 * p * a); G(c, x + Math.cos(an) * r * .45, y + Math.sin(an) * r * .45, r * .1, WHITE, .9 * p * a); }); }
function galaxy(c, x, y, r, p, a = 1, t = 0) { for (let arm = 0; arm < 2; arm++) { const P = []; for (let i = 0; i <= 60; i++) { const u = i / 60, an = arm * Math.PI + u * 3.6 + t * .1, rr = r * (.08 + u * .92); P.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr * .55]); } gl(c, P, p, ICE, 1.2, .7 * a); for (let i = 3; i < 60; i += 4) G(c, P[i][0], P[i][1], 5, WHITE, .6 * a * p); } G(c, x, y, r * .35, GOLD, .5 * a * p); }
SC.s8_1 = (c, t, D) => {
  const t12 = w('2012', 0, .4), tse = w('seattle', 0, 2.6), tte = w('test', 0, 5.4), tbe = w('beane', 0, 6.6), tda = w('davoudi', 0, 7.6), tsa = w('savage', 0, 8.6), tpr = w('protons', 0, 12.6), tch = w('chopping', 0, 15.4), tgr = w('grid', 0, 18), tus = w('us', 0, 20.4), taw = w('away', 0, 24.4);
  label(c, '2012', 960, 196, ap(t, t12 - .2, .6) * .7); label(c, 'SEATTLE', 960, 234, ap(t, tse - .2, .6) * .7, 18);
  [[600, 'BEANE', tbe], [960, 'DAVOUDI', tda], [1320, 'SAVAGE', tsa]].forEach(([x, n, t0], k) => { const q = ap(t, t0 - .3, .6), d = ap(t, .4 + k * .25, .7); G(c, x, 320, 26, ICE, (.35 + .35 * q) * d); G(c, x, 320, 6, WHITE, (.5 + .5 * q) * d); label(c, n, x, 375, q * .75, 18); });
  const C0 = [960, 640], pq = ap(t, .6, 1.2), lev = lerp(0, 3, io(t, tch - .3, Math.max(1.5, tgr - tch + 1)));
  rect(c, C0[0], C0[1], 400, 400, ap(t, .3, 1.2), ICE, .55, 1.2); gridLevels(c, C0[0], C0[1], 400, 400, lev, [400, 200, 100, 50], DIM, .55 * ap(t, tch - .3, .8));
  proton(c, C0[0], C0[1], 70, pq, 1, t);
  const ga = ap(t, tus - .3, 1); for (let k = 0; k < 2; k++) { const R = 90 + 25 * k; gl(c, circlePts(C0[0], C0[1] - 6, R, 4, Math.PI / 4, Math.PI / 4 + TAU), ga, GOLD, 1, .25 * ga); }
  glyph(c, 'q', 1330, 640, .5, ap(t, taw - .4, .7), GOLD, 1.6, .9);
  const tst = ap(t, tte - .3, .7) * (1 - ap(t, tbe - .3, .7)); glyph(c, 'flask', 960, 330, .45, tst, ICE, 1.4, .8 * tst);
};
SC.s8_2 = (c, t, D) => {
  const tst = w('step', 0, 1), tdi = w('directions', 0, 2.4), tan = w('angle', 0, 6.6), tco = w('cosmic', 0, 11.6), tfe = w('feel', 0, 16), tli = w('lined', 0, 18.4), tmo = w('more', 0, 21.6);
  const C0 = [600, 540], CL = 64, q = ap(t, .2, 1.2);
  for (let i = -4; i <= 4; i++) { gl(c, [[C0[0] + i * CL, C0[1] - 4 * CL], [C0[0] + i * CL, C0[1] + 4 * CL]], q, DIM, 1, .45); gl(c, [[C0[0] - 4 * CL, C0[1] + i * CL], [C0[0] + 4 * CL, C0[1] + i * CL]], q, DIM, 1, .45); }
  const sq1 = ap(t, tst - .3, .7); sq(c, C0[0] + CL / 2, C0[1] + CL / 2, CL, sq1, GOLD, .9, 1.8); G(c, C0[0] + CL / 2, C0[1] + CL / 2, 30, GOLD, .25 * sq1);
  const dq = ap(t, tdi - .3, 1); for (const an of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) arrow(c, C0, [C0[0] + Math.cos(an) * 230, C0[1] + Math.sin(an) * 230], dq, GOLD, 1.6, .85);
  const aq = ap(t, tan - .3, 1); arrow(c, C0, [C0[0] + 160, C0[1] - 160], aq, ICE, 1.4, .75); arrow(c, C0, [C0[0] - 160, C0[1] + 160], aq, ICE, 1.4, .75);
  const E0 = [1360, 540], eq = ap(t, tco - .8, 1.2); planet(c, E0[0], E0[1], 64, eq, ICE, .85, t);
  const lob = io(t, tli - .3, 2), R = rng(7); for (let k = 0; k < 14; k++) { const base = R() * TAU, snap = Math.round(base / (Math.PI / 2)) * Math.PI / 2, an = lerp(base, snap, lob * .85), u = ((t * .35 + k / 14) % 1), d = lerp(330, 80, u), x = E0[0] + Math.cos(an) * d, y = E0[1] + Math.sin(an) * d;
    if (t > tco - .3) { gl(c, [[x, y], [x + Math.cos(an) * 46, y + Math.sin(an) * 46]], 1, WHITE, 1.6, .7 * eq * Math.sin(Math.PI * u)); G(c, x, y, 9, GOLD, .8 * eq * Math.sin(Math.PI * u)); } }
  const P = []; for (let i = 0; i <= 160; i++) { const an = i / 160 * TAU, r = 100 + 150 * lob * Math.pow(Math.abs(Math.cos(2 * an)), 6) * ap(t, tmo - .3, 1.5) + 30 * lob; P.push([E0[0] + Math.cos(an) * r, E0[1] + Math.sin(an) * r]); }
  gl(c, P, ap(t, tli - .3, 1.2), GOLD, 1.2, .55); G(c, E0[0], E0[1], 90, ICE, .2 * ap(t, tfe - .3, 1));
};
SC.s8_3 = (c, t, D) => {
  const tpr = w('prediction', 0, 1), tye = w('yes', 0, 3), tco = w('cosmic', 0, 6), tfi = w('fine', 0, 13.4), tca = w('catch', 0, 15), tfn = w('finer', 0, 18.6), tru = w('run', 0, 21.4);
  const C0 = [960, 540], q = ap(t, .2, 1), lev = lerp(0, 3, io(t, tco - .4, Math.max(1.5, tfi - tco + .6))) + lerp(0, 2, io(t, tfn - .6, 2.4));
  rect(c, C0[0], C0[1], 760, 480, q, ICE, .6, 1.3); gridLevels(c, C0[0], C0[1], 760, 480, lev, [120, 60, 30, 15, 7.5, 3.75], DIM, .55 * q, .9);
  const yq = ap(t, tye - .3, .7) * (1 - ap(t, tco - .5, .8)); glyph(c, 'check', C0[0], C0[1], .7, yq, GOLD, 2, .9 * yq);
  for (let k = 0; k < 3; k++) { const ph = ((t - tco) * .5 + k / 3) % 1; if (t < tco - .2) break; const x = lerp(240, 1680, ph), y = 300 + k * 230 + 40 * Math.sin(ph * 5); G(c, x, y, 12, WHITE, .8 * Math.sin(Math.PI * ph)); gl(c, [[x - 80, y], [x, y]], 1, GOLD, 1.4, .5 * Math.sin(Math.PI * ph)); }
  const lq = ap(t, tca - .4, .9), L = [C0[0] + 120 * Math.sin(t * .4), C0[1] + 40 * Math.cos(t * .5)]; ring(c, L[0], L[1], 70, lq, GOLD, .85, 1.6); G(c, L[0], L[1], 14, GOLD, .5 * lq);
  for (let k = 0; k < 4; k++) G(c, L[0] + Math.cos(k * TAU / 4) * 46, L[1] + Math.sin(k * TAU / 4) * 46, 4, GOLD, .8 * lq);
  label(c, 'FINER', C0[0], 850, ap(t, tfn - .3, .7) * .6); glyph(c, 'q', 1530, 300, .4, ap(t, tru - .4, .7), GOLD, 1.5, .85);
  label(c, 'PREDICTION', C0[0], 230, ap(t, tpr - .2, .6) * .6 * (1 - ap(t, tco, .8)), 20);
};
SC.s9_1 = (c, t, D) => {
  const t25 = w('2025', 0, .4), tva = w('vazza', 0, 2.8), tco = w('cost', 0, 6.6), tin = w('information', 0, 10.4), tpro = w('processing', 0, 13.2), ten = w('energy', 0, 14.6), tmi = w('minimum', 0, 16.6), tte = w('technology', 0, 18.8);
  label(c, '2025', 960, 200, ap(t, t25 - .2, .6) * .7); label(c, 'VAZZA', 960, 240, ap(t, tva - .2, .6) * .8, 20);
  const bq = ap(t, tco - .4, .8); glyph(c, 'battery', 1470, 300, .6, bq, GOLD, 1.5, .9); G(c, 1470, 300, 60, GOLD, .2 * bq);
  const B = ap(t, .2, 1.2); for (let k = 0; k < 8; k++) { const x = 680 + k * 80, y = 470, fl = (k * 37 % 5) / 5, on = .5 + .5 * Math.sin((t - tpro) * 2.2 + k * 1.7), act = ap(t, tpro - .3, .8), v = lerp(k % 3 ? 1 : 0, on > .5 ? 1 : 0, act);
    sq(c, x, y, 54, B, ICE, .8, 1.3); pix(c, x, y, 40, GOLD, .5 * v * B);
    const hq = ap(t, ten - .4, 1); if (hq > 0) { const P = []; for (let i = 0; i <= 10; i++) { const u = i / 10, uu = ((t * .5 + fl) % 1); P.push([x + 8 * Math.sin(u * 8 + t * 3 + k), y - 40 - u * 110 - uu * 30]); } gl(c, P, 1, WARM, 1.2, .45 * hq * B); } }
  const mq = ap(t, tmi - .4, 1); gl(c, [[600, 800], [1340, 800]], mq, GOLD, 2.2, .9); G(c, 970, 800, 80, GOLD, .2 * mq); label(c, 'MINIMUM', 1440, 808, mq * .75, 18);
  for (let k = 0; k < 6; k++) { const x = 680 + k * 120, h = lerp(200, 40, k / 5) * ap(t, tte - .4 + k * .2, .8), top = 800 - h - 6; if (h <= 1) continue; gl(c, [[x, 794], [x, top]], 1, ICE, 14, .45); }
};
SC.s9_2 = (c, t, D) => {
  const tpr = w('priced', 0, .8), tun = w('universe', 0, 3), tim = w('impossible', 0, 6.4), tea = w('earth', 0, 9.6), tlo = w('lowresolution', 0, 10.6), tne = w('neutrinos', 0, 15), tas = w('astronomical', 0, 21.6);
  const X0 = 420, BX = 560, BUD = 900, rows = [[300, tun, tim], [540, tea, tea + 1.2], [780, tlo, tne]];
  const bud = ap(t, tpr - .3, .8); gl(c, [[BUD, 220], [BUD, 880]], bud, GOLD, 1.6, .65); label(c, 'BUDGET', BUD, 200, bud * .6, 18);
  rows.forEach(([y, t0, t1], k) => { const q = ap(t, t0 - .4, .9);
    if (k === 0) galaxy(c, X0, y, 90, q, .9, t); if (k === 1) planet(c, X0, y, 70, q, ICE, .9, t); if (k === 2) pixRing(c, X0, y, 70, 14, q, ICE, .9);
    const g = io(t, t1 - .3, 1.6), x1 = lerp(BX, 1640, g); gl(c, [[BX, y], [Math.max(BX + 2, x1), y]], g > 0 ? 1 : 0, k === 0 ? RED : GOLD, 6, .7); if (g > .9) arrow(c, [1600, y], [1680, y], (g - .9) * 10, k === 0 ? RED : GOLD, 2, .9, 18);
    const as = ap(t, tas - .4 + k * .12, .9); for (let s = 0; s < 6; s++) { const an = s * TAU / 6 + t * .3 + k; G(c, 1640 + Math.cos(an) * 40 * as, y + Math.sin(an) * 40 * as, 6, WHITE, .7 * as); } });

};
const HEXF = (() => { const o = []; for (let j = -6; j <= 6; j++) for (let i = -9; i <= 9; i++) o.push([960 + i * 88 + (j % 2) * 44, 540 + j * 76]); return o; })();
SC.s9_3 = (c, t, D) => {
  const tbl = w('blunt', 0, 1), tsa = w('same', 0, 5), tha = w('hatch', 0, 9), tpa = w('parent', 0, 11.6), tdi = w('different', 0, 13), tbi = w('bill', 0, 16.6), thi = w('himself', 0, 19);
  const A = 1 - ap(t, tha - .6, 1.1), B = ap(t, tha - .4, 1.2);
  if (A > 0) { const q = ap(t, .2, 1); bubble(c, 660, 540, 200, q, ICE, .85 * A, t, 11); bubble(c, 1260, 540, 200, ap(t, tsa - .5, 1), ICE, .85 * A, t, 11);
    const eq = ap(t, tsa + .2, .6); gl(c, [[930, 525], [990, 525]], eq, ICE, 2.2, .8 * A); gl(c, [[930, 555], [990, 555]], eq, ICE, 2.2, .8 * A); glyph(c, 'cross', 960, 540, .55, ap(t, tsa + 1.2, .7), RED, 2, .85 * A); }
  if (B > 0) { const pq = ap(t, tpa - .5, 1.4), dq = ap(t, tdi - .3, 1.4);
    for (const [x, y] of HEXF) { const d = Math.hypot(x - 960, y - 540); if (d < 190 || d > 400) continue; gl(c, circlePts(x, y, 26, 6, Math.PI / 6, Math.PI / 6 + TAU), dq, VIO, 1, .3 * B * clamp((400 - d) / 80)); }
    gl(c, circlePts(960, 540, 440, 6, 0, TAU), pq, VIO, 1.8, .7 * B); G(c, 960, 540, 440, VIO, .06 * pq * B);
    bubble(c, 960, 540, 150, B, ICE, .9 * B, t, 11); const op = io(t, tha, 1.4); doorway(c, 960 + 150, 540, .45, op, B, GOLD, .9 * B, op, WARM);
    const bq = ap(t, tbi - .3, .7); glyph(c, 'battery', 1470, 250, .45, bq, ICE, 1.3, .8); glyph(c, 'cross', 1470, 250, .5, ap(t, tbi + .4, .6), RED, 1.8, .8);
    G(c, 960, 540, 160, GOLD, .2 * ap(t, thi - .3, 1)); }
};
SC.s9_4 = (c, t, D) => {
  const tna = w('narrower', 0, 4.4), tin = w('interesting', 0, 6), tsi = w('simulated', 0, 8.6), tun = w('unlike', 0, 12);
  const q = ap(t, .1, 1), strange = .4 + .6 * ap(t, tun - .5, 1.4);
  for (let k = 0; k < 7; k++) { const P = []; for (let i = 0; i <= 120; i++) { const an = i / 120 * TAU, r = 200 + k * 62 + 30 * strange * Math.sin(an * (3 + k % 3) + t * (.3 + k * .07)) + 18 * strange * noise1(an * 2 + k, t * .2); P.push([960 + Math.cos(an) * r * 1.25, 540 + Math.sin(an) * r * .78]); } gl(c, P, q, k % 2 ? VIO : DIM, 1.1, (.4 - k * .035) * strange); }
  const R = rng(17); for (let k = 0; k < 9; k++) { const an = R() * TAU + t * .05, rr = 380 + R() * 160, g = ['pentagon', 'swirl', 'tri', 'hex', 'swirl'][k % 5]; glyph(c, g, 960 + Math.cos(an) * rr * 1.2, 540 + Math.sin(an) * rr * .7, .3, ap(t, tsi - .4 + k * .1, .8), VIO, 1.2, .65 * strange, t * .2 + k); }
  const nq = ap(t, tna - .4, 1); for (const s of [-1, 1]) gl(c, [[960 + s * 700, 540 + s * 0], [960 + s * 170, 540]], nq, GOLD, 1.1, .4 * (1 - ap(t, tin, 1) * .5));
  bubble(c, 960, 540, 130, q, ICE, .9, t, 11); node(c, 960, 540, q * .8, .4);
};
SC.s10_1 = (c, t, D) => {
  const toc = w('october', 0, .8), tfa = w('faizal', 0, 4.6), tkr = w('krauss', 0, 7.6), tpr = w('proven', 0, 9.4), tim = w('impossible', 0, 13.8), tev = w('everywhere', 0, 17), tru = w('ruled', 0, 20);
  label(c, 'OCTOBER 2025', 960, 200, ap(t, toc - .2, .6) * .7, 20);
  const fade = 1 - .6 * ap(t, tev - .5, 1); label(c, 'FAIZAL', 560, 400, ap(t, tfa - .2, .6) * .8 * fade); label(c, 'KRAUSS', 1360, 400, ap(t, tkr - .2, .6) * .8 * fade);
  glyph(c, 'page', 960, 500, 1.6, ap(t, .3, 1.2), ICE, 1.5, .9 * fade); glyph(c, 'check', 1040, 560, .4, ap(t, tpr, .6), GOLD, 2, .85 * fade);
  const iq = ap(t, tim - .4, .7); bubble(c, 960, 770, 70, iq, ICE, .8 * fade, t, 4, { stars: false }); glyph(c, 'cross', 960, 770, .6, ap(t, tim, .5), RED, 2.2, .9 * fade);
  for (let k = 0; k < 14; k++) { const R = rng(200 + k), x = 330 + (k % 7) * 210 + (Math.floor(k / 7) ? 105 : 0), y = k < 7 ? 290 : 800, hq = ap(t, tev - .4 + k * .1, .7);
    if (hq <= 0) continue; rect(c, x, y, 150, 70, hq, DIM, .6 * hq, 1); gl(c, [[x - 56, y - 12], [x + 56, y - 12]], hq, WHITE, 3.4, .55 * hq); gl(c, [[x - 56, y + 12], [x + 20 * R(), y + 12]], hq, DIM, 1.4, .5 * hq); }
  G(c, 960, 540, 260, RED, .12 * ap(t, tru - .3, 1));
};
SC.s10_2 = (c, t, D) => {
  const tgo = w('godel', 0, 2), t31 = w('1931', 0, 3.2), tru = w('rules', 0, 6.6), tar = w('arithmetic', 0, 8.6), ttr = w('true', 0, 10), tne = w('never', 0, 11.4), tph = w('physics', 0, 15.6), tal = w('algorithm', 0, 20.6), tal2 = w('algorithm', 1, 24.4), tca = w("can't", 0, 26.6);
  label(c, 'GÖDEL', 960, 196, ap(t, tgo - .2, .6) * .8); label(c, '1931', 960, 234, ap(t, t31 - .2, .6) * .6, 18);
  const A0 = [520, 540], bq = ap(t, .2, 1.2), sw = ap(t, tph - .3, 1);
  rect(c, A0[0], A0[1], 200, 200, bq, GOLD, .85, 1.6); ['tri', 'square', 'diamond', 'circle'].forEach((g, k) => glyph(c, g, A0[0] + (k % 2 ? 44 : -44), A0[1] + (k > 1 ? 44 : -44), .3, bq, ICE, 1.2, .8 * (1 - sw)));
  glyph(c, 'atom', A0[0], A0[1], .8, sw, ICE, 1.4, .9 * sw);
  const tq = io(t, tar - .5, 2.8), NODES = []; const grow = (x, y, d, an) => { NODES.push([x, y, d]); if (d >= 4) return; for (const s of [-1, 1]) { const nx = x + 92, ny = y + s * 150 / Math.pow(1.8, d); grow(nx, ny, d + 1, an); } };
  grow(A0[0] + 120, A0[1], 0, 0);
  NODES.forEach(([x, y, d]) => { const a = clamp(tq * 5 - d); if (a <= 0) return; G(c, x, y, 8, ICE, .8 * a); if (d < 4) for (const s of [-1, 1]) gl(c, [[x, y], [x + 92, y + s * 150 / Math.pow(1.8, d)]], a, DIM, 1, .55); });
  const R2 = [1000, 540]; dashPts(c, circlePts(R2[0] + 120, R2[1], 400, 120, 0, TAU, 300), ap(t, ttr - .4, 1.2), DIM, 1, .45, 2);
  const uq = ap(t, ttr + .6, .9); G(c, 1440, 360, 34, GOLD, .7 * uq); G(c, 1440, 360, 9, WHITE, uq); dashed(c, [1000, 540], [1400, 380], ap(t, tne - .3, 1), GOLD, 1, .5, 14); glyph(c, 'cross', 1300, 420, .3, ap(t, tne + .5, .6), RED, 1.8, .8);
  const cq = ap(t, tal - .4, .9); glyph(c, 'chip', 1450, 760, .6, cq, ICE, 1.4, .85); glyph(c, 'cross', 1450, 760, .7, ap(t, tca - .3, .6), RED, 2, .85); G(c, 1450, 760, 60, ICE, .25 * ap(t, tal2 - .3, .8));
};
SC.s10_3 = (c, t, D) => {
  const tpr = w('prove', 0, 3.8), tru = w('run', 0, 7.8), tga = w('game', 0, 11), tfo = w('four', 0, 13.4), tca = w("can't", 0, 18.4), tun = w('undecidable', 0, 22.4), trn = w('running', 0, 25.2);
  const A = 1 - ap(t, tga - .7, 1.1), B = ap(t, tga - .5, 1.3);
  if (A > 0) { glyph(c, 'page', 640, 520, 1.3, ap(t, .2, .9), ICE, 1.5, .85 * A); label(c, 'PROVE', 640, 720, ap(t, tpr - .2, .6) * .75 * A);
    const rq = ap(t, tru - .5, .9); glyph(c, 'play', 1280, 520, 1.2, ap(t, .6, .9), rq > .1 ? GOLD : ICE, 1.7, (.5 + .4 * rq) * A); G(c, 1280, 520, 100, GOLD, .25 * rq * A * (.7 + .3 * Math.sin(t * 4))); label(c, 'RUN', 1280, 720, ap(t, tru - .2, .6) * .8 * A); }
  if (B > 0) { const gen = Math.max(0, (t - tga) * 3.2); lifeGrid(c, 960, 560, 26, gen, B, GOLD, { grid: .12 });
    const fq = ap(t, tfo - .3, .8); for (let k = 0; k < 4; k++) G(c, 840 + k * 80, 210, 12, GOLD, .8 * fq); label(c, '4 RULES', 960, 250, fq * .6 * (1 - ap(t, tca - .4, .8)), 18);
    const qq = ap(t, tca - .3, .8); glyph(c, 'q', 960, 240, .45, qq, ICE, 1.6, .85); G(c, 960, 560, 300, GOLD, .08 * ap(t, tun - .3, 1)); G(c, 960, 560, 120, WARM, .12 * ap(t, trn - .3, 1)); }
};
SC.s10_4 = (c, t, D) => {
  const tth = w('theory', 0, 4), tde = w('deep', 0, 6.6), tco = w('computed', 0, 13.2), tst = w('step', 0, 14.2), the = w('headlines', 0, 16.8), tma = w('maths', 0, 18.6), top = w('open', 0, 21.4);
  const q = ap(t, .2, 1), wr = io(t, tth - .8, 3), oq = ap(t, top - .6, 1.2), fade = 1 - .55 * oq;
  gl(c, [[460, 250], [800, 250], [860, 310], [860, 830], [460, 830], [460, 250]], q, ICE, 1.6, .85 * fade);
  for (let k = 0; k < 9; k++) { const y = 320 + k * 56, u = clamp(wr * 9 - k), len = (k === 8 ? 180 : 310) * u; if (u <= 0) continue; if (k < 8) gl(c, [[500, y], [500 + len, y]], 1, DIM, 1.3, .7 * fade); else dashed(c, [500, y], [500 + 300, y], u, GOLD, 1.3, .7 * fade, 12); }
  G(c, 660, 540, 230, ICE, .1 * ap(t, tde - .3, 1) * fade);
  const sq3 = ap(t, tco - .4, .9); for (let k = 0; k < 10; k++) { const x = 1040 + (k % 5) * 110, y = 420 + Math.floor(k / 5) * 110, tick = ((t - tst) * 2.4) % 10, on = Math.exp(-Math.pow(((tick - k + 10) % 10) * 1.3, 2)); sq(c, x, y, 80, sq3, DIM, .6 * fade, 1.1); pix(c, x, y, 60, GOLD, .55 * on * sq3 * fade); }
  const hq = ap(t, the - .4, .8), sh = lerp(1, .55, io(t, tma - .5, 1.2)); rect(c, 1260, 740, 330 * sh, 80 * sh, hq, DIM, .65 * hq * fade, 1.1); gl(c, [[1260 - 130 * sh, 740], [1260 + 130 * sh, 740]], hq, WHITE, 3 * sh, .5 * hq * fade);
  doorway(c, 960, 560, 1.4, io(t, top - .3, 1.8), oq, GOLD, .9 * oq, oq * 1.2, WARM);
};
