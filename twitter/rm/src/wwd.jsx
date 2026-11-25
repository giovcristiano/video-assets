// Devices only a film about WeWork would have: original drawings in the language of an office floor plan and a lease (warm charcoal, mustard, plain type).
// Nothing here copies a WeWork screen or building, and no WeWork logo is drawn: the name is set in type.
//   floor   one rented floor seen from above: empty, then fitted out with desks, then the desks fill with members (and can empty again)
//   lease   the mismatch: what WeWork owes its landlord (years) against what a member owes WeWork (a month), as two bars on one time axis
//   votes   one ordinary share with one vote next to one of the founder's with twenty
//   towers  locations as a skyline: each tower rises to its number, windows lit
//   doc     a page of the filing: the document's name, then the lines quoted from it, typed, with a marker over the key words
//   count   a day counter between two dates
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP} from './oad.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font, M = BP.mono;
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, gold: BP.gold, dim: BP.dim, text: BP.text};
const Center = ({children, style}) => <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', ...style}}>{children}</AbsoluteFill>;

// ---- floor: cols x rows desks. at (floor outline), fit (desks drawn), fill (members arrive), to (share filled 0..1), empty (time they start leaving), toEmpty
const Floor = ({t, c, at, fit, fill, to = .85, empty, toEmpty = .35, cols = 14, rows = 6, label, sub, counter}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .7));
  const fa = fit != null ? A(c, fit) : a0 + .8, la = fill != null ? A(c, fill) : null, ea = empty != null ? A(c, empty) : null; const W = 1380, H = 560, pad = 46; const cw = (W - 2 * pad) / cols, ch = (H - 2 * pad) / rows; const n = cols * rows;
  const share = la == null ? 0 : (ea != null && t >= ea ? lerp(to, toEmpty, eo(seg(t, ea, ea + 2.2))) : to * eo(seg(t, la, la + 2.6)));
  const desks = []; for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const i = r * cols + q; const da = fa + rnd(i + 3) * .9; const dk = eo5(seg(t, da, da + .35)); const on = rnd(i * 7 + 1) < share;
    desks.push(<g key={i} opacity={dk} transform={`translate(${pad + q * cw + cw * .14}, ${pad + r * ch + ch * .18})`}>
      <rect width={cw * .72} height={ch * .5} rx={5} fill={on ? BP.blue : BP.p3} stroke={on ? BP.blue : BP.line2} strokeWidth={1.5}/>
      <circle cx={cw * .36} cy={ch * .72} r={Math.min(cw, ch) * .12} fill={on ? BP.text : 'none'} stroke={on ? BP.text : BP.line2} strokeWidth={1.5}/></g>); }
  const members = Math.round(share * n);
  return <Center>
    {label && <div style={{fontFamily: F, fontSize: 38, color: BP.text, marginBottom: 22, opacity: k0}}>{label}</div>}
    <svg width={W} height={H} style={{opacity: k0, transform: `scale(${.94 + .06 * k0})`}}>
      <rect x={3} y={3} width={W - 6} height={H - 6} rx={14} fill={BP.p1} stroke={BP.line2} strokeWidth={3} strokeDasharray={`${(2 * (W + H)) * eo(seg(t, a0, a0 + 1.1))} ${2 * (W + H)}`}/>
      {t >= fa - .1 && desks}
    </svg>
    <div style={{display: 'flex', gap: 60, marginTop: 22, minHeight: 50, alignItems: 'baseline', opacity: k0}}>
      {sub && <div style={{fontFamily: F, fontSize: 30, color: BP.sub}}>{sub}</div>}
      {counter && la != null && t >= la && <div style={{fontFamily: M, fontSize: 36, color: BP.blue}}>{members} of {n} desks taken</div>}
    </div></Center>; };

