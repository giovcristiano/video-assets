// SpaceX devices 5: pieces built for one moment of the story each (chapters 1 to 5).
import React from 'react';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import {SX, T, Mono, fadeIn, fadeUp} from './sxkit.jsx';
import {Vehicle} from './sxd1.jsx';

const keyAt = (keys, t) => { let i = 0; keys.forEach(([a], j) => { if (t >= a) i = j; }); return i; };

// Mars Oasis: the robotic greenhouse of the first plan. A lander, a glass dome, one plant.
export const Oasis = ({t, at = 0, growAt, w = 560}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .9)); const g = growAt != null ? eo(seg(t, growAt, growAt + 2.2)) : 0; const dash = 1 - k;
  const L = {fill: 'none', stroke: SX.ice, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, strokeDasharray: 1, strokeDashoffset: dash};
  return <div style={{width: w}}><svg width={w} height={w * .8} viewBox="0 0 500 400" style={{overflow: 'visible'}}>
    <path d="M150,250 L350,250 L330,300 L170,300 Z" {...L}/><path d="M170,300 L110,360 M330,300 L390,360 M90,360 L130,360 M370,360 L410,360 M250,300 L250,340" {...L}/>
    <path d="M165,250 A85,95 0 0 1 335,250" {...L} stroke={hexA('#ffffff', .85)}/><path d="M195,250 A55,70 0 0 1 250,160 M225,250 L225,172" {...L} stroke={hexA('#ffffff', .25)} strokeWidth={1.6}/>
    <path d="M205,250 L295,250 L288,236 L212,236 Z" fill={hexA(SX.flame, .35 * k)} stroke={hexA(SX.flame, .8 * k)} strokeWidth={1.5}/>
    {g > 0 && <g stroke={SX.green} strokeWidth={4} fill="none" strokeLinecap="round"><path d={`M250,236 L250,${236 - 46 * g}`}/>
      {g > .45 && <path d={`M250,${236 - 30 * g} q${-26 * seg(g, .45, 1)},${-8 * seg(g, .45, 1)} ${-30 * seg(g, .45, 1)},${-26 * seg(g, .45, 1)}`} fill={hexA(SX.green, .25)}/>}{g > .6 && <path d={`M250,${236 - 42 * g} q${24 * seg(g, .6, 1)},${-8 * seg(g, .6, 1)} ${28 * seg(g, .6, 1)},${-26 * seg(g, .6, 1)}`} fill={hexA(SX.green, .25)}/>}</g>}
    <path d="M20,362 L480,362" stroke={hexA(SX.flame, .55)} strokeWidth={2} strokeDasharray="2 9"/></svg>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, ...fadeIn(t, at + .6, .4)}}><Mono s={18} c={SX.dim} ls={4} w={700}>MARS OASIS · CONCEPT, 2001</Mono><Mono s={18} c={hexA(SX.flame, .9)} ls={4} w={700}>MARTIAN SOIL</Mono></div></div>; };

