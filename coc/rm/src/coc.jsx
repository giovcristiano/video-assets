// The Clash of Clans film's own devices, built from the game's real art (second version, 27 November 2026).
// Ground: Supercell's own in-game sceneries (the real field diamond, 44 tiles across; two real tiles per layout unit, 4:3 tile ratio as in the game).
// Buildings, walls, trees, rocks, stars, icons and HUD buttons: fan-kit art (rm/public/a/sp), used under the Supercell Fan Content Policy.
// Windows: the game's own look (warm grey frame, lighter title strip, dark inset body, red close button with a white rim, split-gloss buttons), drawn here in CSS.
// Motion: buildings drop, squash and settle with a puff of dust and a soft shadow; resources fly to the counters; trees sway; cloud shadows drift over the field.
// No character is drawn. Lilita One (SIL OFL) stands in for the game's display face, which the fan kit does not supply.
//   cc_village  the home village seen from the game's angle: a grass diamond grid, buildings popping onto tiles, walls, a shield dome, name tags
//   Hud         the in-game screen furniture: resource bars top right (the film's numbers live in them), player badge top left, Battle and Shop buttons
//   cc_hud      that furniture over a real picture
//   cc_timer    an upgrade under construction: the progress bar and time left over a building, the gem button that finishes it
//   cc_shop     the shop window: offers with a price button (deals, stakes, the Gold Pass)
//   cc_result   the end-of-battle screen: ribbon, three stars, loot rows
//   cc_war      the clan war screen: two clans, star count, preparation and battle day, bases taking stars
//   cc_chat     the clan chat panel: messages, joins, a troop request with a Donate button
//   cc_th       Town Hall levels along a road, each with its year
//   cc_league   the league staircase with a marker climbing it
//   cc_bars     storages and their big bars: numbers compared as gold and elixir
//   cc_pass     the Gold Pass reward track
//   cc_clouds   the "searching" clouds, closing and opening over whatever is under them
//   cc_popup    the game's dialog window: a question and two buttons, or a short list
//   cc_browser  a 2011 browser with a Facebook-era game canvas (Gunshine)
//   cc_frame    a 2012 tablet or a 2015 television holding a real picture
//   cc_chart    a 2013 app-store chart with one row climbing
//   CcChapter   the chapter card as the game's loading screen: splash art, title, a hint typed over the loading bar
import React from 'react';
import {AbsoluteFill, Img, staticFile, Sequence, OffthreadVideo, useVideoConfig} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const GF = 'Lilita One'; const INK = '#20160c';
const back = x => { x = clamp(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const pop = (t, at, d = .38) => t < at ? 0 : back(seg(t, at, at + d));
const fin = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
const fmt = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
// the game's display type: white, thick dark outline, a hard drop
export const G = ({children, s = 48, c = '#fff', o, style}) => <div style={{fontFamily: GF, fontSize: s, color: c, lineHeight: 1.1, WebkitTextStroke: `${o ?? Math.max(3, s * .12)}px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 ${Math.max(2, s * .075)}px 0 ${INK}`, letterSpacing: s * .012, whiteSpace: 'pre', ...style}}>{children}</div>;
const BMAP = {'#4a3420': '#ffffff', '#9a8358': '#d8cdb8', '#2f8a1e': '#9cf06a', '#2a5ea8': '#8fd0ff', '#c0392b': '#ff8f7a'};
const B = ({children, s = 34, c = '#4a3420', style}) => <div style={{fontFamily: GF, fontSize: s, color: BMAP[c] || c, lineHeight: 1.18, whiteSpace: 'pre-line', WebkitTextStroke: `${Math.max(2.5, s * .09)}px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 ${Math.max(2, s * .06)}px 0 ${INK}`, ...style}}>{children}</div>;
const P = ({children, s = 26, c = 'rgba(255,255,255,.82)', w = 600, style}) => <div style={{fontFamily: TH.font, fontWeight: w, fontSize: s, color: c, lineHeight: 1.25, whiteSpace: 'pre', textShadow: '0 2px 10px rgba(0,0,0,.8)', ...style}}>{children}</div>;
const Sp = ({k, w, h, style}) => <Img src={staticFile(`a/sp/${k}.png`)} style={{width: w, height: h ?? 'auto', display: 'block', ...style}}/>;
const Star = ({s = 90, on = 1, style}) => <div style={{width: s, height: s, position: 'relative', ...style}}><Img src={staticFile(`a/sp/${on > 0 ? 's_star' : 's_star_n'}.png`)} style={{position: 'absolute', left: on > 0 ? 0 : '4%', top: on > 0 ? 0 : '4%', width: on > 0 ? '100%' : '92%', height: on > 0 ? '100%' : '92%', objectFit: 'contain', filter: on > 0 ? 'drop-shadow(0 4px 0 rgba(0,0,0,.55)) drop-shadow(0 0 14px rgba(255,220,80,.55))' : 'drop-shadow(0 4px 0 rgba(0,0,0,.5)) brightness(.8)'}}/></div>;
const COL = {gold: ['#ffe45c', '#f2a900'], elixir: ['#f790f2', '#c22cc4'], dark: ['#7d6aa6', '#2c2140'], gem: ['#a5f25f', '#3da51c'], red: ['#ff8a70', '#d42b1e'], blue: ['#8fd0ff', '#2b7fd6'], grey: ['#c9ccd4', '#7c808c'], orange: ['#ffc45c', '#f07b12']};
const ICON = {gold: 's_gold', elixir: 's_elixir', dark: 's_dark', gem: 's_gem'};
// a resource bar as the game draws it: a dark slot, the fill growing from the right, the icon on the right end, the value inside
export const RBar = ({w = 420, h = 54, k = 'gold', frac = 1, text, label, icon = true, style}) => { const [c0, c1] = COL[k] || COL.gold; const ic = ICON[k];
  return <div style={{position: 'relative', width: w, height: h, ...style}}>
    {label && <G s={h * .5} style={{position: 'absolute', right: h * .95, top: -h * .62}}>{label}</G>}
    <div style={{position: 'absolute', inset: 0, borderRadius: h * .24, background: 'rgba(24,16,8,.82)', border: `${Math.max(3, h * .06)}px solid ${INK}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${clamp(frac) * 100}%`, background: `linear-gradient(180deg, ${c0} 0%, ${c1} 100%)`, boxShadow: 'inset 0 5px 0 rgba(255,255,255,.38)'}}/></div>
    <G s={h * .62} style={{position: 'absolute', right: icon && ic ? h * 1.25 : h * .35, top: h * .13}}>{text}</G>
    {icon && ic && <Sp k={ic} w={k === 'gold' ? h * 1.5 : h * 1.05} style={{position: 'absolute', right: k === 'gold' ? -h * .5 : -h * .3, top: k === 'gold' ? h * .22 : -h * .1}}/>}
  </div>; };
const BT = {green: ['#c4f55a', '#62b81c', '#3f8a0c'], orange: ['#ffd36a', '#f59a1b', '#c96d06'], red: ['#ff8d7a', '#e0382a', '#a81c12'], blue: ['#9bd8ff', '#3b93e6', '#1f62b0'], grey: ['#dfe2e8', '#9da1ad', '#6f7380']};
export const Btn = ({children, w = 300, h = 86, c = 'green', s, press = 0, style}) => { const cc = BT[c] || BT.green;
  return <div style={{width: w, height: h, borderRadius: h * .22, border: `4px solid ${INK}`, background: `linear-gradient(180deg, ${cc[0]} 0%, ${cc[0]} 46%, ${cc[1]} 50%, ${cc[2]} 100%)`, boxShadow: `inset 0 3px 0 rgba(255,255,255,.75), inset 0 -4px 0 rgba(0,0,0,.18), 0 ${7 * (1 - press)}px 0 ${INK}, 0 ${12 * (1 - press)}px 14px rgba(0,0,0,.35)`, transform: `translateY(${press * 7}px)`, filter: `brightness(${1 + press * .25})`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexShrink: 0, ...style}}><G s={s ?? h * .5}>{children}</G></div>; };
const pressK = (t, at) => at == null ? 0 : (t < at ? 0 : t < at + .12 ? seg(t, at, at + .12) : 1 - seg(t, at + .12, at + .3));
// the game's window
export const Panel = ({w, h, title, x, y, k = 1, children, sub, z}) => <div style={{position: 'absolute', left: x ?? (1920 - w) / 2, top: y ?? (1080 - h) / 2, width: w, height: h, borderRadius: 30, background: '#1d1916', boxShadow: '0 40px 110px rgba(0,0,0,.7), 0 0 0 2px rgba(0,0,0,.5)', transform: `scale(${lerp(.82, 1, back(clamp(k))) * (z ?? Math.min(1.18, 900 / h, 1700 / w))})`, opacity: clamp(k * 1.6)}}>
  <div style={{position: 'absolute', inset: 5, borderRadius: 26, background: 'linear-gradient(180deg, #7d7267 0%, #6a6056 100%)', boxShadow: 'inset 0 3px 0 rgba(255,255,255,.22), inset 0 -5px 0 rgba(0,0,0,.25)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 14, right: 14, top: 12, height: 70, borderRadius: 12, background: 'linear-gradient(180deg, #8f8478 0%, #81766a 100%)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><G s={50}>{title}</G></div>
    <div style={{position: 'absolute', right: 10, top: 8, width: 78, height: 78, borderRadius: 16, background: '#fff', border: `4px solid ${INK}`, boxShadow: '0 5px 0 rgba(0,0,0,.45)'}}><div style={{position: 'absolute', inset: 4, borderRadius: 10, background: 'linear-gradient(180deg, #ff5a4a 0%, #f0352a 48%, #d31f18 52%, #b0120f 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><G s={46} o={6}>X</G></div></div>
    <div style={{position: 'absolute', left: 14, right: 14, top: 94, bottom: 14, borderRadius: 16, background: 'linear-gradient(180deg, #37312d 0%, #2c2724 100%)', boxShadow: 'inset 0 5px 12px rgba(0,0,0,.55), 0 2px 0 rgba(255,255,255,.12)', overflow: 'hidden'}}>{children}</div>
  </div></div>;
// grass seen from the game's angle: a diamond grid (2:1), darker towards the forest edge. Tile (i, j) -> screen
const UX = 52, UY = 39; export const tile = (i, j, cx = 960, cy = 560) => [cx + (i - j) * UX, cy + (i + j) * UY];
const SCN = {day: ['sc_day', 2560, 2048, 1282, 915, 49.5], night: ['sc_classic', 2498, 1932, 1249, 927, 37.4], war: ['sc_war', 2048, 1536, 1024, 720, 35.6]};
const DECO = [['s_tree1', -13.5, -3, 86], ['s_tree2', -12, -6.5, 78], ['s_bush', -14, 1.5, 60], ['s_stone', -9.5, -10, 72], ['s_tree3', -5, -13, 64], ['s_tree1', 3, -14, 86], ['s_trunk', 8.5, -11, 44], ['s_tree2', 13, -5, 78], ['s_mush', 14, 0, 44], ['s_tree1', 12.5, 5.5, 86], ['s_bush', 9, 10, 60], ['s_tree3', 3.5, 13.5, 64], ['s_stone', -3, 14, 72], ['s_tree2', -8, 11, 78], ['s_tree1', -12, 6.5, 86], ['s_gembox', 11, -9.5, 48]];
export const Grass = ({t = 0, dur = 10, dim = 0, night, scn, zoom = [1, 1.06], gx = 960, gy = 600, tw = 62, deco = true, children, over}) => { const z = lerp(zoom[0], zoom[1], clamp(t / Math.max(1, dur))); const key = scn || (night ? 'night' : 'day'); const [src, W, H, ox, oy, tw0] = SCN[key]; const sc = tw / tw0;
  return <AbsoluteFill style={{background: night ? '#0c1a16' : '#1c3a12', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${gx}px ${gy}px`}}>
      <Img src={staticFile(`a/photos/${src}.jpg`)} style={{position: 'absolute', left: gx - ox * sc, top: gy - oy * sc, width: W * sc, height: H * sc, maxWidth: 'none'}}/>
      {deco && key === 'day' && DECO.map(([k, i, j, w], n) => { const x = gx + (i - j) * tw * .5, y = gy + (i + j) * tw * .375; const sw = Math.sin(t * 1.3 + n) * 1.2; return <React.Fragment key={n}>
        <div style={{position: 'absolute', left: x - w * .45, top: y - w * .16, width: w * 1.15, height: w * .36, borderRadius: '50%', background: 'rgba(10,30,5,.42)', filter: 'blur(5px)'}}/>
        <Img src={staticFile(`a/sp/${k}.png`)} style={{position: 'absolute', left: x - w / 2, bottom: 1080 - y - w * .1, width: w, transformOrigin: '50% 100%', transform: k.startsWith('s_tree') ? `rotate(${sw}deg)` : 'none'}}/></React.Fragment>; })}
      {[0, 1, 2].map(n => { const x = ((t * (14 + n * 5) + n * 900) % 3200) - 800; return <div key={n} style={{position: 'absolute', left: x, top: 80 + n * 330, width: 760, height: 330, borderRadius: '50%', background: 'rgba(0,25,10,.13)', filter: 'blur(60px)'}}/>; })}
      {children}</AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 85% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.38) 100%)'}}/>
    {dim > 0 && <AbsoluteFill style={{background: `rgba(10,14,8,${dim})`}}/>}{over}
  </AbsoluteFill>; };
const Tag = ({x, y, name, sub, k, s = 34, c}) => <div style={{position: 'absolute', left: x - 300, top: y, width: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 12}px)`}}>
  <G s={s} c={c}>{name}</G>{sub && <G s={s * .78} c={'#ffe45c'} style={{marginTop: 2}}>{sub}</G>}</div>;
const WallBlock = ({x, y, k}) => <div style={{position: 'absolute', left: x - 21, top: y - 46, width: 42, height: 40, transform: `scale(${k})`, transformOrigin: '50% 100%'}}>
  <div style={{position: 'absolute', left: 2, top: 24, width: 44, height: 18, borderRadius: '50%', background: 'rgba(10,30,5,.4)', filter: 'blur(3px)'}}/>
  <Img src={staticFile('a/sp/s_wall12.png')} style={{position: 'absolute', left: 0, top: 0, width: 42}}/></div>;
// ---- the in-game screen furniture
export const Hud = ({t, c, bars = [], name, lvl, trophies, trophiesAt, battle = true, shop = true, builders, shield, at = 0, y0 = 46}) => { const k = eo5(seg(t, A(c, at), A(c, at) + .5)); if (k <= 0) return null;
  return <AbsoluteFill style={{opacity: clamp(k * 1.5)}}>
    {name && <div style={{position: 'absolute', left: 44, top: 40, display: 'flex', alignItems: 'center', gap: 16, transform: `translateX(${(1 - k) * -60}px)`}}>
      <div style={{width: 92, height: 92, borderRadius: 46, background: 'radial-gradient(circle at 40% 32%, #6cc8ff 0%, #2478d6 70%)', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 5px 0 rgba(255,255,255,.4)'}}><G s={44}>{lvl ?? 1}</G></div>
      <div><G s={38}>{name}</G>{trophies != null && <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 6}}><Sp k={'s_cup'} w={30}/><G s={32}>{fmt(lerp(0, trophies, eo(seg(t, A(c, trophiesAt, 0), A(c, trophiesAt, 0) + 1))))}</G></div>}</div></div>}
    {(builders || shield) && <div style={{position: 'absolute', left: 0, right: 0, top: 44, display: 'flex', justifyContent: 'center', gap: 26}}>
      {builders && <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '6px 22px 6px 8px', borderRadius: 16, background: 'rgba(24,16,8,.82)', border: `3px solid ${INK}`}}><Sp k={'s_builder_hut'} w={46}/><G s={34}>{builders}</G></div>}
      {shield && <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '6px 22px 6px 8px', borderRadius: 16, background: 'rgba(24,16,8,.82)', border: `3px solid ${INK}`, ...fin(t, A(c, shield.at, 0), .3)}}><Sp k={'s_shield'} w={44}/><G s={34} c={shield.c}>{shield.text}</G></div>}</div>}
    <div style={{position: 'absolute', right: 70, top: y0, display: 'flex', flexDirection: 'column', gap: 46, alignItems: 'flex-end', transform: `translateX(${(1 - k) * 60}px)`}}>
      {bars.map((b, i) => { const a = A(c, b.at, 0); const kk = b.to != null ? eo(seg(t, a, a + (b.dur ?? 1.2))) : 1; const v = b.to != null ? lerp(b.from || 0, b.to, kk) : null; const sh = b.show != null ? A(c, b.show) : (b.at != null ? a - .4 : 0);
        return <div key={i} style={{opacity: seg(t, sh, sh + .3), marginTop: b.label ? (b.h ?? 54) * .5 : 0}}><RBar k={b.k} w={b.w ?? 430} h={b.h ?? 54} label={b.label} frac={(b.frac ?? 1) * (b.to != null ? kk : 1)} text={b.text ?? `${b.pre ?? ''}${fmt(v, b.dec)}${b.unit ?? ''}`}/></div>; })}</div>
    {battle && <Sp k={'s_btn_battle'} w={150} style={{position: 'absolute', left: 44, bottom: 40 - (1 - k) * 80}}/>}
    {shop && <Sp k={'s_btn_shop'} w={150} style={{position: 'absolute', right: 44, bottom: 40 - (1 - k) * 80}}/>}
  </AbsoluteFill>; };
const Big = ({t, c, big}) => { if (!big) return null; const a = A(c, big.at, 0); if (t < a) return null; const ra = A(c, big.runAt, a + .2); const k = big.to != null ? eo(seg(t, ra, ra + (big.dur ?? 1.4))) : 1; const fo = big.out != null ? 1 - seg(t, A(c, big.out), A(c, big.out) + .3) : 1;
  return <div style={{position: 'absolute', left: big.x ?? 0, top: big.y ?? 120, width: big.w ?? 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: fo}}>
    {big.top && <div style={fin(t, a, .4)}><G s={big.ts ?? 44}>{big.top}</G></div>}
    <div style={{transform: `scale(${lerp(.7, 1, pop(t, a))})`, opacity: seg(t, a, a + .2)}}><G s={big.s ?? 150} c={big.c ?? '#ffe45c'}>{big.to != null ? `${big.pre ?? ''}${fmt(lerp(big.from || 0, big.to, k), big.dec)}${big.unit ?? ''}` : big.text}</G></div>
    {big.sub && <div style={fin(t, A(c, big.subAt, a + .6), .4)}><G s={big.ss ?? 40} style={{marginTop: 6}}>{big.sub}</G></div>}</div>; };
// ---- the village
export const CcVillage = ({t, c, sd = 10, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const cx = e.cx ?? 960, cy = e.cy ?? 600; const sc = (e.sc ?? 1.32) * .84;
  const items = (e.items || []).map((it, n) => { const a = A(c, it.at, at); let i = it.i, j = it.j; if (it.to) { const m = eio(seg(t, A(c, it.moveAt), A(c, it.moveAt) + (it.moveDur ?? .9))); i = lerp(it.i, it.to[0], m); j = lerp(it.j, it.to[1], m); } return {...it, a, i, j, n}; }).sort((p, q) => (p.i + p.j) - (q.i + q.j));
  const ring = []; if (e.walls) { const r = e.walls.r, wa = A(c, e.walls.at, at), [oi, oj] = e.walls.o || [0, 0]; for (let q = -r; q <= r; q += .5) { ring.push([oi + q, oj - r], [oi + q, oj + r]); if (Math.abs(q) < r) ring.push([oi - r, oj + q], [oi + r, oj + q]); } ring.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1])); ring.forEach((w, n) => w.push(wa + n * (e.walls.per ?? .012))); }
  const sh = e.shield; const sa = sh ? A(c, sh.at) : 0; const sb = sh && sh.breakAt != null ? A(c, sh.breakAt) : 1e9; const [sx, sy] = sh ? tile(sh.i ?? 0, sh.j ?? 0, cx, cy) : [0, 0];
  const back_ = ring.filter(w => w[0] + w[1] <= (e.walls?.o?.[0] ?? 0) + (e.walls?.o?.[1] ?? 0)), front = ring.filter(w => !back_.includes(w));
  const drawW = (w, n) => { const [x, y] = tile(w[0], w[1], cx, cy); const k = pop(t, w[2], .25); return k > 0 ? <WallBlock key={'w' + n + w[0] + w[1]} x={x} y={y + 14} k={k}/> : null; };
  return <Grass t={t} dur={sd} dim={e.dim || 0} night={e.night} scn={e.scn} zoom={e.zoom} gx={cx} gy={cy} tw={UX * sc} over={<><Hud t={t} c={c} {...(e.hud || {battle: false, shop: false})}/><Big t={t} c={c} big={e.big}/>
      {e.title && <div style={{position: 'absolute', left: 0, right: 0, top: e.ty ?? (e.hud && (e.hud.shield || e.hud.builders) ? 124 : 60), display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, A(c, e.titleAt, at + .2), .4)}}><G s={e.ts ?? 64}>{e.title}</G>{e.sub && <G s={36} c={'#ffe45c'} style={{marginTop: 8, ...fin(t, A(c, e.subAt, at + .6), .4)}}>{e.sub}</G>}</div>}</>}>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: `${cx}px ${cy}px`}}>
    {back_.map(drawW)}
    {items.map(it => { const k = pop(t, it.a); if (k <= 0) return null; const fo = it.out != null ? 1 - seg(t, A(c, it.out), A(c, it.out) + .3) : 1; if (fo <= 0) return null; const [x, y] = tile(it.i, it.j, cx, cy); const w = it.w ?? 200; const lk = eo5(seg(t, A(c, it.labAt, it.a + .15), A(c, it.labAt, it.a + .15) + .4));
      const gl = it.glow != null && t >= A(c, it.glow) ? .5 + .5 * Math.sin((t - A(c, it.glow)) * 6) : 0; const br = it.dimAt != null ? lerp(1, .45, seg(t, A(c, it.dimAt), A(c, it.dimAt) + .4)) : 1;
      return <React.Fragment key={it.n}>
        {(() => { const q = clamp((t - it.a) / .5), drop = q < .45 ? 1 - eo(q / .45) : 0, sq = q >= .45 && q < 1 ? Math.sin((q - .45) / .55 * Math.PI) * .09 : 0, du = clamp((t - it.a - .2) / .7);
          return <>
        <div style={{position: 'absolute', left: x - w * .42, top: y - w * .15, width: w * 1.12, height: w * .46, borderRadius: '50%', background: 'rgba(8,28,4,.5)', filter: 'blur(9px)', opacity: clamp(q * 2) * fo * (1 - drop * .6), transform: `scale(${1 - drop * .35})`}}/>
        {du > 0 && du < 1 && <div style={{position: 'absolute', left: x - w * .7, top: y - w * .2, width: w * 1.4, height: w * .5, borderRadius: '50%', border: `${10 * (1 - du)}px solid rgba(230,215,170,${.55 * (1 - du)})`, transform: `scale(${.6 + du * .6})`, filter: 'blur(4px)'}}/>}
        <div style={{position: 'absolute', left: x - w / 2, bottom: 1080 - y - w * .16, width: w, transform: `translateY(${-drop * 140}px) scale(${1 + sq}, ${1 - sq})`, transformOrigin: '50% 100%', opacity: fo * clamp(q * 4), filter: `brightness(${br}) drop-shadow(0 0 ${gl * 26}px rgba(255,230,90,${gl}))`}}><Sp k={it.sp} w={w}/></div></>; })()}
      </React.Fragment>; })}
    {front.map(drawW)}
    {items.map(it => { const k = pop(t, it.a); if (k <= 0) return null; const fo = it.out != null ? 1 - seg(t, A(c, it.out), A(c, it.out) + .3) : 1; if (fo <= 0) return null; const [x, y] = tile(it.i, it.j, cx, cy); const w = it.w ?? 200; const lk = eo5(seg(t, A(c, it.labAt, it.a + .15), A(c, it.labAt, it.a + .15) + .4));
      return <React.Fragment key={'l' + it.n}>
        {it.label && <Tag x={x} y={y + w * .2 + 6} name={it.label} sub={it.sub} k={lk * fo} s={it.ls ?? 34}/>}
        {it.gain && t >= A(c, it.gain.at) && (() => { const g = seg(t, A(c, it.gain.at), A(c, it.gain.at) + 1.4); const ic = it.gain.ic ?? (/Elixir/.test(it.gain.text) ? 's_elixir' : /Gold/.test(it.gain.text) ? 's_gold' : null); const ga = A(c, it.gain.at);
          return <><div style={{position: 'absolute', left: x - 300, top: y - w * .9 - g * 70, width: 600, display: 'flex', justifyContent: 'center', opacity: 1 - seg(g, .75, 1)}}><G s={40} c={it.gain.c ?? '#ffe45c'}>{it.gain.text}</G></div>
            {ic && [0, 1, 2, 3, 4, 5, 6].map(n => { const q = clamp((t - ga - n * .09) / .8); if (q <= 0 || q >= 1) return null; const e2 = eio(q); const tx = cx + (1640 - cx) / sc, ty = cy + ((ic === 's_gold' ? 70 : 170) - cy) / sc; const px = lerp(x + (rnd(n + 3) - .5) * 60, tx, e2), py = lerp(y - w * .5, ty, e2) - Math.sin(q * Math.PI) * 150;
              return <Img key={n} src={staticFile(`a/sp/${ic}.png`)} style={{position: 'absolute', left: px - 20, top: py - 20, width: ic === 's_gold' ? 56 : 36, opacity: q < .9 ? 1 : (1 - q) * 10}}/>; })}</>; })()}
      </React.Fragment>; })}
    {sh && t >= sa && t < sb + .5 && (() => { const k = eo5(seg(t, sa, sa + .6)) * (1 - seg(t, sb, sb + .35)); const rx = sh.rx ?? 430, ry = sh.ry ?? 300;
      return <div style={{position: 'absolute', left: sx - rx, top: sy - ry * 1.25, width: rx * 2, height: ry * 2, borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 30%, rgba(160,220,255,.16) 0%, rgba(70,160,255,.3) 70%, rgba(120,200,255,.55) 100%)', border: '5px solid rgba(190,230,255,.85)', opacity: k, transform: `scale(${lerp(.6, 1, k)})`, boxShadow: '0 0 60px rgba(90,170,255,.5)'}}/>; })()}
    {sh && sh.breakAt != null && t >= sb && <div style={{position: 'absolute', left: sx - 110, top: sy - 330 + seg(t, sb, sb + 1.2) * 60, opacity: 1 - seg(t, sb + 1.4, sb + 1.9), transform: `rotate(${seg(t, sb, sb + 1.2) * 14}deg) scale(${pop(t, sb)})`}}><Sp k={'s_shield_broken'} w={220}/></div>}
    </div>
  </Grass>; };
// ---- the furniture over a real picture
export const CcHud = ({t, c, sd = 10, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null;
  return <AbsoluteFill>{e.bg && <AbsoluteFill><Img src={staticFile(`a/photos/${e.bg}.jpg`)} style={{width: 1920, height: 1080, objectFit: 'cover', objectPosition: e.pos || '50% 50%', transform: `scale(${lerp(1.04, 1.12, clamp(t / Math.max(1, sd)))})`, filter: `brightness(${e.b ?? .62})`}}/>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 80% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,.55) 100%)'}}/></AbsoluteFill>}
    <Hud t={t} c={c} at={at} {...(e.hud || {})}/><Big t={t} c={c} big={e.big}/>
    {e.credit && <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, display: 'flex', justifyContent: 'center'}}><P s={15} c={'rgba(255,255,255,.6)'} w={400}>{e.credit}</P></div>}</AbsoluteFill>; };
// ---- an upgrade under construction
export const CcTimer = ({t, c, sd = 10, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const steps = e.steps || []; let cur = null; steps.forEach(s => { if (t >= A(c, s.at, at)) cur = s; });
  const pa = A(c, e.gem?.pressAt, 1e9); const done = t >= pa + .15; const sa = e.strike != null ? A(c, e.strike) : 1e9; const w = (e.w ?? 380) * 1.35; const x = e.x ?? 960, y = e.y ?? 790;
  const frac = done ? 1 : (cur ? (cur.frac ?? .35) + .08 * Math.sin(t * .8) * 0 + clamp((t - A(c, cur.at, at)) * .02) : 0); const fenceK = pop(t, at + .1);
  return <Grass t={t} dur={sd} dim={e.dim ?? 0} night={e.night} over={<>{e.title && <div style={{position: 'absolute', left: 0, right: 0, top: e.hud && e.hud.builders ? 130 : 64, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, A(c, e.titleAt, at + .2))}}><G s={64}>{e.title}</G>{e.sub && <G s={40} c={'#ffe45c'} style={{marginTop: 8, ...fin(t, A(c, e.subAt, at + .5))}}>{e.sub}</G>}</div>}
      <Hud t={t} c={c} {...(e.hud || {battle: false, shop: false})}/></>}>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => { const [fx, fy] = [x + a * w * .62, y + b * w * .2 + 30]; return <div key={i} style={{position: 'absolute', left: fx - 7, top: fy - 70 * fenceK, width: 14, height: 70 * fenceK, background: '#8a5a2c', border: `3px solid ${INK}`, borderRadius: 4}}/>; })}
    {!done && <div style={{position: 'absolute', left: x - w * .62, top: y - w * .2 + 30 - 40, width: w * 1.24, height: 12, background: '#b7793b', border: `3px solid ${INK}`, borderRadius: 4, opacity: fenceK}}/>}
    <div style={{position: 'absolute', left: x - w / 2, bottom: 1080 - y - w * .16, width: w, transform: `scale(${pop(t, at)})`, transformOrigin: '50% 100%', filter: done ? `brightness(${1 + (1 - seg(t, pa + .15, pa + .8)) * .8})` : 'none'}}><Sp k={e.sp || 's_th8'} w={w}/></div>
    {!done && <div style={{position: 'absolute', left: x - w * .62, top: y + w * .2 + 30 - 40, width: w * 1.24, height: 12, background: '#b7793b', border: `3px solid ${INK}`, borderRadius: 4, opacity: fenceK}}/>}
    {cur && !done && <div style={{position: 'absolute', left: x - 300, top: y - w * 1.0 - 120, width: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - seg(t, sa + .5, sa + .9)}}>
      {e.name && <G s={44} style={{marginBottom: 8}}>{e.name}</G>}
      <div style={{position: 'relative', width: 560, height: 66, borderRadius: 14, background: 'rgba(24,16,8,.85)', border: `4px solid ${INK}`, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${clamp(frac) * 100}%`, background: 'linear-gradient(180deg, #ffd36a, #f07b12)', boxShadow: 'inset 0 4px 0 rgba(255,255,255,.4)'}}/></div>
      <div style={{position: 'relative', marginTop: -62}}><G s={50} style={{transform: `scale(${lerp(1.25, 1, seg(t, A(c, cur.at, at), A(c, cur.at, at) + .25))})`}}>{cur.text}</G>
        {t >= sa && <div style={{position: 'absolute', left: -14, right: -14, top: 24, height: 10, background: '#ff3b2a', border: `2px solid ${INK}`, borderRadius: 4, transformOrigin: '0 50%', transform: `scaleX(${seg(t, sa, sa + .25)}) rotate(-4deg)`}}/>}</div></div>}
    {done && <div style={{position: 'absolute', left: x - 400, top: y - w * 1.0 - 100, width: 800, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, pa + .15)})`}}><G s={70} c={'#a5f25f'}>{e.gem?.done ?? 'Done!'}</G></div>}
    {e.gem && t >= A(c, e.gem.at) && <div style={{position: 'absolute', left: x + w * .75, top: y - w * .5, transform: `scale(${pop(t, A(c, e.gem.at))})`, transformOrigin: '0 50%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <G s={32}>{e.gem.label ?? 'Finish now'}</G><Btn w={e.gem.bw ?? 250} h={84} press={pressK(t, e.gem.pressAt != null ? pa : null)}>{e.gem.cost}<Sp k={'s_gem'} w={44} style={{marginLeft: 8}}/></Btn></div>}
    {(e.notes || []).map((n, i) => t >= A(c, n.at) ? <div key={i} style={{position: 'absolute', left: n.x ?? 150, top: n.y ?? 420 + i * 110, ...fin(t, A(c, n.at), .3)}}><G s={n.s ?? 54} c={n.c}>{n.text}</G>{n.sub && <G s={30} c={'#ffe45c'}>{n.sub}</G>}</div> : null)}
  </Grass>; };
// ---- the shop
export const CcShop = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .45)); const items = e.items || []; const n = items.length; const W = e.w ?? Math.min(1700, 140 + n * 400), cw = (W - 100 - (n - 1) * 28) / n; const H = e.h ?? 700;
  return <AbsoluteFill><AbsoluteFill style={{background: `rgba(8,10,6,${(e.veil ?? .55) * clamp(k * 1.5)})`}}/>
    <Panel w={W} h={H} title={e.title ?? 'Shop'} k={k} x={e.x} y={e.y} z={e.z}>
      <div style={{position: 'absolute', left: 44, right: 44, top: 34, bottom: e.foot ? 104 : 34, display: 'flex', gap: 28}}>{items.map((it, i) => { const a = it.hold ? A(c, it.at, at + .3) : Math.min(A(c, it.at, at + .3 + i * .15), at + .5 + i * .45); const kk = pop(t, a, .32); const pr = pressK(t, it.pressAt != null ? A(c, it.pressAt) : null); const sold = it.pressAt != null && t >= A(c, it.pressAt) + .25;
        return <div key={i} style={{width: cw, borderRadius: 22, border: `5px solid ${INK}`, background: it.hot ? 'linear-gradient(180deg, #ffe680 0%, #f2a51c 100%)' : 'linear-gradient(180deg, #7fb6ee 0%, #3c6fb8 100%)', boxShadow: 'inset 0 5px 0 rgba(255,255,255,.35)', transform: `scale(${kk})`, opacity: clamp(kk * 2), display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '18px 10px 20px', position: 'relative'}}>
          <G s={it.ns ?? 36} style={{textAlign: 'center', whiteSpace: 'pre-line'}}>{it.name}</G>
          <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{it.sp ? <Sp k={it.sp} w={it.sw ?? Math.min(cw * .62, 230)}/> : <G s={it.bs ?? 96} c={'#fff'}>{it.big}</G>}</div>
          {it.qty && <G s={it.qs ?? 44} c={'#ffe45c'} style={{marginBottom: 14}}>{it.qty}</G>}
          <Btn w={cw - 50} h={84} c={sold ? 'grey' : (it.c || 'green')} press={pr} s={it.ps ?? 44}>{sold && it.sold ? it.sold : it.price}</Btn>
          {it.tag && <div style={{position: 'absolute', left: -14, top: -18, transform: 'rotate(-8deg)', padding: '4px 16px', borderRadius: 12, background: '#e0382a', border: `4px solid ${INK}`, ...fin(t, A(c, it.tagAt, a + .4), .25)}}><G s={28}>{it.tag}</G></div>}</div>; })}</div>
      {e.foot && <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, display: 'flex', justifyContent: 'center', ...fin(t, A(c, e.footAt, at + 1), .4)}}><B s={40}>{e.foot}</B></div>}
    </Panel></AbsoluteFill>; };
