// Red Bull devices, third set (26 Nov, the fourth pass: no text cards. Gio: "this square with text... just lazy, change it to animations specific to [the company] or something else").
// Original drawings: plain outlines, no logo, no can artwork. Nothing here is a box of words.
//   plines   a real photograph, bright and full frame, with its label lines at the lower left arriving on their words
//   swap     "not this, that" in type: the wrong answer is written and struck through, the right one lands under it
//   rig      what he carried: a pack, three parachutes opening one by one, two oxygen bottles, the weight
//   fifty    Germany's 50+1 rule as a hundred votes: fifty light up for the members, then one more
//   owned    what the company owned, as things: football shirts, a stock car, Formula One cars, counted in on their words
//   canlab   the can with what is in it called out: one ingredient kept, one struck
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP} from './oad.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font; const SIL = '#c5cedb', CARB = '#3d7bf0';
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, dim: BP.dim, text: BP.text, sub: BP.sub};
const col = (x, d = BP.text) => TONE[x] || x || d;
const Tiny = ({children, o = 1, style}) => <div style={{fontFamily: F, fontSize: 22, color: BP.dim, opacity: o, ...style}}>{children}</div>;
const Small = ({children, o = 1, c = BP.sub, s = 32, style}) => <div style={{fontFamily: F, fontSize: s, color: c, opacity: o, ...style}}>{children}</div>;

const PLines = ({t, c, at, src, dir = 'photos', ext = 'jpg', pos = '50% 50%', zoom = [1.03, 1.1], b = .9, over, lines = [], credit, sd = 10, s = 56}) => { const a0 = A(c, at, 0); if (t < a0) return null; const o = seg(t, a0, a0 + .7); const k = clamp((t - a0) / Math.max(3, sd - a0));
  return <AbsoluteFill style={{opacity: o}}>
    <Img src={staticFile(`a/${dir}/${src}.${ext}`)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', objectPosition: pos, transform: `scale(${lerp(zoom[0], zoom[1], k)})`, filter: `brightness(${b}) saturate(.97)`}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 82% 80% at 50% 46%, rgba(8,7,5,0) 48%, rgba(8,7,5,.55) 100%)'}}/>
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(8,7,5,.9) 0%, rgba(8,7,5,.55) 28%, rgba(8,7,5,0) 56%)'}}/>
    <div style={{position: 'absolute', left: 120, bottom: 96, maxWidth: 1560}}>
      <div style={{width: 56 * eo5(seg(t, a0 + .4, a0 + .85)), height: 4, background: TH.accent, marginBottom: 18, borderRadius: 2}}/>
      {over && <div style={{fontFamily: F, fontSize: 30, color: 'rgba(255,255,255,.8)', marginBottom: 10, textShadow: '0 2px 16px rgba(0,0,0,.8)', opacity: seg(t, a0 + .4, a0 + .9)}}>{over}</div>}
      {lines.map((l, i) => { const la = A(c, l.at, a0 + .5 + i * .5); const kk = eo5(seg(t, la, la + .5)); return <div key={i} style={{fontFamily: F, fontWeight: l.tone ? 600 : 400, fontSize: l.s || s, lineHeight: 1.18, color: l.tone ? col(l.tone) : '#fff', textShadow: '0 3px 30px rgba(0,0,0,.75)', opacity: t < la ? 0 : clamp(kk * 1.4), transform: `translateY(${(1 - kk) * 14}px)`, whiteSpace: 'pre'}}>{l.text}</div>; })}</div>
    {credit && <div style={{position: 'absolute', right: 30, bottom: 20, fontFamily: F, fontSize: 15, color: 'rgba(255,255,255,.62)', textShadow: '0 1px 8px rgba(0,0,0,.95)', opacity: seg(t, a0 + .6, a0 + 1.2)}}>{credit}</div>}
  </AbsoluteFill>; };

