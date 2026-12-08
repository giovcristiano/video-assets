// fbw.jsx: the Flappy Bird film's own devices. The game's world drawn from scratch in its visual language (pixel art on a 6 px grid):
// a scrolling parallax city, clouds, bushes and striped ground, shaded pipes, a plain square marker driven by real flap physics
// (gravity, impulse, rotation), the big score counter, the cream scoreboard panel with medals and buttons, day and night.
// No bird is drawn anywhere and no sprite is copied: every shape here is made of rectangles computed below.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';

export const U = 6, GY = 894, MX = 600, SPD = 264, PW = 26 * U, GAP = 312, MS = 14 * U;
const G = 1500, FLAP = 520, LP = 2.9;
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const INK = '#3d2f3b';
const PAL = {
  day: {sky: '#6fc7d3', sky2: '#7fd0da', cloud: '#eafbe0', city: '#a9dfc6', win: '#8fd2bb', cityd: '#97d4b9', bush: '#7fd96b', bushd: '#62c257', g1: '#a4ea62', g2: '#78c431', edge: '#557f20', sand: '#ded895', sandd: '#cfc277', star: null,
        p: ['#d9f78f', '#a2e85c', '#77c232', '#5a8f26', '#4a7a1e']},
  night: {sky: '#0e7f93', sky2: '#11889c', cloud: '#16a4a8', city: '#0d6d76', win: '#f2e27a', cityd: '#0b6068', bush: '#11a05a', bushd: '#0c8a4c', g1: '#8fd955', g2: '#66ae2a', edge: '#48701b', sand: '#c9c385', sandd: '#b9ac68', star: '#dff7ff',
          p: ['#c4ea80', '#8fd652', '#68b02c', '#4d7f20', '#3f6b19']},
};
// ---- pixel helpers
const disc = (cx, cy, r, fill, key) => { const o = []; for (let j = -r; j < r; j += U) { const m = j + U / 2; const h = Math.round(Math.sqrt(Math.max(0, r * r - m * m)) / U) * U; if (h > 0) o.push(<rect key={key + '_' + j} x={cx - h} y={cy + j} width={2 * h} height={U} fill={fill}/>); } return o; };
const TILE = 1920;
const TILES = {};
const tiles = mood => { if (TILES[mood]) return TILES[mood]; const P = PAL[mood]; const cl = [], ci = [], bu = [];
  for (let i = 0; i < 13; i++) { const x = i * 150 + rnd(i + 3) * 60, r = (9 + Math.floor(rnd(i + 11) * 8)) * U; cl.push(...disc(Math.round(x / U) * U, GY - 196 - Math.floor(rnd(i + 5) * 6) * U, r, P.cloud, 'c' + i)); }
  cl.push(<rect key="cb" x={0} y={GY - 200} width={TILE} height={200} fill={P.cloud}/>);
  let x = 0, i = 0; while (x < TILE) { const w = (9 + Math.floor(rnd(i * 3 + 1) * 9)) * U, h = (10 + Math.floor(rnd(i * 3 + 2) * 24)) * U, y = GY - 96 - h; const ww = Math.min(w, TILE - x);
    ci.push(<rect key={'b' + i} x={x} y={y} width={ww} height={h + 96} fill={i % 2 ? P.city : P.cityd}/>);
    if (h > 12 * U) ci.push(<rect key={'r' + i} x={x + 2 * U} y={y - 2 * U} width={Math.max(U, ww - 4 * U)} height={2 * U} fill={i % 2 ? P.city : P.cityd}/>);
    for (let wy = y + 2 * U; wy < GY - 110; wy += 4 * U) for (let wx = x + 2 * U; wx < x + ww - 2 * U; wx += 3 * U) if (rnd(wx * 7 + wy * 3 + i) > (mood === 'night' ? .55 : .3)) ci.push(<rect key={'w' + i + '_' + wx + '_' + wy} x={wx} y={wy} width={U} height={2 * U} fill={P.win} opacity={mood === 'night' ? .9 : .75}/>);
    x += w; i++; }
  for (let k = 0; k < 26; k++) { const bx = Math.round((k * 76 + rnd(k + 40) * 30) / U) * U, r = (6 + Math.floor(rnd(k + 60) * 5)) * U; bu.push(...disc(bx, GY - 52, r, k % 3 ? P.bush : P.bushd, 'u' + k)); }
  bu.push(<rect key="ub" x={0} y={GY - 54} width={TILE} height={54} fill={P.bush}/>);
  return (TILES[mood] = {cl, ci, bu}); };
const Layer = ({off, children}) => { const o = ((off % TILE) + TILE) % TILE; return <g transform={`translate(${-Math.round(o)},0)`}>{children}<g transform={`translate(${TILE},0)`}>{children}</g></g>; };
const Ground = ({off, P}) => { const o = ((off % 48) + 48) % 48; const st = []; for (let k = -1; k < 42; k++) st.push(<polygon key={k} points={`${k * 48 - o + 24},${GY + 6} ${k * 48 - o + 48},${GY + 6} ${k * 48 - o + 24},${GY + 36} ${k * 48 - o},${GY + 36}`} fill={P.g2}/>);
  return <g><rect x={0} y={GY} width={1920} height={1080 - GY} fill={P.sand}/><rect x={0} y={GY} width={1920} height={6} fill={INK}/><rect x={0} y={GY + 6} width={1920} height={30} fill={P.g1}/>{st}
    <rect x={0} y={GY + 6} width={1920} height={6} fill="#e6ffb0" opacity={.55}/><rect x={0} y={GY + 36} width={1920} height={6} fill={P.edge}/><rect x={0} y={GY + 42} width={1920} height={6} fill={P.sandd}/></g>; };
// one pipe: body with five shades left to right, a wider cap with its own outline
const Pipe = ({x, y, up, P, h}) => { const c = P.p; const bw = PW, cw = PW + 4 * U, ch = 13 * U; const by = up ? y + ch : 0, bh = up ? (h ?? GY - y - ch) : y - ch; const cy = up ? y : y - ch;
  const stripes = (X, W, Y, H) => [[0, 2, c[1]], [2, 1, c[0]], [3, 2, c[1]], [5, W / U - 12, c[2]], [W / U - 7, 2, c[3]], [W / U - 5, 1, c[2]], [W / U - 4, 4, c[4]]].map(([a, w, f], i) => <rect key={i} x={X + U + a * U} y={Y} width={Math.max(0, Math.min(w * U, W - 2 * U - a * U))} height={H} fill={f}/>);
  return <g>{bh > 0 && <><rect x={x} y={by} width={bw} height={bh} fill={INK}/>{stripes(x, bw, by, bh)}</>}
    <rect x={x - 2 * U} y={cy} width={cw} height={ch} fill={INK}/>{stripes(x - 2 * U, cw, cy + U, ch - 2 * U)}<rect x={x - U} y={cy + U} width={cw - 2 * U} height={U} fill={c[0]} opacity={.8}/><rect x={x - U} y={cy + ch - 2 * U} width={cw - 2 * U} height={U} fill={c[4]} opacity={.55}/>
    {up ? <rect x={x + U} y={by} width={bw - 2 * U} height={U} fill="#000" opacity={.22}/> : <rect x={x + U} y={y - ch - U} width={bw - 2 * U} height={U} fill="#000" opacity={.22}/>}</g>; };
