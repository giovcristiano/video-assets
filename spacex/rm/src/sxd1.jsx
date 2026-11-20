// SpaceX devices 1: vehicles and flight. Original line drawings (never traced from a photograph), flight profiles, the tower catch.
import React from 'react';
import {clamp, seg, eo, eo5, eio, ei, lerp, hexA, rnd, q2, clock} from './lib.jsx';
import {SX, T, Mono, fadeIn, fadeUp, Brackets, Dial} from './sxkit.jsx';

// ---- vehicles, drawn in a unit box 100 wide x H tall (nose up), stroke only so they read as engineering drawings
const ogive = (x0, x1, y0, y1) => `M${x0},${y1} C${x0},${lerp(y1, y0, .55)} ${lerp(x0, (x0 + x1) / 2, .55)},${y0} ${(x0 + x1) / 2},${y0} C${lerp(x1, (x0 + x1) / 2, .55)},${y0} ${x1},${lerp(y1, y0, .55)} ${x1},${y1}`;
export const VEH = {
  // [aspect (height / width of the body), draw(H) -> svg children in a box 100 x H]
  falcon1: {m: 21.3, a: 12.5, d: (H, p) => <g {...p}><path d={ogive(36, 64, 0, H * .09)}/><rect x={36} y={H * .09} width={28} height={H * .22}/><rect x={32} y={H * .31} width={36} height={H * .64}/><path d={`M40,${H * .95} L34,${H} L66,${H} L60,${H * .95}`}/></g>},
  falcon9: {m: 70, a: 19, d: (H, p) => <g {...p}><path d={ogive(27, 73, 0, H * .06)}/><rect x={27} y={H * .06} width={46} height={H * .12}/><path d={`M27,${H * .18} L34,${H * .21} L66,${H * .21} L73,${H * .18}`}/><rect x={34} y={H * .21} width={32} height={H * .16}/><rect x={34} y={H * .37} width={32} height={H * .035}/>
      <rect x={34} y={H * .405} width={32} height={H * .555}/><path d={`M34,${H * .87} L22,${H * .985} M66,${H * .87} L78,${H * .985}`}/><path d={`M30,${H * .42} h4 M66,${H * .42} h4`}/><path d={`M37,${H * .96} L35,${H} L65,${H} L63,${H * .96}`}/></g>},
  heavy: {m: 70, a: 6.6, d: (H, p) => <g {...p}>{[0, 1, 2].map(i => { const x = 18 + i * 22, top = i === 1 ? 0 : H * .26; return <g key={i}>
      {i === 1 ? <><path d={ogive(x - 3.5, x + 23.5, 0, H * .06)}/><rect x={x - 3.5} y={H * .06} width={27} height={H * .12}/><path d={`M${x - 3.5},${H * .18} L${x},${H * .21} L${x + 20},${H * .21} L${x + 23.5},${H * .18}`}/></> : <path d={ogive(x, x + 20, top, top + H * .05)}/>}
      <rect x={x} y={i === 1 ? H * .21 : top + H * .05} width={20} height={i === 1 ? H * .75 : H * .96 - top - H * .05}/><path d={`M${x + 3},${H * .96} L${x + 2},${H} L${x + 18},${H} L${x + 17},${H * .96}`}/></g>; })}</g>},
  starship: {m: 122, a: 13.5, d: (H, p) => <g {...p}><path d={ogive(28, 72, 0, H * .13)}/><rect x={28} y={H * .13} width={44} height={H * .27}/><path d={`M28,${H * .07} L18,${H * .13} L18,${H * .17} L28,${H * .16} M72,${H * .07} L82,${H * .13} L82,${H * .17} L72,${H * .16}`}/>
      <path d={`M28,${H * .31} L15,${H * .34} L15,${H * .4} L28,${H * .4} M72,${H * .31} L85,${H * .34} L85,${H * .4} L72,${H * .4}`}/><rect x={28} y={H * .4} width={44} height={H * .025}/><rect x={28} y={H * .425} width={44} height={H * .555}/>
      <path d={`M28,${H * .435} h-9 v${H * .02} h9 M72,${H * .435} h9 v${H * .02} h-9`}/><path d={`M30,${H * .98} L29,${H} L71,${H} L70,${H * .98}`}/></g>},
  ship: {m: 50, a: 5.6, d: (H, p) => <g {...p}><path d={ogive(28, 72, 0, H * .32)}/><rect x={28} y={H * .32} width={44} height={H * .66}/><path d={`M28,${H * .17} L18,${H * .32} L18,${H * .42} L28,${H * .4} M72,${H * .17} L82,${H * .32} L82,${H * .42} L72,${H * .4}`}/>
      <path d={`M28,${H * .76} L14,${H * .84} L14,${H * .98} L28,${H * .98} M72,${H * .76} L86,${H * .84} L86,${H * .98} L72,${H * .98}`}/><path d={`M31,${H * .98} L30,${H} L70,${H} L69,${H * .98}`}/></g>},
  booster: {m: 71, a: 7.9, d: (H, p) => <g {...p}><rect x={28} y={H * .0} width={44} height={H * .04}/><rect x={28} y={H * .04} width={44} height={H * .93}/><path d={`M28,${H * .05} h-10 v${H * .04} h10 M72,${H * .05} h10 v${H * .04} h-10`}/><path d={`M30,${H * .97} L29,${H} L71,${H} L70,${H * .97}`}/></g>},
  dragon: {m: 8.1, a: 2.2, d: (H, p) => <g {...p}><path d={`M40,0 L60,0 L82,${H * .52} L18,${H * .52} Z`}/><rect x={20} y={H * .52} width={60} height={H * .48}/><path d={`M20,${H * .6} L4,${H * .66} L4,${H * .94} L20,${H * .9} M80,${H * .6} L96,${H * .66} L96,${H * .94} L80,${H * .9}`}/></g>},
};
// a vehicle at pixel height h; w follows from its aspect. flame = length of the exhaust in body widths (0 = off)
// (fourth pass) solid, shaded bodies instead of wireframes: white for Falcon and Dragon, steel for Starship. A dashed outline is kept only for a rocket that does not exist yet.
const STEEL = new Set(['starship', 'ship', 'booster']);
export const Vehicle = ({kind = 'falcon9', h = 400, c = '#fff', fill = '#0b0b0c', sw = 2.2, flame = 0, t = 0, style, dash}) => { const V = VEH[kind]; const w = h / V.a * (100 / (kind === 'heavy' ? 66 : kind === 'dragon' ? 92 : 46)); const H = 100 * h / w;
  const plain = c === '#fff' || c === SX.text || c === SX.sub || c === SX.ice || c === SX.dim; const gid = `vg-${kind}-${STEEL.has(kind) ? 's' : 'w'}`; const dimmed = c === SX.sub || c === SX.dim;
  const solid = !dash && !fill;
  return <svg width={w} height={h * (1 + (flame > 0 ? .5 : 0))} viewBox={`0 0 100 ${H * (1 + (flame > 0 ? .5 : 0))}`} style={{display: 'block', overflow: 'visible', ...style}}>
    <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">{STEEL.has(kind)
      ? <><stop offset="0%" stopColor="#4c5661"/><stop offset="30%" stopColor="#dfe5eb"/><stop offset="55%" stopColor="#aab4be"/><stop offset="100%" stopColor="#4a535d"/></>
      : <><stop offset="0%" stopColor="#8e98a3"/><stop offset="32%" stopColor="#ffffff"/><stop offset="62%" stopColor="#e3e8ed"/><stop offset="100%" stopColor="#7c8691"/></>}</linearGradient></defs>
    {flame > 0 && <path d={`M${kind === 'heavy' ? 20 : 34},${H} Q50,${H + H * .34 * flame * (1 + .08 * Math.sin(t * 31))} ${kind === 'heavy' ? 80 : 66},${H} Z`} fill={SX.flame} opacity={.92}/>}
    {flame > 0 && <path d={`M42,${H} Q50,${H + H * .17 * flame * (1 + .1 * Math.sin(t * 43 + 1))} 58,${H} Z`} fill="#fff" opacity={.9}/>}
    <g opacity={solid && dimmed ? .62 : 1}>{V.d(H, solid ? {fill: `url(#${gid})`, stroke: plain ? '#0b1016' : c, strokeWidth: (plain ? 1.5 : 3) * 100 / w, strokeLinejoin: 'round', strokeLinecap: 'round'}
      : {fill: fill || 'none', stroke: c, strokeWidth: sw * 100 / w, strokeLinejoin: 'round', strokeLinecap: 'round', strokeDasharray: dash})}</g></svg>; };