// ---- swap: no [{text, at, x (cue it is struck)}], yes {text, at, s}, top
const Swap = ({t, c, at, no = [], yes, top, s = 92}) => { const a0 = A(c, at, .2); if (t < a0) return null; const ya = yes ? A(c, yes.at) : null; const yk = ya != null ? eo5(seg(t, ya, ya + .5)) : 0;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'translateY(-10px)'}}>
    {top && <Small s={32} o={seg(t, a0, a0 + .5)} style={{marginBottom: 26}}>{top}</Small>}
    {no.map((r, i) => { const ra = A(c, r.at, a0 + i * .5); const k = eo5(seg(t, ra, ra + .45)); const xa = r.x != null ? A(c, r.x) : ra + .6; const xk = eo(seg(t, xa, xa + .35));
      return <div key={i} style={{position: 'relative', fontFamily: F, fontWeight: 500, fontSize: s, lineHeight: 1.28, color: xk > .5 ? BP.dim : BP.text, opacity: t < ra ? 0 : k, transform: `translateY(${(1 - k) * 14}px)`}}>{r.text}
        <div style={{position: 'absolute', left: -12, right: -12, top: '54%', height: 6, borderRadius: 3, background: BP.red, transform: `scaleX(${xk})`, transformOrigin: 'left'}}/></div>; })}
    {yes && <div style={{fontFamily: F, fontWeight: 700, fontSize: yes.s || s * 1.2, lineHeight: 1.18, color: TH.accent, marginTop: 22, textAlign: 'center', whiteSpace: 'pre-line', opacity: t < ya ? 0 : yk, transform: `translateY(${(1 - yk) * 18}px) scale(${.96 + .04 * yk})`}}>{yes.text}</div>}
  </AbsoluteFill>; };