// the marker: a plain square pixel block (not a bird), tilted by its speed like the game's sprite
export const Marker = ({x, y, rot = 0, c = '#f7d21e', s = MS, o = 1}) => { const u = s / 14; const dk = '#d98a1b', lt = '#fff3a6';
  return <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `rotate(${rot}deg)`, opacity: o}}><svg width={s} height={s} viewBox="0 0 14 14" shapeRendering="crispEdges">
    <path d="M3 0h8v1h2v2h1v8h-1v2h-2v1h-8v-1h-2v-2h-1v-8h1v-2h2z" fill={INK}/><path d="M3 1h8v1h1v1h1v8h-1v1h-1v1h-8v-1h-1v-1h-1v-8h1v-1h1z" fill={c}/>
    <rect x="3" y="2" width="6" height="1" fill={lt}/><rect x="2" y="3" width="1" height="4" fill={lt}/><rect x="3" y="3" width="2" height="2" fill="#fff" opacity=".85"/>
    <rect x="3" y="11" width="8" height="1" fill={dk}/><rect x="11" y="4" width="1" height="7" fill={dk}/><rect x="2" y="9" width="10" height="1" fill={dk} opacity=".45"/></svg></div>; };
// ---- the flight: stepped at 120 Hz from zero for any frame (deterministic). The pilot taps when the marker sinks under its aim.
const SIM = new Map();
const simulate = (pipes, dur, key) => { if (SIM.has(key)) return SIM.get(key); const dt = 1 / 120, n = Math.ceil((dur + 3) / dt) + 2; const Y = new Float32Array(n), V = new Float32Array(n); const hitp = pipes.find(p => p.hit); const tDead = hitp ? hitp.tp - (PW / 2 + MS / 2 - 8) / SPD : 1e9;
  const live = pipes.filter(p => !p.hit); let y = (live[0] || {gy: 470}).gy, v = 0, dead = false, tLand = 1e9; const half = (PW / 2 + MS / 2 + 30) / SPD;
  for (let i = 0; i < n; i++) { const tt = i * dt;
    if (!dead && tt >= tDead) { dead = true; v = -260; }
    if (!dead) { let tg = live.find(p => p.tp + half > tt) || live[live.length - 1] || {gy: 470}; if (hitp && tt > hitp.tp - 2.2) { const prev = [...live].reverse().find(p => p.tp < hitp.tp); tg = prev || tg; }
      const aim = tg.gy + 40 + 14 * Math.sin(tt * 2.1 + (tg.tp || 0)); if (y + v * .05 > aim && v > -120) v = -FLAP; v += G * dt; y += v * dt; if (y < 60) { y = 60; v = 0; } }
    else { v += G * 1.25 * dt; y += v * dt; if (y > GY - MS / 2 + 4) { y = GY - MS / 2 + 4; v = 0; if (tLand > 1e8) tLand = tt; } }
    Y[i] = y; V[i] = v; }
  const r = {Y, V, tDead, tLand, at: t => { const i = clamp(Math.floor(t / dt), 0, n - 1); const vv = V[i]; const d = t >= tDead; return {y: Y[i], v: vv, dead: d, rot: d ? clamp((t - tDead) * 420 - 20, -20, 90) : clamp(-22 + Math.max(0, vv + 260) / 6.5, -22, 88)}; }};
  SIM.set(key, r); return r; };
// pipes of the endless game behind a device: one pair every 1.9 s of film time, heights from a fixed sequence
const livePipes = (T0, dur) => { const o = []; const k0 = Math.floor(T0 / LP) + 1; for (let k = k0; k * LP - T0 < dur + 9; k++) o.push({tp: k * LP - T0 + .0001, gy: 300 + Math.round(rnd(k * 1.37 + 5) * 300 / U) * U}); return o; };
// ---- type
export const PT = ({children, s = 64, c = '#fff', f = TH.pix, ol = INK, sh = true, w = 400, lh = 1.25, ls = 0, mw = 1760, style}) => { const txt = String(children ?? ''); const len = Math.max(1, ...txt.split('\n').map(l => l.length)); const fs = f === TH.pix ? Math.min(s, Math.floor(mw / len)) : s;
  const base = {fontFamily: f, fontSize: fs, fontWeight: w, lineHeight: lh, letterSpacing: ls, whiteSpace: 'pre'}; const sw = Math.max(8, Math.round(fs * (f === TH.pix ? .2 : .26)));
  return <div style={{position: 'relative', ...base, ...style}}>{ol && <div aria-hidden style={{position: 'absolute', left: 0, top: 0, right: 0, color: ol, WebkitTextStroke: `${sw}px ${ol}`, textShadow: sh ? `0 ${Math.max(4, Math.round(fs * .09))}px 0 ${ol}` : undefined}}>{children}</div>}<div style={{position: 'relative', color: c}}>{children}</div></div>; };
