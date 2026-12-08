// The Terraria film's own devices: the game's world and screens, drawn as original designs in its blocky side-on language. No character, boss or NPC is drawn,
// and no sprite is copied: every tile, icon and panel here is made for this film.
//   World       a side-on tile world: sky with sun, moon, stars and clouds, grass, dirt, stone, caves, ore, an underworld of ash and lava
//   tr_dig      a shaft dug down through the layers; each stop carries a label (the layers of the world, or the years of a timeline)
//   tr_mine     a wall of blocks mined away to show a number
//   tr_ore      ore veins as a bar chart
//   tr_hearts   rows of life hearts and mana stars as meters
//   tr_hotbar   the hotbar: one slot per thing, the selected slot named above it
//   tr_inv      the inventory grid filling with items under a rolling count
//   tr_tip      an item tooltip as a fact sheet
//   tr_boss     a boss health bar that fills or drains
//   tr_craft    the crafting row: ingredients and what they make
//   tr_create   the world-creation screen: name, seed, size, difficulty
//   tr_sky      days passing over the surface under a rolling count
//   tr_chat     the game's status text, typed
//   tr_coins    stacks of coins for money
//   tr_house    a wooden house built tile by tile, windows lit one by one
//   tr_maps     three randomly generated world maps
//   tr_slain    the red centre-screen line
//   TrChapter   the chapter card: the world-creation screen with the chapter as the world's name
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const FONT = 'Nunito';
const ol = (p, col = '#0a0a12') => { const o = []; for (let i = 0; i < 12; i++) o.push(`${(Math.cos(i * Math.PI / 6) * p).toFixed(1)}px ${(Math.sin(i * Math.PI / 6) * p).toFixed(1)}px 0 ${col}`); o.push(`0 ${p * 2}px ${p * 3}px rgba(0,0,0,.45)`); return o.join(','); };
// the game's kind of type: bold, rounded, white with a dark outline
export const G = ({children, s = 44, c = '#fff', w = 800, lh = 1.16, style}) => <div style={{fontFamily: FONT, fontWeight: w, fontSize: s, color: c, lineHeight: lh, whiteSpace: 'pre', textShadow: ol(Math.max(2, s * .055)), fontFeatureSettings: '"tnum" 1', ...style}}>{children}</div>;
const fin = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
const pop = (t, at, d = .4) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `scale(${lerp(.72, 1, k)})`}; };
const up = (t, at, d = .5, dy = 18) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
const num = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const roll = (t, at, dur, to, from = 0) => lerp(from, to, eo(seg(t, at, at + dur)));
const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
export const C = {grass: '#58b947', dirt: '#8b5e3c', stone: '#868a92', deep: '#5d6470', ash: '#4d3b40', lava: '#ff7a1a', gold: '#f2c230', copper: '#d0783c', iron: '#c8b8a4', silver: '#d9e0e6', plat: '#bfe9f5', wood: '#a9744a', plank: '#c08a58', ruby: '#e23b4a', saph: '#4a7dff', emer: '#3fcf6a', amet: '#a05bd6',
  ui: 'rgba(38,48,118,.9)', uiB: '#0e1238', slot: 'rgba(58,74,170,.92)', slotB: '#161c5c', sel: '#ffe14d', yel: '#ffe14d', pink: '#ff5ea8', red: '#ff4a4a', green: '#6fe06a', mana: '#5aa0ff'};
const PAL = {k: '#16161e', w: '#ffffff', g: '#9aa0a8', y: '#f2c230', o: '#e8862a', r: '#e23b3b', b: '#4a7dff', n: '#8a5a3c', t: '#c79a6b', G: '#4caf3a', p: '#a05bd6', c: '#6fd6e8', d: '#5d6470'};
const ICO = {
  heart: ['..kk...kk..', '.krrk.krrk.', 'krwrrkrrrrk', 'krrrrrrrrrk', 'krrrrrrrrrk', '.krrrrrrrk.', '..krrrrrk..', '...krrrk...', '....krk....', '.....k.....'],
  star: ['.....k.....', '....kbk....', '....kbk....', 'kkkkbbbkkkk', 'kbbbbwbbbbk', '.kbbbbbbbk.', '..kbbbbbk..', '..kbbkbbk..', '.kbbk.kbbk.', '.kkk...kkk.'],
  pick: ['..kkkkkk...', '.kggggggk..', 'kggkkkgggk.', '.kk..knkggk', '....knk.kgk', '...knk..kgk', '..knk....k.', '.knk.......', 'knk........', 'kk.........'],
  sword: ['........kkk', '.......kwwk', '......kwwk.', '.....kwwk..', '....kwwk...', '.k.kwwk....', 'kykwwk.....', '.kyyk......', '.knkyk.....', 'knk.k......', 'kk.........'],
  torch: ['....k....', '...kyk...', '..kyoyk..', '..kooyk..', '...kok...', '...knk...', '...knk...', '...knk...', '...knk...', '....k....'],
  potion: ['...kkk...', '...kwk...', '..kkwkk..', '.krrrrrk.', 'krrwrrrrk', 'krrrrrrrk', 'krrrrrrrk', '.krrrrrk.', '..kkkkk..'],
  coin: ['..kkkkk..', '.kyyyyyk.', 'kyywwyyyk', 'kywyyyyyk', 'kywyyyyyk', 'kyyyyyoyk', 'kyyyyooyk', '.kyyyyyk.', '..kkkkk..'],
  chest: ['.kkkkkkkkk.', 'knnnnnnnnnk', 'kntttttttnk', 'kkkkkykkkkk', 'knnnkyknnnk', 'knnnnnnnnnk', 'knnnnnnnnnk', 'kkkkkkkkkkk'],
  pad: ['.kkkkkkkkk.', 'kgggggggggk', 'kgkgggggrgk', 'kkkkgggrgrk', 'kgkgggggrgk', 'kggkkkkkggk', 'kgk.....kgk', '.k.......k.'],
  phone: ['.kkkkk.', 'kgggggk', 'kgcccgk', 'kgcccgk', 'kgcccgk', 'kgcccgk', 'kgcccgk', 'kggkggk', '.kkkkk.'],
  pc: ['kkkkkkkkkkk', 'kgggggggggk', 'kgcccccccgk', 'kgcccccccgk', 'kgcccccccgk', 'kgggggggggk', 'kkkkkkkkkkk', '....kgk....', '..kkkkkkk..'],
  block: ['kkkkkkkkk', 'kGGGGGGGk', 'kGnGGnGGk', 'knnnnnnnk', 'knntnnnnk', 'knnnnntnk', 'knnnnnnnk', 'kkkkkkkkk'],
  house: ['....kkk....', '...knnnk...', '..knnnnnk..', '.knnnnnnnk.', 'kkkkkkkkkkk', '.ktttttttk.', '.ktkyktttk.', '.ktkyktnnk.', '.ktttttnnk.', '.kkkkkkkkk.'],
  gem: ['..kkkkk..', '.kpppppk.', 'kppwppppk', '.kpppppk.', '..kpppk..', '...kpk...', '....k....'],
  ore: ['.kkkkkkk.', 'kdddddddk', 'kdyyddddk', 'kdyydyydk', 'kddddyydk', 'kdyddddk.', 'kdddddk..', '.kkkkk...'],
  note: ['...kkkkkk', '...kwwwwk', '...kwkkwk', '...kwk.kw', '...kwk.kw', '.kkkwkkkw', 'kwwwkwwwk', 'kwwwkwwwk', '.kkk.kkk.'],
  book: ['kkkkkkkk.', 'kbbbbbbwk', 'kbyyyybwk', 'kbbbbbbwk', 'kbbbbbbwk', 'kbyyybbwk', 'kbbbbbbwk', 'kkkkkkkkk'],
  shield: ['kkkkkkkkk', 'kgggwgggk', 'kgggwgggk', 'kwwwwwwwk', 'kgggwgggk', '.kggwggk.', '..kgwgk..', '...kkk...'],
  cloud: ['...kkkk....', '..kwwwwkk..', '.kwwwwwwwk.', 'kwwwwwwwwwk', 'kwwwwwwwwwk', '.kkkkkkkkk.'],
  gear: ['...kkk...', '.kkgggkk.', '.kgggggk.', 'kggkkkggk', 'kggk.kggk', 'kggkkkggk', '.kgggggk.', '.kkgggkk.', '...kkk...'],
  bug: ['.k.....k.', '..k...k..', '.kkkkkkk.', 'kGGkGkGGk', 'kGGGGGGGk', 'kGGkGkGGk', '.kkkkkkk.', '.k.....k.'],
  globe: ['..kkkkk..', '.kbbGGbk.', 'kbGGGbbbk', 'kbbGGbbGk', 'kbbbbbGGk', 'kbGbbbbGk', '.kbGGbbk.', '..kkkkk..'],
  flag: ['kk.......', 'kkrrrrrr.', 'kkrrwwrr.', 'kkrrrrrr.', 'kk.......', 'kk.......', 'kk.......', 'kk.......'],
};
export const Ico = ({n, s = 64, tint}) => { const m = ICO[n] || ICO.block; const w = Math.max(...m.map(r => r.length)), h = m.length; const px = s / Math.max(w, h);
  return <svg width={w * px} height={h * px} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{display: 'block'}}>{m.map((r, y) => r.split('').map((ch, x) => ch === '.' ? null : <rect key={x + '_' + y} x={x} y={y} width={1.02} height={1.02} fill={tint && 'rbGpyo'.includes(ch) ? tint : PAL[ch]}/>))}</svg>; };