// an incoming call from a number nobody knows; the name on it changes as the listener works out who it is
export const Call = ({t, at = 0, flips = [], sub = 'UNKNOWN NUMBER', w = 640, s = 1}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const i = flips.length ? keyAt(flips, t) : -1; const shown = i >= 0 && t >= flips[i][0]; const kk = shown ? eo5(seg(t, flips[i][0], flips[i][0] + .3)) : 0; const ring = (t - at) % 1.3 / 1.3;
  return <div style={{zoom: s, width: w, background: SX.panel, border: `1px solid ${SX.line}`, borderRadius: 26, padding: '34px 40px', boxShadow: '0 40px 100px rgba(0,0,0,.7)', opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 26}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
      <div style={{width: 96, height: 96, position: 'relative', flexShrink: 0}}><div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: `2px solid ${SX.green}`, transform: `scale(${1 + ring * .7})`, opacity: 1 - ring}}/><div style={{position: 'absolute', inset: 14, borderRadius: '50%', background: SX.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={40} height={40} viewBox="0 0 24 24"><path d="M5,3 L9,3 L10.500,8 L8.300,9.700 C9.400,12.300 11.700,14.600 14.300,15.700 L16,13.500 L21,15 L21,19 C21,20.100 20.100,21 19,21 C10.200,21 3,13.800 3,5 C3,3.900 3.900,3 5,3 Z" fill={SX.bg}/></svg></div></div>
      <div><Mono s={20} c={SX.green} w={700} ls={5}>INCOMING CALL</Mono><div style={{height: 82, marginTop: 6, marginBottom: 8, overflow: 'hidden'}}><div style={{opacity: kk, transform: `translateY(${(1 - kk) * 24}px)`}}><T s={64} w={700} f="c" up ls={2}>{shown ? flips[i][1] : ''}</T></div></div><Mono s={18} c={SX.dim} ls={4}>{sub}</Mono></div></div></div>; };

// a target date on a year axis that keeps sliding to the right; every date it leaves behind is struck out. keys: [[time, index of the year it points at]]
export const Slip = ({t, at = 0, years = [], keys = [], label, w = 1400, final, alt, strike = true}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const n = years.length; const X = i => 60 + (w - 120) * i / Math.max(1, n - 1); const i = keyAt(keys, t); const [ta, ia] = keys[i]; const prev = i > 0 ? keys[i - 1][1] : ia; const pos = lerp(prev, ia, eo5(seg(t, ta, ta + .55)));
  const done = final != null && t >= final; const col = done ? SX.green : '#fff';
  return <div style={{width: w, height: 300, position: 'relative', opacity: clamp(k * 2)}}>
    <div style={{position: 'absolute', left: 60, top: 190, width: (w - 120) * k, height: 3, background: hexA('#ffffff', .35)}}/>
    {years.map((y, j) => { const passed = strike && j < pos - .5 && t >= keys[0][0]; return <div key={j} style={{position: 'absolute', left: X(j) - 100, top: 176, width: 200, textAlign: 'center', ...fadeIn(t, at + .1 + j * .08, .3)}}>
      <div style={{width: 3, height: 30, background: hexA('#ffffff', .6), margin: '0 auto'}}/><div style={{position: 'relative', display: 'inline-block', marginTop: 14}}><T s={54} w={700} f="c" c={passed ? SX.dim : '#fff'}>{y}</T>{passed && <div style={{position: 'absolute', left: -8, right: -8, top: '52%', height: 4, background: SX.red}}/>}</div></div>; })}
    {t >= keys[0][0] && <div style={fadeIn(t, keys[0][0], .25)}><div style={{position: 'absolute', left: clamp(X(pos) - 260, 0, w - 520), top: 0, width: 520, textAlign: 'center'}}>
      <div style={{display: 'inline-block', border: `3px solid ${col}`, background: hexA(col, .1), padding: '10px 22px'}}><Mono s={24} w={700} c={col} ls={5}>{done && alt ? alt : label}</Mono></div></div>
      <div style={{position: 'absolute', left: X(pos) - 1.5, top: 56, width: 3, height: 126, background: col}}/><div style={{position: 'absolute', left: X(pos) - 9, top: 182, width: 18, height: 18, borderRadius: 9, background: col}}/></div>}</div>; };

// stage separation, drawn as two outlines. sepAt: they let go. hitAt: the lower one drifts back up into the upper one. okAt: the upper one lights its engine and leaves.
export const Staging = ({t, at = 0, sepAt, hitAt, okAt, h = 700, labels = true}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const W = 360, s2 = h * .28, s1 = h * .5, bw = 86;
  let gap = sepAt != null && t >= sepAt ? 46 * eo(seg(t, sepAt, sepAt + 1.1)) : 0; let up = 0;
  if (hitAt != null && t >= hitAt - .9) gap = lerp(gap, 0, eio(seg(t, hitAt - .9, hitAt)));
  if (okAt != null && t >= okAt) { up = 150 * Math.pow(seg(t, okAt, okAt + 2.2), 1.7); gap += 60 * eo(seg(t, okAt, okAt + 2.2)); }
  const hit = hitAt != null && t >= hitAt; const sh = hit ? Math.sin((t - hitAt) * 60) * 7 * Math.exp(-(t - hitAt) * 5) : 0; const cc = hit ? SX.red : SX.ice; const resid = sepAt != null && hitAt != null && t >= sepAt - .3 && !hit;
  const lit = okAt != null && t >= okAt; const top = h * .12 - up;
  return <div style={{width: W + 260, height: h, position: 'relative', opacity: clamp(k * 2)}}><svg width={W} height={h} style={{overflow: 'visible', transform: `translateX(${sh}px)`}}>
    <g transform={`translate(${W / 2},${top})`} stroke={hit ? SX.red : '#fff'} strokeWidth={3} fill={SX.bg} strokeLinejoin="round">
      <path d={`M0,${-h * .08} C${bw * .5},${-h * .04} ${bw * .5},0 ${bw * .5},${h * .03} L${bw * .5},${s2} L${-bw * .5},${s2} L${-bw * .5},${h * .03} C${-bw * .5},0 ${-bw * .5},${-h * .04} 0,${-h * .08} Z`}/><path d={`M-18,${s2} L-26,${s2 + 30} L26,${s2 + 30} L18,${s2}`}/>
      {lit && <path d={`M-22,${s2 + 30} Q0,${s2 + 30 + 120 + Math.sin(t * 40) * 14} 22,${s2 + 30}`} fill={hexA(SX.flame, .85)} stroke="none"/>}</g>
    <g transform={`translate(${W / 2},${h * .12 + s2 + 34 + gap})`} stroke={cc} strokeWidth={3} fill={SX.bg} strokeLinejoin="round">
      <path d={`M${-bw * .5},0 L${bw * .5},0 L${bw * .5},${s1} L${-bw * .5},${s1} Z`}/><path d={`M-22,${s1} L-32,${s1 + 38} L32,${s1 + 38} L22,${s1}`}/>
      {resid && <path d={`M-26,${s1 + 38} Q0,${s1 + 38 + 46 + Math.sin(t * 36) * 9} 26,${s1 + 38}`} fill={hexA(SX.flame, .55)} stroke="none"/>}</g>
    {hit && <circle cx={W / 2} cy={h * .12 + s2 + 32} r={20 + 120 * eo(seg(t, hitAt, hitAt + .5))} fill="none" stroke={SX.red} strokeWidth={3} opacity={1 - seg(t, hitAt, hitAt + .6)}/>}</svg>
    {labels && <><div style={{position: 'absolute', left: W / 2 + 90, top: top + s2 * .3, ...fadeIn(t, at + .4, .4)}}><Mono s={22} w={700} c={SX.sub} ls={4}>STAGE 2</Mono><T s={24} c={SX.dim} style={{marginTop: 4}}>carries the payload on</T></div>
      <div style={{position: 'absolute', left: W / 2 + 90, top: h * .12 + s2 + 34 + gap + s1 * .4, ...fadeIn(t, at + .55, .4)}}><Mono s={22} w={700} c={hit ? SX.red : SX.sub} ls={4}>STAGE 1</Mono><T s={24} c={SX.dim} style={{marginTop: 4}}>{resid ? 'engine off, still pushing' : hit ? 'hits the stage above' : 'the big engine'}</T></div></>}</div>; };

// a row of console lamps: one per attempt. ok true = green tick, false = red cross, undefined = still dark
// (fourth pass) attempts and outcomes are events on the webcast's own curved timeline, not rows of tick boxes:
// the line runs as far as the latest event; a reached event is a filled ring, a failed one a red ring with a cross, one still to come an open ring.
export const Strikes = ({t, items = [], size = 170, gap = 34}) => { const n = items.length; const step = size + gap + 60; const W = (n - 1) * step; const R = Math.max(1200, W * 2.4); const sag = R - Math.sqrt(R * R - (W / 2) * (W / 2)); const pad = size * .5;
  const X = i => pad + i * step, Y = i => 46 + sag - (Math.sqrt(R * R - (X(i) - pad - W / 2) ** 2) - Math.sqrt(R * R - (W / 2) ** 2)); let head = -1, hk = 0;
  items.forEach((it, i) => { if (it.at != null && t >= it.at) { head = i; hk = eo5(seg(t, it.at, it.at + .45)); } }); const hx = head < 0 ? X(0) : head === 0 ? X(0) : lerp(X(head - 1), X(head), hk); const r = size * .12;
  const arc = (x0, x1) => `M${x0},${46 + sag - (Math.sqrt(R * R - (x0 - pad - W / 2) ** 2) - Math.sqrt(R * R - (W / 2) ** 2))} A${R},${R} 0 0 1 ${x1},${46 + sag - (Math.sqrt(R * R - (x1 - pad - W / 2) ** 2) - Math.sqrt(R * R - (W / 2) ** 2))}`;
  return <div style={{width: W + size, height: 46 + sag + size * 1.0, position: 'relative'}}><svg width={W + size} height={46 + sag + r * 3} style={{overflow: 'visible', position: 'absolute', left: 0, top: 0}}>
      <path d={arc(X(0), X(n - 1))} fill="none" stroke={hexA('#ffffff', .25)} strokeWidth={4}/>{head >= 0 && hx > X(0) + 1 && <path d={arc(X(0), hx)} fill="none" stroke="#fff" strokeWidth={6}/>}
      {items.map((it, i) => { const on = it.at != null && t >= it.at; const k = on ? eo5(seg(t, it.at + .2, it.at + .5)) : 0; const c = it.ok ? '#fff' : it.ok === false ? SX.red : SX.amber; const pend = it.ok == null; const x = X(i), y = Y(i);
        return <g key={i}><circle cx={x} cy={y} r={r * (on ? lerp(1.7, 1, k) : .8)} fill={on && it.ok ? '#fff' : '#060607'} stroke={on ? c : hexA('#ffffff', .5)} strokeWidth={on ? 5 : 3} strokeDasharray={on && pend ? '7 7' : undefined}/>
          {on && it.ok === false && <path d={`M${x - r * .45},${y - r * .45} L${x + r * .45},${y + r * .45} M${x + r * .45},${y - r * .45} L${x - r * .45},${y + r * .45}`} stroke={SX.red} strokeWidth={5} strokeLinecap="round"/>}</g>; })}</svg>
    {items.map((it, i) => { const on = it.at != null && t >= it.at; return <div key={i} style={{position: 'absolute', left: X(i) - step / 2, top: Y(i) + r * 2.1, width: step, textAlign: 'center', opacity: on ? 1 : .45}}>
      <T s={size * .16} w={700} up ls={size * .016} c={on ? '#fff' : SX.dim}>{it.label}</T>{it.sub && <T s={size * .12} c={on && it.ok === false ? SX.red : on && it.ok == null ? SX.amber : SX.sub} up ls={size * .012} style={{marginTop: 6}}>{it.sub}</T>}</div>; })}</div>; };

// the one number: time between engine shutdown and separation, against the thrust that is still tailing off. moveAt: the separation mark slides to where the push has died away.
export const Gap = ({t, at = 0, moveAt, w = 1300, h = 380}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .7)); const x0 = 120, x1 = w - 60, base = h - 70; const X = u => lerp(x0, x1, u); const F = u => Math.exp(-u * 5.2); const kd = eo(seg(t, at + .4, at + 1.8));
  const sep = moveAt != null ? lerp(.26, .78, eio(seg(t, moveAt, moveAt + 1.2))) : .26; const N = 60; const pts = Array.from({length: N + 1}, (_, i) => { const u = i / N * kd; return `${X(u)},${base - F(u) * (h - 150)}`; }).join(' ');
  const moved = moveAt != null && t >= moveAt + 1.1; const c = moved ? SX.green : SX.red; const fy = base - F(sep) * (h - 150);
  return <div style={{width: w, height: h + 60, position: 'relative', opacity: clamp(k * 2)}}><svg width={w} height={h} style={{overflow: 'visible'}}>
    <path d={`M${x0},${base} L${x1},${base}`} stroke={hexA('#ffffff', .4)} strokeWidth={2}/><polyline points={pts} fill="none" stroke={SX.flame} strokeWidth={4} strokeLinecap="round"/>
    <path d={`M${x0},${base} L${x0},40`} stroke="#fff" strokeWidth={3}/>
    {t >= at + 1 && <g opacity={seg(t, at + 1, at + 1.4)}><path d={`M${X(sep)},${base + 8} L${X(sep)},40`} stroke={c} strokeWidth={3} strokeDasharray="8 8"/><circle cx={X(sep)} cy={fy} r={11} fill={c}/>
      <path d={`M${x0 + 8},${base + 34} L${X(sep) - 8},${base + 34} M${x0 + 8},${base + 24} L${x0 + 8},${base + 44} M${X(sep) - 8},${base + 24} L${X(sep) - 8},${base + 44}`} stroke="#fff" strokeWidth={3}/></g>}</svg>
    <div style={{position: 'absolute', left: x0 - 110, top: -6, width: 220, textAlign: 'center', ...fadeIn(t, at + .3, .3)}}><Mono s={20} w={700} c="#fff" ls={3}>ENGINE SHUTDOWN</Mono></div>
    {t >= at + 1 && <div style={{position: 'absolute', left: X(sep) - 150, top: -6, width: 300, textAlign: 'center', opacity: seg(t, at + 1, at + 1.4)}}><Mono s={20} w={700} c={c} ls={3}>STAGES SEPARATE</Mono></div>}
    {t >= at + 1.1 && <div style={{position: 'absolute', left: X(sep) + 26, top: fy - 46, opacity: seg(t, at + 1.1, at + 1.5)}}><Mono s={20} w={700} c={c} ls={3}>{moved ? 'NO PUSH LEFT' : 'STILL PUSHING'}</Mono></div>}
    {t >= at + 1.2 && <div style={{position: 'absolute', left: x0, top: base + 52, width: X(sep) - x0, textAlign: 'center', opacity: seg(t, at + 1.2, at + 1.6)}}><T s={46} w={700} f="c">{moveAt != null && t >= moveAt ? 'one number, made longer' : '1.5 seconds'}</T></div>}
    <div style={{position: 'absolute', left: x0 + 30, top: 70, ...fadeIn(t, at + .9, .4)}}><Mono s={18} c={SX.flame} w={700} ls={3}>THRUST TAILING OFF</Mono></div>
    <div style={{position: 'absolute', right: 0, top: h + 26, ...fadeIn(t, at + .5, .4)}}><Mono s={16} c={SX.dim} ls={3}>DIAGRAM · NOT TO SCALE</Mono></div></div>; };