const pop = (t, at, d = .28) => { const k = seg(t, at, at + d); return {opacity: t < at ? 0 : 1, transform: `scale(${k < 1 ? .6 + .5 * Math.sin(k * Math.PI * .62) / Math.sin(Math.PI * .62) * 1 : 1})`}; };
const rise = (t, at, d = .4, dy = 40) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `translateY(${(1 - k) * dy}px)`}; };
const fmt = (v, e) => { const d = e.dec ?? 0; const s = d ? v.toFixed(d) : Math.round(v).toLocaleString('en-US'); return (e.pre || '') + s + (e.unit || ''); };
const rollv = (t, c, sc) => { if (!sc) return null; const steps = sc.steps || [{at: sc.at ?? .4, to: sc.to, dur: sc.dur ?? 1.4}]; let v = sc.from ?? 0; for (const s of steps) { const a = A(c, s.at, .4); if (t >= a) v = lerp(v, s.to, eo(seg(t, a, a + (s.dur ?? 1.4)))); } return v; };
// ---- the world. Everything in a scene sits in it: sky, clouds, city, bushes, pipes, the marker, the ground, then the interface.
export const World = ({t, T0 = 0, dur = 10, mood = 'day', pipes, live, still, dim = 0, marker = true, mc, flock = 0, front, children, mxy, zoom}) => { const P = PAL[mood]; const tl = tiles(mood);
  const ps = pipes || (live ? livePipes(T0, dur) : []); const key = (pipes ? JSON.stringify(pipes) : 'L' + T0.toFixed(2)) + '|' + dur.toFixed(2);
  const sm = (!still && marker && !mxy) ? simulate(ps, dur, key) : null; const st = sm ? sm.at(t) : null; const tw = st && st.dead ? sm.tDead : t; const off = still ? 0 : (T0 + tw) * SPD; const bob = Math.sin((T0 + t) * 5) * 14;
  const m = mxy ? {x: mxy[0], y: mxy[1] + bob * .6, rot: mxy[2] || 0} : st ? {x: MX, y: st.y, rot: st.rot} : {x: MX, y: 470 + bob, rot: 0};
  const flash = st && st.dead ? clamp(1 - (t - sm.tDead) / .22) * .85 : 0; const shake = st && st.dead ? clamp(1 - (t - sm.tDead) / .3) : 0;
  return <AbsoluteFill style={{background: P.sky, overflow: 'hidden'}}><AbsoluteFill style={{transform: `translate(${shake * Math.sin(t * 90) * 9}px, ${shake * Math.cos(t * 70) * 7}px) ${zoom ? `scale(${zoom})` : ''}`}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" shapeRendering="crispEdges" style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={GY - 360} fill={P.sky}/><rect x={0} y={GY - 420} width={1920} height={420} fill={P.sky2}/>
      {P.star && Array.from({length: 46}, (_, i) => <rect key={i} x={Math.round(rnd(i + 200) * 320) * U} y={Math.round(rnd(i + 300) * 70) * U} width={U} height={U} fill={P.star} opacity={.35 + .55 * Math.abs(Math.sin((T0 + t) * (.6 + rnd(i) * 1.4) + i))}/>)}
      <Layer off={(still ? (T0 + t) * 14 : off * .08)}>{tl.cl}</Layer><Layer off={off * .18}>{tl.ci}</Layer><Layer off={off * .36}>{tl.bu}</Layer>
      {ps.map((p, i) => { const x = Math.round(MX + (p.tp - tw) * SPD - PW / 2); if (x < -PW - 30 || x > 1950) return null; const g = p.gap ?? GAP; return <g key={i}><Pipe x={x} y={p.gy - g / 2} P={P}/><Pipe x={x} y={p.gy + g / 2} up P={P}/></g>; })}
      {front}
      <Ground off={off} P={P}/>
    </svg>
    {ps.map((p, i) => { if (!p.label) return null; const x = MX + (p.tp - tw) * SPD; if (x < -500 || x > 2300) return null; return <div key={i} style={{position: 'absolute', left: x - 300, top: GY + 52, width: 600, textAlign: 'center'}}>
      <div style={{fontFamily: TH.pix2, fontWeight: 700, fontSize: p.ls ?? 58, color: INK, lineHeight: 1.05, whiteSpace: 'pre'}}>{p.label}</div>{p.sub && <div style={{fontFamily: TH.pix2, fontSize: 36, color: '#6b5a3c', marginTop: 6, whiteSpace: 'pre'}}>{p.sub}</div>}</div>; })}
    {flock > 0 && !still && Array.from({length: flock}, (_, i) => { const ph = rnd(i + 70) * 6, fx = 180 + rnd(i + 90) * 1560, per = .62 + rnd(i + 31) * .2; const u = (((T0 + t) + ph) % per) / per; const yy = 190 + rnd(i + 50) * 520 + (-FLAP * u * per + .5 * G * u * u * per * per) * .9; const vv = -FLAP + G * u * per;
      return <Marker key={i} x={fx} y={yy} rot={clamp(-22 + Math.max(0, vv + 260) / 6.5, -22, 60)} s={(8 + Math.floor(rnd(i + 12) * 5)) * U} c={['#f7d21e', '#f06a4a', '#59b8f0', '#b98cf2', '#f59ac0', '#ffffff', '#7fe07a', '#ffa22e'][i % 8]}/>; })}
    {marker && <Marker x={m.x} y={m.y} rot={m.rot} c={mc}/>}
    </AbsoluteFill>
    {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}}/>}
    {dim > 0 && <AbsoluteFill style={{background: `rgba(10,30,40,${dim})`}}/>}
    {children}</AbsoluteFill>; };
const Head = ({t, c, e, y = 70}) => <>{e.head && <div style={{position: 'absolute', left: 90, top: e.hy ?? y, ...rise(t, A(c, e.headAt, .2))}}><PT s={e.headS ?? 58}>{e.head}</PT></div>}
  {e.sub && <div style={{position: 'absolute', left: 94, top: (e.hy ?? y) + (e.headS ?? 58) * 1.25 * String(e.head || '').split('\n').length + 26, ...rise(t, A(c, e.subAt, A(c, e.headAt, .2) + .3))}}><PT s={e.subS ?? 40} f={TH.pix2} w={700} ol={INK}>{e.sub}</PT></div>}</>;
const Score = ({v, y = 64, s = 132, x = 960}) => <div style={{position: 'absolute', left: x - 700, width: 1400, top: y, textAlign: 'center'}}><PT s={s}>{v}</PT></div>;
// the cream scoreboard of the game, drawn fresh: dark outline, light inner edge, a shadow line under it
export const Panel = ({w, h, children, style}) => <div style={{position: 'relative', width: w, height: h, background: INK, boxSizing: 'border-box', padding: U, boxShadow: `0 ${2 * U}px 0 rgba(0,0,0,.28)`, ...style}}>
  <div style={{width: '100%', height: '100%', background: '#e9e0a2', boxSizing: 'border-box', border: `${U}px solid #f8f2c8`, borderBottomColor: '#c6b86a', borderRightColor: '#d6c97e', position: 'relative'}}>{children}</div></div>;
