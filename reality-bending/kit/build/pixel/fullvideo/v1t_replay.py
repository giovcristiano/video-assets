import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# ---- op4
def REP(s,a,b):
    assert a in s, a[:80]
    return s.replace(a,b)
s=open('pixel_ref.html').read()
s=REP(s,"import { Q, MID0, P } from '/f2.js';","import { Q, MID0, P } from '/f2.js';\nimport { at } from '/v1words.js';")
s=REP(s,"END = P.c1_5;","END = 190.6;")
s=REP(s,"const NAMES = ['library', 'fork', 'bedroom', 'web', 'cinema', 'tracks', 'radio', 'dawn'], BASE = {};",
 "const REFN = ['library', 'fork', 'bedroom', 'web', 'cinema', 'tracks', 'radio', 'dawn'], NEWN = ['v1lake','v1river','v1writer','v1clock','v1wave','v1meadow','v1orrery','v1horizon','v1station','v1bridge','v1pedestal'], NAMES = [...REFN, ...NEWN], BASE = {};")
new_cuts = open('/dev/stdin').read() if False else None
i=s.index("const CUTS = ["); j=s.index("\n",i)
NEW=r'''
// ===== Video 1, 0:00 to 3:10: new scenes (absolute times; cues from the narration word timings) =====
const OFF = 74.35;
const ST2 = { v1lake: stars('v1lake', [60, 0, 640, 120], 300, 21), lakeR: stars('v1lake', [330, 195, 560, 290], 90, 22), v1river: stars('v1river', [0, 0, 640, 90], 300, 23), riverW: stars('v1river', [300, 120, 640, 300], 130, 24),
  city: stars('v1writer', [215, 20, 600, 270], 220, 25), v1clock: stars('v1clock', [250, 0, 390, 45], 60, 26), v1wave: stars('v1wave', [0, 0, 640, 210], 460, 27), shore: stars('v1wave', [330, 190, 640, 265], 90, 28),
  v1meadow: stars('v1meadow', [0, 0, 640, 140], 300, 29), ff: stars('v1meadow', [0, 175, 640, 360], 70, 30), v1orrery: stars('v1orrery', [255, 0, 445, 115], 130, 31), v1horizon: stars('v1horizon', [0, 0, 640, 165], 460, 32),
  path: stars('v1horizon', [250, 172, 390, 360], 130, 33), v1station: stars('v1station', [200, 0, 640, 60], 150, 34), v1bridge: stars('v1bridge', [0, 0, 640, 60], 160, 35), chand: stars('v1pedestal', [270, 0, 370, 60], 70, 36) };
const FFS = [...ST2.ff].sort((a, b) => a[0] - b[0]);
function rings(o, cx, cy, t, amp, [R, G, B], rmax, ymin) { if (amp <= 0) return; for (let y = Math.max(0, ymin); y < H; y++) for (let x = 0; x < W; x++) { const dd = Math.hypot(x - cx, (y - cy) * 2.6); if (dd > rmax || dd < 6) continue; const s = Math.sin(dd * .09 - t * 2.4); if (s < .6) continue; const a = amp * (s - .6) / .4 * (1 - dd / rmax); if (a < BAY[(y & 7) * 8 + (x & 7)] * .9) continue; const i = (y * W + x) * 4; o[i] = Math.min(255, o[i] + R * .45); o[i + 1] = Math.min(255, o[i + 1] + G * .45); o[i + 2] = Math.min(255, o[i + 2] + B * .45); } }
function snow(o, t, [x0, y0, x1, y1], n, wx, sp, seed, a) { for (let k = 0; k < n; k++) { const R = rng(seed + k), r1 = R(), r2 = R(), r3 = R(), u = (t * sp * (.6 + r1 * .8) + r2) % 1, w = x1 - x0, x = x0 + (((r3 * w + u * wx * (y1 - y0) + 2 * Math.sin(t * 1.3 + k)) % w) + w) % w, y = y0 + u * (y1 - y0); px(o, x, y, [235, 238, 255], a * (.45 + .45 * r1)); } }
function band(o, d, xb, w, x0, x1, y0, y1, col, k = .9) { for (let y = y0; y < y1; y++) for (let x = Math.max(x0, xb - w | 0); x < Math.min(x1, xb + w); x++) { const i = (y * W + x) * 4, a = (1 - Math.abs(x - xb) / w) * k, l = lum(d, i) / 255; o[i] = Math.min(255, o[i] + col[0] * a * l); o[i + 1] = Math.min(255, o[i + 1] + col[1] * a * l); o[i + 2] = Math.min(255, o[i + 2] + col[2] * a * l); } }
function trail(o, P, u, col, r, a) { if (u <= 0 || u >= 1) return; const [x, y] = lerpP(P, E.sm(u)); orb(o, x, y, r, col, a); for (let k = 1; k < 8; k++) { const [tx, ty] = lerpP(P, E.sm(Math.max(0, u - k * .018))); glow(o, tx, ty, r + 1, col, a * .35 * (1 - k / 8)); } }
const NX = {
  v1lake(o, d, t, g, s) { twinkle(o, d, ST2.v1lake, t); twinkle(o, d, ST2.lakeR, t * 2.2, 1.5); const day = uu(g, at('daydreaming') - .2, 1.2), blink = (g > at('schedule') && g < at('schedule') + 1.2 && Math.floor((g - at('schedule')) * 5) % 2) ? .3 : 1;
    glow(o, 452, 188, 40, [255, 190, 100], (.12 + .3 * day * (.85 + .15 * br(t, 3))) * blink); glow(o, 452, 238, 34, [255, 190, 100], (.06 + .18 * day) * blink);
    const v = uu(g, at('version') - .1, 1.5); orb(o, 500, 196, 2.5, [255, 215, 140], .85 * v * (.8 + .2 * br(t, 2.5))); glow(o, 500, 222, 6, [255, 215, 140], .25 * v);
    rings(o, 150, 238, t, .55 * win(g, at('same') - .3, at('schedule') + .4, .6), [170, 200, 255], 330, 205); },
  v1river(o, d, t, g, s) { twinkle(o, d, ST2.v1river, t); twinkle(o, d, ST2.riverW, t * 2.4, 1.6); const fl = win(g, at('difference', s) - .1, at('difference', s) + 1.2, .4);
    glow(o, 268, 218, 18, [255, 190, 100], .28 + .14 * br(t, 1.7) + .4 * fl); glow(o, 268, 258, 14, [255, 190, 100], .12 + .2 * fl);
    const calm = uu(g, at('stopped', s) - .2, 1.5); for (let k = 0; k < 26; k++) { const R = rng(k + 300), r1 = R(), r2 = R(), u = (t * (.07 + .05 * r1) + r2) % 1, x = lerp(250 + r1 * 120, 560, u), y = lerp(345 - r2 * 40, 180, u); for (let q = 0; q < 5; q++) px(o, x - q * 2, y + q * 1.2, [200, 220, 255], calm * .45 * Math.sin(Math.PI * u) * (1 - q / 5)); }
    shoot(o, g, at('fridge', s) - .2, 470, 25, -.9, .4); },
  v1writer(o, d, t, g, s) { twinkle(o, d, ST2.city, t * 1.5, .9); glow(o, 190, 178, 26, [255, 210, 120], .25 + .1 * br(t, 1.2)); glow(o, 200, 206, 40, [255, 200, 120], .1 + .05 * br(t, .8));
    snow(o, t, [218, 18, 598, 268], 160, .12, .09, 400, .55 * uu(g, at('mid2000s', s) - .8, 1.5));
    const pub = uu(g, at('published', s) - .1, 3, E.io), n = Math.floor(ST2.city.length * pub); for (let k = 0; k < n; k++) { const [x, y] = ST2.city[k]; glow(o, x, y, 4, [255, 200, 110], .45); }
    glow(o, 95, 170, 34, [255, 200, 120], .4 * win(g, at('books', s) - .1, at('system', s) + 1, .5));
    rings(o, 200, 206, t, .5 * win(g, at('system', s) - .2, s + 10.3, .5), [255, 210, 140], 300, 0); },
  v1clock(o, d, t, g, s) { twinkle(o, d, ST2.v1clock, t); const m0 = at('mechanics', s) - .3, a = g > m0 ? (Math.floor((g - m0) * 15) / 15) * .55 : 0; rot(o, d, 180, 110, 52, a); rot(o, d, 470, 106, 56, -a * .93);
    const pv = uu(g, at('pendulums', s) - .3, .8); if (pv > 0) { const th = .3 * Math.sin((t - at('pendulums', s)) * 1.8); for (let k = 0; k < 7; k++) { const tk = .3 * Math.sin((t - k * .05 - at('pendulums', s)) * 1.8), x = 318 + 200 * Math.sin(tk), y = 200 * Math.cos(tk); glow(o, x, y, 22 - k * 2, [255, 210, 130], pv * .32 * (1 - k / 7)); } const x = 318 + 200 * Math.sin(th), y = 200 * Math.cos(th); orb(o, x, y, 7, [255, 210, 130], .7 * pv); }
    glow(o, 318, 10, 70, [150, 170, 255], .35 * win(g, at('space', s) - .1, s + 9.6, .5));
    const ob = uu(g, at('outer', s) - .1, 1); if (ob > 0) for (let y = 330; y > 330 - 330 * ob; y -= 3) glow(o, 318, y, 9, [255, 225, 160], .2 * (1 - (330 - y) / 360)); },
  v1wave(o, d, t, g, s) { twinkle(o, d, ST2.v1wave, t * 1.6, 1.4); twinkle(o, d, ST2.shore, t * 2.4, 1.2); const reuse = s > 100;
    const w0 = at('transurfing', s) - .2, sw = cl((g - w0) / 1.8); if (sw > 0 && sw < 1) band(o, d, lerp(-30, 360, sw), 34, 0, 360, 0, 300, [140, 255, 230]);
    if (!reuse) { const c = uu(g, at('cult', s) - .2, 2.4); ST2.shore.forEach(([x, y], k) => { if (k / ST2.shore.length < c) glow(o, x, y, 5, [255, 190, 100], .4 + .2 * br(t, 3, k)); });
      const bk = win(g, at('breaking', s) - .1, s + 9, .4); if (bk > 0) for (let k = 0; k < 40; k++) { const R = rng(k + 500), r1 = R(), r2 = R(), u = (t * (.4 + .3 * r1) + r2) % 1, x0 = 120 + 150 * r1, x = x0 + 30 * u, y = 50 + 20 * r2 + 70 * u * u - 25 * Math.sin(Math.PI * u); px(o, x, y, [200, 255, 240], bk * (1 - u)); } }
    else trail(o, [[268, 228], [320, 246], [420, 250], [520, 244], [600, 236]], cl((g - (at('surfing', s) - .2)) / 2.4), [140, 255, 230], 4, .9); },
  v1meadow(o, d, t, g, s) { twinkle(o, d, ST2.v1meadow, t); for (const [x, y, ph, w] of ST2.ff) glow(o, x + 2 * Math.sin(t * .7 * w + ph), y + 2 * Math.cos(t * .5 * w + ph), 3, [255, 220, 120], .25 * br(t, 2 * w, ph));
    const tg = win(g, at('together', s) - .2, at('chase', s), .5); if (tg > 0) for (let k = 0; k + 1 < FFS.length; k++) { const [x0, y0] = FFS[k], [x1, y1] = FFS[k + 1], L = Math.hypot(x1 - x0, y1 - y0); if (L > 70) continue; for (let q = 0; q < L; q += 3) if ((q / 3 + Math.floor(t * 15)) % 3 < 2) px(o, lerp(x0, x1, q / L), lerp(y0, y1, q / L), [255, 225, 150], .6 * tg); }
    const c0 = at('chase', s) - .1; if (g > c0) { const u = cl((g - c0) / 3.2), e = u * u, x = lerp(208, 660, e), y = lerp(197, 110, e); glow(o, 208, 197, 14, [10, 12, 20], -0); orb(o, x, y, 4, [255, 215, 120], .9 * (1 - cl((u - .85) / .15))); }
    trail(o, [[318, 186], [380, 176], [450, 168], [520, 160], [600, 152]], cl((g - (at('different', s) - .2)) / 1.4), [255, 210, 130], 4, .95); },
  v1orrery(o, d, t, g, s) { twinkle(o, d, ST2.v1orrery, t); glow(o, 325, 190, 24, [255, 200, 110], .3 + .15 * br(t, 1.5)); const md = uu(g, at('model', s) - .2, .8);
    for (let k = 0; k < 5; k++) { const rx = 40 + k * 18, an = t * (1.1 - k * .17) + k * 1.3, x = 325 + rx * Math.cos(an), y = 192 + rx * .26 * Math.sin(an); orb(o, x, y, 2, [[150, 200, 255], [255, 180, 120], [200, 160, 255], [140, 255, 200], [255, 220, 150]][k], .75 * md); }
    const bm = uu(g, at('get', s) - .2, .9); if (bm > 0) for (let k = 0; k <= 20; k++) glow(o, lerp(350, 325, k / 20), lerp(0, 185, k / 20), 10 + k * .6, [190, 210, 255], .16 * bm); },
  v1horizon(o, d, t, g, s) { twinkle(o, d, ST2.v1horizon, t); twinkle(o, d, ST2.path, t * 2.6, 1.8); const u = cl((g - (s + .2)) / 2.2); if (u > 0 && u < 1) orb(o, 320, lerp(172, 50, E.o(u)), 4, [255, 225, 160], .9 * Math.sin(Math.PI * u));
    rings(o, 320, 176, t, .5 * win(g, s + .2, s + 3.2, .5), [255, 220, 160], 330, 172); const p = cl((g - (s + 4.5)) / 2.2); if (p > 0 && p < 1) { const y = lerp(176, 380, E.i(p)); glow(o, 320, y, 10 + 40 * p, [255, 225, 170], .45 * Math.sin(Math.PI * p)); } shoot(o, g, s + 4.3, 470, 30, -.9, .45); },
  v1station(o, d, t, g, s) { twinkle(o, d, ST2.v1station, t); glow(o, 55, 32, 16, [255, 200, 110], .25 + .1 * br(t, 1.4)); const tw = uu(g, at('already', s) - .2, 1.6);
    for (let x = 205; x < 630; x += 16) glow(o, x, 160 + (x - 205) * .035, 6, [255, 200, 110], .45 * tw * (.85 + .15 * br(t, 2, x)));
    const sl = uu(g, at('select', s) - .1, 1.4); for (let k = 0; k < 10; k++) if (k / 10 < sl) glow(o, 172 + k * 27, 93, 7, [255, 210, 120], .55);
    trail(o, [[130, 255], [100, 200], [120, 120], [200, 96], [320, 94], [440, 96], [470, 150]], cl((g - (at('move', s) - .1)) / 3.4), [255, 220, 150], 4, .9); },
  v1bridge(o, d, t, g, s) { twinkle(o, d, ST2.v1bridge, t); const gust = win(g, at('pushing', s) - .2, at('name', s) - .2, .5);
    snow(o, t, [0, 0, 640, 360], 170, .35 + 1.6 * gust, .12 + .25 * gust, 700, .55 + .25 * gust);
    glow(o, 97 + 3 * gust * Math.sin(t * 9), 330, 16, [255, 200, 110], .3 + .1 * br(t, 2)); glow(o, 505, 75, 40, [255, 195, 110], .2 + .1 * br(t, 1) + .45 * uu(g, at('name', s) - .2, .8));
    const P = [[100, 336], [200, 300], [300, 252], [400, 186], [468, 128]], gd = win(g, at('good', s) - .2, at('pushing', s), .4); for (let k = 0; k < 4; k++) { const u = (t * .3 + k / 4) % 1, [x, y] = lerpP(P, u); orb(o, x, y, 3, [255, 220, 140], .8 * gd * Math.sin(Math.PI * u)); }
    if (gust > 0) for (let k = 0; k < 18; k++) { const u = (t * 1.6 + k / 18) % 1, [x, y] = lerpP(P, .25 + .5 * (k / 18)); if (Math.sin(t * 13 + k) > .5) glow(o, x, y, 4, [20, 20, 40], 0); } },
  v1pedestal(o, d, t, g, s) { twinkle(o, d, ST2.chand, t * 1.8, 1.3); const sp = uu(g, s + .15, .8);
    for (let k = 0; k <= 16; k++) glow(o, 318, lerp(40, 205, k / 16), 8 + k * 1.6, [255, 235, 190], .1 * sp);
    const im = uu(g, at('importance', s) - .2, 1); glow(o, 318, 245, 70, [255, 200, 110], .25 * im * (.85 + .15 * br(t, 2))); rings(o, 318, 258, t, .5 * win(g, at('importance', s) - .1, at('image', s) - .5, .5), [255, 210, 140], 330, 215);
    const mg = cl((g - (at('image', s) - .2)) / 1.3); if (mg > 0 && mg < 1) band(o, d, lerp(262, 378, mg), 14, 262, 378, 58, 190, [255, 255, 255], 1);
    const st = win(g, at('status', s) - .2, s + 20, .4); glow(o, 318, 28, 46, [255, 230, 170], .35 * st * (.8 + .2 * br(t, 5)));
    const de = uu(g, at('deserve', s) - .3, .6); if (de > 0) for (let k = 0; k < 30; k++) { const R = rng(k + 900), r1 = R(), r2 = R(), u = (t * (.25 + .2 * r1) + r2) % 1; px(o, 280 + 76 * r1 + 4 * Math.sin(t + k), lerp(45, 200, u), [255, 225, 150], de * .8 * Math.sin(Math.PI * u)); } }
};
const CUTS = [[0, 'v1lake'], [10.84, 'v1river'], [20.04, 'v1writer'], [30.66, 'v1clock'], [40.77, 'v1wave'], [49.51, 'v1meadow'], [61.46, 'v1orrery'], [66.75, 'v1horizon'],
  [74.75, 'library'], [OFF + Q.took - .7, 'fork'], [OFF + Q.sent - .7, 'bedroom'], [OFF + P.c1_2 + .1, 'web'], [OFF + Q.written - .9, 'cinema'], [OFF + m + K.life - .6, 'tracks'], [OFF + m + K.so - .2, 'radio'], [OFF + m + K.thats - .4, 'dawn'],
  [144.8, 'v1station'], [156.64, 'v1wave'], [161.54, 'v1bridge'], [174.11, 'v1pedestal']];'''
