// The Clash Royale film's own devices (27 November 2026). Built for this film, not a reskin of the Clash of Clans file.
// Real art throughout: Supercell's fan kit (rm/public/a/sp and a/photos, used under the Supercell Fan Content Policy): the arena seen from above, the in-game
// tower sprites, card art, chests, lucky drops, league badges, arena dioramas, emotes, menu icons. Drawn here in CSS: the game's interface furniture only
// (windows, buttons, bars, card frames, the elixir drop, coins). No character is drawn. Lilita One (SIL OFL) stands in for the game's display face.
//   cr_arena   the battlefield in the game's perspective: river, bridges, six towers with health bars, the clock, the elixir bar filling at the game's rate
//              (one elixir every 2.8 s, twice as fast when doubled), a hand of four cards, cards dropping with the deploy clock, units crossing, towers falling, crowns
//   cr_deck    the battle deck: eight cards in their rarity frames with elixir costs and levels
//   cr_elixir  ten elixir drops as a counter (seven of ten, one of ten), or one long elixir bar as a share
//   cr_chest   the four chest slots with their unlock timers, or one chest shaking open and paying out
//   cr_result  the end-of-battle screen: red and blue halves, the ribbon, three crowns landing
//   cr_road    the trophy road: arenas along a path, a marker climbing it (a timeline)
//   cr_shop    the shop: offers with price buttons
//   cr_pass    Pass Royale: reward lanes, tiers, the price
//   cr_emote   emote bubbles
//   cr_card    the card screen: one card, its level, its stats, the upgrade button
//   cr_chat    clan chat
//   cr_board   a leaderboard
//   cr_vs      matchmaking and the versus screen
//   cr_towers  king towers in a row with health bars (numbers compared)
//   cr_phone   a phone held upright with a real loading screen in it
//   CrChapter  the chapter card as the "new arena" screen
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const GF = 'Lilita One', BF = 'Montserrat', INK = '#0b1322';
const back = x => { x = clamp(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const pop = (t, at, d = .38) => t < at ? 0 : back(seg(t, at, at + d));
const fin = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
const fin0 = (t, at) => at <= .02 ? {} : {opacity: seg(t, at, at + .25)};   // a device that opens its scene is simply there: no dip to black at the cut
const fmt = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
const sp = k => staticFile(`a/sp/${k}.png`);
const ph = k => staticFile(`a/photos/${k}.jpg`);
const Sp = ({k, w, h, style}) => <Img src={sp(k)} style={{width: w, height: h ?? 'auto', display: 'block', ...style}}/>;
// the game's display type: white, a thick dark outline, a hard drop
export const G = ({children, s = 48, c = '#fff', o, style}) => <div style={{fontFamily: GF, fontSize: s, color: c, lineHeight: 1.1, WebkitTextStroke: `${o ?? Math.max(3, s * .13)}px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 ${Math.max(2, s * .08)}px 0 ${INK}`, letterSpacing: s * .012, whiteSpace: 'pre', ...style}}>{children}</div>;
const P = ({children, s = 26, c = 'rgba(255,255,255,.86)', w = 600, style}) => <div style={{fontFamily: BF, fontWeight: w, fontSize: s, color: c, lineHeight: 1.25, whiteSpace: 'pre', textShadow: '0 2px 10px rgba(0,0,0,.8)', ...style}}>{children}</div>;
const num = (e, t, c) => { if (e.to == null) return e.text ?? ''; const a = A(c, e.runAt ?? e.at, 0); const v = lerp(e.from || 0, e.to, eo(seg(t, a, a + (e.dur ?? 1.2)))); return `${e.pre ?? ''}${fmt(v, e.dec || 0)}${e.unit ?? ''}`; };
const pressK = (t, at) => at == null ? 0 : (t < at ? 0 : t < at + .12 ? seg(t, at, at + .12) : 1 - seg(t, at + .12, at + .3));

// ---- interface furniture
const TONES = {blue: ['#2f7be6', '#12409a', '#0a2a6e'], purple: ['#8b47e0', '#4a1f9c', '#2a0f66'], gold: ['#f2b53a', '#b56a12', '#6e3a06'], red: ['#e2504a', '#9a1f24', '#5c0f16'], dark: ['#33415e', '#17203a', '#0a1022'], green: ['#3fb56a', '#17703a', '#0a4222'], pink: ['#e85fd4', '#9a2596', '#5a105e']};
export const MenuBg = ({t = 0, tone = 'blue', o = 1}) => { const [a, b, d] = TONES[tone] || TONES.blue;
  return <AbsoluteFill style={{opacity: o, background: `radial-gradient(ellipse 80% 75% at 50% 40%, ${a} 0%, ${b} 55%, ${d} 100%)`}}>
    <AbsoluteFill style={{opacity: .13, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,.9) 0 2px, transparent 2px 84px), repeating-linear-gradient(-45deg, rgba(255,255,255,.9) 0 2px, transparent 2px 84px)', backgroundPosition: `${t * 6}px ${t * 4}px`}}/>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 50% at ${50 + Math.sin(t * .2) * 6}% 30%, rgba(255,255,255,.2) 0%, transparent 70%)`}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 85% at 50% 50%, transparent 55%, rgba(0,0,0,.5) 100%)'}}/></AbsoluteFill>; };
const BT = {yellow: ['#ffe46a', '#ffc21f', '#e08a06'], green: ['#a9f25c', '#57c41f', '#2f8a0c'], blue: ['#8fd0ff', '#3b93e6', '#1f62b0'], red: ['#ff8d7a', '#e0382a', '#a81c12'], grey: ['#dfe2e8', '#9da1ad', '#6f7380'], purple: ['#d59bff', '#9a4be6', '#6427b0']};
export const Btn = ({children, w = 300, h = 86, c = 'yellow', s, press = 0, style}) => { const cc = BT[c] || BT.yellow;
  return <div style={{width: w, height: h, borderRadius: h * .26, border: `4px solid ${INK}`, background: `linear-gradient(180deg, ${cc[0]} 0%, ${cc[1]} 52%, ${cc[2]} 100%)`, boxShadow: `inset 0 4px 0 rgba(255,255,255,.7), inset 0 -5px 0 rgba(0,0,0,.2), 0 ${7 * (1 - press)}px 0 ${INK}, 0 ${14 * (1 - press)}px 18px rgba(0,0,0,.4)`, transform: `translateY(${press * 7}px)`, filter: `brightness(${1 + press * .25})`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexShrink: 0, ...style}}><G s={s ?? h * .5}>{children}</G></div>; };
// the game's window: a blue frame with a title bar and a pale body
export const Panel = ({w, h, title, x, y, k = 1, children, tone = 'blue', z, ts = 52, plain}) => { const [a, b] = TONES[tone] || TONES.blue;
  return <div style={{position: 'absolute', left: x ?? (1920 - w) / 2, top: y ?? (1080 - h) / 2, width: w, height: h, borderRadius: 36, background: INK, boxShadow: '0 40px 100px rgba(0,0,0,.6)', transform: `scale(${lerp(.82, 1, back(clamp(k))) * (z ?? 1)})`, opacity: clamp(k * 1.6)}}>
    <div style={{position: 'absolute', inset: 6, borderRadius: 30, background: `linear-gradient(180deg, ${a} 0%, ${b} 100%)`, boxShadow: 'inset 0 4px 0 rgba(255,255,255,.35), inset 0 -6px 0 rgba(0,0,0,.25)', overflow: 'hidden'}}>
      {title != null && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><G s={ts}>{title}</G></div>}
      <div style={{position: 'absolute', left: 16, right: 16, top: title != null ? 92 : 16, bottom: 16, borderRadius: 20, background: plain ? 'transparent' : 'linear-gradient(180deg, #e9f1f8 0%, #cfdcea 100%)', boxShadow: plain ? 'none' : 'inset 0 6px 14px rgba(20,40,80,.35)', overflow: 'hidden'}}>{children}</div>
    </div></div>; };
