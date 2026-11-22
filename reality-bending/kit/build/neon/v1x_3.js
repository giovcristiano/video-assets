// VIDEO 1 NEON 2 — part 3: XI. Where People Get It Wrong, XII. One Problem, XIII. Your Goal, Your Door, XIV. Seven Days, XV. Is Any of This Real?
function counter5(c, cur, t, a = 1) { use('counter5'); for (let k = 0; k < 5; k++) { const x = 780 + k * 90, y = 205, on = k === cur, done = k < cur, u = uu(t, k * .05, .3); nl(c, cpts(x, y, 30, 40), on ? NRED : (done ? NP.c : NP.e), on ? 4 : 3, a * u * (on ? 1 : .55)); if (on) G(c, x, y, 70, col(NRED), .3 * a); lab(c, '' + (k + 1), x, y + 10, 30, a * u * (on ? 1 : .55), on ? 'r' : (done ? 'g' : 's')); } }
function ribbon7(c, cur, T, t, a = 1, all = false) { use('ribbon7'); for (let k = 0; k < 7; k++) { const x = 960 + (k - 3) * 150, y = 205, on = all || k === cur, u = uu(t, k * .06, .4), aa = a * u * (on ? 1 : .32); if (on) G(c, x, y, 70, col(NP.c), .25 * a * u); switch (k) { case 0: gaugeN(c, x, y + 14, 30, .2, aa); break; case 1: pend(c, x, y - 30, 40, .5 * Math.sin(T * 1.8), aa, NP.b, 11); break; case 2: mirrorN(c, x, y, 40, 64, T, aa, NP.a); break; case 3: nl(c, [[x, y + 30], [x, y - 22]], NP.you, 5, aa); nl(c, [[x - 14, y - 8], [x, y - 28], [x + 14, y - 8]], NP.you, 5, aa); break; case 4: box(c, x, y, 64, 46, NP.c, 3, aa); houseN(c, x, y + 16, .2, aa, NP.c); break; case 5: { const P0 = []; for (let i = 0; i <= 20; i++) P0.push([x - 34 + i * 3.4, y + 10 * Math.sin(i * .6 + T * 3)]); nl(c, P0, NP.a, 4, aa); break; } case 6: heartN(c, x, y, 1.3, NP.b, aa); break; } } }
function calStrip(c, cur, t, a = 1, all = false) { use('calStrip'); for (let k = 0; k < 7; k++) { const x = 960 + (k - 3) * 140, y = 215, on = all || k === cur, done = k < cur, u = uu(t, k * .05, .3), aa = a * u; box(c, x, y, 110, 84, on ? NP.c : (done ? NP.a : NP.e), on ? 5 : 3, aa * (on ? 1 : .55)); nl(c, [[x - 55, y - 24], [x + 55, y - 24]], on ? NP.c : NP.e, 3, aa * (on ? 1 : .4)); lab(c, '' + (k + 1), x, y + 26, 36, aa * (on ? 1 : .5), on ? 'g' : 's'); if (on) G(c, x, y, 90, col(NP.c), .2 * aa); if (done && !all) nl(c, [[x + 26, y - 40], [x + 34, y - 32], [x + 48, y - 50]], NP.a, 3, aa * .8); } }
function couchN(c, x, y, s, a = 1, c0 = NP.d) { use('couchN'); box(c, x, y - 40 * s, 360 * s, 60 * s, c0, 5, a); nl(c, [[x - 160 * s, y - 70 * s], [x - 160 * s, y - 170 * s], [x + 160 * s, y - 170 * s], [x + 160 * s, y - 70 * s]], c0, 5, a); for (const sg of [-1, 1]) box(c, x + sg * 190 * s, y - 60 * s, 40 * s, 100 * s, c0, 5, a); nl(c, [[x - 160 * s, y - 10 * s], [x - 160 * s, y]], c0, 4, a); nl(c, [[x + 160 * s, y - 10 * s], [x + 160 * s, y]], c0, 4, a); }
function elephantN(c, x, y, s, T, a = 1, c0 = NP.d) { use('elephantN'); const b = cpts(x, y - 150 * s, 190 * s, 70, 110 * s); nl(c, b, c0, 5, a); nl(c, cpts(x + 210 * s, y - 210 * s, 80 * s, 50, 75 * s), c0, 5, a); const sw = 18 * Math.sin(T * 1.3) * s; nl(c, cr([[x + 270 * s, y - 180 * s], [x + 300 * s, y - 100 * s], [x + 290 * s + sw, y - 30 * s], [x + 320 * s + sw, y - 10 * s]], 8), c0, 5, a); nl(c, cr([[x + 170 * s, y - 270 * s], [x + 110 * s, y - 250 * s], [x + 110 * s, y - 160 * s], [x + 170 * s, y - 150 * s]], 6), c0, 4, a); for (const lx of [-120, -50, 60, 130]) nl(c, [[x + lx * s, y - 70 * s], [x + lx * s, y]], c0, 6, a); G(c, x + 235 * s, y - 225 * s, 8 * s, col(WHT === c0 ? NP.c : c0), a); nl(c, cr([[x - 190 * s, y - 170 * s], [x - 220 * s, y - 120 * s], [x - 215 * s, y - 90 * s]], 4), c0, 3, a); }
function featherN(c, x, y, s, T, a = 1) { use('featherN'); c.save(); c.translate(x, y); c.rotate(.5 + .2 * Math.sin(T * 1.4)); nl(c, [[0, 90 * s], [0, -90 * s]], WHT, 3, a); for (let k = -6; k <= 6; k++) { const yy = k * 13 * s, w = 40 * s * (1 - Math.abs(k) / 8); nl(c, [[0, yy], [-w, yy - 18 * s]], NP.a, 2, a * .8); nl(c, [[0, yy], [w, yy - 18 * s]], NP.a, 2, a * .8); } c.restore(); }
function weightN(c, x, y, s, a = 1, c0 = NP.e) { use('weightN'); nl(c, [[x - 50 * s, y + 40 * s], [x - 34 * s, y - 30 * s], [x + 34 * s, y - 30 * s], [x + 50 * s, y + 40 * s], [x - 50 * s, y + 40 * s]], c0, 5, a); nl(c, cpts(x, y - 46 * s, 16 * s, 24), c0, 4, a); }
function chatStack(c, x, y, s, T, a = 1) { use('chatStack'); for (let k = 0; k < 3; k++) { const yy = y - 70 * s + k * 70 * s, xx = x + (k % 2 ? 40 : -40) * s; box(c, xx, yy, 200 * s, 54 * s, k % 2 ? NP.a : NP.b, 3, a); for (let j = 0; j < 3; j++) G(c, xx - 40 * s + j * 40 * s, yy, 6 * s, col(WHT), a * (.4 + .6 * ((Math.floor(T * 3) + j + k) % 3 === 0))); } }
function goalStar(c, x, y, r, T, a = 1, c0 = NP.c) { use('goalStar'); const P0 = []; for (let k = 0; k <= 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5 + T * .2, rr = k % 2 ? r * .45 : r; P0.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); } nl(c, P0, c0, 4, a); G(c, x, y, r * 2.2, col(c0), .3 * a); }
function seedling(c, x, y, s, wilt, T, a = 1) { use('seedling'); const an = wilt * 1.3; nl(c, [[x - 60 * s, y], [x + 60 * s, y]], NP.e, 4, a); const tip = [x + Math.sin(an) * 70 * s, y - Math.cos(an) * 70 * s]; nl(c, cr([[x, y], [x + Math.sin(an * .5) * 40 * s, y - Math.cos(an * .5) * 40 * s], tip], 6), wilt > .5 ? NP.e : NP.a, 4, a); for (const sg of [-1, 1]) nl(c, cr([tip, [tip[0] + sg * 30 * s, tip[1] - 20 * s + wilt * 30 * s], [tip[0] + sg * 50 * s, tip[1] + wilt * 40 * s]], 5), wilt > .5 ? NP.e : NP.a, 3, a); }

