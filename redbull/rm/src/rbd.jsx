// Devices only a film about Red Bull would have: original drawings (the can's deep blue as the stage, sun yellow as the accent, plain type).
// Nothing here copies Red Bull's can design, logo or any of its screens: the cans are plain outlines and the name is set in type.
//   alt     an altitude scale: a balloon climbs to its ceiling, then a dot falls back to the ground, with a live readout of height (and the speed and time of the fall)
//   split   who owns what: one bar cut into shares, each landing with its owner
//   cans    a row of plain cans that fill up to a number (one can = a set amount), then on to a second number
//   tag     a shelf price tag next to another: the same shelf, two prices
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP} from './oad.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font, M = BP.mono, CN = 'Barlow Condensed';
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, gold: BP.gold, dim: BP.dim, text: BP.text, silver: '#c5cedb', can: '#3d7bf0'};
const Center = ({children, style}) => <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', ...style}}>{children}</AbsoluteFill>;
const fmt = n => Math.round(n).toLocaleString('en-US');

// ---- alt: max (km at the top of the scale), top (km the balloon reaches), at, rise (time the climb starts), topAt (time it gets there), jump (time of the jump), land (time on the ground)
//      marks: [{km, label}] reference heights; unit 'km' | 'ft'; speed: text shown during the fall, speedAt; clock: seconds of freefall counted between jump and land; note
const Alt = ({t, c, at, rise, topAt, jump, land, max = 42, top = 39, marks = [], unit = 'km', topText, speed, speedAt, clock, note, title}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .7));
  const r0 = A(c, rise, a0 + .5), r1 = A(c, topAt, r0 + 3), j0 = jump != null ? A(c, jump) : null, l0 = land != null ? A(c, land) : (j0 != null ? j0 + 3 : null);
  const up = eo(seg(t, r0, r1)); const fall = j0 != null ? seg(t, j0, l0) : 0; const fk = fall * fall * (3 - 2 * fall);
  const Y0 = 930, Y1 = 150, X = 470; const yOf = km => Y0 - (km / max) * (Y0 - Y1);
  const bal = top * up; const man = j0 != null && t >= j0 ? top * (1 - fk) : bal; const shown = j0 != null && t >= j0 ? man : bal;
  const val = unit === 'ft' ? shown * 3280.84 : shown; const big = topText && up >= 1 && fall === 0 ? topText : unit === 'ft' ? fmt(Math.round(val / 100) * 100) : (shown >= top - .05 && up >= 1 && fall === 0 ? String(top) : shown.toFixed(1));
  const sp = speed && t >= A(c, speedAt ?? jump, 0) ? seg(t, A(c, speedAt ?? jump, 0), A(c, speedAt ?? jump, 0) + .4) : 0;
  const ck = clock && j0 != null && t >= j0 ? Math.min(clock, clock * fall) : null;
  return <AbsoluteFill style={{opacity: k0}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><linearGradient id="sky" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#2a66d8" stopOpacity=".34"/><stop offset=".45" stopColor="#173a8a" stopOpacity=".2"/><stop offset="1" stopColor="#060a17" stopOpacity="0"/></linearGradient></defs>
      <rect x={X - 150} y={Y1 - 40} width={300} height={Y0 - Y1 + 40} fill="url(#sky)" rx={14}/>
      <line x1={X - 150} y1={Y0} x2={X + 150} y2={Y0} stroke={BP.line2} strokeWidth={4}/>
      {Array.from({length: Math.floor(max / 10) + 1}, (_, i) => i * 10).map(km => <g key={km}><line x1={X - 150} y1={yOf(km)} x2={X - 120} y2={yOf(km)} stroke={BP.sub} strokeWidth={2}/>
        <text x={X - 168} y={yOf(km) + 9} fill={BP.sub} fontFamily={M} fontSize={24} textAnchor="end">{unit === 'ft' ? fmt(km * 3280.84 / 1000) + 'k ft' : km + ' km'}</text></g>)}
      {marks.map((m, i) => { const o = seg(t, a0 + .5 + i * .25, a0 + .9 + i * .25); return <g key={i} opacity={o}><line x1={X - 150} y1={yOf(m.km)} x2={X + 150} y2={yOf(m.km)} stroke={BP.line2} strokeWidth={2} strokeDasharray="6 8"/>
        <text x={X + 168} y={yOf(m.km) + 8} fill={BP.dim} fontFamily={F} fontSize={24}>{m.label}</text></g>; })}
      {/* the balloon: a line up from the ground, the envelope, the capsule */}
      {up > 0 && <g><line x1={X} y1={Y0} x2={X} y2={yOf(bal)} stroke="rgba(255,255,255,.14)" strokeWidth={2}/>
        <ellipse cx={X} cy={yOf(bal) - 46} rx={22 + 14 * up} ry={30 + 16 * up} fill="none" stroke={TONE.silver} strokeWidth={3} opacity={.9}/>
        <line x1={X} y1={yOf(bal) - 16} x2={X} y2={yOf(bal) - 2} stroke={TONE.silver} strokeWidth={2}/><rect x={X - 9} y={yOf(bal) - 4} width={18} height={14} rx={4} fill={TONE.silver}/></g>}
      {j0 != null && t >= j0 && <g><line x1={X + 44} y1={yOf(top)} x2={X + 44} y2={yOf(man)} stroke={BP.blue} strokeWidth={4} strokeLinecap="round" opacity={.8}/>
        <circle cx={X + 44} cy={yOf(man)} r={13} fill={BP.blue}/><circle cx={X + 44} cy={yOf(man)} r={26} fill="none" stroke={BP.blue} strokeWidth={2} opacity={.35 + .3 * Math.sin(t * 9)}/></g>}
    </svg>
    <div style={{position: 'absolute', left: 900, top: 250, width: 900}}>
      {title && <div style={{fontFamily: M, fontSize: 26, letterSpacing: '.1em', color: BP.blue, marginBottom: 10}}>{title}</div>}
      <div style={{fontFamily: CN, fontWeight: 700, fontSize: 250, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1', letterSpacing: '-.01em'}}>{big}<span style={{fontFamily: F, fontWeight: 500, fontSize: 80, color: BP.blue, marginLeft: 22}}>{unit === 'ft' ? 'feet' : 'km'}</span></div>
      <div style={{fontFamily: F, fontSize: 32, color: BP.sub, marginTop: 6}}>{j0 != null && t >= j0 ? (fall >= 1 ? 'on the ground' : 'falling') : up >= 1 ? 'above the ground' : 'climbing'}</div>
      {speed && <div style={{marginTop: 46, opacity: sp, transform: `translateY(${(1 - sp) * 16}px)`}}><div style={{fontFamily: CN, fontWeight: 700, fontSize: 120, lineHeight: 1, color: BP.blue}}>{speed}</div></div>}
      {ck != null && <div style={{marginTop: 34, fontFamily: M, fontSize: 54, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{Math.floor(ck / 60)}:{String(Math.floor(ck % 60)).padStart(2, '0')}<span style={{fontFamily: F, fontSize: 28, color: BP.dim, marginLeft: 16}}>of freefall</span></div>}
      {note && <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: 30, opacity: seg(t, a0 + 1, a0 + 1.5)}}>{note}</div>}
    </div></AbsoluteFill>; };

// ---- split: parts [{pct, label, sub, tone, at}], title, w
const Split = ({t, c, at, parts = [], title, note, w = 1500}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); let x = 0;
  return <Center style={{opacity: k0}}>
    {title && <div style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: BP.sub, marginBottom: 44}}>{title}</div>}
    <div style={{position: 'relative', width: w, height: 330}}>
      <div style={{position: 'absolute', left: 0, top: 110, width: w, height: 120, borderRadius: 16, background: BP.p2, boxShadow: `inset 0 0 0 2px ${BP.line}`}}/>
      {parts.map((p, i) => { const pa = A(c, p.at, a0 + .4 + i * .5); const k = eo5(seg(t, pa, pa + .6)); const x0 = x; const pw = w * p.pct / 100; x += pw; const col = TONE[p.tone] || BP.blue; const narrow = pw < 160;
        return <div key={i} style={{position: 'absolute', left: x0, top: 0, width: pw, height: 330, opacity: t < pa ? 0 : 1}}>
          <div style={{position: 'absolute', left: 3, top: 110, width: Math.max(0, (pw - 6) * k), height: 120, borderRadius: 13, background: col, opacity: .92}}/>
          <div style={{position: 'absolute', left: narrow ? -80 : 0, right: narrow ? -80 : 0, top: 14, textAlign: 'center', fontFamily: CN, fontWeight: 700, fontSize: 84, lineHeight: 1, color: col, opacity: k}}>{p.pct}%</div>
          <div style={{position: 'absolute', left: narrow ? -140 : 0, right: narrow ? -140 : 0, top: 250, textAlign: 'center', opacity: k}}>
            <div style={{fontFamily: F, fontWeight: 600, fontSize: 34, color: BP.text}}>{p.label}</div>{p.sub && <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: 4}}>{p.sub}</div>}</div></div>; })}
    </div>
    {note && <div style={{fontFamily: F, fontSize: 26, color: BP.dim, marginTop: 40, opacity: seg(t, a0 + 1.2, a0 + 1.7)}}>{note}</div>}</Center>; };