// ---- the world
const vn = (x, y, s) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; const h = (a, b) => rnd(a * 157.31 + b * 311.7 + s * 71.3); const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  return lerp(lerp(h(xi, yi), h(xi + 1, yi), sx), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), sx), sy); };
const DEF = {seed: 3, surf: 11, dirt: 4, cav: 26, under: 44, flat: 0};
export const surfY = (x, W) => Math.round(W.surf + (1 - W.flat) * (1.6 * Math.sin(x * .19 + W.seed) + 1.1 * Math.sin(x * .47 + W.seed * 1.7)));
export const mat = (x, y, W) => { const s = surfY(x, W); if (y < s) return null;
  if (y >= W.under) { if (y >= W.under + 4 && vn(x * .22, y * .6, W.seed + 9) > .42) return 'lava'; return vn(x * .2, y * .3, W.seed + 5) > .56 ? 'w3' : 'ash'; }
  if (y === s) return 'grass'; if (y < s + W.dirt) return 'dirt';
  if (!W.solid) { const cv = vn(x * .15, y * .22, W.seed + 3); if (cv > (y > W.cav ? .6 : .72)) return y > W.cav ? 'w2' : 'w1'; }
  const o = rnd(x * 91.7 + y * 47.3 + W.seed); if (o > .982) return 'gold'; if (o > .962) return 'copper'; if (o > .945) return 'iron';
  return y > W.cav ? 'deep' : (vn(x * .3, y * .3, W.seed + 1) > .62 ? 'dirt' : 'stone'); };