// ---------------- XI. WHERE PEOPLE GET IT WRONG ----------------
seq('c14_1', [
  [null, (c, t, T, K) => { // before we put this together: the ways people break this model
    const ic = [(x, y, a) => gaugeN(c, x, y + 20, 50, .3, a), (x, y, a) => pend(c, x, y - 60, 90, .5 * Math.sin(T * 1.6), a, NP.b, 22), (x, y, a) => mirrorN(c, x, y, 80, 130, T, a, NP.a), (x, y, a) => { box(c, x, y, 130, 90, NP.c, 4, a); houseN(c, x, y + 30, .4, a, NP.c); }, (x, y, a) => { const P0 = []; for (let i = 0; i <= 30; i++) P0.push([x - 70 + i * 4.7, y + 16 * Math.sin(i * .5 + T * 3)]); nl(c, P0, NP.a, 4, a); }, (x, y, a) => braidN(c, x, y - 60, y + 60, T, a)];
    const gu = uu(t, K[0] - 1.2, 1.4, EZ.io), bu = uu(t, K[1] - .2, .8, EZ.o); ic.forEach((f, k) => { const an = k * TAU / 6 + T * .1, R = lerp(440, 330, gu), x = 960 + Math.cos(an) * R + Math.cos(an) * 200 * bu * (k % 2 ? 1 : .6), y = 560 + Math.sin(an) * R * .62 + Math.sin(an) * 120 * bu; c.save(); c.translate(x, y); c.rotate(bu * (k % 2 ? .4 : -.3)); c.translate(-x, -y); f(x, y, uu(t, k * .15, .5)); c.restore(); });
    nl(c, cpts(960, 560, 90, 60), NP.c, 4, gu * (1 - bu)); G(c, 960, 560, 160, col(NP.c), .2 * gu * (1 - bu)); if (bu > 0) { nl(c, [[900, 430], [980, 530], [930, 590], [1010, 690]], NRED, 5, bu); shock(c, t, K[1], 960, 560, NRED, 300, .7); }
  }, ['together', 'break'], .03],
  ['because', (c, t, T, K) => { // very easy to misread, and a misread version can make your life worse
    bookV(c, 640, 560, 2.2, 1, NP.a); c.save(); c.translate(640, 560); c.rotate(Math.PI * uu(t, K[0] - .4, .8, EZ.io)); for (let k = 0; k < 5; k++) nl(c, [[-80, -110 + k * 40], [70 - (k % 2) * 40, -110 + k * 40]], NP.a, 3, .7); c.restore(); const mu = uu(t, K[0] - .2, .5); magN(c, 760, 500, 70, mu);
    const wu = uu(t, K[2] - 1.2, 1.6, EZ.io); if (wu > 0) { nl(c, [[1100, 380], [1100, 760], [1600, 760]], NP.e, 3, 1); const P0 = []; for (let i = 0; i <= 40 * wu; i++) { const u = i / 40; P0.push([1110 + u * 480, 440 + u * u * 280 + 14 * Math.sin(u * 18)]); } nl(c, P0, NRED, 5, 1); if (P0.length) G(c, ...P0[P0.length - 1], 40, col(NRED), .8); }
  }, [['misread', 0], ['misread', 1], 'worse'], .03],
]);
seq('c14_2', [
  [null, (c, t, T, K) => { // mistake one: outer intention means waiting: sitting on the couch, holding a slide, expecting the universe to deliver
    counter5(c, 0, t); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5); couchN(c, 760, 860, 1.4, uu(t, K[1] - .5, .5)); rig(c, 760, 800, 300, { ...PZ.sitS, fac: 1, sr: .9, er: 1.3, sl: .9, el: 1.3 }, NP.you); const su = uu(t, K[2] - .4, .5, EZ.back); if (su > 0) frameScene(c, 880, 560, 150 * su, 110 * su, T, su, () => niceScene(c, 880, 600, .3, T, 1)); clockN(c, 1300, 420, 60, T * 6 * uu(t, K[0] - .3, .5), uu(t, K[0] - .3, .5));
    const du = uu(t, K[3] - .8, 1.6); if (du > 0) { for (let k = 0; k < 40; k++) { const R = rng(k + 30); G(c, 1300 + R() * 360, 220 + R() * 160, 4, '255,250,230', .6 * du); } const P = [[1480, 300], [1300, 500], [1060, 640]]; c.save(); c.setLineDash([10, 14]); nl(c, P, NP.c, 3, du * .7); c.restore(); const p = ptAt(P, Math.min(.55, du)); boxN(c, p[0], p[1], .35, 0, du); qN(c, 1180, 500, 40, uu(t, K[3] + .4, .4)); }
  }, ['waiting', 'couch', 'slide', 'deliver'], .03],
  ['remember', (c, t, T, K) => { // the determination to have and to act: you still move, you just stop moving like your life depends on it
    counter5(c, 0, t); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5); const hu = uu(t, K[0] - .3, .5), au = uu(t, K[1] - .3, .5); note(c, 'HAVE', 820, 330, { size: 40, k: 'g', u: hu * 2 }); note(c, 'ACT', 1100, 330, { size: 40, k: 'g', u: au * 2 });
    const mu = uu(t, K[2] - .5, 6, EZ.lin); const x = 560 + 700 * mu; rig(c, x, 860, 300, mu > 0 ? walkP(t * 3.4) : PZ.standS, NP.you); const fu = uu(t, K[3] - .6, .6) * (1 - uu(t, K[3] + .8, .6)); if (fu > 0) { rig(c, x + 60 + 20 * Math.sin(t * 20), 860, 300, runP(t * 9), NRED, { a: fu * .6, glow: .4 }); for (let k = 0; k < 3; k++) G(c, x + 120 + k * 16, 600 + ((t * 70 + k * 20) % 60), 7, col(NP.a), fu); }
  }, [['intention', 1], 'act', 'move', 'depends'], .03],
]);
seq('c14_3', [
  [null, (c, t, T, K) => { // mistake two: forced positivity; isn't pretending you're fine when you're not; you're allowed to feel annoyed
    counter5(c, 1, t); headT(c, 900, 760, 2.0, col(NP.you), 5, 1); const mu = uu(t, K[1] - .4, .5), off = uu(t, K[2] - .2, .8, EZ.io); if (mu > 0) { const mx = 1110 + 240 * off, my = 700 + 160 * off * off; nl(c, cpts(mx, my, 90, 50, 110), NP.c, 4, mu * (1 - off * .6)); nl(c, circlePts(mx, my + 10, 46, 20, .3, Math.PI - .3), NP.c, 4, mu * (1 - off * .6)); G(c, mx - 30, my - 30, 8, col(NP.c), mu); G(c, mx + 30, my - 30, 8, col(NP.c), mu); }
    const au = uu(t, K[3] - .5, .6); if (au > 0) { cloudN(c, 1360, 360, 120, T, .6, au, NP.e, 4); for (let k = 0; k < 8; k++) { const ph = (t * 1.2 + k / 8) % 1; nl(c, [[1290 + k * 20, 440 + ph * 200], [1286 + k * 20, 456 + ph * 200]], NP.a, 2, au * (1 - ph)); } } lab(c, 'POSITIVITY', 960, 300, 30, uu(t, K[0] - .3, .4) * (1 - mu), 's');
  }, ['positivity', 'pretending', ['not', 0], 'annoyed'], .03],
  [['the', 0], (c, t, T, K) => { // the move is what you decide the event means, not faking the feeling
    counter5(c, 1, t); box(c, 960, 380, 220, 140, NP.e, 4, 1); cloudN(c, 960, 380, 50, T, .5, 1, NRED, 6); const fu = uu(t, 0, .6); meterN(c, 560, 820, 360, .55 + .1 * Math.sin(T * 3), NRED, fu); note(c, 'FEELING', 560, 880, { size: 28, u: fu * 2 });
    const du = uu(t, K[0] - .3, 1.4, EZ.io); dialN(c, 1360, 700, 110, lerp(.15, .85, du), uu(t, K[0] - .6, .5)); note(c, 'MEANING', 1360, 880, { size: 28, k: 'g', u: uu(t, K[1] - .4, .4) * 2 }); don(c, [[1060, 400], [1260, 600]], uu(t, K[1] - .5, .6), NP.c, 3, 1); don(c, [[860, 400], [620, 600]], fu, NP.e, 3, .6);
    const xu = uu(t, K[2] - .3, .4, EZ.back); if (xu > 0) { maskN(c, 760, 620, .5, 0, xu * (1 - uu(t, K[2] + .6, .5)), NP.c); crossN(c, 760, 620, 70 * xu, xu * (1 - uu(t, K[2] + .6, .5)), 10); }
  }, ['decide', 'means', 'faking'], .03],
  ["zeland's", (c, t, T, K) => { // Zeland's own rule: let yourself be yourself, and that includes the bad days
    counter5(c, 1, t); const D = [0, 1, 0, 0, 1, 0, 0]; D.forEach((bad, k) => { const x = 960 + (k - 3) * 190, y = 560, u = uu(t, k * .12, .4); box(c, x, y, 160, 220, bad ? NP.d : NP.c, 4, u); if (bad) cloudN(c, x, y, 50, T, .5, u, NP.d, k + 2); else sunN2(c, x, y, 26, T, u); });
    const yu = uu(t, K[0] - .4, .6); rig(c, 960, 880, 200, PZ.standS, NP.you, { a: yu }); const bu = uu(t, K[1] - .3, .5); for (const k of [1, 4]) { const x = 960 + (k - 3) * 190; G(c, x, 560, 160, col(NP.d), .25 * bu); nl(c, [[x - 20, 700], [x - 6, 714], [x + 22, 686]], NP.c, 5, bu); }
  }, [['yourself', 1], 'bad'], .03],
]);
seq('c14_4', [
  [null, (c, t, T, K) => { // mistake three: blaming yourself for every loss, every illness, every bad break
    counter5(c, 2, t); rig(c, 960, 860, 300, { ...PZ.slump, fac: 1 }, NP.you); lit(c, () => { c.fillStyle = `rgba(255,255,255,${.05 * uu(t, K[0] - .3, .5)})`; c.beginPath(); c.moveTo(900, 300); c.lineTo(1020, 300); c.lineTo(1200, 880); c.lineTo(720, 880); c.closePath(); c.fill(); });
    const I = [[460, 440, (x, y, a) => { coin2(c, x, y, 50, 1.2, a); nl(c, [[x - 30, y - 50], [x + 10, y], [x - 20, y + 50]], NRED, 4, a); }], [1460, 440, (x, y, a) => thermoN(c, x, y + 60, .5, .8, a)], [1460, 760, (x, y, a) => { nl(c, [[x - 80, y], [x - 10, y - 10]], NP.a, 6, a); nl(c, [[x + 10, y - 10], [x + 80, y]], NP.a, 6, a); G(c, x, y - 10, 30, col(NRED), a); }]];
    I.forEach(([x, y, f], k) => { const u = uu(t, K[k + 1] - .4, .5); if (u <= 0) return; f(x, y, u); arrowN(c, [x + (x < 960 ? 100 : -100), y + (y < 600 ? 40 : -40)], [x < 960 ? 860 : 1060, 700], NRED, 4, u * uu(t, K[4] - .5, .5), 20); });
  }, ['blaming', 'loss', 'illness', ['break', 0], 'fault'], .03],
  ['i', (c, t, T, K) => { // not a useful way to read it: about what you can choose from here, not a verdict on what already happened
    const px = 820; nl(c, [[260, 620], [px, 620]], NP.e, 4, .5); padlockN(c, 500, 500, .35, 0, uu(t, 0, .5), NP.e); G(c, px, 620, 60, col(NP.you), .6); rig(c, px, 620, 140, PZ.standS, NP.you, { glow: .7 }); const cu = uu(t, K[1] - .6, 1.0);
    for (let k = -2; k <= 2; k++) don(c, cr([[px + 40, 620], [px + 300, 620 + k * 40], [1640, 620 + k * 120]], 8), cu, k === 0 ? NP.c : NP.a, k === 0 ? 4 : 3, k === 0 ? 1 : .6); const vu = uu(t, K[2] - .3, .4, EZ.back) * (1 - uu(t, K[2] + .9, .5)); if (vu > 0) { hammerN(c, 520, 320, -.7 + .5 * vu, 1, vu); crossN(c, 560, 400, 70 * uu(t, K[2] + .4, .3), uu(t, K[2] + .4, .3), 10); }
    const hu = uu(t, K[3] - .4, .6); if (hu > 0) G(c, 520, 620, 300, col(NP.e), .1 * hu);
  }, ['useful', 'choose', 'verdict', 'happened'], .03],
]);
seq('c14_5', [
  [null, (c, t, T, K) => { // mistake four: running it on other people: your ex coming back, your boss changing his mind
    counter5(c, 3, t); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5); rig(c, 520, 860, 300, { ...PZ.standS, fac: 1 }, NP.you); rig(c, 1360, 860, 300, { ...PZ.standS, fac: -1 }, NP.b); glassBox(c, 1360, 690, 260, 380, uu(t, K[0] - .3, .6));
    const eu = uu(t, K[1] - .4, .5), bu = uu(t, K[2] - .4, .5); const S = eu > 0 && bu <= 0 ? 0 : 1; if (eu > 0) { projector(c, 580, 580, 1100, 520, 200, 150, Math.max(eu, bu) * (.8 + .2 * Math.sin(T * 9)), NP.b); if (S === 0) heartN(c, 1100, 520, 2.4, NP.b, eu); else briefN(c, 1100, 520, .9, bu, NP.c); } if (eu > 0) for (let k = 0; k < 4; k++) { const ph = (t * .8 + k / 4) % 1; G(c, lerp(1230, 1300, ph), 520 + (k - 1.5) * 40, 10, col(NP.b), (1 - ph) * .6); }
  }, ['people', 'ex', 'boss'], .03],
  ['zeland', (c, t, T, K) => { // trying to change others is just inner intention pushing on the world; your slides are for your own life
    counter5(c, 3, t); nl(c, [[160, 860], [1760, 860]], NP.e, 3, .5); const pu = uu(t, K[1] - .4, .6), ou = uu(t, K[2] - .5, .8, EZ.io); const sh = 8 * Math.sin(t * 14) * pu * (1 - ou); rig(c, 820 + sh, 860, 300, ou < .5 ? { ...PZ.pushS, fac: 1 } : PZ.standS, NP.you); rig(c, 1120, 860, 300, { ...PZ.standS, fac: -1 }, NP.b, { a: 1 - ou * .6 }); if (pu > 0) arrowN(c, [900, 640], [1040, 640], NRED, 6, pu * (1 - ou), 22);
    if (ou > 0) { frameScene(c, 520, 520, 340, 240, T, ou, () => { niceScene(c, 520, 600, .7, T, 1); rig(c, 470, 600, 110, PZ.cheer, NP.you, { glow: .5 }); }); note(c, 'YOUR OWN LIFE', 520, 700, { size: 30, k: 'g', u: ou * 2 }); }
  }, ['clear', 'pushing', 'own'], .03],
]);
seq('c14_6', [
  [null, (c, t, T, K) => { // mistake five, the sneakiest: turning Transurfing itself into a pendulum
    counter5(c, 4, t); const pu = uu(t, K[1] - .5, .8); const an = .55 * Math.sin(T * 1.4) * pu; const bx = 960 + Math.sin(an) * 380, by = 260 + Math.cos(an) * 380; nl(c, [[960, 260], [bx, by]], NP.b, 4, pu); G(c, 960, 260, 14, col(NP.b), pu); bookV(c, bx, by, 1.3, pu, NP.b); G(c, bx, by, 120, col(NP.b), .25 * pu);
    nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); for (let k = 0; k < 3; k++) { const fx = 560 + k * 400; rig(c, fx, 900, 220, { ...PZ.reach, fac: fx < bx ? 1 : -1, tor: .2 }, NP.you, { a: uu(t, K[0] - .4 + k * .2, .5) }); if (pu > 0) nl(c, cr([[fx + (fx < bx ? 30 : -30), 730], [lerp(fx, bx, .5), 700], [bx, by + 80]], 6), NP.b, 2, pu * .5); }
  }, ['sneakiest', 'pendulum'], .03],
  ['obsessing', (c, t, T, K) => { // obsessing over doing it right; one negative thought ruined your track; arguing with strangers online
    counter5(c, 4, t); const P = [[480, 580], [960, 580], [1440, 580]]; P.forEach(([x, y], k) => { const u = uu(t, K[k] - .5, .5); box(c, x, y, 380, 360, [NP.a, NP.d, NP.b][k], 4, u); });
    { const u = uu(t, K[0] - .5, .5); for (let j = 0; j < 4; j++) { box(c, 380, 470 + j * 70, 34, 34, NP.a, 3, u); nl(c, [[420, 470 + j * 70], [580, 470 + j * 70]], NP.e, 3, u * .6); if ((Math.floor(t * 4) + j) % 3 === 0) crossN(c, 380, 470 + j * 70, 14, u, 4); else nl(c, [[368, 470 + j * 70], [376, 478 + j * 70], [392, 460 + j * 70]], NP.c, 3, u); } }
    { const u = uu(t, K[1] - .5, .5), ru = uu(t, K[1] - .2, .5); for (let k = -1; k <= 1; k++) nl(c, [[960 + k * 50, 740], [960 + k * 18, 460]], k === 0 ? NP.c : NP.e, 3, u); if (ru > 0) { nl(c, [[930, 560], [970, 600], [940, 640], [990, 690]], NRED, 5, ru); thinkBub(c, 1060, 440, 40, NRED, ru, () => lab(c, '!', 1060, 456, 40, 1, 'r')); } }
    { const u = uu(t, K[2] - .5, .5); for (let k = 0; k < 4; k++) { const x = 1440 + (k % 2 ? 70 : -70), y = 470 + k * 70, sh = 4 * Math.sin(t * 18 + k); box(c, x + sh, y, 200, 50, k % 2 ? NRED : NP.b, 3, u); lab(c, k % 2 ? '!!' : '?!', x + sh, y + 8, 28, u, k % 2 ? 'r' : 'p'); } }
  }, ['right', 'ruined', 'online'], .03],
  ["that's", (c, t, T, K) => { // that's importance again, just wearing a new costume
    const iu = uu(t, K[0] - .5, .8); bumpGrid(c, T, 260 * iu, 1, 960, 640, NP.a); const cu = uu(t, K[1] - .4, .6, EZ.back); if (cu > 0) { const y = 640 - 260 * iu - 40; nl(c, [[900, y + 10], [1020, y + 10]], NP.d, 5, cu); box(c, 960, y - 40 * cu, 80, 80 * cu, NP.d, 5, cu); nl(c, [[925, y - 10], [995, y - 10]], NP.b, 4, cu); G(c, 960, y - 30, 120, col(NP.d), .2 * cu); }
    note(c, 'IMPORTANCE', 1460, 380, { size: 36, k: 'g', u: (t - K[0] + .3) * 1.3 });
  }, ['importance', 'costume'], .04],
]);
seq('c14_7', [
  [null, (c, t, T, K) => { // Zeland isn't asking anyone to believe; he's asking you to test it
    const bu = uu(t, K[0] - .4, .5); qN(c, 640, 560, 160, bu * (1 - uu(t, K[1] - .2, .5) * .6)); if (bu > 0) crossN(c, 640, 520, 110 * uu(t, K[0] + .3, .3), uu(t, K[0] + .3, .3) * (1 - uu(t, K[1] - .2, .5) * .5), 12);
    const tu = uu(t, K[1] - .4, .6, EZ.back); flaskN(c, 1280, 600, 1.2 * Math.max(.01, tu), T, tu, NP.a); for (let k = 0; k < 6; k++) { const ph = (t * .7 + k / 6) % 1; G(c, 1250 + (k % 3) * 30, 640 - ph * 260, 10, col(NP.c), tu * (1 - ph)); }
  }, ['believe', 'test'], .04],
  ['so', (c, t, T, K) => { // hold it lightly, like a tool you pick up, not a rulebook you're scared of breaking
    const lu = uu(t, K[0] - .4, .8); handOpen(c, 700, 640, 2.2, lu, 1, NP.you); c.save(); c.translate(700, 560 - 10 * Math.sin(T * 1.5)); c.rotate(-.2); nl(c, [[-120, 0], [80, 0]], NP.c, 7, uu(t, K[1] - .5, .5)); nl(c, cpts(110, 0, 34, 30), NP.c, 6, uu(t, K[1] - .5, .5)); c.restore();
    const ru = uu(t, K[2] - .4, .5, EZ.back); if (ru > 0) { bookV(c, 1300, 560, 2.0, ru, NP.e); chainN(c, [1160, 460], [1440, 660], ru, NP.e); chainN(c, [1440, 460], [1160, 660], ru, NP.e); padlockN(c, 1300, 520, .35, 0, ru, NP.e); crossN(c, 1300, 560, 160 * uu(t, K[2] + .5, .3), uu(t, K[2] + .5, .3), 14); }
  }, ['lightly', 'tool', 'rulebook'], .03],
]);