// a rocket body riding in a cargo hold; at hitAt the pressure change buckles its skin
export const Crumple = ({t, at = 0, hitAt, w = 1100}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .7)); const b = hitAt != null ? eo(seg(t, hitAt, hitAt + .5)) : 0; const c = b > 0 ? SX.red : SX.ice; const d = 34 * b; const sh = b > 0 && b < 1 ? Math.sin(t * 70) * 4 * (1 - b) : 0;
  const need = hitAt != null ? lerp(-110, 20, eio(seg(t, hitAt - 1.6, hitAt + .2))) : -110; const na = need * Math.PI / 180;
  return <div style={{width: w, height: 420, position: 'relative', opacity: clamp(k * 2)}}><svg width={w} height={420} style={{overflow: 'visible'}}>
    <path d={`M30,330 L${w - 250},330 M30,60 Q${w * .4},20 ${w - 250},60`} stroke={hexA('#ffffff', .22)} strokeWidth={2} fill="none" strokeDasharray="10 10"/>
    <g transform={`translate(${sh},0)`} fill={SX.bg} stroke={c} strokeWidth={3} strokeLinejoin="round">
      <path d={`M90,150 L360,150 Q470,${150 + d * 1.5} 580,150 L${w - 330},150 L${w - 330},270 L90,270 Z`}/><path d={`M90,165 L52,180 L52,240 L90,255`}/><path d={`M${w - 330},170 L${w - 290},160 L${w - 290},260 L${w - 330},250`}/>
      {b > 0 && <path d={`M400,${152 + d * .7} L450,${178 + d * .5} L500,${160 + d} L540,${176 + d * .3}`} fill="none" strokeWidth={2}/>}
      <path d="M130,270 L130,330 M190,270 L190,330 M780,270 L780,330 M720,270 L720,330" stroke={hexA('#ffffff', .4)} strokeWidth={2}/></g>
    <g transform={`translate(${w - 130},200)`}><circle r={104} fill="none" stroke={hexA('#ffffff', .5)} strokeWidth={3}/>{Array.from({length: 11}, (_, i) => { const a = (-200 + i * 22) * Math.PI / 180; return <path key={i} d={`M${Math.cos(a) * 88},${Math.sin(a) * 88} L${Math.cos(a) * 100},${Math.sin(a) * 100}`} stroke={i > 7 ? SX.red : '#fff'} strokeWidth={3}/>; })}
      <path d={`M0,0 L${Math.cos(na) * 80},${Math.sin(na) * 80}`} stroke={b > 0 ? SX.red : '#fff'} strokeWidth={5} strokeLinecap="round"/><circle r={9} fill="#fff"/></g></svg>
    <div style={{position: 'absolute', left: w - 250, top: 320, width: 240, textAlign: 'center'}}><Mono s={18} w={700} c={SX.sub} ls={3}>PRESSURE</Mono></div>
    <div style={{position: 'absolute', left: 90, top: 96, ...fadeIn(t, at + .5, .4)}}><Mono s={20} w={700} c={SX.sub} ls={4}>FALCON 1 · FIRST STAGE · IN THE CARGO HOLD</Mono></div>
    {b > 0 && <div style={{position: 'absolute', left: 380, top: 290, opacity: b}}><Mono s={22} w={700} c={SX.red} ls={4}>SKIN BUCKLES</Mono></div>}</div>; };

