// The Rocket League film's own devices, part 2: the game's screens, drawn as original designs (slanted panels, blue against orange, rarity colours).
//   rl_crate    a locked crate, a key, and what comes out is random
//   rl_bp       a blueprint: the item drawn in outline, the cost to build it, the cost cut in half
//   rl_trade    the player-to-player trade window; items cross; later it is switched off
//   rl_pass     the season pass track: tiers along a rail, a free lane and a paid lane, the marker travelling (also the film's timeline)
//   rl_bracket  a tournament bracket resolving to a winner
//   rl_board    the end-of-match scoreboard: blue team, orange team, rows that carry facts
//   rl_menu     the main menu: slanted buttons, one selected or struck out, a plain car turning on its podium
//   rl_queue    matchmaking across platforms: who can be in the same match
//   rl_drop     item cards flipping over, coloured by rarity
//   rl_term     era piece: a 1983 home computer running a text adventure
//   rl_store    a digital store listing in its era's dress: the title, the price, the counters
//   rl_patch    patch notes: version, date, lines tagged NEW / REMOVED / CHANGED, an update bar
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
import {A, RL, Tx, SH, fin, up, num, typed, roll, val, Slab, Arena, Car, Ball, Box, Head, Score} from './rlw.jsx';
const Night = ({t, children, dim = .0}) => <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 0%, #20357a 0%, #0b1434 50%, #05070f 100%)', overflow: 'hidden'}}>
  <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.7) 0 1.3px, transparent 1.8px)', backgroundSize: '23px 15px', opacity: .16, WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 30%, transparent 60%)'}}/>
  <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(60deg, rgba(90,140,255,.07) 0 2px, transparent 2px 60px), repeating-linear-gradient(-60deg, rgba(90,140,255,.07) 0 2px, transparent 2px 60px)'}}/>{children}</AbsoluteFill>;
