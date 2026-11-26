// More devices only a film about Red Bull would have (26 Nov, after Gio's note: "more SPECIFIC animations TO the company itself").
// All original drawings: plain outlines, no logo, no can artwork, no team livery. The name is always set in type.
//   wmap     the world, countries lighting up in the order the drink reached them; the camera moves between views
//   drink    the amber medicine bottle and the slim can side by side; bubbles start in the can on a cue
//   caff     a can and a coffee cup filled to the same line (80 mg each)
//   shelf    a shelf of cans: one lit, the imitators as dim outlines with their names
//   canfill  one big can filled to a share (70% of the market)
//   van      the silver car with a giant can on its back drives in and hands out cans
//   lap      a circuit with cars lapping; a points counter, or the finishing order with rows picked out
//   races    a season as a strip of rounds: each win lights up with a small car; a run of wins can be bracketed
//   cups     trophies landing one by one, in groups (constructors', drivers', seasons)
//   kit      a football shirt that changes colours on a cue
//   ladder   a league pyramid: a club's marker on a rung, climbing on promotions
//   balloon  the helium envelope inflating next to a counter
//   cams     the capsule and the suit as outlines, their cameras lighting one by one
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP} from './oad.jsx';
import WM from './wmap.json';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font, M = BP.mono, CN = 'Barlow Condensed';
const SIL = '#c5cedb', AMB = '#b8651b', VIO = '#6d3fc4', GOLD = '#f2c230', CARB = '#3d7bf0';
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, gold: GOLD, car: CARB, dim: BP.dim, text: BP.text, silver: SIL, violet: '#a98bf0', white: '#eef1f6', amber: AMB};
const col = (x, d = BP.blue) => TONE[x] || x || d;
const Full = ({children, style}) => <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', ...style}}>{children}</AbsoluteFill>;
const Kick = ({children, o = 1}) => <div style={{fontFamily: M, fontSize: 26, letterSpacing: '.1em', color: BP.blue, opacity: o, textTransform: 'uppercase'}}>{children}</div>;
const Note = ({children, o = 1, mt = 30}) => <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: mt, opacity: o}}>{children}</div>;
const Rows = ({t, c, rows = [], a0, s = 44, w = 760}) => <div style={{width: w}}>{rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i * .6); const k = eo5(seg(t, ra, ra + .45));
  return <div key={i} style={{opacity: t < ra ? 0 : k, transform: `translateX(${(1 - k) * 24}px)`, fontFamily: F, fontWeight: r.big ? 600 : 500, fontSize: r.s || s, lineHeight: 1.2, color: col(r.tone, BP.text), padding: '13px 0', borderBottom: i < rows.length - 1 ? `1px solid ${BP.line}` : 'none'}}>
    {r.k && <span style={{fontFamily: M, fontSize: 24, color: BP.dim, letterSpacing: '.06em', display: 'block', marginBottom: 4}}>{r.k}</span>}{r.text}</div>; })}</div>;