// the Earth, and a path that closes around it: orbit reached
export const Orbit = ({t, at = 0, goAt, size = 620, label = 'ORBIT'}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .8)); const g = goAt != null ? eo(seg(t, goAt, goAt + 2.4)) : 0; const R = size * .27, cx = size / 2, cy = size / 2; const rx = size * .46, ry = size * .2; const C = 2 * Math.PI; const a = goAt != null ? (t - goAt) * .9 : 0;
  const pt = aa => [cx + Math.cos(aa) * rx, cy + Math.sin(aa) * ry]; const [px, py] = pt(-2.4 + Math.min(g * C, C) + (g >= 1 ? a - 2.4 / .9 * 0 : 0)); const behind = Math.sin(-2.4 + g * C + (g >= 1 ? a : 0)) < 0;
  return <div style={{width: size, height: size, position: 'relative', opacity: clamp(k * 2)}}><svg width={size} height={size} style={{overflow: 'visible'}}>
    <defs><radialGradient id="eg" cx="35%" cy="30%"><stop offset="0" stopColor="#1d4f86"/><stop offset=".7" stopColor="#0a2440"/><stop offset="1" stopColor="#06121f"/></radialGradient></defs>
    <g transform={`rotate(-18 ${cx} ${cy})`}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={hexA('#ffffff', .9)} strokeWidth={3} pathLength={1} strokeDasharray={`${Math.min(g, .5)} 1`} strokeDashoffset={-(-2.4 / C + 1) % 1} opacity={0}/>
      <path d={`M${cx - rx},${cy} A${rx},${ry} 0 0 1 ${cx + rx},${cy}`} fill="none" stroke={hexA('#ffffff', .55)} strokeWidth={3} pathLength={1} strokeDasharray={`${clamp(g * 2)} 1`}/>
      <circle cx={cx} cy={cy} r={R} fill="url(#eg)" stroke={hexA(SX.ice, .7)} strokeWidth={2}/>
      <path d={`M${cx + rx},${cy} A${rx},${ry} 0 0 1 ${cx - rx},${cy}`} fill="none" stroke="#fff" strokeWidth={3.5} pathLength={1} strokeDasharray={`${clamp(g * 2 - 1)} 1`}/>
      {goAt != null && t >= goAt && (() => { const ang = Math.PI + (g < 1 ? g * C : C + a); const x = cx + Math.cos(ang) * rx, y = cy + Math.sin(ang) * ry; const back = Math.sin(ang) < 0 && Math.hypot(x - cx, y - cy) < R; return back ? null : <circle cx={x} cy={y} r={9} fill={SX.flame}/>; })()}</g></svg>
    {g >= 1 && <div style={{position: 'absolute', left: 0, top: size - 60, width: size, textAlign: 'center', ...fadeIn(t, goAt + 2.4, .4)}}><Mono s={26} w={700} c={SX.green} ls={8}>{label}</Mono></div>}</div>; };

