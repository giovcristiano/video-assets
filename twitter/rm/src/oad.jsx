// Devices only a film about OpenAI would have: original designs in the language of ChatGPT's own dark interface (its near-black greys,
// rounded cards, initials avatars, its green). Nothing here copies an OpenAI screen; the logo is the official mark (Simple Icons, CC0), drawn as given.
//   graph   the structure: who controls whom, who invested, who left. Nodes are initials or simple glyphs, links drawn in as they are named
//   obj     a card: one thing, its type and its properties, filled in row by row
//   seats   the board: a row of people (initials, name, role); a seat empties when its person goes, new seats arrive
//   days    a run of days, lit one by one, with what happened on each
//   spark   one quantity over a few dates: a single line that draws itself, the values set at the points
//   plogo   the OpenAI mark and name
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
import BRAND from './brandlogos.json';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
export const BP = {bg: '#080a0d', p1: '#14181d', p2: '#1b2027', p3: '#242b34', line: '#2f3742', line2: '#4a5564', text: '#ececec', sub: '#b4b4b4', dim: '#8e8e8e', blue: '#1d9bf0', blue2: '#1a8cd8',
  green: '#22c58b', red: '#f0506e', gold: '#4fc3c8', gov: '#6aa2ff', mono: 'DM Mono'};
const F = TH.font;
// a few plain glyphs drawn for this film (20x20)
const G = {person: ['M10 2.8a3.7 3.7 0 1 1 0 7.4a3.7 3.7 0 1 1 0-7.4Z', 'M2.8 18.2c0-4.3 3.3-6.9 7.2-6.9s7.2 2.6 7.2 6.9Z'],
  building: ['M4 2h12v16h-4.6v-3.8H8.6V18H4ZM6.2 4.3v2.4h2.4V4.3Zm5.2 0v2.4h2.4V4.3ZM6.2 8.6V11h2.4V8.6Zm5.2 0V11h2.4V8.6Z'],
  chip: ['M5 5h10v10H5Zm2.6 2.6v4.8h4.8V7.6Z', 'M7 2.5h1.4V5H7Zm4.6 0H13V5h-1.4ZM7 15h1.4v2.5H7Zm4.6 0H13v2.5h-1.4ZM2.5 7H5v1.4H2.5Zm0 4.6H5V13H2.5ZM15 7h2.5v1.4H15Zm0 4.6h2.5V13H15Z'],
  doc: ['M5 2h7l3 3v13H5Zm2 6v1.3h6V8Zm0 3v1.3h6V11Zm0 3v1.3h4V14Z'],
  scale: ['M9.3 2h1.4v14H14v2H6v-2h3.3Z', 'M3 5.8h14V7H3Z', 'M1.8 12.3L4.4 7l2.6 5.3a2.6 2.1 0 0 1-5.2 0Zm11.2 0L15.6 7l2.6 5.3a2.6 2.1 0 0 1-5.2 0Z'],
  cloud: ['M6 15.5h9a3.2 3.2 0 0 0 .3-6.4a5.2 5.2 0 0 0-9.9-.9A3.7 3.7 0 0 0 6 15.5Z'],
  chat: ['M3 3.5h14v9.5H8.2L4.5 16.5V13H3Z'],
  shield: ['M10 2l7 3v5c0 4.1-3.1 7.1-7 8c-3.9-.9-7-3.9-7-8V5Z'],
  flag: ['M4 2h1.5v16H4Zm1.5 1H16l-2.6 3.5L16 10H5.5Z'],
  coin: ['M10 2.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 1 1 0-15Zm.7 3h-1.4v1.1C7.9 6.9 7 7.8 7 9c0 1.5 1.3 2 2.7 2.4c1 .3 1.5.5 1.5 1.1c0 .5-.5.9-1.3.9c-.9 0-1.5-.4-1.7-1.1l-1.4.4c.3 1.1 1.1 1.8 2.5 2v1.1h1.4v-1.1c1.4-.3 2.2-1.2 2.2-2.4c0-1.6-1.3-2.1-2.7-2.5c-.9-.3-1.5-.5-1.5-1c0-.5.4-.8 1.1-.8s1.2.3 1.4.9l1.4-.4c-.3-.9-1-1.6-2-1.8Z']};
