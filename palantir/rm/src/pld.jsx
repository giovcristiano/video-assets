// Devices only a film about Palantir would have: original designs in the language of Palantir's own open-source UI toolkit, Blueprint
// (Apache-2.0: its dark-theme greys, its blue, its icon set, rm/src/bpicons.json). Nothing here copies a Palantir screen or redraws its logo
// (the logo itself is the official mark from Simple Icons, drawn as given).
//   graph  a link graph of the kind Gotham is known for: things as nodes, the relationships between them drawn in as they are named
//   obj    an object card: one thing, its type and its properties, filled in row by row
//   aip    a prompt and an answer: the question typed, the reply set under it
//   spark  one quantity over a few dates: a single line that draws itself, the values set at the points
//   plogo  the Palantir mark and name
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
import BRAND from './brandlogos.json';
import ICONS from './bpicons.json';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
export const BP = {bg: '#111418', p1: '#1c2127', p2: '#252a31', p3: '#2f343c', line: '#383e47', line2: '#404854', text: '#f6f7f9', sub: '#c5cbd3', dim: '#8f99a8', blue: '#4c90f0', blue2: '#2d72d2',
  green: '#32a467', red: '#e76a6e', gold: '#d1980b', mono: 'IBM Plex Mono'};
const F = TH.font;
export const Icon = ({n, s = 20, c = BP.sub}) => <svg width={s} height={s} viewBox="0 0 20 20" style={{display: 'block'}}>{(ICONS[n] || ICONS.cube || []).map((d, i) => <path key={i} d={d} fill={c} fillRule="evenodd"/>)}</svg>;
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, gold: BP.gold, dim: BP.dim};
const rich = (s, c = BP.blue) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: c}}>{p.slice(2, -2)}</span> : p);
const plain = s => String(s).replace(/\[\[|\]\]/g, '');

// ---- graph: nodes [{id, label, sub, x, y, at, icon, tone, big}], edges [{a, b, at, label, tone}]; x/y in px of a 1920x1080 frame
const Graph = ({t, c, nodes = [], edges = [], focus}) => { const N = Object.fromEntries(nodes.map(n => [n.id, n]));
  const fa = focus ? A(c, focus.at) : null; const fk = fa != null ? eo5(seg(t, fa, fa + .7)) : 0;
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {edges.map((e, i) => { const a = N[e.a], b = N[e.b]; if (!a || !b) return null; const at = A(c, e.at, Math.max(A(c, a.at), A(c, b.at)) + .2); const k = eo(seg(t, at, at + .7)); if (k <= 0) return null;
        const x2 = lerp(a.x, b.x, k), y2 = lerp(a.y, b.y, k); const col = TONE[e.tone] || BP.line2; const dim = focus && !(focus.ids || []).includes(e.a) && !(focus.ids || []).includes(e.b) ? 1 - .7 * fk : 1;
        return <g key={i} opacity={dim}><line x1={a.x} y1={a.y} x2={x2} y2={y2} stroke={col} strokeWidth={e.tone ? 3 : 2.2} strokeDasharray={e.dash ? '8 8' : undefined}/>
          {e.label && k > .9 && <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 16 + (e.ly || 0)} fill={BP.sub} fontFamily={BP.mono} fontSize={26} textAnchor="middle" opacity={seg(t, at + .5, at + .9)}>{e.label}</text>}</g>; })}
    </svg>
    {nodes.map((n, i) => { const at = A(c, n.at); if (t < at) return null; const k = eo5(seg(t, at, at + .55)); const r = n.big ? 70 : 54; const col = TONE[n.tone];
      const dim = focus && !(focus.ids || []).includes(n.id) ? 1 - .7 * fk : 1; const lift = focus && (focus.ids || []).includes(n.id) ? 1 + .06 * fk : 1;
      // no photo and no official logo: the name on a plain card (no stand-in icon)
      if (!n.photo && !(n.logo && BRAND[n.logo])) return <div key={i} style={{position: 'absolute', left: n.x - 260, top: n.y - 60, width: 520, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.4) * dim, transform: `scale(${(.7 + .3 * k) * lift})`}}>
        <div style={{padding: '16px 28px', borderRadius: 10, background: BP.p2, border: `3px solid ${col || BP.line2}`, boxShadow: col ? `0 0 0 6px ${col}22, 0 10px 30px rgba(0,0,0,.5)` : '0 10px 30px rgba(0,0,0,.5)', textAlign: 'center', maxWidth: 480}}>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: n.big ? 40 : 32, color: BP.text, lineHeight: 1.15}}>{n.label}</div>
          {n.sub && <div style={{marginTop: 6, fontFamily: BP.mono, fontSize: 22, color: BP.dim}}>{n.sub}</div>}
        </div></div>;
      return <div key={i} style={{position: 'absolute', left: n.x - 210, top: n.y - r, width: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: clamp(k * 1.4) * dim, transform: `scale(${(.7 + .3 * k) * lift})`}}>
        <div style={{width: r * 2, height: r * 2, borderRadius: '50%', background: BP.p2, border: `3px solid ${col || BP.line2}`, boxShadow: col ? `0 0 0 6px ${col}22, 0 10px 30px rgba(0,0,0,.5)` : '0 10px 30px rgba(0,0,0,.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>{n.photo ? <Img src={staticFile(`a/photos/${n.photo}.jpg`)} style={{width: r * 2, height: r * 2, objectFit: 'cover', objectPosition: n.pos || '50% 20%'}}/> : n.logo && BRAND[n.logo] ? <svg width={r * 1.06} height={r * 1.06} viewBox="0 0 24 24"><path d={BRAND[n.logo]} fill="#fff"/></svg> : <Icon n={n.icon || 'cube'} s={r * .9} c={col || BP.sub}/>}</div>
        <div style={{marginTop: 16, fontFamily: F, fontWeight: 600, fontSize: n.big ? 42 : 34, color: BP.text, textAlign: 'center', lineHeight: 1.15, textShadow: '0 2px 10px rgba(0,0,0,.9)'}}>{n.label}</div>
        {n.sub && <div style={{marginTop: 6, fontFamily: BP.mono, fontSize: 24, color: BP.dim, textAlign: 'center'}}>{n.sub}</div>}
      </div>; })}
  </AbsoluteFill>; };