const DK = '#1c3558';   // body type on the pale window
const Bd = ({children, s = 34, c = DK, style}) => <div style={{fontFamily: GF, fontSize: s, color: c, lineHeight: 1.16, whiteSpace: 'pre-line', ...style}}>{children}</div>;
export const Drop = ({s = 60, n, c = 'pink', style}) => { const g = c === 'gold' ? ['#ffe27a', '#f0a51a'] : c === 'grey' ? ['#7b8798', '#4a5464'] : ['#ff7df2', '#c529c9'];
  return <div style={{width: s, height: s * 1.16, position: 'relative', flexShrink: 0, ...style}}>
    <svg width={s} height={s * 1.16} viewBox="0 0 100 116" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><defs><linearGradient id={`dg${c}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={g[0]}/><stop offset="1" stopColor={g[1]}/></linearGradient></defs>
      <path d="M50 4 C62 30 94 52 94 76 A44 44 0 0 1 6 76 C6 52 38 30 50 4 Z" fill={`url(#dg${c})`} stroke={INK} strokeWidth="7" strokeLinejoin="round"/><ellipse cx="34" cy="66" rx="10" ry="16" fill="rgba(255,255,255,.55)" transform="rotate(20 34 66)"/></svg>
    {n != null && <G s={s * .5} style={{position: 'absolute', left: 0, right: 0, top: s * .44, textAlign: 'center'}}>{n}</G>}</div>; };
const Coin = ({s = 44, style}) => <div style={{width: s, height: s, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff3a8 0%, #ffcf2e 45%, #d98a06 100%)', border: `${Math.max(2, s * .07)}px solid ${INK}`, boxShadow: 'inset 0 -3px 0 rgba(0,0,0,.2)', flexShrink: 0, ...style}}/>;
const Gem = ({s = 44, style}) => <div style={{width: s, height: s, flexShrink: 0, ...style}}><svg width={s} height={s} viewBox="0 0 100 100"><polygon points="50,6 92,36 76,92 24,92 8,36" fill="#3fd65a" stroke={INK} strokeWidth="7" strokeLinejoin="round"/><polygon points="50,6 92,36 50,44 8,36" fill="#a4f79a"/><polygon points="50,44 92,36 76,92" fill="#22a83e"/></svg></div>;
const Trophy = ({s = 44, style}) => <div style={{width: s, height: s, flexShrink: 0, ...style}}><svg width={s} height={s} viewBox="0 0 100 100"><path d="M26 10 H74 V40 A24 24 0 0 1 26 40 Z" fill="#ffc933" stroke={INK} strokeWidth="6" strokeLinejoin="round"/><path d="M26 18 H10 V28 A16 16 0 0 0 28 42 M74 18 H90 V28 A16 16 0 0 1 72 42" fill="none" stroke={INK} strokeWidth="6"/><rect x="43" y="62" width="14" height="14" fill="#e09a12" stroke={INK} strokeWidth="6"/><rect x="28" y="76" width="44" height="14" rx="4" fill="#ffc933" stroke={INK} strokeWidth="6"/><ellipse cx="40" cy="28" rx="6" ry="12" fill="rgba(255,255,255,.6)"/></svg></div>;
// a card as the game frames it: rarity colour, elixir cost in a drop, level strip
const RAR = {c: ['#8fb4d9', '#4d6f96'], r: ['#ffb24a', '#d96a0c'], e: ['#c873ff', '#7a22c9'], l: ['#7df2ff', '#ff7de0'], ch: ['#ffe27a', '#e09a12'], evo: ['#d07bff', '#5b1fd0'], hero: ['#ffd76a', '#ff6a2e']};
export const Card = ({k, w = 200, cost, rar = 'c', lvl, glow = 0, dim = 0, style, name, tag}) => { const h = w * 1.24; const [a, b] = RAR[rar] || RAR.c; const leg = rar === 'l' || rar === 'evo' || rar === 'hero'; const cut = leg ? 'polygon(50% 0, 100% 9%, 100% 91%, 50% 100%, 0 91%, 0 9%)' : undefined; const bw = Math.max(5, w * .045);
  return <div style={{width: w, height: h + (lvl != null ? 0 : 0), position: 'relative', flexShrink: 0, filter: `brightness(${1 - dim * .6}) saturate(${1 - dim * .8}) drop-shadow(0 ${w * .05}px ${w * .06}px rgba(0,0,0,.5))`, ...style}}>
    {glow > 0 && <div style={{position: 'absolute', inset: -w * .12, borderRadius: w * .2, background: `radial-gradient(ellipse at 50% 50%, ${a} 0%, transparent 68%)`, opacity: glow * .9}}/>}
    <div style={{position: 'absolute', inset: 0, borderRadius: leg ? 0 : w * .1, clipPath: cut, background: INK}}/>
    <div style={{position: 'absolute', inset: 3, borderRadius: leg ? 0 : w * .09, clipPath: cut, background: leg ? `linear-gradient(135deg, ${a} 0%, #fff7a8 35%, ${b} 70%, ${a} 100%)` : `linear-gradient(180deg, ${a} 0%, ${b} 100%)`}}/>
    <div style={{position: 'absolute', inset: 3 + bw, borderRadius: leg ? 0 : w * .06, clipPath: cut, overflow: 'hidden', background: '#223'}}><Img src={sp(k)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%', display: 'block'}}/>
      {lvl != null && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h * .2, background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.78) 55%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: h * .03}}><G s={w * .13} c={rar === 'c' ? '#bfe0ff' : rar === 'r' ? '#ffd08a' : rar === 'e' ? '#e3b3ff' : '#ffe98a'}>{lvl}</G></div>}</div>
    {cost != null && <Drop s={w * .3} n={cost} style={{position: 'absolute', left: -w * .06, top: -w * .08}}/>}
    {tag && <div style={{position: 'absolute', right: -w * .05, top: -w * .06, padding: `${w * .015}px ${w * .06}px`, borderRadius: w * .06, background: '#e0382a', border: `3px solid ${INK}`}}><G s={w * .12}>{tag}</G></div>}
    {name && <G s={w * .15} style={{position: 'absolute', left: -w * .3, right: -w * .3, top: h + w * .06, textAlign: 'center'}}>{name}</G>}</div>; };
// a big figure set in the game's type: what it is above, a line under it
export const Big = ({t, c, e}) => { if (!e) return null; const at = A(c, e.at, 0); if (t < Math.min(at, A(c, e.topAt, at))) return null; const k = pop(t, at, .4); const s = e.s ?? 200; const out = e.out != null ? 1 - seg(t, A(c, e.out), A(c, e.out) + .3) : 1;
  return <div style={{position: 'absolute', left: (e.x ?? 960) - 900, top: e.y ?? 380, width: 1800, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out}}>
    {e.top && <div style={fin(t, A(c, e.topAt, at - .1), .35)}><G s={e.ts ?? 46} c={e.tc ?? '#ffe98a'}>{e.top}</G></div>}
    <div style={{transform: `scale(${lerp(.6, 1, k)})`, opacity: clamp(k * 2)}}><G s={s} c={e.c ?? '#fff'}>{num(e, t, c)}</G></div>
    {e.sub && <div style={fin(t, A(c, e.subAt, at + .5), .35)}><G s={e.ss ?? 50} c={e.sc ?? '#fff'} style={{marginTop: 6, textAlign: 'center'}}>{e.sub}</G></div>}</div>; };
const Rays = ({t, s = 900, o = .5, c = 'rgba(255,240,170,.9)'}) => <div style={{position: 'absolute', left: -s / 2, top: -s / 2, width: s, height: s, borderRadius: '50%', opacity: o, transform: `rotate(${t * 14}deg)`, background: `repeating-conic-gradient(${c} 0deg 9deg, transparent 9deg 22deg)`, WebkitMaskImage: 'radial-gradient(circle, #000 8%, transparent 68%)', maskImage: 'radial-gradient(circle, #000 8%, transparent 68%)'}}/>;
const Ribbon = ({children, w = 760, h = 110, c = 'blue', s, style}) => { const cc = BT[c] || BT.blue;
  return <div style={{position: 'relative', width: w, height: h, ...style}}>
    <div style={{position: 'absolute', left: -44, top: 22, width: 90, height: h, background: cc[2], border: `4px solid ${INK}`, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 30% 50%)'}}/><div style={{position: 'absolute', right: -44, top: 22, width: 90, height: h, background: cc[2], border: `4px solid ${INK}`, clipPath: 'polygon(0 0, 100% 0, 70% 50%, 100% 100%, 0 100%)'}}/>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `4px solid ${INK}`, background: `linear-gradient(180deg, ${cc[0]} 0%, ${cc[1]} 55%, ${cc[2]} 100%)`, boxShadow: `inset 0 4px 0 rgba(255,255,255,.6), 0 8px 0 ${INK}, 0 20px 30px rgba(0,0,0,.4)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><G s={s ?? h * .56}>{children}</G></div></div>; };
// a speech bubble as the game's tutorial uses
const Tip = ({children, w, s = 34, tail = 'down', style}) => <div style={{position: 'relative', maxWidth: w, padding: '16px 26px', borderRadius: 22, background: '#fff', border: `4px solid ${INK}`, boxShadow: '0 8px 0 rgba(0,0,0,.35)', ...style}}><Bd s={s} style={{textAlign: 'center'}}>{children}</Bd>
  {tail && <div style={{position: 'absolute', left: '50%', [tail === 'down' ? 'bottom' : 'top']: -15, width: 26, height: 26, marginLeft: -13, background: '#fff', borderRight: tail === 'down' ? `4px solid ${INK}` : 'none', borderBottom: tail === 'down' ? `4px solid ${INK}` : 'none', borderLeft: tail === 'up' ? `4px solid ${INK}` : 'none', borderTop: tail === 'up' ? `4px solid ${INK}` : 'none', transform: 'rotate(45deg)'}}/>}</div>;

const Fit = ({z = 1, cy = 540, children}) => <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `960px ${cy}px`, transform: `translateY(${540 - cy}px) scale(${z})`}}>{children}</div>;
// ---- the battlefield
// Field coordinates: u across (0 left, 1 right), v down (0 the red end, 1 the blue end). Measured on each arena picture: [aspect h/w, field left, field right, field top, field bottom]
const ARENAS = {ar_classic: [1.2531, .30, .706, .294, .714]};
const PADS = {rk: [.5, .076], rl: [.2, .195], rr: [.776, .195], bl: [.2, .821], br: [.776, .821], bk: [.5, .929]};
const TILT = 42;
const HpBar = ({w = 150, frac = 1, text, side}) => <div style={{width: w, height: 30, borderRadius: 8, background: 'rgba(8,14,26,.85)', border: `3px solid ${INK}`, position: 'relative', overflow: 'hidden'}}>
  <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${clamp(frac) * 100}%`, background: side === 'b' ? 'linear-gradient(180deg, #7fd0ff 0%, #2b86e6 100%)' : 'linear-gradient(180deg, #ff9a8a 0%, #e03a2e 100%)', boxShadow: 'inset 0 4px 0 rgba(255,255,255,.4)'}}/>
  <G s={22} o={4} style={{position: 'absolute', left: 0, right: 0, top: 1, textAlign: 'center'}}>{text}</G></div>;
const CrArena = ({t, c, sd = 10, at: at0, arena = 'ar_classic', zoom = [1, 1.05], dim = 0, tw = {}, towersAt, noTowers, drops = [], clock, elixir, hand, next, banner = [], tips = [], crowns, big, names, hud = true, cap, shift = [0, 0]}) => {
  const at = A(c, at0, 0); if (t < at) return null; const o = at <= .02 ? 1 : seg(t, at, at + .3); const [asp, fl, fr, ft, fb] = ARENAS[arena] || ARENAS.ar_classic; const W = 1640, H = W * asp; const z = lerp(zoom[0], zoom[1], clamp((t - at) / Math.max(1, sd - at)));
  const px = u => W * (fl + u * (fr - fl)), py = v => H * (ft + v * (fb - ft)); const cxp = px(.5), cyp = py(.5); const ta = A(c, towersAt, at);
  const stand = {transformOrigin: '50% 100%', transform: `rotateX(${-TILT}deg)`};
  const Tower = ({id}) => { const side = id[0], king = id[1] === 'k'; const e = tw[id] || {}; const [u, v] = PADS[id]; const k = pop(t, A(c, e.at, ta) + (side === 'r' ? 0 : .12) + (king ? .1 : 0), .5); if (k <= 0) return null; const fall = e.fallAt != null ? A(c, e.fallAt) : null; const gone = fall != null && t >= fall; const fk = fall != null ? seg(t, fall, fall + .55) : 0;
    const w = king ? 210 : 150; const key = `s_t${king ? 'k' : 'p'}_${side}`; const hitA = e.hitAt != null ? A(c, e.hitAt) : null; const frac = hitA != null ? lerp(e.frac ?? 1, e.hitTo ?? .3, eo(seg(t, hitA, hitA + (e.hitDur ?? 1.2)))) : (e.frac ?? 1); const shake = hitA != null && t > hitA && t < hitA + (e.hitDur ?? 1.2) && !gone ? Math.sin(t * 60) * 3 : 0;
    return <div style={{position: 'absolute', left: px(u), top: py(v), width: 0, height: 0, transformStyle: 'preserve-3d'}}>
      <div style={{position: 'absolute', left: -w * .5, top: -w * .22, width: w, height: w * .44, borderRadius: '50%', background: 'rgba(0,0,0,.35)', filter: 'blur(8px)', opacity: 1 - fk}}/>
      <div style={{position: 'absolute', left: -w / 2 + shake, bottom: -w * .16, width: w, ...stand, transformStyle: 'preserve-3d'}}>
        <Img src={sp(key)} style={{width: w, display: 'block', transform: `scale(${lerp(.3, 1, k)}) translateY(${fk * 40}px) scaleY(${1 - fk * .75})`, transformOrigin: '50% 100%', opacity: clamp(k * 2) * (1 - fk), filter: e.glow != null && t >= A(c, e.glow) ? 'drop-shadow(0 0 18px rgba(255,235,120,.95))' : 'none'}}/>
        {!gone && e.hp !== false && <div style={{position: 'absolute', left: (w - 150) / 2, top: -44, opacity: clamp(k * 2)}}><HpBar frac={frac} side={side} text={e.hp ?? (king ? 'King' : 'Princess')}/></div>}
        {e.label && t >= A(c, e.labAt, ta + .5) && <div style={{position: 'absolute', left: -200 + w / 2, width: 400, top: -98 - (e.ly || 0), display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, A(c, e.labAt, ta + .5))})`, opacity: e.labOut != null ? 1 - seg(t, A(c, e.labOut), A(c, e.labOut) + .25) : 1}}><Tip s={e.ls ?? 30}>{e.label}</Tip></div>}
        {fall != null && t >= fall && <div style={{position: 'absolute', left: (w - 110) / 2, top: lerp(20, -70, eo(seg(t, fall + .2, fall + .8))), transform: `scale(${pop(t, fall + .2, .45)})`}}><Sp k="s_crown" w={110}/></div>}
      </div>
      {fall != null && fk > 0 && fk < 1 && [0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: -40 + Math.cos(i * 1.3) * 110 * fk, top: -40 + Math.sin(i * 1.3) * 50 * fk, width: 80, height: 80, borderRadius: '50%', background: 'rgba(235,225,200,.8)', filter: 'blur(6px)', opacity: 1 - fk, transform: `scale(${.5 + fk})`}}/>)}
    </div>; };
  const Unit = ({d, i}) => { const a = A(c, d.at, 0); if (t < a) return null; const dep = d.dep ?? 1; const k = seg(t, a, a + dep); const side = d.side || 'b'; const col = side === 'b' ? '#3b93e6' : '#e0382a'; const go = a + dep; const tr = d.to ? eio(seg(t, go, go + (d.walk ?? 3))) : 0; const u = d.to ? lerp(d.u, d.to[0], tr) : d.u, v = d.to ? lerp(d.v, d.to[1], tr) : d.v;
    const gone = d.out != null && t >= A(c, d.out); if (gone) return null; const w = d.w ?? 104; const bob = k >= 1 && tr > 0 && tr < 1 ? Math.abs(Math.sin(t * 9 + i)) * 8 : 0; const land = pop(t, go, .35);
    return <div style={{position: 'absolute', left: px(u), top: py(v), width: 0, height: 0, transformStyle: 'preserve-3d'}}>
      {k < 1 && <div style={{position: 'absolute', left: -70, top: -70, width: 140, height: 140, borderRadius: '50%', border: `6px solid ${col}`, background: `conic-gradient(rgba(255,255,255,.85) ${k * 360}deg, rgba(255,255,255,.12) 0deg)`, opacity: .9}}/>}
      {k >= 1 && <><div style={{position: 'absolute', left: -w * .45, top: -w * .2, width: w * .9, height: w * .4, borderRadius: '50%', background: 'rgba(0,0,0,.4)', filter: 'blur(5px)'}}/>
        <div style={{position: 'absolute', left: -w / 2, bottom: 4 + bob, width: w, ...stand}}><div style={{width: w, height: w, borderRadius: '50%', border: `6px solid ${col}`, outline: `4px solid ${INK}`, overflow: 'hidden', transform: `scale(${land})`, transformOrigin: '50% 100%', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.5)', background: '#223'}}><Img src={sp(d.k)} style={{width: '100%', height: '124%', objectFit: 'cover', objectPosition: '50% 12%', display: 'block'}}/></div>
          {d.label && <div style={{position: 'absolute', left: -200 + w / 2, width: 400, top: -62, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, A(c, d.labAt, go + .1))})`}}><div style={{padding: '2px 16px', borderRadius: 12, background: col, border: `3px solid ${INK}`}}><G s={26} o={4}>{d.label}</G></div></div>}</div></>}
    </div>; };
  // elixir: one every 2.8 s, twice as fast after x2
  let el = null; if (elixir) { const ea = A(c, elixir.at, at); const x2 = elixir.x2At != null ? A(c, elixir.x2At) : null; const rate = elixir.rate ?? 2.8; let v = elixir.start ?? 0; const tt = Math.max(0, t - ea);
    if (x2 == null || t < x2) v += tt / rate; else v += Math.max(0, x2 - ea) / rate + (t - x2) / (rate / 2);
    for (const s of (elixir.spend || [])) if (t >= A(c, s.at)) v -= s.n; el = clamp(v, 0, 10); if (elixir.max != null) el = Math.min(el, elixir.max); }
  const clk = clock ? (clock.text ?? (() => { const ca = A(c, clock.at, at); const s = Math.max(0, (clock.from ?? 180) - Math.max(0, t - ca) * (clock.speed ?? 1)); return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; })()) : null;
  const handY = 808;
  return <AbsoluteFill style={{opacity: o, background: '#0a1c12', overflow: 'hidden'}}>
    <Img src={ph(arena + '_bl')} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', filter: `brightness(${1 - dim * .55})`}}/>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 4200, perspectiveOrigin: '50% 36%', filter: `brightness(${1 - dim * .55})`}}>
      <div style={{position: 'absolute', left: 960 - cxp + shift[0], top: 556 - cyp + shift[1], width: W, height: H, transformOrigin: `${cxp}px ${cyp}px`, transform: `scale(${z}) rotateX(${TILT}deg)`, transformStyle: 'preserve-3d'}}>
        <Img src={ph(arena)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, display: 'block'}}/>
        {!noTowers && ['rk', 'rl', 'rr'].map(id => <Tower key={id} id={id}/>)}
        {drops.map((d, i) => ({d, i})).sort((p, q) => (p.d.to ? p.d.to[1] : p.d.v) - (q.d.to ? q.d.to[1] : q.d.v)).map(({d, i}) => <Unit key={i} d={d} i={i}/>)}
        {!noTowers && ['bl', 'br', 'bk'].map(id => <Tower key={id} id={id}/>)}
      </div></div>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 90% at 50% 45%, transparent 55%, rgba(0,0,0,.45) 100%)'}}/>
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,10,20,.82) 0%, rgba(4,10,20,.5) 16%, rgba(4,10,20,0) 30%)', opacity: hud && (hand || elixir) ? 1 : 0}}/>
    {hud && clk && <div style={{position: 'absolute', right: 40, top: 34, padding: '10px 26px', borderRadius: 18, background: 'rgba(8,14,26,.78)', border: `4px solid ${INK}`, textAlign: 'center', ...fin(t, A(c, clock.show, at + .3))}}><G s={26} c={clock.c ?? '#ffe98a'} o={4}>{clock.label ?? 'Time left:'}</G><G s={62}>{clk}</G></div>}
    {hud && names && <><div style={{position: 'absolute', left: 40, top: 34, ...fin(t, at + .3)}}><G s={40} c="#ff9a8a">{names[0]}</G></div><div style={{position: 'absolute', left: 40, top: 760, ...fin(t, at + .3)}}><G s={40} c="#8fd0ff">{names[1]}</G></div></>}
    {hud && crowns && <div style={{position: 'absolute', right: 46, top: 330, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center'}}>{['r', 'b'].map(sd_ => <div key={sd_} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '8px 18px', borderRadius: 16, background: 'rgba(8,14,26,.72)', border: `4px solid ${INK}`}}><Sp k="s_crown" w={64}/><G s={54} c={sd_ === 'r' ? '#ff9a8a' : '#8fd0ff'}>{(crowns[sd_] || []).filter(x => t >= A(c, x)).length}</G></div>)}</div>}
    {hud && (hand || elixir) && <div style={{position: 'absolute', left: 0, top: handY, width: 1920, ...fin(t, A(c, (elixir || {}).show, at + .3))}}>
      {hand && <div style={{position: 'absolute', left: 560, top: 0, display: 'flex', gap: 22, alignItems: 'flex-end'}}>
        {next && <div style={{marginRight: 26, textAlign: 'center'}}><G s={24} o={4}>Next:</G><Card k={next.k} w={92} rar={next.rar}/></div>}
        {hand.map((h, i) => { const ua = h.useAt != null ? A(c, h.useAt) : null; const used = ua != null && t >= ua; const lift = ua != null ? seg(t, ua - .5, ua) : 0; const back_ = used ? pop(t, ua + .5, .4) : 1; const can = el == null || h.cost == null || el >= h.cost || used;
          return <div key={i} style={{transform: `translateY(${used ? (1 - back_) * 60 : -lift * 46}px) scale(${used ? lerp(.7, 1, back_) : 1 + lift * .12})`, opacity: used ? clamp(back_ * 1.5) : 1}}><Card k={used && h.then ? h.then.k : h.k} w={150} cost={used && h.then ? h.then.cost : h.cost} rar={used && h.then ? h.then.rar : h.rar} dim={can ? 0 : .55} glow={lift}/></div>; })}</div>}
      {elixir && <div style={{position: 'absolute', left: 500, top: 206, width: 920, height: 34}}><div style={{position: 'absolute', left: 40, right: 0, top: 0, bottom: 0, borderRadius: 12, background: 'rgba(8,14,26,.9)', border: `4px solid ${INK}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${el * 10}%`, background: 'linear-gradient(180deg, #ff8df5 0%, #d63ad6 55%, #a81cb6 100%)', boxShadow: 'inset 0 5px 0 rgba(255,255,255,.4)'}}/>
        {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: `${(i + 1) * 10}%`, top: 0, bottom: 0, width: 3, background: 'rgba(8,14,26,.7)'}}/>)}</div>
        <Drop s={66} n={Math.floor(el + 1e-6)} style={{position: 'absolute', left: -10, top: -26}}/></div>}</div>}
    {banner.map((b, i) => { const a = A(c, b.at, 0), e_ = b.out != null ? A(c, b.out) : a + 2.2; if (t < a || t > e_ + .3) return null; const k = pop(t, a, .4) * (1 - seg(t, e_, e_ + .3));
      return <div key={i} style={{position: 'absolute', left: 0, width: 1920, top: b.y ?? 330, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${lerp(.5, 1, k)})`, opacity: clamp(k * 2)}}><G s={b.s ?? 130} c={b.c ?? '#ffe98a'}>{b.text}</G>{b.sub && <G s={b.ss ?? 54}>{b.sub}</G>}</div>; })}
    {tips.map((p, i) => { const a = A(c, p.at, 0); if (t < a) return null; const out = p.out != null ? 1 - seg(t, A(c, p.out), A(c, p.out) + .25) : 1; if (out <= 0) return null;
      return <div key={i} style={{position: 'absolute', left: p.x - (p.w ?? 520) / 2, top: p.y, width: p.w ?? 520, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, a)})`, opacity: out}}><Tip s={p.s ?? 36} tail={p.tail === undefined ? 'down' : p.tail}>{p.text}</Tip></div>; })}
    {cap && t >= A(c, cap.at, at) && <div style={{position: 'absolute', left: 0, width: 1920, top: cap.y ?? 60, display: 'flex', justifyContent: 'center', ...fin(t, A(c, cap.at, at), .35)}}><G s={cap.s ?? 64}>{cap.text}</G></div>}
    <Big t={t} c={c} e={big}/>
  </AbsoluteFill>; };

// ---- the battle deck
const CrDeck = ({t, c, at: at0, z: zz, cy: cyy, title = 'Battle Deck', cards = [], cols = 4, tone = 'blue', foot, footAt, big, w = 200, avg, sub, subAt, gap = 44, y = 0}) => { const at = A(c, at0, 0); if (t < at) return null; const k = pop(t, at, .45); const rows = Math.ceil(cards.length / cols); const ch = w * 1.24 + (cards.some(x => x.name) ? w * .34 : 0); const pw = Math.max(cols * w + (cols - 1) * gap + 230, 26 * Math.max((foot || '').length, (sub || '').length) + 120), phh = rows * ch + (rows - 1) * 34 + 230 + (foot ? 80 : 0);
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (Math.min(1.5, 1720 / pw, 1000 / phh))} cy={cyy ?? (540)}>
    <Panel w={pw} h={phh} title={title} k={k} tone={tone} plain y={(1080 - phh) / 2 + y}>
      <div style={{position: 'absolute', left: (pw - 44 - (cols * w + (cols - 1) * gap + 8)) / 2, width: cols * w + (cols - 1) * gap + 8, top: 40, display: 'flex', flexWrap: 'wrap', columnGap: gap, rowGap: 34, justifyContent: 'center'}}>{cards.map((cd, i) => { const a = A(c, cd.at, at + .2 + i * .07); const kk = pop(t, a, .4); const dm = cd.dimAt != null ? seg(t, A(c, cd.dimAt), A(c, cd.dimAt) + .3) : 0; const gl = cd.glowAt != null ? seg(t, A(c, cd.glowAt), A(c, cd.glowAt) + .3) : 0;
        return <div key={i} style={{width: w, height: ch, transform: `scale(${lerp(.4, 1, kk) * (1 + gl * .08)}) rotate(${(1 - kk) * 12}deg)`, opacity: clamp(kk * 2)}}><Card k={cd.k} w={w} cost={cd.cost} rar={cd.rar} lvl={cd.lvl} name={cd.name} dim={dm} glow={gl} tag={cd.tag && t >= A(c, cd.tagAt, a) ? cd.tag : null}/></div>; })}</div>
      {(avg || sub) && <div style={{position: 'absolute', left: 0, right: 0, bottom: foot ? 96 : 24, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', ...fin(t, A(c, subAt, at + .8))}}>{avg && <Drop s={44}/>}<G s={38}>{sub ?? avg}</G></div>}
      {foot && <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={44} c="#ffe98a">{foot}</G></div>}
    </Panel><Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- ten drops, or one long bar
const CrElixir = ({t, c, at: at0, z: zz, cy: cyy, title, titleAt, n = 10, marks = [], bar, tone = 'purple', foot, footAt, big, labels = []}) => { const at = A(c, at0, 0); if (t < at) return null; const S_ = 132;
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (1.2)} cy={cyy ?? (505)}>
    {title && <div style={{position: 'absolute', left: 0, width: 1920, top: bar ? 200 : 150, display: 'flex', justifyContent: 'center', ...fin(t, A(c, titleAt, at + .1))}}><G s={64}>{title}</G></div>}
    {!bar && <div style={{position: 'absolute', left: 0, width: 1920, top: 380, display: 'flex', justifyContent: 'center', gap: 26}}>{Array.from({length: n}, (_, i) => { const m = marks.find(q => i >= q.from && i <= q.to && t >= A(c, q.at) + (i - q.from) * (q.per ?? .12)); const kk = pop(t, at + .2 + i * .06, .4); const ma = m ? A(c, m.at) + (i - m.from) * (m.per ?? .12) : 0; const mk = m ? seg(t, ma, ma + .3) : 0; const dead = m && m.kind === 'x';
      return <div key={i} style={{position: 'relative', transform: `scale(${lerp(.3, 1, kk) * (m && !dead ? 1 + .18 * mk : 1)}) translateY(${dead ? mk * 26 : m ? -mk * 20 : 0}px)`, opacity: clamp(kk * 2)}}><Drop s={S_} c={dead ? 'grey' : m && m.kind === 'gold' ? 'gold' : 'pink'} n={i + 1}/>
        {dead && <div style={{position: 'absolute', left: 6, top: 30, width: S_ - 12, height: S_ - 12, opacity: mk}}><div style={{position: 'absolute', left: '50%', top: 0, width: 14, height: '100%', marginLeft: -7, background: '#e0382a', border: `4px solid ${INK}`, borderRadius: 8, transform: 'rotate(45deg)'}}/><div style={{position: 'absolute', left: '50%', top: 0, width: 14, height: '100%', marginLeft: -7, background: '#e0382a', border: `4px solid ${INK}`, borderRadius: 8, transform: 'rotate(-45deg)'}}/></div>}</div>; })}</div>}
    {!bar && labels.map((l, i) => { const a = A(c, l.at); if (t < a) return null; const x0 = 960 - (n * S_ + (n - 1) * 26) / 2 + l.from * (S_ + 26), x1 = 960 - (n * S_ + (n - 1) * 26) / 2 + l.to * (S_ + 26) + S_;
      return <div key={i} style={{position: 'absolute', left: (x0 + x1) / 2 - 400, width: 800, top: 590, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pop(t, a)})`}}><div style={{width: Math.max(20, x1 - x0 - 10), height: 16, borderLeft: `5px solid #fff`, borderRight: `5px solid #fff`, borderBottom: `5px solid #fff`, borderRadius: '0 0 10px 10px', marginBottom: 14}}/><G s={l.s ?? 48} c={l.c ?? '#fff'} style={{textAlign: 'center'}}>{l.text}</G></div>; })}
    {bar && (() => { const ba = A(c, bar.at, at + .3); const fr = (bar.from ?? 0) + ((bar.frac ?? 1) - (bar.from ?? 0)) * eo(seg(t, ba, ba + (bar.dur ?? 1.4))); const W_ = 1400;
      return <div style={{position: 'absolute', left: (1920 - W_) / 2, top: 560, width: W_, height: 96, ...fin(t, at + .15)}}><div style={{position: 'absolute', left: 60, right: 0, top: 0, bottom: 0, borderRadius: 28, background: 'rgba(8,14,26,.9)', border: `6px solid ${INK}`, overflow: 'hidden', boxShadow: '0 16px 30px rgba(0,0,0,.4)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fr * 100}%`, background: bar.c === 'gold' ? 'linear-gradient(180deg, #ffe98a 0%, #ffc21f 55%, #e08a06 100%)' : 'linear-gradient(180deg, #ff8df5 0%, #d63ad6 55%, #a81cb6 100%)', boxShadow: 'inset 0 10px 0 rgba(255,255,255,.4)'}}/>
        {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: `${(i + 1) * 10}%`, top: 0, bottom: 0, width: 5, background: 'rgba(8,14,26,.6)'}}/>)}</div>
        <Drop s={150} c={bar.c === 'gold' ? 'gold' : 'pink'} style={{position: 'absolute', left: -40, top: -50}}/>
        {bar.rest && <G s={40} c="#cfd8e8" style={{position: 'absolute', right: 0, top: 118}}>{bar.rest}</G>}{bar.label && <G s={40} style={{position: 'absolute', left: 70, top: 118}}>{bar.label}</G>}</div>; })()}
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 800, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={56} c="#ffe98a">{foot}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- chests
const tick = (secs, t, a, speed) => { const s = Math.max(0, secs - Math.max(0, t - a) * speed); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = Math.floor(s % 60); return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m ${String(x).padStart(2, '0')}s`; };
const CrChest = ({t, c, at: at0, z: zz, cy: cyy, title, titleAt, slots, one, tone = 'blue', foot, footAt, big, gem}) => { const at = A(c, at0, 0); if (t < at) return null;
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (one ? 1.16 : 1.13)} cy={cyy ?? (one ? 475 : 560)}>
    {title && <div style={{position: 'absolute', left: 0, width: 1920, top: one ? 70 : 130, display: 'flex', justifyContent: 'center', ...fin(t, A(c, titleAt, at + .1))}}><G s={one ? 60 : 68}>{title}</G></div>}
    {slots && <div style={{position: 'absolute', left: 0, width: 1920, top: 300, display: 'flex', justifyContent: 'center', gap: 36}}>{slots.map((s, i) => { const a = A(c, s.at, at + .2 + i * .12); const kk = pop(t, a, .45); const empty = !s.k || t < a; const oa = s.openAt != null ? A(c, s.openAt) : null; const opened = oa != null && t >= oa; const wob = !empty && !opened && s.run ? Math.sin(t * 5 + i) * 2 : 0;
      return <div key={i} style={{width: 380, height: 470, borderRadius: 30, background: INK, position: 'relative', boxShadow: '0 24px 50px rgba(0,0,0,.45)'}}><div style={{position: 'absolute', inset: 6, borderRadius: 25, background: empty ? 'linear-gradient(180deg, #1d4f9c 0%, #133a78 100%)' : 'linear-gradient(180deg, #58a8f6 0%, #2a6fd6 100%)', boxShadow: 'inset 0 4px 0 rgba(255,255,255,.3), inset 0 -8px 0 rgba(0,0,0,.25)'}}/>
        {empty ? <G s={40} c="rgba(255,255,255,.55)" style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center'}}>{s.empty ?? 'Chest slot'}</G> : <>
          <div style={{position: 'absolute', left: 40, top: 30, width: 300, height: 300, transform: `scale(${lerp(.3, 1, kk) * (opened ? 1 + .1 * pop(t, oa) : 1)}) rotate(${wob}deg)`}}>{opened && <div style={{position: 'absolute', left: 150, top: 150}}><Rays t={t} s={520} o={.7}/></div>}<Sp k={s.k} w={300} h={300} style={{objectFit: 'contain', position: 'relative'}}/></div>
          <G s={36} style={{position: 'absolute', left: 0, right: 0, top: 322, textAlign: 'center'}}>{s.name}</G>
          <div style={{position: 'absolute', left: 50, right: 50, top: 376, height: 66, borderRadius: 16, background: opened ? 'linear-gradient(180deg, #a9f25c 0%, #57c41f 100%)' : 'rgba(8,14,26,.75)', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><G s={40} c={opened ? '#fff' : '#ffe98a'}>{opened ? (s.done ?? 'Open!') : s.secs != null && s.run ? tick(s.secs, t, A(c, s.run), s.speed ?? 1) : s.time}</G></div></>}
      </div>; })}</div>}
    {one && (() => { const a = A(c, one.at, at + .1); const sh = one.shakeAt != null ? A(c, one.shakeAt) : a + .3; const oa = A(c, one.openAt, sh + 1); const kk = pop(t, a, .5); const opened = t >= oa; const rattle = t > sh && !opened ? Math.sin(t * 46) * 5 * seg(t, sh, oa) : 0; const items = one.items || []; const W_ = one.w ?? 420;
      return <><div style={{position: 'absolute', left: (one.x ?? 960) - W_ / 2, top: one.y ?? 190, width: W_, height: W_, transform: `scale(${lerp(.3, 1, kk) * (opened ? lerp(1.25, 1, eo(seg(t, oa, oa + .5))) : 1 + .06 * seg(t, sh, oa))}) rotate(${rattle}deg)`, opacity: clamp(kk * 2)}}>
        {opened && <div style={{position: 'absolute', left: W_ / 2, top: W_ / 2}}><Rays t={t} s={W_ * 2.6} o={.75}/></div>}<Sp k={opened && one.open ? one.open : one.k} w={W_} h={W_} style={{objectFit: 'contain', position: 'relative'}}/></div>
        <div style={{position: 'absolute', left: 0, width: 1920, top: (one.y ?? 190) + W_ + 24, display: 'flex', justifyContent: 'center', gap: 40}}>{items.map((it, i) => { const ia = A(c, it.at, oa + .3 + i * .3); const ik = pop(t, ia, .45); if (ik <= 0) return null;
          return <div key={i} style={{minWidth: it.w ?? 420, padding: '18px 34px', borderRadius: 26, background: INK, transform: `scale(${lerp(.4, 1, ik)}) translateY(${(1 - ik) * -120}px)`, opacity: clamp(ik * 2)}}><div style={{margin: -12, padding: '14px 28px', borderRadius: 20, background: it.c === 'gold' ? 'linear-gradient(180deg, #ffe98a 0%, #f0a51a 100%)' : it.c === 'purple' ? 'linear-gradient(180deg, #d59bff 0%, #8a3fe0 100%)' : it.c === 'red' ? 'linear-gradient(180deg, #ff8d7a 0%, #d43327 100%)' : 'linear-gradient(180deg, #8fd0ff 0%, #3b86e6 100%)', boxShadow: 'inset 0 4px 0 rgba(255,255,255,.5)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            {it.top && <G s={34} c="#fff">{it.top}</G>}<div style={{display: 'flex', alignItems: 'center', gap: 14}}>{it.coin && <Coin s={(it.s ?? 92) * .7}/>}<G s={it.s ?? 92}>{num({...it, at: ia}, t, c)}</G></div>{it.sub && <G s={32} c="#fff">{it.sub}</G>}</div></div>; })}</div></>; })()}
    {gem && t >= A(c, gem.at) && <div style={{position: 'absolute', left: 0, width: 1920, top: gem.y ?? 820, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, A(c, gem.at))})`}}><Btn c="green" w={gem.w ?? 520} h={104} press={pressK(t, gem.pressAt != null ? A(c, gem.pressAt) : null)}><Gem s={56}/>{gem.text}</Btn></div>}
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 940, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={52} c="#ffe98a">{foot}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- the result screen
const CrResult = ({t, c, at: at0, z: zz, cy: cyy, win = true, title, crowns = [], labels = [], rows = [], who, sub, subAt, top, tone, out: out0}) => { const at = A(c, at0, 0); if (t < at) return null; const out = out0 != null ? 1 - seg(t, A(c, out0), A(c, out0) + .3) : 1; if (out <= 0) return null; const k = pop(t, at + .1, .5); const n = Math.max(3, crowns.length);
  return <AbsoluteFill style={{opacity: (at <= .02 ? 1 : seg(t, at, at + .25)) * out}}><MenuBg t={t} tone={tone ?? (win ? 'blue' : 'red')}/><Fit z={zz ?? (1.12)} cy={cyy ?? (500)}>
    <AbsoluteFill style={{background: win ? 'linear-gradient(180deg, rgba(190,40,40,.5) 0%, rgba(190,40,40,0) 34%)' : 'linear-gradient(0deg, rgba(40,90,200,.5) 0%, rgba(40,90,200,0) 34%)'}}/>
    {top && <div style={{position: 'absolute', left: 0, width: 1920, top: 70, display: 'flex', justifyContent: 'center', ...fin(t, at + .2)}}><G s={48} c="#ffe98a">{top}</G></div>}
    <div style={{position: 'absolute', left: 0, width: 1920, top: 300, display: 'flex', justifyContent: 'center', gap: 70}}>{Array.from({length: n}, (_, i) => { const ca = crowns[i] != null ? A(c, crowns[i]) : null; const on = ca != null && t >= ca; const kk = on ? pop(t, ca, .5) : 0; const lb = labels[i];
      return <div key={i} style={{width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${i === 1 && n === 3 ? -44 : 0}px)`}}><div style={{width: 250, height: 216, position: 'relative'}}>
        <Sp k="s_crown" w={250} style={{position: 'absolute', left: 0, top: 0, filter: 'grayscale(1) brightness(.35)', opacity: .7}}/>
        {on && <><div style={{position: 'absolute', left: 125, top: 108}}><Rays t={t} s={520} o={.55 * clamp(kk)}/></div><Sp k="s_crown" w={250} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${lerp(2.4, 1, clamp(kk))}) rotate(${(1 - clamp(kk)) * -30}deg)`, opacity: clamp(kk * 2)}}/></>}</div>
        {lb && on && <div style={{marginTop: 18, textAlign: 'center', transform: `scale(${pop(t, ca + .25)})`}}><G s={lb.s ?? 44} style={{textAlign: 'center'}}>{lb.text}</G>{lb.sub && <G s={30} c="#ffe98a" style={{textAlign: 'center', marginTop: 4}}>{lb.sub}</G>}</div>}</div>; })}</div>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 130, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(.4, 1, k)})`, opacity: clamp(k * 2)}}><Ribbon c={win ? 'yellow' : 'red'} w={Math.max(620, String(title).length * 46 + 200)} h={118}>{title}</Ribbon></div>
    {(who || sub) && <div style={{position: 'absolute', left: 0, width: 1920, top: 690, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, A(c, subAt, at + .6))}}>{who && <G s={64} c={win ? '#8fd0ff' : '#ff9a8a'}>{who}</G>}{sub && <G s={46} style={{marginTop: 8, textAlign: 'center'}}>{sub}</G>}</div>}
    <div style={{position: 'absolute', left: 0, width: 1920, top: 840, display: 'flex', justifyContent: 'center', gap: 40}}>{rows.map((r, i) => { const a = A(c, r.at, at + 1 + i * .3); const kk = pop(t, a); if (kk <= 0) return null;
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 30px', borderRadius: 22, background: 'rgba(8,14,26,.72)', border: `4px solid ${INK}`, transform: `scale(${kk})`}}>{r.icon === 'trophy' ? <Trophy s={60}/> : r.icon === 'coin' ? <Coin s={54}/> : r.icon === 'gem' ? <Gem s={54}/> : r.sp ? <Sp k={r.sp} w={70}/> : null}<div><P s={24} c="#cfd8e8">{r.label}</P><G s={r.s ?? 50} c={r.c ?? '#fff'}>{num(r, t, c)}</G></div></div>; })}</div>
  </Fit></AbsoluteFill>; };

// ---- the trophy road
const CrRoad = ({t, c, at: at0, z: zz, cy: cyy, title, stops = [], go = [], f0 = 0, travel = 1.2, tone = 'blue', step = 520, sz = 430, foot, footAt, big}) => { const at = A(c, at0, 0); if (t < at) return null; let f = f0; let prev = f0;
  for (const g of go) { const a = A(c, g.at); if (t >= a) { f = lerp(prev, g.i, eio(seg(t, a, a + (g.d ?? travel)))); prev = g.i; } }
  const camx = 960 - f * step; const baseY = 650;
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (1)} cy={cyy ?? (540)}>
    {title && <div style={{position: 'absolute', left: 0, width: 1920, top: 70, display: 'flex', justifyContent: 'center', ...fin(t, at + .1)}}><G s={62}>{title}</G></div>}
    <div style={{position: 'absolute', left: camx - step, top: baseY + 60, width: (stops.length + 1) * step, height: 46, borderRadius: 23, background: 'rgba(8,14,26,.55)', border: `4px solid ${INK}`}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: step + f * step, borderRadius: 20, background: 'linear-gradient(180deg, #ffe98a 0%, #ffc21f 55%, #e08a06 100%)', boxShadow: 'inset 0 6px 0 rgba(255,255,255,.5)'}}/></div>
    {stops.map((s, i) => { const x = camx + i * step; if (x < -400 || x > 2320) return null; const a = A(c, s.at, at + .15 + i * .05); const kk = pop(t, a, .45); const on = f >= i - .15; const cur = Math.abs(f - i) < .5; const w = s.w ?? sz;
      return <div key={i} style={{position: 'absolute', left: x - 300, top: baseY - 420, width: 600, height: 700, opacity: clamp(kk * 2)}}>
        {cur && s.sp && <div style={{position: 'absolute', left: 300, top: 300}}><Rays t={t} s={640} o={.4}/></div>}
        {s.sp && <Sp k={s.sp} w={w} style={{position: 'absolute', left: 300 - w / 2, bottom: 290, transform: `scale(${lerp(.3, 1, kk) * (cur ? 1.12 : .9)})`, transformOrigin: '50% 100%', filter: on ? 'drop-shadow(0 16px 20px rgba(0,0,0,.45))' : 'grayscale(.9) brightness(.55) drop-shadow(0 16px 20px rgba(0,0,0,.45))'}}/>}
        {s.card && <div style={{position: 'absolute', left: 300 - 95, bottom: 300, transform: `scale(${lerp(.3, 1, kk) * (cur ? 1.12 : .9)})`, transformOrigin: '50% 100%'}}><Card k={s.card} w={190} rar={s.rar} lvl={s.lvl} dim={on ? 0 : .7}/></div>}
        <div style={{position: 'absolute', left: 300 - 36, top: 474, width: 72, height: 72, borderRadius: '50%', background: on ? 'radial-gradient(circle at 35% 30%, #fff3a8 0%, #ffcf2e 50%, #d98a06 100%)' : '#33415e', border: `5px solid ${INK}`, transform: `scale(${cur ? 1.25 : 1})`}}/>
        <div style={{position: 'absolute', left: 0, width: 600, top: 566, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><G s={s.ls ?? 54} c={on ? '#fff' : 'rgba(255,255,255,.55)'}>{s.label}</G>{s.sub && (s.subAt == null || t >= A(c, s.subAt)) && <G s={s.ss ?? 34} c={on ? (s.sc ?? '#ffe98a') : 'rgba(255,255,255,.4)'} style={{textAlign: 'center', marginTop: 4}}>{s.sub}</G>}</div>
        {s.top && on && <div style={{position: 'absolute', left: 0, width: 600, top: -30, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, A(c, s.topAt, a + .3))})`}}><Tip s={34}>{s.top}</Tip></div>}
      </div>; })}
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 960, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={50} c="#ffe98a">{foot}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- the shop
const CrShop = ({t, c, at: at0, z: zz, cy: cyy, title = 'Shop', items = [], tone = 'blue', foot, footAt, big, iw = 400, ih = 560, top}) => { const at = A(c, at0, 0); if (t < at) return null;
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (Math.min(1.25, 1780 / (items.length * iw + (items.length - 1) * 44)))} cy={cyy ?? (490)}>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, at + .1)}}><G s={66}>{title}</G>{top && <G s={36} c="#ffe98a">{top}</G>}</div>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 220, display: 'flex', justifyContent: 'center', gap: 44}}>{items.map((it, i) => { const a = A(c, it.at, at + .2 + i * .12); const kk = pop(t, a, .45); if (kk <= 0) return <div key={i} style={{width: iw, height: ih}}/>; const pa = it.pressAt != null ? A(c, it.pressAt) : null; const sold = pa != null && t >= pa + .15; const x = it.strikeAt != null && t >= A(c, it.strikeAt);
      return <div key={i} style={{width: iw, height: ih, borderRadius: 30, background: INK, position: 'relative', transform: `scale(${lerp(.4, 1, kk)})`, opacity: clamp(kk * 2), boxShadow: '0 24px 50px rgba(0,0,0,.45)', filter: x ? 'grayscale(.9) brightness(.6)' : 'none'}}>
        <div style={{position: 'absolute', inset: 6, borderRadius: 25, background: it.hot ? 'linear-gradient(180deg, #ffd76a 0%, #f08a1a 100%)' : it.c === 'purple' ? 'linear-gradient(180deg, #b77bff 0%, #6a2fd0 100%)' : it.c === 'pink' ? 'linear-gradient(180deg, #ff9df0 0%, #c53ac9 100%)' : 'linear-gradient(180deg, #6fb8ff 0%, #2a6fd6 100%)', boxShadow: 'inset 0 4px 0 rgba(255,255,255,.4), inset 0 -8px 0 rgba(0,0,0,.25)'}}/>
        <div style={{position: 'absolute', left: 0, right: 0, top: 22, display: 'flex', justifyContent: 'center'}}><G s={it.ns ?? 38} style={{textAlign: 'center'}}>{it.name}</G></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 96, height: ih - 250, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{it.sp ? <Sp k={it.sp} w={it.sw ?? 230} h={it.sw ?? 230} style={{objectFit: 'contain', filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.4))'}}/> : it.card ? <Card k={it.card} w={170} rar={it.rar} cost={it.cost}/> : it.icon === 'gem' ? <Gem s={170}/> : it.icon === 'coin' ? <Coin s={160}/> : null}
          {it.big && <G s={it.bs ?? 100} style={{marginTop: it.sp ? -10 : 0}}>{it.big}</G>}{it.qty && <G s={it.qs ?? 34} c="#ffe98a" style={{textAlign: 'center', marginTop: 4}}>{it.qty}</G>}</div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, display: 'flex', justifyContent: 'center'}}><Btn c={sold ? 'grey' : it.bc ?? 'green'} w={iw - 90} h={92} s={it.ps ?? 46} press={pressK(t, pa)}>{sold ? (it.sold ?? 'Bought') : it.price}</Btn></div>
        {it.tag && (it.tagAt == null || t >= A(c, it.tagAt)) && <div style={{position: 'absolute', right: -16, top: -18, padding: '4px 20px', borderRadius: 16, background: '#e0382a', border: `4px solid ${INK}`, transform: `rotate(6deg) scale(${it.tagAt == null ? 1 : pop(t, A(c, it.tagAt))})`}}><G s={34}>{it.tag}</G></div>}
      </div>; })}</div>
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 850, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={54} c="#ffe98a" style={{textAlign: 'center'}}>{foot}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- Pass Royale
const CrPass = ({t, c, at: at0, z: zz, cy: cyy, title = 'Pass Royale', lanes = [], n = 9, tone = 'purple', foot, footAt, big, count, top}) => { const at = A(c, at0, 0); if (t < at) return null; const lh = lanes.length > 1 ? 196 : 250; const y0 = 540 - (lanes.length * lh + (lanes.length - 1) * 22) / 2 + 40;
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (1)} cy={cyy ?? (540)}>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 54, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, at + .1)}}><G s={66}>{title}</G>{top && <G s={36} c="#ffe98a">{top}</G>}</div>
    {lanes.map((l, li) => { const a = A(c, l.at, at + .2 + li * .2); const kk = pop(t, a, .45); if (kk <= 0) return null; const ra = A(c, l.fillAt, a + .3); const x = l.strikeAt != null ? seg(t, A(c, l.strikeAt), A(c, l.strikeAt) + .3) : 0; const cc = l.c === 'gold' ? ['#ffe27a', '#e09a12'] : l.c === 'diamond' ? ['#9df0ff', '#b56bff'] : ['#8fd0ff', '#2b7fd6'];
      return <div key={li} style={{position: 'absolute', left: 90, top: y0 + li * (lh + 22), width: 1740, height: lh, borderRadius: 28, background: INK, transform: `translateX(${(1 - kk) * -200}px)`, opacity: clamp(kk * 2)}}>
        <div style={{position: 'absolute', inset: 6, borderRadius: 23, background: `linear-gradient(90deg, ${cc[0]} 0%, ${cc[1]} 100%)`, boxShadow: 'inset 0 4px 0 rgba(255,255,255,.45), inset 0 -6px 0 rgba(0,0,0,.2)', opacity: .95}}/>
        <div style={{position: 'absolute', left: 30, top: 0, width: 300, height: lh, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{l.sp && <Sp k={l.sp} w={lh * .46}/>}<G s={44}>{l.name}</G>{l.price && <G s={l.ps ?? 40} c="#ffe98a">{l.price}</G>}</div>
        <div style={{position: 'absolute', left: 350, right: 30, top: 0, height: lh, display: 'flex', alignItems: 'center', gap: 14}}>{Array.from({length: n}, (_, i) => { const ia = ra + i * (l.per ?? .09); const ik = pop(t, ia, .3); const it = (l.items || [])[i % Math.max(1, (l.items || []).length)] || {}; const gone = l.removeAt != null && (l.removed || []).includes(i) && t >= A(c, l.removeAt) + i * .05;
          return <div key={i} style={{flex: 1, height: lh - 50, borderRadius: 18, background: gone ? 'rgba(8,14,26,.45)' : 'rgba(255,255,255,.92)', border: `4px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${lerp(.3, 1, ik)})`, opacity: clamp(ik * 2), position: 'relative'}}>
            {!gone && (it.sp ? <Sp k={it.sp} w={(lh - 50) * .62} h={(lh - 50) * .62} style={{objectFit: 'contain'}}/> : it.icon === 'gem' ? <Gem s={(lh - 50) * .5}/> : it.icon === 'coin' ? <Coin s={(lh - 50) * .46}/> : it.icon === 'trophy' ? <Trophy s={(lh - 50) * .5}/> : <Sp k="s_crown" w={(lh - 50) * .5}/>)}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 2, textAlign: 'center'}}><Bd s={22} c={gone ? 'rgba(255,255,255,.5)' : DK}>{(l.first ?? 1) + i}</Bd></div></div>; })}</div>
        {x > 0 && <div style={{position: 'absolute', left: 20, right: 20, top: lh / 2 - 6, height: 12, borderRadius: 6, background: '#e0382a', border: `3px solid ${INK}`, transformOrigin: '0 50%', transform: `scaleX(${x})`}}/>}
        {l.note && t >= A(c, l.noteAt, a + .6) && <div style={{position: 'absolute', right: 24, top: -26, transform: `scale(${pop(t, A(c, l.noteAt, a + .6))}) rotate(3deg)`, padding: '4px 22px', borderRadius: 16, background: l.nc ?? '#e0382a', border: `4px solid ${INK}`}}><G s={36}>{l.note}</G></div>}
      </div>; })}
    {count && <div style={{position: 'absolute', left: 0, width: 1920, top: count.y ?? 800, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20, ...fin(t, A(c, count.at, at + .5))}}><G s={130} c="#ffe98a">{num(count, t, c)}</G><G s={60}>{count.label}</G></div>}
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 950, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={52} c="#ffe98a">{foot}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- emote bubbles (over whatever is behind, or over the menu backdrop)
const CrEmote = ({t, c, at: at0, items = [], bg, tone = 'blue', title, titleAt, veil}) => { const at = A(c, at0, 0); if (t < at) return null;
  return <AbsoluteFill style={fin0(t, at)}>{bg && <MenuBg t={t} tone={tone}/>}{veil && <AbsoluteFill style={{background: `rgba(6,10,20,${veil})`}}/>}
    {title && <div style={{position: 'absolute', left: 0, width: 1920, top: 70, display: 'flex', justifyContent: 'center', ...fin(t, A(c, titleAt, at + .1))}}><G s={62}>{title}</G></div>}
    {items.map((it, i) => { const a = A(c, it.at, at + .2 + i * .3); if (t < a) return null; const out = it.out != null ? 1 - seg(t, A(c, it.out), A(c, it.out) + .25) : 1; if (out <= 0) return null; const kk = pop(t, a, .4); const s = it.s ?? 260; const wig = Math.sin((t - a) * 7) * 3 * (1 - seg(t, a, a + 1.5));
      return <div key={i} style={{position: 'absolute', left: it.x, top: it.y, transform: `scale(${lerp(.2, 1, kk)}) rotate(${wig}deg)`, transformOrigin: it.right ? '100% 100%' : '0 100%', opacity: out, display: 'flex', flexDirection: it.right ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: 0}}>
        <div style={{position: 'relative', padding: 18, borderRadius: 40, background: '#fff', border: `5px solid ${INK}`, boxShadow: '0 12px 0 rgba(0,0,0,.3), 0 30px 40px rgba(0,0,0,.35)', display: 'flex', alignItems: 'center', gap: 22, flexDirection: it.right ? 'row-reverse' : 'row'}}>
          <Sp k={it.k} w={s} h={s} style={{objectFit: 'contain'}}/>
          {it.text && <div style={{maxWidth: it.tw ?? 620, padding: '0 18px'}}>{it.name && <Bd s={30} c="#3b7fd6">{it.name}</Bd>}<Bd s={it.ts ?? 46}>{it.typed ? typed(it.text, t, a + .3, it.typed) : it.text}</Bd></div>}
          <div style={{position: 'absolute', [it.right ? 'right' : 'left']: 70, bottom: -24, width: 40, height: 40, background: '#fff', borderRight: `5px solid ${INK}`, borderBottom: `5px solid ${INK}`, transform: 'rotate(45deg)'}}/></div></div>; })}
  </AbsoluteFill>; };