const WALL = {w1: '#3a2a22', w2: '#2a2c36', w3: '#22141a'};
const SKY = [['#3f93ea', '#b9e2ff'], ['#f08a4b', '#ffd7a0'], ['#060a22', '#232e63']];
const hx = a => { const n = parseInt(a.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix3 = (a, b, c, k1, k2) => { const A_ = hx(a), B_ = hx(b), C_ = hx(c); return `rgb(${[0, 1, 2].map(i => Math.round(lerp(lerp(A_[i], B_[i], k1), C_[i], k2))).join(',')})`; };
// night: 0 day .. 1 night; sun: 0..1 across the sky (null = fixed by night)
export const Sky = ({t, night = 0, sun, dusk = 0}) => { const top = mix3(SKY[0][0], SKY[1][0], SKY[2][0], dusk, night), bot = mix3(SKY[0][1], SKY[1][1], SKY[2][1], dusk, night); const sp = sun ?? .93;
  const bx = 160 + sp * 1600, by = 430 - Math.sin(sp * Math.PI) * 330; const moon = night > .5;
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${top} 0%, ${bot} 62%)`}}>
    {night > .3 && Array.from({length: 46}, (_, i) => <div key={i} style={{position: 'absolute', left: rnd(i * 3.1) * 1920, top: rnd(i * 7.7) * 460, width: 5, height: 5, background: '#fff', opacity: (night - .3) * 1.4 * (.4 + .6 * Math.abs(Math.sin(t * 1.3 + i)))}}/>)}
    <div style={{position: 'absolute', left: bx - 60, top: by - 60, width: 120, height: 120, borderRadius: 26, background: moon ? '#e8ecf5' : '#ffe76a', boxShadow: moon ? '0 0 0 8px rgba(232,236,245,.18), 0 0 90px rgba(200,210,255,.5)' : '0 0 0 10px rgba(255,231,106,.25), 0 0 120px rgba(255,220,90,.8)'}}>
      {moon && <><div style={{position: 'absolute', left: 24, top: 26, width: 26, height: 26, borderRadius: 6, background: '#c9cfdd'}}/><div style={{position: 'absolute', left: 70, top: 66, width: 18, height: 18, borderRadius: 5, background: '#c9cfdd'}}/></>}</div>
    {[0, 1, 2, 3].map(i => { const x = ((rnd(i * 5.3) * 2400 + t * (9 + i * 4)) % 2400) - 240, y = 70 + rnd(i * 9.1) * 250, s = 1 + rnd(i * 2.2);
      return <div key={i} style={{position: 'absolute', left: x, top: y, opacity: lerp(.92, .22, night), transform: `scale(${s})`, transformOrigin: '0 0'}}><div style={{position: 'absolute', left: 30, top: 0, width: 90, height: 30, background: '#fff', borderRadius: 8}}/><div style={{position: 'absolute', left: 0, top: 22, width: 170, height: 34, background: '#fff', borderRadius: 8}}/><div style={{position: 'absolute', left: 80, top: 12, width: 60, height: 24, background: '#fff', borderRadius: 8}}/></div>; })}
  </AbsoluteFill>; };
// pixel speckle for the tile texture: [x, y, w, h, opacity (+ light, - dark)] on a 16 x 16 grid
const SPECK = Array.from({length: 46}, (_, i) => [Math.floor(rnd(i * 3.7) * 15), Math.floor(rnd(i * 9.3) * 15), 1 + Math.floor(rnd(i * 5.1) * 2), 1 + Math.floor(rnd(i * 2.9) * 1.6), (rnd(i * 7.7) > .5 ? 1 : -1) * (.07 + rnd(i * 1.3) * .14)]);
// tiles drawn as one path per material (cheap to render): T tile size, cam in pixels, dug(x,y) = removed, ext(x,y) = an extra tile's colour key
export const Tiles = ({W, T = 32, cam = [0, 0], dug, ext, dark = 0, hole}) => { const x0 = Math.floor(cam[0] / T), y0 = Math.floor(cam[1] / T), nx = Math.ceil(1920 / T) + 2, ny = Math.ceil(1080 / T) + 2; const P = {}; let sh = '', li = '';
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + i, y = y0 + j; let m = ext ? ext(x, y) : null; if (m === undefined) m = null;
    if (!m) { m = mat(x, y, W); if (m && dug && dug(x, y)) m = hole ? null : y >= W.under ? 'w3' : y > W.cav ? 'w2' : 'w1'; }
    if (!m) continue; const d = `M${x * T - cam[0]} ${y * T - cam[1]}h${T}v${T}h${-T}z`; P[m] = (P[m] || '') + d;
    if (m[0] !== 'w' || m === 'wood') { const r = rnd(x * 12.9 + y * 78.2); if (r < .3) sh += d; else if (r > .72) li += d; } }
  const solid = Object.entries(P).filter(([m]) => !WALL[m] && m !== 'lava').map(([, d]) => d).join(''); const px = T / 8; const ox = -(cam[0] % T), oy = -(cam[1] % T); const id = 'tx' + T;
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}} shapeRendering="crispEdges">
    <defs><pattern id={id} x={ox} y={oy} width={T * 2} height={T * 2} patternUnits="userSpaceOnUse">{SPECK.map(([x, y, w, h, o], i) => <rect key={i} x={x * px} y={y * px} width={w * px} height={h * px} fill={o > 0 ? `rgba(255,255,255,${o})` : `rgba(0,0,0,${-o})`}/>)}</pattern>
      <pattern id={id + 'b'} x={ox} y={oy} width={T} height={T} patternUnits="userSpaceOnUse"><rect x={0} y={0} width={T} height={px} fill="rgba(255,255,255,.2)"/><rect x={0} y={0} width={px} height={T} fill="rgba(255,255,255,.12)"/><rect x={0} y={T - px} width={T} height={px} fill="rgba(0,0,0,.3)"/><rect x={T - px} y={0} width={px} height={T} fill="rgba(0,0,0,.22)"/></pattern></defs>
    {Object.entries(P).map(([m, d]) => <path key={m} d={d} fill={WALL[m] || C[m] || m}/>)}
    <path d={sh} fill="rgba(0,0,0,.14)"/><path d={li} fill="rgba(255,255,255,.08)"/>
    <path d={solid} fill={`url(#${id})`}/><path d={solid} fill={`url(#${id}b)`}/>
    {Object.entries(P).filter(([m]) => WALL[m]).map(([m, d]) => <path key={m + 'w'} d={d} fill={`url(#${id})`} opacity={.5}/>)}
    {dark > 0 && <rect x={0} y={0} width={1920} height={1080} fill={`rgba(4,5,12,${dark})`}/>}
  </svg>; };
export const World = ({t = 0, W: w0, T = 32, cam = [0, 0], night = 0, sun: sun0, dusk, dug, ext, dark = 0, children, freeSun}) => { const W = {...DEF, ...(w0 || {})}; const sun = freeSun ? sun0 : .93;
  return <AbsoluteFill style={{overflow: 'hidden'}}><Sky t={t} night={night} sun={sun} dusk={dusk}/><Tiles W={W} T={T} cam={cam} dug={dug} ext={ext} dark={dark}/>{children}</AbsoluteFill>; };
const Dark = ({x, y, r = 520, o = .86}) => <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle ${r}px at ${x}px ${y}px, rgba(4,5,12,0) 0%, rgba(4,5,12,${o * .45}) 55%, rgba(4,5,12,${o}) 100%)`, pointerEvents: 'none'}}/>;
const Glow = ({x, y, r = 260, c = '255,190,90', o = .5}) => <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, background: `radial-gradient(circle, rgba(${c},${o}) 0%, rgba(${c},0) 68%)`, mixBlendMode: 'screen', pointerEvents: 'none'}}/>;
const Panel = ({children, style, w, h, pad = 28}) => <div style={{width: w, height: h, padding: pad, boxSizing: 'border-box', background: C.ui, border: `5px solid ${C.uiB}`, borderRadius: 16, boxShadow: 'inset 0 0 0 3px rgba(130,150,255,.34), 0 24px 70px rgba(0,0,0,.55)', ...style}}>{children}</div>;
const Slot = ({s = 110, sel, children, c, style}) => <div style={{width: s, height: s, boxSizing: 'border-box', background: c || C.slot, border: `${Math.max(3, s * .04)}px solid ${sel ? C.sel : C.slotB}`, borderRadius: s * .14, boxShadow: sel ? '0 0 0 4px rgba(255,225,77,.3), inset 0 0 0 2px rgba(255,255,255,.14)' : 'inset 0 0 0 2px rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flexShrink: 0, ...style}}>{children}</div>;
const Center = ({children, style}) => <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...style}}>{children}</AbsoluteFill>;
const Top = ({t, at, top, s = 56, y = 70}) => top ? <div style={{position: 'absolute', left: 0, top: y, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, at)}}><G s={s} c={C.yel}>{top}</G></div> : null;

// ---- a shaft dug down through the world; items = [{label, sub, at, c}] one stop per item. The camera follows the pick.
const TrDig = ({t, c, sd, items = [], sp = 7, first = 4, top, W: w0, hold = 0, night = 0, cx = 22, T = 40}) => { const W = {...DEF, ...(w0 || {}), flat: .5}; const s0 = surfY(cx, W); const ats = items.map((it, i) => A(c, it.at, .6 + i * 1.5)); const rows = items.map((_, i) => s0 + first + i * sp);
  let depth = s0 - 1; const st = Math.max(.1, ats[0] - .9); depth = lerp(s0 - 1, rows[0], eio(seg(t, st, ats[0])));
  for (let i = 1; i < items.length; i++) if (t > ats[i - 1]) depth = lerp(rows[i - 1], rows[i], eio(seg(t, Math.max(ats[i - 1] + .15, ats[i] - 1.1), ats[i])));
  if (hold && t > ats[ats.length - 1] + .4) depth += (t - ats[ats.length - 1] - .4) * hold;
  const camY = Math.max(0, (depth - 12) * T); const cam = [0, camY]; const dug = (x, y) => (x === cx || x === cx + 1) && y <= depth;
  const px = cx * T, py = depth * T - camY; const sw = Math.sin(t * 9) * 18;
  return <World t={t} W={W} T={T} cam={cam} night={night} dug={dug}>
    <Dark x={px + T} y={py} r={620 + Math.sin(t * 7) * 14} o={.9 * clamp((depth - s0) / 4)}/>
    <Glow x={px + T} y={py} r={330} o={.55}/>
    {Array.from({length: 9}, (_, i) => { const ph = (t * 1.6 + i * .37) % 1; return <div key={'p' + i} style={{position: 'absolute', left: px + T + (rnd(i * 3.1) - .5) * 90 * (1 + ph), top: py + T * .6 - ph * 70 + ph * ph * 120, width: 9, height: 9, background: i % 3 ? '#868a92' : '#8b5e3c', opacity: 1 - ph}}/>; })}
    {items.map((it, i) => { if (t < ats[i] - .1) return null; const y = rows[i] * T - camY; if (y < -200 || y > 1200) return null;
      return <React.Fragment key={i}><div style={{position: 'absolute', left: px - 6, top: y - T * 1.5}}><Ico n="torch" s={T * 1.3}/></div><Glow x={px} y={y - T} r={170} o={.4}/>
        <div style={{position: 'absolute', left: px + T * 3.2, top: y - 78, ...up(t, ats[i], .45)}}><G s={it.s ?? 84} c={it.c || '#fff'}>{it.label}</G>{it.sub && <G s={46} c={'#e8ecff'} w={700} style={{marginTop: 4}}>{it.sub}</G>}</div></React.Fragment>; })}
    <div style={{position: 'absolute', left: px + 6, top: py - T * 1.3, transform: `rotate(${sw}deg)`, transformOrigin: '20% 90%'}}><Ico n="pick" s={T * 1.7}/></div>
    <Top t={t} at={.2} top={top} y={968} s={54}/>
  </World>; };

// ---- a wall of blocks mined away to show a number
const TrMine = ({t, c, sd, to, from = 0, dec = 0, pre = '', unit = '', text, top, sub, at = 0, runAt, dur = 1.8, subAt, ore = 'gold', seed = 5, s = 250, T = 48, cols = 26, rows = 6, note, noteAt}) => { const a = A(c, at, 0), ra = A(c, runAt, a + .5); const W = {...DEF, seed, surf: -30, cav: 300, under: 400, solid: true};
  const x0 = Math.round((40 - cols) / 2), y0 = 8; const k = seg(t, ra - .15, ra + dur * .85); const inside = (x, y) => x >= x0 && x < x0 + cols && y >= y0 && y < y0 + rows;
  const dug = (x, y) => inside(x, y) && rnd(x * 3.7 + y * 9.1 + seed) * .7 + ((x - x0) / cols) * .3 < k;
  const ext = (x, y) => { if (inside(x, y)) return undefined; const dx = Math.max(x0 - x, x - (x0 + cols - 1), 0), dy = Math.max(y0 - y, y - (y0 + rows - 1), 0); return dx + dy <= 2 && rnd(x * 5.1 + y * 3.3 + seed) > .62 ? ore : undefined; };
  const v = to != null ? roll(t, ra, dur, to, from) : 0; const cx = 960, cy = (y0 + rows / 2) * T;
  return <AbsoluteFill style={{background: '#15161c'}}>
    <div style={{position: 'absolute', left: x0 * T, top: y0 * T, width: cols * T, height: rows * T, background: 'radial-gradient(ellipse at 50% 50%, #3a2f22 0%, #17141a 80%)'}}/>
    <div style={{position: 'absolute', left: 0, top: cy - s * .62, width: 1920, textAlign: 'center', opacity: seg(t, ra - .1, ra + .25)}}><G s={s} c={C[ore] || C.gold} style={{display: 'inline-block'}}>{text ?? <>{pre}{num(v, dec)}{unit}</>}</G></div>
    <Tiles W={W} T={T} dug={dug} ext={ext} hole/>
    <Dark x={cx} y={cy} r={900} o={.8}/>
    {k > 0 && k < 1 && Array.from({length: 14}, (_, i) => { const ph = (t * 2.1 + i * .29) % 1; return <div key={'p' + i} style={{position: 'absolute', left: x0 * T + k * cols * T + (rnd(i * 3.1) - .5) * 160 * (.4 + ph), top: cy + (rnd(i * 5.7) - .5) * rows * T * .8 - ph * 60 + ph * ph * 150, width: 11, height: 11, background: i % 3 ? '#868a92' : (C[ore] || C.gold), opacity: 1 - ph}}/>; })}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,9,18,.62) 0%, rgba(8,9,18,0) 30%, rgba(8,9,18,0) 62%, rgba(8,9,18,.7) 80%)'}}/>
    <Glow x={cx} y={cy} r={620} o={.34 * seg(t, ra, ra + .6)}/>
    {k > 0 && k < 1 && <div style={{position: 'absolute', left: x0 * T + k * cols * T - 30, top: cy - 60 + Math.sin(t * 11) * 40, transform: `rotate(${Math.sin(t * 12) * 24}deg)`}}><Ico n="pick" s={110}/></div>}
    {top && <div style={{position: 'absolute', left: 0, top: y0 * T - 150, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, a + .1)}}><G s={58}>{top}</G></div>}
    {sub && <div style={{position: 'absolute', left: 0, top: (y0 + rows) * T + 44, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, A(c, subAt, ra + dur + .1))}}><G s={48} c={'#e8ecff'} w={700}>{sub}</G></div>}
    {note && <div style={{position: 'absolute', left: 0, top: (y0 + rows) * T + 124, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, A(c, noteAt, ra + dur + .8))}}><G s={36} c={C.yel} w={700}>{note}</G></div>}
  </AbsoluteFill>; };

// ---- ore veins as bars: items = [{label, v, show, c, at}], max
const TrOre = ({t, c, sd, items = [], max, top, at = 0, unit = '', dec = 1, seed = 8, T = 40, note, noteAt, dur = 1.1, clear}) => { const a = A(c, at, 0); const W = {...DEF, seed, surf: -30, cav: 300, under: 400, solid: true}; const mx = max || Math.max(...items.map(i => i.v)); const n = items.length; const gap = Math.min(6, Math.floor(20 / n)); const y0 = Math.round((27 - (n - 1) * gap) / 2) - 1 + (top ? 1 : 0); const x0 = 5, full = 32;
  const lens = items.map((it, i) => { const ia = A(c, it.at, a + .5 + i * .7); return Math.round(full * (it.v / mx) * eo(seg(t, ia, ia + (it.dur ?? dur)))); });
  return <AbsoluteFill style={clear ? {} : {background: '#15161c'}}>{clear ? <AbsoluteFill style={{background: 'rgba(6,8,22,.6)'}}/> : <Tiles W={W} T={T} dark={.66}/>}
    {items.map((it, i) => lens[i] > 0 ? <div key={'v' + i} style={{position: 'absolute', left: x0 * T, top: (y0 + i * gap) * T, width: lens[i] * T, height: 2 * T, backgroundColor: C[it.c] || C.gold, backgroundImage: 'linear-gradient(rgba(0,0,0,.28) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,.28) 2px, transparent 2px), linear-gradient(180deg, rgba(255,255,255,.28), rgba(0,0,0,.12))', backgroundSize: `${T}px ${T}px, ${T}px ${T}px, 100% 100%`, boxShadow: '0 0 0 3px #16161e, 0 0 60px rgba(255,220,120,.35)'}}/> : null)}
    {items.map((it, i) => { const ia = A(c, it.at, a + .5 + i * .7); if (t < ia - .05) return null; const yy = (y0 + i * gap) * T; const v = roll(t, ia, it.dur ?? dur, it.v);
      return <React.Fragment key={i}><Glow x={x0 * T + lens[i] * T * .5} y={yy + T} r={Math.max(120, lens[i] * T * .5)} c={'255,230,150'} o={.2}/>
        <div style={{position: 'absolute', left: x0 * T, top: yy - 70, ...up(t, ia, .4)}}><G s={50}>{it.label}</G></div>
        <div style={{position: 'absolute', left: x0 * T + lens[i] * T + 22, top: yy - 4, ...fin(t, ia + .1)}}><G s={78} c={C[it.c] || C.gold}>{it.show ?? `${it.pre ?? ''}${num(v, it.dec ?? dec)}${it.unit ?? unit}`}</G></div></React.Fragment>; })}
    <Top t={t} at={a + .1} top={top} y={44} s={58}/>
    {note && <div style={{position: 'absolute', left: 0, bottom: 56, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, A(c, noteAt, a + 2.5))}}><G s={40} c={'#e8ecff'} w={700}>{note}</G></div>}
  </AbsoluteFill>; };

// ---- hearts and stars as meters: rows = [{icon, n, fill, label, value, at, dur}] over the surface (or clear over a picture)
const TrHearts = ({t, c, sd, rows = [], at = 0, top, clear, night = 0, W, per = 10, s = 84, note, noteAt}) => { const a = A(c, at, 0);
  const body = <Center style={{gap: 46}}>{top && <div style={up(t, a + .05)}><G s={62} c={C.yel}>{top}</G></div>}
    {rows.map((r, i) => { const ra = A(c, r.at, a + .5 + i * 1.2); const f = roll(t, ra, r.dur ?? 1.4, r.fill); const n = r.n ?? 20; const ss = r.s ?? s;
      return <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, ...fin(t, ra - .35)}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 30}}><G s={62}>{r.label}</G>{r.value != null && <G s={104} c={r.icon === 'star' ? C.mana : '#ff6b6b'}>{typeof r.value === 'number' ? `${r.pre ?? ''}${num(roll(t, ra, r.dur ?? 1.4, r.value), r.dec ?? 0)}${r.unit ?? ''}` : r.value}</G>}</div>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${Math.min(n, r.per ?? per)}, ${ss + 8}px)`, gap: 6}}>{Array.from({length: n}, (_, j) => { const k = clamp(f - j); return <div key={j} style={{width: ss, height: ss, position: 'relative', transform: `scale(${k > 0 && k < 1 ? 1.12 : 1})`}}>
          <div style={{position: 'absolute', inset: 0, opacity: .28, filter: 'grayscale(1) brightness(.5)'}}><Ico n={r.icon || 'heart'} s={ss}/></div>
          <div style={{position: 'absolute', left: 0, top: 0, width: ss * k, height: ss, overflow: 'hidden'}}><Ico n={r.icon || 'heart'} s={ss}/></div></div>; })}</div></div>; })}
    {note && <div style={up(t, A(c, noteAt, a + 3))}><G s={48} c={'#e8ecff'} w={700}>{note}</G></div>}</Center>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'rgba(6,8,22,.34)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 22, ...(W || {})}} night={night} sun={.7}><AbsoluteFill style={{background: 'rgba(6,8,22,.28)'}}/>{body}</World>; };