const Btn = ({children, c = '#f0683c', w}) => <div style={{background: INK, padding: U, boxShadow: `0 ${U}px 0 rgba(0,0,0,.3)`}}><div style={{background: '#fff', border: `${U}px solid #fff`, borderBottomColor: '#d9d9d9', padding: `${U}px ${5 * U}px`, minWidth: w, textAlign: 'center'}}><div style={{fontFamily: TH.pix, fontSize: 30, color: c, whiteSpace: 'pre'}}>{children}</div></div></div>;
const MED = {bronze: ['#d08a45', '#f0b578', '#9c5e25'], silver: ['#c8ccd0', '#f1f4f6', '#8d9499'], gold: ['#f3c41f', '#fff1a0', '#c08a10'], plat: ['#dff1ee', '#ffffff', '#9fb9b4'], none: ['#d3c88a', '#ddd39a', '#c3b672']};
export const Medal = ({m = 'gold', s = 132, t = 0}) => { const [a, b, d] = MED[m] || MED.gold; const r = s / 2; const g = Math.floor(((t * 1.3) % 3) * s); return <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} shapeRendering="crispEdges">{disc(r, r, r, INK, 'o')}{disc(r, r, r - U, d, 'd')}{disc(r, r - U / 2, r - 2 * U, a, 'a')}
  {m !== 'none' && <><rect x={r - 3 * U} y={r - 5 * U} width={3 * U} height={U} fill={b}/><rect x={r - 5 * U} y={r - 4 * U} width={2 * U} height={3 * U} fill={b}/><rect x={r - U} y={r - 2 * U} width={2 * U} height={4 * U} fill={d}/><rect x={r - 3 * U} y={r - 2 * U} width={6 * U} height={U} fill={d}/><rect x={r - 2 * U} y={r + 2 * U} width={4 * U} height={U} fill={d}/>
    {g < s && <rect x={g} y={r - 3 * U} width={U} height={2 * U} fill="#fff" opacity={.8}/>}</>}</svg>; };

// 1. the game running: pipes arrive at the marker on their cues, each one carrying a label on the ground and one point on the counter
const fb_run = ({t, cues: c, sd, T0, ...e}) => { const ps = (e.pipes || []).map(p => ({tp: A(c, p.at, 2), gy: lerp(280, 610, p.g ?? .5), hit: !!p.hit, label: p.label, sub: p.sub, ls: p.ls, gap: p.gap}));
  const fill = []; if (e.fill !== false) { const first = ps.length ? Math.min(...ps.map(p => p.tp)) : 99, last = ps.length ? Math.max(...ps.map(p => p.tp)) : -9; const dead = ps.some(p => p.hit);
    for (let k = 0; k * 1.9 + .6 < sd + 8; k++) { const tp = k * 1.9 - ((T0 || 0) % 1.9) + 1.9; if (ps.every(p => Math.abs(p.tp - tp) > 1.5) && !(dead && tp > last)) fill.push({tp, gy: 300 + Math.round(rnd(k * 2.3 + (e.seed || 1)) * 280 / U) * U}); } }
  const all = [...ps, ...fill].sort((a, b) => a.tp - b.tp); const hitp = ps.find(p => p.hit); const tD = hitp ? hitp.tp - (PW / 2 + MS / 2 - 8) / SPD : 1e9; const tt = Math.min(t, tD);
  const passed = (e.count === 'all' ? all : ps).filter(p => !p.hit && p.tp + .05 <= tt).length; const sv = e.score ? rollv(t, c, e.score) : (e.s0 ?? 0) + passed; const lastp = [...ps].reverse().find(p => !p.hit && p.tp <= tt); const bump = lastp ? 1 + .25 * clamp(1 - (tt - lastp.tp) / .18) : 1;
  return <World t={t} T0={T0} dur={sd} mood={e.mood} pipes={all} mc={e.mc}>
    {e.noScore || (e.over && t >= A(c, e.over.at, tD + .9)) ? null : <div style={{transform: `scale(${bump})`, transformOrigin: '960px 140px', position: 'absolute', inset: 0}}><Score v={e.score ? fmt(sv, e.score) : (e.vals ? (e.vals[passed - 1] ?? e.vals0 ?? '0') : sv)} s={e.scoreS ?? 132}/></div>}
    {e.scoreLabel && !(e.over && t >= A(c, e.over.at, tD + .9)) && <div style={{position: 'absolute', left: 0, width: 1920, top: 232, textAlign: 'center', ...rise(t, A(c, e.scoreLabelAt, .3))}}><PT s={38} f={TH.pix2} w={700}>{e.scoreLabel}</PT></div>}
    <Head t={t} c={c} e={e} y={e.hy ?? 300}/>
    {(e.pops || []).map((p, i) => <div key={i} style={{position: 'absolute', left: p.x ?? 1000, top: p.y ?? 420, ...pop(t, A(c, p.at))}}><PT s={p.s ?? 60} c={p.c || '#fff'}>{p.text}</PT>{p.sub && <PT s={36} f={TH.pix2} w={700} style={{marginTop: 14}}>{p.sub}</PT>}</div>)}
    {e.over && t >= A(c, e.over.at, tD + .9) && <Over t={t} c={c} e={{sc: 1.25, dy: -70, ...e.over}} at={A(c, e.over.at, tD + .9)}/>}
  </World>; };