// ---------------- XII. ONE PROBLEM, START TO FINISH ----------------
seq('c15_1', [
  [null, (c, t, T, K) => { // run one ordinary situation through the whole model: stuck in a job you can't stand, and you want out
    ribbon7(c, -1, T, t, 1, true); const su = uu(t, K[0] - .4, .6); for (const x of [560, 1180]) { nl(c, [[x, 900], [x, 520]], NP.e, 5, su); } nl(c, [[560, 520], [1180, 520]], NP.e, 3, su * .5); deskScene(c, 760, 860, 1.1, T, { pose: { ...PZ.sitS, hd: .15 }, a: su, scr: 0 }); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5);
    const ku = uu(t, K[1] - .3, .5); if (ku > 0) { chainN(c, [560, 640], [800, 760], ku, NP.e); chainN(c, [1180, 640], [940, 760], ku, NP.e); } const ou = uu(t, K[2] - .5, .6); if (ou > 0) { doorN(c, 1480, 900, .5 * ou, true, .8, ou); G(c, 1480, 720, 200, col(NP.c), .2 * ou); }
  }, ['situation', 'stuck', 'out'], .03],
]);
seq('c15_2', [
  [null, (c, t, T, K) => { // importance: I NEED to get out; if this fails, I'm done; a bump; balancing forces
    ribbon7(c, 0, T, t); const nu = uu(t, K[0] - .5, 1.0, EZ.io); bumpGrid(c, T, 300 * nu, 1, 960, 720, NP.a); const fu = uu(t, K[1] - .4, .5); if (fu > 0) { pageN(c, 960, 720 - 300 * nu - 90, 110, 140, NP.c, fu, 1); qN(c, 960, 720 - 300 * nu - 90, 50, fu); }
    const bu = uu(t, K[3] - .4, .6); if (bu > 0) for (const sg of [-1, 1]) { const x = 960 + sg * 320, y = 340; arrowN(c, [x + sg * 80, y - 60], [x - sg * 30, y + 60], NRED, 6, bu * (.7 + .3 * Math.sin(T * 6)), 24); G(c, x, y, 100, col(NRED), .15 * bu); }
  }, ['need', 'fails', 'bump', 'balancing'], .03],
  ['so', (c, t, T, K) => { // so you lower it: I'd like a better job; if this one doesn't land, there's another way
    ribbon7(c, 0, T, t); const lu = uu(t, K[0] - .4, 1.2, EZ.io); bumpGrid(c, T, lerp(300, 30, lu), 1, 960, 720, NP.a); const bu = uu(t, K[1] - .4, .5); if (bu > 0) briefN(c, 960, 560, 1.2, bu, NP.c);
    const wu = uu(t, K[2] - .6, 1.0); for (let k = -2; k <= 2; k++) don(c, cr([[960, 640], [960 + k * 80, 560], [960 + k * 300, 420]], 6), wu, k ? NP.a : NP.c, 3, k ? .6 : 1); for (let k = -2; k <= 2; k++) if (k) doorN(c, 960 + k * 300, 420, 0, false, .25, wu);
  }, ['lower', 'better', 'way'], .03],
]);
seq('c15_3', [
  [null, (c, t, T, K) => { // pendulums feeding the panic: doom headlines, the endless scroll, the group chat
    ribbon7(c, 1, T, t); rig(c, 960, 880, 260, { ...PZ.standS, fac: 1, hd: .1 }, NP.you); const pu = uu(t, K[0] - .4, .5); G(c, 960, 720, 120, col(NRED), .3 * pu * (.6 + .4 * Math.sin(T * 7)));
    const S = [[480, 480, (x, y, a) => headlineCard(c, x, y, .55, a, NRED, -.05)], [960, 420, (x, y, a) => feedN(c, x, y, 240, 260, T, 120, 3, a)], [1440, 480, (x, y, a) => chatStack(c, x, y, 1, T, a)]];
    S.forEach(([x, y, f], k) => { const u = uu(t, K[k + 1] - .4, .5); if (u <= 0) return; f(x, y, u); const P = [[960, 700], [lerp(960, x, .5), lerp(700, y, .3) + 40], [x, y + 140]]; nl(c, P, NP.e, 2, u * .6); flowP(c, P, T, 8, NP.you, .5, 5, u); });
  }, ['panic', 'headlines', 'scroll', 'chat'], .03],
  ['you', (c, t, T, K) => { // you don't have to fight it; notice the hooks and stop paying in
    ribbon7(c, 1, T, t); const su = uu(t, K[2] - .3, .8); rig(c, 960, 880, 260, PZ.standS, NP.you, { glow: 1 + su }); G(c, 960, 720, 200, col(NP.you), .25 * su); const fu = uu(t, K[0] - .3, .3, EZ.back) * (1 - uu(t, K[0] + .6, .4)); if (fu > 0) { arrowN(c, [760, 600], [640, 560], NRED, 5, fu, 18); crossN(c, 700, 580, 40, fu, 8); }
    [[480, 480], [960, 420], [1440, 480]].forEach(([x, y], k) => { const P = [[960, 700], [lerp(960, x, .5), lerp(700, y, .3) + 40], [x, y + 140]]; nl(c, P, NP.e, 2, .6 * (1 - su)); flowP(c, P, T, 8, NP.you, .5, 5, 1 - su); const hu = uu(t, K[1] - .4, .5); hookN(c, x, y + 140, .5, .3 + .7 * hu); if (hu > 0) G(c, x, y + 160, 50, col(NP.c), .5 * hu * (1 - su)); box(c, x, y, 200, 150, NP.e, 3, .5); });
  }, ['fight', 'hooks', 'paying'], .03],
]);
seq('c15_4', [
  [null, (c, t, T, K) => { // two rejections in a row; the old reflex: typical, nobody wants me; weeks later the mirror hands it back
    ribbon7(c, 2, T, t); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); for (let k = 0; k < 2; k++) { const u = uu(t, K[0] - .5 + k * .4, .4, EZ.back); if (u <= 0) continue; pageN(c, 440 + k * 60, 440 + k * 30, 140, 180, NP.e, u, 1, -.1 + k * .15); crossN(c, 440 + k * 60, 440 + k * 30, 50 * u, u, 8); }
    const ru = uu(t, K[1] - .4, .5); rig(c, 760, 880, 300, ru > 0 ? { ...PZ.slump, fac: 1 } : PZ.standS, NP.you); if (ru > 0) cmtIcon(c, 900, 460, .9, '...', ru * (1 - uu(t, K[3] - .5, .5) * .5), NRED);
    const mu = uu(t, K[3] - .6, .8); if (mu > 0) mirrorN(c, 1360, 580, 380, 600, T, mu, NP.a, () => { rig(c, 1360, 880, 300, { ...PZ.slump, fac: -1 }, NP.you, { a: .7, glow: .4 }); cmtIcon(c, 1220, 460, .7, '...', .7, NRED); });
  }, ['rejections', 'reflex', 'wants', ['mirror', 1]], .03],
  [['so', 0], (c, t, T, K) => { // so this time you catch it, change the image you're holding up, and give the glass time
    ribbon7(c, 2, T, t); nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const cu = uu(t, K[0] - .4, .6, EZ.back), gu = uu(t, K[1] - .4, .8); rig(c, 760, 880, 300, { ...PZ.standS, fac: 1, sr: 1.8 * cu, er: .4 }, NP.you); if (cu > 0) { cmtIcon(c, lerp(900, 840, cu), lerp(460, 520, cu), .9, gu > .5 ? '+' : '...', 1, gu > .5 ? NP.c : NRED); }
    const tu = uu(t, K[2] - .5, .6); mirrorN(c, 1360, 580, 380, 600, T, 1, NP.a, () => { rig(c, 1360, 880, 300, { ...PZ.standS, fac: -1 }, NP.you, { a: .5 + .3 * tu, glow: .4 }); }); if (tu > 0) hourglassN(c, 1660, 500, .5, T, tu, NP.c);
  }, ['catch', 'change', 'time'], .03],
]);
seq('c15_5', [
  [null, (c, t, T, K) => { // intention: not hoping, not wishing: decide, act: send the applications, make the calls, like raising your hand
    ribbon7(c, 3, T, t); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5); const hu = uu(t, K[0] - .3, .4, EZ.back), wu = uu(t, K[1] - .3, .4, EZ.back); if (hu > 0) { heartN(c, 480, 420, 2, NP.d, hu); crossN(c, 480, 420, 60 * hu, hu, 8); } if (wu > 0) { goalStar(c, 640, 380, 50, T, wu, NP.d); crossN(c, 640, 380, 60 * wu, wu, 8); }
    const du = uu(t, K[2] - .4, .6), ru = uu(t, K[5] - .3, .6, EZ.io); rig(c, 960, 900, 340, { ...PZ.standS, fac: 1, sr: lerp(0, 2.9, ru), er: .1 }, NP.you, { glow: 1 + du * .5 }); const au = uu(t, K[3] - .4, 1.6); for (let k = 0; k < 4; k++) { const u = cl(au * 1.6 - k * .2); if (u <= 0 || u >= 1) continue; const p = mixV([1020, 640], [1640, 300 + k * 70], EZ.o(u)); box(c, p[0], p[1], 70, 46, NP.c, 3, 1 - u * .3); nl(c, [[p[0] - 35, p[1] - 23], [p[0], p[1]], [p[0] + 35, p[1] - 23]], NP.c, 2, 1 - u * .3); }
    const pu = uu(t, K[4] - .4, .5, EZ.back); if (pu > 0) { phoneN(c, 1380, 720, .45 * pu, pu, NP.c); signalRings(c, 1380, 620, T, NP.c, pu, 3, 120); }
  }, ['hoping', 'wishing', 'decide', 'applications', 'calls', 'hand'], .03],
]);
seq('c15_6', [
  [null, (c, t, T, K) => { // a few minutes a day inside the scene: your first ordinary Tuesday in the new role; then the process: this one application
    ribbon7(c, 4, T, t); const mu = uu(t, K[0] - .4, .5); hourglassN(c, 420, 560, .7, T, mu, NP.c); const su = uu(t, K[1] - .6, .8); frameScene(c, 860, 560, 520, 380, T, Math.max(mu * .3, su), () => { deskScene(c, 800, 720, .9, T, { pose: PZ.sitS, a: 1, scr: 1 }); box(c, 1030, 440, 90, 90, NP.c, 4, 1); lab(c, 'TUE', 1030, 454, 30, 1, 'g'); windowN(c, 660, 440, 120, 120, T, 1); });
    const pu = uu(t, K[2] - .4, .6); for (let k = 0; k < 4; k++) { const x = 1300 + k * 110, y = 820 - k * 70; nl(c, cpts(x, y, 44, 30, 16), k === 0 ? NP.you : NP.e, k === 0 ? 4 : 3, pu); } const au = uu(t, K[3] - .4, .5, EZ.back); if (au > 0) { pageN(c, 1300, 650, 100, 130, NP.c, au, 1); checkN(c, 1340, 600, .1 * au, uu(t, K[3] + .3, .3)); }
  }, ['minutes', 'tuesday', 'process', 'application'], .03],
]);
seq('c15_7', [
  [null, (c, t, T, K) => { // the flow: interview goes sideways, role frozen; instead of spiraling, coordinate; stay open to the door you didn't plan for
    ribbon7(c, 5, T, t); const bank = (y0, s) => { const P0 = []; for (let x = 200; x <= 1720; x += 10) P0.push([x, y0 + 20 * Math.sin(x * .006 + s)]); return P0; }; nl(c, bank(420, 0), NP.e, 3, .7); nl(c, bank(820, 2), NP.e, 3, .7); for (let k = 0; k < 7; k++) { const y = 470 + k * 48, ph = (t * .5 + k * .17) % 1; nl(c, [[200 + ph * 1400, y], [280 + ph * 1400, y]], NP.a, 2, .35 * Math.sin(Math.PI * ph)); }
    const bx = lerp(340, 1000, uu(t, 0, 13, EZ.lin)); rowboat(c, bx, 600, .9, T, 1, 0); const su = uu(t, K[0] - .4, .5); if (su > 0) { c.save(); c.translate(760, 340); c.rotate(.5 * su); chairN(c, -50, 40, .4, su, NP.e); chairN(c, 50, 40, .4, su, NP.e); c.restore(); } const fu = uu(t, K[1] - .4, .5); if (fu > 0) { briefN(c, 1040, 340, .7, fu, NP.a); for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3; nl(c, [[1040, 340], [1040 + Math.cos(an) * 60 * fu, 340 + Math.sin(an) * 60 * fu]], NP.a, 2, fu * .7); } }
    const sp = uu(t, K[2] - .4, .5) * (1 - uu(t, K[3] - .3, .5)); if (sp > 0) spiralN(c, bx, 520, 90, T * 2, NRED, sp); const ou = uu(t, K[3] - .3, .5); if (ou > 0) G(c, bx, 600, 180, col(NP.c), .2 * ou); const du = uu(t, K[4] - .6, .8); if (du > 0) { doorN(c, 1460, 420, .6 * du, true, .45, du); G(c, 1460, 320, 160, col(NP.c), .25 * du); }
  }, ['sideways', 'frozen', 'spiraling', 'coordinate', 'door'], .03],
]);
seq('c15_8', [
  [null, (c, t, T, K) => { // frailing: stop performing for approval; get curious about the people across the table: their problems, what they need
    ribbon7(c, 6, T, t); nl(c, [[560, 720], [1360, 720]], NP.e, 6, 1); nl(c, [[620, 720], [620, 880]], NP.e, 4, .6); nl(c, [[1300, 720], [1300, 880]], NP.e, 4, .6); const pu = uu(t, K[0] - .4, .5) * (1 - uu(t, K[1] - .3, .6)); rig(c, 480, 880, 300, pu > 0 ? { ...PZ.cheer, fac: 1, hd: -.1 } : { ...PZ.standS, fac: 1, hd: .05 }, NP.you, { glow: 1 + pu }); rig(c, 1380, 880, 280, { ...PZ.standS, fac: -1 }, NP.a); rig(c, 1540, 880, 280, { ...PZ.standS, fac: -1 }, NP.a);
    if (pu > 0) { lit(c, () => { c.fillStyle = `rgba(255,255,255,${.05 * pu})`; c.beginPath(); c.moveTo(430, 300); c.lineTo(530, 300); c.lineTo(640, 880); c.lineTo(320, 880); c.closePath(); c.fill(); }); for (let k = 0; k < 3; k++) { const an = T * 4 + k * TAU / 3; G(c, 480 + Math.cos(an) * 70, 520 + Math.sin(an) * 30, 12, col(NP.c), pu); } }
    const cu = uu(t, K[1] - .3, .6); if (cu > 0) { for (let k = 0; k < 3; k++) { const ph = (t * .7 + k / 3) % 1; nl(c, circlePts(600 + ph * 600, 560, 40 + ph * 40, 20, -.6, .6), NP.c, 3, cu * (1 - ph)); } } const ru = uu(t, K[2] - .4, .5); if (ru > 0) { gearN(c, 1380, 460, 34, T, NP.a, ru, 8); gearN(c, 1540, 470, 28, -T, NP.a, ru, 8); } const nu = uu(t, K[3] - .4, .5, EZ.back); if (nu > 0) { G(c, 1460, 400, 80, col(NP.c), .4 * nu); goalStar(c, 1460, 380, 30, T, nu, NP.c); }
  }, ['performing', 'curious', 'problems', 'need'], .03],
]);
seq('c15_9', [
  [null, (c, t, T, K) => { // what's missing: no white-knuckling, no couch waiting for a sign; still doing everything sensible, without the desperation leaking out
    ribbon7(c, -1, T, t, 1, true); const wu = uu(t, K[0] - .3, .4, EZ.back); if (wu > 0) { nl(c, cr([[400, 480], [440, 420], [500, 420], [520, 470], [500, 520], [420, 520], [400, 480]], 4), NP.you, 5, wu); for (let k = 0; k < 4; k++) nl(c, [[430 + k * 22, 420], [430 + k * 22, 450]], NP.you, 3, wu); crossN(c, 460, 470, 80 * wu, wu, 10); }
    const cu = uu(t, K[1] - .3, .4, EZ.back); if (cu > 0) { couchN(c, 640, 680, .6, cu); crossN(c, 640, 620, 80 * cu, cu, 10); } nl(c, [[860, 860], [1700, 860]], NP.e, 3, .5); const su = uu(t, K[2] - .4, 4, EZ.lin); rig(c, lerp(980, 1500, su), 860, 260, walkP(t * 3.4), NP.you);
    const du = uu(t, K[3] - .4, .5); if (du > 0) for (let k = 0; k < 5; k++) { const ph = (t * .8 + k / 5) % 1; G(c, lerp(980, 1500, su) + 20, 640 + ph * 200, 8, col(NRED), du * (1 - ph) * (1 - uu(t, K[3] + .6, .6))); }
  }, ['whiteknuckling', 'couch', 'sensible', 'desperation'], .03],
]);
seq('c15_10', [
  [null, (c, t, T, K) => { // every one of those steps assumed something: that a new job is what you want; the question most people skip
    ribbon7(c, -1, T, t, 1 - uu(t, K[0] - .4, .6) * .7, true); const ju = uu(t, K[1] - .6, .6); briefN(c, 960, 560, 2, ju, NP.c); qN(c, 960, 460, 160 * uu(t, K[1] - .2, .5, EZ.back), uu(t, K[1] - .2, .5));
    nl(c, [[260, 860], [760, 860]], NP.e, 3, .6); nl(c, [[1160, 860], [1660, 860]], NP.e, 3, .6); const ku = uu(t, K[2] - .6, 1.2); for (let k = 0; k < 4; k++) { const u = cl(ku * 1.4 - k * .12); const x = lerp(400 + k * 80, 1300 + k * 80, u), y = 860 - Math.sin(Math.PI * u) * 160; rig(c, x, y, 140, u > 0 && u < 1 ? PZ.cheer : PZ.standS, NP.e, { a: .5 + .5 * ku }); }
  }, ['assumed', 'want', 'skip'], .03],
]);