// ---- the hotbar: items = [{icon, label, sub, at, tint}]; the newest slot is selected and named above
const TrHotbar = ({t, c, sd, items = [], at = 0, top, clear, night = 0, W, s, y = 560, all, foot, footAt, dusk}) => { const a = A(c, at, 0); const n = items.length; const ss = Math.min(210, Math.floor(1700 / n) - 14); const ats = items.map((it, i) => A(c, it.at, a + .5 + i * .8)); const cur = ats.reduce((m, x, i) => t >= x ? i : m, -1);
  const body = <AbsoluteFill>
    {top && <Top t={t} at={a + .05} top={top} y={96} s={58}/>}
    <div style={{position: 'absolute', left: 0, top: y - 250, width: 1920, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end'}}>{cur >= 0 && <div key={cur} style={{textAlign: 'center', ...up(t, ats[cur], .35, 14)}}><G s={items[cur].ls ?? 104} style={{textAlign: 'center'}}>{items[cur].label}</G>{items[cur].sub && <G s={52} c={C.yel} w={700} style={{textAlign: 'center', marginTop: 2}}>{items[cur].sub}</G>}</div>}</div>
    <div style={{position: 'absolute', left: 0, top: y, width: 1920, display: 'flex', justifyContent: 'center', gap: 14, ...fin(t, a, .4)}}>{items.map((it, i) => { const on = all || t >= ats[i];
      return <Slot key={i} s={ss} sel={i === cur} style={{transform: `scale(${i === cur ? 1.12 : 1})`}}><div style={{position: 'absolute', left: 8, top: 4}}><G s={ss * .2} w={700} c={'rgba(255,255,255,.8)'}>{(i + 1) % 10}</G></div>
        {on && <div style={pop(t, all ? a : ats[i], .35)}><Ico n={it.icon} s={ss * .62} tint={it.tint}/></div>}</Slot>; })}</div>
    {foot && <div style={{position: 'absolute', left: 0, top: y + ss + 60, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, A(c, footAt, a + 3))}}><G s={44} c={'#e8ecff'} w={700}>{foot}</G></div>}
  </AbsoluteFill>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(6,8,22,.72) 0%, rgba(6,8,22,.3) 70%, rgba(6,8,22,.1) 100%)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 25, ...(W || {})}} night={night} dusk={dusk} sun={.25 + t * .01}>{body}</World>; };