// ---- rig: weight {text, at, label}, chutes {n, at, label}, bottles {n, at, label}
const Rig = ({t, c, at, weight, chutes, bottles, title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const wa = A(c, weight.at), ca = A(c, chutes.at), ba = A(c, bottles.at); const CX = 620, PY = 470;
  const Chute = ({x, y, k, sc = 1}) => <g transform={`translate(${x} ${y}) scale(${sc * (.3 + .7 * k)})`} opacity={k}><path d="M-120 0 Q-120 -110 0 -110 Q120 -110 120 0 Q90 -22 60 0 Q30 -22 0 0 Q-30 -22 -60 0 Q-90 -22 -120 0 Z" fill="rgba(255,201,6,.16)" stroke={TH.accent} strokeWidth={4} strokeLinejoin="round"/>
    {[-120, -60, 0, 60, 120].map(u => <line key={u} x1={u} y1={0} x2={0} y2={150} stroke={SIL} strokeWidth={2} opacity={.7}/>)}</g>;
  return <AbsoluteFill style={{opacity: k0}}>
    {title && <div style={{position: 'absolute', left: 0, top: 110, width: 1920, textAlign: 'center'}}><Small s={34}>{title}</Small></div>}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: chutes.n}, (_, i) => <Chute key={i} x={CX + (i - (chutes.n - 1) / 2) * 250} y={PY - 120 - (i === 1 ? 40 : 0)} k={eo5(seg(t, ca + i * .25, ca + i * .25 + .5))} sc={.82}/>)}
      <rect x={CX - 110} y={PY + 30} width={220} height={300} rx={34} fill={BP.p1} stroke={SIL} strokeWidth={4}/><rect x={CX - 70} y={PY + 70} width={140} height={90} rx={14} fill="none" stroke={BP.line2} strokeWidth={3}/><line x1={CX - 70} y1={PY + 210} x2={CX + 70} y2={PY + 210} stroke={BP.line2} strokeWidth={3}/>
      {Array.from({length: bottles.n}, (_, i) => { const k = eo5(seg(t, ba + i * .25, ba + i * .25 + .45)); const x = CX + (i ? 150 : -150 - 46); return <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * 30})`}><rect x={x} y={PY + 90} width={46} height={220} rx={23} fill="rgba(255,201,6,.2)" stroke={TH.accent} strokeWidth={4}/><rect x={x + 14} y={PY + 68} width={18} height={26} rx={4} fill={TH.accent}/></g>; })}
    </svg>
    <div style={{position: 'absolute', left: 1100, top: 330, width: 700}}>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 250, lineHeight: 1, color: BP.text, opacity: seg(t, wa, wa + .4), fontFeatureSettings: '"tnum" 1'}}>{weight.text}<span style={{fontSize: 90, color: TH.accent, marginLeft: 14}}>{weight.unit}</span></div>
      <Small s={40} c={BP.sub} o={seg(t, wa + .2, wa + .6)}>{weight.label}</Small>
      <div style={{fontFamily: F, fontWeight: 600, fontSize: 56, color: BP.text, marginTop: 50, opacity: seg(t, ca, ca + .4)}}>{chutes.label}</div>
      <div style={{fontFamily: F, fontWeight: 600, fontSize: 56, color: BP.text, marginTop: 14, opacity: seg(t, ba, ba + .4)}}>{bottles.label}</div></div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: 1100, top: 880}}>{note}</Tiny>}</AbsoluteFill>; };

// ---- fifty: one {text, at} (the first rule, in type), two {at, text} (the dots and the sum)
const Fifty = ({t, c, at, title, one, two, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const oa = A(c, one.at), ta = A(c, two.at); const k = eo(seg(t, ta, ta + 1.2)); const lit = Math.round(50 * k); const plus = seg(t, ta + 1.3, ta + 1.7); const D = 34, G = 14, X0 = 240, Y0 = 380;
  return <AbsoluteFill style={{opacity: k0}}>
    {title && <div style={{position: 'absolute', left: X0, top: 150}}><Small s={34}>{title}</Small></div>}
    <div style={{position: 'absolute', left: X0, top: 210, fontFamily: F, fontWeight: 600, fontSize: 64, color: BP.text, opacity: seg(t, oa, oa + .5), transform: `translateY(${(1 - eo5(seg(t, oa, oa + .5))) * 14}px)`}}>{one.text}</div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: seg(t, ta - .5, ta - .1)}}>{Array.from({length: 100}, (_, i) => { const x = X0 + (i % 10) * (D + G) + D / 2, y = Y0 + Math.floor(i / 10) * (D + G) + D / 2; const on = i < lit; const one51 = i === 50 && plus > 0;
      return <g key={i}>{one51 && <circle cx={x} cy={y} r={D / 2 + 6 + 6 * Math.abs(Math.sin((t - ta) * 4))} fill="none" stroke={TH.accent} strokeWidth={3} opacity={.6}/>}<circle cx={x} cy={y} r={D / 2 - 1} fill={on || one51 ? TH.accent : 'rgba(7,11,25,.6)'} stroke={on || one51 ? TH.accent : BP.line2} strokeWidth={2}/></g>; })}</svg>
    <div style={{position: 'absolute', left: 860, top: 400, width: 900, opacity: seg(t, ta, ta + .5)}}>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 260, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{lit}<span style={{color: TH.accent, opacity: plus}}>+1</span></div>
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 46, lineHeight: 1.25, color: BP.sub, marginTop: 16}}>{two.text}</div></div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: X0, top: 900}}>{note}</Tiny>}</AbsoluteFill>; };

// ---- owned: groups [{kind: 'shirt' | 'stock' | 'f1', n, label, at}], title
const Shirt = ({x, y, k}) => <g transform={`translate(${x} ${y}) scale(${.5 + .5 * k})`} opacity={k}><path d="M-34 -52 L-70 -34 L-56 -4 L-36 -14 L-36 56 L36 56 L36 -14 L56 -4 L70 -34 L34 -52 Q0 -30 -34 -52 Z" fill="rgba(255,201,6,.18)" stroke={TH.accent} strokeWidth={4} strokeLinejoin="round"/></g>;
const F1 = ({x, y, k}) => <g transform={`translate(${x} ${y}) scale(${(.5 + .5 * k) * 1.7}) translate(-20 -45)`} opacity={k}><rect x="3" y="5" width="34" height="6" rx="2" fill={CARB}/><rect x="6" y="76" width="28" height="9" rx="2" fill={CARB}/>
  <rect x="1" y="18" width="9" height="15" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/><rect x="30" y="18" width="9" height="15" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/><rect x="0" y="56" width="10" height="17" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/><rect x="30" y="56" width="10" height="17" rx="3" fill="#0b0f1c" stroke={SIL} strokeWidth="1"/>
  <path d="M17 8 L23 8 L26 40 L28 70 L24 80 L16 80 L12 70 L14 40 Z" fill={CARB}/><path d="M18 8 L22 8 L23 24 L17 24 Z" fill={TH.accent}/><ellipse cx="20" cy="46" rx="4" ry="7" fill="#0b0f1c"/></g>;
const Stock = ({x, y, k}) => <g transform={`translate(${x} ${y}) scale(${(.5 + .5 * k)})`} opacity={k}><rect x={-38} y={-76} width={76} height={152} rx={22} fill={CARB}/><rect x={-28} y={-42} width={56} height={30} rx={8} fill="#0b0f1c"/><rect x={-28} y={30} width={56} height={22} rx={7} fill="#0b0f1c"/><circle cx={0} cy={10} r={13} fill="#fff" opacity={.9}/>
  {[[-44, -54], [36, -54], [-44, 34], [36, 34]].map((p, i) => <rect key={i} x={p[0]} y={p[1]} width={8} height={26} rx={3} fill="#0b0f1c" stroke={SIL} strokeWidth={1}/>)}</g>;
const Owned = ({t, c, at, groups = [], title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const W = {shirt: 220, stock: 200, f1: 180}; const GAP = 130; const SC = 1.5;
  const total = groups.reduce((s, g) => s + g.n * W[g.kind], 0) + GAP * (groups.length - 1); let x = (1920 - total) / 2; const Y = 480; const P = groups.map(g => { const x0 = x; x += g.n * W[g.kind] + GAP; return {...g, x0, a: A(c, g.at)}; });
  return <AbsoluteFill style={{opacity: k0}}>
    {title && <div style={{position: 'absolute', left: 0, top: 170, width: 1920, textAlign: 'center'}}><Small s={36}>{title}</Small></div>}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{P.map((g, gi) => Array.from({length: g.n}, (_, i) => { const k = eo5(seg(t, g.a + i * .16, g.a + i * .16 + .45)); const cx = g.x0 + W[g.kind] * (i + .5); const I = g.kind === 'shirt' ? Shirt : g.kind === 'stock' ? Stock : F1; return <g key={gi + '-' + i} transform={`translate(${cx} ${Y}) scale(${SC})`}><I x={0} y={0} k={k}/></g>; }))}</svg>
    {P.map((g, gi) => <div key={gi} style={{position: 'absolute', left: g.x0 - 60, top: Y + 170, width: g.n * W[g.kind] + 120, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 48, lineHeight: 1.15, color: BP.text, opacity: seg(t, g.a + .2, g.a + .6)}}>{g.label}</div>)}
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: 0, width: 1920, textAlign: 'center', top: 900}}>{note}</Tiny>}</AbsoluteFill>; };

// ---- canlab: rows [{text, at, off: true, offText}] called out beside the can
const CAN = 'M16 24 Q16 10 28 8 L58 8 Q70 10 70 24 L70 236 Q70 250 58 252 L28 252 Q16 250 16 236 Z';
const CanLab = ({t, c, at, title, rows = [], note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const H = 620, CX = 560, CY = 230;
  return <AbsoluteFill style={{opacity: k0}}>
    {title && <div style={{position: 'absolute', left: 860, top: 250}}><Small s={36}>{title}</Small></div>}
    <svg width={H * 86 / 260} height={H} viewBox="0 0 86 260" style={{position: 'absolute', left: CX - H * 43 / 260, top: CY}}>
      <defs><clipPath id="cl3"><path d={CAN}/></clipPath></defs><g clipPath="url(#cl3)"><rect x="0" y="0" width="86" height="260" fill={BP.p2}/><rect x="0" y={252 - 244 * eo(seg(t, a0 + .2, a0 + 1.4))} width="86" height="260" fill={TH.accent} opacity=".9"/></g>
      <path d={CAN} fill="none" stroke={SIL} strokeWidth="3"/><ellipse cx="43" cy="9" rx="15" ry="3.6" fill="none" stroke={SIL} strokeWidth="2.2"/><path d="M24 40 Q22 130 24 222" fill="none" stroke="#fff" strokeWidth="3" opacity=".2"/></svg>
    {rows.map((r, i) => { const ra = A(c, r.at, a0 + .6 + i * .8); const k = eo5(seg(t, ra, ra + .45)); const off = r.off ? eo(seg(t, ra + .5, ra + .9)) : 0; const y = 380 + i * 170;
      return <div key={i} style={{position: 'absolute', left: 700, top: y, display: 'flex', alignItems: 'center', gap: 26, opacity: t < ra ? 0 : k}}>
        <div style={{width: 150 * k, height: 4, background: r.off && off > .5 ? BP.red : TH.accent, borderRadius: 2}}/><div style={{width: 22, height: 22, borderRadius: '50%', background: r.off && off > .5 ? 'transparent' : TH.accent, border: `4px solid ${r.off && off > .5 ? BP.red : TH.accent}`, boxSizing: 'border-box'}}/>
        <div style={{position: 'relative', fontFamily: F, fontWeight: 700, fontSize: 96, lineHeight: 1.1, color: off > .5 ? BP.dim : BP.text}}>{r.text}<div style={{position: 'absolute', left: -8, right: -8, top: '54%', height: 6, borderRadius: 3, background: BP.red, transform: `scaleX(${off})`, transformOrigin: 'left'}}/></div>
        {r.offText && <div style={{fontFamily: F, fontWeight: 700, fontSize: 40, color: BP.red, opacity: off}}>{r.offText}</div>}{r.onText && <div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: BP.green, opacity: seg(t, ra + .4, ra + .8)}}>{r.onText}</div>}</div>; })}
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: 860, top: 780}}>{note}</Tiny>}</AbsoluteFill>; };

export const RBK3 = {plines: PLines, swap: Swap, rig: Rig, fifty: Fifty, owned: Owned, canlab: CanLab};