// ---------------- XIII. YOUR GOAL, YOUR DOOR ----------------
seq('c8_1', [
  [null, (c, t, T, K) => { // which track do you actually choose? your goal and your door
    trackField(c, T, { n: 7, VP: [960, 400], a: .8, hi: -1 }); rig(c, 960, 960, 170, PZ.standS, NP.you); const qu = uu(t, K[1] - .4, .4, EZ.back) * (1 - uu(t, K[2] - .4, .4)); if (qu > 0) qN(c, 960, 700, 70 * qu, qu);
    const gu = uu(t, K[2] - .3, .6, EZ.back); if (gu > 0) goalStar(c, trackX(4, 7, 430, [960, 400]), 330, 40 * gu, T, gu); const du = uu(t, K[3] - .3, .6, EZ.back); if (du > 0) { const y = 640; doorN(c, trackX(4, 7, y, [960, 400]), y, 0, true, .4 * du, du); }
  }, [['which', 1], 'choose', 'goal', 'door'], .03],
]);
seq('c8_2', [
  [null, (c, t, T, K) => { // most people never find either, because they're chasing someone else's
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const ru = uu(t, K[0] - .4, 6, EZ.lin); rig(c, lerp(460, 760, ru), 880, 260, runP(t * 7), NP.you); const ox = 1380, sx = ox - 220 + 40 * Math.sin(T * 1.2); rig(c, ox, 880, 300, { ...PZ.standS, fac: -1, sr: 1.4, er: .2 }, NP.d, { a: uu(t, K[1] - .5, .5) + .3 });
    nl(c, [[ox - 60, 620], [sx, 420]], NP.e, 4, 1); nl(c, [[sx, 420], [sx, 520]], NP.e, 2, 1); goalStar(c, sx, 560, 36, T, 1, NP.d);
  }, ['chasing', "else's"], .03],
  [['the', 0], (c, t, T, K) => { // the mind picks goals: prestigious, sensible, ones that impress people
    gearN(c, 560, 560, 110, T, NP.a, 1, 12); G(c, 560, 560, 160, col(NP.a), .2); const I = [(x, y, a) => crownN(c, x, y + 40, .9, a, NP.c), (x, y, a) => briefN(c, x, y, 1.0, a, NP.a), (x, y, a) => { trophyN(c, x, y, 1.1, a); crowd(c, x, y + 160, 4, 50, 50, NP.e, a * .7, 1, -1, 3); }];
    I.forEach((f, k) => { const u = uu(t, K[k + 1] - .4, .5, EZ.back); if (u <= 0) return; const x = 1000 + k * 260, y = 520; box(c, x, y, 200, 260, NP.e, 3, u * .6); f(x, y, u); don(c, [[680, 560], [x - 110, y]], u, NP.a, 2, .5); });
  }, ['mind', 'prestigious', 'sensible', 'impress'], .03],
  [['a', 0], (c, t, T, K) => { // a lot are planted by pendulums; you chase them, get there, and feel nothing
    nl(c, [[160, 860], [1760, 860]], NP.e, 3, .6); const pu = uu(t, K[0] - .6, 1.4); const an = .5 * Math.sin(T * 1.6); const bx = 760 + Math.sin(an) * 300, by = 240 + Math.cos(an) * 300; nl(c, [[620, 240], [900, 240]], NP.e, 4, .7); nl(c, [[760, 240], [bx, by]], NP.b, 4, 1); nl(c, cpts(bx, by, 30, 30), NP.b, 4, 1); G(c, bx, by, 60, col(NP.b), .6); for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; G(c, bx + 30 * Math.sin(k * 2.1), by + 30 + ph * 90, 6, col(NP.b), (1 - ph) * pu); }
    for (let k = 0; k < 4; k++) { const u = cl(pu * 4 - k); if (u <= 0) continue; const x = 460 + k * 200; nl(c, [[x, 860], [x, 760]], NP.b, 3, u); nl(c, [[x, 760], [x + 50, 780], [x, 800]], NP.b, 3, u); }
    const cu = uu(t, K[1] - .4, 2.0, EZ.io); rig(c, lerp(1640, 1100, cu), 860, 260, cu > 0 && cu < 1 ? runP(t * 7) : PZ.standS, NP.you); const nu = uu(t, K[2] - .3, .6); if (nu > 0) { G(c, 1100, 650, 160, col(NP.e), .2 * nu); lab(c, '...', 1100, 520, 40, nu, 's'); }
  }, ['planted', 'chase', 'nothing'], .03],
]);
seq('c8_3', [
  [null, (c, t, T, K) => { // your goal is what your soul actually wants: life like one continuous holiday; not a duty, not a trophy; glad to wake up in
    rig(c, 420, 860, 300, PZ.standS, NP.you); const su = uu(t, K[0] - .4, .6); G(c, 420, 680, 90, col(NP.b), .7 * su); don(c, [[460, 680], [700, 520]], su, NP.b, 3, 1); nl(c, [[160, 860], [760, 860]], NP.e, 3, .5);
    const hu = uu(t, K[1] - .6, 1.4); for (let k = 0; k < 8; k++) { const u = cl(hu * 8 - k); if (u <= 0) continue; sunN2(c, 760 + k * 120, 460, 22, T + k, u); } nl(c, [[740, 520], [740 + 960 * hu, 520]], NP.c, 3, hu);
    const du = uu(t, K[2] - .3, .4, EZ.back), tu = uu(t, K[3] - .3, .4, EZ.back); if (du > 0) { box(c, 1000, 720, 90, 120, NP.e, 4, du); for (let j = 0; j < 3; j++) nl(c, [[970, 690 + j * 26], [1030, 690 + j * 26]], NP.e, 2, du); crossN(c, 1000, 720, 60 * du, du, 8); } if (tu > 0) { trophyN(c, 1220, 740, .9, tu); crossN(c, 1220, 720, 60 * tu, tu, 8); }
    const wu = uu(t, K[4] - .5, .8); if (wu > 0) { windowN(c, 1500, 680, 160, 140, T, wu); G(c, 1500, 680, 200, col(NP.c), .2 * wu); }
  }, ['soul', 'holiday', 'duty', 'trophy', 'wake'], .03],
]);
seq('c8_4', [
  [null, (c, t, T, K) => { // drop the mind's questions: is it realistic? how? would it impress anyone? they kill goals before they're born
    const ku = uu(t, K[3] - .4, 1.2); seedling(c, 960, 720, 2.2, ku, T, 1); G(c, 960, 600, 120, col(NP.a), .3 * (1 - ku)); const qs = [K[1], K[2], K[2] + 1.2]; for (let k = 0; k < 3; k++) { const u = uu(t, qs[k] - .5, .5, EZ.back); if (u <= 0) continue; const an = T * .6 + k * TAU / 3, r = lerp(380, 140, ku); const x = 960 + Math.cos(an) * r, y = 560 + Math.sin(an) * r * .5; thinkBub(c, x, y, 60, NP.a, u, () => { gearN(c, x, y - 10, 18, T, NP.a, 1, 8); lab(c, '?', x, y + 34, 26, 1, 's'); }); }
    note(c, 'MIND', 960, 260, { size: 36, k: 'c', u: (t - K[0] + .3) * 1.3 });
  }, ['questions', 'realistic', 'impress', 'kill'], .03],
  ['instead', (c, t, T, K) => { // imagine living it and notice: does something light up, or is there that heaviness?
    const iu = uu(t, K[0] - .4, .6); for (const [x, sg] of [[620, 1], [1300, -1]]) { nl(c, [[x - 220, 860], [x + 220, 860]], NP.e, 3, .5); frameScene(c, x, 420, 320, 200, T, iu, () => niceScene(c, x, 480, .45, T, 1), sg > 0 ? NP.c : NP.e); }
    const lu = uu(t, K[1] - .4, .6); rig(c, 620, 860, 280, lu > 0 ? PZ.cheer : PZ.standS, NP.you, { glow: 1 + lu }); if (lu > 0) { G(c, 620, 700, 220, col(NP.c), .3 * lu); bulbN(c, 620, 520, .5 * lu, lu, NP.c); }
    const hu = uu(t, K[2] - .4, .6); rig(c, 1300, 860, 280, hu > 0 ? { ...PZ.slump, fac: -1 } : PZ.standS, NP.you); if (hu > 0) weightN(c, 1300, 600, 1.2, hu);
  }, ['imagine', 'light', 'heaviness'], .03],
]);
seq('c8_5', [
  [null, (c, t, T, K) => { // your door is your way there: the path that fits you, the work that doesn't drain you, where time disappears
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const du = uu(t, K[0] - .4, .6); doorN(c, 760, 880, .1 + .3 * uu(t, K[1] - .4, .8), true, 1.0, du); const fu = uu(t, K[1] - .4, .6); rig(c, 760, 880, 300, PZ.stand, NP.you, { wire: 1, a: fu * .6, glow: .4 }); if (fu > 0) G(c, 760, 700, 160, col(NP.c), .25 * fu);
    const bu = uu(t, K[2] - .4, .5); batteryN(c, 1300, 420, .6, .2 + .8 * uu(t, K[2], 1.0), bu, NP.c); const cu = uu(t, K[3] - .5, .5), dis = uu(t, K[3], 1.2); clockN(c, 1300, 680, 80, T * 3, cu * (1 - dis)); if (dis > 0) for (let k = 0; k < 12; k++) { const an = k * TAU / 12; G(c, 1300 + Math.cos(an) * 80 * (1 + dis), 680 + Math.sin(an) * 80 * (1 + dis), 6, col(NP.a), cu * (1 - dis)); }
  }, ['door', 'fits', 'drain', 'disappears'], .03],
]);
seq('c8_6', [
  [null, (c, t, T, K) => { // go after your own goal, through your own door, and the other things come with it: money, recognition, the right people
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); goalStar(c, 1460, 360, 50, T, uu(t, K[0] - .5, .5)); doorN(c, 1160, 880, .6, true, .8, uu(t, K[1] - .5, .5)); const wu = uu(t, K[1] - .2, 3.0, EZ.io); const x = lerp(460, 1100, wu); rig(c, x, 880, 260, wu > 0 && wu < 1 ? walkP(t * 3.6) : PZ.standS, NP.you);
    const F = [(px, py, a) => coin2(c, px, py, 30, T * 3, a), (px, py, a) => goalStar(c, px, py, 26, T, a, NP.a), (px, py, a) => { for (let j = 0; j < 3; j++) rig(c, px - 30 + j * 30, py + 30, 60, PZ.stand, NP.b, { a, glow: .3 }); }];
    F.forEach((f, k) => { const u = uu(t, K[k + 2] - .4, .5, EZ.back); if (u <= 0) return; const an = T * .9 + k * TAU / 3; f(x - 160 - k * 120 + Math.cos(an) * 20, 600 + Math.sin(an) * 30, u); });
  }, ['goal', 'door', 'money', 'recognition', 'people'], .03],
  [['not', 0], (c, t, T, K) => { // not as the goal, as side effects of being on your track
    trackField(c, T, { n: 7, VP: [960, 400], hi: 3, sp: .3, a: .9 }); rig(c, 960, 960, 170, walkP(t * 3), NP.you); goalStar(c, 960, 330, 40, T, 1); const eu = uu(t, K[0] - .5, .6); for (let k = 0; k < 6; k++) { const an = T * .8 + k * TAU / 6, x = 960 + Math.cos(an) * 220, y = 760 + Math.sin(an) * 70; if (k % 3 === 0) coin2(c, x, y, 20, T * 3 + k, eu); else if (k % 3 === 1) goalStar(c, x, y, 16, T, eu, NP.a); else G(c, x, y, 20, col(NP.b), eu); }
    const tu = uu(t, K[1] - .4, .5); if (tu > 0) G(c, 960, 700, 300, col(NP.c), .12 * tu);
  }, ['effects', 'track'], .03],
]);
seq('c8_7', [
  [null, (c, t, T, K) => { // most people chase the side effects and hope the meaning shows up later; he flips it: go for the meaning and the rest follows
    const fu = uu(t, K[2] - .4, 1.0, EZ.io); c.save(); c.translate(960, 560); c.rotate(Math.PI * fu); c.translate(-960, -560); const A = [560, 560], B = [1360, 560]; const L = fu < .5 ? A : B, Rr = fu < .5 ? B : A; c.restore();
    const cu = uu(t, K[0] - .4, .5); const pL = mixV(A, B, fu), pR = mixV(B, A, fu); coin2(c, pL[0], pL[1] - 40, 60, T * 2, cu); coin2(c, pL[0] + 50, pL[1] + 40, 40, T * 2 + 1, cu); const mu = uu(t, K[1] - .4, .5); heartN(c, pR[0], pR[1], 3, NP.b, mu); G(c, pR[0], pR[1], 140, col(NP.b), .3 * mu);
    if (fu < .5) { arrowN(c, [680, 560], [1220, 560], NP.e, 4, cu * (1 - fu * 2), 20); qN(c, 960, 480, 50, mu * (1 - fu * 2)); } const ru = uu(t, K[4] - .5, .6); if (fu >= .5) arrowN(c, [680, 560], [1220, 560], NP.c, 5, Math.max(ru, (fu - .5) * 2), 22);
  }, ['chase', 'meaning', 'flips', ['meaning', 1], 'follows'], .03],
  ['okay', (c, t, T, K) => { // that's the theory; let's turn it into something you can actually test
    const tu = uu(t, K[0] - .4, .5), xu = uu(t, K[1] - .8, 1.0, EZ.io); bookV(c, lerp(960, 560, xu), 560, 2.0, tu * (1 - xu * .5), NP.a); flaskN(c, lerp(1360, 960, xu), 620, 1.1, T, xu, NP.c); for (let k = 0; k < 7; k++) { const u = uu(t, K[1] + k * .08, .3); box(c, 1300 + (k % 4) * 80, 420 + Math.floor(k / 4) * 70, 60, 50, NP.c, 3, u); }
  }, ['theory', 'test'], .03],
]);