// ---- the end-of-battle screen
export const CcResult = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const bad = e.bad; const stars = e.stars || []; const rows = e.rows || [];
  return <AbsoluteFill><AbsoluteFill style={{background: `rgba(8,10,6,${(e.veil ?? .7) * clamp(k * 1.5)})`}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: e.y ?? 110, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{display: 'flex', gap: 18, alignItems: 'flex-end', height: 190}}>{[0, 1, 2].map(i => { const sa = stars[i] != null ? A(c, stars[i]) : 1e9; const on = t >= sa; const kk = on ? pop(t, sa, .4) : 1; const big = i === 1;
        return <div key={i} style={{transform: `translateY(${big ? -26 : 0}px) rotate(${(i - 1) * 12}deg) scale(${on ? lerp(1.6, 1, clamp(kk)) : 1})`, opacity: clamp(k * 2)}}><Star s={big ? 170 : 140} on={on ? 1 : 0}/></div>; })}</div>
      <div style={{marginTop: -20, padding: '10px 90px 16px', background: bad ? 'linear-gradient(180deg, #e5503e, #a81c12)' : 'linear-gradient(180deg, #ffd24a, #e89b0c)', border: `5px solid ${INK}`, borderRadius: 18, boxShadow: `0 8px 0 ${INK}, inset 0 5px 0 rgba(255,255,255,.4)`, transform: `scale(${pop(t, at + .1)})`}}><G s={e.ts ?? 84}>{e.title}</G></div>
      {e.sub && <div style={{marginTop: 26, ...fin(t, A(c, e.subAt, at + .5), .4)}}><G s={40} c={'#ffe45c'}>{e.sub}</G></div>}
      <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center'}}>{rows.map((r, i) => { const a = A(c, r.at, at + .8 + i * .4); if (t < a - .3) return <div key={i} style={{height: r.h ?? 70}}/>; const kk = r.to != null ? eo(seg(t, a, a + (r.dur ?? 1.1))) : 1;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, height: r.h ?? 70, ...fin(t, a - .3, .3)}}><G s={r.ls ?? 40} style={{width: r.lw ?? 620, textAlign: 'right'}}>{r.label}</G>
          <RBar k={r.k || 'gold'} w={r.w ?? 520} h={r.h ? r.h * .86 : 60} frac={(r.frac ?? 1) * kk} text={r.text ?? `${r.pre ?? ''}${fmt(lerp(r.from || 0, r.to ?? 0, kk), r.dec)}${r.unit ?? ''}`}/></div>; })}</div>
      {e.btn && <div style={{marginTop: 40, transform: `scale(${pop(t, A(c, e.btnAt, at + 1.6))})`}}><Btn w={e.bw ?? 360} h={90} c={e.bc} press={pressK(t, e.pressAt != null ? A(c, e.pressAt) : null)}>{e.btn}</Btn></div>}
    </div></AbsoluteFill>; };