export const vw = (kind, h) => h / VEH[kind].a * (100 / (kind === 'heavy' ? 66 : kind === 'dragon' ? 92 : 46));

// ---- line-up to scale with dimension lines, the way a general-arrangement drawing shows it. items: [{kind, name, at, note, hi}] ; px = pixels per metre
export const Lineup = ({t, items, px = 5, base = 620, gap = 70, c = SX.ice}) => { let x = 0;
  return <div style={{position: 'relative', height: base + 110}}>
    <div style={{position: 'absolute', left: -30, top: base, width: items.reduce((a, it) => a + vw(it.kind, VEH[it.kind].m * px) + gap + 70, 0), height: 2, background: hexA('#ffffff', .35), ...fadeIn(t, 0, .4)}}/>
    {items.map((it, i) => { const h = VEH[it.kind].m * px, w = vw(it.kind, h); const X = x; x += w + gap + 70; const k = eo5(seg(t, it.at, it.at + .7)); if (t < it.at) return null;
      return <div key={i} style={{position: 'absolute', left: X, top: base - h, opacity: clamp(k * 1.6)}}>
        <div style={{clipPath: `inset(${(1 - k) * 100}% 0 0 0)`}}><Vehicle kind={it.kind} h={h} c={it.hi ? '#fff' : SX.sub} sw={it.hi ? 2.6 : 2}/></div>
        <div style={{position: 'absolute', left: w + 16, top: 0, height: h * k, borderLeft: `1.5px solid ${c}`, opacity: .8}}><div style={{position: 'absolute', left: -7, top: 0, width: 13, height: 1.5, background: c}}/><div style={{position: 'absolute', left: -7, bottom: 0, width: 13, height: 1.5, background: c}}/></div>
        <div style={{position: 'absolute', left: w + 30, top: h / 2 - 20, ...fadeIn(t, it.at + .4, .4)}}><Mono s={24} c={c} w={700}>{it.m || VEH[it.kind].m} m</Mono></div>
        <div style={{position: 'absolute', left: -40, top: h + 22, width: w + 80, textAlign: 'center', ...fadeIn(t, it.at + .3, .4)}}><T s={24} w={700} up c={it.hi ? '#fff' : SX.sub} ls={3}>{it.name}</T>{it.note && <T s={20} c={SX.dim} style={{marginTop: 4}}>{it.note}</T>}</div></div>; })}</div>; };

