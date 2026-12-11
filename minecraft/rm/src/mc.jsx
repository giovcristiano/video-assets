// mc.jsx: the Minecraft film's own devices. Everything here is drawn for the video in the game's visual language (light grey bevelled panels,
// dark inset slots, white pixel type with a hard grey shadow, 16 x 16 block faces) as original designs: the block textures are generated from noise
// (h1/tex.py), the icons are drawn here on a 16 x 16 grid, and no character, mob or animal is drawn.
// The interface devices sit over Mojang's own published footage and pictures (the board puts the picture behind); mc_world and mc_dig draw their own blocks.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const PX = "PXD, 'Pixelify Sans'", MONO = 'VT323';
export const M = {panel: '#c6c6c6', hi: '#ffffff', lo: '#555555', edge: '#000000', slot: '#8b8b8b', slotHi: '#ffffff', slotLo: '#373737', ink: '#3f3f3f',
  yellow: '#ffff55', gold: '#ffaa00', green: '#55ff55', xp: '#80ff20', red: '#ff5555', aqua: '#55ffff', grey: '#aaaaaa', purple: '#ff55ff', dark: 'rgba(0,0,0,.62)'};
// white pixel type with the hard drop shadow of the game's interface (in Pixelify Sans, not the game's own face)
export const Tx = ({children, s = 40, c = '#fff', w = 500, sh = true, style}) => <div style={{fontFamily: PX, fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0', fontWeight: w, fontSize: s, color: c, lineHeight: 1.18, whiteSpace: 'pre-line',
  textShadow: sh ? `${Math.max(3, s * .085)}px ${Math.max(3, s * .085)}px 0 ${shade(c)}` : 'none', ...style}}>{children}</div>;
const shade = c => { if (!c.startsWith('#') || c.length !== 7) return '#3f3f3f'; const n = parseInt(c.slice(1), 16); return `rgb(${(n >> 16) / 4 | 0},${((n >> 8) & 255) / 4 | 0},${(n & 255) / 4 | 0})`; };
const Ink = ({children, s = 36, c = M.ink, w = 500, style}) => <Tx s={s} c={c} w={w} sh={false} style={style}>{children}</Tx>;
const pop = (t, at, d = .22) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : 1, transform: `scale(${lerp(.8, 1, k)})`}; };
const slide = (t, at, dx = -60, d = .3, dy = 0) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : 1, transform: `translate(${(1 - k) * dx}px, ${(1 - k) * dy}px)`}; };
const fmt = (v, dec = 0) => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
const roll = (t, at, dur, to, from = 0, dec = 0) => fmt(lerp(from, to, eo(seg(t, at, at + dur))), dec);
const typed = (s, t, at, d) => { s = String(s); const n = Math.floor(clamp((t - at) / Math.max(.05, d)) * s.length); return [s.slice(0, n), s.slice(n)]; };
const Typed = ({s, t, at, d}) => { const [a, b] = typed(s, t, at, d); return <>{a}<span style={{opacity: 0}}>{b}</span></>; };
// the grey bevelled panel of the game's menus, drawn as boxes (original), and the dark inset slot
export const Panel = ({x, y, w, h, children, style, pad = 26, tone = M.panel}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: tone,
  boxShadow: `0 0 0 5px ${M.edge}, inset 6px 6px 0 ${M.hi}, inset -6px -6px 0 ${M.lo}, -12px 14px 0 rgba(0,0,0,.35)`, padding: pad, ...style}}>{children}</div>;
export const Slot = ({s = 96, children, style, hl}) => <div style={{width: s, height: s, boxSizing: 'border-box', background: hl ? '#c5c5c5' : M.slot, boxShadow: `inset 4px 4px 0 ${M.slotLo}, inset -4px -4px 0 ${M.slotHi}`,
  display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flex: 'none', ...style}}>{children}</div>;
const Btn = ({w = 600, h = 80, children, hot, style}) => <div style={{width: w, height: h, boxSizing: 'border-box', background: hot ? '#7e88c8' : '#727272', boxShadow: `0 0 0 4px ${hot ? '#fff' : '#000'}, inset 4px 4px 0 ${hot ? '#bcc4f4' : '#aaaaaa'}, inset -4px -6px 0 ${hot ? '#3c4580' : '#3a3a3a'}`,
  display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}><Tx s={h * .44} c={hot ? M.yellow : '#e0e0e0'}>{children}</Tx></div>;
// ---- block faces: one generated 16 x 16 texture, scaled without smoothing
export const Face = ({tex, s = 96, style, b = 1}) => <div style={{width: s, height: s, backgroundImage: `url(${staticFile(`a/tex/${tex}.png`)})`, backgroundSize: '100% 100%', imageRendering: 'pixelated', filter: b !== 1 ? `brightness(${b})` : undefined, ...style}}/>;
const TOPS = {grass: ['grass_top', 'grass_side', 'dirt'], log: ['log', 'log', 'log']};
const faces = tex => TOPS[tex] || [tex, tex, tex];
// a small isometric block for slots and icons (three faces, lit from the top left)
export const Cube = ({tex = 'grass', s = 80, style}) => { const [tp, sd] = faces(tex); const h = s * .5;
  return <div style={{width: s, height: s, position: 'relative', ...style}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: s, height: s, perspective: 'none'}}>
      <div style={{position: 'absolute', left: s * .5 - h * .707, top: s * .02, width: h * 1.414, height: h * 1.414, transform: 'scaleY(.58) rotate(45deg)', transformOrigin: '50% 50%'}}><Face tex={tp} s={h * 1.414}/></div>
      <div style={{position: 'absolute', left: s * .5 - h, top: s * .3, width: h, height: h * 1.15, transform: 'skewY(30deg)', transformOrigin: '100% 0'}}><Face tex={sd} s={h} style={{height: h * 1.15}} b={.78}/></div>
      <div style={{position: 'absolute', left: s * .5, top: s * .3, width: h, height: h * 1.15, transform: 'skewY(-30deg)', transformOrigin: '0 0'}}><Face tex={sd} s={h} style={{height: h * 1.15}} b={.6}/></div>
    </div></div>; };