export const RARE = {common: '#b9c2cc', uncommon: '#63d8e6', rare: '#3d8bff', veryrare: '#b45cff', import: '#ff3d5a', exotic: '#ffd23c', black: '#ff4fd8'};
const Icon = ({k = 'wheel', s = 120, c = '#fff'}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
  {k === 'wheel' && <><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="13"/>{[0, 72, 144, 216, 288].map(a => <line key={a} x1={50 + 13 * Math.cos(a * Math.PI / 180)} y1={50 + 13 * Math.sin(a * Math.PI / 180)} x2={50 + 40 * Math.cos(a * Math.PI / 180)} y2={50 + 40 * Math.sin(a * Math.PI / 180)}/>)}</>}
  {k === 'car' && <><rect x="8" y="48" width="84" height="22" rx="4"/><rect x="28" y="30" width="40" height="18" rx="3"/><circle cx="28" cy="74" r="10"/><circle cx="72" cy="74" r="10"/></>}
  {k === 'decal' && <><rect x="10" y="26" width="80" height="48" rx="6"/><path d="M18 62 L40 36 M36 66 L62 34 M56 68 L82 38"/></>}
  {k === 'boost' && <><path d="M12 50 Q40 20 88 50 Q40 80 12 50 Z"/><path d="M30 50 Q48 38 70 50 Q48 62 30 50 Z"/></>}
  {k === 'hat' && <><path d="M22 66 L30 30 L70 30 L78 66 Z"/><line x1="10" y1="68" x2="90" y2="68"/></>}
  {k === 'ball' && <><circle cx="50" cy="50" r="40"/><path d="M50 26 L72 42 L64 68 L36 68 L28 42 Z"/></>}
  {k === 'trophy' && <><path d="M30 14 H70 V40 A20 20 0 0 1 30 40 Z"/><path d="M30 22 H14 A16 16 0 0 0 32 44 M70 22 H86 A16 16 0 0 1 68 44 M50 60 V76 M32 86 H68 M38 76 H62"/></>}
  {k === 'key' && <><circle cx="30" cy="50" r="18"/><path d="M48 50 H90 M74 50 V64 M86 50 V60"/></>}
  {k === 'lock' && <><rect x="22" y="44" width="56" height="42" rx="6"/><path d="M34 44 V30 A16 16 0 0 1 66 30 V44"/></>}
  {k === 'pad' && <><rect x="10" y="30" width="80" height="44" rx="20"/><path d="M28 44 V60 M20 52 H36"/><circle cx="68" cy="46" r="4"/><circle cx="76" cy="58" r="4"/></>}
  {k === 'pc' && <><rect x="12" y="18" width="76" height="50" rx="4"/><path d="M36 84 H64 M50 68 V84"/></>}
  {k === 'phone' && <><rect x="30" y="8" width="40" height="84" rx="8"/><line x1="44" y1="80" x2="56" y2="80"/></>}
  {k === 'flag' && <><path d="M20 90 V12 M20 16 H80 L66 34 L80 52 H20"/></>}
  {k === 'coin' && <><circle cx="50" cy="50" r="38"/><path d="M62 38 A16 16 0 1 0 62 62"/></>}
</svg>;
export {Icon};
const Card = ({it, on = 1, w = 300, h = 380}) => { const col = RARE[it.c] || it.c || RARE.rare;
  return <div style={{width: w, height: h, background: `linear-gradient(180deg, ${col}55 0%, #0a1230 70%)`, border: `5px solid ${col}`, boxSizing: 'border-box', boxShadow: `0 0 ${40 * on}px ${col}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '22px 14px 18px', transform: `rotateY(${(1 - on) * 90}deg)`, opacity: on > .02 ? 1 : 0}}>
    {it.top ? <Tx s={w * .095} w={800} up it c={col}>{it.top}</Tx> : <div/>}
    {it.big ? <Tx s={it.bs ?? w * .26} w={800} it lh={1} style={{whiteSpace: 'pre', textAlign: 'center'}}>{it.big}</Tx> : <Icon k={it.icon || 'wheel'} s={w * .46}/>}
    <div style={{textAlign: 'center'}}><Tx s={it.ls ?? w * .105} w={800} up lh={1.12} style={{whiteSpace: 'pre-line'}}>{it.label}</Tx>{it.sub && <Tx s={w * .08} w={600} c={'#cfdcff'} lh={1.2} style={{whiteSpace: 'pre-line', marginTop: 4}}>{it.sub}</Tx>}</div></div>; };

// ---- a crate, a key, a random item
export const RlCrate = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ka = A(c, e.keyAt, at + 1.2), oa = A(c, e.openAt, ka + 1.0); const op = eo(seg(t, oa, oa + .6)); const kk = clamp((t - at) / sd); const its = e.items || []; const spin = seg(t, oa + .3, oa + .3 + (e.spin ?? 2.2)); const pick = e.pick ?? its.length - 1; const W = 250;
  const pos = eo5(spin) * (its.length * 3 + pick); const kin = eo5(seg(t, ka, ka + .5));
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} kind={'bare'} rx={-22} ry={lerp(-40, -24, kk)} cx={e.cx ?? 560} cy={800} s={1.05}>
      <Box w={330} h={230} d={330} c={'#111b3d'} edge={op > 0 ? RL.gold : RL.cyan} front={<div style={{width: 330, height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon k={op > 0 ? 'coin' : 'lock'} s={110} c={op > 0 ? RL.gold : RL.cyan}/></div>}/>
      <Box w={346} h={44} d={346} y={230 + op * 260} c={'#1a2a5c'} edge={RL.cyan} o={1 - op * .8}/>
      {op > 0 && <div style={{position: 'absolute', left: -150, top: -230 - 900 * op, width: 300, height: 900 * op, background: 'linear-gradient(0deg, rgba(255,220,90,.75), rgba(255,220,90,0))', filter: 'blur(14px)'}}/>}
    </Arena>
    {t >= ka && t < oa + .5 && <div style={{position: 'absolute', left: lerp(-200, (e.cx ?? 560) - 220, kin), top: 560, transform: `rotate(${lerp(0, 90, seg(t, oa - .3, oa))}deg)`, opacity: 1 - seg(t, oa + .2, oa + .5)}}><Icon k={'key'} s={200} c={RL.gold}/></div>}
    <div style={{position: 'absolute', left: 60, top: 60, width: 1000}}>{e.top && <div style={up(t, at + .1)}><Tx s={e.ts ?? 76} w={800} up it lh={1.08} style={{textShadow: SH, whiteSpace: 'pre-line'}}>{e.top}</Tx></div>}
      {(e.notes || []).map((n, i) => <div key={i} style={up(t, A(c, n.at, at + 1 + i * .6), .4)}><Tx s={n.s ?? 44} w={600} c={n.c || '#dfe8ff'} lh={1.3} style={{textShadow: SH, marginTop: 8}}>{n.text}</Tx></div>)}</div>
    {t >= oa + .25 && its.length > 0 && <div style={{position: 'absolute', left: 1060, top: 250, width: 760, height: 470, overflow: 'hidden', ...fin(t, oa + .25, .3)}}>
      <div style={{position: 'absolute', left: 380 - W / 2 - 4, top: 0, width: W + 8, height: 470, border: `4px solid ${RL.gold}`, boxSizing: 'border-box', zIndex: 2, opacity: spin >= 1 ? 1 : .5}}/>
      <div style={{position: 'absolute', left: 380 - W / 2 - pos * (W + 20), top: 40, display: 'flex', gap: 20}}>{Array.from({length: its.length * 4 + 2}, (_, i) => <div key={i} style={{flex: 'none', transform: `scale(${spin >= 1 && i === its.length * 3 + pick ? 1.04 : .92})`}}><Card it={its[i % its.length]} w={W} h={380}/></div>)}</div></div>}
    {e.sub && <div style={{position: 'absolute', left: 1060, width: 760, top: 750, textAlign: 'center', ...up(t, A(c, e.subAt, oa + 2.6))}}><Tx s={46} w={700} style={{textShadow: SH}}>{e.sub}</Tx></div>}
  </AbsoluteFill>; };

// ---- a blueprint: the item in outline, what it costs to build, the price cut
export const RlBp = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const d = seg(t, at + .3, at + 1.8); const ca = A(c, e.costAt, at + 1.6); const ha = A(c, e.halfAt, 1e9); const hk = eo(seg(t, ha, ha + .7)); const v0 = lerp(0, e.to || 0, eo(seg(t, ca, ca + 1))); const v = lerp(v0, (e.to || 0) * (e.cut ?? .5), hk); const kk = clamp((t - at) / sd);
  return <AbsoluteFill style={fin(t, at, .4)}><Night t={t}/>
    <div style={{position: 'absolute', left: 150, top: 150, width: 820, height: 780, background: '#0f4fa8', backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,.14) 0 2px, transparent 2px 40px), repeating-linear-gradient(90deg, rgba(255,255,255,.14) 0 2px, transparent 2px 40px)', border: '6px solid rgba(255,255,255,.75)', boxSizing: 'border-box', transform: `rotate(${lerp(-3, -1.5, kk)}deg)`, boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
      <svg width="808" height="640" viewBox="0 0 808 640" fill="none" stroke="#fff" strokeWidth="5" style={{position: 'absolute', left: 0, top: 30}}>
        <circle cx="404" cy="320" r="230" strokeDasharray="1446" strokeDashoffset={1446 * (1 - d)}/><circle cx="404" cy="320" r="170" strokeDasharray="1068" strokeDashoffset={1068 * (1 - d)}/><circle cx="404" cy="320" r="52" strokeDasharray="327" strokeDashoffset={327 * (1 - d)}/>
        {[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={404 + 52 * Math.cos(a * Math.PI / 180)} y1={320 + 52 * Math.sin(a * Math.PI / 180)} x2={404 + lerp(52, 170, d) * Math.cos(a * Math.PI / 180)} y2={320 + lerp(52, 170, d) * Math.sin(a * Math.PI / 180)}/>)}
        <path d="M100 320 H50 M758 320 H708 M404 40 V20 M404 620 V600" strokeWidth="3" opacity={d}/></svg>
      <div style={{position: 'absolute', left: 30, bottom: 22}}><Tx s={34} w={700} up f={TH_MONO}>{e.item || 'Wheels'}</Tx></div><div style={{position: 'absolute', right: 30, bottom: 22}}><Tx s={26} w={500} f={TH_MONO} c={'rgba(255,255,255,.8)'}>{e.tag || 'Illustration'}</Tx></div></div>
    <div style={{position: 'absolute', left: 1040, top: 170, width: 780}}>
      <div style={up(t, at + .1)}><Slab c={RL.blue} style={{display: 'inline-block'}}><Tx s={46} w={800} it up ls={3}>{e.head || 'Blueprint'}</Tx></Slab></div>
      {e.top && <div style={up(t, at + .4)}><Tx s={e.ts ?? 64} w={800} it lh={1.1} style={{textShadow: SH, marginTop: 22, whiteSpace: 'pre-line'}}>{e.top}</Tx></div>}
      {(e.notes || []).map((n, i) => <div key={i} style={up(t, A(c, n.at, at + 1 + i * .6), .4)}><Tx s={42} w={600} c={n.c || '#dfe8ff'} lh={1.3} style={{textShadow: SH, marginTop: 10}}>{n.text}</Tx></div>)}
      {e.to != null && t >= ca && <div style={{marginTop: 26, ...fin(t, ca, .3)}}><Tx s={34} w={700} up c={'#cfdcff'}>{e.costLabel || 'Cost to build'}</Tx>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26}}><Tx s={170} w={800} it lh={1.05} c={hk > 0 ? RL.green : '#fff'} style={{textShadow: SH}}>{num(v)}</Tx><Tx s={50} w={700}>{e.unit || 'credits'}</Tx></div>
        {hk > 0 && <div style={up(t, ha + .5)}><Tx s={44} w={700} c={RL.green} style={{textShadow: SH}}>{e.cutText}</Tx></div>}</div>}</div>
  </AbsoluteFill>; };
const TH_MONO = 'IBM Plex Mono';

// ---- the trade window
export const RlTrade = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const aa = A(c, e.acceptAt, 1e9), oa = A(c, e.offAt, 1e9); const sw = eio(seg(t, aa + .3, aa + 1.1)); const off = seg(t, oa, oa + .5);
  const side = (name, items, col, flip, other) => <div style={{width: 700, background: 'rgba(8,14,34,.9)', borderTop: `10px solid ${col}`, padding: '20px 26px 26px', filter: `grayscale(${off})`, opacity: lerp(1, .55, off)}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><Tx s={40} w={800} it up>{name}</Tx><Tx s={28} w={800} up c={t >= aa ? RL.green : '#8fa0c8'}>{t >= aa ? 'Accepted' : 'Offering'}</Tx></div>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginTop: 18, minHeight: 250, opacity: Math.abs(1 - 2 * sw), transform: `translateX(${(flip ? -1 : 1) * (sw < .5 ? sw : sw - 1) * 300}px)`}}>{(sw < .5 ? items : other).map((it, i) => { const a = A(c, it.at, at + .4 + i * .2); return <div key={i} style={{opacity: t >= a ? 1 : .0, transform: `scale(${lerp(.7, 1, eo5(seg(t, a, a + .3)))})`}}><Card it={it} w={204} h={250}/></div>; })}</div></div>;
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} rx={-30} ry={-18} cy={720} s={.78} dim={.62}/>
    <Head t={t} at={at} top={e.top} s={e.ts ?? 66} y={50}/>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 240, display: 'flex', justifyContent: 'center', gap: 60, overflow: 'hidden', padding: '0 0 30px'}}>{side(e.ln || 'You', e.l || [], RL.blue, false, e.r || [])}{side(e.rn || 'Other player', e.r || [], RL.orange, true, e.l || [])}</div>
    {off > 0 && <div style={{position: 'absolute', left: 0, width: 1920, top: 420, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.6, 1, eo5(off))}) rotate(-4deg)`, opacity: clamp(off * 2)}}><div style={{border: `10px solid ${RL.red}`, padding: '14px 50px', background: 'rgba(20,4,10,.86)'}}><Tx s={e.offS ?? 110} w={800} it up c={RL.red} style={{whiteSpace: 'pre', textAlign: 'center'}}>{e.offText || 'Trading removed'}</Tx></div></div>}
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 70, textAlign: 'center', ...up(t, A(c, e.subAt, at + 1.5))}}><Tx s={44} w={600} style={{textShadow: SH}}>{e.sub}</Tx></div>}
  </AbsoluteFill>; };