// ---- flight profile: a path through events. pts in a w x h box (origin bottom-left, y up). ev: [{u, at, label, sub, c, side}] ; go = [at, until]; fail = {u, at} stops the vehicle with a cross
export const Profile = ({t, w = 1200, h = 520, pts, ev = [], go, fail, back, veh = 'falcon9', vh = 70, ground = true, c = '#fff', label, clockAt, tminus, tfail, flame = .8}) => {
  const P = pts.map(([x, y]) => [x * w, h - y * h]); const at = u => { const n = P.length - 1; const f = clamp(u) * n; const i = Math.min(n - 1, Math.floor(f)); const k = f - i;
    const a = P[Math.max(0, i - 1)], b = P[i], cc = P[i + 1], d = P[Math.min(n, i + 2)]; const cr = (p0, p1, p2, p3) => .5 * ((2 * p1) + (-p0 + p2) * k + (2 * p0 - 5 * p1 + 4 * p2 - p3) * k * k + (-p0 + 3 * p1 - 3 * p2 + p3) * k * k * k); return [cr(a[0], b[0], cc[0], d[0]), cr(a[1], b[1], cc[1], d[1])]; };
  const N = 80; const umax = fail ? fail.u : 1; const u = go ? umax * eio(seg(t, go[0], go[1])) : umax; const path = Array.from({length: N + 1}, (_, i) => at(i / N));
  const seen = path.filter((_, i) => i / N <= u + .0001); const [vx, vy] = at(u); const [ax, ay] = at(Math.min(1, u + .01)); const rot = Math.atan2(ax - vx, -(ay - vy)) * 180 / Math.PI; const dead = fail && t >= fail.at;
  return <div style={{width: w, height: h + 60, position: 'relative'}}>
    <svg width={w} height={h + 60} style={{overflow: 'visible'}}>
      {ground && <line x1={-40} y1={h} x2={w + 40} y2={h} stroke={hexA('#ffffff', .45)} strokeWidth={4}/>}
      <polyline points={path.map(p => p.join(',')).join(' ')} fill="none" stroke={hexA('#ffffff', .22)} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round"/>
      {seen.length > 1 && <polyline points={seen.map(p => p.join(',')).join(' ')} fill="none" stroke={dead ? SX.red : c} strokeWidth={7} strokeLinecap="round"/>}
      {back && (() => { const B = back.pts.map(([x, y]) => [x * w, h - y * h]); const kb = eio(seg(t, back.at, back.at + (back.d || 2))); if (t < back.at) return null; const n = 50; const pp = Array.from({length: n + 1}, (_, i) => q2(B[0], B[1], B[2], i / n * kb));
        return <polyline points={pp.map(p => p.join(',')).join(' ')} fill="none" stroke={back.c || SX.green} strokeWidth={7} strokeLinecap="round"/>; })()}
      {ev.map((e, i) => { const [x, y] = at(e.u); const k = eo5(seg(t, e.at, e.at + .35)); if (t < e.at) return null; const col = e.c || '#fff';
        return <g key={i}><circle cx={x} cy={y} r={13 * k} fill={SX.bg} stroke={col} strokeWidth={5}/>{e.x && <path d={`M${x - 15},${y - 15} L${x + 15},${y + 15} M${x + 15},${y - 15} L${x - 15},${y + 15}`} stroke={SX.red} strokeWidth={5} strokeLinecap="round" opacity={k}/>}</g>; })}
    </svg>
    {!dead && go && t >= go[0] && <div style={{position: 'absolute', left: vx, top: vy, transform: `translate(-50%, -50%) rotate(${rot}deg)`}}><Vehicle kind={veh} h={vh} flame={u < umax - .002 ? flame : 0} t={t} sw={2.4}/></div>}
    {dead && <div style={{position: 'absolute', left: vx - 32, top: vy - 32, width: 64, height: 64, opacity: seg(t, fail.at, fail.at + .2)}}><svg width={64} height={64}><path d="M8,8 L56,56 M56,8 L8,56" stroke={SX.red} strokeWidth={7} strokeLinecap="round"/></svg></div>}
    {ev.map((e, i) => { if (!e.label || t < e.at) return null; const [x, y] = at(e.u); const left = e.side === 'left', below = e.side === 'below';
      return <div key={i} style={{position: 'absolute', left: left ? undefined : below ? x - 150 : x + 22, right: left ? w - x + 22 : undefined, top: below ? y + 22 : y - 22 + (e.dy || 0), width: below ? 300 : undefined, textAlign: left ? 'right' : below ? 'center' : 'left', ...fadeIn(t, e.at + .05, .3)}}>
        <T s={e.s || 26} w={700} up ls={3} c={e.c || '#fff'} style={{whiteSpace: 'nowrap'}}>{e.label}</T>{e.sub && <T s={(e.s || 26) * .8} c={SX.sub} style={{marginTop: 3, whiteSpace: 'nowrap'}}>{e.sub}</T>}</div>; })}
    {label && <div style={{position: 'absolute', left: 0, top: -54}}><Mono s={22} c={SX.dim} w={700} ls={3}>{label}</Mono></div>}
    {clockAt != null && t >= clockAt && <div style={{position: 'absolute', right: 0, top: -58, ...fadeIn(t, clockAt, .3)}}><Mono s={32} w={700} c={dead ? SX.red : '#fff'}>T+ {clock(Math.max(0, ((dead ? fail.at : t) - (go ? go[0] : clockAt)) * (fail && tfail && go ? tfail / Math.max(.1, fail.at - go[0]) : (tminus || 12)))).slice(3)}</Mono></div>}
  </div>; };