// two ways to pay a contractor. plus: whatever it costs, the payment rides on top. fixed: the price is a line; past it, the overrun is the contractor's.
export const Deal = ({t, at = 0, mode = 'plus', growAt, w = 640, h = 470, d = 3}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const g = eo(seg(t, growAt ?? at + .5, (growAt ?? at + .5) + d)); const base = h - 60, bx = w * .3, bw = w * .34; const cost = lerp(.28, .86, g) * (h - 110); const fee = cost * .14; const line = .5 * (h - 110); const over = Math.max(0, cost - line);
  return <div style={{width: w, height: h + 70, position: 'relative', opacity: clamp(k * 2)}}><svg width={w} height={h} style={{overflow: 'visible'}}>
    <path d={`M30,${base} L${w - 30},${base}`} stroke={hexA('#ffffff', .4)} strokeWidth={2}/>
    <rect x={bx} y={base - Math.min(cost, mode === 'fixed' ? line : cost)} width={bw} height={Math.min(cost, mode === 'fixed' ? line : cost)} fill={hexA(SX.ice, .22)} stroke={SX.ice} strokeWidth={2.5}/>
    {mode === 'plus' && <rect x={bx} y={base - cost - fee} width={bw} height={fee} fill={hexA(SX.green, .5)} stroke={SX.green} strokeWidth={2.5}/>}
    {mode === 'fixed' && over > 0 && <rect x={bx} y={base - cost} width={bw} height={over} fill={hexA(SX.red, .4)} stroke={SX.red} strokeWidth={2.5}/>}
    {mode === 'fixed' && <path d={`M40,${base - line} L${w - 40},${base - line}`} stroke="#fff" strokeWidth={3} strokeDasharray="12 9"/>}
    {mode === 'plus' && <path d={`M${bx + bw + 16},${base} L${bx + bw + 30},${base} L${bx + bw + 30},${base - cost - fee} L${bx + bw + 16},${base - cost - fee}`} fill="none" stroke="#fff" strokeWidth={2.5}/>}</svg>
    <div style={{position: 'absolute', left: bx, top: base - Math.min(cost, mode === 'fixed' ? line : cost) / 2 - 16, width: bw, textAlign: 'center'}}><Mono s={20} w={700} c={SX.ice} ls={3}>COST</Mono></div>
    {mode === 'plus' && <><div style={{position: 'absolute', left: bx - 150, top: base - cost - fee - 4, width: 140, textAlign: 'right'}}><Mono s={18} w={700} c={SX.green} ls={2}>+ PROFIT</Mono></div><div style={{position: 'absolute', left: bx + bw + 44, top: base - (cost + fee) / 2 - 30}}><Mono s={18} w={700} c="#fff" ls={2}>{'GOVERNMENT\nPAYS ALL OF IT'}</Mono></div></>}
    {mode === 'fixed' && <><div style={{position: 'absolute', left: 40, top: base - line - 34}}><Mono s={18} w={700} c="#fff" ls={2}>THE PRICE</Mono></div>{over > 4 && <div style={{position: 'absolute', left: bx + bw + 22, top: base - cost + over / 2 - 26, opacity: seg(over, 4, 40)}}><Mono s={18} w={700} c={SX.red} ls={2}>{'OVERRUN:\nTHE COMPANY PAYS'}</Mono></div>}</>}
    <div style={{position: 'absolute', left: 0, top: h + 6, width: w, textAlign: 'center'}}><T s={40} w={700} f="x" up ls={5}>{mode === 'plus' ? 'Cost-plus' : 'Fixed price'}</T></div></div>; };