// ---- the pass track: tiers on a rail; the marker travels to the newest one
export const RlPass = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const TW = e.tw ?? 420, G = 30; let f = e.from ?? 0;
  its.forEach((it, i) => { const a = A(c, it.at, at + .5 + i * .8); if (i > (e.from ?? 0) && t >= a - .5) f = lerp(Math.max(f, i - 1), i, eio(seg(t, a - .5, a + .1))); }); const cur = its.reduce((m, it, i) => t >= A(c, it.at, at + .5 + i * .8) ? i : m, e.from ?? 0);
  const x0 = 960 - TW / 2 - f * (TW + G);
  return <AbsoluteFill style={fin(t, at, .4)}><Night t={t}/><Head t={t} at={at} top={e.top} sub={e.sub} subAt={e.subAt != null ? A(c, e.subAt) : undefined} s={e.ts ?? 66} y={50}/>
    <div style={{position: 'absolute', left: 0, top: e.y ?? 300, width: 1920, height: 700, perspective: 1800}}><div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 700, transform: 'rotateX(8deg)'}}>
      <div style={{position: 'absolute', left: 0, top: 498, width: 1920, height: 14, background: 'rgba(255,255,255,.14)'}}/><div style={{position: 'absolute', left: 0, top: 498, width: clamp(x0 + f * (TW + G) + TW / 2, 0, 1920), height: 14, background: `linear-gradient(90deg, ${RL.blue}, ${RL.orange})`, boxShadow: `0 0 24px ${RL.orange}`}}/>
      {its.map((it, i) => { const x = x0 + i * (TW + G); if (x < -TW - 40 || x > 1960) return null; const on = i <= cur; const col = RARE[it.c] || it.c || (i % 2 ? RL.orange : RL.blue); const hot = i === cur;
        return <div key={i} style={{position: 'absolute', left: x, top: hot ? 0 : 30, width: TW, transform: `scale(${hot ? 1.06 : 1})`, transformOrigin: '50% 100%'}}>
          <div style={{height: 430, background: on ? `linear-gradient(180deg, ${col}66 0%, #0a1230 78%)` : 'rgba(16,22,44,.86)', border: `5px solid ${on ? col : 'rgba(255,255,255,.14)'}`, boxSizing: 'border-box', boxShadow: hot ? `0 0 60px ${col}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '20px 12px'}}>
            <Tx s={it.tsz ?? 46} w={800} it up c={on ? '#fff' : '#6c7aa3'}>{it.top}</Tx>
            {on ? (it.big ? <Tx s={it.bs ?? 92} w={800} it lh={1} style={{whiteSpace: 'pre', textAlign: 'center', textShadow: SH}}>{it.big}</Tx>   : <Icon k={it.icon || 'wheel'} s={150}/>) : <Icon k={'lock'} s={120} c={'#55618a'}/>}
            <Tx s={it.ls ?? 36} w={700} up lh={1.15} c={on ? '#fff' : '#6c7aa3'} style={{textAlign: 'center', whiteSpace: 'pre-line', minHeight: 84}}>{on ? it.label : (it.locked ?? '')}</Tx></div>
          <div style={{margin: '20px auto 0', width: 52, height: 52, borderRadius: '50%', background: on ? col : '#27304f', border: '6px solid #0a1230', boxShadow: on ? `0 0 20px ${col}` : 'none'}}/>
          <Tx s={26} w={700} up c={on ? '#dfe8ff' : '#55618a'} style={{textAlign: 'center', marginTop: 10}}>{it.tier ?? `Tier ${i + 1}`}</Tx></div>; })}</div></div>
    {e.lanes && <div style={{position: 'absolute', left: 60, top: (e.y ?? 330) - 56, display: 'flex', gap: 14}}><Slab c={'rgba(255,255,255,.16)'} pad={'4px 22px'}><Tx s={26} w={800} up it>{e.lanes[0]}</Tx></Slab><Slab c={RL.gold} pad={'4px 22px'}><Tx s={26} w={800} up it c={'#1a1300'}>{e.lanes[1]}</Tx></Slab></div>}
  </AbsoluteFill>; };

// ---- a bracket resolving to a winner. cols = [[8 names], [4], [2], [1]] (or shorter); ats = when each column appears
export const RlBracket = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const cols = e.cols || []; const n = cols.length; const H = 640, Y0 = e.y ?? 300; const CW = e.cw ?? Math.min(430, 1700 / n), GX = (1760 - CW * n) / Math.max(1, n - 1); const bh = e.bh ?? 66;
  return <AbsoluteFill style={fin(t, at, .4)}><Night t={t}/><Head t={t} at={at} top={e.top} sub={e.sub} subAt={e.subAt != null ? A(c, e.subAt) : undefined} s={e.ts ?? 62} y={44}/>
    {cols.map((col, j) => { const a = A(c, (e.ats || [])[j], at + .3 + j * 1.0); const x = 80 + j * (CW + GX); const m = col.length; return col.map((nm, i) => { const y = Y0 + (i + .5) * H / m - bh / 2; const next = cols[j + 1]; const win = next && next.includes(nm) && t >= A(c, (e.ats || [])[j + 1], at + .3 + (j + 1) * 1.0); const lastc = j === n - 1; const o = seg(t, a + i * .04, a + i * .04 + .3); const hot = lastc || nm === e.hot;
      return <React.Fragment key={j + '_' + i}>
        <div style={{position: 'absolute', left: x, top: y - (lastc ? 22 : 0), width: CW, height: bh + (lastc ? 44 : 0), background: lastc ? RL.gold : win ? (i % 2 ? RL.orange : RL.blue) : 'rgba(10,18,44,.92)', borderLeft: `8px solid ${i % 2 ? RL.orange : RL.blue}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 18px', opacity: o * (next && !win && t >= A(c, (e.ats || [])[j + 1], 1e9) ? .45 : 1), transform: 'skewX(-8deg)', boxShadow: lastc ? `0 0 60px ${RL.gold}` : 'none'}}>
          <Tx s={lastc ? (e.ws ?? 46) : (e.fs ?? 30)} w={800} up c={lastc ? '#1a1300' : '#fff'} style={{whiteSpace: 'nowrap', transform: 'skewX(8deg)'}}>{nm}</Tx></div>
        {next && <div style={{position: 'absolute', left: x + CW, top: y + bh / 2 - 2, width: GX * .5 * o, height: 4, background: win ? '#fff' : 'rgba(255,255,255,.25)'}}/>}
        {next && i % 2 === 0 && <><div style={{position: 'absolute', left: x + CW + GX * .5 - 2, top: y + bh / 2, width: 4, height: (H / m) * o, background: 'rgba(255,255,255,.25)'}}/><div style={{position: 'absolute', left: x + CW + GX * .5, top: y + bh / 2 + H / m / 2 - 2, width: GX * .5 * o, height: 4, background: 'rgba(255,255,255,.25)'}}/></>}
      </React.Fragment>; }); })}
    {e.prize && <div style={{position: 'absolute', right: 80, bottom: 60, textAlign: 'right', ...up(t, A(c, e.prize.at, at + 3))}}><Tx s={34} w={700} up c={'#cfdcff'}>{e.prize.k}</Tx><Tx s={e.prize.s ?? 120} w={800} it lh={1.05} c={RL.gold} style={{textShadow: SH}}>{val(t, c, e.prize, at)}</Tx></div>}
  </AbsoluteFill>; };