// ---- the card screen
const CrCard = ({t, c, at: at0, z: zz, cy: cyy, card: k, name, rar = 'c', cost, lvls = [], lvl, stats = [], btn, tone = 'blue', note, noteAt, kind, big, swap = [], x = 0, sub, subAt, cap, capAt}) => { const at = A(c, at0, 0); if (t < at) return null; const kk = pop(t, at + .1, .5);
  let L = lvl, la = at, key = k, rr = rar; for (const s of lvls) if (t >= A(c, s.at)) { L = s.lvl; la = A(c, s.at); } for (const s of swap) if (t >= A(c, s.at)) { key = s.k; rr = s.rar ?? rr; la = Math.max(la, A(c, s.at)); }
  const bump = 1 + .16 * (1 - seg(t, la, la + .35)) * (la > at ? 1 : 0);
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (1.15)} cy={cyy ?? (572)}>
    <div style={{position: 'absolute', left: 250 + x, top: 190, width: 480, transform: `scale(${lerp(.4, 1, kk) * bump})`, opacity: clamp(kk * 2)}}>
      <div style={{position: 'absolute', left: 240, top: 300}}><Rays t={t} s={900} o={la > at ? .3 + .5 * (1 - seg(t, la, la + .8)) : .22}/></div>
      <Card k={key} w={480} cost={cost} rar={rr} lvl={L != null ? `Level ${L}` : null} glow={la > at ? 1 - seg(t, la, la + .8) : 0}/></div>
    <div style={{position: 'absolute', left: 250 + x - 100, width: 680, top: 820, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, at + .3)}}><G s={66}>{name}</G>{kind && <G s={38} c={rr === 'r' ? '#ffd08a' : rr === 'e' ? '#e3b3ff' : rr === 'c' ? '#bfe0ff' : '#ffe98a'}>{kind}</G>}</div>
    <div style={{position: 'absolute', left: 880 + x, top: 200, width: 800}}>
      {cap && <div style={{marginBottom: 26, ...fin(t, A(c, capAt, at + .3))}}><G s={56}>{cap}</G></div>}
      {stats.map((s, i) => { const a = A(c, s.at, at + .4 + i * .2); const sk = pop(t, a, .4); if (sk <= 0) return null; const ua = s.upAt != null ? A(c, s.upAt) : null; const up = ua != null && t >= ua;
        return <div key={i} style={{height: 124, marginBottom: 18, borderRadius: 22, background: INK, position: 'relative', transform: `translateX(${(1 - sk) * 160}px)`, opacity: clamp(sk * 2)}}><div style={{position: 'absolute', inset: 5, borderRadius: 18, background: i % 2 ? 'linear-gradient(180deg, #e9f1f8 0%, #cfdcea 100%)' : 'linear-gradient(180deg, #f6fafd 0%, #dbe6f1 100%)', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 20}}>
          {s.icon === 'coin' ? <Coin s={56}/> : s.icon === 'gem' ? <Gem s={56}/> : s.icon === 'trophy' ? <Trophy s={56}/> : s.icon === 'drop' ? <Drop s={48}/> : s.sp ? <Sp k={s.sp} w={60}/> : null}
          <div style={{flex: 1}}><Bd s={30} c="#6b84a6">{s.label}</Bd><Bd s={s.s ?? 50}>{up ? s.up : num(s, t, c)}</Bd></div>
          {s.plus && up && <div style={{transform: `scale(${pop(t, ua)})`}}><Bd s={44} c="#2f9a1c">{s.plus}</Bd></div>}</div></div>; })}
      {btn && t >= A(c, btn.at, at + .8) && <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${pop(t, A(c, btn.at, at + .8))})`, transformOrigin: '0 50%'}}><Btn c={btn.c ?? 'green'} w={btn.w ?? 460} h={108} press={pressK(t, btn.pressAt != null ? A(c, btn.pressAt) : null)}>{btn.icon === 'gem' ? <Gem s={56}/> : btn.icon === 'none' ? null : <Coin s={54}/>}{btn.text}</Btn>{btn.note && <G s={40} c="#ffe98a">{btn.note}</G>}</div>}
      {sub && <div style={{marginTop: 26, ...fin(t, A(c, subAt, at + 1))}}><G s={46} c="#ffe98a" style={{whiteSpace: 'pre-line'}}>{sub}</G></div>}
    </div>
    {note && t >= A(c, noteAt, at + 1) && <div style={{position: 'absolute', left: 0, width: 1920, top: 950, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, A(c, noteAt, at + 1))})`}}><G s={54} c="#ffe98a">{note}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- clan chat