// ---- small original pixel icons on a 16 x 16 grid: [x, y, w, h, colour]
const o = '#1c1c1c', wd = '#8a6236', wdD = '#5c3f1f', ir = '#d8d8d8', irD = '#9a9a9a', dm = '#4de8f0', dmD = '#1aa5b0';
const IC = {
  pick: [[3, 12, 2, 2, wdD], [5, 10, 2, 2, wd], [7, 8, 2, 2, wd], [9, 6, 2, 2, wd], [4, 2, 9, 2, dm], [3, 3, 2, 2, dmD], [12, 3, 2, 7, dm], [11, 4, 2, 2, dmD], [12, 9, 2, 2, dmD]],
  sword: [[2, 12, 2, 2, wdD], [3, 11, 2, 2, wd], [2, 9, 6, 2, '#3a3a3a'], [5, 8, 2, 2, '#3a3a3a'], [6, 7, 2, 2, ir], [8, 5, 2, 2, ir], [10, 3, 2, 2, ir], [12, 1, 2, 2, '#fff'], [7, 8, 2, 1, irD], [9, 6, 2, 1, irD]],
  diamond: [[6, 2, 4, 2, dm], [4, 4, 8, 2, dm], [2, 6, 12, 2, dm], [4, 8, 8, 2, dmD], [6, 10, 4, 2, dmD], [7, 12, 2, 2, dmD], [6, 3, 2, 3, '#c8fcff'], [3, 6, 2, 1, '#c8fcff']],
  emerald: [[6, 1, 4, 2, '#41e06a'], [4, 3, 8, 3, '#41e06a'], [4, 6, 8, 5, '#17a844'], [6, 11, 4, 3, '#0f7a31'], [6, 3, 2, 4, '#b4ffc8'], [9, 7, 2, 3, '#0f7a31']],
  gold: [[2, 7, 12, 5, '#f2c12a'], [3, 5, 10, 2, '#ffe27a'], [2, 11, 12, 1, '#a87810'], [4, 6, 4, 1, '#fff6c0'], [12, 7, 2, 4, '#c89412']],
  apple: [[4, 5, 8, 8, '#d81e1e'], [3, 6, 10, 6, '#d81e1e'], [5, 13, 6, 1, '#a01212'], [5, 6, 2, 2, '#ff7a7a'], [7, 2, 2, 3, wdD], [9, 2, 3, 2, '#3fae2a']],
  heart: [[2, 3, 5, 5, '#e02020'], [9, 3, 5, 5, '#e02020'], [2, 5, 12, 4, '#e02020'], [4, 9, 8, 2, '#e02020'], [6, 11, 4, 2, '#e02020'], [7, 13, 2, 1, '#e02020'], [3, 4, 2, 2, '#ff9a9a']],
  heartE: [[2, 3, 5, 5, '#3a1010'], [9, 3, 5, 5, '#3a1010'], [2, 5, 12, 4, '#3a1010'], [4, 9, 8, 2, '#3a1010'], [6, 11, 4, 2, '#3a1010'], [7, 13, 2, 1, '#3a1010']],
  book: [[3, 2, 10, 12, '#7a3b1a'], [4, 3, 8, 10, '#a0522d'], [11, 2, 2, 12, '#f2ead0'], [6, 6, 4, 1, '#f2c12a'], [3, 13, 10, 1, '#4a2210']],
  quill: [[3, 3, 9, 11, '#f2ead0'], [3, 3, 9, 1, '#7a3b1a'], [5, 6, 5, 1, '#888'], [5, 8, 5, 1, '#888'], [5, 10, 4, 1, '#888'], [11, 1, 2, 2, '#fff'], [10, 3, 2, 2, '#ddd'], [9, 5, 2, 2, '#222']],
  map: [[2, 2, 12, 12, '#e8d9a8'], [2, 2, 12, 1, '#9c7a40'], [2, 13, 12, 1, '#9c7a40'], [2, 2, 1, 12, '#9c7a40'], [13, 2, 1, 12, '#9c7a40'], [4, 4, 4, 3, '#5aa04a'], [8, 8, 4, 3, '#5aa04a'], [9, 4, 3, 2, '#4a7ad8'], [5, 9, 2, 2, '#c84a2a']],
  dust: [[5, 6, 2, 2, '#e01b1b'], [8, 4, 2, 2, '#ff3a2a'], [9, 8, 3, 2, '#b01010'], [4, 10, 2, 2, '#e01b1b'], [7, 10, 2, 2, '#ff5a4a'], [11, 11, 2, 2, '#b01010']],
  clock: [[4, 2, 8, 12, '#f2c12a'], [2, 4, 12, 8, '#f2c12a'], [4, 3, 8, 10, '#3c6fd8'], [3, 5, 10, 6, '#3c6fd8'], [4, 8, 8, 5, '#2b8a2b'], [7, 4, 2, 5, '#fff'], [12, 4, 1, 8, '#a87810']],
  compass: [[4, 2, 8, 12, irD], [2, 4, 12, 8, irD], [4, 3, 8, 10, '#e8e8e8'], [3, 5, 10, 6, '#e8e8e8'], [7, 4, 2, 4, '#e02020'], [7, 8, 2, 4, '#555']],
  torch: [[7, 6, 2, 9, wd], [6, 3, 4, 3, '#ffb020'], [7, 2, 2, 2, '#fff2a0'], [7, 5, 2, 1, '#ff7010']],
  chest: [[2, 4, 12, 10, '#a06a2a'], [2, 4, 12, 4, '#c08438'], [2, 8, 12, 1, o], [7, 7, 2, 3, '#d8d8d8'], [2, 4, 1, 10, '#5c3f1f'], [13, 4, 1, 10, '#5c3f1f'], [2, 13, 12, 1, '#5c3f1f']],
  bread: [[2, 7, 12, 5, '#c8862a'], [3, 6, 10, 1, '#e0a040'], [4, 8, 2, 1, '#f0c070'], [8, 8, 2, 1, '#f0c070'], [2, 11, 12, 1, '#8a5a1a']],
  cake: [[2, 6, 12, 8, '#f2ead0'], [2, 6, 12, 2, '#fff'], [4, 4, 2, 2, '#e02020'], [9, 4, 2, 2, '#e02020'], [2, 11, 12, 3, '#a0522d']],
  tnt: [[2, 2, 12, 12, '#d83a2a'], [2, 6, 12, 4, '#f2ead0'], [4, 7, 8, 2, '#222'], [7, 0, 2, 2, '#888']],
  brick: [[1, 7, 14, 7, '#d8201a'], [1, 13, 14, 1, '#8a1410'], [2, 4, 3, 3, '#e8362c'], [6, 4, 3, 3, '#e8362c'], [10, 4, 3, 3, '#e8362c'], [2, 4, 3, 1, '#ff6a5a'], [6, 4, 3, 1, '#ff6a5a'], [10, 4, 3, 1, '#ff6a5a']],
  pc: [[1, 2, 14, 9, o], [2, 3, 12, 7, '#55ccff'], [6, 11, 4, 2, o], [4, 13, 8, 1, o], [3, 4, 4, 1, '#fff']],
  phone: [[5, 1, 6, 14, o], [6, 3, 4, 9, '#55ccff'], [7, 13, 2, 1, '#aaa']],
  pad: [[1, 5, 14, 7, '#e6e6e6'], [2, 4, 4, 1, '#e6e6e6'], [10, 4, 4, 1, '#e6e6e6'], [1, 11, 3, 2, '#e6e6e6'], [12, 11, 3, 2, '#e6e6e6'], [3, 7, 3, 1, '#444'], [4, 6, 1, 3, '#444'], [11, 6, 1, 1, '#e02020'], [12, 8, 1, 1, '#2bb52b'], [10, 8, 1, 1, '#3c6fd8']],
  globe: [[4, 2, 8, 12, '#3c6fd8'], [2, 4, 12, 8, '#3c6fd8'], [5, 4, 3, 3, '#3fae2a'], [9, 7, 3, 4, '#3fae2a'], [4, 9, 2, 2, '#3fae2a']],
  coin: [[4, 2, 8, 12, '#a87810'], [2, 4, 12, 8, '#a87810'], [4, 3, 8, 10, '#f2c12a'], [3, 5, 10, 6, '#f2c12a'], [6, 4, 4, 8, '#ffe27a'], [7, 5, 2, 6, '#a87810']],
  money: [[1, 4, 14, 8, '#3c9a3c'], [2, 5, 12, 6, '#8fd88f'], [6, 6, 4, 4, '#3c9a3c'], [7, 7, 2, 2, '#c8f0c8'], [1, 4, 14, 1, '#256a25'], [1, 11, 14, 1, '#256a25']],
  door: [[4, 1, 8, 14, '#a06a2a'], [5, 2, 3, 4, '#c08438'], [9, 2, 2, 4, '#c08438'], [5, 8, 6, 6, '#8a5a1a'], [10, 8, 1, 2, '#ddd']],
  check: [[1, 8, 3, 3, '#2bd42b'], [3, 10, 3, 3, '#2bd42b'], [5, 12, 3, 3, '#2bd42b'], [7, 10, 3, 3, '#2bd42b'], [9, 8, 3, 3, '#2bd42b'], [11, 6, 3, 3, '#2bd42b'], [12, 4, 3, 3, '#2bd42b']],
  cross: [[2, 2, 3, 3, '#e02020'], [5, 5, 3, 3, '#e02020'], [7, 7, 2, 2, '#e02020'], [9, 9, 3, 3, '#e02020'], [11, 11, 3, 3, '#e02020'], [11, 2, 3, 3, '#e02020'], [8, 5, 3, 3, '#e02020'], [5, 8, 3, 3, '#e02020'], [2, 11, 3, 3, '#e02020']],
  star: [[7, 1, 2, 14, '#f2c12a'], [1, 6, 14, 3, '#f2c12a'], [4, 4, 8, 8, '#f2c12a'], [3, 11, 3, 3, '#f2c12a'], [10, 11, 3, 3, '#f2c12a'], [6, 5, 2, 3, '#fff6c0']],
  note: [[6, 2, 7, 2, '#222'], [6, 2, 2, 10, '#222'], [11, 2, 2, 8, '#222'], [3, 10, 5, 4, '#222'], [8, 8, 5, 4, '#222']],
  disc: [[4, 2, 8, 12, '#222'], [2, 4, 12, 8, '#222'], [6, 6, 4, 4, '#3fae2a'], [7, 7, 2, 2, '#111'], [4, 4, 2, 2, '#555']],
  film: [[1, 3, 14, 10, '#333'], [3, 5, 10, 6, '#7ab8e8'], [1, 3, 1, 1, '#aaa'], [1, 6, 1, 1, '#aaa'], [1, 9, 1, 1, '#aaa'], [14, 3, 1, 1, '#aaa'], [14, 6, 1, 1, '#aaa'], [14, 9, 1, 1, '#aaa']],
  person: [[6, 2, 4, 4, '#c8a07a'], [4, 7, 8, 5, '#4a6ad0'], [5, 12, 2, 3, '#3a3a6a'], [9, 12, 2, 3, '#3a3a6a']],
  bed: [[1, 8, 14, 4, '#d82a2a'], [1, 8, 4, 4, '#f2ead0'], [1, 12, 2, 3, wd], [13, 12, 2, 3, wd]],
  flag: [[3, 2, 1, 13, '#222'], [4, 2, 8, 5, '#e02020'], [4, 3, 3, 2, '#ff9a9a']],
  potion: [[6, 1, 4, 2, '#a0522d'], [7, 3, 2, 3, '#ddd'], [4, 6, 8, 8, '#ddd'], [5, 8, 6, 5, '#ff55ff'], [6, 9, 2, 2, '#ffc0ff']],
  lamp: [[3, 3, 10, 10, '#f6d27a'], [3, 3, 10, 1, '#5a3a1a'], [3, 12, 10, 1, '#5a3a1a'], [3, 3, 1, 10, '#5a3a1a'], [12, 3, 1, 10, '#5a3a1a'], [6, 6, 4, 4, '#fff2c0']],
  bucket: [[3, 5, 10, 2, irD], [4, 7, 8, 7, ir], [5, 13, 6, 1, irD], [4, 7, 8, 2, '#3c6fd8'], [2, 3, 1, 3, irD], [13, 3, 1, 3, irD], [3, 2, 10, 1, irD]],
  hammer: [[3, 12, 2, 2, wd], [5, 10, 2, 2, wd], [7, 8, 2, 2, wd], [8, 3, 6, 4, irD], [9, 4, 4, 2, ir]],
  crown: [[2, 6, 12, 7, '#f2c12a'], [2, 3, 2, 3, '#f2c12a'], [7, 2, 2, 4, '#f2c12a'], [12, 3, 2, 3, '#f2c12a'], [4, 8, 2, 2, '#e02020'], [10, 8, 2, 2, '#3c6fd8'], [7, 8, 2, 2, '#2bd42b']],
  key: [[2, 5, 5, 5, '#f2c12a'], [3, 6, 3, 3, '#1c1c1c'], [7, 7, 7, 2, '#f2c12a'], [11, 9, 1, 2, '#f2c12a'], [13, 9, 1, 3, '#f2c12a']],
};
export const Ic = ({n, s = 64, style}) => { const r = IC[n]; if (!r) return <Cube tex={n} s={s} style={style}/>;
  return <svg width={s} height={s} viewBox="0 0 16 16" shapeRendering="crispEdges" style={{flex: 'none', filter: 'drop-shadow(3px 3px 0 rgba(0,0,0,.35))', ...style}}>{r.map(([x, y, w, h, c], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={c}/>)}</svg>; };
const Thing = ({i, s}) => i == null ? null : <Ic n={i} s={s}/>;
const Count = ({n, s}) => n == null ? null : <div style={{position: 'absolute', right: s * .06, bottom: s * .0}}><Tx s={s * .34} w={600}>{n}</Tx></div>;
const Title = ({children, s = 46, c = M.ink}) => <Ink s={s} c={c} w={600} style={{marginBottom: 18}}>{children}</Ink>;
const at0 = (c, v) => A(c, v, 0);

// 1. crafting grid: up to nine ingredients appear in the 3 x 3 grid on their cues, the arrow fills, the result lands in the output slot
const McCraft = ({t, c, title = 'Crafting', items: it0 = [], res, x: x0, y = 300, s = 150, lab = true, foot, footAt}) => { const ra = res ? A(c, res.at) : 99; const gap = 16;
  const items = [...it0].sort((p, q) => (p.slot ?? it0.indexOf(p)) - (q.slot ?? it0.indexOf(q))).map((q, j) => ({...q, slot: j})); const NI = Math.max(1, items.length); const G = NI * s + (NI - 1) * gap;
  const W = G + 1.3 * s + 260, H = s * 1.3 + 190 + (foot ? 80 : 0); const x = x0 ?? Math.max(60, (1920 - W - (res && res.label ? 560 : 0)) / 2);
  return <><Panel x={x} y={y} w={W} h={H} pad={34}>
    <Title>{title}</Title>
    <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
      <div style={{display: 'flex', gap}}>{items.map((it, k) => { const ia = A(c, it.at);
        return <Slot key={k} s={s}><div style={t >= ia ? pop(t, ia) : {opacity: .28}}><Thing i={it.icon} s={s * .72}/></div>{it.n && t >= ia && <Count n={it.n} s={s}/>}</Slot>; })}</div>
      <svg width={110} height={80} viewBox="0 0 22 16" shapeRendering="crispEdges">{[[0, 6, 14, 4], [14, 2, 2, 12], [16, 4, 2, 8], [18, 6, 2, 4]].map(([a, b, w, h], k) => <rect key={k} x={a} y={b} width={w} height={h} fill="#8b8b8b"/>)}
        <clipPath id="ar"><rect x={0} y={0} width={22 * eo(seg(t, ra - .7, ra - .05))} height={16}/></clipPath>
        <g clipPath="url(#ar)">{[[0, 6, 14, 4], [14, 2, 2, 12], [16, 4, 2, 8], [18, 6, 2, 4]].map(([a, b, w, h], k) => <rect key={k} x={a} y={b} width={w} height={h} fill="#fff"/>)}</g></svg>
      <Slot s={s * 1.3}>{res && <div style={t >= ra ? pop(t, ra, .3) : {opacity: .28}}><Thing i={res.icon} s={s * .95}/></div>}{res && res.n && t >= ra && <Count n={res.n} s={s * 1.3}/>}</Slot>
    </div>
    {foot && <div style={{marginTop: 26, ...slide(t, A(c, footAt, ra + .3), 0, .3, 14)}}><Ink s={40}>{foot}</Ink></div>}
  </Panel>
  {lab && items.map((it, k) => { const ia = A(c, it.at); const kk = k; const cx = x + 34 + kk * (s + gap) + s / 2, cy = y + 34 + 64;
    const last = items.reduce((b, q, j) => t >= A(c, q.at) && (b < 0 || A(c, q.at) >= A(c, items[b].at)) ? j : b, -1);   // one tooltip at a time, as in the game: the newest item's
    return it.label && t >= ia && k === last && t < ra - .1 ? <div key={k} style={{position: 'absolute', left: cx - s * .3, top: y + H + 14, display: 'flex', ...slide(t, ia + .05, 0, .25, 10)}}><div style={{background: 'rgba(16,0,16,.94)', boxShadow: 'inset 0 0 0 4px #2a0a5a', padding: '6px 16px'}}><Tx s={30} c={it.c || '#fff'}>{it.label}</Tx></div></div> : null; })}
  {res && res.label && t >= ra && <div style={{position: 'absolute', left: x + W + 40, top: y + H / 2 - 80, ...slide(t, ra + .2, -40, .3)}}><Tx s={64} w={700} c={res.c || M.yellow}>{res.label}</Tx>{res.sub && <Tx s={36} c="#eee" style={{marginTop: 10}}>{res.sub}</Tx>}</div>}
  </>; };

// 2. hotbar: nine slots at the foot of the frame; items arrive on cues, the selector moves to each and its name shows above, as in the game
const McHotbar = ({t, c, items = [], hearts, xp, s = 132, label, sub, labelAt}) => { const NS = Math.max(items.length, 1); const W = NS * s; const X = (1920 - W) / 2, Y = 1080 - s - 70;
  const cur = items.reduce((a, it, k) => t >= A(c, it.at) ? k : a, -1); const it = items[cur];
  return <>
    {label && <div style={{position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', ...slide(t, A(c, labelAt, 0), 0, .35, -16)}}><Tx s={86} w={700}>{label}</Tx>{sub && <Tx s={40} c="#e8e8e8" style={{marginTop: 12}}>{sub}</Tx>}</div>}
    {it && <div key={cur} style={{position: 'absolute', left: 0, right: 0, top: Y - (hearts != null || xp != null ? 150 : 96), display: 'flex', justifyContent: 'center', opacity: clamp(1.6 - (t - A(c, it.at)) / 6) }}><Tx s={50} c={it.c || '#fff'}>{it.label}</Tx></div>}
    {hearts != null && <div style={{position: 'absolute', left: (1920 - 520) / 2, top: Y - 74, display: 'flex', gap: 4}}>{Array.from({length: 10}).map((_, k) => { const hv = typeof hearts === 'number' ? hearts : lerp(hearts.from, hearts.to, eo(seg(t, A(c, hearts.at), A(c, hearts.at) + (hearts.dur || 1.5))));
      return <Ic key={k} n={k < Math.round(hv) ? 'heart' : 'heartE'} s={48} style={{transform: `translateY(${hv < 4 ? Math.sin(t * 30 + k) * 3 : 0}px)`}}/>; })}</div>}
    {xp != null && <div style={{position: 'absolute', left: X, top: Y - 26, width: W, height: 16, background: '#1a1a1a', boxShadow: '0 0 0 3px #000'}}><div style={{width: `${100 * (typeof xp === 'number' ? xp : lerp(xp.from || 0, xp.to, eo(seg(t, A(c, xp.at), A(c, xp.at) + (xp.dur || 1.5)))))}%`, height: '100%', background: M.xp}}/></div>}
    <div style={{position: 'absolute', left: X, top: Y, display: 'flex', boxShadow: '0 0 0 5px #000, -10px 12px 0 rgba(0,0,0,.35)', background: 'rgba(40,40,40,.85)'}}>{Array.from({length: NS}).map((_, k) => { const q = items[k]; const qa = q ? A(c, q.at) : 99;
      return <div key={k} style={{width: s, height: s, boxSizing: 'border-box', boxShadow: 'inset 0 0 0 4px #6a6a6a, inset 0 0 0 7px #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        {q && <div style={t >= qa ? pop(t, qa) : {opacity: .28}}><Thing i={q.icon} s={s * .66}/></div>}{q && q.n && t >= qa && <Count n={q.n} s={s}/>}</div>; })}
      {cur >= 0 && <div style={{position: 'absolute', left: cur * s - 8, top: -8, width: s + 16, height: s + 16, boxSizing: 'border-box', boxShadow: 'inset 0 0 0 7px #fff, 0 0 0 4px #000'}}/>}
    </div></>; };

// 3. toasts: the game's notice cards sliding in at the top right, one per cue (title in yellow, a line in white)
const McToast = ({t, c, items = [], big}) => <>{items.map((it, k) => { const ia = A(c, it.at); if (t < ia) return null; const k2 = eo5(seg(t, ia, ia + .35)); const W = big ? 1000 : 820, H = big ? 190 : 150;
  return <div key={k} style={{position: 'absolute', right: 70 - (1 - k2) * (W + 80), top: 70 + k * (H + 28), width: W, height: H, boxSizing: 'border-box', background: '#212121', boxShadow: `0 0 0 5px #000, inset 0 0 0 5px ${it.edge || '#5a5a5a'}, inset 0 0 0 9px #111, -10px 12px 0 rgba(0,0,0,.35)`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px'}}>
    <Ic n={it.icon || 'star'} s={big ? 110 : 88}/><div><Tx s={big ? 46 : 38} c={it.tc || M.yellow}>{it.title || 'Advancement made!'}</Tx><Tx s={big ? 54 : 44} style={{marginTop: 4}}>{it.t}</Tx></div></div>; })}</>;

// 4. chat: lines at the lower left on a dark band, the way the game prints them; optional typing in the chat bar first
const McChat = ({t, c, msgs = [], bar, barAt, s = 46, y = 1080 - 140}) => { const shown = msgs.filter(m => t >= A(c, m.at)); const lh = s * 1.34;
  return <>
    <div style={{position: 'absolute', left: 50, bottom: 1080 - y + 20, width: 1500}}>{shown.map((m, k) => { const ma = A(c, m.at);
      return <div key={k} style={{background: M.dark, padding: '4px 18px', height: lh, boxSizing: 'border-box', ...slide(t, ma, 0, .2, 12)}}><Tx s={s} c={m.c || '#fff'}>{m.who ? <span>{'<'}{m.who}{'> '}</span> : null}{m.t}</Tx></div>; })}</div>
    {bar && <div style={{position: 'absolute', left: 20, top: y, width: 1880, height: 76, background: 'rgba(0,0,0,.66)', display: 'flex', alignItems: 'center', padding: '0 20px', boxSizing: 'border-box'}}><Tx s={s} c="#fff"><Typed s={bar} t={t} at={A(c, barAt, .2)} d={bar.length * .045}/>{Math.floor(t * 2.5) % 2 ? '_' : ' '}</Tx></div>}
  </>; };

// 5. the title screen: a blocky title cut from stone, the yellow tilted line that pulses, the menu buttons, the version in the corner
const McTitle = ({t, c, title = 'MINECRAFT', splash, splashAt, version, versionAt, buttons = [], hot = -1, sub, s = 190}) => { const sa = A(c, splashAt, .8);
  return <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', ...pop(t, .1, .4)}}>
      <div style={{fontFamily: PX, fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0', fontWeight: 700, fontSize: s, letterSpacing: s * .04, lineHeight: 1, backgroundImage: `url(${staticFile('a/tex/stone.png')})`, backgroundSize: `${s * .4}px ${s * .4}px`, imageRendering: 'pixelated',
        WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', WebkitTextStroke: `${s * .03}px #1a1a1a`, filter: `drop-shadow(${s * .035}px ${s * .045}px 0 #2a2a2a) drop-shadow(0 0 1px #000)`}}>{title}</div></div>
    {sub && <div style={{position: 'absolute', left: 0, right: 0, top: 150 + s * 1.08, display: 'flex', justifyContent: 'center', ...pop(t, .4)}}><Tx s={s * .26} c="#e8e8e8">{sub}</Tx></div>}
    {splash && t >= sa && <div style={{position: 'absolute', left: 1180, top: 160 + s * .9, transformOrigin: '50% 50%', transform: `rotate(-18deg) scale(${(1 + Math.abs(Math.sin(t * 4.2)) * .07) * eo5(seg(t, sa, sa + .3))})`}}><Tx s={58} c={M.yellow} w={600} style={{whiteSpace: 'pre', textAlign: 'center'}}>{splash}</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>{buttons.map((b, k) => <div key={k} style={pop(t, .3 + k * .08)}><Tx s={k ? 54 : 64} w={700} c={k ? '#f0f0f0' : M.yellow} style={{textShadow: '5px 6px 0 rgba(0,0,0,.6)'}}>{b}</Tx></div>)}</div>
    {version && <div style={{position: 'absolute', left: 30, bottom: 26, ...slide(t, A(c, versionAt, .5), 0, .3, 10)}}><Tx s={38}>{version}</Tx></div>}
    <div style={{position: 'absolute', right: 30, bottom: 26}}><Tx s={30} c="#ddd">Not the game's own screen: drawn for this video</Tx></div>
  </>; };

// 6. the debug overlay: rows of plain readouts at the upper left; values roll to their figure on cue
const McDebug = ({t, c, title, lines = [], s = 44, right = []}) => { const row = (l, k, al) => { const la = A(c, l.at, .2 + k * .12); if (t < la) return null; const v = l.to != null ? (l.pre || '') + roll(t, la, l.dur || 1.3, l.to, l.from || 0, l.dec || 0) + (l.unit || '') : l.v;
    return <div key={k} style={{alignSelf: al, background: 'rgba(80,80,80,.55)', padding: '2px 14px', marginBottom: 6}}><Tx s={s} c={l.c || '#e8e8e8'} style={{fontFamily: MONO, fontSize: s * 1.25, whiteSpace: 'pre'}}>{l.k}{l.k ? ': ' : ''}<span style={{color: l.vc || '#fff'}}>{v}</span></Tx></div>; };
  return <>
    <div style={{position: 'absolute', left: 40, top: 40, display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>{title && <div style={{background: 'rgba(80,80,80,.55)', padding: '2px 14px', marginBottom: 6}}><Tx s={s} style={{fontFamily: MONO, fontSize: s * 1.25}}>{title}</Tx></div>}{lines.map((l, k) => row(l, k, 'flex-start'))}</div>
    <div style={{position: 'absolute', right: 40, top: 40, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>{right.map((l, k) => row(l, k + 20, 'flex-end'))}</div>
  </>; };

// 7. the experience bar and the big green level number: a number that climbs, level by level
const McXp = ({t, c, from = 0, to, at, dur = 1.6, unit = '', cur: pre = '', label, sub, subAt, dec = 0, n}) => { const a = A(c, at, .4); const v = lerp(from, to, eo(seg(t, a, a + dur))); const fl = (v - Math.floor(v / (n || to || 1) * 10) * (n || to || 1) / 10) / ((n || to || 1) / 10);
  const W = 1500, X = (1920 - W) / 2, Y = 640;
  return <>
    {label && <div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', ...slide(t, .1, 0, .3, -14)}}><Tx s={60} c="#f2f2f2">{label}</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', justifyContent: 'center', ...pop(t, a - .1)}}>
      <div style={{fontFamily: MONO, fontSize: 300, color: M.xp, lineHeight: .9, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textShadow: '10px 12px 0 rgba(0,0,0,.45)'}}>{pre}{fmt(v, dec)}{unit}</div></div>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: 40, background: '#1a1a1a', boxShadow: '0 0 0 6px #000, -10px 12px 0 rgba(0,0,0,.35)', overflow: 'hidden', ...pop(t, a - .1)}}>
      <div style={{width: `${100 * clamp(t < a + dur ? fl : 1)}%`, height: '100%', background: `repeating-linear-gradient(90deg, ${M.xp} 0 ${W / 18 - 6}px, #2c6a10 ${W / 18 - 6}px ${W / 18}px)`}}/></div>
    {sub && <div style={{position: 'absolute', left: 0, right: 0, top: Y + 90, display: 'flex', justifyContent: 'center', ...slide(t, A(c, subAt, a + dur), 0, .3, 14)}}><Tx s={46} c="#eee">{sub}</Tx></div>}
  </>; };

// 8. health: ten hearts that empty or fill on cue, with what is happening written above
const McHearts = ({t, c, from = 10, to = 0, at, dur = 2, label, lines = [], s = 96, dy = 0}) => { const a = A(c, at, .5); const hv = lerp(from, to, eo(seg(t, a, a + dur))); const hit = t > a && t < a + dur;
  return <>
    {label && <div style={{position: 'absolute', left: 0, right: 0, top: 220 + dy, display: 'flex', justifyContent: 'center', ...slide(t, .1, 0, .3, -14)}}><Tx s={70} w={700}>{label}</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 420 + dy, display: 'flex', justifyContent: 'center', gap: 10, filter: hit && Math.floor(t * 8) % 2 ? 'brightness(1.6)' : undefined}}>{Array.from({length: 10}).map((_, k) => {
      const f = clamp(hv - k); return <div key={k} style={{position: 'relative', width: s, height: s, transform: `translateY(${hv < 3 ? Math.sin(t * 28 + k * 2) * 6 : 0}px)`}}><Ic n="heartE" s={s} style={{position: 'absolute'}}/>{f > 0 && <div style={{position: 'absolute', inset: 0, width: s * (f > .5 ? 1 : .5), overflow: 'hidden'}}><Ic n="heart" s={s}/></div>}</div>; })}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 600 + dy * .95, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>{lines.map((l, k) => { const la = A(c, l.at); return t >= la ? <div key={k} style={{background: M.dark, padding: '6px 22px', ...slide(t, la, 0, .25, 12)}}><Tx s={46} c={l.c || '#fff'}>{l.t}</Tx></div> : null; })}</div>
  </>; };

// 9. the red screen that ends a life: a big line, a small line, two buttons
const McDead = ({t, c, title = 'Game over', sub, subAt, buttons = [], at}) => { const a = A(c, at, .1); if (t < a) return null;
  return <><AbsoluteFill style={{background: `rgba(140,0,0,${.48 * eo(seg(t, a, a + .6))})`}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', justifyContent: 'center', ...pop(t, a + .15, .4)}}><Tx s={130} w={700}>{title}</Tx></div>
    {sub && <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', ...slide(t, A(c, subAt, a + .6), 0, .3, 12)}}><Tx s={50}>{sub}</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>{buttons.map((b, k) => <div key={k} style={pop(t, a + .9 + k * .1)}><Tx s={k ? 54 : 64} w={700} c={k ? '#f0f0f0' : M.yellow} style={{textShadow: '5px 6px 0 rgba(0,0,0,.6)'}}>{b}</Tx></div>)}</div></>; };

// 10. the loading screen on a dirt wall: a status line, a progress bar to a figure, lines underneath
const McLoad = ({t, c, title = 'Generating world', bar = {}, lines = [], dirt = false}) => { const ba = A(c, bar.at, .4); const k = eo(seg(t, ba, ba + (bar.dur || 3))) * (bar.to ?? 1);
  return <>
    {dirt && <AbsoluteFill style={{backgroundImage: `url(${staticFile('a/tex/dirt.png')})`, backgroundSize: '128px 128px', imageRendering: 'pixelated', filter: 'brightness(.32)'}}/>}
    {!dirt && <div style={{position: 'absolute', left: 0, right: 0, top: 250, height: 520 + lines.length * 60, background: 'linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,.62) 18%, rgba(0,0,0,.62) 82%, rgba(0,0,0,0))'}}/>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}><Tx s={64}>{title}</Tx></div>
    <div style={{position: 'absolute', left: 560, top: 470, width: 800, height: 34, background: '#808080', boxShadow: '0 0 0 4px #000', ...pop(t, ba - .1)}}><div style={{width: `${100 * k}%`, height: '100%', background: '#80ff80'}}/></div>
    {bar.txt && <div style={{position: 'absolute', left: 0, right: 0, top: 530, display: 'flex', justifyContent: 'center'}}><Tx s={46} c="#e0e0e0">{bar.txt}{bar.pct ? ` ${Math.round(k * 100)}%` : ''}</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>{lines.map((l, j) => { const la = A(c, l.at); return t >= la ? <div key={j} style={slide(t, la, 0, .25, 12)}><Tx s={46} c={l.c || M.grey}>{l.t}</Tx></div> : null; })}</div>
  </>; };

// 11. a wooden sign planted on a block, four lines that write themselves
const McSign = ({t, c, lines = [], x = 560, y = 210, w = 800, s = 64}) => { const h = w * .5;
  return <div style={{position: 'absolute', left: x, top: y, ...pop(t, .15, .35)}}>
    <div style={{width: w, height: h, backgroundImage: `url(${staticFile('a/tex/planks.png')})`, backgroundSize: `${w / 4}px ${w / 4}px`, imageRendering: 'pixelated', boxShadow: '0 0 0 6px #3a2810, -12px 14px 0 rgba(0,0,0,.35)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 6}}>
      {lines.map((l, k) => { const la = A(c, l.at, .5 + k * .5); return <div key={k}><Ink s={s} c={l.c || '#1a1208'} w={600}><Typed s={l.t} t={t} at={la} d={l.type ?? String(l.t).length * .035}/></Ink></div>; })}</div>
    <div style={{width: w * .07, height: h * .9, marginLeft: w * .465, backgroundImage: `url(${staticFile('a/tex/log.png')})`, backgroundSize: `${w * .07}px ${w * .07}px`, imageRendering: 'pixelated', boxShadow: '0 0 0 5px #3a2810'}}/></div>; };

// 12. a written book: the page of a book being written, typed on cues, signed at the end
const McBook = ({t, c, at, head, lines = [], sign, signAt, page = 'Page 1 of 1', x = 520, y: y0, w = 880}) => { const cw = w - 140; const nl = (l) => Math.max(1, Math.ceil(String(l.t).length * (l.s || 46) * .56 / cw));
  const h = Math.min(960, Math.max(420, (head ? 170 : 110) + lines.reduce((a, l) => a + nl(l) * (l.s || 46) * 1.2 + 26, 0) + (sign ? 130 : 60))); const y = y0 ?? Math.round((1080 - h) / 2);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...pop(t, .1, .35)}}>
    <div style={{position: 'absolute', inset: 0, background: '#f3e9c9', boxShadow: '0 0 0 6px #3a2208, inset 0 0 0 14px #e2d2a2, inset 22px 0 0 #6e3d18, -14px 16px 0 rgba(0,0,0,.35)'}}/>
    <div style={{position: 'absolute', right: 50, top: 40}}><Ink s={30} c="#6a5a3a">{page}</Ink></div>
    {head && <div style={{position: 'absolute', left: 80, top: 90}}><Ink s={40} c="#6a5a3a">{head}</Ink></div>}
    <div style={{position: 'absolute', left: 80, right: 60, top: head ? 170 : 110}}>{lines.map((l, k) => { const la0 = A(c, l.at, .4 + k * .8); const la = l.c === '#7a0000' ? la0 : Math.min(la0, .6 + k * 1.3);
      return <div key={k} style={{marginBottom: 26}}><Ink s={l.s || 46} c={l.c || '#1a1208'} w={500}><Typed s={l.t} t={t} at={la} d={l.type ?? String(l.t).length * .03}/></Ink></div>; })}</div>
    {sign && <div style={{position: 'absolute', left: 80, bottom: 70, ...slide(t, A(c, signAt, 3), 0, .3, 10)}}><Ink s={38} c="#6a5a3a">{sign}</Ink></div>}
  </div>; };

// 13. the multiplayer server list: rows with a name, a line of description, players online and signal bars
const Bars = ({n = 5}) => <svg width={60} height={44} viewBox="0 0 10 8" shapeRendering="crispEdges">{[0, 1, 2, 3, 4].map(k => <rect key={k} x={k * 2} y={6 - k * 1.5} width={1.4} height={2 + k * 1.5} fill={k < n ? '#2bd42b' : '#333'}/>)}</svg>;
const McServers = ({t, c, title = 'Play Multiplayer', rows = [], hot = -1}) => <>
  <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center'}}><Tx s={54}>{title}</Tx></div>
  <div style={{position: 'absolute', left: 260, width: 1400, top: 150, bottom: 60, background: 'rgba(0,0,0,.55)', boxShadow: 'inset 0 4px 0 #000, inset 0 -4px 0 #000'}}>
    {rows.map((r, k) => { const ra = A(c, r.at, .3 + k * .3); if (t < ra) return null;
      return <div key={k} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '22px 30px', margin: 14, boxShadow: k === hot ? 'inset 0 0 0 4px #fff' : 'none', ...slide(t, ra, 0, .25, 14)}}>
        <div style={{width: 128, height: 128, flex: 'none', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic n={r.icon || 'grass'} s={100}/></div>
        <div style={{flex: 1}}><Tx s={50}>{r.name}</Tx><Tx s={40} c={r.mc || M.grey} style={{marginTop: 6}}>{r.motd}</Tx></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Tx s={44} c={M.grey}>{r.to != null ? roll(t, ra + .2, r.dur || 1.2, r.to) : r.players}{r.of ? <span style={{color: '#777'}}>{'/' + r.of}</span> : null}</Tx><Bars n={r.bars ?? 5}/></div></div>; })}
  </div></>;

// 14. digging down: a column of blocks seen from the side; each layer is a stretch of the story and the shaft opens through it on cue
const McDig = ({t, c, layers = [], title, s = 120, x = 160}) => { const cols = 8; const L = layers.length; const H = L * s;
  const y0 = Math.max(120, (1080 - H) / 2 + 30); const cur = layers.reduce((a, l, k) => t >= A(c, l.at) ? k : a, -1);
  return <>{title && <div style={{position: 'absolute', left: x, top: y0 - 100, ...slide(t, .1, 0, .3, -12)}}><Tx s={56}>{title}</Tx></div>}
    {layers.map((l, k) => { const la = A(c, l.at); const dug = k <= cur;
      return <React.Fragment key={k}>{Array.from({length: cols}).map((_, j) => { const hole = dug && j >= 3 && j <= 4; const ex = hole && t < la + .5 && k === cur;
        return <div key={j} style={{position: 'absolute', left: x + j * s, top: y0 + k * s, width: s, height: s, opacity: hole && !ex ? 0 : 1, transform: ex ? `scale(${1 - eo(seg(t, la, la + .45))})` : undefined, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.25)'}}><Face tex={k === 0 && l.tex === 'grass' ? 'grass_side' : l.tex} s={s} b={dug ? 1 : .55}/></div>; })}
        {dug && <div style={{position: 'absolute', left: x + 3 * s, top: y0 + k * s, width: 2 * s, height: s, background: `rgba(14,10,8,${.82 + k * .03})`}}/>}
        <div style={{position: 'absolute', left: x + cols * s + 50, top: y0 + k * s + s / 2 - 36, opacity: dug ? 1 : .35, ...slide(t, la, -30, .3)}}><Tx s={k === cur ? 58 : 46} c={k === cur ? (l.c || M.yellow) : '#fff'}>{l.label}</Tx>{l.sub && k === cur && <Tx s={34} c="#ddd">{l.sub}</Tx>}</div></React.Fragment>; })}
    {cur >= 0 && <div style={{position: 'absolute', left: x + 3.5 * s, top: y0 + cur * s + s * .5 - 50 + Math.sin(t * 18) * 6}}><Ic n="pick" s={100} style={{transform: `rotate(${Math.sin(t * 14) * 22}deg)`}}/></div>}
  </>; };

// 15. a chest filling with full stacks: one stack per unit, the total rolling underneath
const McStack = ({t, c, title = 'Chest', icon = 'gold', n = 27, per, unit = '', at, dur = 2.4, total, totalAt, s = 110}) => { const a = A(c, at, .4); const k = Math.floor(eo(seg(t, a, a + dur)) * n + 1e-6); const R = Math.ceil(n / 9); const W = 9 * (s + 8) + 70;
  return <Panel x={(1920 - W) / 2} y={(1080 - R * (s + 8) - 280) / 2} w={W} h={R * (s + 8) + 280} pad={34}>
    <Title>{title}</Title>
    <div style={{display: 'grid', gridTemplateColumns: `repeat(9, ${s}px)`, gap: 8}}>{Array.from({length: n}).map((_, j) => <Slot key={j} s={s}><div style={{opacity: j < k ? 1 : .25}}><Ic n={icon} s={s * .7}/></div>{j < k && per !== 1 && <Count n={per ?? 64} s={s}/>}</Slot>)}</div>
    {total && <div style={{marginTop: 26, display: 'flex', justifyContent: 'center'}}><Ink s={56} w={700}>{typeof total === 'string' ? (t >= A(c, totalAt, a + dur) ? total : ' ') : roll(t, a, dur, total.to) + (total.unit || unit)}</Ink></div>}
  </Panel>; };

// 16. a trade: what is given on the left, what is got on the right, the deal struck on cue (no trader is drawn)
const McTrade = ({t, c, title = 'Trade', give = [], get, dealAt, foot, footAt}) => { const da = A(c, dealAt, 2); const s = 150; const W = 1240;
  const PH = foot ? 500 : 410; return <Panel x={(1920 - W) / 2} y={(1080 - PH) / 2} w={W} h={PH} pad={40}>
    <Title s={50}>{title}</Title>
    <div style={{display: 'flex', alignItems: 'center', gap: 34, marginTop: 20}}>
      {give.map((g, k) => { const ga = A(c, g.at, .3 + k * .3); return <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}><Slot s={s}><div style={t >= ga ? pop(t, ga) : {opacity: .28}}><Ic n={g.icon} s={s * .7}/></div>{t >= ga && g.n && <Count n={g.n} s={s}/>}</Slot><Ink s={36} style={{opacity: t >= ga ? 1 : 0}}>{g.label}</Ink></div>; })}
      <svg width={150} height={100} viewBox="0 0 22 16" shapeRendering="crispEdges">{[[0, 6, 14, 4], [14, 2, 2, 12], [16, 4, 2, 8], [18, 6, 2, 4]].map(([a, b, w, h], k) => <rect key={k} x={a} y={b} width={w} height={h} fill={t >= da ? '#fff' : '#8b8b8b'}/>)}</svg>
      {get && <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}><Slot s={s * 1.2} hl={t >= da}><div style={t >= da ? pop(t, da, .3) : {opacity: .28}}><Ic n={get.icon} s={s * .9}/></div></Slot><Ink s={38} w={700} style={{opacity: t >= da ? 1 : .35}}>{get.label}</Ink></div>}
    </div>
    {foot && <div style={{marginTop: 34, ...slide(t, A(c, footAt, da + .4), 0, .3, 12)}}><Ink s={42}>{foot}</Ink></div>}
  </Panel>; };

// 17. a furnace: something goes in, the flame burns, the arrow fills, something new comes out
const McFurnace = ({t, c, title = 'Furnace', input, output, runAt, dur = 2.4, foot, footAt}) => { const ra = A(c, runAt, .6); const k = eo(seg(t, ra, ra + dur)); const s = 130; const W = 1100;
  const on = t >= ra && t < ra + dur + 1; const AR = [[0, 6, 14, 4], [14, 2, 2, 12], [16, 4, 2, 8], [18, 6, 2, 4]];
  return <Panel x={(1920 - W) / 2} y={230} w={W} h={560} pad={40}>
    <Title s={50}>{title}</Title>
    <div style={{display: 'flex', alignItems: 'center', gap: 50, marginTop: 10}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: 330}}>
        <Slot s={s}>{input && <Ic n={input.icon} s={s * .7}/>}</Slot>
        <Ink s={34} style={{textAlign: 'center'}}>{input && input.label}</Ink>
        <svg width={70} height={70} viewBox="0 0 14 14" shapeRendering="crispEdges">{[[3, 8, 8, 6], [4, 5, 6, 3], [5, 2, 4, 3], [6, 0, 2, 2]].map(([a, b, w, h], j) => <rect key={j} x={a} y={b + (on ? Math.sin(t * 20 + j) * .4 : 0)} width={w} height={h} fill={on ? ['#ff5a10', '#ff9a20', '#ffd040', '#fff2a0'][j] : '#555'}/>)}</svg></div>
      <svg width={150} height={110} viewBox="0 0 22 16" shapeRendering="crispEdges">{AR.map(([a, b, w, h], j) => <rect key={j} x={a} y={b} width={w} height={h} fill="#8b8b8b"/>)}
        <clipPath id="fa"><rect x={0} y={0} width={22 * k} height={16}/></clipPath><g clipPath="url(#fa)">{AR.map(([a, b, w, h], j) => <rect key={j} x={a} y={b} width={w} height={h} fill="#fff"/>)}</g></svg>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 360}}><Slot s={s * 1.25}>{output && t >= ra + dur && <div style={pop(t, ra + dur, .3)}><Ic n={output.icon} s={s * .9}/></div>}</Slot>
        <Ink s={40} w={700} style={{opacity: t >= ra + dur ? 1 : 0, textAlign: 'center'}}>{output && output.label}</Ink></div>
    </div>
    {foot && <div style={{position: 'absolute', right: 40, bottom: 40, ...slide(t, A(c, footAt, ra + dur + .4), 0, .3, 12)}}><Ink s={36}>{foot}</Ink></div>}
  </Panel>; };

// 18. redstone: a line of dust running from block to block, each lamp lighting on its cue with what happened written under it
const McRedstone = ({t, c, lamps = [], title, y = 420}) => { const n = lamps.length; const gap = 1700 / Math.max(1, n); const x0 = 110 + gap / 2;
  return <>{title && <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', ...slide(t, .1, 0, .3, -12)}}><Tx s={60}>{title}</Tx></div>}
    {lamps.map((l, k) => { const la = A(c, l.at); const on = t >= la; const prev = k > 0 ? A(c, lamps[k - 1].at) : la - .5; const w = k > 0 ? eo(seg(t, prev + .05, la)) : 0;
      return <React.Fragment key={k}>
        {k > 0 && <><div style={{position: 'absolute', left: x0 + (k - 1) * gap + 80, top: y + 120, width: gap - 160, height: 18, background: '#4a0808'}}/><div style={{position: 'absolute', left: x0 + (k - 1) * gap + 80, top: y + 120, width: (gap - 160) * w, height: 18, background: '#ff2a1a', boxShadow: '0 0 18px #ff3a1a'}}/></>}
        <div style={{position: 'absolute', left: x0 + k * gap - 80, top: y + 50, width: 160, height: 160, boxShadow: on ? '0 0 60px 10px rgba(255,210,120,.55), 0 0 0 5px #000' : '0 0 0 5px #000'}}><Face tex={on ? 'lamp_on' : 'lamp_off'} s={160}/></div>
        <div style={{position: 'absolute', left: x0 + k * gap - gap / 2 + 10, width: gap - 20, top: y + 250, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', opacity: on ? 1 : 0, ...slide(t, la, 0, .3, 12)}}><Tx s={l.s || 42} c={l.c || '#fff'}>{l.t}</Tx>{l.sub && <Tx s={32} c="#ddd" style={{marginTop: 6}}>{l.sub}</Tx>}</div>
      </React.Fragment>; })}</>; };

// 19. a world built from blocks: an isometric island that grows block by block; the count of blocks can stand for a number
const ISO = (gx, gy, gz, s) => [960 + (gx - gy) * s * .866, 640 + (gx + gy) * s * .5 - gz * s];
const IsoBlock = ({gx, gy, gz, s, tex, k = 1}) => { const [x, y] = ISO(gx, gy, gz, s); const [tp, sd] = faces(tex); const d = (1 - k) * -260;
  return <div style={{position: 'absolute', left: x - s * .866, top: y - s + d, width: s * 1.732, height: s * 2, opacity: clamp(k * 3)}}>
    <div style={{position: 'absolute', left: s * .866 - s * .707, top: s * .5 - s * .707, width: s * 1.414, height: s * 1.414, transform: 'scaleY(.577) rotate(45deg)'}}><Face tex={tp} s={s * 1.414}/></div>
    <div style={{position: 'absolute', left: 0, top: s * .5, width: s * .866, height: s, transform: 'skewY(30deg)', transformOrigin: '0 0'}}><Face tex={sd} s={s * .866} style={{height: s}} b={.8}/></div>
    <div style={{position: 'absolute', left: s * .866, top: s, width: s * .866, height: s, transform: 'skewY(-30deg)', transformOrigin: '0 0'}}><Face tex={sd} s={s * .866} style={{height: s}} b={.62}/></div></div>; };
const McWorld = ({t, c, n = 5, at, dur = 4, s = 70, label, sub, subAt, counter, seed = 3, tree = true}) => { const a = A(c, at, .3); const blocks = [];
  for (let gx = 0; gx < n; gx++) for (let gy = 0; gy < n; gy++) { const h = 1 + Math.floor(rnd(gx * 7 + gy * 13 + seed) * 2); for (let gz = 0; gz < h; gz++) blocks.push({gx: gx - n / 2, gy: gy - n / 2, gz, tex: gz === h - 1 ? 'grass' : gz === 0 && h > 1 ? 'stone' : 'dirt'}); }
  if (tree) { for (let z = 2; z < 5; z++) blocks.push({gx: 1 - n / 2 + 1, gy: 1 - n / 2 + 1, gz: z, tex: 'log'}); for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 0]]) blocks.push({gx: 2 - n / 2 + dx, gy: 2 - n / 2 + dy, gz: 5, tex: 'leaves'}); }
  blocks.sort((p, q) => (p.gz - q.gz) || (p.gx + p.gy - q.gx - q.gy)); const N = blocks.length; const shown = eo(seg(t, a, a + dur)) * N;
  const draw = blocks.map((b, i) => ({...b, i})).sort((p, q) => (p.gx + p.gy - q.gx - q.gy) || (p.gz - q.gz));
  return <>
    {draw.map(b => { const k = clamp(shown - b.i); return k > 0 ? <IsoBlock key={b.i} {...b} s={s} k={eo5(clamp(k * 1.0))}/> : null; })}
    {label && <div style={{position: 'absolute', left: 0, right: 0, top: 90, display: 'flex', justifyContent: 'center', ...slide(t, .1, 0, .3, -12)}}><Tx s={70} w={700}>{label}</Tx></div>}
    {counter && <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center'}}><div style={{background: M.dark, padding: '8px 28px'}}><Tx s={60} c={M.yellow}>{counter.pre || ''}{roll(t, a, dur, counter.to, counter.from || 0)}{counter.unit || ''}</Tx></div></div>}
    {sub && <div style={{position: 'absolute', left: 0, right: 0, bottom: counter ? 200 : 100, display: 'flex', justifyContent: 'center', ...slide(t, A(c, subAt, a + dur), 0, .3, 12)}}><div style={{background: M.dark, padding: '6px 24px'}}><Tx s={46}>{sub}</Tx></div></div>}
  </>; };

// 20. the map you hold: a paper map that fills in, with marks dropping on places on their cues
const McMap = ({t, c, title, pins = [], x = 550, y = 170, w = 820}) => { const g = 32; const cell = w / g;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: w * .9, ...pop(t, .1, .35)}}>
    <div style={{position: 'absolute', inset: -30, background: '#d9c48c', boxShadow: '0 0 0 6px #5a4418, inset 0 0 0 10px #b89a5a, -14px 16px 0 rgba(0,0,0,.35)'}}/>
    <svg width={w} height={w * .9} viewBox={`0 0 ${g} ${g * .9}`} shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
      {Array.from({length: g * Math.round(g * .9)}).map((_, i) => { const xx = i % g, yy = Math.floor(i / g); const v = rnd(xx * 3.1 + yy * 7.7) * .5 + Math.sin(xx * .35) * .25 + Math.cos(yy * .3 + xx * .1) * .3;
        const reveal = seg(t, .2 + (xx + yy) * .02, .5 + (xx + yy) * .02); return reveal > 0 ? <rect key={i} x={xx} y={yy} width={1} height={1} fill={v > .35 ? (v > .62 ? '#7a9a4a' : '#9ab060') : '#7a9ad0'} opacity={reveal}/> : null; })}</svg>
    {title && <div style={{position: 'absolute', left: -400, right: -400, top: -120, display: 'flex', justifyContent: 'center'}}><Tx s={52} style={{whiteSpace: 'nowrap'}}>{title}</Tx></div>}
    {pins.map((p, k) => { const pa = A(c, p.at); if (t < pa) return null; return <div key={k} style={{position: 'absolute', left: p.x * w - 30, top: p.y * w * .9 - 30, ...pop(t, pa, .3)}}>
      <svg width={60} height={60} viewBox="0 0 8 8" shapeRendering="crispEdges"><rect x={3} y={0} width={2} height={8} fill="#fff"/><rect x={0} y={3} width={8} height={2} fill="#fff"/><rect x={3} y={3} width={2} height={2} fill={p.c || '#e02020'}/></svg>
      <div style={{position: 'absolute', left: p.lr ? undefined : 70, right: p.lr ? 70 : undefined, top: 0, background: M.dark, padding: '2px 14px', whiteSpace: 'nowrap'}}><Tx s={38} style={{whiteSpace: 'nowrap'}}>{p.t}</Tx></div></div>; })}
  </div>; };

// 21. the sky above a flat world: the square sun crossing, the day counter going up with it
const McDays = ({t, c, from = 1, to = 7, at, dur = 5, label, sub, subAt}) => { const a = A(c, at, .3); const k = seg(t, a, a + dur); const d = lerp(from, to, k); const ph = (d - Math.floor(d));
  const sunX = 200 + ph * 1520, sunY = 560 - Math.sin(ph * Math.PI) * 420; const night = 1 - Math.sin(ph * Math.PI);
  return <>
    <AbsoluteFill style={{background: `linear-gradient(${lerp(0, 1, 0)}deg, rgba(10,14,40,${.75 * night}) 0%, rgba(10,14,40,${.5 * night}) 100%)`}}/>
    <div style={{position: 'absolute', left: sunX - 70, top: sunY - 70, width: 140, height: 140, background: '#fff9b0', boxShadow: '0 0 80px 30px rgba(255,240,150,.45)', opacity: 1 - night * .6}}/>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 220, display: 'flex'}}>{Array.from({length: 16}).map((_, j) => <Face key={j} tex="grass_side" s={120} style={{height: 120}}/>)}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 100, display: 'flex'}}>{Array.from({length: 16}).map((_, j) => <Face key={j} tex="dirt" s={120} style={{height: 100}}/>)}</div>
    {label && <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center', ...slide(t, .1, 0, .3, -12)}}><Tx s={64}>{label}</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: M.dark, padding: '8px 30px'}}><Tx s={80} w={700} c={M.yellow}>Day {Math.min(to, Math.floor(d))}</Tx></div></div>
    {sub && <div style={{position: 'absolute', left: 0, right: 0, top: 770, display: 'flex', justifyContent: 'center', ...slide(t, A(c, subAt, a + dur), 0, .3, 12)}}><Tx s={46}>{sub}</Tx></div>}
  </>; };

// 22. a command typed in the chat bar and the game's answer printed above it
const McCmd = ({t, c, cmd, at, lines: out = [], s = 48}) => { const a = A(c, at, .3); const d = cmd.length * .04;
  return <>
    <div style={{position: 'absolute', left: 50, bottom: 180, width: 1500}}>{out.map((m, k) => { const ma = A(c, m.at, a + d + .3 + k * .4); return t >= ma ? <div key={k} style={{background: M.dark, padding: '4px 18px', ...slide(t, ma, 0, .2, 12)}}><Tx s={s} c={m.c || M.grey}>{m.t}</Tx></div> : null; })}</div>
    <div style={{position: 'absolute', left: 20, bottom: 70, width: 1880, height: 80, background: 'rgba(0,0,0,.66)', display: 'flex', alignItems: 'center', padding: '0 20px', boxSizing: 'border-box'}}><Tx s={s}><Typed s={cmd} t={t} at={a} d={d}/>{Math.floor(t * 2.5) % 2 ? '_' : ' '}</Tx></div>
  </>; };

// 23. the chapter card: the world list, one world per chapter (name, chapter number, years), the current one selected and its question typed in the name field
export const McChapter = ({t, n, title, q, photo, all = [], years = [], film = 'The Entire Story of Minecraft'}) => { const rh = 74; const W = 1260; const X = (1920 - W) / 2; const qa = 2.4; const qn = Math.floor(clamp((t - qa) / (q.length * .03)) * q.length);
  return <AbsoluteFill style={{background: '#1a1a1a'}}>
    {photo && <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${lerp(1.08, 1.0, clamp(t / 8))})`, filter: 'brightness(.5) saturate(1.0) blur(6px)'}}/>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 34, display: 'flex', justifyContent: 'center'}}><Tx s={46}>{film}</Tx></div>
    <div style={{position: 'absolute', left: X, top: 110, width: W, background: 'rgba(0,0,0,.72)', boxShadow: 'inset 0 4px 0 #000, inset 0 -4px 0 #000', padding: '10px 0'}}>
      {all.map((nm, i) => { const cur = i + 1 === n; const past = i + 1 < n; const ka = .3 + i * .06; const tp = cur ? Math.floor(clamp((t - .9) / (nm.length * .05)) * nm.length) : nm.length;
        return <div key={i} style={{height: rh, margin: '4px 12px', display: 'flex', alignItems: 'center', gap: 22, padding: '0 18px', boxShadow: cur ? 'inset 0 0 0 4px #fff' : 'none', background: cur ? 'rgba(255,255,255,.08)' : 'transparent', opacity: t < ka ? 0 : (cur || past ? 1 : .5)}}>
          <div style={{width: 58, height: 58, flex: 'none'}}><Cube tex={['grass', 'stone', 'planks', 'sand', 'cobble', 'gold_ore', 'log', 'diamond_ore', 'obsidian', 'netherrack'][i % 10]} s={58}/></div>
          <Tx s={cur ? 46 : 40} c={cur ? '#fff' : '#ddd'} style={{flex: 1, whiteSpace: 'pre'}}>{nm.slice(0, tp)}</Tx><Tx s={32} c={M.grey}>{`Chapter ${i + 1}   ${years[i] || ''}`}</Tx></div>; })}</div>
    {t >= qa - .3 && <div style={{position: 'absolute', left: 260, top: 1080 - 150, width: 1400, ...pop(t, qa - .3)}}><Tx s={30} c={M.grey} style={{marginBottom: 6}}>World name</Tx>
      <div style={{height: 84, background: '#000', boxShadow: 'inset 0 0 0 4px #a0a0a0', display: 'flex', alignItems: 'center', padding: '0 22px'}}><Tx s={46} style={{whiteSpace: 'pre'}}>{q.slice(0, qn)}{Math.floor(t * 2.5) % 2 ? '_' : ' '}</Tx></div></div>}
  </AbsoluteFill>; };

// 24. a ledger in the game's grey: rows of plain facts arriving on cues, each with an icon (kept for lists the other devices cannot carry)
const McRows = ({t, c, title, rows = [], w = 1300, x, y = 200}) => { const X = x ?? (1920 - w) / 2;
  const nv = rows.filter((r, k) => t >= A(c, r.at, .3 + k * .4)).length; if (rows.length && !nv) return null; return <Panel x={X} y={y} w={w} h={150 + nv * 130} pad={34}>
    {title && <Title s={48}>{title}</Title>}
    {rows.map((r, k) => { const ra = A(c, r.at, .3 + k * .4); return <div key={k} style={{display: 'flex', alignItems: 'center', gap: 26, height: 118, marginBottom: 10, opacity: t >= ra ? 1 : 0, ...slide(t, ra, -30, .25)}}>
      <Slot s={104}><Ic n={r.icon || 'star'} s={72}/></Slot><div style={{flex: 1}}><Ink s={44} w={600}>{r.label}</Ink>{r.sub && <Ink s={32} c="#5a5a5a">{r.sub}</Ink>}</div>{r.v && <Ink s={44} w={700} c={r.c || M.ink}>{r.v}</Ink>}</div>; })}
  </Panel>; };

export const MCK = {mc_craft: McCraft, mc_hotbar: McHotbar, mc_toast: McToast, mc_chat: McChat, mc_title: McTitle, mc_debug: McDebug, mc_xp: McXp, mc_hearts: McHearts, mc_dead: McDead, mc_load: McLoad,
  mc_sign: McSign, mc_book: McBook, mc_servers: McServers, mc_dig: McDig, mc_stack: McStack, mc_trade: McTrade, mc_furnace: McFurnace, mc_redstone: McRedstone, mc_world: McWorld, mc_map: McMap, mc_days: McDays, mc_cmd: McCmd, mc_rows: McRows};
