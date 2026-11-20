/* YouTube banners for TheAIShipper, built on the winning profile picture (P8, the pixel boat).
   Canvas 2560x1440. Phones and computers show only the middle: SAFE = 1546x423 (x 507-2053, y 509-931). Computers show the full width of that strip. TVs show everything. */
const INK = '#0b0b0c', PAPER = '#F4F1E8', CORAL = '#F0733F', BLUE = '#3B82F6', GREEN = '#22E3A0', GOLD = '#FFC233', NAVY = '#0A1128';
const SX = 507, SY = 509, SW = 1546, SH = 423, CX = 1280, CY = 720;
const R = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w + .6}" height="${h + .6}" fill="${c}"/>`;
const BOAT = ['.....W........', '.....WW.......', '.....WWW......', '.....WWWW.....', '.....WWWWW....', '.....WWWWWW...', '.....W........', 'HHHHHHHHHHHH..', '.HHHHHHHHHH...', '..HHHHHHHH....'];   // 14 wide, 10 tall
function boat(x, y, u, o) { o = o || {}; const col = { W: o.sail || PAPER, H: o.hull || CORAL }; let s = ''; BOAT.forEach((r, j) => [...r].forEach((c, i) => { if (col[c]) s += R(x + i * u, y + j * u, u, u, col[c]); })); return s; }
/* pixel waves: one row of crests over a solid row, like the profile picture */
function waves(x0, x1, y, u, c, ph) { let s = ''; const n = Math.ceil((x1 - x0) / u); for (let i = 0; i < n; i++) { const k = (i + (ph || 0)) % 4; if (k === 1 || k === 2) s += R(x0 + i * u, y, u, u, c); } s += R(x0, y + u, n * u, u, c); for (let i = 0; i < n; i++) { const k = (i + (ph || 0) + 2) % 4; if (k === 1 || k === 2) s += R(x0 + i * u, y + 2 * u, u, u, c); } return s; }
/* bold pixel letters, 7 rows tall */
const G = { T: ['111111', '001100', '001100', '001100', '001100', '001100', '001100'], H: ['110011', '110011', '110011', '111111', '110011', '110011', '110011'], E: ['111111', '110000', '110000', '111110', '110000', '110000', '111111'], A: ['011110', '110011', '110011', '111111', '110011', '110011', '110011'], I: ['1111', '0110', '0110', '0110', '0110', '0110', '1111'], S: ['011111', '110000', '110000', '011110', '000011', '000011', '111110'], P: ['111110', '110011', '110011', '111110', '110000', '110000', '110000'], R: ['111110', '110011', '110011', '111110', '110110', '110011', '110011'] };
function pxWidth(t, u) { return [...t].reduce((a, ch) => a + (G[ch][0].length + 1) * u, 0) - u; }
/* word(x,y,u,colours): THEAISHIPPER with THE / AI / SHIPPER in three colours; x is the left edge */
function word(x, y, u, c) { c = c || [PAPER, CORAL, PAPER]; let s = '', cx = x; [...'THEAISHIPPER'].forEach((ch, n) => { const col = n < 3 ? c[0] : n < 5 ? c[1] : c[2]; G[ch].forEach((r, j) => [...r].forEach((b, i) => { if (b === '1') s += R(cx + i * u, y + j * u, u, u, col); })); cx += (G[ch][0].length + 1) * u; }); return s; }
const WU = u => pxWidth('THEAISHIPPER', u);
function stars(seed, n, c) { let s = '', a = seed; const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const x = Math.floor(rnd() * 213) * 12, y = Math.floor(rnd() * 44) * 12, u = rnd() < .25 ? 12 : 6; if (y > 380 && y < 960 && x > 440 && x < 2120) continue; s += R(x, y, u, u, c || '#3a3d46'); } return s; }
function sea(yTop, u, cols) { let s = ''; cols.forEach((c, i) => { s += R(0, yTop + i * u * 3, 2560, u * 3, c); }); return s; }
const mono = (t, x, y, fs, c, anchor, ls) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'start'}" font-family="'JBM',monospace" font-weight="800" font-size="${fs}" fill="${c}" letter-spacing="${ls || 0}">${t}</text>`;
const inter = (t, x, y, fs, c, anchor, ls) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'start'}" font-family="'Inter Display','Inter',sans-serif" font-weight="900" font-size="${fs}" fill="${c}" letter-spacing="${ls == null ? -2 : ls}">${t}</text>`;
const bgc = c => `<rect width="2560" height="1440" fill="${c}"/>`;
const BN = {};
// N1 night sea: boat left, pixel name, one line under it
BN.n1 = () => { const u = 13, w = WU(u), bx = 560, x = bx + 14 * 20 + 70; return bgc(INK) + stars(7, 150) + sea(1010, 12, ['#12306b', '#0f2857', '#0c2046', '#091836', '#071228', '#050d1c', '#04090f', INK]) + waves(0, 2560, 868, 12, BLUE, 1) + boat(bx, 668, 20) + word(x, 640, u) + mono('AI tools, explained simply.', x, 800, 44, '#b9b4a8'); };
// N2 centred: small boat above the name, waves along the bottom of the strip
BN.n2 = () => { const u = 17, w = WU(u); return bgc(INK) + stars(11, 140) + sea(1010, 12, ['#12306b', '#0f2857', '#0c2046', '#091836', '#071228', '#050d1c', INK]) + waves(0, 2560, 880, 12, BLUE, 0) + boat(CX - 77, 534, 11) + word(CX - w / 2, 672, u) + mono('LEARN IT.  BUILD IT.  SHIP IT.', CX, 850, 38, '#b9b4a8', 'middle', 4); };
// N3 terminal: the command, with the name under it
BN.n3 = () => { const u = 9, w = WU(u); return bgc('#161514') + `<rect x="${SX + 30}" y="${SY + 34}" width="${SW - 60}" height="${SH - 68}" rx="26" fill="#1d1c1a" stroke="#45423d" stroke-width="3"/>` + mono('<tspan fill="' + CORAL + '">❯</tspan> ship --with ai', SX + 96, 736, 104, PAPER) + `<rect x="${SX + 96 + 16 * 62.4 + 14}" y="654" width="50" height="98" fill="${PAPER}"/>` + word(SX + 100, 806, u, ['#8f8b82', CORAL, '#8f8b82']) + boat(1764, 652, 15); };
// N4 fleet: five boats in a row under the name
BN.n4 = () => { const u = 13, w = WU(u), hulls = [CORAL, GREEN, GOLD, BLUE, PAPER]; let s = bgc(INK) + stars(23, 150) + sea(1010, 12, ['#12306b', '#0f2857', '#0c2046', '#091836', '#071228', '#050d1c', INK]) + waves(0, 2560, 886, 12, BLUE, 2) + word(CX - w / 2, 548, u); hulls.forEach((h, i) => { s += boat(CX - 2 * 290 - 77 + i * 290, 776, 11, { hull: h }); }); [-1, 5, 6, -2].forEach((i, n) => { s += boat(CX - 2 * 290 - 77 + i * 290, 776, 11, { hull: ['#7a3a20', '#1d6b50', '#7a5d18', '#1e3f78'][n], sail: '#8a8780' }); }); return s; };
// N5 coral: loud, black on coral
BN.n5 = () => { const u = 13, w = WU(u), bx = 560, x = bx + 14 * 20 + 70; return bgc(CORAL) + waves(0, 2560, 868, 12, INK, 1) + sea(904, 12, [INK]) + R(0, 940, 2560, 500, INK) + boat(bx, 668, 20, { sail: PAPER, hull: INK }) + word(x, 640, u, [INK, PAPER, INK]) + mono('AI tools, explained simply.', x, 800, 44, INK); };
// N6 light: cream background
BN.n6 = () => { const u = 13, w = WU(u), bx = 560, x = bx + 14 * 20 + 70; return bgc(PAPER) + waves(0, 2560, 868, 12, BLUE, 1) + boat(bx, 668, 20, { sail: INK, hull: CORAL }) + word(x, 640, u, [INK, CORAL, INK]) + mono('AI tools, explained simply.', x, 800, 44, '#6b665c'); };
// N7 what the channel makes: name left, three tags right
BN.n7 = () => { const tag = (x, t, c) => `<rect x="${x}" y="792" width="${t.length * 26 + 56}" height="68" fill="none" stroke="${c}" stroke-width="6"/>` + mono(t, x + 28, 840, 40, c, 'start', 2); let x = 868; const tags = [['TUTORIALS', CORAL], ['EXPLAINERS', GREEN], ['BUILDS', BLUE]]; let s = bgc(INK) + stars(31, 150) + waves(0, 2560, 900, 12, '#1c2740', 1) + boat(566, 600, 20) + inter('The<tspan fill="' + CORAL + '">AI</tspan>Shipper', 866, 738, 170, PAPER); tags.forEach(([t, c]) => { s += tag(x, t, c); x += t.length * 26 + 56 + 26; }); return s; };
// N8 big clean name with a pixel underline
BN.n8 = () => bgc(INK) + inter('The<tspan fill="' + CORAL + '">AI</tspan>Shipper', CX + 96, 752, 196, PAPER, 'middle', -4) + boat(SX + 26, 652, 10) + waves(SX + 26, SX + SW - 30, 800, 10, BLUE, 0) + mono('Learn it. Build it. Ship it.', CX + 96, 888, 40, '#b9b4a8', 'middle');
// N9 sunrise: a pixel sun behind the boat
BN.n9 = () => { const u = 12; let sun = ''; const cx = 1760, cy = 880, r = 21; for (let j = -r; j <= 0; j++) { const half = Math.floor(Math.sqrt(r * r - j * j)); sun += R(cx - half * u, cy + j * u, 2 * half * u, u, j % 3 === 0 && j < -2 ? '#f58a5c' : CORAL); } const uw = 12; return bgc(INK) + stars(5, 150) + sun + sea(1010, 12, ['#12306b', '#0f2857', '#0c2046', '#091836', '#071228', '#050d1c', INK]) + waves(0, 2560, 880, 12, BLUE, 1) + R(0, 916, 2560, 96, '#0d2553') + boat(1662, 700, 18, { sail: PAPER, hull: INK }) + word(SX + 40, 630, uw) + mono('AI tools, explained simply.', SX + 44, 790, 42, '#b9b4a8'); };
// N10 minimal: one wave line, a small boat riding it, the name spaced wide
BN.n10 = () => bgc(INK) + waves(0, 2560, 712, 8, BLUE, 0) + boat(CX - 56, 632, 8) + inter('THE<tspan fill="' + CORAL + '">AI</tspan>SHIPPER', CX + 14, 838, 64, PAPER, 'middle', 30);