s=s[:i]+NEW.strip()+s[j:]
s=REP(s,"function scene(k, img, t, g) { const d = BASE[k], o = img.data; o.set(d); FX[k](o, d, t, g); FX2[k](o, d, t, g); }",
"function scene(k, img, t, g, st) { const d = BASE[k], o = img.data; o.set(d); if (NX[k]) NX[k](o, d, t, g, st); else { const gl = g - OFF, tl = Math.floor(gl * 15) / 15; FX[k](o, d, tl, gl); FX2[k](o, d, tl, gl); } }")
s=REP(s,"scene(CUTS[i][1], A, t, g); if (u < 1) { scene(CUTS[i - 1][1], B, t, g);","scene(CUTS[i][1], A, t, g, CUTS[i][0]); if (u < 1) { scene(CUTS[i - 1][1], B, t, g, CUTS[i - 1][0]);")
open('v1t.html','w').write(s); print('written')
# ---- op8
import re
s=open('v1t.html').read(); a='[ax, ay, bx, by] = CAM[CUTS[j][1]]'; assert a in s, 'cam'; s=s.replace(a,'[ax, ay, bx, by] = (CAM[CUTS[j][1]] || [0, 0, 0, 0])'); open('v1t.html','w').write(s)

# ---- op10
s=open('v1t.html').read()
R=[("orb(o, 500, 196, 2.5, [255, 215, 140], .85 * v","orb(o, 500, 196, 5, [255, 215, 140], 1 * v"),
("glow(o, 452, 188, 40, [255, 190, 100], (.12 + .3 * day","glow(o, 452, 188, 46, [255, 190, 100], (.12 + .55 * day"),
("[200, 220, 255], calm * .45 * Math.sin","[210, 230, 255], calm * .9 * Math.sin"),
("for (let k = 0; k < 26; k++) { const R = rng(k + 300)","for (let k = 0; k < 40; k++) { const R = rng(k + 300)"),
("glow(o, x, y, 4, [255, 200, 110], .45); }","glow(o, x, y, 5, [255, 200, 110], .7); }"),
("snow(o, t, [218, 18, 598, 268], 160, .12, .09, 400, .55 *","snow(o, t, [218, 18, 598, 268], 220, .12, .09, 400, .9 *"),
("glow(o, x, y, 22 - k * 2, [255, 210, 130], pv * .32","glow(o, x, y, 30 - k * 3, [255, 210, 130], pv * .45"),
("orb(o, x, y, 7, [255, 210, 130], .7 * pv)","orb(o, x, y, 10, [255, 215, 140], .9 * pv)"),
("glow(o, 318, y, 9, [255, 225, 160], .2 *","glow(o, 318, y, 14, [255, 225, 160], .32 *"),
("glow(o, x, y, 5, [255, 190, 100], .4 + .2 * br(t, 3, k))","glow(o, x, y, 7, [255, 190, 100], .6 + .25 * br(t, 3, k))"),
("px(o, x, y, [200, 255, 240], bk * (1 - u)); }","px(o, x, y, [200, 255, 240], bk * (1 - u)); px(o, x + 1, y, [200, 255, 240], bk * .7 * (1 - u)); glow(o, x, y, 3, [160, 255, 230], .2 * bk * (1 - u)); }"),
("[140, 255, 230], 4, .9); },","[140, 255, 230], 7, 1); },"),
("orb(o, x, y, 4, [255, 215, 120], .9 * (1 - cl((u - .85) / .15)))","orb(o, x, y, 7, [255, 215, 120], 1 * (1 - cl((u - .85) / .15)))"),
("[255, 225, 150], .6 * tg)","[255, 225, 150], 1 * tg); }"),
("[255, 210, 130], 4, .95); },","[255, 210, 130], 7, 1); },"),
("orb(o, x, y, 2, [[150","orb(o, x, y, 4, [[150"),
("[190, 210, 255], .16 * bm)","[190, 210, 255], .26 * bm)"),
("orb(o, 320, lerp(172, 50, E.o(u)), 4,","orb(o, 320, lerp(172, 50, E.o(u)), 8,"),
("glow(o, x, 160 + (x - 205) * .035, 6, [255, 200, 110], .45 * tw","glow(o, x, 160 + (x - 205) * .035, 8, [255, 200, 110], .7 * tw"),
("glow(o, 172 + k * 27, 93, 7, [255, 210, 120], .55)","glow(o, 172 + k * 27, 93, 10, [255, 210, 120], .8)"),
("[255, 220, 150], 4, .9); },","[255, 220, 150], 7, 1); },"),
("orb(o, x, y, 3, [255, 220, 140], .8 * gd","orb(o, x, y, 6, [255, 220, 140], 1 * gd"),
("[255, 235, 190], .1 * sp)","[255, 235, 190], .16 * sp)"),
("[255, 225, 150], de * .8 * Math.sin(Math.PI * u)); }","[255, 225, 150], de * Math.sin(Math.PI * u)); glow(o, 280 + 76 * r1 + 4 * Math.sin(t + k), lerp(45, 200, u), 3, [255, 220, 140], .3 * de * Math.sin(Math.PI * u)); }"),
]
for a,b in R:
    assert a in s, a; s=s.replace(a,b)