export const Icon = ({n, s = 20, c = BP.sub}) => <svg width={s} height={s} viewBox="0 0 20 20" style={{display: 'block'}}>{(G[n] || G.chat).map((d, i) => <path key={i} d={d} fill={c} fillRule="evenodd"/>)}</svg>;
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, gold: BP.gold, dim: BP.dim, gov: BP.gov};
const initials = s => String(s).replace(/[^A-Za-z' .-]/g, '').split(/[\s.-]+/).filter(w => w && /[A-Z]/.test(w[0])).slice(0, 2).map(w => w[0]).join('') || String(s)[0];
const Avatar = ({name, init, r = 54, col, icon, photo, pos, logo}) => !photo && !icon && !(logo && BRAND[logo]) ? <div style={{height: r - 34}}/> : <div style={{width: r * 2, height: r * 2, borderRadius: '50%', background: col ? col + '26' : BP.p3, border: `2px solid ${col || BP.line2}`,
  display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.5)', overflow: 'hidden'}}>
  {photo ? <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: r * 2, height: r * 2, objectFit: 'cover', objectPosition: pos || '50% 20%'}}/> : logo && BRAND[logo] ? <svg width={r * 1.06} height={r * 1.06} viewBox="0 0 24 24"><path d={BRAND[logo]} fill="#fff"/></svg> : icon ? <Icon n={icon} s={r * .9} c={col || BP.sub}/> : <div style={{fontFamily: F, fontWeight: 600, fontSize: r * .74, color: col || BP.text, letterSpacing: '-.02em'}}>{init || initials(name)}</div>}</div>;

// ---- graph: nodes [{id, label, sub, x, y, at, icon | init, tone, big}], edges [{a, b, at, label, tone, dash}]; x/y in px of a 1920x1080 frame
const Graph = ({t, c, nodes = [], edges = [], focus}) => { const N = Object.fromEntries(nodes.map(n => [n.id, n]));
  const fa = focus ? A(c, focus.at) : null; const fk = fa != null ? eo5(seg(t, fa, fa + .7)) : 0;
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {edges.map((e, i) => { const a = N[e.a], b = N[e.b]; if (!a || !b) return null; const at = A(c, e.at, Math.max(A(c, a.at), A(c, b.at)) + .2); const k = eo(seg(t, at, at + .7)); if (k <= 0) return null;
        const x2 = lerp(a.x, b.x, k), y2 = lerp(a.y, b.y, k); const col = TONE[e.tone] || BP.line2; const dim = focus && !(focus.ids || []).includes(e.a) && !(focus.ids || []).includes(e.b) ? 1 - .7 * fk : 1;
        return <g key={i} opacity={dim}><line x1={a.x} y1={a.y} x2={x2} y2={y2} stroke={col} strokeWidth={e.tone ? 3.5 : 2.5} strokeDasharray={e.dash ? '9 9' : undefined} strokeLinecap="round"/>
          {e.label && k > .9 && <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 18} fill={BP.sub} fontFamily={BP.mono} fontSize={26} textAnchor="middle" opacity={seg(t, at + .5, at + .9)}>{e.label}</text>}</g>; })}
    </svg>
    {nodes.map((n, i) => { const at = A(c, n.at); if (t < at) return null; const k = eo5(seg(t, at, at + .55)); const r = n.big ? 70 : 54; const col = TONE[n.tone];
      const dim = focus && !(focus.ids || []).includes(n.id) ? 1 - .7 * fk : 1; const lift = focus && (focus.ids || []).includes(n.id) ? 1 + .06 * fk : 1;
      const gone = n.gone != null ? eo5(seg(t, A(c, n.gone), A(c, n.gone) + .6)) : 0;
      return <div key={i} style={{position: 'absolute', left: n.x - 220, top: n.y - r, width: 440, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: clamp(k * 1.4) * dim * (1 - .72 * gone), transform: `scale(${(.7 + .3 * k) * lift * (1 - .08 * gone)})`, filter: gone ? `grayscale(${gone})` : 'none'}}>
        <Avatar name={n.label} init={n.init} r={n.photo ? r * 1.35 : r} col={col} icon={n.icon} photo={n.photo} pos={n.pos} logo={n.logo}/>
        {(!n.photo && !n.icon && !(n.logo && BRAND[n.logo])) ? <div style={{background: BP.p2, border: `2px solid ${col || BP.line2}`, borderRadius: 14, padding: '16px 30px 18px', boxShadow: '0 14px 40px rgba(0,0,0,.55)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: n.big ? 42 : 34, color: BP.text, textAlign: 'center', lineHeight: 1.15, textDecoration: gone > .5 ? 'line-through' : 'none'}}>{n.label}</div>
          {n.sub && <div style={{marginTop: 6, fontFamily: BP.mono, fontSize: 22, color: BP.dim, textAlign: 'center'}}>{n.sub}</div>}</div> : <>
        <div style={{marginTop: 16, fontFamily: F, fontWeight: 600, fontSize: n.big ? 42 : 34, color: BP.text, textAlign: 'center', lineHeight: 1.15, textShadow: '0 2px 10px rgba(0,0,0,.9)', textDecoration: gone > .5 ? 'line-through' : 'none'}}>{n.label}</div>
        {n.sub && <div style={{marginTop: 6, fontFamily: BP.mono, fontSize: 24, color: BP.dim, textAlign: 'center'}}>{n.sub}</div>}</>}
      </div>; })}
  </AbsoluteFill>; };

// ---- obj: a card. type, icon, title, rows [{k, v, at, tone, mono}], chip {text, tone, at}
const Obj = ({t, c, at, type, icon = 'doc', title, rows = [], chip, w = 1240, dx = 0, dy = 0, foot}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k = eo5(seg(t, a0, a0 + .6));
  const ca = chip ? A(c, chip.at, a0 + .8) : 0;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: w, transform: `translate(${dx}px, ${dy + (1 - k) * 30}px)`, opacity: clamp(k * 1.5), background: BP.p1, border: `1px solid ${BP.line}`, borderRadius: 22, boxShadow: '0 30px 80px rgba(0,0,0,.6)', overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '22px 38px 6px'}}>
        <Icon n={icon} s={30} c={BP.blue}/><div style={{fontFamily: F, fontSize: 30, color: BP.sub}}>{type}</div>
        {chip && t >= ca && <div style={{marginLeft: 'auto', padding: '8px 20px', borderRadius: 999, background: (TONE[chip.tone] || BP.blue) + '2e', color: TONE[chip.tone] || BP.blue, fontFamily: F, fontWeight: 600, fontSize: 28,
          transform: `scale(${.85 + .15 * eo5(seg(t, ca, ca + .4))})`, opacity: seg(t, ca, ca + .3)}}>{chip.text}</div>}
      </div>
      <div style={{padding: '14px 38px 16px', fontFamily: F, fontWeight: 600, fontSize: 56, color: BP.text, lineHeight: 1.12, letterSpacing: '-.01em'}}>{title}</div>
      <div style={{padding: '4px 26px 28px'}}>
        {rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i * .25); const rk = eo5(seg(t, ra, ra + .45)); const flash = 1 - seg(t, ra + .2, ra + 1.4);
          return <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 30, padding: '17px 12px', borderTop: `1px solid ${BP.line}`, borderRadius: 10, opacity: t < ra ? 0 : clamp(rk * 1.4), background: `rgba(29,155,240,${.13 * flash * (t >= ra ? 1 : 0)})`}}>
            <div style={{width: 400, flexShrink: 0, fontFamily: F, fontSize: 31, color: BP.dim}}>{r.k}</div>
            <div style={{fontFamily: r.mono ? BP.mono : F, fontWeight: 500, fontSize: r.mono ? 36 : 38, color: TONE[r.tone] || BP.text}}>{r.v}</div></div>; })}
        {foot && <div style={{padding: '14px 12px 0', borderTop: `1px solid ${BP.line}`, fontFamily: F, fontSize: 24, color: BP.dim, opacity: seg(t, a0 + .8, a0 + 1.3)}}>{foot}</div>}
      </div>
    </div></AbsoluteFill>; };

