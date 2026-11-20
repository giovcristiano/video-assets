/* Profile pictures for the channel "TheAIShipper". Each is one 800x800 SVG. YouTube crops to a circle, so everything that matters sits inside it. */
const INK = '#0b0b0c', PAPER = '#F4F1E8', CORAL = '#F0733F', BLUE = '#3B82F6', LIME = '#C6F432', GREEN = '#22E3A0', NAVY = '#0A1128';
const F = "font-family=\"'Inter Display','Inter',sans-serif\" font-weight=\"900\"", M = "font-family=\"'JBM',monospace\" font-weight=\"800\"";
const bg = c => `<rect width="800" height="800" fill="${c}"/>`;
const wave = (y, c, w, x0, n) => { let d = `M ${x0 == null ? 170 : x0} ${y}`; for (let i = 0; i < (n || 6); i++) d += ` q 19 -26 38 0 t 38 0`; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 22}" stroke-linecap="round"/>`; };
const AV = {};
// P1 paper boat
AV.p1 = bg(INK) + `<path d="M400 190 L400 452 L252 452 Z" fill="#DAD5C8"/><path d="M400 190 L548 452 L400 452 Z" fill="${PAPER}"/><path d="M128 452 L672 452 L562 596 L238 596 Z" fill="${PAPER}"/><path d="M400 452 L672 452 L562 596 L400 596 Z" fill="#DAD5C8"/>` + wave(668, CORAL, 24, 172);
// P2 the letters AI riding a hull
AV.p2 = bg(INK) + `<text x="400" y="452" text-anchor="middle" ${F} font-size="330" fill="${PAPER}" letter-spacing="-6">AI</text><path d="M150 486 L650 486 L566 606 L234 606 Z" fill="${CORAL}"/>` + wave(672, PAPER, 20, 172);
// P3 a mouse pointer as the sail
AV.p3 = bg(NAVY) + `<g transform="translate(300 150) scale(1.18)"><path d="M0 0 L0 250 L62 192 L102 290 L148 270 L108 174 L196 174 Z" fill="#fff"/></g><path d="M170 520 L630 520 Q612 628 500 628 L300 628 Q188 628 170 520 Z" fill="${BLUE}"/>` + wave(690, '#fff', 18, 172);
// P4 a shipping container marked AI
AV.p4 = bg(INK) + `<rect x="120" y="232" width="560" height="336" rx="18" fill="#F2762E"/>` + Array.from({ length: 13 }, (_, i) => `<rect x="${150 + i * 40}" y="250" width="14" height="300" fill="#D9601C"/>`).join('') + `<rect x="120" y="232" width="560" height="336" rx="18" fill="none" stroke="#B94E12" stroke-width="14"/><text x="400" y="486" text-anchor="middle" ${F} font-size="250" fill="#fff" letter-spacing="-4">AI</text>`;
// P5 a taped box, moving
AV.p5 = bg(INK) + `<path d="M430 236 L620 331 L430 426 L240 331 Z" fill="${PAPER}"/><path d="M240 331 L430 426 L430 636 L240 541 Z" fill="#D8D3C6"/><path d="M430 426 L620 331 L620 541 L430 636 Z" fill="#BDB7A8"/><path d="M313 294.5 L357 272.5 L547 367.5 L503 389.5 Z" fill="${CORAL}"/><path d="M503 389.5 L547 367.5 L547 451.5 L503 473.5 Z" fill="#D4571F"/><g stroke="${CORAL}" stroke-width="22" stroke-linecap="round"><path d="M96 400 H190"/><path d="M130 470 H196"/><path d="M118 540 H182"/></g>`;
// P6 an S drawn as a boat's wake
AV.p6 = bg(INK) + `<path d="M548 262 C548 150 252 150 252 300 C252 430 548 372 548 506 C548 656 252 656 252 548" fill="none" stroke="${GREEN}" stroke-width="74" stroke-linecap="round"/><g transform="translate(556 232) rotate(-6) scale(1.45)"><path d="M-74 -8 L74 -8 L44 34 L-44 34 Z" fill="#fff"/><path d="M0 -112 L44 -22 L-44 -22 Z" fill="#fff"/></g>`;
// P7 a round stamp
AV.p7 = bg('#F3EFE6') + `<defs><path id="ring" d="M400 400 m-262 0 a262 262 0 1 1 524 0 a262 262 0 1 1 -524 0"/></defs><circle cx="400" cy="400" r="338" fill="none" stroke="${CORAL}" stroke-width="16"/><circle cx="400" cy="400" r="196" fill="none" stroke="${CORAL}" stroke-width="10"/><text ${F} font-size="74" fill="${CORAL}" letter-spacing="4"><textPath href="#ring" textLength="1620" startOffset="0">THE AI SHIPPER ★ THE AI SHIPPER ★</textPath></text><g transform="translate(400 398) scale(.5) translate(-400 -400)"><path d="M400 190 L548 452 L252 452 Z" fill="${CORAL}"/><path d="M128 452 L672 452 L562 596 L238 596 Z" fill="${CORAL}"/></g>`;
// P8 pixel boat
AV.p8 = (() => { const rows = ['................', '.......W........', '.......WW.......', '.......WWW......', '.......WWWW.....', '.......WWWWW....', '.......WWWWWW...', '.......W........', '..HHHHHHHHHHHH..', '...HHHHHHHHHH...', '....HHHHHHHH....', '.B..BB..BB..BB..', 'BBBBBBBBBBBBBBBB', '.BB..BB..BB..BB.'], col = { W: PAPER, H: CORAL, B: BLUE }; let s = bg(INK); rows.forEach((r, y) => [...r].forEach((c, x) => { if (col[c]) s += `<rect x="${112 + x * 36}" y="${150 + y * 36}" width="36.6" height="36.6" fill="${col[c]}"/>`; })); return s; })();
// P9 code braces holding a boat
AV.p9 = bg(INK) + `<text x="150" y="560" text-anchor="middle" ${M} font-size="470" fill="${LIME}">{</text><text x="650" y="560" text-anchor="middle" ${M} font-size="470" fill="${LIME}">}</text><g transform="translate(400 410) scale(.52) translate(-400 -400)"><path d="M400 190 L548 452 L252 452 Z" fill="#fff"/><path d="M128 452 L672 452 L562 596 L238 596 Z" fill="#fff"/></g>`;
// P10 the command
AV.p10 = bg('#161514') + `<text x="362" y="450" text-anchor="middle" ${M} font-size="150" fill="${PAPER}"><tspan fill="${CORAL}">❯</tspan> ship</text><rect x="648" y="334" width="72" height="142" fill="${PAPER}"/>`;
// P11 the ship key
AV.p11 = bg(INK) + `<rect x="150" y="186" width="500" height="470" rx="76" fill="#B8481A"/><rect x="150" y="150" width="500" height="456" rx="76" fill="${CORAL}"/><text x="400" y="376" text-anchor="middle" ${F} font-size="150" fill="${INK}" letter-spacing="-3">ship</text><path d="M520 430 V486 H300 M348 438 L298 486 L348 534" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>`;
// P12 a cargo ship with three containers
AV.p12 = bg(NAVY) + `<rect x="212" y="330" width="120" height="96" rx="8" fill="${CORAL}"/><rect x="342" y="330" width="120" height="96" rx="8" fill="${GREEN}"/><rect x="472" y="330" width="120" height="96" rx="8" fill="${BLUE}"/><rect x="278" y="226" width="120" height="96" rx="8" fill="#FFC233"/><rect x="408" y="226" width="120" height="96" rx="8" fill="${PAPER}"/><path d="M136 440 L664 440 L606 574 L206 574 Z" fill="#fff"/>` + wave(646, '#7FB2FF', 20, 172);
// P13 anchor
AV.p13 = bg(CORAL) + `<g fill="none" stroke="${INK}" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"><circle cx="400" cy="206" r="50"/><path d="M400 258 V606"/><path d="M292 340 H508"/><path d="M212 462 Q226 606 400 606 Q574 606 588 462"/><path d="M168 506 L212 458 L262 500"/><path d="M632 506 L588 458 L538 500"/></g>`;
// P14 AS monogram
AV.p14 = bg(LIME) + `<text x="400" y="500" text-anchor="middle" ${F} font-size="400" fill="${INK}" letter-spacing="-14">AS</text>` + wave(596, INK, 22, 210, 5);
// P15 boat in front of the sun
AV.p15 = bg(INK) + `<circle cx="400" cy="372" r="236" fill="${CORAL}"/><path d="M410 168 L410 470 L590 470 Z" fill="${PAPER}"/><path d="M384 238 L384 470 L246 470 Z" fill="${PAPER}"/><path d="M196 496 L604 496 L548 590 L252 590 Z" fill="${PAPER}"/><rect x="0" y="608" width="800" height="192" fill="${INK}"/>` + wave(660, PAPER, 20, 172);