// ---- the end-of-match scoreboard
export const RlBoard = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const W = e.w ?? 1500;
  const team = (tm, col) => !tm ? null : <div style={{marginBottom: 18}}>
    <div style={{display: 'flex', alignItems: 'center', background: col, padding: '8px 26px', transform: 'skewX(-8deg)'}}><Tx s={e.hs ?? 44} w={800} it up style={{flex: 1}}>{tm.name}</Tx><Tx s={e.hs ?? 44} w={800} it up>{tm.col || ''}</Tx></div>
    {(tm.rows || []).map((r, i) => { const a = A(c, r.at, at + .4 + i * .35); const on = t >= a; const gone = r.outAt != null ? seg(t, A(c, r.outAt), A(c, r.outAt) + .4) : 0;
      return <div key={i} style={{display: 'flex', alignItems: 'center', background: r.hot && on ? 'rgba(255,210,60,.2)' : 'rgba(8,14,34,.88)', padding: `${e.pad ?? 20}px 26px`, borderBottom: '2px solid rgba(255,255,255,.08)', transform: `skewX(-8deg) translateX(${(1 - eo5(seg(t, a, a + .35))) * 40}px)`, opacity: (on ? 1 : 0) * lerp(1, .3, gone)}}>
        <Tx s={r.s ?? e.s ?? 50} w={700} style={{flex: 1, whiteSpace: 'nowrap', textDecoration: gone > .5 ? 'line-through' : 'none'}}>{r.name}</Tx>
        {r.tag && <div style={{background: r.tagC || RL.gold, padding: '2px 14px', marginRight: 20}}><Tx s={22} w={800} up c={'#1a1300'}>{r.tag}</Tx></div>}
        <Tx s={r.vs ?? e.vs ?? 56} w={800} it lh={1} style={{whiteSpace: 'pre'}}>{on ? val(t, c, r, at) : ''}</Tx></div>; })}</div>;
  return <AbsoluteFill style={fin(t, at, .4)}>{e.bg !== false && <Arena t={t} rx={-30} ry={lerp(-22, -14, clamp((t - at) / sd))} cy={720} s={.78} dim={e.dim ?? .6}><Ball r={66} y={Math.abs(Math.sin(t * 1.4)) * 200}/></Arena>}
    <Head t={t} at={at} top={e.top} sub={e.sub} subAt={e.subAt != null ? A(c, e.subAt) : undefined} s={e.ts ?? 62} y={44}/>
    <div style={{position: 'absolute', left: 960 - W / 2 + (e.dx ?? 0), top: e.y ?? 280, width: W}}>{team(e.l, RL.blue)}{team(e.r, RL.orange)}</div>
    {e.foot && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 60, textAlign: 'center', ...up(t, A(c, e.footAt, at + 2))}}><Tx s={44} w={700} style={{textShadow: SH}}>{e.foot}</Tx></div>}
  </AbsoluteFill>; };