// ---------------- XIV. SEVEN DAYS ----------------
seq('c9_1', [
  [null, (c, t, T, K) => { // a seven-day experiment: not an official program; Zeland's ideas turned into one small exercise a day
    calStrip(c, -1, t, uu(t, K[0] - .8, .6), true); flaskN(c, 760, 640, 1.0, T, uu(t, K[0] - .4, .6), NP.c); const ou = uu(t, K[1] - .4, .5); if (ou > 0) { box(c, 1240, 600, 260, 200, NP.e, 4, ou); nl(c, cpts(1300, 650, 36, 40), NP.d, 4, ou); for (let j = 0; j < 3; j++) nl(c, [[1150, 540 + j * 30], [1300, 540 + j * 30]], NP.e, 2, ou); crossN(c, 1240, 600, 90 * uu(t, K[1] + .3, .3), uu(t, K[1] + .3, .3), 10); }
    const du = uu(t, K[2] - .4, .5); if (du > 0) G(c, 960, 215, 520, col(NP.c), .08 * du);
  }, ['sevenday', 'official', ['day', 0]], .03],
]);
seq('c9_2', [
  [null, (c, t, T, K) => { // day one: the importance audit; write down three things you're gripping hardest; write a lighter version of each
    calStrip(c, 0, t); note(c, 'IMPORTANCE AUDIT', 960, 330, { size: 34, k: 'g', u: (t - K[0] + .3) * 1.3 }); box(c, 960, 640, 640, 420, NP.e, 4, 1); for (let j = 0; j < 3; j++) { const y = 520 + j * 120, u = uu(t, K[1] - .3 + j * .3, .4), lu = uu(t, K[2] - .3 + j * .6, .6); don(c, [[700, y], [1000, y]], u, NP.a, 3, 1); if (lu < 1) weightN(c, 1120, y - 10, .6, u * (1 - lu)); if (lu > 0) { const yy = y - 20 - 30 * lu; featherN(c, 1120, yy, .5, T + j, lu); } }
    const wu = uu(t, K[3] - .4, .5); if (wu > 0) for (let k = -1; k <= 1; k++) don(c, [[1260, 800], [1380, 800 + k * 40]], wu, NP.c, 3, .8);
  }, ['audit', 'three', 'lighter', ['way', 1]], .03],
]);
seq('c9_3', [
  [null, (c, t, T, K) => { // day two: pendulum spotting: a headline, a comment, a group chat: just name it; don't fight, notice it and let it swing past
    calStrip(c, 1, t); note(c, 'PENDULUM SPOTTING', 960, 330, { size: 34, k: 'g', u: (t - K[0] + .3) * 1.3 }); radarN(c, 560, 640, 180, T, uu(t, K[0] - .2, .6)); const I = [(x, y, a) => headlineCard(c, x, y, .35, a, NRED, -.05), (x, y, a) => cmtN(c, x, y, .7, a, NP.b, 1), (x, y, a) => chatStack(c, x, y, .7, T, a)];
    I.forEach((f, k) => { const u = uu(t, K[k + 1] - .4, .5, EZ.back); if (u <= 0) return; const x = 1000 + k * 260, y = 560; f(x, y, u); const nu = uu(t, K[4] - .3 + k * .15, .4); if (nu > 0) { pend(c, x, y + 110, 70, .5 * Math.sin(T * 2 + k), nu, NP.b, 14); } });
    const su = uu(t, K[5] - .6, 1.2); if (su > 0) { rig(c, 1260, 900, 160, PZ.standS, NP.you, { a: su, glow: .5 }); nl(c, [[160, 900], [1760, 900]], NP.e, 3, .4 * su); }
  }, ['spotting', 'headline', 'comment', 'chat', ['pendulum', 1], 'swing'], .03],
]);
seq('c9_4', [
  [null, (c, t, T, K) => { // day three: extinguish one: the argument, the defensiveness, the doom-scroll; do something lighter, something unexpected
    calStrip(c, 2, t); note(c, 'EXTINGUISH ONE', 960, 330, { size: 34, k: 'g', u: (t - K[0] + .3) * 1.3 }); const bu = uu(t, K[4] - .4, .8); const R0 = 200; nl(c, circlePts(800, 620, R0, 60, 0, TAU * (1 - bu * .15)), NRED, 4, 1 - bu * .6); for (let k = 0; k < 3; k++) { const an = -Math.PI / 2 + k * TAU / 3 + T * .5 * (1 - bu), u = uu(t, K[k + 1] - .4, .4, EZ.back); const x = 800 + Math.cos(an) * R0, y = 620 + Math.sin(an) * R0; nl(c, cpts(x, y, 46, 30), NRED, 4, u * (1 - bu * .6)); [() => lab(c, '!', x, y + 14, 44, u * (1 - bu * .6), 'r'), () => nl(c, cr([[x - 20, y - 20], [x, y + 20], [x + 20, y - 20]], 2), NRED, 4, u * (1 - bu * .6)), () => feedN(c, x, y, 50, 60, T, 120, -1, u * (1 - bu * .6))][k](); }
    const xu = uu(t, K[5] - .4, 1.4, EZ.o); if (xu > 0) bfly(c, lerp(800, 1440, xu), lerp(620, 480, xu) + 30 * Math.sin(T * 3), 1.2, T, NP.c, xu);
  }, ['extinguish', 'argument', 'defensiveness', 'doomscroll', 'lighter', 'unexpected'], .03],
]);
seq('c9_5', [
  [null, (c, t, T, K) => { // day four: catch the mirror: listen for the commentary; every time you catch one, swap it for the reflection you'd want back
    calStrip(c, 3, t); note(c, 'CATCH THE MIRROR', 960, 330, { size: 34, k: 'g', u: (t - K[0] + .3) * 1.3 }); const su = uu(t, K[3] - .4, .6); mirrorN(c, 1300, 640, 300, 420, T, 1, su > .5 ? NP.c : NP.a, () => { G(c, 1300, 640, 140, col(su > .5 ? NP.c : NRED), .25); });
    const cu = uu(t, K[1] - .5, .5); for (let k = 0; k < 3; k++) { const ph = (t * .25 + k / 3) % 1, x = lerp(460, 1200, ph), y = 520 + k * 90; const caught = k === 1 && t > K[2] - .2; if (!caught) cmtIcon(c, x, y, .5, '...', cu * Math.sin(Math.PI * ph), NRED); } const ku = uu(t, K[2] - .3, .4, EZ.back); if (ku > 0) { handOpen(c, 760, 680, 1.2, 1 - ku * .5, 1, NP.you); cmtIcon(c, 760, 600, .5, su > .5 ? '+' : '...', ku, su > .5 ? NP.c : NRED); }
    const ru = uu(t, K[4] - .4, .6); if (ru > 0) don(c, [[840, 600], [1150, 640]], ru, NP.c, 3, 1);
  }, [['catch', 0], 'commentary', ['catch', 1], 'swap', 'reflection'], .03],
]);
seq('c9_6', [
  [null, (c, t, T, K) => { // day five: coordinate everything: the queue, the late reply, the plan that fell apart: good, this is working out for me; then look for how
    calStrip(c, 4, t); note(c, 'COORDINATE', 960, 330, { size: 34, k: 'g', u: (t - K[0] + .3) * 1.3 }); const gu = uu(t, K[4] - .3, .8);
    const V = [[520, (x, y, a, g) => { for (let k = 0; k < 5; k++) rig(c, x - 120 + k * 60, y + 110, 120, PZ.standS, g ? NP.c : NP.e, { a, glow: .3 }); }], [960, (x, y, a, g) => { phoneN(c, x - 50, y, .45, a, g ? NP.c : NP.e); clockN(c, x + 70, y - 40, 40, T * 2, a); }], [1400, (x, y, a, g) => { for (const s of [-1, 1]) { c.save(); c.translate(x + s * 30 * (1 - g), y); c.rotate(s * .2 * (1 - g)); pageN(c, s * 40, 0, 80, 160, g ? NP.c : NP.e, a, 1); c.restore(); } }]];
    V.forEach(([x, f], k) => { const u = uu(t, K[k + 1] - .4, .5), y = 600; if (u <= 0) return; const g = cl(gu * 3 - k); box(c, x, y, 340, 300, g > .5 ? NP.c : NP.e, 4, u); f(x, y, u, g > .5); if (g > 0) nl(c, [[x - 24, y + 120], [x - 8, y + 136], [x + 24, y + 104]], NP.c, 5, g); });
    const lu = uu(t, K[5] - .4, .6); if (lu > 0) magN(c, 960 + 400 * Math.sin(t * 1.2), 640, 60, lu);
  }, ['coordinate', 'queue', 'reply', 'apart', 'good', 'look'], .03],
]);
seq('c9_7', [
  [null, (c, t, T, K) => { // day six: the soul check: imagine living each goal; cross out the heavy ones, especially the prestigious ones
    calStrip(c, 5, t); note(c, 'SOUL CHECK', 960, 330, { size: 34, k: 'g', u: (t - K[0] + .3) * 1.3 }); const I = [(x, y, a) => houseN(c, x, y + 40, .5, a, NP.c), (x, y, a) => crownN(c, x, y + 30, .6, a, NP.c), (x, y, a) => guitarN(c, x, y, .5, a), (x, y, a) => briefN(c, x, y, .7, a, NP.a), (x, y, a) => trophyN(c, x, y, .8, a)];
    const heavy = [0, 1, 0, 1, 1], pres = [0, 1, 0, 0, 1]; G(c, 960, 860, 60, col(NP.b), .6 * uu(t, K[0] - .3, .5)); rig(c, 960, 960, 160, PZ.standS, NP.you, { a: uu(t, K[0] - .3, .5) });
    I.forEach((f, k) => { const x = 960 + (k - 2) * 240, y = 560, u = uu(t, K[1] - .4 + k * .15, .4); box(c, x, y, 190, 240, NP.e, 3, u); f(x, y, u); const hv = heavy[k] ? uu(t, K[2] - .3 + k * .1, .4) : 0; if (hv > 0) weightN(c, x, y + 160, .5, hv); const xk = pres[k] ? uu(t, K[3 + (k === 4 ? 1 : 0)] - .2, .4, EZ.back) : (heavy[k] ? uu(t, K[2] + .3, .4, EZ.back) : 0); if (xk > 0) crossN(c, x, y, 100 * xk, xk, 10); else if (!heavy[k] && u > 0) G(c, x, y, 120, col(NP.c), .15 * uu(t, K[2], .6)); });
  }, ['soul', 'goals', 'heavy', ['prestigious', 0], ['prestigious', 1]], .03],
]);
seq('c9_8', [
  [null, (c, t, T, K) => { // day seven: the slide: the goal that survived; five minutes eyes closed living inside it; the next step; go do it for real
    calStrip(c, 6, t); note(c, 'THE SLIDE', 960, 330, { size: 34, k: 'g', u: (t - K[0] + .3) * 1.3 }); const iu = uu(t, K[2] - .6, 1.2, EZ.io); const ru = uu(t, K[4] - .5, 1.2, EZ.io);
    frameScene(c, 960, 620, lerp(300, 900, iu), lerp(200, 480, iu), T, uu(t, K[0] - .4, .5) * (1 - ru * .7), () => niceScene(c, 960, lerp(680, 760, iu), lerp(.5, 1.1, iu), T, 1)); const mu = uu(t, K[1] - .4, .5); hourglassN(c, 420, 620, .6, T, mu * (1 - ru), NP.c);
    rig(c, lerp(960, 1300, ru), 880, lerp(160, 220, iu), ru > 0 && ru < 1 ? walkP(t * 3.6) : PZ.standS, NP.you, { glow: .6 + iu * .6 }); const nu = uu(t, K[3] - .4, .5); for (let k = 0; k < 4; k++) nl(c, cpts(1300 + k * 100, 900 - k * 4, 40, 30, 12), k === 0 ? NP.you : NP.e, 3, nu); if (ru > 0) nl(c, [[160, 900], [1760, 900]], NP.e, 3, .5 * ru);
  }, ['survived', 'minutes', 'inside', ['next', 0], 'real'], .03],
]);
seq('c9_9', [
  [null, (c, t, T, K) => { // that's the week; be honest: lighter? things moving more easily? noticing more? you don't have to believe anything to run the test
    calStrip(c, -1, t, 1, true); const C = [(x, y, a) => featherN(c, x, y, .7, T, a), (x, y, a) => { const P0 = []; for (let i = 0; i <= 30; i++) P0.push([x - 70 + i * 4.7, y + 14 * Math.sin(i * .4 + T * 4)]); nl(c, P0, NP.a, 4, a); flowP(c, P0, T, 5, NP.c, .5, 4, a); }, (x, y, a) => eyeN(c, x, y, .45, T, { a })];
    C.forEach((f, k) => { const y = 440 + k * 150, u = uu(t, K[k + 1] - .5, .5); box(c, 640, y, 60, 60, NP.e, 3, u); f(800, y, u); const ck = uu(t, K[k + 1] + .3, .3); if (ck > 0) nl(c, [[620, y], [636, y + 16], [664, y - 18]], NP.c, 5, ck); });
    const bu = uu(t, K[4] - .4, .4, EZ.back); if (bu > 0) { qN(c, 1320, 520, 90, bu * (1 - uu(t, K[5] - .2, .4))); crossN(c, 1320, 500, 70 * bu, bu * (1 - uu(t, K[5] - .2, .4)), 10); } const tu = uu(t, K[5] - .4, .6, EZ.back); if (tu > 0) flaskN(c, 1320, 660, .9 * tu, T, tu, NP.c);
  }, ['honest', 'lighter', 'easily', 'notice', 'believe', 'test'], .03],
]);