// ---- the clan war screen
export const CcWar = ({t, c, sd = 10, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const n = e.n ?? 5; const hits = (e.hits || []).map(h => ({...h, a: A(c, h.at)})); const sc = s => hits.filter(h => h.side === s && t >= h.a).reduce((m, h) => m + h.stars, 0);
  let ph = null; (e.phases || []).forEach(p => { if (t >= A(c, p.at, at)) ph = p; }); const k = eo5(seg(t, at, at + .5));
  const col = (side) => <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: side ? 'flex-start' : 'flex-end'}}>{Array.from({length: n}, (_, r) => { const hs = hits.filter(h => h.side !== side && h.row === r && t >= h.a); const st = hs.reduce((m, h) => Math.max(m, h.stars), 0); const la = hs.length ? Math.max(...hs.map(h => h.a)) : 0; const rk = eo5(seg(t, at + .2 + r * .07, at + .6 + r * .07));
    return <div key={r} style={{display: 'flex', flexDirection: side ? 'row' : 'row-reverse', alignItems: 'center', gap: 16, padding: '8px 20px', width: 560, borderRadius: 18, background: side ? 'rgba(160,50,40,.78)' : 'rgba(40,90,170,.78)', border: `4px solid ${INK}`, opacity: clamp(rk * 1.5), transform: `translateX(${(1 - rk) * (side ? 60 : -60)}px) scale(${hs.length ? lerp(1.07, 1, seg(t, la, la + .3)) : 1})`}}>
      <G s={34} style={{width: 44, textAlign: 'center'}}>{r + 1}</G><Sp k={(e.ths || ['s_th9', 's_th9', 's_th8', 's_th8', 's_th7'])[r % 5]} w={78}/>
      <div style={{display: 'flex', gap: 4, flex: 1, justifyContent: 'center'}}>{[0, 1, 2].map(q => <div key={q} style={{transform: `scale(${q < st ? lerp(1.7, 1, seg(t, la + q * .12, la + q * .12 + .25)) : 1})`}}><Star s={54} on={q < st && t >= la + q * .12 ? 1 : 0}/></div>)}</div></div>; })}</div>;
  return <Grass t={t} dur={sd} scn={"war"} gy={640} tw={66} dim={.2} over={<>
    <div style={{position: 'absolute', left: 0, right: 0, top: 36, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, opacity: clamp(k * 1.5)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}><G s={46} c={'#8fd0ff'}>{e.a?.name ?? 'Your clan'}</G><Star s={64}/><G s={72}>{(e.a?.base ?? 0) + sc(0)}</G></div>
      <G s={54} c={'#ffe45c'}>VS</G>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}><G s={72}>{(e.b?.base ?? 0) + sc(1)}</G><Star s={64}/><G s={46} c={'#ff9a88'}>{e.b?.name ?? 'Enemy clan'}</G></div></div>
    {ph && <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center'}}><div style={{padding: '8px 40px', borderRadius: 16, background: 'rgba(24,16,8,.85)', border: `4px solid ${INK}`, display: 'flex', gap: 22, alignItems: 'center', transform: `scale(${lerp(1.2, 1, seg(t, A(c, ph.at, at), A(c, ph.at, at) + .25))})`}}><G s={40} c={ph.c ?? '#fff'}>{ph.text}</G>{ph.timer && <G s={40} c={'#ffe45c'}>{ph.timer}</G>}</div></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', gap: 110}}>{col(0)}{col(1)}</div>
    {e.foot && <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, display: 'flex', justifyContent: 'center', ...fin(t, A(c, e.footAt, at + 1), .4)}}><G s={46}>{e.foot}</G></div>}</>}/>; };