// the scoreboard: a heading in the game's lettering, the panel with a medal and rows, two buttons
const Over = ({t, c, e, at}) => { const k = eo5(seg(t, at + .25, at + .75)); const rows = e.rows || []; const pw = e.pw ?? 980, ph = e.ph ?? ((e.stamp ? 210 : 100) + rows.reduce((a, r) => a + 66 + (r.s ?? 60) * 1.25 * String(r.v ?? '0').split('\n').length, 0));
  return <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', display: 'flex', transform: `translateY(${e.dy ?? -30}px) scale(${e.sc ?? 1.3})`}}>
    {e.title && <div style={{...pop(t, at), marginBottom: 34}}><PT s={e.titleS ?? 92} c={e.titleC || '#f8a62a'}>{e.title}</PT></div>}
    <div style={{opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 500}px)`}}><Panel w={pw} h={ph}>
      {e.medal !== false && <div style={{position: 'absolute', left: 52, top: 40}}><div style={{fontFamily: TH.pix, fontSize: 24, color: '#e86a3a', marginBottom: 20}}>{e.medalLabel || 'MEDAL'}</div>
        <div style={pop(t, A(c, e.medalAt, at + 1.0))}><Medal m={e.medal || 'gold'} s={e.medalS ?? 156} t={t}/></div></div>}
      <div style={{position: 'absolute', right: 52, top: 36, left: e.medal === false ? 52 : 290}}>{rows.map((r, i) => { const al = e.medal === false ? 'center' : 'right'; const mw = pw - (e.medal === false ? 150 : 400); const ra = A(c, r.at, at + .7 + i * .35); const v = r.to != null ? fmt(lerp(r.from ?? 0, r.to, eo(seg(t, ra, ra + (r.dur ?? 1.1)))), r) : r.v;
        return <div key={i} style={{textAlign: al, marginBottom: 16, opacity: t < ra ? 0 : 1}}><div style={{fontFamily: TH.pix, fontSize: 26, color: r.lc || '#e86a3a', whiteSpace: 'pre'}}>{r.label}</div><PT s={r.s ?? 60} mw={mw} c={r.c || '#fff'} style={{marginTop: 10, textAlign: al}}>{v}</PT></div>; })}</div>
      {e.stamp && t >= A(c, e.stamp.at) && <div style={{position: 'absolute', left: '50%', bottom: 26, transform: `translate(-50%,0) rotate(-5deg) scale(${1 + 1.2 * clamp(1 - (t - A(c, e.stamp.at)) / .16)})`, border: `${U}px solid ${e.stamp.c || '#d8362a'}`, padding: '14px 30px', background: 'rgba(233,224,162,.82)'}}><div style={{fontFamily: TH.pix, fontSize: e.stamp.s ?? 54, color: e.stamp.c || '#d8362a', whiteSpace: 'pre'}}>{e.stamp.text}</div></div>}
    </Panel></div>
    {e.btns && <div style={{display: 'flex', gap: 60, marginTop: 40, ...rise(t, A(c, e.btnAt, at + 1.3))}}>{e.btns.map((b, i) => <Btn key={i} c={b.c} w={260}>{b.t || b}</Btn>)}</div>}
    {e.note && <div style={{marginTop: 34, ...rise(t, A(c, e.noteAt, at + 1.6))}}><PT s={42} f={TH.pix2} w={700}>{e.note}</PT></div>}
  </AbsoluteFill>; };
const fb_over = ({t, cues: c, sd, T0, ...e}) => <World t={t} T0={T0} dur={sd} mood={e.mood} live={e.live !== false} dim={e.dim ?? .12} marker={e.marker !== false}><Over t={t} c={c} e={e} at={A(c, e.at, .2)}/></World>;
// 2. pipes as a bar chart: each bar is a pipe rising out of the ground; the value sits on its cap, the name on the sand
const fb_bars = ({t, cues: c, sd, T0, ...e}) => { const bars = e.bars || []; const n = bars.length; const bw = e.bw ?? PW; const span = e.span ?? Math.min(1500, n * 330); const x0 = (e.cx ?? 1010) - span / 2; const st = n > 1 ? span / (n - 1) : 0; const maxH = e.maxH ?? 560; const P = PAL[e.mood || 'day'];
  const hs = bars.map(b => { const a = A(c, b.at, .4); let h = b.v * maxH * eo5(seg(t, a, a + .7)); if (b.cut) { const ca = A(c, b.cut.at); h = lerp(h, b.cut.to * maxH, eo5(seg(t, ca, ca + .5))); } return {a, h: Math.round(h / U) * U}; });
  let cur = -1; bars.forEach((b, i) => { if (t >= hs[i].a + .3) cur = i; }); const xi = i => x0 + (n > 1 ? i * st : span / 2); let mxy = [x0 - 250, 420, 0];
  if (cur >= 0) { const prev = cur > 0 ? [xi(cur - 1), GY - hs[cur - 1].h - 13 * U - 70] : [x0 - 250, 420]; const k = eo(seg(t, hs[cur].a + .3, hs[cur].a + .85)); const to = [xi(cur), GY - hs[cur].h - 13 * U - (e.vs ?? 76) * 1.6 - 90]; mxy = [lerp(prev[0], to[0], k), lerp(prev[1], to[1], k) - Math.sin(k * Math.PI) * 120, k < 1 ? -18 : 0]; }
  const front = <>{bars.map((b, i) => hs[i].h > 0 ? <Pipe key={i} x={Math.round(xi(i) - bw / 2)} y={GY - hs[i].h - 13 * U} up P={b.dead ? PAL.night : P} h={hs[i].h}/> : null)}
    {e.line && t >= A(c, e.line.at, .3) && <g>{Array.from({length: 40}, (_, k) => <rect key={k} x={k * 48} y={GY - e.line.v * maxH - 13 * U} width={30} height={U} fill="#fff" opacity={.9 * seg(t, A(c, e.line.at, .3) + k * .01, A(c, e.line.at, .3) + k * .01 + .2)}/>)}</g>}</>;
  return <World t={t} T0={T0} dur={sd} mood={e.mood} still front={front} marker={e.marker !== false} mxy={mxy}>
    {bars.map((b, i) => <React.Fragment key={i}>{b.val != null && t >= hs[i].a + .25 && <div style={{position: 'absolute', left: xi(i) - 300, width: 600, textAlign: 'center', top: GY - hs[i].h - 13 * U - (b.vs ?? e.vs ?? 76) * 1.6 - 6, ...pop(t, hs[i].a + .45)}}><PT s={b.vs ?? e.vs ?? 76} c={b.c || '#fff'}>{b.val}</PT></div>}
      <div style={{position: 'absolute', left: xi(i) - 240, width: 480, textAlign: 'center', top: GY + 58, opacity: seg(t, hs[i].a, hs[i].a + .3)}}><div style={{fontFamily: TH.pix2, fontWeight: 700, fontSize: b.ls ?? e.ls ?? 50, color: INK, lineHeight: 1.05, whiteSpace: 'pre'}}>{b.label}</div>{b.sub && <div style={{fontFamily: TH.pix2, fontSize: 34, color: '#6b5a3c', marginTop: 4, whiteSpace: 'pre'}}>{b.sub}</div>}</div></React.Fragment>)}
    {e.line && t >= A(c, e.line.at, .3) && <div style={{position: 'absolute', right: 60, top: GY - e.line.v * maxH - 13 * U - 70, ...rise(t, A(c, e.line.at, .3) + .2)}}><PT s={40} f={TH.pix2} w={700}>{e.line.label}</PT></div>}
    <Head t={t} c={c} e={e}/></World>; };
// 3. the score as a counter, over the game running by itself (optionally a flock of other markers: the clones; an advertisement strip: the money)
const fb_score = ({t, cues: c, sd, T0, ...e}) => { const v = rollv(t, c, e.score); const at = A(c, e.at, .2); const land = e.score ? A(c, (e.score.steps || [e.score]).slice(-1)[0].at, .4) + ((e.score.steps || [e.score]).slice(-1)[0].dur ?? 1.4) : 0; const b = 1 + .12 * clamp(1 - Math.abs(t - land) / .16);
  return <World t={t} T0={T0} dur={sd} mood={e.mood} live flock={t >= A(c, e.flockAt, 0) ? (e.flock || 0) : 0} marker={!e.flock} dim={e.dim ?? .1}>
    {e.ad && <div style={{position: 'absolute', left: 460, top: 28, width: 1000, height: 96, background: INK, padding: U, boxSizing: 'border-box', ...rise(t, A(c, e.adAt, .1), .4, -60)}}><div style={{width: '100%', height: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: TH.pix2, fontWeight: 700, fontSize: 36, color: '#8a8f98'}}>{e.ad === true ? 'Advertisement' : e.ad}</div><div style={{fontFamily: TH.pix, fontSize: 20, color: '#fff', background: '#3f8fe0', padding: '10px 14px'}}>Ad</div></div></div>}
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${e.dy ?? -70}px)`}}>
      {e.over && <div style={rise(t, A(c, e.overAt, at))}><PT s={44} f={TH.pix2} w={700} style={{marginBottom: 24}}>{e.over}</PT></div>}
      {e.score && <div style={{opacity: t < at ? 0 : 1, transform: `scale(${b})`}}><PT s={e.s ?? 230} c={e.c || '#fff'}>{fmt(v, e.score)}</PT></div>}
      {e.big && <div style={pop(t, A(c, e.bigAt, at))}><PT s={e.s ?? 170} c={e.c || '#fff'} style={{textAlign: 'center'}}>{e.big}</PT></div>}
      {e.label && <div style={{marginTop: 36, ...rise(t, A(c, e.labelAt, at + .3))}}><PT s={e.labelS ?? 56} style={{textAlign: 'center'}}>{e.label}</PT></div>}
      {e.sub && <div style={{marginTop: 26, ...rise(t, A(c, e.subAt, at + .7))}}><PT s={44} f={TH.pix2} w={700} style={{textAlign: 'center'}}>{e.sub}</PT></div>}
    </AbsoluteFill></World>; };
