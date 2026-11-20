// SpaceX devices 2: telemetry and numbers. The webcast bar, tanks, blocks, swarms, polls, clocks, tickers, ladders, the launch log, the map.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, ei, lerp, hexA, rnd, q2, clock, pad2} from './lib.jsx';
import {SX, T, Mono, fadeIn, fadeUp, wipe, Brackets, Dial} from './sxkit.jsx';
import MAP from './map.json';

// ---- a hundred blocks; `n` of them light up. Shares shown as things you can count.
export const Blocks = ({t, at = 0, n = 80, of = 100, cols = 20, size = 46, gap = 8, c = SX.blue, d = 1.4, labelA, labelB, fillAt}) => { const fa = fillAt ?? at + .4; if (t < at) return null;
  return <div style={fadeIn(t, at, .4)}><div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap}}>{Array.from({length: of}, (_, i) => { const on = i < n && t >= fa + (i / n) * d;
      return <div key={i} style={{width: size, height: size, background: on ? c : 'transparent', border: `2px solid ${on ? c : hexA('#ffffff', .22)}`}}/>; })}</div>
    {(labelA || labelB) && <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 22, width: cols * (size + gap) - gap}}><T s={28} w={700} up ls={4} c={c} style={fadeIn(t, fa + d * .5, .4)}>{labelA}</T><T s={28} up ls={4} c={SX.dim} style={fadeIn(t, fa + d, .4)}>{labelB}</T></div>}</div>; };

// ---- the Earth with satellites as points on inclined orbits; `share` of them carry the accent. Grows from n0 to n1 between at and at+d
export const Swarm = ({t, at = 0, n = 400, n0, share = .75, size = 620, d = 2, c = SX.blue, spin = .05, growAt}) => { if (t < at) return null; const R = size * .33; const g = growAt != null ? eo(seg(t, growAt, growAt + d)) : 1; const N = Math.round(lerp(n0 ?? n, n, g));
  const pts = Array.from({length: N}, (_, i) => { const inc = (rnd(i * 3 + 1) - .5) * 2.2; const ph = rnd(i * 7 + 2) * Math.PI * 2 + t * spin * (1 + rnd(i) * .6); const r = R * (1.16 + rnd(i * 5 + 3) * .5);
    const x = Math.cos(ph) * r, y0 = Math.sin(ph) * r; const y = y0 * Math.sin(inc), z = y0 * Math.cos(inc); const xx = x * Math.cos(inc * .6) - y * Math.sin(inc * .6), yy = x * Math.sin(inc * .6) + y * Math.cos(inc * .6);
    return {x: xx, y: yy * .9, z, own: rnd(i * 11 + 5) < share}; }).filter(p => !(p.z < 0 && Math.hypot(p.x, p.y) < R));
  return <div style={{width: size, height: size, position: 'relative', ...fadeIn(t, at, .5)}}><svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}>
    <defs><radialGradient id="eg" cx="38%" cy="32%" r="75%"><stop offset="0%" stopColor="#3a3c3f"/><stop offset="70%" stopColor="#141516"/><stop offset="100%" stopColor="#060606"/></radialGradient></defs>
    {pts.filter(p => p.z < 0).map((p, i) => <circle key={'b' + i} cx={p.x} cy={p.y} r={2.2} fill={p.own ? c : '#55585c'} opacity={.5}/>)}
    <circle r={R} fill="url(#eg)" stroke={hexA('#ffffff', .45)} strokeWidth={1.5}/>
    {[-.5, 0, .5].map(k => <ellipse key={k} cx={0} cy={R * k} rx={R * Math.sqrt(1 - k * k)} ry={R * .08 * Math.sqrt(1 - k * k)} fill="none" stroke={hexA('#ffffff', .1)}/>)}
    {pts.filter(p => p.z >= 0).map((p, i) => <circle key={'f' + i} cx={p.x} cy={p.y} r={p.own ? 3.8 : 2.6} fill={p.own ? c : '#5f6266'}/>)}</svg></div>; };