// ---- the clan chat panel
export const CcChat = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const W = e.w ?? 760; const msgs = (e.msgs || []).filter(m => t >= A(c, m.at, at + .4)); const right = e.side === 'right';
  return <AbsoluteFill>
    <div style={{position: 'absolute', [right ? 'right' : 'left']: -6 - (1 - k) * W, top: 0, bottom: 0, width: W, background: INK}}>
      <div style={{position: 'absolute', inset: `0 6px 0 6px`, background: 'linear-gradient(180deg, #4b423a 0%, #3a332d 100%)'}}>
        <div style={{height: 110, background: 'linear-gradient(180deg, #8f8478 0%, #6f655a 100%)', borderBottom: `5px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px'}}>
          <div style={{width: 74, height: 82, borderRadius: '14px 14px 38px 38px', background: `linear-gradient(180deg, ${e.badge?.[0] ?? '#ffd24a'}, ${e.badge?.[1] ?? '#d42b1e'})`, border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Star s={44}/></div>
          <div><G s={48}>{e.clan ?? 'Clan'}</G>{e.info && <P s={26} c={'#f4e6c8'}>{e.info}</P>}</div></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 115, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 24px 30px', gap: 22}}>
          {msgs.slice(-(e.max ?? 5)).map((m, i) => { const a = A(c, m.at, at + .4); const kk = eo5(seg(t, a, a + .35)); const base = {opacity: clamp(kk * 1.6), transform: `translateY(${(1 - kk) * 26}px)`};
            if (m.kind === 'join') return <div key={m.text + i} style={{...base, textAlign: 'center', padding: '6px 0'}}><B s={40} c={m.c ?? '#2f8a1e'}>{m.text}</B></div>;
            const fr = m.to != null ? eo(seg(t, A(c, m.fillAt, a + .5), A(c, m.fillAt, a + .5) + (m.dur ?? 1))) : 0;
            return <div key={m.text + i} style={{...base, borderRadius: 18, background: m.me ? '#3d4a2f' : '#2c2724', boxShadow: 'inset 0 3px 8px rgba(0,0,0,.5), 0 2px 0 rgba(255,255,255,.1)', border: `3.5px solid ${INK}`, padding: '14px 22px 16px'}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}><B s={38} c={m.nc ?? '#2a5ea8'}>{m.name}</B>{m.role && <B s={28} c={'#9a8358'}>{m.role}</B>}</div>
              <B s={m.s ?? 46} style={{marginTop: 4}}>{m.type ? typed(m.text, t, a + .2, m.type) : m.text}</B>
              {m.kind === 'req' && <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 12}}>
                <div style={{position: 'relative', flex: 1, height: 40, borderRadius: 10, background: 'rgba(24,16,8,.82)', border: `3px solid ${INK}`, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fr * 100 * (m.frac ?? 1)}%`, background: 'linear-gradient(180deg, #c4f55a, #62b81c)'}}/><G s={26} style={{position: 'absolute', left: 0, right: 0, top: 4, textAlign: 'center'}}>{Math.round(fr * m.to)}/{m.of}</G></div>
                <Btn w={170} h={56} s={30} press={pressK(t, A(c, m.fillAt, a + .5))}>Donate</Btn></div>}</div>; })}</div></div></div>
    {e.big && <div style={{position: 'absolute', left: right ? 0 : W, right: right ? W : 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...fin(t, A(c, e.big.at, at + .6), .4)}}>
      {e.big.top && <G s={40}>{e.big.top}</G>}<G s={e.big.s ?? 110} c={e.big.c ?? '#ffe45c'} style={{textAlign: 'center'}}>{e.big.text}</G>{e.big.sub && <G s={38} style={{marginTop: 10, textAlign: 'center', ...fin(t, A(c, e.big.subAt, at + 1), .4)}}>{e.big.sub}</G>}</div>}
  </AbsoluteFill>; };