const CrChat = ({t, c, at: at0, z: zz, cy: cyy, clan = 'Clan', info, msgs = [], tone = 'blue', badge = 's_lg4', big, w = 1100, foot, footAt}) => { const at = A(c, at0, 0); if (t < at) return null; const k = pop(t, at, .45); const shown = msgs.filter(m => t >= A(c, m.at, at)); const H_ = 190 + Math.min(5, msgs.length) * 118;
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (Math.min(1.35, 900 / H_))} cy={cyy ?? (540)}>
    <Panel w={w} h={H_} k={k} tone={tone} x={big ? 120 : undefined} title={null}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 120, background: 'linear-gradient(180deg, #3d8bea 0%, #2a6fd6 100%)', display: 'flex', alignItems: 'center', padding: '0 28px', gap: 22, borderBottom: `4px solid ${INK}`}}><Sp k={badge} w={84}/><div><G s={46}>{clan}</G>{info && <P s={24}>{info}</P>}</div></div>
      <div style={{position: 'absolute', left: 24, right: 24, top: 140, bottom: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22}}>{shown.slice(-5).map((m, i) => { const a = A(c, m.at, at); const mk = pop(t, a, .35);
        return m.kind === 'sys' ? <div key={m.text} style={{textAlign: 'center', transform: `scale(${mk})`}}><Bd s={m.s ?? 50} c={m.c ?? '#2f7a1c'}>{m.text}</Bd></div>
          : <div key={m.text} style={{display: 'flex', gap: 16, alignItems: 'flex-start', flexDirection: m.me ? 'row-reverse' : 'row', transform: `scale(${mk})`, transformOrigin: m.me ? '100% 100%' : '0 100%'}}>
            {m.sp && <Sp k={m.sp} w={96} h={96} style={{objectFit: 'contain'}}/>}
            <div style={{maxWidth: w - 300, padding: '14px 24px', borderRadius: 20, background: m.me ? '#bfe6ff' : '#fff', border: `4px solid ${INK}`}}><div style={{display: 'flex', gap: 14, alignItems: 'baseline'}}><Bd s={28} c="#3b7fd6">{m.name}</Bd>{m.role && <Bd s={22} c="#8a98ac">{m.role}</Bd>}</div><Bd s={m.s ?? 50}>{m.text}</Bd></div></div>; })}</div>
    </Panel>
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 970, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={50} c="#ffe98a">{foot}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- a leaderboard
const CrBoard = ({t, c, at: at0, z: zz, cy: cyy, title, rows = [], tone = 'blue', w = 1300, rh = 108, foot, footAt, big, top, x}) => { const at = A(c, at0, 0); if (t < at) return null; const k = pop(t, at, .45); const H_ = rows.length * (rh + 12) + 150 + (foot ? 70 : 0);
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (Math.min(1.5, 1720 / w, 960 / (H_ + 100)))} cy={cyy ?? (540)}>
    {top && <div style={{position: 'absolute', left: 0, width: 1920, top: (1080 - H_) / 2 - 76, display: 'flex', justifyContent: 'center', ...fin(t, at + .1)}}><G s={44} c="#ffe98a">{top}</G></div>}
    <Panel w={w} h={H_} title={title} k={k} tone={tone} plain x={x}>
      <div style={{position: 'absolute', left: 18, right: 18, top: 12}}>{rows.map((r, i) => { const a = A(c, r.at, at + .25 + i * .12); const rk = pop(t, a, .35); const hl = r.hl != null && t >= A(c, r.hl, a); const x_ = r.strike != null ? seg(t, A(c, r.strike), A(c, r.strike) + .3) : 0; const dm = r.dimAt != null && t >= A(c, r.dimAt);
        return <div key={i} style={{height: rh, marginBottom: 12, borderRadius: 20, background: INK, position: 'relative', transform: `translateX(${(1 - rk) * (i % 2 ? 140 : -140)}px) scale(${hl ? 1.03 : 1})`, opacity: rk <= 0 ? 0 : clamp(rk * 2) * (dm ? .5 : 1)}}><div style={{position: 'absolute', inset: 5, borderRadius: 16, background: hl ? 'linear-gradient(180deg, #ffe98a 0%, #f0a51a 100%)' : r.c === 'red' ? 'linear-gradient(180deg, #ffb3a6 0%, #e0564a 100%)' : 'linear-gradient(180deg, #f6fafd 0%, #d3e0ee 100%)', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 22}}>
          {r.rank != null && <div style={{width: 70, textAlign: 'center'}}><Bd s={rh * .46} c="#3b5f8f">{r.rank}</Bd></div>}
          {r.sp ? <Sp k={r.sp} w={rh * .78} h={rh * .78} style={{objectFit: 'contain'}}/> : r.icon === 'trophy' ? <Trophy s={rh * .6}/> : r.icon === 'coin' ? <Coin s={rh * .55}/> : r.icon === 'gem' ? <Gem s={rh * .6}/> : r.icon === 'crown' ? <Sp k="s_crown" w={rh * .7}/> : null}
          <div style={{flex: 1}}><Bd s={r.s ?? rh * .42}>{r.name}</Bd>{r.sub && <Bd s={rh * .23} c="#6b84a6">{r.sub}</Bd>}</div>
          {(r.val != null || r.to != null) && (r.valAt == null || t >= A(c, r.valAt)) && <Bd s={r.vs ?? rh * .5} c={r.vc ?? '#1c3558'}>{r.to != null ? num({...r, at: r.valAt ?? a}, t, c) : r.val}</Bd>}
          {x_ > 0 && <div style={{position: 'absolute', left: 16, right: 16, top: '50%', height: 10, marginTop: -5, borderRadius: 5, background: '#e0382a', border: `3px solid ${INK}`, transformOrigin: '0 50%', transform: `scaleX(${x_})`}}/>}</div></div>; })}</div>
      {foot && <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={42} c="#ffe98a">{foot}</G></div>}
    </Panel><Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- matchmaking, then the versus screen
