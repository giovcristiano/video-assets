/* Video 2: GPT-6.2 Explained (13:53). Accent = green. Red/amber only for the bad news. Numbers are the ones in the video (sources in the video description). */
const GP = '#22E3A0', GG = 'rgba(34,227,160,.45)';
TH.gp1 = () => { A(GP, 'rgba(236,72,153,.5)'); glow(960, 360, 330, .2, '#ec4899');
  pic('img/arc_console.jpg', { x: 742, y: 34, w: 500, rot: 4, r: 30, cls: 'bare' });
  logo('openai_white', 60, 60, 46);
  T([['IT SCORED', .36], '*100%*'], { x: 52, y: 236, s: 250, w: 640, lh: 1 }); };
TH.gp2 = () => { A(GP, GG); glow(900, 360, 330, .14);
  const row = (y, src, ih, val, w, col, hi) => { chip(src, 552, y, 250, 112, ih); E('', 820, y, w, 112, '', `background:${col};border-radius:18px;${hi ? 'box-shadow:0 0 70px -4px ' + col : 'opacity:.85'}`); E('num', 820 + w + 22, y + 8, null, null, val, `font-size:100px;color:${hi ? col : '#fff'}`); };
  row(120, 'logo/anthropic_black.png', 25, 65, 268, '#E9805F'); row(304, 'logo/openai_black.png', 46, 62, 230, GP, 1); row(488, 'logo/gemini.png', 98, 61, 218, '#5B8DEF');
  T(['STILL', '~NOT #1~'], { x: 54, y: 250, s: 150, w: 470 }); };
TH.gp3 = () => { A(GP, GG); glow(900, 380, 330, .14);
  chip('logo/openai_black.png', 560, 200, 236, 96, 42); E('', 814, 200, 62, 96, '', `background:${GP};border-radius:16px;box-shadow:0 0 70px -4px ${GP}`); E('num', 898, 206, null, null, '$4', `font-size:88px;color:${GP}`);
  chip('logo/anthropic_black.png', 560, 400, 236, 96, 23); E('num', 814, 400, 420, 96, '$26.54', 'background:#E9805F;border-radius:16px;font-size:80px;color:#1c0f08;display:flex;align-items:center;padding-left:26px;line-height:1');
  T([['*6.6×*', 1.45], 'CHEAPER'], { x: 54, y: 214, s: 118, w: 480 }); };
TH.gp4 = () => { A(GP, 'rgba(255,90,79,.45)'); glow(960, 370, 330, .15, '#FF5A4F');
  term({ x: 606, y: 120, w: 800, h: 470, fs: 39, rot: 2.5, title: 'the compiler project · GPT-6.2 Astra', body: pr('improve the compiler') + '<div class="sp"></div><div class="ln"><i class="d"></i>Working &nbsp;<b style="color:#fff">day 7 of 7</b></div><div class="sp"></div><div class="ln m">improvements &nbsp;<b style="color:#fff">0</b></div><div class="ln m">compiler speed <b class="r">56% slower</b></div>' });
  logo('openai_white', 60, 60, 46);
  T([['7 DAYS.', .62], '~56%~', '~SLOWER~'], { x: 54, y: 210, s: 150, w: 530, lh: .95 }); };
TH.gp5 = () => { A(GP, GG); glow(940, 380, 330, .16);
  const c = E('card', 606, 170, 640, 400, `<div style="padding:26px"><div style="background:#22262b;border:2px solid #3d444d;border-radius:20px;padding:30px 34px;display:flex;align-items:baseline;gap:22px"><b style="font:800 64px 'Inter Display',Inter,sans-serif;letter-spacing:-.02em">GPT-6.2 Astra</b><span style="margin-left:auto;font:800 56px Inter;color:${GP}">✓</span></div><div style="padding:36px 34px 0;display:flex;align-items:baseline;gap:22px"><b style="font:800 64px 'Inter Display',Inter,sans-serif;letter-spacing:-.02em;color:#c9ced6">GPT-6.2 Sol</b></div><div style="padding:14px 36px;font:500 30px Inter,sans-serif;color:#8b93a1">frontier model &nbsp;·&nbsp; everyday model</div></div>`); rot(c, -2.5);
  logo('openai_white', 60, 60, 46);
  T(['ASTRA', 'OR *SOL?*'], { x: 54, y: 250, s: 150, w: 520 }); };
TH.gp6 = () => { A(GP, 'rgba(255,255,255,.3)'); glow(950, 380, 330, .12, '#FF5A4F');
  pic('img/decrypt_head.jpg', { x: 572, y: 200, w: 672, rot: -3, r: 22, img: 'width:90%;display:block;margin:30px 5% 30px', cls: 'wh' }).style.background = '#fff';
  chip('logo/decrypt.png', 600, 70, 250, 84, 76);
  logo('openai_white', 60, 60, 46);
  T([['WHY TESTERS', .43], '~HATE IT~'], { x: 54, y: 270, s: 170, w: 490, lh: 1 }); };