// a field of rocket cores (or boosters): n drawn, the first `lit` of them in the accent colour
export const Cores = ({t, at = 0, n = 36, lit, cols = 12, size = 34, gap = 22, c = SX.blue, d = 1.6, hgt = 4.2, litAt}) => { if (t < at) return null; const shown = Math.ceil(n * eo(seg(t, at + .1, at + .1 + d))); const L = lit ?? 0; const lk = litAt != null ? eo(seg(t, litAt, litAt + 1.2)) : 1; const ln = Math.round(L * lk);
  return <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, columnGap: gap, rowGap: gap * 1.2}}>{Array.from({length: n}, (_, i) => { const on = i < shown; const hi = i < ln; const col = hi ? c : hexA('#ffffff', .75);
    // (fourth pass) solid little boosters, not outlines: white when they are simply counted, the accent colour when they are the ones the sentence is about
    return <svg key={i} width={size} height={size * hgt} viewBox={`0 0 20 ${20 * hgt}`} style={{opacity: on ? 1 : 0, overflow: 'visible'}}><defs><linearGradient id={`cg${hi ? 1 : 0}`} x1="0" x2="1"><stop offset="0%" stopColor={hi ? '#9ea1a5' : '#3d3f42'}/><stop offset="35%" stopColor={hi ? '#ffffff' : '#77797c'}/><stop offset="100%" stopColor={hi ? '#8d9094' : '#343638'}/></linearGradient></defs>
      <path d={`M3,${20 * hgt - 12} L3,10 Q3,2 10,2 Q17,2 17,10 L17,${20 * hgt - 12} Z`} fill={`url(#cg${hi ? 1 : 0})`} stroke="#0b0c0d" strokeWidth={1}/><path d={`M6,${20 * hgt - 12} L4,${20 * hgt - 2} L16,${20 * hgt - 2} L14,${20 * hgt - 12} Z`} fill="#3a3e44" stroke="#0b0c0d" strokeWidth={1}/></svg>; })}</div>; };