const CrVs = ({t, c, at: at0, z: zz, cy: cyy, search, foundAt, left = {}, right = {}, win, winAt, tone = 'dark', title, foot, footAt}) => { const at = A(c, at0, 0); if (t < at) return null; const fa = A(c, foundAt, at + (search ? 1.4 : 0)); const found = t >= fa; const k = pop(t, fa, .5); const wa = winAt != null ? A(c, winAt) : null;
  const Side = ({e, side}) => { const col = side === 'l' ? ['#6fb8ff', '#2a6fd6'] : ['#ff9a8a', '#d43327']; const won = wa != null && t >= wa && win === side; const lost = wa != null && t >= wa && win && win !== side; const va = A(c, e.at, fa + .3);
    return <div style={{position: 'absolute', [side === 'l' ? 'left' : 'right']: 90, top: 250, width: 760, height: 560, borderRadius: 34, background: INK, transform: `translateX(${(1 - k) * (side === 'l' ? -900 : 900)}px) scale(${won ? 1.05 : 1})`, filter: lost ? 'grayscale(.7) brightness(.6)' : 'none'}}>
      <div style={{position: 'absolute', inset: 6, borderRadius: 29, background: `linear-gradient(180deg, ${col[0]} 0%, ${col[1]} 100%)`, boxShadow: 'inset 0 5px 0 rgba(255,255,255,.4), inset 0 -8px 0 rgba(0,0,0,.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
        {e.sp && <Sp k={e.sp} w={e.sw ?? 210} h={e.sw ?? 210} style={{objectFit: 'contain', filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.4))'}}/>}
        <G s={e.ns ?? 62} style={{textAlign: 'center'}}>{e.name}</G>{e.sub && <G s={34} c="#ffe98a" style={{textAlign: 'center'}}>{e.sub}</G>}
        {(e.val != null || e.to != null) && t >= va && <div style={{transform: `scale(${pop(t, va)})`}}><G s={e.vs ?? 120}>{num({...e, at: va}, t, c)}</G></div>}
        {e.note && t >= A(c, e.noteAt, va + .5) && <G s={36} style={{textAlign: 'center', ...fin(t, A(c, e.noteAt, va + .5))}}>{e.note}</G>}</div>
      {won && <div style={{position: 'absolute', left: 0, right: 0, top: -70, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, wa)})`}}><Sp k="s_crown" w={150}/></div>}</div>; };
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (1.07)} cy={cyy ?? (505)}>
    {title && <div style={{position: 'absolute', left: 0, width: 1920, top: 80, display: 'flex', justifyContent: 'center', ...fin(t, at + .1)}}><G s={62}>{title}</G></div>}
    {search && !found && <div style={{position: 'absolute', left: 0, width: 1920, top: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}><div style={{width: 150, height: 150, borderRadius: '50%', border: '16px solid rgba(255,255,255,.2)', borderTopColor: '#ffe98a', transform: `rotate(${t * 360}deg)`}}/><G s={60}>{search}{'.'.repeat(1 + Math.floor(t * 3) % 3)}</G></div>}
    {found && <><Side e={left} side="l"/><Side e={right} side="r"/><div style={{position: 'absolute', left: 0, width: 1920, top: 440, display: 'flex', justifyContent: 'center', transform: `scale(${pop(t, fa + .2, .5) * 1})`}}><div style={{width: 190, height: 190, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff3a8 0%, #ffcf2e 50%, #d98a06 100%)', border: `7px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 30px rgba(0,0,0,.5)'}}><G s={96}>VS</G></div></div></>}
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 870, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, fa + 1))}}><G s={56} c="#ffe98a" style={{textAlign: 'center'}}>{foot}</G></div>}
  </Fit></AbsoluteFill>; };