// ---- seats: title, items [{name, role, at, gone, tone, init}]; a seat whose person goes greys out and its name is struck through
const Seats = ({t, c, at, title, items = [], w = 1700}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const n = Math.max(1, items.length); const cw = Math.min(330, (w - 40 * (n - 1)) / n);
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}>
    {title && <div style={{fontFamily: F, fontSize: 34, color: BP.sub, marginBottom: 46}}>{title}</div>}
    <div style={{display: 'flex', gap: 40, alignItems: 'flex-start'}}>
      {items.map((p, i) => { const pa = A(c, p.at, a0 + .3 + i * .25); const pk = eo5(seg(t, pa, pa + .5)); const g = p.gone != null ? eo5(seg(t, A(c, p.gone), A(c, p.gone) + .6)) : 0; const col = TONE[p.tone];
        return <div key={i} style={{width: cw, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < pa ? .0 : clamp(pk * 1.4) * (1 - .7 * g), transform: `translateY(${(1 - pk) * 26 + g * 14}px)`, filter: g ? `grayscale(${g})` : 'none'}}>
          <Avatar name={p.name} init={p.init} r={62} col={col}/>
          <div style={{marginTop: 18, fontFamily: F, fontWeight: 600, fontSize: 32, color: BP.text, textAlign: 'center', lineHeight: 1.15, position: 'relative'}}>{p.name}
            {g > 0 && <div style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 3, background: BP.red, transformOrigin: 'left', transform: `scaleX(${g})`}}/>}</div>
          {p.role && <div style={{marginTop: 8, fontFamily: F, fontSize: 23, color: BP.dim, textAlign: 'center', lineHeight: 1.25}}>{p.role}</div>}
        </div>; })}
    </div></AbsoluteFill>; };