// ---- the inventory grid filling under a rolling count
const INV = ['sword', 'pick', 'potion', 'gem', 'torch', 'coin', 'block', 'ore', 'shield', 'book', 'star', 'heart', 'chest', 'note'];
const TINT = [null, '#e23b3b', '#4a7dff', '#4caf3a', '#a05bd6', '#f2c230', '#e8862a', '#6fd6e8', '#ff5ea8'];
const TrInv = ({t, c, sd, to, dec = 0, pre = '', unit = '', label, sub, at = 0, runAt, dur = 2.2, cols = 10, rows = 5, s = 92, top, clear, subAt, text}) => { const a = A(c, at, 0), ra = A(c, runAt, a + .5); const n = cols * rows; const k = eo(seg(t, ra, ra + dur)); const v = to != null ? to * k : 0;
  const body = <AbsoluteFill style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 70}}>
    <div style={fin(t, a, .4)}>{top && <G s={40} c={'#fff'} style={{marginBottom: 12}}>{top}</G>}<div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${s}px)`, gap: 8}}>{Array.from({length: n}, (_, i) => { const th = (i + rnd(i * 3.3) * 3) / (n + 3); const on = k > th;
      return <Slot key={i} s={s} c={i < cols ? 'rgba(74,96,200,.95)' : undefined}>{on && <div style={{transform: `scale(${lerp(.5, 1, eo5(clamp((k - th) * 12)))})`}}><Ico n={INV[Math.floor(rnd(i * 7.7) * INV.length)]} s={s * .62} tint={TINT[Math.floor(rnd(i * 1.9) * TINT.length)]}/></div>}</Slot>; })}</div></div>
    <div style={{minWidth: 520}}>{label && <div style={up(t, a + .1)}><G s={48}>{label}</G></div>}<div style={fin(t, ra - .1, .3)}><G s={200} c={C.yel} lh={1.05}>{text ?? <>{pre}{num(v, dec)}{unit}</>}</G></div>{sub && <div style={up(t, A(c, subAt, ra + dur))}><G s={42} c={'#e8ecff'} w={700}>{sub}</G></div>}</div>
  </AbsoluteFill>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'rgba(6,8,22,.38)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 27}} night={.15} sun={.6}><AbsoluteFill style={{background: 'rgba(6,8,22,.3)'}}/>{body}</World>; };

// ---- an item tooltip as a fact sheet: name (coloured like a rarity), lines = [{t, at, c}]
const TrTip = ({t, c, sd, name, nc = C.yel, icon = 'block', tint, lines = [], at = 0, w = 1250, clear, night = 0, dusk, x = 0, y = 0, ns = 84, ls = 50, W, sun = .4, over}) => { const a = A(c, at, 0); const k = eo5(seg(t, a, a + .45));
  nc = C[nc] || nc; const body = <Center style={{transform: `translate(${x}px, ${y + (1 - k) * 24}px) scale(1.18)`, opacity: clamp(k * 1.6)}}>{over && <G s={44} c={'#fff'} style={{marginBottom: 20}}>{over}</G>}<Panel w={w} pad={36}><div style={{display: 'flex', gap: 34, alignItems: 'flex-start'}}>
    <Slot s={170}><Ico n={icon} s={110} tint={tint}/></Slot>
    <div style={{flex: 1}}><G s={ns} c={nc} lh={1.05} style={{whiteSpace: 'pre-wrap'}}>{name}</G>
      {lines.map((l, i) => { const la = A(c, l.at, a + .5 + i * .5); return <div key={i} style={{marginTop: i ? 8 : 16, ...up(t, la, .35, 10)}}><G s={l.s ?? ls} c={l.c ? (C[l.c] || l.c) : '#fff'} w={700} style={{whiteSpace: 'pre-wrap'}}>{l.t}</G></div>; })}</div></div></Panel></Center>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'rgba(6,8,22,.34)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 24, ...(W || {})}} night={night} dusk={dusk} sun={sun}>{body}</World>; };

// ---- a boss health bar: name, max, from -> to (steps = [{at, to, dur}]), the number under it
const TrBoss = ({t, c, sd, name, max = 100, from = 0, to, at = 0, runAt, dur = 1.8, steps, unit = '', dec = 0, pre = '', sub, subAt, dead, deadAt, top, night = .85, clear, W, col = '#e23b3b', showMax, y = 0, big}) => { const a = A(c, at, 0); const st = steps || [{at: runAt ?? a + .6, to, dur}]; let v = from;
  for (const s of st) { const sa = A(c, s.at, a + .6); if (t >= sa) v = lerp(v, s.to, eo(seg(t, sa, sa + (s.dur ?? dur)))); }
  const f = clamp(v / max); const bw = 1300; const da = dead ? A(c, deadAt, a + 3) : 1e9;
  const body = <AbsoluteFill>
    <Top t={t} at={a} top={top} y={90} s={58}/>
    {big && <div style={{position: 'absolute', left: 0, top: 250 + y, width: 1920, textAlign: 'center', ...fin(t, a + .2)}}><G s={210} c={'#fff'} style={{display: 'inline-block'}}>{pre}{num(v, dec)}{unit}</G></div>}
    <div style={{position: 'absolute', left: (1920 - bw) / 2, top: 640 + y, width: bw, ...up(t, a, .5)}}>
      <G s={76} style={{textAlign: 'center', marginBottom: 14}}>{name}</G>
      <div style={{height: 96, background: '#1a1420', border: '6px solid #0a0a12', borderRadius: 14, boxShadow: 'inset 0 0 0 3px rgba(255,255,255,.14), 0 14px 40px rgba(0,0,0,.6)', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${f * 100}%`, background: `linear-gradient(180deg, ${col} 0%, ${col} 45%, rgba(0,0,0,.28) 100%), ${col}`, backgroundBlendMode: 'multiply'}}/>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 20, background: 'rgba(255,255,255,.16)'}}/>
        {!big && <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><G s={44}>{pre}{num(v, dec)}{unit}{showMax ? ` / ${num(max, dec)}${unit}` : ''}</G></div>}</div>
      {sub && <div style={{marginTop: 22, display: 'flex', justifyContent: 'center', ...up(t, A(c, subAt, a + 1.2))}}><G s={50} c={'#e8ecff'} w={700}>{sub}</G></div>}</div>
    {dead && t >= da && <><AbsoluteFill style={{background: `rgba(10,0,0,${.45 * seg(t, da, da + .6)})`}}/><div style={{position: 'absolute', left: 0, top: 330, width: 1920, textAlign: 'center', opacity: seg(t, da, da + .7), transform: `scale(${lerp(.9, 1, eo5(seg(t, da, da + .7)))})`}}><G s={120} c={C.red} style={{display: 'inline-block'}}>{dead}</G></div></>}
  </AbsoluteFill>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'rgba(6,8,22,.34)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 27, ...(W || {})}} night={night} sun={.75}>{body}</World>; };