// ---- the tower catch: two arms close on a hovering vehicle. arms = time they close; veh = ship | booster
export const Catch = ({t, at = 0, arms, veh = 'ship', h = 760, vh = 300, land = 1.6, label}) => { const k = eo5(seg(t, at, at + .6)); if (t < at) return null; const kd = eio(seg(t, at + .2, at + .2 + land)); const ka = arms != null ? eo5(seg(t, arms, arms + .55)) : 0;
  const tw = 90, tx = 60; const w = vw(veh, vh); const cxv = tx + tw + 150; const vy = lerp(-vh - 80, h * .3, kd); const armY = h * .3 + vh * .12; const sway = (1 - ka) * Math.sin(t * 1.7) * 5;
  return <div style={{width: 560, height: h, position: 'relative', opacity: clamp(k * 1.5)}}>
    <svg width={560} height={h} style={{overflow: 'visible'}}>
      <line x1={-80} y1={h} x2={600} y2={h} stroke={hexA('#ffffff', .3)} strokeWidth={2}/>
      {Array.from({length: 11}, (_, i) => { const y0 = h - (i + 1) * (h - 20) / 11, y1 = h - i * (h - 20) / 11; return <g key={i} stroke="#d0d2d4" strokeWidth={3.5} fill="none"><rect x={tx} y={y0} width={tw} height={y1 - y0}/><path d={`M${tx},${y0} L${tx + tw},${y1} M${tx + tw},${y0} L${tx},${y1}`} opacity={.5}/></g>; })}
      <rect x={tx - 8} y={12} width={tw + 16} height={14} fill={SX.sub}/><path d={`M${tx + tw / 2},12 L${tx + tw / 2},-40`} stroke={SX.sub} strokeWidth={3}/>
      {[-1, 1].map(s => { const open = (1 - ka) * 30 * s; const y = armY + (s < 0 ? -6 : 6); return <g key={s} transform={`rotate(${open} ${tx + tw} ${armY})`}><rect x={tx + tw} y={y - 8} width={270} height={16} fill="#fff"/><rect x={tx + tw} y={y - 7 + s * 14} width={90} height={8} fill={hexA('#ffffff', .4)}/></g>; })}
    </svg>
    <div style={{position: 'absolute', left: cxv - w / 2 + sway, top: vy}}><Vehicle kind={veh} h={vh} flame={ka < 1 ? .55 : 0} t={t} sw={2.6}/></div>
    {label && ka > 0 && <div style={{position: 'absolute', left: cxv + w / 2 + 40, top: armY + 60, display: 'flex', alignItems: 'center', gap: 16, ...fadeIn(t, arms + .3, .3)}}><div style={{width: 30, height: 30, borderRadius: 15, border: '4px solid #fff', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 12, height: 12, borderRadius: 6, background: '#fff'}}/></div><T s={32} w={700} up ls={4}>{label}</T></div>}
  </div>; };