// 4. the medal board: the four medals in a row with their thresholds, or a ranking in rows
const fb_medals = ({t, cues: c, sd, T0, ...e}) => { const it = e.items || []; const at = A(c, e.at, .2); const k = eo5(seg(t, at, at + .5)); const list = e.list; const pw = e.pw ?? (list ? 1240 : Math.max(900, it.length * 340 + 80)), ph = e.ph ?? (list ? 96 + it.length * 138 : 470);
  return <World t={t} T0={T0} dur={sd} mood={e.mood} live dim={e.dim ?? .14} marker={false}><AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${e.dy ?? -20}px) scale(${e.sc ?? 1.22})`}}>
    {e.title && <div style={{...pop(t, A(c, e.titleAt, at)), marginBottom: 36}}><PT s={e.titleS ?? 80} c={e.titleC || '#f8a62a'}>{e.title}</PT></div>}
    <div style={{opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 400}px)`}}><Panel w={pw} h={ph}>{list
      ? <div style={{padding: '34px 44px'}}>{it.map((r, i) => { const ra = A(c, r.at, at + .5 + i * .4); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 34, marginBottom: 22, opacity: t < ra ? 0 : 1, transform: `translateX(${(1 - eo5(seg(t, ra, ra + .35))) * 60}px)`}}>
          <Medal m={r.m || 'none'} s={108} t={t + i}/><div style={{flex: 1}}><div style={{fontFamily: TH.pix2, fontWeight: 700, fontSize: r.ls ?? 50, color: INK, whiteSpace: 'pre', lineHeight: 1.05}}>{r.label}</div>{r.sub && <div style={{fontFamily: TH.pix2, fontSize: 30, color: '#7a6a45', whiteSpace: 'pre'}}>{r.sub}</div>}</div>
          {r.val != null && <PT s={r.vs ?? 50} c={r.c || '#fff'}>{r.val}</PT>}</div>; })}</div>
      : <div style={{display: 'flex', justifyContent: 'space-around', padding: '52px 30px'}}>{it.map((r, i) => { const ra = A(c, r.at, at + .5 + i * .4); return <div key={i} style={{textAlign: 'center', width: 300, ...pop(t, ra)}}>
          <div style={{fontFamily: TH.pix, fontSize: 24, color: '#e86a3a', marginBottom: 22, whiteSpace: 'pre'}}>{r.label}</div><Medal m={r.m} s={156} t={t + i * .7}/><PT s={r.vs ?? 60} style={{marginTop: 20, textAlign: 'center'}}>{r.val}</PT>{r.sub && <div style={{fontFamily: TH.pix2, fontWeight: 700, fontSize: 30, color: '#7a6a45', marginTop: 10, whiteSpace: 'pre'}}>{r.sub}</div>}</div>; })}</div>}</Panel></div>
    {e.note && <div style={{marginTop: 34, ...rise(t, A(c, e.noteAt, at + 1.6))}}><PT s={42} f={TH.pix2} w={700}>{e.note}</PT></div>}
  </AbsoluteFill></World>; };
// 5. the gap as a threshold: one pair of pipes, the opening measured, its height changing on cue
const fb_gap = ({t, cues: c, sd, T0, ...e}) => { const P = PAL[e.mood || 'day']; const x = e.x ?? 1080; let gy = lerp(280, 610, (e.ys || [.5])[0]); (e.moves || []).forEach(m => { const a = A(c, m.at); gy = lerp(gy, lerp(280, 610, m.g), eo5(seg(t, a, a + .55))); }); gy = Math.round(gy / U) * U;
  let g = e.gap ?? GAP; (e.gaps || []).forEach(m => { const a = A(c, m.at); g = lerp(g, m.gap, eo5(seg(t, a, a + .5))); }); g = Math.round(g / U) * U; const ma = A(c, e.measureAt, .6); const mk = seg(t, ma, ma + .3);
  const fly = e.flyAt != null ? A(c, e.flyAt) : null; let mxy = [e.mx ?? 520, gy + 10, 0]; if (fly != null && t >= fly) { const k = seg(t, fly, fly + (e.flyDur ?? 1.6)); mxy = [lerp(e.mx ?? 520, 2100, k), gy + 20 - Math.abs(Math.sin(k * Math.PI * 3)) * 60, -15 + 30 * ((k * 3) % 1)]; if (e.bonk && k > .27) { const kb = seg(t, fly + (e.flyDur ?? 1.6) * .27, fly + (e.flyDur ?? 1.6) * .27 + .7); mxy = [x - PW / 2 - MS / 2 + 6, lerp(gy - g / 2 - 30, GY - MS / 2, kb * kb), 90 * kb]; } }
  const front = <><Pipe x={x - PW / 2} y={gy - g / 2} P={P}/><Pipe x={x - PW / 2} y={gy + g / 2} up P={P}/>
    {mk > 0 && <g opacity={mk}><rect x={x + PW / 2 + 60} y={gy - g / 2} width={U} height={g} fill="#fff"/><rect x={x + PW / 2 + 42} y={gy - g / 2} width={42} height={U} fill="#fff"/><rect x={x + PW / 2 + 42} y={gy + g / 2 - U} width={42} height={U} fill="#fff"/></g>}</>;
  return <World t={t} T0={T0} dur={sd} mood={e.mood} still front={front} mxy={mxy}>
    {e.tag && <div style={{position: 'absolute', left: x + PW / 2 + 110, top: gy - 70, ...rise(t, ma + .1)}}><PT s={e.tagS ?? 56}>{e.tag}</PT>{e.tagSub && <PT s={38} f={TH.pix2} w={700} style={{marginTop: 12}}>{e.tagSub}</PT>}</div>}
    {(e.pops || []).map((p, i) => <div key={i} style={{position: 'absolute', left: p.x ?? 110, top: p.y ?? 560, ...pop(t, A(c, p.at))}}><PT s={p.s ?? 54} c={p.c || '#fff'}>{p.text}</PT>{p.sub && <PT s={36} f={TH.pix2} w={700} style={{marginTop: 12}}>{p.sub}</PT>}</div>)}
    <Head t={t} c={c} e={e}/></World>; };