// ---- crafting: ings = [{icon, label, at, tint}] -> out = {icon, label, sub, at}
const TrCraft = ({t, c, sd, ings = [], res: out, at = 0, top = 'Crafting', clear, night = .2, W, s = 150, note, noteAt}) => { const a = A(c, at, 0); const oa = out ? A(c, out.at, a + 1 + ings.length * .7) : 1e9;
  const sc = ings.length + (out ? 1 : 0) >= 4 ? 1.22 : 1.5; const body = <Center style={{gap: 30, transform: `scale(${sc})`}}><div style={up(t, a)}><G s={46} c={C.yel}>{top}</G></div>
    <div style={{display: 'flex', alignItems: 'flex-start', gap: 26}}>
      {ings.map((g, i) => { const ia = A(c, g.at, a + .5 + i * .7); return <React.Fragment key={i}>{i > 0 && <div style={{height: s, display: 'flex', alignItems: 'center', ...fin(t, ia)}}><G s={80}>+</G></div>}
        <div style={{width: Math.max(s + 90, 250), display: 'flex', flexDirection: 'column', alignItems: 'center', ...pop(t, ia, .4)}}><Slot s={s}><Ico n={g.icon} s={s * .62} tint={g.tint}/></Slot><G s={g.ls ?? 40} style={{marginTop: 14, textAlign: 'center', whiteSpace: 'pre-wrap'}}>{g.label}</G></div></React.Fragment>; })}
      {out && <><div style={{height: s, display: 'flex', alignItems: 'center', ...fin(t, oa - .2)}}><G s={90} c={C.yel}>{'>'}</G></div>
        <div style={{width: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', ...pop(t, oa, .5)}}><Slot s={s * 1.25} sel><Ico n={out.icon} s={s * .8} tint={out.tint}/></Slot><G s={out.ls ?? 62} c={C.yel} style={{marginTop: 14, textAlign: 'center', whiteSpace: 'pre-wrap'}}>{out.label}</G>{out.sub && <G s={36} w={700} c={'#e8ecff'} style={{textAlign: 'center', whiteSpace: 'pre-wrap'}}>{out.sub}</G>}</div></>}
    </div>
    {note && <div style={up(t, A(c, noteAt, oa + .8))}><G s={36} c={'#e8ecff'} w={700}>{note}</G></div>}</Center>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'rgba(6,8,22,.38)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 26, ...(W || {})}} night={night} sun={.5}><AbsoluteFill style={{background: 'rgba(6,8,22,.25)'}}/>{body}</World>; };

// ---- the world-creation screen: name and seed typed, size and difficulty options (each can light on a cue), the button pressed
const Opt = ({label, on, hot, w = 230}) => <div style={{width: w, height: 74, boxSizing: 'border-box', borderRadius: 12, background: on ? 'rgba(96,120,235,.98)' : 'rgba(40,52,130,.9)', border: `4px solid ${on ? C.sel : C.slotB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${hot ? 1.08 : 1})`}}><G s={38} c={on ? '#fff' : 'rgba(255,255,255,.55)'}>{label}</G></div>;
const Field = ({label, v, cur, w = 1000}) => <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 20}}><div style={{width: 240, textAlign: 'right'}}><G s={38} c={'rgba(255,255,255,.75)'} w={700}>{label}</G></div><div style={{width: w - 264, height: 82, boxSizing: 'border-box', background: 'rgba(14,18,60,.9)', border: `4px solid ${C.slotB}`, borderRadius: 12, padding: '0 24px', display: 'flex', alignItems: 'center'}}><G s={48}>{v}{cur ? <span style={{color: C.yel}}>|</span> : null}</G></div></div>;
const Create = ({t, c, head = 'New World', name = '', nameAt = .5, nameDur, seed, seedAt, seedDur = .9, sizes, size = 1, modes, press, bar, barLabel = 'Generating world', foot, w = 1240, fields}) => { const nd = nameDur ?? Math.max(.5, name.length * .06); const na = A(c, nameAt, .5); const sa = seed != null ? A(c, seedAt, na + nd + .3) : 0; const pa = press != null ? A(c, press, 0) : 1e9;
  const md = (modes || []).map(m => ({...m, a: m.at != null ? A(c, m.at, 0) : -1})); const curM = md.reduce((mm, m, i) => (m.a >= 0 && t >= m.a) || (m.a < 0 && m.on) ? i : mm, -1);
  return <Panel w={w} pad={40}><G s={56} c={C.yel} style={{textAlign: 'center'}}>{head}</G>
    <Field label="World name" v={typed(name, t, na, nd)} cur={t > na - .3 && t < na + nd + .6 && Math.floor(t * 3) % 2 === 0} w={w - 80}/>
    {seed != null && <Field label="Seed" v={typed(seed, t, sa, seedDur)} cur={t > sa - .2 && t < sa + seedDur + .5 && Math.floor(t * 3) % 2 === 0} w={w - 80}/>}
    {(fields || []).map((f, i) => <Field key={i} label={f.label} v={typed(f.v, t, A(c, f.at, 1 + i), f.dur ?? .8)} w={w - 80}/>)}
    {sizes && <div style={{display: 'flex', gap: 20, justifyContent: 'center', marginTop: 28}}>{sizes.map((s, i) => <Opt key={i} label={s} on={i === size}/>)}</div>}
    {modes && <div style={{display: 'flex', gap: 20, justifyContent: 'center', marginTop: 22}}>{md.map((m, i) => <Opt key={i} label={m.label} w={m.w ?? 250} on={m.a >= 0 ? t >= m.a : !!m.on} hot={i === curM && m.a >= 0 && t < m.a + .5}/>)}</div>}
    {(press != null || bar != null) && <div style={{display: 'flex', justifyContent: 'center', marginTop: 30}}>{bar != null && t >= A(c, bar, 0) ? <div style={{width: w - 200}}><G s={34} w={700} c={'rgba(255,255,255,.85)'} style={{textAlign: 'center', marginBottom: 10}}>{barLabel}</G><div style={{height: 34, background: 'rgba(14,18,60,.9)', border: `4px solid ${C.slotB}`, borderRadius: 10, overflow: 'hidden'}}><div style={{height: '100%', width: `${eio(seg(t, A(c, bar, 0), A(c, bar, 0) + 2.4)) * 100}%`, background: C.green}}/></div></div>
      : <div style={{padding: '14px 70px', borderRadius: 14, background: t >= pa ? '#6fe06a' : 'rgba(96,120,235,.98)', border: `4px solid ${t >= pa ? '#fff' : C.sel}`, transform: `scale(${t >= pa ? lerp(.94, 1, seg(t, pa, pa + .25)) : 1})`}}><G s={46}>Create</G></div>}</div>}
    {foot && <G s={34} w={700} c={'rgba(255,255,255,.8)'} style={{textAlign: 'center', marginTop: 20}}>{foot}</G>}
  </Panel>; };
const TrCreate = ({t, c, sd, at = 0, night = .1, clear, W, dusk, sun = .35, ...p}) => { const a = A(c, at, 0); const k = eo5(seg(t, a, a + .5)); const body = <Center style={{opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 26}px) scale(1.15)`}}><Create t={t} c={c} {...p}/></Center>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'rgba(6,8,22,.34)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 25, ...(W || {})}} night={night} dusk={dusk} sun={sun}>{body}</World>; };

// ---- days passing over the surface: the sun crosses the sky once per day while a count rolls
const TrSky = ({t, c, sd, days = 9, per = .5, at = 0, runAt, to, from = 0, dec = 0, pre = '', unit = '', label, sub, subAt, dayWord = 'Day', W, marks = [], top, s = 230, clear}) => { const a = A(c, at, 0), ra = A(c, runAt, a + .4); const tt = clamp((t - ra) / (days * per)); const dn = Math.min(days, Math.floor(tt * days) + 1); const ph = (tt * days) % 1; const done = tt >= 1;
  const sun = done ? .55 : ph; const night = done ? 0 : clamp(Math.abs(ph - .5) * 3 - .9); const v = to != null ? lerp(from, to, eo(tt)) : null;
  const Wrap = clear ? ({children}) => <AbsoluteFill><AbsoluteFill style={{background: `rgba(6,8,30,${.3 + night * .45})`}}/><AbsoluteFill style={{background: `rgba(255,150,60,${done ? 0 : clamp(1 - Math.abs(ph - .85) * 6) * .22})`}}/><div style={{position: 'absolute', left: 160 + sun * 1600 - 50, top: 300 - Math.sin(sun * Math.PI) * 220, width: 100, height: 100, borderRadius: 22, background: '#ffe76a', boxShadow: '0 0 0 10px rgba(255,231,106,.25), 0 0 120px rgba(255,220,90,.8)', opacity: done ? 0 : 1 - night}}/>{children}</AbsoluteFill> : ({children}) => <World t={t} freeSun W={{surf: 24, ...(W || {})}} night={night * .8} sun={sun} dusk={done ? 0 : clamp(1 - Math.abs(ph - .85) * 6) * .7}>{children}</World>;
  return <Wrap>
    <Top t={t} at={a} top={top} y={50} s={58}/>
    <div style={{position: 'absolute', left: 0, top: 150, width: 1920, textAlign: 'center', ...fin(t, a + .1)}}><G s={84} c={C.yel} style={{display: 'inline-block'}}>{dayWord} {t < ra ? 1 : dn}</G></div>
    {v != null && <div style={{position: 'absolute', left: 0, top: 290, width: 1920, textAlign: 'center', ...fin(t, ra)}}><G s={s} style={{display: 'inline-block'}}>{pre}{num(v, dec)}{unit}</G></div>}
    {label && <div style={{position: 'absolute', left: 0, top: 290 + (v != null ? s * 1.12 : 40), width: 1920, display: 'flex', justifyContent: 'center', ...up(t, a + .3)}}><G s={70}>{label}</G></div>}
    {sub && <div style={{position: 'absolute', left: 0, top: 290 + (v != null ? s * 1.12 : 40) + 96, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, A(c, subAt, ra + days * per))}}><G s={52} c={'#e8ecff'} w={700}>{sub}</G></div>}
  </Wrap>; };

// ---- the game's status text: lines = [{t, c, at, type}] bottom left, typed
const TrChat = ({t, c, sd, lines = [], at = 0, clear, night = .9, W, s = 60, x = 130, bottom = 150, w = 1660, sun = .3, dusk, veil = .25}) => { const a = A(c, at, 0);
  const body = <div style={{position: 'absolute', left: x, bottom, width: w, display: 'flex', flexDirection: 'column', gap: 16}}>{lines.map((l, i) => { const la = A(c, l.at, a + .4 + i * 1.6); if (t < la) return null; const d = l.type ?? Math.max(.5, l.t.length * .035);
    return <div key={i} style={fin(t, la, .15)}><G s={l.s ?? s} c={l.c ? (C[l.c] || l.c) : '#fff'} style={{whiteSpace: 'pre-wrap'}}>{l.type === 0 ? l.t : typed(l.t, t, la, d)}</G></div>; })}</div>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(0deg, rgba(6,8,22,.82) 0%, rgba(6,8,22,.45) 55%, rgba(6,8,22,.12) 100%)`}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 13, ...(W || {})}} night={night} dusk={dusk} sun={sun}><AbsoluteFill style={{background: `rgba(6,8,22,${veil})`}}/>{body}</World>; };