// ---------------- XV. SO... IS ANY OF THIS REAL? ----------------
seq('c10_1', [
  [null, (c, t, T, K) => { // so, the elephant in the room: is any of this real?
    roomFP(c, T, uu(t, 0, .6)); const eu = uu(t, K[0] - .5, .8); elephantN(c, 900, 880, .9, T, eu, NP.d); const qu = uu(t, K[1] - .4, .5, EZ.back); if (qu > 0) qN(c, 1300, 520, 110 * qu, qu);
  }, ['elephant', 'real'], .04],
]);
seq('c10_2', [
  [null, (c, t, T, K) => { // honest answer: not physics; nobody has measured a pendulum; no experiment for the space of variants
    note(c, 'NOT PHYSICS', 960, 260, { size: 44, k: 'w', u: (t - K[0] + .2) * 1.3 }); const mu = uu(t, K[1] - .5, .6); pend(c, 560, 360, 260, .5 * Math.sin(T * 1.4), mu, NP.b, 40); gaugeN(c, 560, 820, 90, .02 + .02 * Math.sin(T * 9), mu); if (mu > 0) lab(c, '0', 560, 800, 36, mu, 's');
    const eu = uu(t, K[2] - .5, .6); if (eu > 0) { flaskN(c, 1300, 640, 1.0, T, eu, NP.e); qN(c, 1300, 640, 60, eu); } nl(c, [[960, 340], [960, 880]], NP.e, 2, .3);
  }, ['physics', 'measured', 'experiment'], .03],
  ['and', (c, t, T, K) => { // if someone tells you it's quantum and scientifically proven, they're selling you something
    nl(c, [[160, 880], [1760, 880]], NP.e, 3, .5); const qu = uu(t, K[0] - .4, .5, EZ.back); box(c, 1180, 780, 300, 200, NP.b, 4, qu); atomN(c, 1180, 560, 80 * qu, T, NP.b, qu); note(c, 'QUANTUM', 1180, 790, { size: 34, k: 'p', u: qu * 2 }); rig(c, 1440, 880, 300, { ...PZ.point, fac: -1 }, NP.b, { a: qu });
    const su = uu(t, K[1] - .4, .5); if (su > 0) { for (let k = 0; k < 3; k++) { const ph = (t * .6 + k / 3) % 1; coin2(c, lerp(560, 1100, ph), 600 - 80 * Math.sin(Math.PI * ph), 22, T * 3 + k, su * Math.sin(Math.PI * ph)); } } rig(c, 520, 880, 300, PZ.standS, NP.you); warnN(c, 760, 420, 1.0, uu(t, K[1] + .2, .4), NP.c);
  }, ['quantum', 'selling'], .03],
]);
seq('c10_3', [
  [null, (c, t, T, K) => { // maybe that's not the most useful question; a better one: what happens if you live as if it were true?
    const mu = uu(t, K[1] - .5, 1.0, EZ.io); qN(c, lerp(960, 560, mu), 540, lerp(200, 100, mu), 1 - mu * .6); if (mu > 0) qN(c, lerp(960, 1360, mu), 540, 140 * mu, mu); const lu = uu(t, K[2] - .5, 1.4, EZ.io); if (lu > 0) { trackField(c, T, { n: 5, VP: [1360, 700], w0: 600, a: lu * .6 }); rig(c, 1360, 960, 120, walkP(t * 3), NP.you, { a: lu }); }
    const tu = uu(t, K[3] - .3, .5); if (tu > 0) G(c, 1360, 540, 260, col(NP.c), .15 * tu);
  }, ['useful', 'better', 'live', 'true'], .03],
]);
seq('c10_4', [
  [null, (c, t, T, K) => { // what it actually asks: stop treating outcomes like life or death; notice what feeds on your outrage; stop arguing with what happened; pick goals that are yours; picture it, take the next step
    const cells = [(x, y, a) => { gaugeN(c, x, y + 30, 70, .9 - .75 * uu(t, K[0] + .3, 1.0, EZ.io), a); }, (x, y, a) => { pend(c, x, y - 90, 110, .5 * Math.sin(T * 1.6), a, NP.b, 22); hookN(c, x + 60, y + 30, .3, a); }, (x, y, a) => { mirrorN(c, x - 30, y, 100, 170, T, a, NP.a); hourglassN(c, x + 70, y + 10, .35, T, a, NP.c); }, (x, y, a) => { goalStar(c, x, y - 50, 32, T, a); doorN(c, x, y + 100, .3, true, .32, a); }, (x, y, a) => { box(c, x, y - 30, 160, 110, NP.c, 3, a); houseN(c, x, y, .3, a, NP.c); nl(c, cpts(x, y + 80, 30, 30, 10), NP.you, 3, a); }];
    cells.forEach((f, k) => { const x = 960 + (k - 2) * 280, y = 560, u = uu(t, K[k] - .5, .5); box(c, x, y, 240, 340, k === cells.findLastIndex((_, j) => t > K[j] - .5) ? NP.c : NP.e, k === cells.findLastIndex((_, j) => t > K[j] - .5) ? 5 : 3, u); f(x, y, u); });
  }, ['outcome', 'outrage', 'arguing', 'yours', 'picture'], .03],
]);
seq('c10_5', [
  [null, (c, t, T, K) => { // you don't need a cosmic library to see why: less desperation, less wasted energy, clearer choices
    const lu = uu(t, K[0] - .4, .6); aisle3(c, T, { a: .6 * lu * (1 - uu(t, K[0] + .8, 1.2)), z0: t * 40 }); const du = uu(t, K[1] - .4, .6); if (du > 0) { meterN(c, 560, 800, 360, lerp(.95, .25, uu(t, K[1], 1.0, EZ.io)), NRED, du); } const eu = uu(t, K[2] - .4, .6); if (eu > 0) batteryN(c, 960, 620, .7, lerp(.3, 1, uu(t, K[2], 1.0)), eu, NP.c);
    const cu = uu(t, K[3] - .4, .6); if (cu > 0) { const blur = 1 - uu(t, K[3], 1.0); for (let k = -1; k <= 1; k++) for (let j = 0; j < (blur > .1 ? 3 : 1); j++) don(c, cr([[1360, 760], [1360 + k * 40 + (j - 1) * 20 * blur, 640], [1360 + k * 160 + (j - 1) * 30 * blur, 460]], 6), cu, k ? NP.a : NP.c, 4, j === 1 || blur <= .1 ? 1 : .3); }
  }, ['library', 'desperation', 'energy', 'choices'], .03],
]);
seq('c10_6', [
  [null, (c, t, T, K) => { // maybe there's a space of variants; maybe it's a good metaphor for how attention and attitude shape what you notice and do; either way, same instructions
    const su = uu(t, K[4] - .6, 1.2, EZ.io); c.save(); c.beginPath(); c.rect(160, 150, lerp(800, 1600, 0), 800); c.clip(); trackField(c, T, { n: 7, VP: [560, 420], w0: 900, a: uu(t, K[0] - .5, .6) * (1 - su * .7) }); c.restore(); nl(c, [[960, 260], [960, 880]], NP.e, 2, .3 * (1 - su));
    const mu = uu(t, K[1] - .5, .6); if (mu > 0) { headT(c, 1300, 760, 1.5, col(NP.you), 4, mu * (1 - su * .7)); const au = uu(t, K[2] - .4, .5); if (au > 0) frustumN(c, 1360, 560, -.3, .25, 300, NP.c, au * (1 - su * .7)); const tu = uu(t, K[3] - .4, .5); if (tu > 0) G(c, 1300, 600, 120, col(NP.b), .5 * tu * (1 - su * .7)); }
    if (su > 0) { box(c, 960, 560, 360 * su, 300 * su, NP.c, 5, su); for (let j = 0; j < 4; j++) { nl(c, [[860, 470 + j * 60], [880, 490 + j * 60], [910, 455 + j * 60]], NP.c, 4, su); nl(c, [[940, 470 + j * 60], [1080, 470 + j * 60]], NP.e, 3, su); } }
  }, ['variants', 'metaphor', 'attention', 'attitude', 'same'], .03],
]);
seq('c10_7', [
  [null, (c, t, T, K) => { // run the seven days; treat it like an experiment, not a religion
    calStrip(c, -1, t, uu(t, K[0] - .4, .5), true); for (let k = 0; k < 7; k++) { const u = uu(t, K[0] + k * .12, .3); if (u > 0) nl(c, [[960 + (k - 3) * 140 - 20, 215], [960 + (k - 3) * 140 - 4, 231], [960 + (k - 3) * 140 + 24, 199]], NP.c, 4, u); }
    const eu = uu(t, K[1] - .4, .6); flaskN(c, 720, 640, 1.1, T, eu, NP.c); const ru = uu(t, K[2] - .4, .5, EZ.back); if (ru > 0) { pedestal(c, 1220, 760, 90, ru, NP.e); bookV(c, 1220, 640, 1.0, ru, NP.e); G(c, 1220, 600, 120, col(NP.e), .3 * ru); crossN(c, 1220, 660, 120 * uu(t, K[2] + .3, .3), uu(t, K[2] + .3, .3), 12); }
  }, ['seven', 'experiment', 'religion'], .03],
  ['somewhere', (c, t, T, K) => { // somewhere out there, a version of you already ran the test; might as well go meet them
    const VP = [960, 400]; trackField(c, T, { n: 7, VP, hi: 4, a: .9, sp: .15 }); const vu = uu(t, K[0] - .4, .8); const vy = 560; rig(c, trackX(4, 7, vy, VP), vy, 70, vu > 0 ? { ...PZ.wave, fac: -1 } : PZ.stand, NP.you, { a: vu, glow: .8 }); G(c, trackX(4, 7, vy, VP), vy - 40, 90, col(NP.you), .3 * vu);
    const tu = uu(t, K[1] - .4, .5, EZ.back); if (tu > 0) checkN(c, trackX(4, 7, vy, VP) + 60, vy - 110, .08 * tu, tu); const mu = uu(t, K[2] - .3, 3.2, EZ.io); const y = lerp(990, 860, mu), x = lerp(trackX(3, 7, 990, VP), trackX(4, 7, y, VP), uu(t, K[2] - .3, .8, EZ.io)); rig(c, x, y, lerp(180, 150, mu), mu > 0 ? walkP(t * 3.2) : PZ.standS, NP.you); const fu = uu(t, K[2] + 1.0, 1.6); if (fu > 0) G(c, 960, 540, 900, col(NP.c), .06 * fu);
  }, ['version', 'test', 'meet'], .03],
]);