// ---- days: month, items [{d: 'Fri', n: '17', ev: 'what happened', at}]; each day lights as it is reached, the last lit day is the current one
const Days = ({t, c, at, month, items = []}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const ats = items.map((d, i) => A(c, d.at, a0 + .4 + i * .5));
  let cur = -1; ats.forEach((a, i) => { if (t >= a) cur = i; });
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}>
    {month && <div style={{fontFamily: F, fontSize: 34, color: BP.sub, marginBottom: 40}}>{month}</div>}
    <div style={{display: 'flex', gap: 26}}>
      {items.map((d, i) => { const lit = t >= ats[i]; const lk = eo5(seg(t, ats[i], ats[i] + .45)); const now = i === cur;
        return <div key={i} style={{width: 270, borderRadius: 24, padding: '26px 18px 24px', background: now ? 'rgba(29,155,240,.16)' : BP.p1, border: `2px solid ${now ? BP.blue : lit ? BP.line2 : BP.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center',
          transform: `translateY(${now ? -10 * lk : 0}px)`, boxShadow: now ? '0 20px 60px rgba(29,155,240,.18)' : '0 16px 40px rgba(0,0,0,.4)'}}>
          <div style={{fontFamily: F, fontSize: 30, color: lit ? BP.sub : BP.dim}}>{d.d}</div>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: 96, lineHeight: 1.05, color: lit ? BP.text : BP.line2}}>{d.n}</div>
          <div style={{marginTop: 10, minHeight: 64, fontFamily: F, fontSize: 25, lineHeight: 1.25, color: now ? BP.text : BP.sub, textAlign: 'center', opacity: lit ? lk : 0}}>{d.ev}</div>
        </div>; })}
    </div></AbsoluteFill>; };

// ---- spark: points [{x: label, v, at, s: shown value}], line draws to each point at its time; one quantity only
const Spark = ({t, c, pts = [], at, unit = '', title, w = 1400, h = 520, y0, tone, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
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
          <text x={X(i)} y={Y(p.v) - 36} fill={p.dim ? BP.sub : BP.text} fontFamily={F} fontWeight={600} fontSize={52} textAnchor="middle">{p.s}</text>
          <text x={X(i)} y={h - 18} fill={BP.sub} fontFamily={BP.mono} fontSize={28} textAnchor="middle">{p.x}</text></g>; })}
    </svg>
    {note && <div style={{fontFamily: F, fontSize: 26, color: BP.dim, marginTop: 18, opacity: seg(t, a0 + 1, a0 + 1.6)}}>{note}</div>}</AbsoluteFill>; };

// ---- plogo: the official mark (Simple Icons path, given in props) and the name under it
const PLogo = ({t, c, at, d, name = 'WeWork', sub, s = 230}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k = eo5(seg(t, a0, a0 + 1.1));
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
    <svg width={s} height={s} viewBox="0 0 24 24" style={{opacity: k, transform: `scale(${.9 + .1 * k}) rotate(${(1 - k) * -40}deg)`}}><path d={d} fill={BP.text}/></svg>
    <div style={{marginTop: 40, fontFamily: F, fontWeight: 500, fontSize: 92, color: BP.text, letterSpacing: '-.02em', opacity: seg(t, a0 + .4, a0 + 1.2), transform: `translateY(${(1 - eo5(seg(t, a0 + .4, a0 + 1.2))) * 20}px)`}}>{name}</div>
    {sub && <div style={{marginTop: 18, fontFamily: F, fontSize: 36, color: BP.sub, opacity: seg(t, a0 + 1, a0 + 1.6)}}>{sub}</div>}
  </AbsoluteFill>; };

export const PLK = {graph: Graph, obj: Obj, seats: Seats, days: Days, spark: Spark, plogo: PLogo};