// ---- obj: an object card. type, icon, title, rows [{k, v, at, tone, mono}], chip {text, tone, at}
const Obj = ({t, c, at, type, icon = 'cube', title, rows = [], chip, w = 1240, dx = 0, dy = 0}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k = eo5(seg(t, a0, a0 + .6));
  const ca = chip ? A(c, chip.at, a0 + .8) : 0;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: w, transform: `translate(${dx}px, ${dy + (1 - k) * 30}px)`, opacity: clamp(k * 1.5), background: BP.p1, border: `1px solid ${BP.line}`, borderRadius: 10, boxShadow: '0 30px 80px rgba(0,0,0,.6)', overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '20px 36px', background: BP.p2, borderBottom: `1px solid ${BP.line}`}}>
        <Icon n={icon} s={32} c={BP.blue}/><div style={{fontFamily: F, fontSize: 30, color: BP.sub}}>{type}</div>
        {chip && t >= ca && <div style={{marginLeft: 'auto', padding: '8px 18px', borderRadius: 5, background: (TONE[chip.tone] || BP.blue) + '33', color: TONE[chip.tone] || BP.blue, fontFamily: F, fontWeight: 600, fontSize: 28,
          transform: `scale(${.85 + .15 * eo5(seg(t, ca, ca + .4))})`, opacity: seg(t, ca, ca + .3)}}>{chip.text}</div>}
      </div>
      <div style={{padding: '30px 36px 14px', fontFamily: F, fontWeight: 600, fontSize: 56, color: BP.text, lineHeight: 1.12}}>{title}</div>
      <div style={{padding: '8px 36px 32px'}}>
        {rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i * .25); const rk = eo5(seg(t, ra, ra + .45)); const flash = 1 - seg(t, ra + .2, ra + 1.4);
          return <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 30, padding: '17px 14px', borderTop: `1px solid ${BP.line}`, opacity: t < ra ? .0 : clamp(rk * 1.4), background: `rgba(76,144,240,${.14 * flash * (t >= ra ? 1 : 0)})`}}>
            <div style={{width: 400, flexShrink: 0, fontFamily: F, fontSize: 31, color: BP.dim}}>{r.k}</div>
            <div style={{fontFamily: r.mono ? BP.mono : F, fontWeight: r.mono ? 500 : 500, fontSize: r.mono ? 36 : 38, color: TONE[r.tone] || BP.text}}>{r.v}</div></div>; })}
      </div>
    </div></AbsoluteFill>; };