// ---- coin stacks for money: stacks = [{c, n}] rise as the count rolls
const TrCoins = ({t, c, sd, to, from = 0, dec = 0, pre = '$', unit = '', label, sub, at = 0, runAt, dur = 1.6, subAt, stacks, clear, night = .2, W, s = 220, hideNum}) => { const a = A(c, at, 0), ra = A(c, runAt, a + .4); const k = eo(seg(t, ra, ra + dur)); const sk = stacks || [{c: 'copper', n: 5}, {c: 'silver', n: 8}, {c: 'gold', n: 12}, {c: 'plat', n: 7}];
  const body = <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 150, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, a)}}><G s={52}>{label}</G></div>
    {!hideNum && <div style={{position: 'absolute', left: 0, top: 230, width: 1920, textAlign: 'center', ...fin(t, ra - .1, .3)}}><G s={s} c={C.yel} style={{display: 'inline-block'}}>{pre}{num(lerp(from, to, k), dec)}{unit}</G></div>}
    {sub && <div style={{position: 'absolute', left: 0, top: hideNum ? 250 : 230 + s * 1.15, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, A(c, subAt, ra + dur))}}><G s={44} c={'#e8ecff'} w={700}>{sub}</G></div>}
    <div style={{position: 'absolute', left: 0, bottom: 216, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 26}}>{sk.map((st, i) => { const n = Math.round(st.n * k); return <div key={i} style={{display: 'flex', flexDirection: 'column-reverse'}}>{Array.from({length: n}, (_, j) => <div key={j} style={{width: 120, height: 26, marginTop: -6, borderRadius: 8, background: C[st.c], border: '4px solid #16161e', boxShadow: 'inset 0 6px 0 rgba(255,255,255,.35), inset 0 -5px 0 rgba(0,0,0,.2)'}}/>)}</div>; })}</div>
  </AbsoluteFill>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: 'rgba(6,8,22,.34)'}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 27, flat: 1, ...(W || {})}} night={night} sun={.6}>{body}</World>; };