// ---- wmap: views [{focus: 'Country' | [x, y], k, at, dur}] (the first is where it opens), lit [{n, at, tone, label, dx, dy}], title, rows, big {text, label, at}
const CEN = Object.fromEntries(WM.countries.map(x => [x.n, x.c]));
const WMap = ({t, c, at, views = [], lit = [], title, rows, big, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .8));
  const V = (views.length ? views : [{focus: [960, 540], k: 1}]).map(v => ({p: typeof v.focus === 'string' ? CEN[v.focus] : (v.focus || [960, 540]), k: v.k || 1, at: v.at != null ? A(c, v.at) : a0, dur: v.dur || 1.8}));
  let cx = V[0].p[0], cy = V[0].p[1], kk = V[0].k; for (let i = 1; i < V.length; i++) { const z = eo(seg(t, V[i].at, V[i].at + V[i].dur)); cx = lerp(cx, V[i].p[0], z); cy = lerp(cy, V[i].p[1], z); kk = lerp(kk, V[i].k, z); }
  const L = Object.fromEntries(lit.map(l => [l.n, l]));
  return <AbsoluteFill style={{opacity: k0}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(${rows || big ? 1180 : 960} 540) scale(${kk}) translate(${-cx} ${-cy})`}>
      {WM.countries.map((x, i) => { const l = L[x.n]; const on = l ? eo5(seg(t, A(c, l.at), A(c, l.at) + .5)) : 0; return <path key={i} d={x.d} fill={on > 0 ? col(l.tone) : '#18223a'} fillOpacity={on > 0 ? .3 + .65 * on : .92} stroke="#33466e" strokeWidth={1.2 / kk}/>; })}
      {lit.filter(l => l.label !== false).map((l, i) => { const la = A(c, l.at); if (t < la) return null; const o = eo5(seg(t, la, la + .45)); const p = CEN[l.n]; const fs = (l.s || 30) / kk; const dx = (l.dx ?? 16) / kk, dy = (l.dy ?? 0) / kk;
        return <g key={i} opacity={o}><circle cx={p[0]} cy={p[1]} r={(7 + 10 * (1 - o)) / kk} fill="#fff"/><circle cx={p[0]} cy={p[1]} r={(16 + 26 * (1 - o)) / kk} fill="none" stroke="#fff" strokeWidth={2 / kk} opacity={.5 * o}/>
          <text x={p[0] + dx} y={p[1] + dy + fs * .35} fill="#fff" fontFamily={F} fontWeight={600} fontSize={fs} textAnchor={dx < 0 ? 'end' : 'start'} style={{paintOrder: 'stroke', stroke: 'rgba(6,10,23,.85)', strokeWidth: 6 / kk}}>{l.label || l.n}</text>
          {l.sub && <text x={p[0] + dx} y={p[1] + dy + fs * 1.45} fill={BP.sub} fontFamily={F} fontSize={fs * .7} textAnchor={dx < 0 ? 'end' : 'start'} style={{paintOrder: 'stroke', stroke: 'rgba(6,10,23,.85)', strokeWidth: 5 / kk}}>{l.sub}</text>}</g>; })}
    </g></svg>
    {(title || rows || big) && <div style={{position: 'absolute', left: 110, top: 150, width: 640}}>
      {title && <Kick>{title}</Kick>}
      {big && (() => { const ba = A(c, big.at, a0 + .4); const k = eo(seg(t, ba, ba + (big.dur || 1))); return <div style={{opacity: t < ba ? 0 : 1, marginTop: 16}}>
        <div style={{fontFamily: CN, fontWeight: 700, fontSize: 230, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{big.to != null ? Math.round(big.to * k) : big.text}{big.unit && <span style={{color: BP.blue}}>{big.unit}</span>}</div>
        <div style={{fontFamily: F, fontSize: 34, color: BP.sub, marginTop: 4}}>{big.label}</div></div>; })()}
      {rows && <div style={{marginTop: 22}}><Rows t={t} c={c} rows={rows} a0={a0} w={620} s={42}/></div>}
      {note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div>}
  </AbsoluteFill>; };

// ---- shapes
const BottleShape = ({h = 520, fill = 1, id = 'bt'}) => <svg width={h * .4} height={h} viewBox="0 0 120 300">
  <defs><clipPath id={id}><path d="M48 30 L48 66 Q48 84 30 96 Q22 102 22 116 L22 270 Q22 284 36 284 L84 284 Q98 284 98 270 L98 116 Q98 102 90 96 Q72 84 72 66 L72 30 Z"/></clipPath></defs>
  <g clipPath={`url(#${id})`}><rect x="0" y="0" width="120" height="300" fill="#2a1708"/><rect x="0" y={284 - 200 * fill} width="120" height={200 * fill + 20} fill={AMB} opacity=".9"/></g>
  <path d="M48 30 L48 66 Q48 84 30 96 Q22 102 22 116 L22 270 Q22 284 36 284 L84 284 Q98 284 98 270 L98 116 Q98 102 90 96 Q72 84 72 66 L72 30 Z" fill="none" stroke="#e0a25e" strokeWidth="3"/>
  <rect x="43" y="8" width="34" height="24" rx="4" fill="#d9c08a"/><line x1="43" y1="16" x2="77" y2="16" stroke="#8a744a" strokeWidth="1.5"/><line x1="43" y1="23" x2="77" y2="23" stroke="#8a744a" strokeWidth="1.5"/>
  <rect x="29" y="150" width="62" height="84" rx="3" fill="#efe6cf" opacity=".92"/>{[166, 180, 194, 208].map((y, i) => <line key={y} x1="38" y1={y} x2={i % 2 ? 74 : 82} y2={y} stroke="#8a744a" strokeWidth="3" opacity=".55"/>)}
  <path d="M32 112 Q30 190 32 268" fill="none" stroke="#fff" strokeWidth="3" opacity=".22"/></svg>;
const CAN = 'M16 24 Q16 10 28 8 L58 8 Q70 10 70 24 L70 236 Q70 250 58 252 L28 252 Q16 250 16 236 Z';
const CanS = ({h = 520, fill = 1, tone = BP.blue, id = 'cn', bub = 0, t = 0, dim, stroke = SIL}) => <svg width={h * 86 / 260} height={h} viewBox="0 0 86 260" style={{opacity: dim ? .9 : 1}}>
  <defs><clipPath id={id}><path d={CAN}/></clipPath></defs>
  <g clipPath={`url(#${id})`}><rect x="0" y="0" width="86" height="260" fill={BP.p2}/><rect x="0" y={252 - 244 * fill} width="86" height={244 * fill + 8} fill={tone} opacity={dim ? .0 : .95}/>
    {bub > 0 && Array.from({length: 16}, (_, i) => { const p = ((t * (.35 + rnd(i * 3.1) * .4) + rnd(i * 9.7)) % 1); return <circle key={i} cx={22 + rnd(i * 5.3) * 42} cy={246 - p * 228} r={1.6 + rnd(i * 2.2) * 2.6} fill="#fff" opacity={bub * .75 * (1 - p * .5)}/>; })}</g>
  <path d={CAN} fill="none" stroke={stroke} strokeWidth="3"/><ellipse cx="43" cy="9" rx="15" ry="3.6" fill="none" stroke={stroke} strokeWidth="2.2"/>
  <line x1="16" y1="30" x2="70" y2="30" stroke={stroke} strokeWidth="1.5" opacity=".5"/><line x1="16" y1="230" x2="70" y2="230" stroke={stroke} strokeWidth="1.5" opacity=".5"/><path d="M24 40 Q22 130 24 222" fill="none" stroke="#fff" strokeWidth="3" opacity=".2"/></svg>;
const CupShape = ({h = 150, x = 0, fill = GOLD}) => <svg width={h * .75} height={h} viewBox="0 0 60 80"><path d="M14 8 L46 8 L44 30 Q42 44 30 46 Q18 44 16 30 Z" fill={fill}/><path d="M14 12 Q2 12 4 24 Q6 32 17 33" fill="none" stroke={fill} strokeWidth="3.5"/><path d="M46 12 Q58 12 56 24 Q54 32 43 33" fill="none" stroke={fill} strokeWidth="3.5"/>
  <rect x="27" y="45" width="6" height="15" fill={fill}/><rect x="17" y="59" width="26" height="7" rx="2" fill={fill}/><rect x="12" y="66" width="36" height="9" rx="2" fill={fill} opacity=".8"/><path d="M20 12 L24 12 L23 30 Q22 38 26 42" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".35"/></svg>;
const CarTop = ({w = 40, tone = CARB, nose = BP.blue}) => <svg width={w} height={w * 2.25} viewBox="0 0 40 90"><rect x="3" y="5" width="34" height="6" rx="2" fill={tone}/><rect x="6" y="76" width="28" height="9" rx="2" fill={tone}/>
  <rect x="1" y="18" width="9" height="15" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/><rect x="30" y="18" width="9" height="15" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/><rect x="0" y="56" width="10" height="17" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/><rect x="30" y="56" width="10" height="17" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/>
  <path d="M17 8 L23 8 L26 40 L28 70 L24 80 L16 80 L12 70 L14 40 Z" fill={tone}/><path d="M18 8 L22 8 L23 24 L17 24 Z" fill={nose}/><ellipse cx="20" cy="46" rx="4" ry="7" fill="#0b0f1c"/></svg>;

// ---- drink: bottle {label, sub, at}, can {label, sub, at}, bubbles (cue), arrow (cue), rows on the right
const Drink = ({t, c, at, bottle, can, bubbles, arrow, rows, note, title}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  const ba = bottle ? A(c, bottle.at, a0) : null, ca = can ? A(c, can.at, a0 + 1) : null, ua = bubbles != null ? A(c, bubbles) : null, aa = arrow != null ? A(c, arrow) : ca;
  const Lab = ({l, o}) => <div style={{textAlign: 'center', marginTop: 22, opacity: o, minHeight: 90}}><div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: BP.text}}>{l.label}</div>{l.sub && <div style={{fontFamily: F, fontSize: 28, color: BP.sub, marginTop: 4}}>{l.sub}</div>}</div>;
  return <Full style={{opacity: k0}}>{title && <div style={{marginBottom: 30}}><Kick>{title}</Kick></div>}
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 90}}>
      {bottle && (() => { const k = eo5(seg(t, ba, ba + .7)); return <div style={{opacity: t < ba ? 0 : k, transform: `translateY(${(1 - k) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><BottleShape h={bottle.h || 500} fill={clamp(seg(t, ba + .2, ba + 1.3))}/><Lab l={bottle} o={seg(t, ba + .4, ba + .9)}/></div>; })()}
      {bottle && can && (() => { const k = eo5(seg(t, aa - .3, aa + .5)); return <svg width={220} height={80} style={{marginBottom: 330, opacity: t < aa - .3 ? 0 : 1}}><line x1={10} y1={40} x2={10 + 170 * k} y2={40} stroke={BP.blue} strokeWidth={6} strokeLinecap="round"/>{k > .9 && <path d="M168 18 L200 40 L168 62" fill="none" stroke={BP.blue} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"/>}</svg>; })()}
      {can && (() => { const k = eo5(seg(t, ca, ca + .7)); return <div style={{opacity: t < ca ? 0 : k, transform: `translateY(${(1 - k) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><CanS h={can.h || 560} fill={clamp(seg(t, ca + .2, ca + 1.3))} bub={ua != null ? seg(t, ua, ua + .6) : 0} t={t}/><Lab l={can} o={seg(t, ca + .4, ca + .9)}/></div>; })()}
      {rows && <div style={{alignSelf: 'center', marginLeft: 10}}><Rows t={t} c={c} rows={rows} a0={a0} w={rows.w || 720}/></div>}
    </div>{note && <Note o={seg(t, a0 + 1, a0 + 1.5)} mt={10}>{note}</Note>}</Full>; };

// ---- caff: a can and a cup filled to the same line. a {label, at}, b {label, at}, mg
const Caff = ({t, c, at, a, b, mg = 80, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const ta = A(c, a.at, a0 + .3), tb = A(c, b.at, ta + 1.5); const ka = eo(seg(t, ta, ta + 1)), kb = eo(seg(t, tb, tb + 1));
  const Num = ({k, on}) => <div style={{fontFamily: CN, fontWeight: 700, fontSize: 150, lineHeight: 1, color: BP.text, opacity: on ? 1 : 0, fontFeatureSettings: '"tnum" 1'}}>{Math.round(mg * k)}<span style={{fontFamily: F, fontWeight: 500, fontSize: 50, color: BP.blue, marginLeft: 12}}>mg</span></div>;
  return <Full style={{opacity: k0}}><Kick>caffeine</Kick>
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 200, marginTop: 30}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Num k={ka} on={t >= ta}/><div style={{height: 20}}/><CanS h={430} fill={.62 * ka} id="cfa"/><div style={{fontFamily: F, fontSize: 36, color: BP.sub, marginTop: 18}}>{a.label}</div></div>
      <div style={{fontFamily: CN, fontWeight: 700, fontSize: 150, color: BP.dim, marginBottom: 230, opacity: seg(t, tb + .8, tb + 1.2)}}>=</div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < tb - .4 ? 0 : seg(t, tb - .4, tb)}}>{b.text ? <div style={{fontFamily: F, fontWeight: 600, fontSize: 64, lineHeight: '150px', color: BP.text, opacity: seg(t, tb + .5, tb + .9)}}>{b.text}</div> : <Num k={kb} on={t >= tb}/>}<div style={{height: 20}}/>
        <svg width={420} height={430} viewBox="0 0 210 215"><defs><clipPath id="cup"><path d="M30 60 L150 60 L138 190 Q136 200 126 200 L54 200 Q44 200 42 190 Z"/></clipPath></defs>
          <g clipPath="url(#cup)"><rect x="0" y="0" width="210" height="215" fill={BP.p2}/><rect x="0" y={200 - 140 * .62 * kb / .62 * .62} width="210" height="215" fill="#5a3a22"/></g>
          <path d="M30 60 L150 60 L138 190 Q136 200 126 200 L54 200 Q44 200 42 190 Z" fill="none" stroke={SIL} strokeWidth="3.5"/><path d="M148 84 Q190 84 186 124 Q182 158 142 156" fill="none" stroke={SIL} strokeWidth="3.5"/>
          {kb > .6 && [70, 92, 114].map((x, i) => <path key={x} d={`M${x} 46 q-8 -12 0 -22 q8 -10 0 -20`} fill="none" stroke={SIL} strokeWidth="2.5" opacity={.25 + .2 * Math.sin(t * 2.2 + i)} transform={`translate(0 ${-4 * Math.sin(t * 1.5 + i)})`}/>)}</svg>
        <div style={{fontFamily: F, fontSize: 36, color: BP.sub, marginTop: 18}}>{b.label}</div></div>
    </div>{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</Full>; };

// ---- shelf: items [{name, hero, at}], title, verdict {text, at}
const Shelf = ({t, c, at, items = [], title, verdict, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const va = verdict ? A(c, verdict.at) : null;
  return <Full style={{opacity: k0}}>{title && <Kick>{title}</Kick>}
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 56, marginTop: 34, padding: '0 60px 0', borderBottom: `6px solid ${BP.line2}`}}>{items.map((it, i) => { const ia = A(c, it.at, a0 + .2 + i * .25); const k = eo5(seg(t, ia, ia + .5)); const fade = va != null && !it.hero ? 1 - .55 * seg(t, va, va + .6) : 1;
      return <div key={i} style={{opacity: t < ia ? 0 : k * fade, transform: `translateY(${(1 - k) * 36}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 190}}>
        <div style={{fontFamily: F, fontWeight: it.hero ? 700 : 500, fontSize: it.hero ? 34 : 28, color: it.hero ? BP.text : '#c9d2e3', marginBottom: 14, textAlign: 'center', minHeight: 44}}>{it.name}{it.price && <div style={{fontFamily: CN, fontWeight: 700, fontSize: it.hero ? 84 : 50, lineHeight: 1.1, color: it.hero ? BP.blue : '#c9d2e3', whiteSpace: 'nowrap'}}>{it.price}</div>}</div>
        <CanS h={it.hero ? 400 : 340} fill={it.hero ? 1 : 0} dim={!it.hero} id={'sh' + i} stroke={it.hero ? SIL : '#9aa5b8'}/></div>; })}</div>

    {verdict && <div style={{fontFamily: F, fontWeight: 600, fontSize: 50, color: BP.text, marginTop: 40, opacity: t < va ? 0 : seg(t, va, va + .5)}}>{verdict.text}</div>}
    {note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</Full>; };

// ---- canfill: pct, label, sub
const CanFill = ({t, c, at, pct = 70, dur = 1.6, label, sub, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const k = eo(seg(t, a0 + .3, a0 + .3 + dur));
  return <Full style={{opacity: k0, flexDirection: 'row', gap: 110}}><CanS h={640} fill={pct / 100 * k} id="cf"/>
    <div style={{width: 820}}><div style={{fontFamily: CN, fontWeight: 700, fontSize: 330, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{Math.round(pct * k)}<span style={{color: BP.blue}}>%</span></div>
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 44, color: BP.text, marginTop: 8}}>{label}</div>{sub && <div style={{fontFamily: F, fontSize: 28, color: BP.dim, marginTop: 14}}>{sub}</div>}{note && <Note>{note}</Note>}</div></Full>; };

// ---- van: in (cue it drives in), stop (cue), give (cue cans start to be handed out), label, rows
const Van = ({t, c, at, stop, give, rows, label, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .4)); const s0 = A(c, stop, a0 + 2.2); const p = eo(seg(t, a0, s0)); const x = lerp(-700, 150, p); const roll = x * 2.1;
  const ga = give != null ? A(c, give) : null; const bob = p < 1 ? Math.sin(t * 16) * 2 : 0;
  const Wheel = ({cx}) => <g transform={`rotate(${roll} ${cx} 172)`}><circle cx={cx} cy={172} r={27} fill="#0b0f1c" stroke={SIL} strokeWidth={4}/>{[0, 60, 120].map(a => <line key={a} x1={cx - 20} y1={172} x2={cx + 20} y2={172} stroke={SIL} strokeWidth={2.5} transform={`rotate(${a} ${cx} 172)`}/>)}<circle cx={cx} cy={172} r={5} fill={SIL}/></g>;
  return <AbsoluteFill style={{opacity: k0}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 742, height: 4, background: BP.line2}}/>
    {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', top: 760, left: ((i * 260 - (p < 1 ? t * 420 : s0 * 420)) % 2340 + 2340) % 2340 - 200, width: 120, height: 4, background: BP.line, borderRadius: 2}}/>)}
    <svg width={800} height={440} viewBox="0 0 400 220" style={{position: 'absolute', left: x, top: 330 + bob}}>
      <g transform="rotate(-14 150 60)"><rect x="40" y="-6" width="190" height="62" rx="29" fill="#2f5fc9"/><rect x="40" y="-6" width="16" height="62" rx="8" fill={SIL}/><rect x="214" y="-6" width="16" height="62" rx="8" fill={SIL}/><line x1="70" y1="6" x2="200" y2="6" stroke="#fff" strokeWidth="3" opacity=".25"/></g>
      <line x1="120" y1="62" x2="112" y2="44" stroke={SIL} strokeWidth="4"/><line x1="200" y1="62" x2="206" y2="30" stroke={SIL} strokeWidth="4"/>
      <path d="M30 170 L30 130 Q34 112 70 106 L110 70 Q120 60 140 60 L230 60 Q250 60 262 74 L290 106 L350 116 Q372 120 372 140 L372 170 Z" fill="#aab4c4" stroke="#e8edf5" strokeWidth="3"/>
      <path d="M118 74 L152 74 L152 104 L90 104 Z" fill="#0f1830"/><path d="M160 74 L228 74 Q240 74 250 84 L268 104 L160 104 Z" fill="#0f1830"/><line x1="156" y1="62" x2="156" y2="168" stroke="#7d879a" strokeWidth="2"/><rect x="356" y="128" width="14" height="10" rx="3" fill={BP.gold}/>
      <Wheel cx={100}/><Wheel cx={300}/></svg>
    {ga != null && Array.from({length: 5}, (_, i) => { const g0 = ga + i * .55; if (t < g0) return null; const k = eo5(seg(t, g0, g0 + .7)); return <div key={i} style={{position: 'absolute', left: 990 + i * 150, top: 560 - 150 * Math.sin(k * Math.PI) * .5 - 0, transform: `translateX(${(1 - k) * -220}px) rotate(${(1 - k) * -90}deg)`, opacity: clamp(k * 2)}}><CanS h={150} id={'vn' + i}/></div>; })}
    <div style={{position: 'absolute', left: 990, top: 170, width: 820}}>{label && <Kick>{label}</Kick>}{rows && <div style={{marginTop: 14}}><Rows t={t} c={c} rows={rows} a0={a0} w={800} s={42}/></div>}</div>
    {note && <div style={{position: 'absolute', left: 990, top: 800}}><Note mt={0} o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note></div>}</AbsoluteFill>; };

// ---- lap: a circuit; cars [{tone, lead}] lap it; stat {from, to, at, dur, label, sub}; order [{pos, hi, at}] (a results tower, rows picked out); rows (plain rows)
const TRACK = 'M250 560 C250 330 420 250 560 300 C700 350 690 480 820 470 C960 460 930 250 1090 250 C1260 250 1330 420 1250 540 C1170 660 1010 610 930 700 C850 790 700 830 520 800 C340 770 250 700 250 560 Z';
const Lap = ({t, c, at, cars = [{tone: 'car'}, {tone: 'car', lag: .07}], stat, order, rows, title, note, speed = .11}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .7)); const draw = eo(seg(t, a0, a0 + 1.4));
  return <AbsoluteFill style={{opacity: k0}}>
    <div style={{position: 'absolute', left: -60, top: 10, width: 1500, height: 1080, transform: 'scale(.86)', transformOrigin: 'left center'}}>
      <svg width={1500} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={TRACK} fill="none" stroke="#243352" strokeWidth={64} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}/><path d={TRACK} fill="none" stroke="#3b5184" strokeWidth={2} strokeDasharray="14 16" opacity={draw}/>
        <g opacity={draw} transform="translate(250 560)"><rect x={-36} y={-5} width={72} height={10} fill="#fff"/>{[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={-36 + i * 12} y={i % 2 ? -5 : 0} width={12} height={5} fill="#0b0f1c"/>)}</g></svg>
      {cars.map((cr, i) => { const d = (((t - a0) * speed * (cr.v || 1) - (cr.lag || 0)) % 1 + 1) % 1; return <div key={i} style={{position: 'absolute', left: 0, top: 0, offsetPath: `path('${TRACK}')`, offsetDistance: `${d * 100}%`, offsetRotate: 'auto', opacity: draw}}><div style={{transform: 'translate(-50%, -50%) rotate(90deg)', transformOrigin: 'center', marginLeft: 0}}><CarTop w={54} tone={col(cr.tone)} nose={cr.nose ? col(cr.nose) : BP.blue}/></div></div>; })}
    </div>
    <div style={{position: 'absolute', left: 1200, top: order ? 150 : 250, width: 640}}>{title && <Kick>{title}</Kick>}
      {stat && (() => { const sa = A(c, stat.at, a0 + .5); const k = eo(seg(t, sa, sa + (stat.dur || 1))); const v = lerp(stat.from || 0, stat.to, k); return <div style={{opacity: t < sa ? 0 : 1, marginTop: 10}}>
        <div style={{fontFamily: CN, fontWeight: 700, fontSize: 300, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{Math.round(v)}</div><div style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: BP.text}}>{stat.label}</div>{stat.sub && <div style={{fontFamily: F, fontSize: 28, color: BP.dim, marginTop: 8}}>{stat.sub}</div>}</div>; })()}
      {order && <div style={{marginTop: 18}}>{order.map((r, i) => { const ra = a0 + .6 + i * .12; const k = eo5(seg(t, ra, ra + .4)); const ha = r.hi != null ? A(c, r.at ?? r.hi) : null; const hk = ha != null ? eo5(seg(t, ha, ha + .4)) : 0;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, height: 62, marginBottom: 8, padding: '0 20px', borderRadius: 10, opacity: k, background: hk > 0 ? `rgba(61,123,240,${.9 * hk})` : BP.p1, boxShadow: `inset 0 0 0 1px ${BP.line}`, transform: `translateX(${(1 - k) * 30 - hk * 18}px)`}}>
          <div style={{fontFamily: CN, fontWeight: 700, fontSize: 40, color: hk > 0 ? '#fff' : BP.dim, width: 64}}>P{r.pos}</div><div style={{fontFamily: F, fontWeight: hk > 0 ? 600 : 400, fontSize: 30, color: hk > 0 ? '#fff' : BP.dim}}>{hk > 0 ? r.label : ''}</div></div>; })}</div>}
      {rows && <div style={{marginTop: 20}}><Rows t={t} c={c} rows={rows} a0={a0} w={620} s={40}/></div>}
      {note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div></AbsoluteFill>; };

// ---- races: n rounds; wins: a number (the first `wins` light up as a tally) or a list of round numbers won; lose: round numbers lost; winAt, streak [from, to], streakAt, big {text, label, at}
const Races = ({t, c, at, n = 22, wins, lose = [], winAt, dur = 2.2, streak, streakAt, streakLabel, big, title, note, cols, rows}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const wa = A(c, winAt, a0 + .6);
  const tally = typeof wins === 'number'; const N = tally ? wins : n; const won = i => tally ? true : (wins ? wins.includes(i + 1) : !lose.includes(i + 1)); const C = cols || Math.min(N, 11); const W = 118, G = 14;
  const sa = streak && streakAt != null ? A(c, streakAt) : null; const sk = sa != null ? eo5(seg(t, sa, sa + .6)) : 0; let wi = 0; const total = Array.from({length: N}, (_, i) => won(i)).filter(Boolean).length; const shownWins = Math.round(total * eo(seg(t, wa, wa + dur)));
  return <Full style={{opacity: k0}}>{title && <Kick>{title}</Kick>}
    {big && (() => { const ba = A(c, big.at, wa); return <div style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 6, opacity: t < ba ? 0 : seg(t, ba, ba + .4)}}><div style={{fontFamily: CN, fontWeight: 700, fontSize: 210, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{big.count ? shownWins : big.text}</div><div style={{fontFamily: F, fontWeight: 500, fontSize: 46, color: BP.sub}}>{big.label}</div></div>; })()}
    <div style={{position: 'relative', display: 'grid', gridTemplateColumns: `repeat(${C}, ${W}px)`, gap: G, marginTop: 34}}>{Array.from({length: N}, (_, i) => { const k = eo5(seg(t, a0 + .15 + i * .03, a0 + .5 + i * .03)); const w = won(i); const order = w ? wi++ : -1; const lit = w && order < shownWins; const lk = lit ? 1 : 0; const inS = streak && i + 1 >= streak[0] && i + 1 <= streak[1];
      return <div key={i} style={{width: W, height: 150, opacity: k * (!w && shownWins >= total ? .5 : 1), transform: `translateY(${(1 - k) * 20}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '0 0 6px', position: 'relative'}}>
        <svg width={W} height={110} style={{position: 'absolute', left: 0, top: 0}}><path d={`M14 34 L14 8 L${W - 14} 8 L${W - 14} 34`} fill="none" stroke={inS && sk > 0 ? '#fff' : lit ? BP.blue : BP.line2} strokeWidth={inS && sk > 0 ? 5 : 3} strokeLinecap="round"/></svg>
        <div style={{marginTop: 16, opacity: lk, transform: `translateY(${(1 - lk) * 40}px)`}}><CarTop w={42}/></div><div style={{fontFamily: M, fontSize: 20, color: lit ? BP.text : BP.dim}}>{tally ? i + 1 : 'R' + (i + 1)}</div></div>; })}</div>
    {streak && <div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: '#fff', marginTop: 30, opacity: sk, minHeight: 50}}>{streakLabel}</div>}
    {rows && <div style={{display: 'flex', gap: 70, marginTop: 34, minHeight: 50}}>{rows.map((r, i) => <div key={i} style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: col(r.tone, BP.text), opacity: seg(t, A(c, r.at), A(c, r.at) + .4)}}>{r.text}</div>)}</div>}
    {note && <Note o={seg(t, a0 + 1, a0 + 1.5)} mt={streak ? 8 : 30}>{note}</Note>}</Full>; };