// ---- Town Hall levels along a road
export const CcTh = ({t, c, sd = 10, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const items = e.items || []; const gap = e.gap ?? 520; let fx = e.f0 ?? 0, prev = fx; let ft = at; (e.cam || []).forEach(m => { const a = A(c, m.at); if (t >= a) { prev = fx; fx = m.i; ft = a; } });
  const f = lerp(prev, fx, eio(seg(t, ft, ft + (e.travel ?? .9)))); const y = e.y ?? 720;
  return <Grass t={t} dur={sd} zoom={[1, 1]} dim={e.dim ?? 0} night={e.night} over={<>{e.title && <div style={{position: 'absolute', left: 0, right: 0, top: 64, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, A(c, e.titleAt, at + .2))}}><G s={60}>{e.title}</G>{e.sub && <G s={36} c={'#ffe45c'} style={{marginTop: 8, ...fin(t, A(c, e.subAt, at + .5))}}>{e.sub}</G>}</div>}<Big t={t} c={c} big={e.big}/></>}>
    {items.map((it, i) => { const a = A(c, it.at, at + i * .08); const k = pop(t, a); if (k <= 0) return null; const x = 960 + (i - f) * gap; if (x < -400 || x > 2320) return null; const d = Math.abs(i - f); const hot = clamp(1 - d); const w = (it.w ?? 380) * lerp(.7, 1.12, hot); const lit = it.dimmed ? .5 : lerp(.62, 1, hot);
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: x - w * .5, top: y - w * .1, width: w, height: w * .34, borderRadius: '50%', background: 'rgba(40,30,10,.34)', filter: 'blur(6px)'}}/>
        <div style={{position: 'absolute', left: x - w / 2, bottom: 1080 - y - w * .12, width: w, transform: `scale(${k})`, transformOrigin: '50% 100%', filter: `brightness(${lit})`}}><Sp k={it.sp} w={w}/></div>
        <div style={{position: 'absolute', left: x - 260, top: y + 96, width: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: lerp(.55, 1, hot) * clamp(k)}}><G s={lerp(34, 54, hot)}>{it.label}</G>{it.sub && <G s={lerp(28, 44, hot)} c={'#ffe45c'} style={{marginTop: 4}}>{it.sub}</G>}{it.note && hot > .6 && <G s={34} c={'#fff'} style={{marginTop: 6, ...fin(t, A(c, it.noteAt, a + .5), .3)}}>{it.note}</G>}</div></React.Fragment>; })}
  </Grass>; };
// ---- the league staircase
export const CcLeague = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const W = e.w ?? 1500, H = W * 582 / 1900, x0 = (1920 - W) / 2, y0 = e.y ?? 300; const st = e.stops || []; let cur = 0, prev = 0, ct = at; st.forEach((s, i) => { const a = A(c, s.at, at); if (t >= a) { prev = cur; cur = i; ct = a; } });
  const m = eio(seg(t, ct, ct + .8)); const px = lerp(st[prev]?.x ?? 0, st[cur]?.x ?? 0, m), py = lerp(st[prev]?.y ?? 1, st[cur]?.y ?? 1, m);
  return <AbsoluteFill><AbsoluteFill style={{background: `rgba(8,10,6,${(e.veil ?? .55) * clamp(k * 1.5)})`}}/>
    {e.title && <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, at + .1)}}><G s={60}>{e.title}</G>{e.sub && <G s={36} c={'#ffe45c'} style={{marginTop: 8}}>{e.sub}</G>}</div>}
    <div style={{position: 'absolute', left: x0, top: y0, width: W, opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 30}px)`}}><Sp k={'s_leagues'} w={W}/></div>
    {st.length > 0 && <div style={{position: 'absolute', left: x0 + px * W - 300, top: y0 + py * H - 250, width: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: seg(t, A(c, st[0].at, at), A(c, st[0].at, at) + .3)}}>
      <G s={e.ls ?? 84} c={'#ffe45c'}>{st[m > .5 ? cur : prev].label}</G><G s={36}>{st[m > .5 ? cur : prev].sub}</G>
      <div style={{width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `34px solid #ffe45c`, marginTop: 8, filter: `drop-shadow(0 4px 0 ${INK})`}}/></div>}
    {e.foot && <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center', ...fin(t, A(c, e.footAt, at + 1), .4)}}><G s={46}>{e.foot}</G></div>}
  </AbsoluteFill>; };
// ---- storages and their big bars
export const CcBars = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const rows = e.rows || []; const H = e.h ?? 96; const W = e.w ?? 1050;
  return <AbsoluteFill>{e.veil !== 0 && <AbsoluteFill style={{background: `rgba(8,10,6,${(e.veil ?? .5) * clamp(k * 1.5)})`}}/>}
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: e.gap ?? 74, transform: `translateY(${e.dy ?? 20}px)`}}>
      {e.title && <div style={{...fin(t, at + .1), marginBottom: -20, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><G s={e.ts ?? 62}>{e.title}</G>{e.sub && <G s={36} c={'#ffe45c'} style={{marginTop: 6, ...fin(t, A(c, e.subAt, at + .5))}}>{e.sub}</G>}</div>}
      {rows.map((r, i) => { const a = A(c, r.at, at + .4 + i * .5); const sh = A(c, r.show, a - .4); const kk = r.to != null ? eo(seg(t, a, a + (r.dur ?? 1.3))) : seg(t, a, a + .3); const pk = pop(t, sh);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 40, opacity: seg(t, sh, sh + .25), marginTop: H * .3}}>
          {r.sp && <div style={{width: H * 1.9, display: 'flex', justifyContent: 'center', transform: `scale(${pk})`, transformOrigin: '50% 100%'}}><Sp k={r.sp} w={r.sw ?? H * 1.7}/></div>}
          <div><RBar k={r.k || 'gold'} w={W} h={H} label={r.label} frac={(r.frac ?? 1) * (r.to != null ? kk : 1)} text={r.text ?? `${r.pre ?? ''}${fmt(lerp(r.from || 0, r.to ?? 0, kk), r.dec)}${r.unit ?? ''}`}/>
            {r.sub && <div style={{marginTop: 10, ...fin(t, A(c, r.subAt, a + (r.dur ?? 1.3)), .3)}}><G s={30} c={'#ffe45c'} style={{textAlign: 'right', paddingRight: H}}>{r.sub}</G></div>}</div></div>; })}
      {e.foot && <div style={fin(t, A(c, e.footAt, at + 2), .4)}><G s={44}>{e.foot}</G></div>}
    </AbsoluteFill></AbsoluteFill>; };