// a ring with one slice picked out: a stake, a float, a share
export const Ring = ({t, at = 0, share = .1, size = 440, value, label, c = SX.blue, sw = 46, restLabel}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const g = eo(seg(t, at + .3, at + 1.5)); const r = size / 2 - sw; const C = 2 * Math.PI * r;
  return <div style={{width: size, height: size, position: 'relative', opacity: clamp(k * 2)}}><svg width={size} height={size} style={{transform: 'rotate(-90deg)'}}><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={hexA('#ffffff', .14)} strokeWidth={sw}/><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeWidth={sw} strokeDasharray={`${C * share * g} ${C}`}/></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{value && <T s={size * .2} w={700} f="c">{value}</T>}{label && <Mono s={size * .042} w={700} c={SX.sub} ls={3} style={{marginTop: 6, textAlign: 'center', whiteSpace: 'pre'}}>{label}</Mono>}</div>
    {restLabel && <div style={{position: 'absolute', left: 0, top: size + 14, width: size, textAlign: 'center', ...fadeIn(t, at + 1.2, .4)}}><Mono s={size * .042} c={SX.dim} ls={3}>{restLabel}</Mono></div>}</div>; };

// a rocket taken apart on the page; each part lights as it is named. items: [{label, at}] top to bottom
export const Exploded = ({t, at = 0, items = [], h = 800}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .8)); const P = [['M0,0 C22,18 30,50 30,84 L-30,84 C-30,50 -22,18 0,0 Z', 84], ['M-30,0 L30,0 L30,96 L-30,96 Z M-10,96 L-16,116 L16,116 L10,96', 116], ['M-30,0 L30,0 L30,44 L-30,44 Z', 44], ['M-30,0 L30,0 L30,250 L-30,250 Z', 250], ['M-30,0 L30,0 L30,50 L-30,50 Z M-26,50 L-30,66 L-16,66 L-18,50 M-8,50 L-11,66 L11,66 L8,50 M18,50 L16,66 L30,66 L26,50', 66]]; const tot = P.reduce((a, p) => a + p[1], 0); const sp = 26 * k; const sc = (h - 4 * 26) / tot; let y = 0;
  return <div style={{height: h, position: 'relative', width: 700, opacity: clamp(k * 2)}}><svg width={160} height={h} style={{overflow: 'visible'}}>{P.map(([dd, ph], i) => { const yy = y; y += ph * sc + sp; const on = items[i] && t >= items[i].at; return <g key={i} transform={`translate(80,${yy}) scale(${sc})`}><path d={dd} fill={on ? hexA(SX.blue, .28) : SX.bg} stroke={on ? SX.blue : hexA('#ffffff', .8)} strokeWidth={2.4 / sc} strokeLinejoin="round"/></g>; })}</svg>
    {(() => { let yy = 0; return P.map(([dd, ph], i) => { const y0 = yy; yy += ph * sc + sp; const it = items[i]; if (!it || t < it.at) return null; return <div key={i} style={{position: 'absolute', left: 150, top: y0 + ph * sc / 2 - 20, display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(t, it.at, .35, 10)}}><div style={{width: 70, height: 2, background: SX.blue}}/><T s={34} w={700}>{it.label}</T></div>; }); })()}</div>; };