// ---- aip: a prompt typed into a box, then the reply. q, at, typeDur, a (reply lines), ansAt, steps [{text, at}] (small action rows), w
const Aip = ({t, c, q, at, typeDur = 2.2, a = [], ansAt, steps = [], w = 1180, who = 'You'}) => { const a0 = A(c, at, .2); if (t < a0 - .5) return null; const k = eo5(seg(t, a0 - .5, a0));
  const n = Math.floor(clamp((t - a0) / typeDur) * plain(q).length); const typed = plain(q).slice(0, n); const done = t > a0 + typeDur; const aa = A(c, ansAt, a0 + typeDur + .6);
  const cur = !done && Math.floor(t * 2.4) % 2 === 0;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: w, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, background: BP.p1, border: `1px solid ${BP.line}`, borderRadius: 12, boxShadow: '0 30px 90px rgba(0,0,0,.6)', padding: 30}}>
      <div style={{display: 'flex', gap: 18, alignItems: 'flex-start'}}>
        <div style={{width: 46, height: 46, borderRadius: 8, background: BP.p3, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Icon n="person" s={24} c={BP.sub}/></div>
        <div style={{fontFamily: F, fontSize: 34, color: BP.text, lineHeight: 1.3, paddingTop: 4}}>{done ? rich(q) : typed}<span style={{display: 'inline-block', width: 3, height: 34, marginLeft: 4, verticalAlign: -6, background: cur ? BP.blue : 'transparent'}}/></div>
      </div>
      {steps.map((s, i) => { const sa = A(c, s.at, aa - .4 + i * .3); if (t < sa) return null; const sk = eo5(seg(t, sa, sa + .35));
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 16, marginLeft: 64, opacity: sk, fontFamily: BP.mono, fontSize: 21, color: BP.dim}}>
          <Icon n={t > sa + .7 ? 'tick-circle' : 'predictive-analysis'} s={20} c={t > sa + .7 ? BP.green : BP.blue}/>{s.text}</div>; })}
      {t >= aa && <div style={{display: 'flex', gap: 18, alignItems: 'flex-start', marginTop: 26, paddingTop: 24, borderTop: `1px solid ${BP.line}`}}>
        <div style={{width: 46, height: 46, borderRadius: 8, background: BP.blue2, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Icon n="chat" s={24} c="#fff"/></div>
        <div>{a.map((l, i) => { const la = aa + i * .45; return <div key={i} style={{fontFamily: F, fontSize: 31, color: BP.sub, lineHeight: 1.35, paddingTop: 4, opacity: eo5(seg(t, la, la + .4))}}>{rich(l)}</div>; })}</div></div>}
    </div></AbsoluteFill>; };

// ---- spark: points [{x: label, v, at, s: shown value}], line draws to each point at its time; one quantity only
const Spark = ({t, c, pts = [], at, unit = '', title, w = 1400, h = 520, y0, tone}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  const vs = pts.map(p => p.v); const lo = y0 ?? 0, hi = Math.max(...vs) * 1.08; const X = i => 80 + (w - 160) * (pts.length > 1 ? i / (pts.length - 1) : .5); const Y = v => h - 60 - (h - 120) * (v - lo) / (hi - lo);
  const ats = pts.map((p, i) => A(c, p.at, a0 + .4 + i * .5)); let d = '';
  pts.forEach((p, i) => { if (t < ats[i] - .6 && i > 0) return; if (i === 0) { d = `M${X(0)},${Y(p.v)}`; return; } const kk = eo(seg(t, ats[i] - .6, ats[i])); const px = lerp(X(i - 1), X(i), kk), py = lerp(Y(pts[i - 1].v), Y(p.v), kk); d += ` L${px},${py}`; });
  const col = TONE[tone] || BP.blue;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}>
    {title && <div style={{fontFamily: F, fontSize: 36, color: BP.sub, marginBottom: 22}}>{title}</div>}
    <svg width={w} height={h} style={{overflow: 'visible'}}>
      <line x1={60} y1={h - 60} x2={w - 60} y2={h - 60} stroke={BP.line} strokeWidth={2}/>
      <path d={d} fill="none" stroke={col} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"/>
      {pts.map((p, i) => { if (t < ats[i]) return null; const pk = eo5(seg(t, ats[i], ats[i] + .4));
        return <g key={i} opacity={pk}><circle cx={X(i)} cy={Y(p.v)} r={11} fill={BP.bg} stroke={col} strokeWidth={5}/>
          <text x={X(i)} y={Y(p.v) - 36} fill={BP.text} fontFamily={F} fontWeight={600} fontSize={54} textAnchor="middle">{p.s}</text>
          <text x={X(i)} y={h - 18} fill={BP.sub} fontFamily={BP.mono} fontSize={30} textAnchor="middle">{p.x}</text></g>; })}
    </svg></AbsoluteFill>; };

// ---- plogo: the official mark (Simple Icons path, given in props) and the name under it
const PLogo = ({t, c, at, d, name = 'Palantir', sub, s = 230}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k = eo5(seg(t, a0, a0 + 1.1));
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
    <svg width={s} height={s} viewBox="0 0 24 24" style={{opacity: k, transform: `scale(${.9 + .1 * k})`}}><path d={d} fill={BP.text}/></svg>
    <div style={{marginTop: 40, fontFamily: F, fontWeight: 500, fontSize: 92, color: BP.text, opacity: seg(t, a0 + .4, a0 + 1.2), transform: `translateY(${(1 - eo5(seg(t, a0 + .4, a0 + 1.2))) * 20}px)`}}>{name}</div>
    {sub && <div style={{marginTop: 18, fontFamily: F, fontSize: 36, color: BP.sub, opacity: seg(t, a0 + 1, a0 + 1.6)}}>{sub}</div>}
  </AbsoluteFill>; };

export const PLK = {graph: Graph, obj: Obj, aip: Aip, spark: Spark, plogo: PLogo};