// ---- the Gold Pass track
export const CcPass = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const items = e.items || []; const n = e.n ?? Math.max(5, items.length + 1); const W = 1560, x0 = 180; let prog = 0; items.forEach((it, i) => { const a = A(c, it.at, at + 1 + i); prog = Math.max(prog, (it.node ?? i + 1) * eo(seg(t, a - .5, a))); });
  return <AbsoluteFill><AbsoluteFill style={{background: `rgba(8,10,6,${(e.veil ?? .6) * clamp(k * 1.5)})`}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, opacity: clamp(k * 1.5)}}>
      <Sp k={'s_goldpass'} w={150} style={{transform: `scale(${pop(t, at + .1)}) rotate(${Math.sin(t * 1.3) * 3}deg)`}}/>
      <div><G s={84} c={'#ffe45c'}>{e.title ?? 'Gold Pass'}</G>{e.sub && <G s={38} style={fin(t, A(c, e.subAt, at + .5))}>{e.sub}</G>}</div>
      {e.price && <div style={{marginLeft: 30, transform: `scale(${pop(t, A(c, e.priceAt, at + .8))})`}}><Btn w={270} h={96} press={pressK(t, e.pressAt != null ? A(c, e.pressAt) : null)}>{e.price}</Btn></div>}</div>
    <div style={{position: 'absolute', left: x0 - 30, top: 668, width: W + 60, height: 44, borderRadius: 22, background: 'rgba(24,16,8,.85)', border: `4px solid ${INK}`, overflow: 'hidden', opacity: clamp(k * 1.5)}}><div style={{width: `${clamp((prog / (n - 1)) * (W / (W + 60)) + 30 / (W + 60)) * 100}%`, height: '100%', background: 'linear-gradient(180deg, #ffe45c, #f2a900)', boxShadow: 'inset 0 5px 0 rgba(255,255,255,.4)'}}/></div>
    {Array.from({length: n}, (_, i) => { const x = x0 + i * W / (n - 1); const on = prog >= i - .02; const it = items.find((q, qi) => (q.node ?? qi + 1) === i); const a = it ? A(c, it.at, at + 1) : 0;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: x - 34, top: 656, width: 68, height: 68, borderRadius: 34, background: on ? 'radial-gradient(circle at 40% 30%, #fff3a0, #f2a900)' : '#5a5d68', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.5)}}><G s={32}>{i + 1}</G></div>
        {it && t >= a && <div style={{position: 'absolute', left: x - 190, top: 300, width: 380, height: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', transform: `scale(${pop(t, a)})`, transformOrigin: '50% 100%'}}>
          <div style={{width: 360, borderRadius: 22, border: `5px solid ${INK}`, background: 'linear-gradient(180deg, #ffe680 0%, #f2a51c 100%)', boxShadow: 'inset 0 5px 0 rgba(255,255,255,.4)', padding: '18px 10px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            {it.sp && <Sp k={it.sp} w={it.sw ?? 110} style={{marginBottom: 6}}/>}<G s={it.s ?? 66}>{it.label}</G><G s={28} style={{marginTop: 4, textAlign: 'center', whiteSpace: 'pre-line'}}>{it.sub}</G></div>
          <div style={{width: 8, height: 30, background: INK}}/></div>}
        {e.free && i < (e.free.length) && <div style={{position: 'absolute', left: x - 120, top: 750, width: 240, display: 'flex', justifyContent: 'center', opacity: clamp(k * 1.5) * (on ? 1 : .45)}}><G s={26}>{e.free[i]}</G></div>}</React.Fragment>; })}
    {e.foot && <div style={{position: 'absolute', left: 0, right: 0, bottom: 80, display: 'flex', justifyContent: 'center', ...fin(t, A(c, e.footAt, at + 2), .4)}}><G s={46}>{e.foot}</G></div>}
  </AbsoluteFill>; };
// ---- the searching clouds
const Cloud = ({x, y, s, o = 1}) => <div style={{position: 'absolute', left: x - s, top: y - s * .5, width: s * 2, height: s, opacity: o}}>
  {[[0, .35, .9], [.28, .05, 1.05], [.62, .22, .95], [.9, .42, .8], [.45, .45, 1.1]].map(([a, b, r], i) => <div key={i} style={{position: 'absolute', left: a * s, top: b * s * .6, width: s * r * .7, height: s * r * .62, borderRadius: '50%', background: 'radial-gradient(circle at 40% 30%, #ffffff 0%, #eef4fb 60%, #cfdcec 100%)'}}/>)}</div>;