// 6. the title screen: lettering, the marker bobbing, the tap rings
const Tap = ({t, x, y}) => { const k = (t * 1.25) % 1; return <div style={{position: 'absolute', left: x, top: y}}>{[0, 1].map(i => <div key={i} style={{position: 'absolute', left: -60 - k * 30 * (i + 1), top: -60 - k * 30 * (i + 1), width: 120 + k * 60 * (i + 1), height: 120 + k * 60 * (i + 1), border: `${U}px solid #fff`, borderRadius: '50%', opacity: (1 - k) * .8, boxSizing: 'border-box'}}/>)}
  <div style={{position: 'absolute', left: -22, top: -22, width: 44, height: 44, background: '#fff', border: `${U}px solid ${INK}`, borderRadius: '50%', transform: `scale(${1 - .25 * Math.sin(k * Math.PI)})`}}/></div>; };
const fb_title = ({t, cues: c, sd, T0, ...e}) => { const at = A(c, e.at, .2); return <World t={t} T0={T0} dur={sd} mood={e.mood} mxy={e.live !== false ? undefined : [e.mx ?? 960, e.my ?? 650, 0]} live={e.live !== false} marker={e.marker !== false}>
  <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: e.top ?? 150}}>
    {e.over && <div style={rise(t, A(c, e.overAt, at))}><PT s={40} f={TH.pix2} w={700} style={{marginBottom: 26}}>{e.over}</PT></div>}
    <div style={pop(t, at)}><PT s={e.s ?? 120} c={e.c || '#fff'} style={{textAlign: 'center'}} lh={1.3}>{e.title}</PT></div>
    {e.sub && <div style={{marginTop: 34, ...rise(t, A(c, e.subAt, at + .5))}}><PT s={e.subS ?? 48} f={TH.pix2} w={700} style={{textAlign: 'center'}}>{e.sub}</PT></div>}
  </AbsoluteFill>{e.tap && <Tap t={t} x={e.tx ?? 1180} y={e.ty ?? 740}/>}</World>; };
// 7. words on the scoreboard panel: a quotation typed in the game's own lettering, over the game at night or by day
const fb_say = ({t, cues: c, sd, T0, ...e}) => { const at = A(c, e.at, .15); const k = eo5(seg(t, at, at + .5)); const lines = e.lines || [{text: e.text, at: e.typeAt ?? [at, .4], dur: e.type ?? 2.4}]; const pw = e.pw ?? 1420;
  return <World t={t} T0={T0} dur={sd} mood={e.mood || 'night'} live dim={e.dim ?? .2} marker={e.marker !== false}><AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${e.dy ?? -30}px) scale(${e.sc ?? 1.14})`}}>
    {e.title && <div style={{...pop(t, at), marginBottom: 30}}><PT s={e.titleS ?? 64} c={e.titleC || '#f8a62a'}>{e.title}</PT></div>}
    <div style={{opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 400}px)`}}><Panel w={pw} style={{height: 'auto'}}><div style={{padding: '44px 56px 40px'}}>
      {e.who && <div style={{fontFamily: TH.pix, fontSize: 24, color: '#e86a3a', marginBottom: 26, whiteSpace: 'pre'}}>{e.who}</div>}
      {lines.map((l, i) => { const la = Array.isArray(l.at) && typeof l.at[0] === 'number' ? l.at[0] + l.at[1] : A(c, l.at, at + .4); const n = Math.floor(clamp((t - la) / (l.dur ?? 2.4)) * l.text.length); return <div key={i} style={{fontFamily: TH.pix2, fontWeight: 700, fontSize: e.s ?? 58, color: l.c || INK, lineHeight: 1.22, marginBottom: 14}}>{l.text.slice(0, n)}<span style={{opacity: 0}}>{l.text.slice(n)}</span></div>; })}
      {e.by && <div style={{fontFamily: TH.pix2, fontSize: 34, color: '#7a6a45', marginTop: 18, ...rise(t, A(c, e.byAt, at + 1.2))}}>{e.by}</div>}</div></Panel></div>
    {e.btns && <div style={{display: 'flex', gap: 60, marginTop: 40, ...rise(t, A(c, e.btnAt, at + 1.3))}}>{e.btns.map((b, i) => <Btn key={i} c={b.c} w={260}>{b.t || b}</Btn>)}</div>}
  </AbsoluteFill></World>; };