// ---- lease: years (15), a (time the long bar grows), b (time the short one appears), labels
const Lease = ({t, c, at, a, b, years = 15, top = 'WeWork to its landlords', bot = 'A member to WeWork', as = 'about 15 years', bs = 'as little as 1 month', src}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  const aa = A(c, a, a0 + .6), ba = A(c, b, aa + 2); const W = 1500, x0 = 60; const ka = eo(seg(t, aa, aa + 1.6)), kb = eo5(seg(t, ba, ba + .5)); const yw = (W - 2 * x0) / years;
  return <Center style={{opacity: k0}}>
    <div style={{width: W}}>
      <div style={{fontFamily: F, fontSize: 34, color: BP.sub, marginLeft: x0, marginBottom: 12, opacity: seg(t, aa - .3, aa)}}>{top}: <span style={{color: BP.red, fontWeight: 600}}>{as}</span></div>
      <svg width={W} height={330} style={{display: 'block'}}>
        {Array.from({length: years + 1}, (_, i) => <g key={i}><line x1={x0 + i * yw} x2={x0 + i * yw} y1={10} y2={300} stroke={BP.line} strokeWidth={1.5}/>
          <text x={x0 + i * yw} y={326} fill={BP.dim} fontFamily={M} fontSize={22} textAnchor="middle">{i}</text></g>)}
        <rect x={x0} y={30} width={(W - 2 * x0) * ka} height={84} rx={10} fill={BP.red} opacity={.9}/>
        {t >= ba && <text x={x0 + 4} y={176} fontFamily={F} fontSize={34} fill={BP.sub} opacity={kb}>{bot}: <tspan fill={BP.blue} fontWeight={600}>{bs}</tspan></text>}
        {t >= ba && <rect x={x0} y={196} width={Math.max(8, yw / 12) * kb} height={84} rx={4} fill={BP.blue}/>}
        {t >= ba && <circle cx={x0 + yw / 24} cy={238} r={20 + 26 * ((t * 1.1) % 1)} fill="none" stroke={BP.blue} strokeWidth={2} opacity={1 - ((t * 1.1) % 1)}/>}
      </svg>
      <div style={{fontFamily: M, fontSize: 24, color: BP.dim, textAlign: 'center'}}>years</div>
      {src && <div style={{fontFamily: F, fontSize: 24, color: BP.dim, textAlign: 'center', marginTop: 14, opacity: seg(t, a0 + 1, a0 + 1.5)}}>{src}</div>}
    </div></Center>; };

// ---- votes: one share against one of his
const Votes = ({t, c, at, a, b, n = 20, src}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const aa = A(c, a, a0 + .5), ba = A(c, b, aa + 1.2);
  const Sq = ({on, col}) => <div style={{width: 64, height: 64, borderRadius: 10, background: on ? col : 'transparent', border: `2px solid ${on ? col : BP.line2}`}}/>;
  return <Center style={{opacity: k0}}><div style={{display: 'flex', gap: 150, alignItems: 'flex-start'}}>
    <div style={{width: 420, textAlign: 'center', opacity: seg(t, aa, aa + .4)}}><div style={{fontFamily: F, fontSize: 36, color: BP.sub, marginBottom: 26}}>an ordinary share</div>
      <div style={{display: 'flex', justifyContent: 'center'}}><Sq on col={BP.sub}/></div><div style={{fontFamily: M, fontWeight: 500, fontSize: 70, color: BP.text, marginTop: 22}}>1 vote</div></div>
    <div style={{width: 520, textAlign: 'center', opacity: seg(t, ba - .3, ba)}}><div style={{fontFamily: F, fontSize: 36, color: BP.sub, marginBottom: 26}}>one of his</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 64px)', gap: 14, justifyContent: 'center'}}>{Array.from({length: n}, (_, i) => { const ia = ba + i * .06; const ik = eo5(seg(t, ia, ia + .25)); return <div key={i} style={{opacity: t < ia ? .15 : 1, transform: `scale(${.6 + .4 * ik})`}}><Sq on={t >= ia} col={BP.blue}/></div>; })}</div>
      <div style={{fontFamily: M, fontWeight: 500, fontSize: 70, color: BP.blue, marginTop: 22}}>{Math.min(n, Math.max(0, Math.floor((t - ba) / .06) + 1))} votes</div></div>
  </div>{src && <div style={{fontFamily: F, fontSize: 25, color: BP.dim, marginTop: 40, opacity: seg(t, a0 + .8, a0 + 1.3)}}>{src}</div>}</Center>; };