// ---- the main menu: slanted buttons; a plain car turning on its podium
export const RlMenu = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const rx = -18, ry = -20;
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} kind={'bare'} rx={rx} ry={ry} cx={1380} cy={820} s={1.5} dim={0}><Box w={520} h={26} d={520} c={'#101a3c'} edge={RL.blue}/><Car y={26} yaw={t * 22} c={e.car === 'orange' ? RL.orange : e.car || RL.blue} s={1.5} boost={e.boost ? .6 : 0}/></Arena>
    <div style={{position: 'absolute', left: 100, top: 80, width: 1000}}>{e.top && <div style={up(t, at + .1)}><Tx s={e.ts ?? 74} w={800} it up lh={1.08} style={{textShadow: SH, whiteSpace: 'nowrap'}}>{e.top}</Tx></div>}{e.sub && <div style={up(t, A(c, e.subAt, at + .5))}><Tx s={42} w={600} c={'#dfe8ff'} style={{marginTop: 8, textShadow: SH}}>{e.sub}</Tx></div>}</div>
    <div style={{position: 'absolute', left: 100, top: e.y ?? 320, width: e.w ?? 1060}}>{its.map((it, i) => { const a = A(c, it.at, at + .3 + i * .3); if (t < a) return null; const sel = it.selAt != null ? seg(t, A(c, it.selAt), A(c, it.selAt) + .25) : (it.sel ? 1 : 0); const st = it.strikeAt != null ? seg(t, A(c, it.strikeAt), A(c, it.strikeAt) + .3) : 0;
      return <div key={i} style={{...up(t, a, .35, 0), marginBottom: e.gap ?? 20}}><div style={{position: 'relative', background: sel > .5 ? '#fff' : 'rgba(8,14,34,.88)', borderLeft: `12px solid ${st > .5 ? RL.red : sel > .5 ? RL.orange : RL.blue}`, padding: `${e.pad ?? 22}px 34px`, transform: `skewX(-10deg) translateX(${sel * 30}px)`, display: 'flex', alignItems: 'center', opacity: lerp(1, .5, st)}}>
        <Tx s={it.s ?? e.s ?? 56} w={800} it up c={sel > .5 ? '#0a1230' : '#fff'} style={{flex: 1, whiteSpace: 'nowrap'}}>{it.label}</Tx>{it.v && <Tx s={it.vs ?? e.vs ?? 42} w={700} c={sel > .5 ? '#0a1230' : (it.vc || '#ffd9a8')} style={{whiteSpace: 'nowrap', marginLeft: 36}}>{it.v}</Tx>}
        {st > 0 && <div style={{position: 'absolute', left: 20, top: '50%', width: `${st * 94}%`, height: 7, background: RL.red}}/>}</div></div>; })}</div>
    {e.foot && <div style={{position: 'absolute', left: 100, bottom: 70, ...up(t, A(c, e.footAt, at + 2))}}><Tx s={e.fs ?? 46} w={700} style={{textShadow: SH}}>{e.foot}</Tx></div>}
  </AbsoluteFill>; };