// ---- propellant-tank gauge: a level that fills or drains. keys: [[time, level 0..1], ...]
export const Tank = ({t, at = 0, keys, w = 150, h = 460, label, c = SX.blue, value, unit, marks = []}) => { if (t < at) return null; let lv = keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [ta, va] = keys[i], [tb, vb] = keys[i + 1]; if (t >= ta) lv = lerp(va, vb, eio(seg(t, ta, tb))); }
  if (t >= keys[keys.length - 1][0]) lv = keys[keys.length - 1][1]; const low = lv < .18;
  return <div style={{display: 'flex', gap: 26, alignItems: 'flex-end', ...fadeIn(t, at, .4)}}>
    <div style={{width: w, height: h, border: `2.5px solid ${SX.sub}`, borderRadius: `${w / 2}px ${w / 2}px 18px 18px / ${w * .36}px ${w * .36}px 18px 18px`, position: 'relative', overflow: 'hidden', background: '#070b11'}}>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: w, height: h * lv, background: `linear-gradient(${hexA(low ? SX.red : c, .95)}, ${hexA(low ? SX.red : c, .55)})`}}/>
      {marks.map((m, i) => <div key={i} style={{position: 'absolute', left: 0, bottom: h * m, width: w * .3, height: 2, background: hexA('#ffffff', .5)}}/>)}</div>
    <div style={{paddingBottom: 6}}>{label && <T s={24} w={700} up ls={4} c={SX.sub}>{label}</T>}{value && <T s={64} w={700} f="c" lh={1.1} c={low ? SX.red : '#fff'} style={{marginTop: 6}}>{value}<span style={{color: SX.blue}}>{unit}</span></T>}</div></div>; };