// ---- towers: items [{label, v, s, at, tone}], max
const Towers = ({t, c, at, items = [], max, title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const mx = max ?? Math.max(...items.map(i => i.v)); const H = 520, bw = 190, gap = 90;
  return <Center style={{opacity: k0}}>
    {title && <div style={{fontFamily: F, fontSize: 36, color: BP.sub, marginBottom: 20}}>{title}</div>}
    <div style={{display: 'flex', alignItems: 'flex-end', gap, height: H + 70, borderBottom: `3px solid ${BP.line2}`}}>
      {items.map((it, i) => { const ia = A(c, it.at, a0 + .4 + i * .7); const ik = t < ia ? 0 : eo(seg(t, ia, ia + 1.0)); const h = H * (it.v / mx) * ik; const col = TONE[it.tone] || BP.blue; const rowsN = Math.max(1, Math.floor(h / 34));
        return <div key={i} style={{width: bw, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < ia ? 0 : 1}}>
          <div style={{fontFamily: M, fontWeight: 500, fontSize: 54, color: col, marginBottom: 10, whiteSpace: 'nowrap', opacity: seg(t, ia + .5, ia + .9)}}>{it.s ?? Math.round(it.v * ik)}</div>
          <div style={{width: bw, height: h, background: BP.p2, border: `2px solid ${col}`, borderBottom: 'none', borderRadius: '8px 8px 0 0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: 24, gap: 10, padding: 12, boxSizing: 'border-box', overflow: 'hidden', alignContent: 'start'}}>
            {Array.from({length: rowsN * 4}, (_, j) => <div key={j} style={{background: rnd(i * 50 + j) < .62 ? col : BP.p3, opacity: rnd(i * 50 + j) < .62 ? .85 : 1, borderRadius: 3}}/>)}</div>
        </div>; })}
    </div>
    <div style={{display: 'flex', gap}}>{items.map((it, i) => { const ia = A(c, it.at, a0 + .4 + i * .7); return <div key={i} style={{width: bw, textAlign: 'center', fontFamily: F, fontSize: 28, color: BP.sub, marginTop: 14, lineHeight: 1.2, opacity: seg(t, ia, ia + .4)}}>{it.label}</div>; })}</div>
    {note && <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: 20, opacity: seg(t, a0 + 1, a0 + 1.5)}}>{note}</div>}</Center>; };

// ---- doc: head (document name), meta, lines [{text, at, hl: 'words to mark', big}], foot
const markUp = (text, hl, k) => { if (!hl || text.indexOf(hl) < 0) return text; const i = text.indexOf(hl); return <>{text.slice(0, i)}<span style={{backgroundImage: `linear-gradient(rgba(242,182,50,.55), rgba(242,182,50,.55))`, backgroundRepeat: 'no-repeat', backgroundSize: `${k * 100}% 78%`, backgroundPosition: '0 60%'}}>{hl}</span>{text.slice(i + hl.length)}</>; };
const Doc = ({t, c, at, head = 'FORM S-1', meta, lines = [], foot, w = 1320}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  return <Center><div style={{width: w, background: '#f4f1ea', borderRadius: 6, boxShadow: '0 40px 100px rgba(0,0,0,.7)', padding: '44px 64px 48px', boxSizing: 'border-box', opacity: clamp(k0 * 1.5), transform: `translateY(${(1 - k0) * 30}px) rotate(${-.6 + .6 * k0}deg)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '2px solid #1b1a17', paddingBottom: 14}}>
      <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 40, color: '#1b1a17', letterSpacing: '.04em'}}>{head}</div>
      {meta && <div style={{fontFamily: 'Georgia, serif', fontSize: 26, color: '#55524b'}}>{meta}</div>}</div>
    <div style={{marginTop: 28, minHeight: 120}}>
      {lines.map((l, i) => { const la = A(c, l.at, a0 + .6 + i * 1.4); if (t < la) return null; const n = Math.floor(clamp((t - la) / Math.min(1.6, l.text.length * .022)) * l.text.length); const hk = eo(seg(t, A(c, l.hlAt, la + 1.2), A(c, l.hlAt, la + 1.2) + .6));
        return <div key={i} style={{fontFamily: 'Georgia, serif', fontSize: l.s || 46, lineHeight: 1.32, color: '#1b1a17', marginTop: i ? 22 : 0}}>{n >= l.text.length ? markUp(l.text, l.hl, hk) : l.text.slice(0, n)}<span style={{opacity: 0}}>{l.text.slice(n)}</span></div>; })}
    </div>
    {foot && <div style={{marginTop: 26, fontFamily: F, fontSize: 22, color: '#77736a'}}>{foot}</div>}
  </div></Center>; };

// ---- count: days between two dates. from/to labels, n, at, dur
const Count = ({t, c, at, n = 47, dur = 2.4, from, to, label = 'days', note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const k = eo(seg(t, a0 + .3, a0 + .3 + dur)); const v = Math.round(n * k);
  return <Center style={{opacity: k0}}>
    <div style={{fontFamily: M, fontWeight: 500, fontSize: 330, lineHeight: 1, color: BP.text, letterSpacing: '-.04em', fontFeatureSettings: '"tnum" 1'}}>{v}<span style={{fontFamily: F, fontSize: 90, color: BP.blue, marginLeft: 24, letterSpacing: 0}}>{label}</span></div>
    <div style={{width: 1200, marginTop: 34}}>
      <div style={{position: 'relative', height: 10, borderRadius: 5, background: BP.p3}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${k * 100}%`, borderRadius: 5, background: BP.blue}}/>
        <div style={{position: 'absolute', left: `${k * 100}%`, top: -9, width: 28, height: 28, marginLeft: -14, borderRadius: '50%', background: BP.blue}}/></div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 20, fontFamily: F, fontSize: 30, color: BP.sub}}><div>{from}</div><div style={{opacity: seg(t, a0 + dur, a0 + dur + .4)}}>{to}</div></div>
    </div>
    {note && <div style={{fontFamily: F, fontSize: 26, color: BP.dim, marginTop: 26, opacity: seg(t, a0 + dur, a0 + dur + .5)}}>{note}</div>}</Center>; };

export const WWK = {floor: Floor, lease: Lease, votes: Votes, towers: Towers, doc: Doc, count: Count};