// ---- towers in a row with health bars
const CrTowers = ({t, c, at: at0, z: zz, cy: cyy, title, top, items = [], tone = 'blue', H = 420, foot, footAt, big, bw = 120}) => { const at = A(c, at0, 0); if (t < at) return null; const n = items.length; const step = n <= 3 ? 560 : Math.min(250, 1640 / n); const x0 = 960 - (n - 1) * step / 2; const base = 880;
  return <AbsoluteFill style={fin0(t, at)}><MenuBg t={t} tone={tone}/><Fit z={zz ?? (1)} cy={cyy ?? (540)}>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, at + .1)}}>{title && <G s={62}>{title}</G>}{top && <G s={36} c="#ffe98a">{top}</G>}</div>
    {items.map((it, i) => { const a = A(c, it.at, at + .3 + i * .1); const kk = pop(t, a, .45); if (kk <= 0) return null; const fr = (it.frac ?? 1) * eo(seg(t, a + .1, a + .1 + (it.dur ?? .9))); const h = Math.max(8, H * fr); const col = it.c === 'red' ? ['#ff9a8a', '#e03a2e'] : it.c === 'gold' ? ['#ffe98a', '#f0a51a'] : it.c === 'grey' ? ['#c9d2e0', '#7c8798'] : ['#7fd0ff', '#2b86e6']; const hl = it.hl != null && t >= A(c, it.hl, a);
      return <div key={i} style={{position: 'absolute', left: x0 + i * step - step / 2, top: 0, width: step, height: 1080}}>
        <div style={{position: 'absolute', left: step / 2 - bw / 2, top: base - 150 - H, width: bw, height: H, borderRadius: 16, background: 'rgba(8,14,26,.5)', border: `4px solid ${INK}`, overflow: 'hidden', opacity: clamp(kk * 2)}}><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: `linear-gradient(180deg, ${col[0]} 0%, ${col[1]} 100%)`, boxShadow: 'inset 6px 0 0 rgba(255,255,255,.35)'}}/></div>
        <div style={{position: 'absolute', left: -100, width: step + 200, top: base - 150 - h - 66, display: 'flex', justifyContent: 'center', opacity: seg(t, a + .2, a + .5), transform: `scale(${hl ? 1.2 : 1})`}}><G s={it.vs ?? 44} c={hl ? '#ffe98a' : '#fff'}>{it.to != null ? num({...it, at: a + .1, dur: it.dur ?? .9}, t, c) : it.val}</G></div>
        <Sp k={it.sp ?? (it.c === 'red' ? 's_tk_r' : 's_tk_b')} w={Math.min(150, step * .7)} style={{position: 'absolute', left: step / 2 - Math.min(150, step * .7) / 2, top: base - 138, transform: `scale(${lerp(.3, 1, kk)})`, transformOrigin: '50% 100%', filter: it.c === 'grey' ? 'grayscale(1) brightness(.8)' : 'drop-shadow(0 10px 10px rgba(0,0,0,.4))'}}/>
        <div style={{position: 'absolute', left: -60, width: step + 120, top: base + 34, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: clamp(kk * 2)}}><G s={it.ls ?? 40} c={hl ? '#ffe98a' : '#fff'}>{it.label}</G>{it.sub && <G s={26} c="#cfd8e8">{it.sub}</G>}</div></div>; })}
    {foot && <div style={{position: 'absolute', left: 0, width: 1920, top: 990, display: 'flex', justifyContent: 'center', ...fin(t, A(c, footAt, at + 1))}}><G s={46} c="#ffe98a">{foot}</G></div>}
    <Big t={t} c={c} e={big}/></Fit></AbsoluteFill>; };