# fix the bracket I added in tg loop: original line ended '... .6 * tg); }' -> now '1 * tg); }); }'? check
open('v1t.html','w').write(s)
# ---- op11
s=open('v1t.html').read(); a='1 * tg); }; }'; assert s.count(a)==1; s=s.replace(a,'1 * tg); }'); open('v1t.html','w').write(s)

# ---- op20
s=open('v1t.html').read()
a="for (let x = 205; x < 630; x += 16) glow(o, x, 160 + (x - 205) * .035, 8,"; assert a in s
s=s.replace(a,"for (let x = 165; x < 632; x += 15) glow(o, x, 213 - (x - 180) * .024, 6,")
a="const FFS = [...ST2.ff].sort((a, b) => a[0] - b[0]);"; assert a in s
s=s.replace(a,"const FFS = ST2.ff.map(p => { let b = null, bd = 1e9; for (const q of ST2.ff) { const dd = Math.hypot(q[0] - p[0], q[1] - p[1]); if (q !== p && dd < bd) { bd = dd; b = q; } } return [p, b]; });")
a="for (let k = 0; k + 1 < FFS.length; k++) { const [x0, y0] = FFS[k], [x1, y1] = FFS[k + 1], L"; assert a in s
s=s.replace(a,"for (let k = 0; k < FFS.length; k++) { const [[x0, y0], [x1, y1]] = FFS[k], L")
open('v1t.html','w').write(s)
print('REPLAY OK', len(open('v1t.html').read()))