// ---- cans: n cans in the row, each worth `each`; a (first number, at, label), b (second number, at, label); unit
const CanShape = ({fill, w = 86, h = 230}) => <svg width={w} height={h} viewBox="0 0 86 230">
  <defs><clipPath id="cb"><path d="M14 22 Q14 10 26 8 L60 8 Q72 10 72 22 L72 208 Q72 220 60 222 L26 222 Q14 220 14 208 Z"/></clipPath></defs>
  <g clipPath="url(#cb)"><rect x="0" y="0" width="86" height="230" fill={BP.p2}/><rect x="0" y={230 - 222 * fill} width="86" height={222 * fill} fill={BP.blue}/></g>
  <path d="M14 22 Q14 10 26 8 L60 8 Q72 10 72 22 L72 208 Q72 220 60 222 L26 222 Q14 220 14 208 Z" fill="none" stroke={TONE.silver} strokeWidth="3"/>
  <ellipse cx="43" cy="9" rx="17" ry="4" fill="none" stroke={TONE.silver} strokeWidth="2.5"/><line x1="14" y1="30" x2="72" y2="30" stroke={TONE.silver} strokeWidth="1.5" opacity=".5"/><line x1="14" y1="200" x2="72" y2="200" stroke={TONE.silver} strokeWidth="1.5" opacity=".5"/></svg>;