// ---- a wooden house built tile by tile on the surface; windows light one by one (wins = number, winAt = when the first lights, winPer between them)
const TrHouse = ({t, c, sd, at = 0, wide = 17, floors = 2, wins = 1, winAt, winPer = .25, label, sub, labAt, subAt, night = .85, top, build = 1.6, T = 40, big, bigAt, W: w0}) => { const a = A(c, at, 0); const W = {...DEF, surf: 19, flat: 1, ...(w0 || {})}; const gx = 24 - Math.floor(wide / 2), gy = W.surf; const fh = 5; const hh = floors * fh + 1; const total = wide * (hh + 2); const k = eo(seg(t, a + .1, a + build));
  const wa = A(c, winAt, a + build + .2); const perF = Math.ceil(wins / floors); const wsp = Math.max(2, Math.floor((wide - 2) / perF));
  const winAtXY = (x, y) => { const rx = x - gx - 1, ry = gy - 1 - y; const f = Math.floor(ry / fh), yy = ry % fh; if (f < 0 || f >= floors || yy < 2 || yy > 3) return -1; const j = Math.floor(rx / wsp); if (rx < 0 || rx % wsp !== Math.floor(wsp / 2) - 1 && rx % wsp !== Math.floor(wsp / 2)) return -1; const idx = f * perF + j; return j < perF && idx < wins ? idx : -1; };
  const ext = (x, y) => { const rx = x - gx, ry = gy - 1 - y; if (rx < -1 || rx > wide || ry < 0 || ry > hh + 1) return undefined; const order = (ry * wide + rx + 1) / total; if (order > k) return undefined;
    if (ry === hh || ry === hh + 1) return (rx >= -1 + (ry - hh) && rx <= wide - (ry - hh)) ? '#7a3f2a' : undefined; if (rx < 0 || rx >= wide) return undefined;
    const wi = winAtXY(x, y); if (wi >= 0) return t >= wa + wi * winPer ? '#ffd76a' : '#26233a';
    if (rx === 0 || rx === wide - 1 || ry % fh === 0) return 'wood'; return '#6b4a35'; };
  const lit = Math.max(0, Math.min(wins, Math.floor((t - wa) / winPer) + 1));
  return <World t={t} W={W} T={T} night={night} sun={.78} ext={ext}>
    {t >= wa && <Glow x={24 * T} y={(gy - hh / 2) * T} r={520} o={.3}/>}
    <Top t={t} at={a} top={top} y={56} s={58}/>
    {big != null && <div style={{position: 'absolute', left: 0, top: 120, width: 1920, textAlign: 'center', ...fin(t, wa - .1)}}><G s={150} c={C.yel} style={{display: 'inline-block'}}>{typeof big === 'number' ? Math.min(big, lit) : big}</G></div>}
    <div style={{position: 'absolute', left: 0, top: (gy + 2) * T + 10, width: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{label && <div style={up(t, A(c, labAt, a + .4))}><G s={84}>{label}</G></div>}{sub && <div style={up(t, A(c, subAt, a + .9))}><G s={50} c={'#e8ecff'} w={700}>{sub}</G></div>}</div>
  </World>; };

// ---- three world maps, each generated from its own seed; a new roll on every cue in `rolls`
const MapSvg = ({seed, w = 150, h = 60, px = 3.4}) => { const W = {...DEF, seed, surf: 14, dirt: 3, cav: 30, under: 50}; const P = {};
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const m = mat(x * 1.3, y, W); if (!m) continue; P[m] = (P[m] || '') + `M${x} ${y}h1v1h-1z`; }
  return <svg width={w * px} height={h * px} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{display: 'block', background: 'linear-gradient(180deg,#3f93ea,#b9e2ff 30%)'}}>{Object.entries(P).map(([m, d]) => <path key={m} d={d} fill={WALL[m] || C[m]}/>)}</svg>; };
const TrMaps = ({t, c, sd, at = 0, rolls = [], seeds = [11, 47, 83], top, label, labAt, sub, subAt, n = 3, clear}) => { const a = A(c, at, 0); const r = rolls.reduce((m, x) => t >= A(c, x, 0) ? m + 1 : m, 0); const Wrap = clear ? AbsoluteFill : ({children}) => <World t={t} W={{surf: 27}} night={.3} sun={.6}>{children}</World>;
  return <Wrap><AbsoluteFill style={{background: 'rgba(6,8,22,.34)'}}/>
    <Top t={t} at={a} top={top} y={84} s={58}/>
    <div style={{position: 'absolute', left: 0, top: 250, width: 1920, display: 'flex', justifyContent: 'center', gap: 40}}>{Array.from({length: n}, (_, i) => { const sd0 = seeds[i] + r * 17; const ia = a + .3 + i * .35;
      return <div key={i + '_' + r} style={pop(t, r ? A(c, rolls[r - 1], 0) + i * .1 : ia, .4)}><Panel pad={14}><MapSvg seed={sd0}/></Panel><G s={36} w={700} style={{textAlign: 'center', marginTop: 12}}>Seed {String(Math.floor(rnd(sd0 * 3.3) * 9e9)).padStart(10, '1')}</G></div>; })}</div>
    <div style={{position: 'absolute', left: 0, top: 640, width: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{label && <div style={up(t, A(c, labAt, a + 1.2))}><G s={76}>{label}</G></div>}{sub && <div style={up(t, A(c, subAt, a + 2))}><G s={44} c={'#e8ecff'} w={700}>{sub}</G></div>}</div>
  </Wrap>; };

// ---- the red line in the middle of the screen
const TrSlain = ({t, c, sd, text, sub, at = 0, subAt, night = .95, clear, col: col0 = C.red, s = 130, W, veil = .45, lead}) => { const col = C[col0] || col0; const a = A(c, at, .2); const body = <Center>{lead && <div style={{position: 'absolute', left: 0, top: 200, width: 1920, display: 'flex', justifyContent: 'center', ...up(t, .25)}}><G s={58} c={C.yel}>{lead}</G></div>}<div style={{opacity: seg(t, a, a + .8), transform: `scale(${lerp(.9, 1, eo5(seg(t, a, a + .8)))})`}}><G s={s} c={col} style={{textAlign: 'center', whiteSpace: 'pre-wrap', maxWidth: 1700}}>{text}</G></div>{sub && <div style={{marginTop: 26, ...up(t, A(c, subAt, a + 1.2))}}><G s={48} w={700} style={{textAlign: 'center', whiteSpace: 'pre-wrap'}}>{sub}</G></div>}</Center>;
  return clear ? <AbsoluteFill><AbsoluteFill style={{background: `rgba(10,2,4,${veil + .15})`}}/>{body}</AbsoluteFill> : <World t={t} W={{surf: 20, ...(W || {})}} night={night} sun={.2}><AbsoluteFill style={{background: `rgba(10,2,4,${veil * seg(t, a, a + .8)})`}}/>{body}</World>; };

export const TRK = {tr_dig: TrDig, tr_mine: TrMine, tr_ore: TrOre, tr_hearts: TrHearts, tr_hotbar: TrHotbar, tr_inv: TrInv, tr_tip: TrTip, tr_boss: TrBoss, tr_craft: TrCraft, tr_create: TrCreate, tr_sky: TrSky, tr_chat: TrChat, tr_coins: TrCoins, tr_house: TrHouse, tr_maps: TrMaps, tr_slain: TrSlain};

// ---- the chapter card: the world-creation screen. The chapter's title is the world's name, its question is the seed, then the world is generated.
export const TrChapter = ({t, n, title, q, seed = 1, photo, vid}) => { const nd = Math.max(.6, title.length * .07); const qa = 1.0 + nd + .4; const qd = Math.max(.9, q.length * .035); const pa = qa + qd + .5;
  const Wrap = photo ? ({children}) => <AbsoluteFill style={{background: '#000'}}>{vid ? <OffthreadVideo muted src={staticFile(`a/vid/${vid.src}.mp4`)} startFrom={Math.round(vid.from * 30)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}}/> : <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${lerp(1.0, 1.07, clamp(t / 9))})`}}/>}{children}</AbsoluteFill> : ({children}) => <World t={t} W={{surf: 25, seed: seed + n * 2.3}} night={clamp(.75 - t * .08)} dusk={clamp(t * .1)} sun={.08 + t * .02}>{children}</World>;
  return <Wrap>
    <AbsoluteFill style={{background: 'rgba(6,8,22,.36)'}}/>
    <Center style={{transform: 'translateY(-10px) scale(1.12)'}}><div style={fin(t, .3, .5)}><G s={40} c={C.pink} style={{letterSpacing: 6, marginBottom: 18}}>CHAPTER {n}</G></div>
      <div style={{opacity: seg(t, .2, .7)}}><Create t={t} c={{}} head="New World" name={title} nameAt={1.0} nameDur={nd} seed={q} seedAt={qa} seedDur={qd} w={Math.max(1240, 420 + Math.max(title.length * 30, q.length * 27))} press={pa} bar={pa + .35} barLabel={`Generating chapter ${n}`}/></div></Center>
  </Wrap>; };