export const CcClouds = ({t, c, sd = 6, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const op = e.open != null ? A(c, e.open) : 1e9; const cl = eo(seg(t, at, at + (e.close ?? .7))) * (1 - eio(seg(t, op, op + .9))); if (cl <= 0 && t > op) return null;
  return <AbsoluteFill style={{overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #58a6ee 0%, #9fd0f8 100%)', opacity: clamp(cl * 1.2)}}/>
    {Array.from({length: 22}, (_, i) => { const row = i % 5, side = i % 2 ? 1 : -1; const bx = 960 + side * (rnd(i) * 900), by = 80 + row * 230 + rnd(i + 4) * 80, s = 300 + rnd(i + 8) * 260;
      return <Cloud key={i} x={bx + side * (1 - cl) * 1500 + Math.sin(t * .4 + i) * 20} y={by} s={s}/>; })}
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(cl * 2 - .8)}}>
      {e.top && <G s={44}>{e.top}</G>}<G s={e.s ?? 96} style={{textAlign: 'center'}}>{e.text}{e.dots ? '.'.repeat(1 + Math.floor(t * 2.5) % 3) : ''}</G>{e.sub && <G s={42} c={'#ffe45c'} style={{marginTop: 14, ...fin(t, A(c, e.subAt, at + .8), .3)}}>{e.sub}</G>}</AbsoluteFill>
  </AbsoluteFill>; };
// ---- the dialog window
export const CcPopup = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const out = e.close != null ? 1 - eo(seg(t, A(c, e.close), A(c, e.close) + .25)) : 1; const k = eo5(seg(t, at, at + .4)) * out; if (k <= 0) return null; const W = e.w ?? 1100, H = e.h ?? 620; const lines = e.lines || []; const btns = e.btns || [];
  return <AbsoluteFill>{e.veil !== 0 && <AbsoluteFill style={{background: `rgba(8,10,6,${(e.veil ?? .55) * clamp(k * 1.5)})`}}/>}
    <Panel w={W} h={H} title={e.title} k={k} x={e.x} y={e.y} z={e.z}>
      <div style={{position: 'absolute', left: 50, right: 50, top: 30, bottom: btns.length ? 140 : 30, display: 'flex', flexDirection: e.sp ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: e.gap ?? 22}}>
        {e.sp && <div style={{transform: `scale(${pop(t, at + .2)})`, flexShrink: 0}}><Sp k={e.sp} w={e.sw ?? 240}/></div>}
        <div style={{display: 'flex', flexDirection: 'column', alignItems: e.sp || e.left ? 'flex-start' : 'center', gap: e.gap ?? 18}}>{lines.map((l, i) => { const a0 = A(c, l.at, at + .3 + i * .25); const a = l.hold ? a0 : Math.min(a0, at + .45 + i * .4); const dn = l.strike != null && t >= A(c, l.strike);
          return <div key={i} style={{position: 'relative', opacity: seg(t, a, a + .25) * (dn ? .55 : 1), transform: `translateX(${(1 - eo5(seg(t, a, a + .35))) * 30}px)`, display: 'flex', alignItems: 'center', gap: 18}}>
            {l.sp && <Sp k={l.sp} w={l.sw ?? 64}/>}{l.g ? <G s={l.s ?? 60} c={l.c ?? '#ffe45c'}>{l.to != null ? `${l.pre ?? ''}${fmt(lerp(0, l.to, eo(seg(t, a, a + (l.dur ?? 1.1)))), l.dec)}${l.unit ?? ''}` : l.text}</G> : <B s={l.s ?? 42} c={l.c} style={{textAlign: e.sp || e.left ? 'left' : 'center'}}>{l.type ? typed(l.text, t, a, l.type) : l.text}</B>}
            {l.strike != null && <div style={{position: 'absolute', left: -8, right: -8, top: '52%', height: 7, background: '#e0382a', border: `2px solid ${INK}`, borderRadius: 4, transformOrigin: '0 50%', transform: `scaleX(${seg(t, A(c, l.strike), A(c, l.strike) + .25)})`}}/>}
            {l.badge && t >= A(c, l.badgeAt, a0 + .3) && <div style={{marginLeft: 10, padding: '2px 14px', borderRadius: 10, background: l.bc ?? '#e0382a', border: `3px solid ${INK}`, transform: `scale(${pop(t, A(c, l.badgeAt, a0 + .3))}) rotate(-4deg)`}}><G s={26}>{l.badge}</G></div>}</div>; })}</div></div>
      {btns.length > 0 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center', gap: 40}}>{btns.map((b, i) => <div key={i} style={{transform: `scale(${pop(t, A(c, b.at, at + .6))})`}}><Btn w={b.w ?? 300} h={88} c={b.c} press={pressK(t, b.pressAt != null ? A(c, b.pressAt) : null)}>{b.text}</Btn></div>)}</div>}
    </Panel></AbsoluteFill>; };
// ---- a 2011 browser with a Facebook-era game canvas
export const CcBrowser = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const W = e.w ?? 1380, H = e.h ?? 820; const ua = A(c, e.urlAt, at + .4); const ca = e.closeAt != null ? A(c, e.closeAt) : 1e9; const dead = t >= ca;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 30 + (e.dy ?? 0)}px) scale(${lerp(1, 1.03, clamp(t / 12))})`}}>
    <div style={{width: W, height: H, borderRadius: 10, overflow: 'hidden', background: '#dfe6f0', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px #6f7f95', fontFamily: 'Arial, Helvetica, sans-serif'}}>
      <div style={{height: 40, background: 'linear-gradient(180deg, #c9d8ee, #aebfd9)', display: 'flex', alignItems: 'flex-end', padding: '0 12px', gap: 4}}>
        <div style={{width: 250, height: 30, borderRadius: '7px 7px 0 0', background: '#f2f5fa', border: '1px solid #8f9db3', borderBottom: 'none', padding: '6px 12px', fontSize: 15, color: '#222', whiteSpace: 'nowrap', overflow: 'hidden'}}>{e.tab ?? 'Gunshine'}</div>
        <div style={{flex: 1}}/><div style={{display: 'flex', gap: 6, paddingBottom: 9}}>{['#e8eef7', '#e8eef7', '#d9534f'].map((q, i) => <div key={i} style={{width: 26, height: 16, borderRadius: 3, background: q, border: '1px solid #7f8da3'}}/>)}</div></div>
      <div style={{height: 44, background: '#f2f5fa', borderBottom: '1px solid #a9b6c9', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px'}}>
        <div style={{fontSize: 22, color: '#6b7a90'}}>&#9664; &#9654; &#8635;</div><div style={{flex: 1, height: 28, borderRadius: 3, background: '#fff', border: '1px solid #a9b6c9', padding: '4px 10px', fontSize: 17, color: '#222'}}>{typed(e.url ?? 'apps.facebook.com/gunshine', t, ua, e.type ?? .9)}</div></div>
      <div style={{height: 46, background: '#3b5998', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 26}}><div style={{width: 150, height: 22, borderRadius: 3, background: 'rgba(255,255,255,.9)'}}/><div style={{width: 380, height: 26, borderRadius: 3, background: '#fff'}}/><div style={{flex: 1}}/><div style={{color: '#d8dfea', fontSize: 15, fontWeight: 700}}>Home &nbsp; Profile &nbsp; Games</div></div>
      <div style={{position: 'relative', height: H - 130, background: '#e9ebee', display: 'flex', justifyContent: 'center', paddingTop: 20}}>
        <div style={{position: 'relative', width: W - 320, height: H - 180, background: 'radial-gradient(ellipse at 50% 40%, #2f3c4c 0%, #121820 100%)', border: '1px solid #8793a6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', filter: dead ? `grayscale(${seg(t, ca, ca + .4)}) brightness(${lerp(1, .5, seg(t, ca, ca + .4))})` : 'none'}}>
          <div style={{fontFamily: 'Impact, Arial Black, sans-serif', fontSize: 120, color: '#f0c040', letterSpacing: 6, textShadow: '0 6px 0 #5a3d00', ...fin(t, A(c, e.nameAt, ua + 1), .4)}}>{e.name ?? 'GUNSHINE'}</div>
          {(e.rows || []).map((r, i) => <div key={i} style={{fontSize: 26, color: '#c9d3df', marginTop: 14, ...fin(t, A(c, r.at, ua + 1.4 + i * .4), .3)}}>{r.text}</div>)}
          <div style={{width: 420, height: 16, borderRadius: 8, background: '#000', border: '1px solid #55657a', marginTop: 36, overflow: 'hidden'}}><div style={{width: `${dead ? 0 : (40 + 50 * seg(t, ua + 1, ua + 6))}%`, height: '100%', background: '#f0c040'}}/></div></div>
        <div style={{width: 200, marginLeft: 16, display: 'flex', flexDirection: 'column', gap: 12}}>{[0, 1, 2, 3].map(i => <div key={i} style={{height: 96, background: '#fff', border: '1px solid #c5cbd6'}}><div style={{margin: 10, width: 120, height: 10, background: '#c9d0dc'}}/><div style={{margin: 10, width: 160, height: 10, background: '#dfe3ea'}}/></div>)}</div>
        {dead && <div style={{position: 'absolute', left: 0, right: 200, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{background: '#fff', border: '1px solid #8793a6', boxShadow: '0 10px 40px rgba(0,0,0,.4)', padding: '34px 50px', textAlign: 'center', transform: `scale(${pop(t, ca + .1)})`}}>
          <div style={{fontSize: 34, fontWeight: 700, color: '#1c2a47'}}>{e.deadTitle ?? 'This game is no longer available'}</div><div style={{fontSize: 24, color: '#5b6577', marginTop: 12}}>{e.deadSub}</div></div></div>}
      </div></div></AbsoluteFill>; };
// ---- a 2012 tablet or a 2015 television holding a real picture
export const CcFrame = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .55)); const tv = e.kind === 'tv'; const W = e.w ?? (tv ? 1360 : 1180), H = W * (tv ? 9 / 16 : 3 / 4) * (tv ? 1 : .98); const bz = tv ? 16 : 64;
  const ta = e.timer ? A(c, e.timer.at, at + .5) : 0; const tk = e.timer ? clamp((t - ta) / (e.timer.dur ?? 4)) : 0; const secs = e.timer ? Math.round(lerp(e.timer.from ?? 60, e.timer.to ?? 0, tk)) : 0;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.5), transform: `translate(${e.dx ?? 0}px, ${(1 - k) * 40 + (e.dy ?? 0)}px)`}}>
    <div style={{position: 'relative', width: W + bz * 2, height: H + bz * 2, borderRadius: tv ? 14 : 58, background: tv ? '#0c0c0e' : 'linear-gradient(135deg, #1b1b1f, #050506)', boxShadow: '0 60px 130px rgba(0,0,0,.75), inset 0 0 0 2px rgba(255,255,255,.12)'}}>
      <div style={{position: 'absolute', left: bz, top: bz, width: W, height: H, overflow: 'hidden', background: '#000', borderRadius: tv ? 2 : 4}}>
        {e.src && <Img src={staticFile(`a/photos/${e.src}.jpg`)} style={{width: W, height: H, objectFit: 'cover', objectPosition: e.pos || '50% 50%', transform: `scale(${lerp(1.02, 1.1, clamp((t - at) / Math.max(2, sd - at)))})`, filter: `brightness(${e.b ?? 1})`}}/>}
        {e.over && <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: e.src ? 'rgba(0,0,0,.25)' : 'transparent'}}><G s={e.os ?? 110} c={e.oc ?? '#fff'} style={{textAlign: 'center', ...fin(t, A(c, e.overAt, at + .5), .3)}}>{e.over}</G>{e.over2 && <G s={46} c={'#ffe45c'} style={{marginTop: 12, textAlign: 'center', ...fin(t, A(c, e.over2At, at + 1), .3)}}>{e.over2}</G>}</div>}
        {e.timer && <div style={{position: 'absolute', right: 26, top: 22, padding: '6px 22px', borderRadius: 12, background: 'rgba(0,0,0,.72)', ...fin(t, ta - .2, .3)}}><G s={52} c={'#ffe45c'}>0:{String(secs).padStart(2, '0')}</G></div>}
        {e.chip && <div style={{position: 'absolute', left: 26, top: 22, padding: '8px 22px', borderRadius: 12, background: 'rgba(0,0,0,.72)', ...fin(t, A(c, e.chipAt, at + .4), .3)}}><G s={38}>{e.chip}</G></div>}
      </div>
      {!tv && <div style={{position: 'absolute', right: 14, top: '50%', width: 38, height: 38, marginTop: -19, borderRadius: 19, border: '2px solid #3a3a40'}}/>}
      {tv && <div style={{position: 'absolute', left: '50%', bottom: -46, width: 380, height: 46, marginLeft: -190, background: 'linear-gradient(180deg, #1a1a1d, #0a0a0b)', clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0 100%)'}}/>}
    </div>
    {e.label && <div style={{marginTop: tv ? 70 : 30, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, A(c, e.labAt, at + .5), .4)}}><G s={e.ls ?? 54}>{e.label}</G>{e.sub && <G s={34} c={'#ffe45c'} style={{marginTop: 6, ...fin(t, A(c, e.subAt, at + .9), .3)}}>{e.sub}</G>}</div>}
  </AbsoluteFill>; };
// ---- a 2013 app-store chart with one row climbing
export const CcChart = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const n = e.n ?? 6; const rh = 118; const from = e.frm ?? n - 1, to = e.to ?? 0; const ma = A(c, e.moveAt, at + 1); const pos = lerp(from, to, eio(seg(t, ma, ma + (e.moveDur ?? 1.4)))); const W = e.w ?? 760;
  const others = Array.from({length: n}, (_, i) => i); const slot = i => { const p = i >= Math.round(pos) ? i + 1 : i; return i < pos - .5 ? i : i + (i + 1 > pos ? 1 : 0); };
  return <AbsoluteFill><AbsoluteFill style={{background: `rgba(8,10,6,${(e.veil ?? .5) * clamp(k * 1.5)})`}}/>
    <div style={{position: 'absolute', left: e.x ?? (1920 - W) / 2, top: e.y ?? 90, width: W, height: 900, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 50px 120px rgba(0,0,0,.7)', opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 30}px)`, fontFamily: 'Helvetica, Arial, sans-serif'}}>
      <div style={{height: 96, background: 'linear-gradient(180deg, #b5c0d0 0%, #6d83a3 100%)', borderBottom: '1px solid #2d3642', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 40, fontWeight: 700, textShadow: '0 -1px 0 rgba(0,0,0,.5)'}}>{e.title ?? 'Top Charts'}</div>
      <div style={{height: 64, background: '#8e9db3', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0}}>{(e.tabs ?? ['Paid', 'Free', 'Top Grossing']).map((q, i) => <div key={i} style={{padding: '8px 30px', fontSize: 26, fontWeight: 700, color: i === (e.tab ?? 2) ? '#fff' : '#e3e8f0', background: i === (e.tab ?? 2) ? '#4b6183' : '#a3b0c4', border: '1px solid #55657e'}}>{q}</div>)}</div>
      <div style={{position: 'relative', height: 740}}>
        {others.slice(0, n - 1).map(i => { const y = (i < Math.round(pos) ? i : i + 1) * rh; return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: rh, borderBottom: '1px solid #d8d8dc', background: (i % 2) ? '#f4f4f6' : '#fff', display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', transition: 'none'}}>
          <div style={{width: 44, fontSize: 34, color: '#777', textAlign: 'center'}}>{(i < Math.round(pos) ? i : i + 1) + 1}</div><div style={{width: 86, height: 86, borderRadius: 18, background: ['#c9d2de', '#d9cfc2', '#c7d9c9', '#d7c8d8', '#cfd6c2', '#d8d2c0'][i % 6]}}/><div><div style={{width: 260 - (i % 3) * 40, height: 20, borderRadius: 4, background: '#cfcfd6'}}/><div style={{width: 160, height: 14, borderRadius: 4, background: '#e2e2e8', marginTop: 12}}/></div></div>; })}
        <div style={{position: 'absolute', left: 0, right: 0, top: pos * rh, height: rh, background: '#fff8d6', borderBottom: '1px solid #d8d8dc', borderTop: '1px solid #e8dfa8', display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', boxShadow: '0 8px 30px rgba(0,0,0,.25)'}}>
          <div style={{width: 44, fontSize: 36, fontWeight: 700, color: '#222', textAlign: 'center'}}>{Math.round(pos) + 1}</div><div style={{width: 86, height: 86, borderRadius: 18, background: 'linear-gradient(180deg, #ffd24a, #d42b1e)', border: '1px solid #7a1c10', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Sp k={'s_th8'} w={70}/></div>
          <div><div style={{fontSize: 34, fontWeight: 700, color: '#111'}}>{e.name ?? 'Clash of Clans'}</div><div style={{fontSize: 22, color: '#777', marginTop: 4}}>{e.by ?? 'Supercell'}</div></div><div style={{flex: 1}}/><div style={{padding: '6px 22px', borderRadius: 8, border: '1px solid #55657e', background: 'linear-gradient(180deg, #7f97bb, #4b6183)', color: '#fff', fontSize: 24, fontWeight: 700}}>FREE</div></div>
      </div></div>
    {e.side && <div style={{position: 'absolute', left: (e.x ?? (1920 - W) / 2) + W + 60, top: 380, ...fin(t, A(c, e.side.at, at + 1), .4)}}><G s={e.side.s ?? 90} c={'#ffe45c'}>{e.side.text}</G>{e.side.sub && <G s={36} style={{marginTop: 8}}>{e.side.sub}</G>}</div>}
  </AbsoluteFill>; };
// ---- the chapter card: the game's loading screen
export const CcChapter = ({t, dur = 7, n, title, q, photo = 'ls2019', pos = '50% 40%', b = .62}) => { const typedQ = typed(q, t, 1.6, Math.max(1.2, q.length * .04)); const lk = clamp((t - .4) / Math.max(1, dur - 1.2));
  return <AbsoluteFill style={{background: '#000'}}>
    <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', objectPosition: pos, transform: `scale(${lerp(1.12, 1.03, clamp(t / dur))})`, filter: `brightness(${b})`, opacity: seg(t, 0, .8)}}/>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,.25) 60%, rgba(0,0,0,.88) 100%)'}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={fin(t, .3, .4)}><G s={54} c={'#ffe45c'}>Chapter {n}</G></div>
      <div style={{transform: `scale(${lerp(.6, 1, pop(t, .6, .5))})`, opacity: seg(t, .6, .8), marginTop: 6}}><G s={title.length > 16 ? 132 : 168} o={18}>{title}</G></div></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center', height: 60}}><G s={46}>{typedQ}</G></div>
    <div style={{position: 'absolute', left: 360, bottom: 78, width: 1200, height: 44, borderRadius: 14, background: 'rgba(24,16,8,.85)', border: `4px solid ${INK}`, overflow: 'hidden', ...fin(t, .3, .4)}}>
      <div style={{width: `${eio(lk) * 100}%`, height: '100%', background: 'linear-gradient(180deg, #ff8fd0 0%, #e0389a 100%)', boxShadow: 'inset 0 5px 0 rgba(255,255,255,.4)'}}/></div>
    <div style={{position: 'absolute', left: 360, bottom: 30, ...fin(t, .4, .4)}}><G s={30}>Loading{'.'.repeat(1 + Math.floor(t * 2.5) % 3)}</G></div>
    <div style={{position: 'absolute', right: 30, bottom: 18}}><P s={15} c={'rgba(255,255,255,.6)'} w={400}>Clash of Clans · Supercell</P></div>
  </AbsoluteFill>; };
// ---- real moving footage: a muted clip (rm/public/a/vid/<src>.mp4, constant 30 fps, made by h1/clips.py) playing from the moment the element appears.
// Full frame when the clip is HD; kind 'tv' or 'ipad' holds a smaller or older clip at its own size in a frame over a blurred copy of itself (never enlarged to full frame).
// Text over it is the game's display type: a title and a line under it, captions that follow the narration (caps), the HUD and the big counter.
export const CcVideo = ({t, c, sd = 8, ...e}) => { const {fps} = useVideoConfig(); const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + (e.fade ?? .3)); const la = A(c, e.labAt, at + .5);
  const src = e.src ? staticFile(`a/vid/${e.src}.mp4`) : null; const from = Math.round(at * fps); const ss = Math.round((e.ss || 0) * fps);
  const V = st => src ? <Sequence from={from} layout="none"><OffthreadVideo src={src} muted startFrom={ss} style={st}/></Sequence> : null;
  let cap = null; (e.caps || []).forEach(q => { if (t >= A(c, q.at, at)) cap = q; }); if (cap && cap.out != null && t >= A(c, cap.out)) cap = null;
  const fr = e.kind; const W = e.w ?? (fr === 'ipad' ? 1120 : 1380), H = fr ? W * (e.ar ?? (fr === 'ipad' ? 3 / 4 : 9 / 16)) : 0; const bz = fr === 'ipad' ? 56 : 18; const fx = (1920 - W) / 2, fy = (1080 - H) / 2 + (e.dy ?? -20);
  return <AbsoluteFill style={{opacity: o, background: src ? '#000' : 'transparent'}}>
    {!fr && V({position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', objectPosition: e.pos || '50% 50%', filter: `brightness(${e.b ?? 1})`})}
    {fr && <>{V({position: 'absolute', left: -120, top: -68, width: 2160, height: 1216, objectFit: 'cover', filter: 'blur(38px) brightness(.5) saturate(1.1)'})}
      <div style={{position: 'absolute', left: fx - bz, top: fy - bz, width: W + bz * 2, height: H + bz * 2, borderRadius: fr === 'ipad' ? 46 : 14, background: 'linear-gradient(180deg, #1c1c1f 0%, #0b0b0d 100%)', boxShadow: '0 50px 120px rgba(0,0,0,.75), inset 0 2px 0 rgba(255,255,255,.12)', transform: `scale(${lerp(.94, 1, eo5(seg(t, at, at + .5)))})`}}>
        <div style={{position: 'absolute', left: bz, top: bz, width: W, height: H, overflow: 'hidden', background: '#000', borderRadius: 4}}>{V({position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover'})}</div>
        {fr === 'tv' && <div style={{position: 'absolute', left: W / 2 + bz - 170, top: H + bz * 2, width: 340, height: 16, background: '#0b0b0d', borderRadius: '0 0 10px 10px'}}/>}</div></>}
    {!fr && src && <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 82% at 50% 48%, rgba(6,6,7,0) 55%, rgba(6,6,7,${e.vig ?? .4}) 100%)`}}/>}
    {e.veil > 0 && <AbsoluteFill style={{background: `rgba(8,10,6,${e.veil})`}}/>}
    {(e.title || cap) && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,6,7,.66) 0%, rgba(6,6,7,.3) 18%, rgba(6,6,7,0) 34%)'}}/>}
    {e.label && !fr && src && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(6,6,7,.78) 0%, rgba(6,6,7,.3) 22%, rgba(6,6,7,0) 42%)'}}/>}
    <Hud t={t} c={c} {...(e.hud || {battle: false, shop: false})}/><Big t={t} c={c} big={e.big}/>
    {e.title && <div style={{position: 'absolute', left: 0, right: 0, top: e.ty ?? 54, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, A(c, e.titleAt, at + .2), .4)}}><G s={e.ts ?? 64}>{e.title}</G>{e.sub && !e.label && <G s={38} c={'#ffe45c'} style={{marginTop: 8, ...fin(t, A(c, e.subAt, at + .6), .4)}}>{e.sub}</G>}</div>}
    {cap && <div key={cap.text} style={{position: 'absolute', left: 0, right: 0, top: e.title ? 150 : (e.cy ?? 60), display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${lerp(1.12, 1, eo5(seg(t, A(c, cap.at, at), A(c, cap.at, at) + .25)))})`, opacity: seg(t, A(c, cap.at, at), A(c, cap.at, at) + .2)}}>
      <G s={cap.s ?? 62} c={cap.c}>{cap.text}</G>{cap.sub && <G s={38} c={'#ffe45c'} style={{marginTop: 6, ...fin(t, A(c, cap.subAt, A(c, cap.at, at) + .4), .3)}}>{cap.sub}</G>}</div>}
    {e.label && <div style={{position: 'absolute', left: fr ? 0 : 120, right: fr ? 0 : undefined, bottom: fr ? 36 : 104, display: 'flex', flexDirection: 'column', alignItems: fr ? 'center' : 'flex-start', ...fin(t, la, .5)}}>
      <P s={e.ls ?? (fr ? 44 : 60)} c={'#fff'} w={700} style={{transform: `translateY(${(1 - eo5(seg(t, la, la + .5))) * 16}px)`}}>{e.label}</P>{e.sub && <P s={28} style={{marginTop: 10, ...fin(t, A(c, e.subAt, la + .25), .4)}}>{e.sub}</P>}</div>}
    {e.credit && <div style={{position: 'absolute', right: 30, bottom: 20, ...fin(t, at + .6, .6)}}><P s={15} c={'rgba(255,255,255,.62)'} w={400}>{e.credit}</P></div>}
  </AbsoluteFill>; };
export const CCK = {cc_video: CcVideo, cc_village: CcVillage, cc_hud: CcHud, cc_timer: CcTimer, cc_shop: CcShop, cc_result: CcResult, cc_war: CcWar, cc_chat: CcChat, cc_th: CcTh, cc_league: CcLeague, cc_bars: CcBars, cc_pass: CcPass, cc_clouds: CcClouds, cc_popup: CcPopup, cc_browser: CcBrowser, cc_frame: CcFrame, cc_chart: CcChart};