TH.gp7 = () => { A(GP, 'rgba(255,194,51,.4)'); glow(960, 370, 330, .13, '#FFC233');
  const hot = new Set([2, 7, 11, 16, 19, 24, 28, 33, 35, 41, 46, 52, 57, 58, 63, 69, 72, 77, 81, 86, 90, 95]); let g = '';
  for (let i = 0; i < 100; i++) g += `<i style="width:42px;height:42px;border-radius:9px;background:${hot.has(i) ? '#FFC233' : '#2a2d33'};${hot.has(i) ? 'box-shadow:0 0 18px rgba(255,194,51,.7)' : ''}"></i>`;
  const c = E('card', 640, 60, 590, 600, `<div style="padding:34px 36px"><div style="display:grid;grid-template-columns:repeat(10,42px);gap:10px">${g}</div></div>`); rot(c, 2);
  E('num tx', 896, 80, null, null, '22%', 'font-size:150px;color:#FFC233;text-shadow:0 8px 40px #000,0 0 30px #000');
  logo('openai_white', 60, 60, 46);
  T(['IT _HIDES_', 'PROBLEMS'], { x: 54, y: 262, s: 120, w: 560 }); };
TH.gp8 = () => { A(GP, GG); glow(930, 370, 360, .26);
  E('num', 640, 176, null, null, '6.2', `font-size:400px;color:#fff;text-shadow:0 0 90px ${GP},0 0 30px rgba(34,227,160,.6)`);
  logo('openai_white', 60, 60, 46);
  T([['GPT-6.2', .62], 'WORTH', '*IT?*'], { x: 54, y: 196, s: 170, w: 500, lh: .95 }); };
TH.gp9 = () => { A(GP, 'rgba(255,255,255,.55)');
  const tile = (x, r, lg, lh, n, col) => { const c = E('card', x, 300, 500, 350, `<div style="display:flex;flex-direction:column;align-items:center;padding-top:44px"><img src="logo/${lg}.png" style="height:${lh}px"><div class="num" style="font-size:220px;margin-top:26px;color:${col}">${n}</div></div>`, 'background:#09090b;border:5px solid #fff;border-radius:44px;box-shadow:0 0 70px rgba(255,255,255,.55)'); rot(c, r); };
  tile(96, -3, 'openai_white', 62, 62, GP); tile(684, 3, 'anthropic_white', 40, 65, '#F28B60');
  E('tx num', 592, 420, 96, 96, 'VS', 'font-size:42px;color:#fff;background:#000;border:4px solid #fff;border-radius:50%;display:flex;align-items:center;justify-content:center;letter-spacing:0;line-height:1');
  T(['WHO *WINS?*'], { x: 640, y: 56, s: 170, w: 1100, center: 1 }); };
TH.gp10 = () => { A(GP, 'rgba(255,90,79,.4)'); glow(940, 360, 340, .13, '#FF5A4F');
  const m = (x, y, r, n, l) => term({ x, y, w: 326, h: 262, fs: 40, rot: r, title: n, body: `<div class="ln r" style="font-weight:800;white-space:normal;line-height:1.25">${l}</div>` });
  m(600, 76, -2, '1', 'stops<br>early'); m(940, 96, 2, '2', 'dense<br>shorthand'); m(610, 372, 2, '3', 'asks<br>mid-job'); m(948, 392, -2, '4', 'hides<br>blockers');
  logo('openai_white', 60, 60, 46);
  T([['4', 1.7], '~RED~', '~FLAGS~'], { x: 54, y: 176, s: 130, w: 500, lh: .95 }); };

/* B11, added 22 Nov 2026 at Gio's request ("OpenAI shattering", 3D like Magnates Media): the real OpenAI symbol (path from deploymentsafety.openai.com/favicon.svg),
   extruded in 3D and broken into Voronoi shards with three.js; source in /home/claude/aiskit/3d/shatter.html. */
TH.gp11 = () => { A(GP, 'rgba(255,90,79,.4)');
  pic('img/oai_shatter.jpg', { x: 0, y: 0, w: 1280, h: 720, cls: 'bare', img: 'width:1280px;height:720px;display:block' });
  logo('openai_white', 60, 60, 46);
  T(['WHAT', 'WENT', '~WRONG?~'], { x: 54, y: 196, s: 150, w: 520, lh: .95 }); };

/* B12-B16, 22 Nov 2026: Gio liked B11 ("CLEAN") and asked for the logo bigger, same shatter, on white. Same 3D source, white backdrop with a soft shadow. */
const WT = (lines, o) => { const d = T(lines, o); d.style.color = '#0b0b0c'; d.style.textShadow = 'none'; d.querySelectorAll('i').forEach(i => i.style.color = '#E5372B'); return d; };
const WBG = n => { ST.style.background = '#fff'; pic(`img/oai_white_${n}.jpg`, { x: 0, y: 0, w: 1280, h: 720, cls: 'bare', img: 'width:1280px;height:720px;display:block' }); };
TH.gp12 = () => { A(GP); WBG(1); logo('openai_black', 60, 60, 46); WT(['WHAT', 'WENT', '~WRONG?~'], { x: 54, y: 196, s: 150, w: 405, lh: .95 }); };
TH.gp13 = () => { A(GP); WBG(2); logo('openai_black', 60, 60, 46); WT(['WHAT', 'WENT', '~WRONG?~'], { x: 54, y: 196, s: 150, w: 405, lh: .95 }); };
TH.gp14 = () => { A(GP); WBG(3); WT(['WHAT', 'WENT', '~WRONG?~'], { x: 54, y: 330, s: 112, w: 330, lh: .95 }); };
TH.gp15 = () => { A(GP); WBG(4); logo('openai_black', 60, 60, 46); WT([['WHY TESTERS', .5], '~HATE IT~'], { x: 54, y: 250, s: 150, w: 400, lh: 1 }); };
TH.gp16 = () => { A(GP); WBG(3); };