// ---- small flights that end in a cross (or a tick): the record at a glance. items: [{label, sub, at, ok, hgt}]
export const Tries = ({t, items, w = 1500, h = 420, veh = 'falcon1'}) => { const cw = w / items.length;
  return <div style={{width: w, height: h + 110, position: 'relative'}}>
    <div style={{position: 'absolute', left: 0, top: h, width: w, height: 2, background: hexA('#ffffff', .3)}}/>
    {items.map((it, i) => { if (t < it.at) return null; const k = eio(seg(t, it.at, it.at + (it.d || 1.1))); const top = (it.hgt ?? .7) * h; const x0 = i * cw + cw * .22, x1 = i * cw + cw * .66; const n = 40; const u = k;
      const pts = Array.from({length: n + 1}, (_, j) => q2([x0, h], [x0 + (x1 - x0) * .25, h - top * 1.25], [x1, h - top], j / n * u)); const [ex, ey] = pts[pts.length - 1]; const done = k >= 1;
      return <div key={i}>
        <svg width={w} height={h + 110} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={done ? (it.ok ? SX.green : SX.red) : '#fff'} strokeWidth={7} strokeLinecap="round"/>
          {done && !it.ok && <path d={`M${ex - 20},${ey - 20} L${ex + 20},${ey + 20} M${ex + 20},${ey - 20} L${ex - 20},${ey + 20}`} stroke={SX.red} strokeWidth={7} strokeLinecap="round" opacity={seg(t, it.at + (it.d || 1.1), it.at + (it.d || 1.1) + .15)}/>}
          {done && it.ok && <circle cx={ex} cy={ey} r={18} fill="none" stroke={SX.green} strokeWidth={5}/>}</svg>
        {!done && <div style={{position: 'absolute', left: ex, top: ey, transform: 'translate(-50%,-60%) rotate(18deg)'}}><Vehicle kind={veh} h={74} flame={.7} t={t}/></div>}
        <div style={{position: 'absolute', left: i * cw, top: h + 20, width: cw, textAlign: 'center', ...fadeIn(t, it.at, .3)}}><T s={30} w={700} up ls={4}>{it.label}</T>{it.sub && <Mono s={21} c={SX.dim} style={{marginTop: 6}}>{it.sub}</Mono>}</div></div>; })}</div>; };