// ---- a phone held upright, a real loading screen in it
const CrPhone = ({t, c, at: at0, z: zz, cy: cyy, src, pos = '50% 40%', x = 560, tone = 'dark', chips = [], title, sub, subAt, titleAt, bar, bg = true, lines = [], out: out0}) => { const at = A(c, at0, 0); if (t < at) return null; const out = out0 != null ? 1 - seg(t, A(c, out0), A(c, out0) + .3) : 1; if (out <= 0) return null; const k = pop(t, at + .05, .55); const W_ = 440, H_ = 900;
  return <AbsoluteFill style={{opacity: (at <= .02 ? 1 : seg(t, at, at + .25)) * out}}>{bg && <MenuBg t={t} tone={tone}/>}<Fit z={zz ?? (1.08)} cy={cyy ?? (540)}>
    <div style={{position: 'absolute', left: x - W_ / 2, top: 90, width: W_, height: H_, borderRadius: 62, background: '#0c0e12', boxShadow: '0 50px 110px rgba(0,0,0,.65), inset 0 0 0 3px #3a3f4a, inset 0 0 0 7px #15171c', transform: `translateY(${(1 - k) * 120}px) rotate(${lerp(-7, -2, clamp(k)) + Math.sin(t * .6) * .6}deg)`, opacity: clamp(k * 2)}}>
      <div style={{position: 'absolute', left: 16, top: 16, right: 16, bottom: 16, borderRadius: 48, overflow: 'hidden', background: '#000'}}><Img src={ph(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${lerp(1.02, 1.1, clamp((t - at) / 10))})`}}/>
        {bar && <div style={{position: 'absolute', left: 40, right: 40, bottom: 60, height: 26, borderRadius: 13, background: 'rgba(8,14,26,.8)', border: '3px solid #0b1322', overflow: 'hidden'}}><div style={{width: `${seg(t, A(c, bar.at, at + .4), A(c, bar.at, at + .4) + (bar.d ?? 2.4)) * 100}%`, height: '100%', background: 'linear-gradient(180deg, #ffe98a 0%, #f0a51a 100%)'}}/></div>}</div>
      <div style={{position: 'absolute', left: W_ / 2 - 54, top: 28, width: 108, height: 30, borderRadius: 15, background: '#0c0e12'}}/></div>
    <div style={{position: 'absolute', left: x + W_ / 2 + 110, top: 220, width: 1920 - (x + W_ / 2 + 110) - 80}}>
      {title && <div style={fin(t, A(c, titleAt, at + .3))}><G s={76} style={{whiteSpace: 'pre-line'}}>{title}</G></div>}
      {sub && <div style={{marginTop: 14, ...fin(t, A(c, subAt, at + .7))}}><G s={44} c="#ffe98a" style={{whiteSpace: 'pre-line'}}>{sub}</G></div>}
      <div style={{marginTop: 34, display: 'flex', flexWrap: 'wrap', gap: 18}}>{chips.map((ch, i) => { const a = A(c, ch.at, at + .8 + i * .2); const ck = pop(t, a, .35); if (ck <= 0) return null;
        return <div key={i} style={{padding: '8px 26px', borderRadius: 20, background: ch.c === 'gold' ? 'linear-gradient(180deg, #ffe98a 0%, #f0a51a 100%)' : ch.c === 'green' ? 'linear-gradient(180deg, #a9f25c 0%, #57c41f 100%)' : 'linear-gradient(180deg, #8fd0ff 0%, #3b86e6 100%)', border: `4px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`, transform: `scale(${ck})`}}><G s={ch.s ?? 42}>{ch.text}</G></div>; })}</div>
      {lines.map((l, i) => { const a = A(c, l.at, at + 1 + i * .3); return t < a ? null : <div key={i} style={{marginTop: 22, transform: `scale(${pop(t, a)})`, transformOrigin: '0 50%'}}><G s={l.s ?? 54} c={l.c ?? '#fff'}>{l.to != null ? num({...l, at: a}, t, c) : l.text}</G></div>; })}
    </div></Fit></AbsoluteFill>; };

export const CRK = {cr_arena: CrArena, cr_deck: CrDeck, cr_elixir: CrElixir, cr_chest: CrChest, cr_result: CrResult, cr_road: CrRoad, cr_shop: CrShop, cr_pass: CrPass, cr_emote: CrEmote, cr_card: CrCard, cr_chat: CrChat, cr_board: CrBoard, cr_vs: CrVs, cr_towers: CrTowers, cr_phone: CrPhone};

// ---- the chapter card: the game's "new arena" screen. The arena model turns up in a burst of light, the ribbon carries the part, the title lands, a hint is typed.
export const CrChapter = ({t, n, title, q, sp: spk = 's_a_royal', tone = 'blue', photo, vid}) => { const k = pop(t, .5, .6); const tk = pop(t, 1.5, .5); const done = 2.3; const qn = Math.floor(clamp((t - done) / (q.length * .035)) * q.length);
  // vid: a real footage clip playing behind the card, dimmed, under the card's own colours (28 Nov 2026)
  return <AbsoluteFill>{vid && <AbsoluteFill style={{background: '#000'}}><OffthreadVideo muted src={staticFile(`a/vid/${vid}.mp4`)} style={{width: 1920, height: 1080, objectFit: 'cover', filter: 'brightness(.62) saturate(1.05)'}}/></AbsoluteFill>}<MenuBg t={t} tone={tone} o={vid ? .5 : 1}/>
    <div style={{position: 'absolute', left: 480, top: 540}}><Rays t={t} s={1500} o={.5 * clamp(k)}/></div>
    <Sp k={spk} w={800} h={800} style={{position: 'absolute', left: 60, top: 140, objectFit: 'contain', transform: `scale(${lerp(.2, 1, k)}) translateY(${Math.sin(t * 1.2) * 8}px)`, opacity: clamp(k * 2), filter: 'drop-shadow(0 40px 40px rgba(0,0,0,.5))'}}/>
    <div style={{position: 'absolute', left: 900, top: 250, transform: `scale(${pop(t, .9, .45)})`, transformOrigin: '0 50%'}}><Ribbon c="yellow" w={360} h={86}>Part {n}</Ribbon></div>
    <div style={{position: 'absolute', left: 860, top: 380, width: 1000, transform: `scale(${lerp(.5, 1, tk)})`, transformOrigin: '0 50%', opacity: clamp(tk * 2)}}><G s={title.length > 16 ? 112 : 140} style={{whiteSpace: 'pre-line', lineHeight: 1.02}}>{title}</G></div>
    <div style={{position: 'absolute', left: 868, top: title.length > 16 || title.includes('\n') ? 690 : 600, width: 960, height: 120}}><G s={46} c="#ffe98a" style={{whiteSpace: 'pre-line'}}>{q.slice(0, qn)}</G></div>
  </AbsoluteFill>; };