// ---- matchmaking across platforms: lines to one match
export const RlQueue = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const P = [[330, 330], [1590, 330], [330, 800], [1590, 800]]; const HX = 960, HY = 565; const st = (e.status || []).reduce((m, s) => t >= A(c, s.at) ? s : m, null);
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} rx={-30} ry={-18} cy={720} s={.78} dim={.66}/>
    <Head t={t} at={at} top={e.top} s={e.ts ?? 60} y={36}/>
    <svg width="1920" height="1080" style={{position: 'absolute'}}>{its.map((it, i) => { const [x, y] = P[i]; const la = A(c, it.linkAt, 1e9); const k = eo(seg(t, la, la + .6)); const bl = it.blockAt != null && t >= A(c, it.blockAt) && t < la; return <React.Fragment key={i}>
      <line x1={x} y1={y} x2={HX} y2={HY} stroke="rgba(255,255,255,.14)" strokeWidth="6" strokeDasharray="14 14"/>
      {k > 0 && <line x1={x} y1={y} x2={lerp(x, HX, k)} y2={lerp(y, HY, k)} stroke={RL.green} strokeWidth="10" style={{filter: `drop-shadow(0 0 10px ${RL.green})`}}/>}
      {bl && <g transform={`translate(${(x + HX) / 2}, ${(y + HY) / 2})`}><circle r="44" fill="#1a0509" stroke={RL.red} strokeWidth="8"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke={RL.red} strokeWidth="10" strokeLinecap="round"/></g>}</React.Fragment>; })}</svg>
    <div style={{position: 'absolute', left: HX - 170, top: HY - 100, width: 340, height: 200, background: 'rgba(8,14,34,.95)', border: `6px solid ${its.every(it => t >= A(c, it.linkAt, 1e9)) ? RL.green : '#fff'}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'skewX(-8deg)'}}><Tx s={30} w={700} up c={'#cfdcff'}>{e.hubTop || 'One match'}</Tx><Tx s={e.hubS ?? 58} w={800} it up lh={1.05} style={{whiteSpace: 'pre', textAlign: 'center'}}>{(e.hub || []).reduce((m, s) => t >= A(c, s.at) ? s.text : m, e.hub0 || '3 v 3')}</Tx></div>
    {its.map((it, i) => { const [x, y] = P[i]; const a = A(c, it.at, at + .3 + i * .2); const on = t >= A(c, it.linkAt, 1e9); return t < a ? null : <div key={i} style={{position: 'absolute', left: x - 240, top: y - 105, width: 480, height: 210, background: 'rgba(8,14,34,.95)', borderTop: `10px solid ${on ? RL.green : (it.c || RL.blue)}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', boxSizing: 'border-box', ...up(t, a, .35)}}>
      <Icon k={it.icon || 'pad'} s={100}/><div><Tx s={it.s ?? 34} w={800} it up lh={1.1} style={{whiteSpace: 'pre'}}>{it.label}</Tx><Tx s={26} w={700} c={on ? RL.green : (it.subC || '#cfdcff')} lh={1.2} style={{whiteSpace: 'pre-line', marginTop: 4}}>{on ? (it.onSub || 'Connected') : (it.sub || '')}</Tx></div></div>; })}
    {st && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 40, display: 'flex', justifyContent: 'center'}}><Slab c={st.c || 'rgba(8,14,34,.95)'}><Tx s={st.s ?? 44} w={800} it>{st.text}</Tx></Slab></div>}
  </AbsoluteFill>; };

// ---- item cards flipping over
export const RlDrop = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const n = its.length; const per = e.per ?? Math.min(n, 5); const W = e.cw ?? Math.min(330, (1760 - (per - 1) * 28) / per), H = e.ch ?? W * 1.25; const rows = Math.ceil(n / per);
  return <AbsoluteFill style={fin(t, at, .4)}>{e.bg === 'arena' ? <Arena t={t} rx={-30} ry={-18} cy={720} s={.78} dim={.62}/> : <Night t={t}/>}
    <Head t={t} at={at} top={e.top} sub={e.sub} subAt={e.subAt != null ? A(c, e.subAt) : undefined} s={e.ts ?? 66} y={50}/>
    <div style={{position: 'absolute', left: 0, width: 1920, top: e.y ?? (rows > 1 ? 250 : 330), display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 28, padding: '0 60px', boxSizing: 'border-box', perspective: 1600}}>{its.map((it, i) => { const a = A(c, it.at, at + .4 + i * .3); const on = eo5(seg(t, a, a + .45)); const st = it.strikeAt != null ? seg(t, A(c, it.strikeAt), A(c, it.strikeAt) + .3) : 0;
      return <div key={i} style={{position: 'relative', opacity: lerp(1, .45, st)}}><Card it={it} on={on} w={W} h={H}/>{on < .02 && <div style={{position: 'absolute', inset: 0, border: '4px dashed rgba(255,255,255,.14)', boxSizing: 'border-box'}}/>}{st > 0 && <div style={{position: 'absolute', left: '6%', top: '50%', width: `${st * 88}%`, height: 10, background: RL.red, transform: 'rotate(-18deg)'}}/>}</div>; })}</div>
    {e.foot && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 56, textAlign: 'center', ...up(t, A(c, e.footAt, at + 2))}}><Tx s={e.fs ?? 44} w={700} style={{textShadow: SH}}>{e.foot}</Tx></div>}
  </AbsoluteFill>; };