// ---- go / no-go poll: stations answer one by one. items: [{k, v, at, c}]
export const Poll = ({t, at = 0, title, items, w = 620, s = 34}) => { if (t < at) return null;
  return <div style={{width: w, ...fadeIn(t, at, .4)}}>{title && <T s={Math.max(28, s * .62)} c={SX.sub} w={500} style={{marginBottom: s * .5}}>{scT(title)}</T>}
    {items.map((it, i) => { const on = t >= it.at; const col = it.c === 'red' ? SX.red : it.c === 'amber' ? SX.amber : SX.green; const k = eo5(seg(t, it.at, it.at + .25));
      return <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${s * .3}px 0`, borderTop: `1px solid ${SX.line}`}}>
        <T s={s} up ls={3} w={on ? 700 : 400} c={on ? '#fff' : SX.dim}>{it.k}</T>
        <div style={{minWidth: s * 4.2, textAlign: 'center', padding: `${s * .12}px ${s * .4}px`, border: `2px solid ${on ? col : SX.line}`, background: on ? hexA(col, .16 * k) : 'transparent', transform: `scale(${on ? lerp(1.15, 1, k) : 1})`}}><Mono s={s * .7} w={700} c={on ? col : SX.line} ls={3}>{on ? it.v : '· · ·'}</Mono></div></div>; })}</div>; };

// ---- mission clock: a date or a count shown the way a countdown shows it. keys: [[time, text]] flips between values; hold = amber HOLD flag time
const scT = v => { let x = String(v || ''); if (x !== x.toUpperCase()) return x; x = x.toLowerCase(); [['spacex', 'SpaceX'], ['america', 'America'], ['june', 'June'], ['us crew', 'US crew']].forEach(([a, b]) => { x = x.split(a).join(b); }); return x.charAt(0).toUpperCase() + x.slice(1); };
export const Clock = ({t, at = 0, keys, label, s = 150, hold, c = '#fff', sub}) => { if (t < at) return null; let i = 0; keys.forEach(([a], j) => { if (t >= a) i = j; }); const [ka, txt] = keys[i]; const k = eo5(seg(t, ka, ka + .28)); const held = hold != null && t >= hold;
  return <div style={fadeIn(t, at, .35)}>{label && <T s={Math.max(22, s * .16)} c={SX.sub} w={700} up ls={Math.max(22, s * .16) * .16}>{label}</T>}
    <div style={{display: 'flex', alignItems: 'center', gap: s * .22, marginTop: s * .06}}><div style={{overflow: 'hidden', height: s * 1.08}}><div style={{transform: `translateY(${(1 - k) * s * .5}px)`, opacity: clamp(k * 2)}}><T s={s} w={700} f="c" lh={1.08} c={held ? SX.amber : c} style={{fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'}}>{txt}</T></div></div>
      {held && <div style={{border: `3px solid ${SX.amber}`, padding: `${s * .04}px ${s * .14}px`, opacity: .55 + .45 * (Math.floor(t * 2.4) % 2)}}><Mono s={s * .24} w={700} c={SX.amber} ls={6}>HOLD</Mono></div>}</div>
    {sub && <T s={s * .2} c={SX.sub} style={{marginTop: s * .08}}>{sub}</T>}</div>; };

// ---- two or more horizontal bars measured against each other. items: [{label, v, text, at, c, logo}]
export const Bars = ({t, items, w = 1200, max, s = 46, bh = 64, gap = 54}) => { const mx = max || Math.max(...items.map(i => i.v));
  return <div style={{width: w}}>{items.map((it, i) => { if (t < it.at) return null; const k = eo5(seg(t, it.at, it.at + .8)); const col = it.c === 'red' ? SX.red : it.c === 'dim' ? '#4d5866' : it.c === 'green' ? SX.green : it.c === 'amber' ? SX.amber : SX.blue;
    return <div key={i} style={{marginTop: i ? gap : 0, ...fadeIn(t, it.at, .25)}}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><T s={s * .62} up ls={3} c={SX.sub} w={700}>{it.label}</T></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 10}}><div style={{width: Math.max(4, (w - 330) * it.v / mx * k), height: bh, background: col}}/><T s={s * 1.25} w={700} f="c" lh={1} style={{opacity: seg(t, it.at + .35, it.at + .7), whiteSpace: 'nowrap'}}>{it.text}</T></div></div>; })}</div>; };

// ---- steps climbing to a target, each a market value. For pay that vests in tranches. n steps from `from` to `to`; lock = text on the gate at the top
export const Ladder = ({t, at = 0, n = 15, w = 1300, h = 440, first, last, lock, lockAt, d = 2}) => { if (t < at) return null; const sw = w / n; const k = eo(seg(t, at + .2, at + .2 + d));
  return <div style={{width: w, height: h + 90, position: 'relative', ...fadeIn(t, at, .3)}}>
    {Array.from({length: n}, (_, i) => { const on = i / n <= k; const sh = h * (i + 1) / n; return <div key={i} style={{position: 'absolute', left: i * sw, bottom: 90, width: sw - 6, height: on ? sh : 0, background: hexA(SX.blue, .25 + .6 * (i + 1) / n), borderTop: `3px solid ${on ? '#fff' : 'transparent'}`}}/>; })}
    <div style={{position: 'absolute', left: 0, bottom: 34, ...fadeIn(t, at + .4, .4)}}><Mono s={26} w={700}>{first}</Mono></div>
    <div style={{position: 'absolute', right: 0, bottom: 34, ...fadeIn(t, at + .2 + d, .4)}}><Mono s={26} w={700}>{last}</Mono></div>
    <div style={{position: 'absolute', left: 0, bottom: 0}}><T s={20} c={SX.dim} up ls={3}>{n} stages</T></div>
    {lock && lockAt != null && t >= lockAt && <div style={{position: 'absolute', right: -20, top: -70, ...fadeUp(t, lockAt, .4)}}><div style={{border: `3px solid ${SX.amber}`, padding: '10px 22px', background: hexA(SX.amber, .1)}}><Mono s={24} w={700} c={SX.amber} ls={3}>{lock}</Mono></div></div>}</div>; };

// ---- stock tape: a price path with marked points. pts: [[x 0..1, price, label, at]]
export const Tape = ({t, at = 0, w = 1300, h = 420, pts, base, sym = 'SPCX', lo, hi, d = 3, jit = 6, baseLabel}) => { if (t < at) return null; const k = eio(seg(t, at + .3, at + .3 + d)); const y = p => h - (p - lo) / (hi - lo) * h; const X = pts.map(p => [p[0] * w, y(p[1])]);
  const path = []; for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < 20; j++) { const u = j / 20; path.push([lerp(X[i][0], X[i + 1][0], u), lerp(X[i][1], X[i + 1][1], u) + Math.sin((i * 20 + j) * 1.7) * jit * Math.sin(u * Math.PI)]); } path.push(X[X.length - 1]); const seen = path.slice(0, Math.max(2, Math.round(path.length * k)));
  return <div style={{width: w, height: h + 40, position: 'relative', ...fadeIn(t, at, .3)}}><svg width={w} height={h + 40} style={{overflow: 'visible'}}>
    {base != null && <><line x1={0} y1={y(base)} x2={w} y2={y(base)} stroke={hexA('#ffffff', .4)} strokeDasharray="6 8" strokeWidth={2}/></>}
    <polyline points={seen.map(p => p.join(',')).join(' ')} fill="none" stroke={SX.blue} strokeWidth={4} strokeLinejoin="round"/>
    {pts.map((p, i) => p[2] && k >= p[0] - .001 ? <circle key={i} cx={X[i][0]} cy={X[i][1]} r={8} fill={SX.bg} stroke="#fff" strokeWidth={3}/> : null)}</svg>
    {base != null && <div style={{position: 'absolute', right: -6, top: y(base) - 34}}><Mono s={20} c={SX.sub}>{baseLabel || `IPO PRICE $${base}`}</Mono></div>}
    {pts.map((p, i) => p[2] && k >= p[0] - .001 ? <div key={i} style={{position: 'absolute', left: p[4] === 'left' ? undefined : X[i][0] + 14, right: p[4] === 'left' ? w - X[i][0] + 18 : undefined, top: X[i][1] - (p[4] === 'below' ? -14 : 50), ...fadeIn(t, at + .3 + d * p[0], .3)}}><Mono s={26} w={700}>{p[2]}</Mono></div> : null)}
    <div style={{position: 'absolute', left: 0, top: -58}}><Mono s={30} w={700} c={SX.blue} ls={6}>{sym}</Mono></div></div>; };

// ---- votes: how much one holder's ballots weigh. a = accent share (0..1)
export const Votes = ({t, at = 0, share = .851, w = 1300, h = 90, labelA, labelB, d = 1.4}) => { if (t < at) return null; const k = eo5(seg(t, at + .3, at + .3 + d));
  return <div style={{width: w, ...fadeIn(t, at, .3)}}><div style={{width: w, height: h, border: `2px solid ${SX.sub}`, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: 0, height: h - 4, width: (w - 4) * share * k, background: SX.blue}}/></div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16}}><T s={28} w={700} up ls={3} c={SX.blue}>{labelA}</T><T s={28} up ls={3} c={SX.dim} style={fadeIn(t, at + .3 + d, .4)}>{labelB}</T></div></div>; };

// ---- the launch log: one mark per launch, filled if the rocket had flown before. Counts up to n; reused = how many are filled
export const Log = ({t, at = 0, n = 650, reused = 540, cols = 50, size = 20, gap = 5, d = 3, fails = []}) => { if (t < at) return null; const k = eo(seg(t, at + .2, at + .2 + d)); const shown = Math.round(n * k);
  return <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap, ...fadeIn(t, at, .3)}}>{Array.from({length: n}, (_, i) => { const on = i < shown; const re = i >= n - reused; const bad = fails.includes(i);
    return <div key={i} style={{width: size, height: size, borderRadius: '50%', background: !on ? 'transparent' : bad ? SX.red : re ? SX.blue : 'transparent', border: `2px solid ${!on ? hexA('#ffffff', .1) : bad ? SX.red : re ? SX.blue : '#fff'}`}}/>; })}</div>; };

// ---- the webcast's bottom bar: two dials, the event timeline and the clock. ev: [{u, label, at}] ; head: [[time, u]]
export const Webcast = ({t, at = 0, ev = [], head = [], speed, alt, smax = 28000, amax = 200, name, note, w = 1760, c0 = 0, rate = 1, cend}) => { if (t < at) return null; let u = head.length ? head[0][1] : 0; for (let i = 0; i < head.length - 1; i++) if (t >= head[i][0]) u = lerp(head[i][1], head[i + 1][1], seg(t, head[i][0], head[i + 1][0])); if (head.length && t >= head[head.length - 1][0]) u = head[head.length - 1][1];
  const R = 3600, cy = 60 + R, cx = w / 2; const span = 22; const A = f => (-90 - span / 2 + span * f) * Math.PI / 180; const P = f => [cx + R * Math.cos(A(f)), cy + R * Math.sin(A(f))]; const [x0, y0] = P(.06), [x1, y1] = P(.94), [xh, yh] = P(.06 + .88 * u);
  const val = (keys, tt) => { if (!keys) return null; let v = keys[0][1]; for (let i = 0; i < keys.length - 1; i++) if (tt >= keys[i][0]) v = lerp(keys[i][1], keys[i + 1][1], seg(tt, keys[i][0], keys[i + 1][0])); if (tt >= keys[keys.length - 1][0]) v = keys[keys.length - 1][1]; return v; };
  const sp = val(speed, t), al = val(alt, t);
  return <div style={{width: w, height: 250, position: 'relative', ...fadeIn(t, at, .5)}}>
    <div style={{position: 'absolute', left: -200, top: -120, width: w + 400, height: 520, background: 'linear-gradient(0deg, rgba(0,0,0,.92) 0%, rgba(0,0,0,.78) 45%, rgba(0,0,0,0) 100%)'}}/>
    <svg width={w} height={250} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><path d={`M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`} fill="none" stroke={hexA('#ffffff', .3)} strokeWidth={4}/><path d={`M${x0},${y0} A${R},${R} 0 0 1 ${xh},${yh}`} fill="none" stroke="#fff" strokeWidth={6}/>
      {ev.map((e, i) => { const [x, y] = P(.06 + .88 * e.u); const done = u >= e.u - .002; return <circle key={i} cx={x} cy={y} r={done ? 11 : 8} fill={done ? (e.c === 'red' ? SX.red : '#fff') : SX.bg} stroke={done ? (e.c === 'red' ? SX.red : '#fff') : hexA('#ffffff', .5)} strokeWidth={2.5}/>; })}</svg>
    {ev.map((e, i) => { const [x, y] = P(.06 + .88 * e.u); const done = u >= e.u - .002; return <div key={i} style={{position: 'absolute', left: x - 120, top: y - 50, width: 240, textAlign: 'center'}}><T s={20} up ls={3} w={700} c={done ? (e.c === 'red' ? SX.red : '#fff') : '#8a8c8f'}>{e.label}</T></div>; })}
    <div style={{position: 'absolute', left: 0, top: 118, width: w, textAlign: 'center'}}><Mono s={62} w={700} style={{fontFeatureSettings: '"tnum" 1', lineHeight: 1.1}}>T+ {clock(c0 + Math.max(0, (cend != null && head.length ? Math.min(t, head[head.length - 1][0]) : t) - (head.length ? head[0][0] : at)) * (cend != null && head.length > 1 ? (cend - c0) / Math.max(.1, head[head.length - 1][0] - head[0][0]) : rate))}</Mono>{name && <T s={22} c={'#fff'} w={700} up ls={6} style={{marginTop: 2}}>{name}</T>}{note && <T s={13} c={SX.dim} up ls={3} style={{marginTop: 6}}>{note}</T>}</div>
    {sp != null && <div style={{position: 'absolute', left: 40, top: 30}}><Dial t={t} at={at} k={clamp(sp / smax)} value={Math.round(sp).toLocaleString('en-US')} unit="km/h" label="speed" size={200}/></div>}
    {al != null && <div style={{position: 'absolute', right: 40, top: 30}}><Dial t={t} at={at} k={clamp(al / amax)} value={al < 10 ? al.toFixed(1) : Math.round(al)} unit="km" label="altitude" size={200}/></div>}</div>; };

// ---- world map (Pacific-centred). keys: [[time, x, y, zoom], ...] in map units; track = a route with a moving marker
export const MP = MAP.P;
const camAt = (keys, t) => { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const [ta, xa, ya, za] = keys[i], [tb, xb, yb, zb] = keys[Math.min(i + 1, keys.length - 1)]; const k = tb > ta ? eio(seg(t, ta, tb)) : 1; return [lerp(xa, xb, k), lerp(ya, yb, k), Math.exp(lerp(Math.log(za), Math.log(zb), k))]; };
export const WorldMap = ({t, keys, pins = [], routes = [], hl = {}, states = false, zones = [], allAt, allD = 2.4}) => { const [x, y, z] = camAt(keys, t); const S = (px, py) => [960 + (px - x) * z, 540 + (py - y) * z];
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${960 - x * z},${540 - y * z}) scale(${z})`}>
        {MAP.countries.map((c, ci) => { const h = hl[c.n] || (allAt != null && c.n !== 'Antarctica' ? {at: allAt + allD * rnd(ci * 7 + 3)} : null); const hk = h ? eo(seg(t, h.at, h.at + .5)) : 0;
          return <path key={c.id + c.n} d={c.d} fill={hk > 0 ? hexA(h.c || '#8fbfe8', .1 + .42 * hk) : '#161617'} stroke={hk > 0 ? hexA(h.c || '#8fbfe8', .9) : '#303236'} strokeWidth={hk > 0 ? 1.4 : .8} vectorEffect="non-scaling-stroke"/>; })}
        {states && MAP.states.map(s => <path key={s.id} d={s.d} fill="none" stroke="#242629" strokeWidth={.6} vectorEffect="non-scaling-stroke"/>)}
        {routes.map((r, j) => { if (t < r.at) return null; const k = eio(seg(t, r.at, r.at + (r.d || 1.2))); const [x0, y0] = r.from, [x1, y1] = r.to; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - Math.hypot(x1 - x0, y1 - y0) * (r.lift ?? .18); const [hx, hy] = q2([x0, y0], [mx, my], [x1, y1], k);
          return <g key={j}><path d={`M${x0},${y0} Q${mx},${my} ${x1},${y1}`} fill="none" stroke={r.c || '#fff'} strokeWidth={3 / z} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} opacity={.95}/>
            {r.head && k < 1 && <circle cx={hx} cy={hy} r={9 / z} fill={r.hc || SX.flame}/>}{r.ghost && <path d={`M${x0},${y0} Q${mx},${my} ${x1},${y1}`} fill="none" stroke={hexA('#ffffff', .25)} strokeWidth={2 / z} strokeDasharray={`${4 / z} ${7 / z}`}/>}</g>; })}
        {zones.map((zn, j) => { if (t < zn.at) return null; const g = eo(seg(t, zn.at, zn.at + 1.2)); return <circle key={'z' + j} cx={zn.x} cy={zn.y} r={zn.r * g} fill={hexA(zn.c || SX.blue, .16)} stroke={zn.c || SX.blue} strokeWidth={2} strokeDasharray={zn.dashed ? '6 6' : undefined} vectorEffect="non-scaling-stroke"/>; })}
        {pins.map((p, j) => { if (t < p.at) return null; const r = ((t - p.at) % 1.8) / 1.8; const kk = eo5(seg(t, p.at, p.at + .35));
          return <g key={j}><circle cx={p.x} cy={p.y} r={(6 + r * 28) / z} fill="none" stroke={p.c || '#fff'} strokeWidth={2} vectorEffect="non-scaling-stroke" opacity={(1 - r) * .7}/><circle cx={p.x} cy={p.y} r={7 / z * kk} fill={p.c || '#fff'}/></g>; })}
      </g></svg>
    {pins.map((p, j) => { if (!p.label || t < p.at) return null; const [sx, sy] = S(p.x, p.y); const left = p.side === 'left';
      return <div key={j} style={{position: 'absolute', left: left ? undefined : sx + 26, right: left ? 1920 - sx + 26 : undefined, top: sy - 24 + (p.dy || 0), textAlign: left ? 'right' : 'left', ...fadeIn(t, p.at + .1, .35)}}>
        <T s={p.s || 44} w={400} style={{textShadow: '0 2px 20px #000, 0 0 6px #000'}}>{p.label}</T>{p.sub && <T s={26} c={SX.sub} style={{marginTop: 6, textShadow: '0 2px 16px #000, 0 0 5px #000'}}>{p.sub}</T>}</div>; })}
  </AbsoluteFill>; };