// 8. a phone of the time over the game: a store chart where one row climbs, or a list of results that fills up, loses a row, gets blocked
const fb_phone = ({t, cues: c, sd, T0, ...e}) => { const at = A(c, e.at, .1); const k = eo5(seg(t, at, at + .6)); const W = 560, H = 960; const rows = e.rows || []; const RH = e.rh ?? 104; const ca = A(c, e.climbAt, 1.2), cd = e.dur ?? 2.2; const from = e.from ?? 20, to = e.to ?? 1; const ck = eo(seg(t, ca, ca + cd)); const rank = e.chart ? Math.round(lerp(from, to, ck)) : 0;
  const Row = ({r, y, ours, n}) => <div style={{position: 'absolute', left: 0, top: y, width: W - 44, height: RH, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', boxSizing: 'border-box', background: ours ? '#fff8d6' : '#fff', borderBottom: '2px solid #e4e4e8'}}>
    {n != null && <div style={{fontFamily: TH.font, fontWeight: 600, fontSize: 28, color: '#8e8e93', width: 44, textAlign: 'center'}}>{n}</div>}
    <div style={{width: 68, height: 68, borderRadius: 16, background: r.ic || '#c7c7cc', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ours && <Marker x={34} y={34} s={42}/>}</div>
    <div style={{flex: 1, minWidth: 0}}><div style={{fontFamily: TH.font, fontWeight: 600, fontSize: 25, color: r.gone ? '#b0b0b5' : '#111', whiteSpace: 'nowrap', overflow: 'hidden', textDecoration: r.gone ? 'line-through' : 'none'}}>{r.title}</div><div style={{fontFamily: TH.font, fontSize: 19, color: '#8e8e93', whiteSpace: 'nowrap'}}>{r.sub || 'Games'}</div></div>
    <div style={{fontFamily: TH.font, fontWeight: 700, fontSize: 19, color: r.gone ? '#b0b0b5' : r.block ? '#d8362a' : '#147efb', border: `2px solid ${r.gone ? '#d0d0d4' : r.block ? '#d8362a' : '#147efb'}`, borderRadius: 8, padding: '5px 12px', whiteSpace: 'nowrap'}}>{r.gone ? 'GONE' : r.block ? 'REJECTED' : (r.btn || 'FREE')}</div></div>;
  let body;
  if (e.chart) { const win0 = clamp(rank - 4, 1, 999); const ypos = n => (n - win0) * RH; const names = e.names || []; const others = Array.from({length: 9}, (_, i) => win0 + i).filter(n => n !== rank);
    body = <>{others.map(n => <Row key={n} n={ck >= 1 ? n : null} y={ypos(n)} r={{title: names[(n * 7) % Math.max(1, names.length)] || 'Another free game', ic: ['#ff9f0a', '#30b0c7', '#bf5af2', '#ff453a', '#34c759', '#5e5ce6', '#ac8e68'][n % 7]}}/>)}<Row n={ck >= 1 ? rank : null} y={ypos(rank)} ours r={{title: e.name || 'Flappy Bird', sub: e.nameSub || 'Games', ic: '#8fd8e6'}}/></>; }
  else body = <>{rows.map((r, i) => { const ra = A(c, r.at, .5 + i * .2); if (t < ra) return null; const gone = r.goneAt != null && t >= A(c, r.goneAt); const block = r.blockAt != null && t >= A(c, r.blockAt); const kk = eo5(seg(t, ra, ra + .3)); return <div key={i} style={{opacity: kk, transform: `translateY(${(1 - kk) * 30}px)`}}><Row y={i * RH} ours={r.ours && !gone} r={{...r, gone, block, ic: r.ic || ['#ff9f0a', '#30b0c7', '#bf5af2', '#ff453a', '#34c759', '#5e5ce6', '#ac8e68'][i % 7]}}/></div>; })}</>;
  const lines = e.lines || [];
  return <World t={t} T0={T0} dur={sd} mood={e.mood} live dim={e.dim ?? .22} marker={false}>
    <div style={{position: 'absolute', left: e.px ?? 230, top: 60 + (1 - k) * 900, width: W, height: H, background: '#18181b', borderRadius: 64, boxShadow: '0 30px 0 rgba(0,0,0,.25), inset 0 0 0 5px #3a3a3f', padding: '100px 22px 110px', boxSizing: 'border-box', opacity: clamp(k * 2)}}>
      <div style={{position: 'absolute', left: W / 2 - 50, top: 46, width: 100, height: 12, borderRadius: 6, background: '#33333a'}}/><div style={{position: 'absolute', left: W / 2 - 36, bottom: 22, width: 72, height: 72, borderRadius: '50%', border: '4px solid #3a3a3f', boxSizing: 'border-box'}}/>
      <div style={{width: '100%', height: '100%', background: '#fff', overflow: 'hidden', position: 'relative'}}>
        <div style={{height: 34, background: '#f7f7f9', fontFamily: TH.font, fontWeight: 600, fontSize: 17, color: '#111', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 14px'}}><span>{e.carrier || 'Carrier'}</span><span>{e.clock || '9:41'}</span><span>100%</span></div>
        <div style={{height: 70, background: '#f7f7f9', borderBottom: '2px solid #d8d8dc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: TH.font, fontWeight: 700, fontSize: 27, color: '#111'}}>{e.bar || 'Top Charts'}</div>
        {e.tabs && <div style={{height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, borderBottom: '2px solid #e4e4e8'}}>{e.tabs.map((tb, i) => <div key={i} style={{fontFamily: TH.font, fontWeight: 600, fontSize: 19, padding: '6px 22px', border: '2px solid #147efb', color: i === (e.tab ?? 1) ? '#fff' : '#147efb', background: i === (e.tab ?? 1) ? '#147efb' : '#fff', marginLeft: i ? -2 : 0}}>{tb}</div>)}</div>}
        <div style={{position: 'relative'}}>{body}</div></div></div>
    <div style={{position: 'absolute', left: (e.px ?? 230) + W + 90, top: e.ly ?? 250, right: 60}}>
      {e.head && <div style={rise(t, A(c, e.headAt, at + .3))}><PT s={e.headS ?? 66} mw={900}>{e.head}</PT></div>}
      {e.chart && <div style={{marginTop: 30, ...pop(t, ca + cd)}}><PT s={190} c={'#f8d21e'}>{'#' + to}</PT></div>}
      {e.score && <div style={{marginTop: 30, opacity: t < A(c, e.score.at, .4) ? 0 : 1}}><PT s={e.scoreS ?? 150} mw={900}>{fmt(rollv(t, c, e.score), e.score)}</PT></div>}
      {lines.map((l, i) => <div key={i} style={{marginTop: 26, ...rise(t, A(c, l.at, 1))}}><PT s={l.s ?? 46} f={TH.pix2} w={700} c={l.c || '#fff'}>{l.text}</PT></div>)}</div></World>; };
// the chapter card: the game's get-ready screen. Chapter number, title in the big lettering, the question typed on the scoreboard, tap rings.
export const FbChapter = ({t, dur, n, title, q, T0 = 0, mood}) => { const ty = Math.floor(clamp((t - .7) / 1.9) * q.length); const ta = 3.2;
  return <World t={t} T0={T0} dur={dur} mood={mood || (n % 2 ? 'day' : 'night')} mxy={[600, 560, 0]}>
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 96}}>
      <div style={rise(t, .2)}><PT s={44} c="#f8a62a">{'CHAPTER ' + n}</PT></div>
      <div style={{marginTop: 40, ...pop(t, ta)}}><PT s={title.length > 14 ? 96 : 124} style={{textAlign: 'center'}}>{title}</PT></div>
      <div style={{position: 'absolute', top: 640, opacity: seg(t, .4, .7)}}><Panel w={1280} style={{height: 'auto'}}><div style={{padding: '30px 44px', fontFamily: TH.pix2, fontWeight: 700, fontSize: 50, color: INK, textAlign: 'center', minHeight: 62}}>{q.slice(0, ty)}<span style={{opacity: (t * 2.5) % 1 < .5 && ty < q.length ? 1 : 0}}>_</span></div></Panel></div>
    </AbsoluteFill><Tap t={t} x={1320} y={520}/></World>; };
export const FBK = {fb_run, fb_over, fb_bars, fb_score, fb_medals, fb_gap, fb_title, fb_say, fb_phone};