// ---- era piece: a 1983 home computer and a text adventure
export const RlTerm = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const F = 'IBM Plex Mono'; const kk = clamp((t - at) / sd); const G1 = e.col || '#5dff7a';
  return <AbsoluteFill style={{...fin(t, at, .4), background: 'radial-gradient(ellipse at 50% 40%, #3a332b 0%, #15120e 80%)'}}>
    <div style={{position: 'absolute', left: 240, top: 70, width: 1440, height: 900, background: '#cfc5ad', borderRadius: 40, boxShadow: '0 50px 120px rgba(0,0,0,.7), inset 0 -18px 0 rgba(0,0,0,.18)', transform: `scale(${lerp(.96, 1.02, kk)})`}}>
      <div style={{position: 'absolute', left: 70, top: 60, right: 70, bottom: 130, background: '#04140a', borderRadius: 46, boxShadow: 'inset 0 0 90px rgba(0,0,0,.9)', overflow: 'hidden', padding: '50px 64px'}}>
        {(e.lines || []).map((l, i) => { const a = A(c, l.at, at + .4 + i * .7); return t < a ? null : <Tx key={i} s={l.s ?? 46} w={l.w ?? 600} f={F} c={l.c || G1} lh={1.42} style={{textShadow: `0 0 12px ${l.c || G1}`, whiteSpace: 'pre-wrap'}}>{l.type ? typed(l.text, t, a, l.type) : l.text}{l.type && t < a + l.type + .6 && Math.floor(t * 4) % 2 === 0 ? '█' : ''}</Tx>; })}
        <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.28) 0 2px, transparent 2px 5px)', pointerEvents: 'none'}}/></div>
      <div style={{position: 'absolute', left: 90, bottom: 44}}><Tx s={30} w={700} f={F} c={'#5a5244'}>{e.badge || 'HOME COMPUTER'}</Tx></div><div style={{position: 'absolute', right: 110, bottom: 50, width: 22, height: 22, borderRadius: 11, background: '#e0442a', boxShadow: '0 0 14px #e0442a'}}/></div>
    {e.cap && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 26, textAlign: 'center', ...up(t, A(c, e.capAt, at + 1))}}><Tx s={38} w={700} style={{textShadow: SH}}>{e.cap}</Tx></div>}
  </AbsoluteFill>; };

// ---- a digital store listing in its era's dress
export const RlStore = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const old = e.era === 'ps3'; const F = old ? 'Arial, Helvetica, sans-serif' : undefined; const pr = (e.prices || []).reduce((m, p) => t >= A(c, p.at, at) ? p : m, null); const kk = clamp((t - at) / sd); const ta = A(c, e.titleAt, at + .3); const title = e.type ? typed(e.title, t, ta, e.type) : e.title; const col = e.cA || RL.blue;
  return <AbsoluteFill style={{...fin(t, at, .4), background: old ? 'linear-gradient(160deg, #1c2c4a 0%, #0c1220 60%, #05070c 100%)' : 'linear-gradient(180deg, #121826 0%, #0a0d16 100%)'}}>
    {old && <AbsoluteFill style={{background: 'radial-gradient(ellipse 120% 40% at 30% 55%, rgba(120,170,255,.22), rgba(0,0,0,0) 70%)', transform: `translateX(${Math.sin(t * .4) * 40}px)`}}/>}
    <div style={{position: 'absolute', left: 110, top: 70, display: 'flex', gap: 40, alignItems: 'center'}}><Tx s={38} w={700} f={F} c={'rgba(255,255,255,.9)'}>{e.store || 'Store'}</Tx>{(e.tabs || []).map((x, i) => <Tx key={i} s={30} w={500} f={F} c={'rgba(255,255,255,.5)'}>{x}</Tx>)}</div>
    <div style={{position: 'absolute', left: 110, top: 220, width: 620, height: 620, borderRadius: old ? 8 : 26, overflow: 'hidden', background: `linear-gradient(160deg, ${RL.pitch} 0%, #123a22 100%)`, boxShadow: '0 40px 100px rgba(0,0,0,.6)', transform: `scale(${lerp(.98, 1.02, kk)})`}}>
      <div style={{position: 'absolute', left: 0, top: 300, width: 620, height: 8, background: 'rgba(255,255,255,.5)'}}/><div style={{position: 'absolute', left: 210, top: 204, width: 200, height: 200, borderRadius: '50%', border: '8px solid rgba(255,255,255,.5)', boxSizing: 'border-box'}}/>
      <div style={{position: 'absolute', left: 250, top: 120 + Math.abs(Math.sin(t * 2)) * 60, width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle at 34% 28%, #fff 0%, #e3eaf6 32%, #94a2bf 72%, #56617f 100%)'}}/>
      {[[70, 440, RL.blue], [380, 440, RL.orange]].map(([x, y, cc], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 170, height: 60}}><div style={{position: 'absolute', left: 0, top: 16, width: 170, height: 34, background: cc, borderRadius: 6}}/><div style={{position: 'absolute', left: 48, top: 0, width: 74, height: 24, background: '#111a33', borderRadius: 4}}/>{[16, 120].map(wx => <div key={wx} style={{position: 'absolute', left: wx, top: 34, width: 34, height: 34, borderRadius: 17, background: '#0c0e14'}}/>)}</div>)}
      <div style={{position: 'absolute', right: 14, bottom: 10}}><Tx s={16} c={'rgba(255,255,255,.85)'} f={F}>Illustration, not the game’s artwork</Tx></div></div>
    <div style={{position: 'absolute', left: 800, top: 220, width: 1010}}>
      <Tx s={e.ts ?? 96} w={800} f={F} lh={1.1} style={{whiteSpace: e.clip ? 'nowrap' : 'pre-line', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: e.clip ?? 1010, minHeight: 106}}>{title}</Tx>
      {e.by && <div style={fin(t, A(c, e.byAt, at + .8), .4)}><Tx s={42} f={F} c={'#aab4cc'} style={{marginTop: 10}}>{e.by}</Tx></div>}
      {pr && <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 24}}><div style={{background: pr.c || col, borderRadius: old ? 6 : 14, padding: '12px 40px'}}><Tx s={pr.s ?? 92} w={800} f={F} lh={1.1} c={pr.tc || '#fff'} style={{whiteSpace: 'nowrap'}}>{pr.text}</Tx></div>{pr.note && <Tx s={42} w={600} f={F} c={'#dfe8ff'} style={{whiteSpace: 'pre-line'}}>{pr.note}</Tx>}</div>}
      <div style={{marginTop: 34}}>{(e.rows || []).map((r, i) => { const a = A(c, r.at, at + 1 + i * .5); return t < a ? null : <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 22, borderTop: '2px solid rgba(255,255,255,.12)', padding: '12px 0', ...up(t, a, .35)}}><Tx s={38} f={F} c={'#aab4cc'} style={{width: r.kw ?? 360}}>{r.k}</Tx><Tx s={r.s ?? 72} w={800} f={F} lh={1.05} c={r.c || '#fff'}>{val(t, c, r, at)}</Tx></div>; })}</div></div>
    {e.banner && t >= A(c, e.banner.at) && <div style={{position: 'absolute', left: 110, top: 880, right: 110, ...up(t, A(c, e.banner.at), .35)}}><div style={{background: e.banner.c || '#b01226', padding: '16px 34px', borderRadius: old ? 4 : 12}}><Tx s={e.banner.s ?? 46} w={800} f={F}>{e.banner.text}</Tx></div></div>}
  </AbsoluteFill>; };