// ---- cups: groups [{n, label, sub, tone, at, gap}], title, big {text, label, at}
const Cups = ({t, c, at, groups = [], title, big, note, h = 150, foot}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  return <Full style={{opacity: k0}}>{title && <Kick>{title}</Kick>}
    {big && (() => { const ba = A(c, big.at, a0 + .3); return <div style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 6, marginBottom: 10, opacity: t < ba ? 0 : seg(t, ba, ba + .4)}}><div style={{fontFamily: CN, fontWeight: 700, fontSize: 230, lineHeight: 1, color: BP.text}}>{big.text}</div><div style={{fontFamily: F, fontWeight: 500, fontSize: 46, color: BP.sub}}>{big.label}</div></div>; })()}
    <div style={{display: 'flex', alignItems: 'flex-start', gap: 80, marginTop: 30}}>{groups.map((g, gi) => { const ga = A(c, g.at, a0 + .4 + gi * .9); return <div key={gi} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < ga - .2 ? 0 : 1}}>
      <div style={{display: 'flex', gap: 10, borderBottom: `5px solid ${BP.line2}`, padding: '0 14px'}}>{Array.from({length: g.n}, (_, i) => { const k = eo5(seg(t, ga + i * (g.gap ?? .22), ga + i * (g.gap ?? .22) + .45)); return <div key={i} style={{opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * -50}px) scale(${.7 + .3 * k})`, transformOrigin: 'bottom'}}><CupShape h={g.h || h} fill={col(g.tone, GOLD)}/></div>; })}</div>
      <div style={{fontFamily: F, fontWeight: 600, fontSize: 36, color: BP.text, marginTop: 16, opacity: seg(t, ga, ga + .4), textAlign: 'center'}}>{g.label}</div>{g.sub && <div style={{fontFamily: F, fontSize: 26, color: BP.dim, marginTop: 4, opacity: seg(t, ga, ga + .4), textAlign: 'center'}}>{g.sub}</div>}</div>; })}</div>
    {foot && <div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: BP.text, marginTop: 34, opacity: seg(t, A(c, foot.at), A(c, foot.at) + .4)}}>{foot.text}</div>}
    {note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</Full>; };

// ---- kit: from [body, band, trim], to [..], change (cue), label, label2, rows
const mix = (a, b, k) => { const h = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A_ = h(a), B_ = h(b); return '#' + A_.map((v, i) => Math.round(lerp(v, B_[i], k)).toString(16).padStart(2, '0')).join(''); };
const HEX = {violet: '#6d3fc4', white: '#eef1f6', red: '#d8283a', blue: '#1f4fb8', navy: '#14275e'};
const Kit = ({t, c, at, from = ['violet', 'white', 'white'], to, change, label, label2, nameAt, rows, title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const ca = to && change != null ? A(c, change) : null; const k = ca != null ? eo(seg(t, ca, ca + 1.1)) : 0;
  const cc = i => to ? mix(HEX[from[i]], HEX[to[i]], k) : HEX[from[i]]; const BODY = 'M60 20 L85 30 Q100 42 115 30 L140 20 L190 55 L170 92 L148 78 L148 186 L52 186 L52 78 L30 92 L10 55 Z';
  const wob = ca != null ? Math.sin(seg(t, ca, ca + 1.1) * Math.PI) * 4 : 0;
  return <Full style={{opacity: k0, flexDirection: 'row', gap: 90}}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><svg width={560} height={560} viewBox="0 0 200 200" style={{transform: `rotate(${wob}deg)`}}><defs><clipPath id="kb"><path d={BODY}/></clipPath></defs>
      <g clipPath="url(#kb)"><rect x="0" y="0" width="200" height="200" fill={cc(0)}/><rect x="84" y="0" width="32" height="200" fill={cc(1)}/><path d="M10 55 L30 92 L52 78 L40 40 Z" fill={cc(2)}/><path d="M190 55 L170 92 L148 78 L160 40 Z" fill={cc(2)}/>
        {ca != null && k > 0 && k < 1 && <rect x="0" y={-40 + 280 * k} width="200" height="14" fill="#fff" opacity=".5"/>}</g>
      <path d={BODY} fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2.5"/><path d="M85 30 Q100 42 115 30" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="5"/></svg>
      <div style={{fontFamily: F, fontWeight: 600, fontSize: 42, color: BP.text, marginTop: 4, height: 54}}>{(nameAt != null ? t >= A(c, nameAt) : (ca != null && k > .5)) ? label2 : label}</div></div>
    {rows && <div>{title && <div style={{marginBottom: 10}}><Kick>{title}</Kick></div>}<Rows t={t} c={c} rows={rows} a0={a0} w={780}/>{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div>}</Full>; };

// ---- ladder: tiers (rungs, top first), marks [{label, tone, tier, at, moves: [{to, at}]}], labels {1: 'top division'}, numbers (true: rung numbers), rows
const Ladder = ({t, c, at, tiers = 7, marks = [], labels = {}, numbers = true, rows, title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const H = Math.min(96, 700 / tiers), W0 = 300, W1 = 760;
  const y = tier => (tier - 1) * (H + 10); const w = tier => lerp(W0, W1, (tier - 1) / Math.max(1, tiers - 1));
  return <Full style={{opacity: k0, flexDirection: 'row', gap: 80, alignItems: 'center'}}>
    <div style={{position: 'relative', width: W1 + 330, height: tiers * (H + 10)}}>
      {Array.from({length: tiers}, (_, i) => { const k = eo5(seg(t, a0 + .1 + (tiers - i) * .06, a0 + .5 + (tiers - i) * .06)); return <div key={i} style={{position: 'absolute', left: (W1 - w(i + 1)) / 2, top: y(i + 1), width: w(i + 1), height: H, borderRadius: 10, background: BP.p1, boxShadow: `inset 0 0 0 2px ${BP.line2}`, opacity: k, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        {numbers && <div style={{fontFamily: CN, fontWeight: 700, fontSize: H * .5, color: BP.dim}}>{i + 1}</div>}{labels[i + 1] && <div style={{fontFamily: F, fontSize: 26, color: BP.sub}}>{labels[i + 1]}</div>}</div>; })}
      {marks.map((m, i) => { const ma = A(c, m.at, a0 + .8); if (t < ma) return null; let tier = m.tier; (m.moves || []).forEach(mv => { const z = eo(seg(t, A(c, mv.at), A(c, mv.at) + .8)); tier = lerp(tier, mv.to, z); }); const k = eo5(seg(t, ma, ma + .5));
        return <div key={i} style={{position: 'absolute', left: W1 + 20, top: y(tier) + H / 2 - 30, height: 60, display: 'flex', alignItems: 'center', gap: 14, opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
          <svg width={34} height={40}><path d="M32 2 L4 20 L32 38 Z" fill={col(m.tone)}/></svg><div style={{fontFamily: F, fontWeight: 600, fontSize: 32, color: col(m.tone, BP.text), whiteSpace: 'nowrap'}}>{m.label}</div></div>; })}
    </div>
    {rows && <div>{title && <div style={{marginBottom: 10}}><Kick>{title}</Kick></div>}<Rows t={t} c={c} rows={rows} a0={a0} w={640} s={40}/>{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div>}</Full>; };

// ---- mach: max, to, barrier (where the sound barrier sits on the dial, 0..1), big, label, timer {to, at, label}
const Mach = ({t, c, at, sweepAt, dur = 2.2, max = 1500, to = 1340, barrier = .78, big, label, timer, rows, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const s0 = A(c, sweepAt, a0 + .4); const k = eo(seg(t, s0, s0 + dur)); const v = to * k;
  const ang = f => -210 + 240 * f; const P = (f, r) => [460 + r * Math.cos(ang(f) * Math.PI / 180), 500 + r * Math.sin(ang(f) * Math.PI / 180)]; const f = v / max; const over = f >= barrier; const [nx, ny] = P(f, 300);
  const arc = (f0, f1, r) => { const [x0, y0] = P(f0, r), [x1, y1] = P(f1, r); return `M${x0} ${y0} A${r} ${r} 0 ${(f1 - f0) * 240 > 180 ? 1 : 0} 1 ${x1} ${y1}`; }; const [bx0, by0] = P(barrier, 300), [bx1, by1] = P(barrier, 420); const ta = timer ? A(c, timer.at) : null;
  return <AbsoluteFill style={{opacity: k0}}>
    <svg width={960} height={900} style={{position: 'absolute', left: 60, top: 110}}><path d={arc(0, 1, 360)} fill="none" stroke="#243352" strokeWidth={34} strokeLinecap="round"/><path d={arc(barrier, 1, 360)} fill="none" stroke="rgba(216,40,58,.45)" strokeWidth={34} strokeLinecap="round"/>
      {f > 0.002 && <path d={arc(0, Math.min(1, f), 360)} fill="none" stroke={over ? BP.red : BP.blue} strokeWidth={34} strokeLinecap="round"/>}
      {Array.from({length: 16}, (_, i) => { const [x0, y0] = P(i / 15, 318), [x1, y1] = P(i / 15, 300); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={BP.sub} strokeWidth={3}/>; })}
      <line x1={bx0} y1={by0} x2={bx1} y2={by1} stroke="#fff" strokeWidth={4} strokeDasharray="8 8"/><text x={bx1 + 6} y={by1 - 14} fill="#fff" fontFamily={F} fontSize={28} textAnchor="middle">the speed of sound</text>
      <line x1={460} y1={500} x2={nx} y2={ny} stroke="#fff" strokeWidth={8} strokeLinecap="round"/><circle cx={460} cy={500} r={20} fill="#fff"/>
      {over && [0, 1, 2].map(i => <path key={i} d={arc(barrier - .0, barrier + .0001, 300)} stroke="none"/>)}</svg>
    <div style={{position: 'absolute', left: 1040, top: 270, width: 800}}>
      <div style={{fontFamily: CN, fontWeight: 700, fontSize: 250, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{k >= 1 && big ? big : Math.round(v / 10) * 10}<span style={{fontFamily: F, fontWeight: 500, fontSize: 70, color: over ? BP.red : BP.blue, marginLeft: 18}}>km/h</span></div>
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: BP.sub, marginTop: 4}}>{label}</div>
      {timer && <div style={{marginTop: 40, opacity: t < ta ? 0 : 1}}><span style={{fontFamily: CN, fontWeight: 700, fontSize: 150, color: BP.red, fontFeatureSettings: '"tnum" 1'}}>{Math.round(timer.to * eo(seg(t, ta, ta + (timer.dur || 1.6))))}</span><span style={{fontFamily: F, fontSize: 40, color: BP.sub, marginLeft: 18}}>{timer.label}</span></div>}
      {rows && <div style={{marginTop: 26}}><Rows t={t} c={c} rows={rows} a0={a0} w={760} s={40}/></div>}
      {note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div></AbsoluteFill>; };

// ---- balloon: to (millions of cubic feet), fill (cue the gas goes in), label, sub
const Balloon = ({t, c, at, fill, dur = 2.6, to = 30, unit = 'M', label, sub, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const f0 = A(c, fill, a0 + .4); const k = eo(seg(t, f0, f0 + dur)); const rx = lerp(26, 250, k), ry = lerp(250, 300, k); const sway = Math.sin(t * .9) * 6 * k;
  return <AbsoluteFill style={{opacity: k0}}>
    <svg width={900} height={1080} style={{position: 'absolute', left: 80, top: 0}}><g transform={`translate(${sway} 0)`}>
      <path d={`M${450 - rx} ${400} A${rx} ${ry} 0 1 1 ${450 + rx} ${400} Q${450 + rx * .55} ${400 + ry * 1.25} 450 ${400 + ry * 1.55} Q${450 - rx * .55} ${400 + ry * 1.25} ${450 - rx} ${400} Z`} fill="rgba(197,206,219,.10)" stroke={SIL} strokeWidth={3.5}/>
      {[-.6, -.2, .2, .6].map(u => <path key={u} d={`M${450 + rx * u} ${400 - ry * Math.sqrt(1 - u * u)} Q${450 + rx * u * 1.1} ${400 + ry * .5} 450 ${400 + ry * 1.55}`} fill="none" stroke={SIL} strokeWidth={1.5} opacity={.35}/>)}
      <line x1={450} y1={400 + ry * 1.55} x2={450} y2={960} stroke={SIL} strokeWidth={2}/><rect x={438} y={956} width={24} height={22} rx={6} fill={SIL}/></g>
      <line x1={120} y1={1000} x2={780} y2={1000} stroke={BP.line2} strokeWidth={4}/><text x={476} y={984} fill={BP.dim} fontFamily={F} fontSize={24}>the capsule</text></svg>
    <div style={{position: 'absolute', left: 1000, top: 300, width: 820}}><Kick>fully inflated</Kick>
      <div style={{fontFamily: CN, fontWeight: 700, fontSize: 300, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{Math.round(to * k)}<span style={{color: BP.blue}}>{unit}</span></div>
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 42, color: BP.text}}>{label}</div>{sub && <div style={{fontFamily: F, fontSize: 30, color: BP.sub, marginTop: 16, opacity: sub.at != null ? seg(t, A(c, sub.at), A(c, sub.at) + .5) : 1}}>{sub.text || sub}</div>}{note && <Note>{note}</Note>}</div></AbsoluteFill>; };

// ---- cams: a {n, label, at} on the capsule, b {n, label, at} on the suit
const Cams = ({t, c, at, a, b, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const ta = A(c, a.at, a0 + .3), tb = A(c, b.at, ta + 2); const na = Math.round(a.n * eo(seg(t, ta, ta + 1.6))), nb = Math.round(b.n * eo(seg(t, tb, tb + 1)));
  const CA = [[150, 70], [250, 70], [200, 40], [110, 150], [290, 150], [90, 250], [310, 250], [200, 130], [150, 210], [250, 210], [200, 290], [120, 330], [280, 330], [160, 380], [240, 380]]; const SB = [[100, 60], [70, 170], [130, 170], [80, 300], [120, 300]];
  const Lens = ({x, y, on}) => <g><circle cx={x} cy={y} r={13} fill={on ? BP.blue : '#0b0f1c'} stroke={on ? '#fff' : BP.line2} strokeWidth={2.5}/><circle cx={x} cy={y} r={5} fill={on ? '#fff' : BP.line2}/></g>;
  const Num = ({n, l, on}) => <div style={{textAlign: 'center', opacity: on ? 1 : 0}}><div style={{fontFamily: CN, fontWeight: 700, fontSize: 190, lineHeight: 1, color: BP.text}}>{n}</div><div style={{fontFamily: F, fontSize: 36, color: BP.sub}}>{l}</div></div>;
  return <Full style={{opacity: k0, flexDirection: 'row', gap: 150, alignItems: 'center'}}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><svg width={400} height={440}><path d="M120 20 L280 20 L360 200 L330 420 L70 420 L40 200 Z" fill={BP.p1} stroke={SIL} strokeWidth={3.5}/><rect x={165} y={230} width={70} height={120} rx={10} fill="none" stroke={SIL} strokeWidth={2} opacity={.5}/>{CA.map((p, i) => <Lens key={i} x={p[0]} y={p[1]} on={i < na}/>)}</svg><Num n={na} l={a.label} on={t >= ta}/></div>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < tb - .4 ? 0 : seg(t, tb - .4, tb)}}><svg width={200} height={440}><circle cx={100} cy={60} r={44} fill={BP.p1} stroke={SIL} strokeWidth={3.5}/><path d="M72 52 Q100 30 128 52 L124 76 Q100 88 76 76 Z" fill="#0f1830" stroke={SIL} strokeWidth={2}/>
      <path d="M56 112 Q100 96 144 112 L154 250 L132 250 L126 420 L104 420 L100 290 L96 420 L74 420 L68 250 L46 250 Z" fill={BP.p1} stroke={SIL} strokeWidth={3.5}/>{SB.map((p, i) => <Lens key={i} x={p[0]} y={p[1]} on={i < nb}/>)}</svg><Num n={nb} l={b.label} on={t >= tb}/></div>
    {note && <Note>{note}</Note>}</Full>; };

export const RBK2 = {wmap: WMap, drink: Drink, caff: Caff, shelf: Shelf, canfill: CanFill, van: Van, lap: Lap, races: Races, cups: Cups, kit: Kit, ladder: Ladder, balloon: Balloon, cams: Cams};