// ---- engine cluster seen from below: n circles that light in order. n = 1 | 9 | 27
export const Engines = ({t, at = 0, n = 9, size = 300, lit, label}) => { const ring = (m, r, a0 = 0) => Array.from({length: m}, (_, i) => [Math.cos(a0 + i * 2 * Math.PI / m) * r, Math.sin(a0 + i * 2 * Math.PI / m) * r]);
  const one = n === 1 ? [[0, 0]] : [[0, 0], ...ring(8, .36)]; const cores = n === 27 ? [-1, 0, 1] : [0]; const cs = n === 27 ? size * .98 : size; if (t < at) return null;
  return <div style={{display: 'flex', alignItems: 'center', gap: size * .06, ...fadeIn(t, at, .4)}}>{cores.map(ci => <div key={ci} style={{width: cs, height: cs, borderRadius: '50%', border: `2px solid ${SX.sub}`, position: 'relative', background: '#080c12'}}>
    {one.map(([x, y], i) => { const idx = (ci + 1) * one.length + i; const on = lit != null && t >= lit + idx * .05; const r = n === 1 ? cs * .3 : cs * .105;
      return <div key={i} style={{position: 'absolute', left: cs / 2 + x * cs - r, top: cs / 2 + y * cs - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `2px solid ${on ? SX.flame : SX.sub}`, background: on ? `radial-gradient(circle, #fff 0%, ${SX.flame} 45%, #7a2c08 100%)` : '#0e141c'}}/>; })}</div>)}
    {label && <div style={{marginLeft: size * .1}}><T s={size * .13} w={700} up ls={4}>{label}</T></div>}</div>; };