// ---- patch notes
export const RlPatch = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const TAG = {NEW: RL.green, REMOVED: RL.red, CHANGED: RL.gold, FREE: RL.cyan, SOLD: RL.gold}; const b = e.bar; const W = e.w ?? 1560;
  return <AbsoluteFill style={fin(t, at, .4)}>{e.bg === 'night' ? <Night t={t}/> : <Arena t={t} rx={-30} ry={lerp(-22, -14, clamp((t - at) / sd))} cy={720} s={.78} dim={.64}><Car x={-300} z={100} c={RL.blue}/><Car x={320} z={-80} yaw={180} c={RL.orange}/><Ball r={66}/></Arena>}
    <div style={{position: 'absolute', left: 960 - W / 2, top: e.y ?? 170, width: W, ...up(t, at, .5)}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 20}}><Slab c={RL.blue} pad={'10px 40px'}><Tx s={e.hs ?? 54} w={800} it up>{e.head || 'Patch notes'}</Tx></Slab>{e.ver && <Tx s={34} w={700} f={'IBM Plex Mono'} c={'#cfdcff'} style={{marginBottom: 10}}>{e.ver}</Tx>}<div style={{flex: 1}}/>{e.date && <Tx s={40} w={800} it style={{marginBottom: 8, textShadow: SH}}>{e.date}</Tx>}</div>
      <div style={{background: 'rgba(8,14,34,.92)', borderLeft: `10px solid ${RL.blue}`, padding: '34px 46px', marginTop: 6, minHeight: e.minH ?? 240}}>
        {(e.lines || []).map((l, i) => { const a = A(c, l.at, at + .5 + i * .5); if (t < a) return null; const st = l.strikeAt != null ? seg(t, A(c, l.strikeAt), A(c, l.strikeAt) + .3) : 0; return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, margin: `${e.gap ?? 22}px 0`, ...up(t, a, .35, 10), opacity: lerp(1, .45, st)}}>
          {l.tag && <div style={{background: TAG[l.tag] || l.tagC || RL.gold, padding: '6px 18px', minWidth: 180, textAlign: 'center'}}><Tx s={30} w={800} up c={'#06101f'}>{l.tag}</Tx></div>}
          <div style={{position: 'relative'}}><Tx s={l.s ?? e.s ?? 56} w={l.w ?? 700} lh={1.2} style={{whiteSpace: 'pre-line'}}>{l.type ? typed(l.text, t, a, l.type) : l.text}</Tx>{st > 0 && <div style={{position: 'absolute', left: 0, top: '52%', width: `${st * 100}%`, height: 6, background: RL.red}}/>}</div>
          {l.v && <><div style={{flex: 1}}/><Tx s={l.vs ?? 58} w={800} it c={l.vc || RL.gold} style={{whiteSpace: 'nowrap'}}>{l.v}</Tx></>}</div>; })}
        {b && t >= A(c, b.at, at + 1) && (() => { const a = A(c, b.at, at + 1); const k = eo(seg(t, a, a + (b.dur ?? 2))) * (b.to ?? 1); return <div style={{marginTop: 22}}><div style={{display: 'flex', justifyContent: 'space-between'}}><Tx s={30} w={700} up c={'#cfdcff'}>{k >= (b.to ?? 1) - .001 && b.done ? b.done : b.label}</Tx><Tx s={30} w={800} f={'IBM Plex Mono'}>{Math.round(k * 100)}%</Tx></div>
          <div style={{height: 26, background: 'rgba(255,255,255,.12)', marginTop: 8}}><div style={{width: `${k * 100}%`, height: 26, background: `linear-gradient(90deg, ${RL.blue}, ${RL.orange})`, boxShadow: `0 0 20px ${RL.orange}`}}/></div></div>; })()}</div></div>
    {e.foot && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 56, textAlign: 'center', ...up(t, A(c, e.footAt, at + 2))}}><Tx s={44} w={700} style={{textShadow: SH}}>{e.foot}</Tx></div>}
  </AbsoluteFill>; };

export const RLK2 = {rl_crate: RlCrate, rl_bp: RlBp, rl_trade: RlTrade, rl_pass: RlPass, rl_bracket: RlBracket, rl_board: RlBoard, rl_menu: RlMenu, rl_queue: RlQueue, rl_drop: RlDrop, rl_term: RlTerm, rl_store: RlStore, rl_patch: RlPatch};