const Cans = ({t, c, at, n = 14, each = 1, a, b, unit = 'billion cans', note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  const ta = A(c, a.at, a0 + .4), tb = b ? A(c, b.at, ta + 3) : null; const ka = eo(seg(t, ta, ta + 1.2)), kb = b ? eo(seg(t, tb, tb + 1.8)) : 0; const v = a.v * ka + (b ? (b.v - a.v) * kb : 0);
  const lab = b && t >= tb ? b : a; const shown = b && kb >= 1 ? b.s : (!b || t < tb) && ka >= 1 ? a.s : v.toFixed(1);
  return <Center style={{opacity: k0}}>
    <div style={{fontFamily: F, fontWeight: 500, fontSize: 38, color: BP.sub, height: 50}}>{lab.label}</div>
    <div style={{fontFamily: CN, fontWeight: 700, fontSize: 230, lineHeight: 1.02, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{shown}<span style={{fontFamily: F, fontWeight: 500, fontSize: 64, color: BP.blue, marginLeft: 22}}>{unit}</span></div>
    <div style={{display: 'flex', gap: 14, marginTop: 40}}>{Array.from({length: n}, (_, i) => <div key={i} style={{transform: `translateY(${(1 - eo5(seg(t, a0 + .1 + i * .04, a0 + .5 + i * .04))) * 30}px)`}}><CanShape fill={clamp(v / each - i)}/></div>)}</div>
    {note && <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: 30, opacity: seg(t, a0 + 1, a0 + 1.5)}}>{note}</div>}</Center>; };

// ---- tag: two shelf price tags. items [{label, price, sub, tone, at, big}]
const Tag = ({t, c, at, items = [], note}) => { const a0 = A(c, at, .2); if (t < a0) return null;
  return <Center>
    <div style={{display: 'flex', gap: 90, alignItems: 'flex-end'}}>{items.map((it, i) => { const ia = A(c, it.at, a0 + i * .6); const k = eo5(seg(t, ia, ia + .55)); const col = TONE[it.tone] || BP.text;
      return <div key={i} style={{opacity: t < ia ? 0 : clamp(k * 1.4), transform: `translateY(${(1 - k) * 30}px) rotate(${(1 - k) * (i ? 3 : -3)}deg)`, width: it.big ? 560 : 460, padding: '34px 40px 38px', borderRadius: 14, background: BP.p1, boxShadow: `inset 0 0 0 2px ${it.big ? BP.blue : BP.line2}, 0 24px 60px rgba(0,0,0,.5)`}}>
        <div style={{fontFamily: M, fontSize: 24, letterSpacing: '.08em', color: BP.dim}}>{it.kicker || 'PRICE PER CAN'}</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: BP.text, marginTop: 10}}>{it.label}</div>
        <div style={{fontFamily: CN, fontWeight: 700, fontSize: it.big ? 200 : 150, lineHeight: 1, color: col, marginTop: 14}}>{it.price}</div>
        {it.sub && <div style={{fontFamily: F, fontSize: 26, color: BP.sub, marginTop: 10}}>{it.sub}</div>}</div>; })}</div>
    {note && <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: 44, opacity: seg(t, a0 + 1.2, a0 + 1.7)}}>{note}</div>}</Center>; };

export const RBK = {alt: Alt, split: Split, cans: Cans, tag: Tag};
