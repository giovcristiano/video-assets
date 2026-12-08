// Devices only a film about Twitter would have: original drawings in the app's dark mode (near-black, Twitter blue, plain type).
// Nothing here copies a Twitter or X screen, and no bird is drawn: the name is set in type; X's mark is the official file (brandlogos.json).
//   texts   private messages as bubbles (words quoted from the court filing)
//   crowd   a workforce as a grid of dots (one dot = a set number of people); a share of them goes dark
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP} from './oad.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font, M = BP.mono;
// ---- crowd: n dots, each worth `each`; total (label), cut (how many people go), at, cutAt, cols
const Crowd = ({t, c, at, cutAt, n = 150, each = 50, total = '7,500', cut = 3700, cols = 25, label = 'employees', cutLabel, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  const ca = cutAt != null ? A(c, cutAt) : null; const ck = ca != null ? eo(seg(t, ca, ca + 1.8)) : 0; const gone = Math.round(cut / each); const order = React.useMemo(() => Array.from({length: n}, (_, i) => [rnd(i * 7.13 + 3), i]).sort((x, y) => x[0] - y[0]).map(x => x[1]), [n]);
  const out = new Set(order.slice(0, Math.round(gone * ck))); const left = Math.round((n * each - cut * ck) / 100) * 100;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}>
    <div style={{fontFamily: F, fontWeight: 600, fontSize: 150, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{ca != null && t >= ca ? 'about ' + left.toLocaleString('en-US') : 'about ' + total}<span style={{fontWeight: 500, fontSize: 56, color: BP.blue, marginLeft: 22}}>{label}</span></div>
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 34px)`, gap: 14, marginTop: 50}}>{Array.from({length: n}, (_, i) => { const k = eo5(seg(t, a0 + .1 + (i % cols) * .02, a0 + .5 + (i % cols) * .02)); const off = out.has(i);
      return <div key={i} style={{width: 34, height: 34, borderRadius: '50%', background: off ? 'transparent' : BP.blue, border: `2px solid ${off ? BP.line2 : BP.blue}`, opacity: k * (off ? .5 : 1), transform: `scale(${.4 + .6 * k})`}}/>; })}</div>
    <div style={{display: 'flex', gap: 60, marginTop: 40, fontFamily: F, fontSize: 28, color: BP.sub, minHeight: 40}}>
      {ca != null && t >= ca && <div style={{opacity: seg(t, ca + .3, ca + .8), color: BP.red}}>{cutLabel}</div>}{note && <div style={{color: BP.dim, opacity: seg(t, a0 + 1, a0 + 1.5)}}>{note}</div>}</div></AbsoluteFill>; };
// ---- texts: private messages as a thread of bubbles. rows [{who, text, side: 'l' | 'r', at, s}]; the words are those quoted from the court filing, set in type
const Texts = ({t, c, at, title = 'TEXT MESSAGES', sub, rows = [], foot}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5));
  return <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: k0}}>
    <div style={{width: 1440}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginBottom: 26, paddingBottom: 16, borderBottom: `1px solid ${BP.line}`}}>
        <div style={{fontFamily: M, fontSize: 28, letterSpacing: 3, color: BP.blue}}>{title}</div>{sub && <div style={{fontFamily: F, fontSize: 28, color: BP.dim}}>{sub}</div>}</div>
      {rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i * 1.2); if (t < ra) return null; const k = eo5(seg(t, ra, ra + .35)); const right = r.side === 'r';
        return <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: right ? 'flex-end' : 'flex-start', marginBottom: 20, opacity: k, transform: `translateY(${(1 - k) * 18}px) scale(${.96 + .04 * k})`, transformOrigin: right ? 'right bottom' : 'left bottom'}}>
          {r.who && <div style={{fontFamily: F, fontSize: 27, color: BP.dim, margin: '0 20px 8px'}}>{r.who}</div>}
          <div style={{maxWidth: 1080, padding: '22px 34px', borderRadius: 34, borderBottomRightRadius: right ? 8 : 30, borderBottomLeftRadius: right ? 30 : 8, background: right ? BP.blue : 'rgba(255,255,255,.09)', border: right ? 'none' : `1px solid ${BP.line}`,
            fontFamily: F, fontSize: (r.s || 40) * 1.22, lineHeight: 1.22, color: '#fff', fontWeight: 500}}>{r.text}</div></div>; })}
      {foot && <div style={{marginTop: 18, fontFamily: F, fontSize: 24, color: BP.dim, opacity: seg(t, a0 + .8, a0 + 1.3)}}>{foot}</div>}
    </div></AbsoluteFill>; };
export const TWK = {crowd: Crowd, texts: Texts};
