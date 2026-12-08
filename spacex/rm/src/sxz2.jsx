// SpaceX, fourth pass: more one-off animations (second file, same rules as sxz.jsx: one kind, one sentence, drawn full-frame, no logos drawn by hand).
import React from 'react';
import {clamp, seg, eo, eo5, lerp, hexA} from './lib.jsx';
import {SX, T, fadeIn, fadeUp} from './sxkit.jsx';
import {Logo} from './sxd3.jsx';
import {Mark} from './sxz.jsx';

const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? (c[v[0]] ?? 0) + v[1] : (c[v] ?? 0);
const P = (x, y, o = {}) => ({position: 'absolute', left: x, top: y, ...o});
const pop = (t, at, d = .4) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `scale(${lerp(.86, 1, k)})`}; };
const Cap = ({children, s = 30, c = SX.sub}) => <T s={s} c={c} w={500} style={{whiteSpace: 'pre'}}>{children}</T>;
const TN = {fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'};

// 7:y2017  Two launch towers, two pads, and nothing standing on either of them when the year arrives.
const ZPads = ({t, cues: c, yr, no}) => { const a = A(c, yr) - .3, b = A(c, no) - .1;
  const tower = (x) => <g>{[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect x={x} y={300 + i * 88} width={70} height={88} fill="none" stroke="#8793a1" strokeWidth={5}/><path d={`M${x},${300 + i * 88} L${x + 70},${388 + i * 88} M${x + 70},${300 + i * 88} L${x},${388 + i * 88}`} stroke="#5d6977" strokeWidth={4}/></g>)}
    <rect x={x + 70} y={330} width={120} height={14} fill="#8793a1"/><rect x={x - 60} y={828} width={420} height={26} fill="#42464c"/>
    <rect x={x + 130} y={372} width={110} height={456} fill="none" stroke="#c7d0d9" strokeWidth={4} strokeDasharray="12 16" rx={10}/><path d={`M${x + 130},${382} Q${x + 185},${290} ${x + 240},${382}`} fill="none" stroke="#c7d0d9" strokeWidth={4} strokeDasharray="12 16"/></g>;
  return <><div style={{...P(150, 110), ...fadeIn(t, a - .2, .4)}}><Cap>the target for first crew</Cap></div>
    <div style={{...P(140, 150), ...fadeUp(t, a, .45)}}><T s={300} w={700} f="c" lh={1} style={TN}>2017</T></div>
    <svg width={1920} height={1080} style={{...P(0, 0), ...fadeIn(t, .1, .5)}}>{tower(760)}{tower(1340)}</svg>
    {[['boeing', 810], ['spacex', 1390]].map(([n, x], i) => <React.Fragment key={n}><div style={{...P(x - 120, 880), width: 460, display: 'flex', justifyContent: 'center', ...fadeIn(t, .3 + i * .15, .4)}}><Logo name={n} h={110}/></div>
      <div style={P(x - 90, 250)}><Mark t={t} at={b + i * .35} kind="fail" s={52}>Not flying</Mark></div></React.Fragment>)}</>; };

// 5:nssl  The contracts as a run of years on the webcast's timeline: 2025 through 2032, reached one after the other.
const ZThrough = ({t, cues: c, amt, to}) => { const a = A(c, amt) - .6, b = A(c, to) - .5; const k = eo(seg(t, a, a + 1.1)); const kk = eo(seg(t, b, b + 1.4)); const X0 = 190, W = 1480, st = W / 7;
  return <>{t >= a && <div style={P(164, 70)}><T s={270} w={700} f="c" lh={1} style={{...TN, textShadow: '0 10px 60px rgba(0,0,0,.6)'}}>${(13.7 * k).toFixed(1)}<span style={{color: SX.blue}}>B</span></T></div>}
    <div style={{...P(180, 348), ...fadeIn(t, a + .3, .4)}}><T s={30} up ls={5} w={700} c="#dfe3e8">National-security launch contracts</T></div>
    <div style={{...P(X0, 452), width: W, height: 4, background: hexA('#ffffff', .3), ...fadeIn(t, a + .2, .4)}}/><div style={{...P(X0, 451), width: W * kk, height: 6, background: '#fff'}}/>
    {Array.from({length: 8}, (_, i) => { const on = kk * 7 >= i - .01; return <React.Fragment key={i}><div style={{...P(X0 + i * st - 11, 443), width: 22, height: 22, borderRadius: 11, boxSizing: 'border-box', background: on ? '#fff' : '#060607', border: `3px solid ${on ? '#fff' : hexA('#ffffff', .55)}`, ...fadeIn(t, a + .2 + i * .04, .3)}}/>
      <div style={{...P(X0 + i * st - 70, 482), width: 140, textAlign: 'center', ...fadeIn(t, a + .2 + i * .04, .3)}}><T s={40} w={700} f="c" c={on ? '#fff' : SX.dim} style={TN}>{2025 + i}</T></div></React.Fragment>; })}</>; };

// 8:seg  One bar for the revenue, and the slice of it that was operating profit.
const ZSeg = ({t, cues: c, rev, prof}) => { const a = A(c, rev) - .6, b = A(c, prof) - .6; const k = eo(seg(t, a, a + 1.0)), kp = eo(seg(t, b, b + 1.0)); const W = 1580;
  return <>{t >= a && <div style={P(164, 60)}><T s={190} w={700} f="c" lh={1} style={TN}>${(11.4 * k).toFixed(1)}<span style={{color: SX.blue}}>B</span></T><T s={36} c={SX.sub}>Starlink revenue, 2025</T></div>}
    {t >= b && <div style={P(1040, 60)}><T s={190} w={700} f="c" lh={1} style={TN}>${(4.4 * kp).toFixed(1)}<span style={{color: SX.green}}>B</span></T><T s={36} c={SX.green} w={700}>operating profit</T></div>}
    <div style={{...P(170, 372), width: W * k, height: 120, background: SX.blue}}/>
    <div style={{...P(170, 372), width: W * (4.4 / 11.4) * kp, height: 120, background: SX.green, boxShadow: kp > 0 ? '6px 0 0 #05080c' : 'none'}}/></>; };

// 6:c85  Two columns: the old cost of a kilogram to orbit, and what is left of it.
const ZCost = ({t, cues: c, cut, pct}) => { const a = A(c, cut) - .3, b = A(c, pct) - .7; const k = eo(seg(t, b, b + 1.1)); const H = 360, Y1 = 560;
  return <><div style={{...P(180, 70), ...fadeIn(t, .2, .4)}}><Cap>cost to orbit, by the company's own account</Cap></div>
    <div style={{...P(170, Y1), width: 760, height: 4, background: hexA('#ffffff', .4)}}/>
    <div style={{...P(220, Y1 - H * eo5(seg(t, a, a + .6))), width: 240, height: H * eo5(seg(t, a, a + .6)), background: '#989da4'}}/>
    <div style={{...P(560, Y1 - H * lerp(1, .15, k) * eo5(seg(t, a + .2, a + .8))), width: 240, height: H * lerp(1, .15, k) * eo5(seg(t, a + .2, a + .8)), background: SX.blue}}/>
    <div style={{...P(180, 140), width: 320, textAlign: 'center', ...fadeIn(t, a + .5, .4)}}><T s={32} w={700} c="#dfe6ee">the historical average</T></div>
    <div style={{...P(520, 140), width: 320, textAlign: 'center', ...fadeIn(t, b, .4)}}><T s={32} w={700} c={SX.blue}>with reuse</T></div>
    {t >= b && <div style={P(1010, 110)}><T s={360} w={700} f="c" lh={1} style={TN}>−{Math.round(85 * k)}<span style={{color: SX.blue}}>%</span></T></div>}</>; };

export const KINDZ2 = {zpads: p => <ZPads {...p}/>, zthrough: p => <ZThrough {...p}/>, zseg: p => <ZSeg {...p}/>, zcost: p => <ZCost {...p}/>};