// the station's arm reaching for a capsule. dockAt: the moment it takes hold.
export const Arm = ({t, at = 0, dockAt, w = 1000, h = 520}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .7)); const g = dockAt != null ? eio(seg(t, dockAt - 2.6, dockAt)) : 0; const held = dockAt != null && t >= dockAt; const drift = held ? 0 : Math.sin(t * .8) * 6;
  const sx = 60, sy = h * .42; const tx = lerp(w * .52, w * .66, g), ty = lerp(h * .2, h * .5, g); const l1 = w * .36, l2 = w * .34; const dx = tx - sx, dy = ty - sy; const dist = Math.min(Math.hypot(dx, dy), l1 + l2 - 1); const a0 = Math.atan2(dy, dx); const a1 = Math.acos(clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1)); const ex = sx + Math.cos(a0 - a1) * l1, ey = sy + Math.sin(a0 - a1) * l1; const c = held ? SX.green : '#fff';
  return <div style={{width: w, height: h, position: 'relative', opacity: clamp(k * 2)}}><svg width={w} height={h} style={{overflow: 'visible'}}>
    <path d={`M0,${sy - 150} L0,${sy + 150} M-30,${sy - 110} L60,${sy - 110} M-30,${sy} L60,${sy} M-30,${sy + 110} L60,${sy + 110} M60,${sy - 150} L60,${sy + 150}`} stroke={hexA('#ffffff', .5)} strokeWidth={3} fill="none"/>
    <path d={`M${sx},${sy} L${ex},${ey} L${tx},${ty}`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"/><circle cx={sx} cy={sy} r={13} fill={SX.bg} stroke={c} strokeWidth={4}/><circle cx={ex} cy={ey} r={13} fill={SX.bg} stroke={c} strokeWidth={4}/><circle cx={tx} cy={ty} r={held ? 16 : 11} fill={held ? SX.green : SX.bg} stroke={c} strokeWidth={4}/></svg>
    <div style={{position: 'absolute', left: w * .66 - 8, top: h * .5 - 108 + drift, transform: 'rotate(90deg)', transformOrigin: '0 50%'}}></div>
    <div style={{position: 'absolute', left: w * .66 + 4, top: h * .5 - 100 + drift}}><div style={{transform: 'rotate(-90deg)', transformOrigin: '50% 50%'}}><Vehicle kind="dragon" h={200} c={held ? SX.green : SX.ice}/></div></div>
    <div style={{position: 'absolute', left: 0, top: sy + 170}}><Mono s={18} w={700} c={SX.dim} ls={4}>SPACE STATION</Mono></div>
    {held && <div style={{position: 'absolute', left: w * .62, top: h * .5 + 130, ...fadeIn(t, dockAt, .3)}}><Mono s={24} w={700} c={SX.green} ls={6}>CAPTURE CONFIRMED</Mono></div>}</div>; };

export const KIND5 = {oasis: p => <Oasis {...p}/>, call: p => <Call {...p}/>, slip: p => <Slip {...p}/>, staging: p => <Staging {...p}/>, strikes: p => <Strikes {...p}/>, gap: p => <Gap {...p}/>, crumple: p => <Crumple {...p}/>, orbit: p => <Orbit {...p}/>,
  deal: p => <Deal {...p}/>, cores: p => <Cores {...p}/>, ring: p => <Ring {...p}/>, exploded: p => <Exploded {...p}/>, arm: p => <Arm {...p}/>};
