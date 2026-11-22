// The Rockstar film's own devices: things that only make sense in a film about Rockstar and GTA.
// Cash the way GTA shows money, places on a GTA-style map with a GPS route, the wanted level, the top-down chase of the first Grand Theft Auto,
// and the real R* logo (official vector). Each is alone in its frame, with small sentence-case labels.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp} from './lib.jsx';
import {RS, T, fadeIn, fadeUp} from './rskit.jsx';
import MAP from './rsmap.json';
import ATL from './rsmap_atl.json';
export const MP = MAP.P;
export const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const Col = ({children, dy = 0}) => <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${dy}px)`}}>{children}</AbsoluteFill>;
const OUTLINE = (w, c = 'rgba(0,0,0,.92)') => [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1.3], [0, 1.3], [-1.3, 0], [1.3, 0]].map(([x, y]) => `${x * w}px ${y * w}px 0 ${c}`).join(', ');

// GTA's own way of showing money: the total ticks up, and each gain flashes as a green "+$" line that rises and fades.
export const Cash = ({t, c, at: at0 = .3, to, from = 0, dur = 2.2, s = 196, cap, capAt, sub, subAt, deltas = 4, dy = -18, cur = '$', dec, neg}) => { const at = A(c, at0); if (t < Math.min(at, A(c, capAt, at)) - .05) return null;
  const land = at + dur; const k = eo(seg(t, at, land)); const vv = lerp(from, to, k); const v = dec ? vv.toFixed(dec) : Math.round(vv).toLocaleString('en-US'); const sym = neg ? RS.red : RS.green; const pulse = t >= land ? lerp(1.03, 1, eo5(seg(t, land, land + .45))) : 1;
  const step = (to - from) / deltas;
  return <Col dy={dy}>
    {cap && <div style={fadeIn(t, A(c, capAt, at - .1), .5)}><T s={36} c={RS.sub} style={{marginBottom: 6}}>{cap}</T></div>}
    <div style={{position: 'relative', transform: `scale(${pulse})`, opacity: seg(t, at - .05, at + .2)}}>
      <T s={s} w={600} ls={-1} style={{whiteSpace: 'nowrap', textShadow: OUTLINE(4) + ', 0 14px 60px rgba(0,0,0,.6)'}}><span style={{color: sym}}>{cur}</span>{v}</T>
      {Array.from({length: deltas}, (_, i) => { const a = at + (i + .25) * dur / (deltas + .2); const kk = seg(t, a, a + 1.15); if (kk <= 0 || kk >= 1) return null;
        return <div key={i} style={{position: 'absolute', right: 10, top: s * 1.22, opacity: (1 - eo(kk)) * clamp((land - t) / .3), transform: `translateY(${-kk * 46}px)`}}>
          <T s={s * .24} w={600} c={sym} style={{whiteSpace: 'nowrap', textShadow: OUTLINE(2.5)}}>{step < 0 || neg ? '−' : '+'}{cur}{dec ? Math.abs(step).toFixed(dec) : Math.round(Math.abs(step)).toLocaleString('en-US')}</T></div>; })}
    </div>
    {sub && <div style={fadeUp(t, A(c, subAt, land + .2), .5, 10)}><T s={38} c={RS.sub} style={{marginTop: 18, whiteSpace: 'pre', textAlign: 'center'}}>{sub}</T></div>}
  </Col>; };

// a place on a GTA-style map: dark land, deep water, the GPS route drawn in GTA's purple, a yellow mission blip; the camera eases between keys [t, x, y, zoom]
const camAt = (keys, t) => { if (!keys || !keys.length) return [960, 540, 1]; if (t <= keys[0][0]) return keys[0].slice(1); for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, ...p] = keys[i - 1], [b, ...q] = keys[i]; const k = eio((t - a) / (b - a)); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), Math.exp(lerp(Math.log(p[2]), Math.log(q[2]), k))]; } return keys[keys.length - 1].slice(1); };
// world: the North Atlantic map (rsmap_atl.json: the US, Canada, Western Europe) instead of the UK one
export const Radar = ({t, c, keys = [[0, 960, 540, 1]], pins = [], routes = [], hl = {}, dim, world}) => { const K = keys.map(([a, ...r]) => [A(c, a), ...r]); const [x, y, z] = camAt(K, t);
  const M = world ? ATL : MAP; const pt = p => typeof p === 'string' ? M.P[p] : p;
  const S = ([px, py]) => [960 + (px - x) * z, 540 + (py - y) * z];
  return <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 85% at 50% 45%, #10222f 0%, ${RS.water} 70%)`}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
      <g transform={`translate(960 540) scale(${z}) translate(${-x} ${-y})`}>
        {M.countries.map((k, i) => { const h = hl[k.n]; const ho = h ? seg(t, A(c, h.at ?? h), A(c, h.at ?? h) + .8) : 0;
          return <path key={i} d={k.d} fill={ho ? `rgb(${lerp(36, 52, ho)},${lerp(39, 56, ho)},${lerp(44, 62, ho)})` : RS.land} stroke={RS.coast} strokeWidth={1.3 / z} strokeLinejoin="round"/>; })}
        {routes.map((r, i) => { const a = pt(r.a), b = pt(r.b); const at = A(c, r.at); const k = eio(seg(t, at, at + (r.d ?? 2.2))); if (k <= 0) return null;
          const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * (r.bend ?? .12), my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * (r.bend ?? .12); const d = `M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`;
          return <g key={i}><path d={d} pathLength={1} fill="none" stroke="#1a0b28" strokeWidth={17 / z} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - k}/>
            <path d={d} pathLength={1} fill="none" stroke={RS.purple} strokeWidth={9 / z} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - k}/></g>; })}
      </g>
    </svg>
    {pins.map((p, i) => { const at = A(c, p.at); if (t < at) return null; const [sx, sy] = S(pt(p.p)); const k = eo5(seg(t, at, at + .45)); const la = A(c, p.labAt, at + .25); const ring = seg(t, at, at + 1.2);
      return <React.Fragment key={i}>
        {!p.player && <div style={{position: 'absolute', left: sx - 34 * ring - 12, top: sy - 34 * ring - 12, width: 24 + 68 * ring, height: 24 + 68 * ring, borderRadius: '50%', border: `3px solid ${RS.yellow}`, opacity: (1 - ring) * .8}}/>}
        {p.player ? <svg style={{position: 'absolute', left: sx - 22, top: sy - 24, transform: `scale(${k})`}} width={44} height={48} viewBox="0 0 44 48"><path d="M22 2 L40 44 L22 34 L4 44 Z" fill="#fff" stroke="#000" strokeWidth={3} strokeLinejoin="round"/></svg>
          : <div style={{position: 'absolute', left: sx - 15, top: sy - 15, width: 30, height: 30, borderRadius: '50%', background: RS.yellow, border: '4px solid #000', transform: `scale(${k})`, boxShadow: '0 0 0 2px rgba(252,175,23,.35)'}}/>}
        {p.label && <div style={{position: 'absolute', left: sx + (p.side === 'left' ? -40 : 38), top: sy - 32 + (p.dy || 0), transform: p.side === 'left' ? 'translateX(-100%)' : 'none', textAlign: p.side === 'left' ? 'right' : 'left', ...fadeUp(t, la, .45, 10)}}>
          <T s={p.s ?? 44} w={500} style={{whiteSpace: 'nowrap', textShadow: '0 2px 18px rgba(0,0,0,.9), 0 0 4px rgba(0,0,0,.8)'}}>{p.label}</T>
          {p.sub && <div style={fadeIn(t, A(c, p.subAt, la + .3), .4)}><T s={27} c={RS.sub} style={{marginTop: 6, whiteSpace: 'nowrap', textShadow: '0 2px 12px rgba(0,0,0,.95)'}}>{p.sub}</T></div>}</div>}
      </React.Fragment>; })}
    {dim != null && <AbsoluteFill style={{background: `rgba(8,8,10,${dim})`}}/>}
  </AbsoluteFill>; };

// the wanted level: five stars that light one by one (the way GTA shows how much trouble you are in)
const STAR = 'M50 4 L61.8 37.6 L97.6 38.2 L69.1 59.8 L79.4 94 L50 73.6 L20.6 94 L30.9 59.8 L2.4 38.2 L38.2 37.6 Z';
export const Stars = ({t, c, at: at0 = .3, ats, n = 5, size = 168, gap = 34, cap, capAt, dy = -20}) => { const at = A(c, at0); if (t < at) return null; const lit = Array.from({length: n}, (_, i) => ats ? A(c, ats[i]) : at + .4 + i * .32); const all = Math.max(...lit);
  return <Col dy={dy}>
    <div style={{display: 'flex', gap, ...fadeIn(t, at, .4)}}>{lit.map((la, i) => { const k = eo5(seg(t, la, la + .3)); const on = t >= la; const fl = t > all + .5 && Math.floor((t - all) * 3) % 2 === 1;
      return <svg key={i} width={size} height={size} viewBox="0 0 100 100" style={{transform: `scale(${on ? lerp(1.25, 1, k) : 1})`, overflow: 'visible'}}>
        <path d={STAR} fill={on ? (fl ? '#9aa0a8' : '#ffffff') : 'rgba(255,255,255,.07)'} stroke={on ? '#000' : 'rgba(255,255,255,.28)'} strokeWidth={on ? 6 : 3} strokeLinejoin="round" style={{filter: on && !fl ? 'drop-shadow(0 0 18px rgba(255,255,255,.35))' : 'none'}}/></svg>; })}</div>
    {cap && <div style={fadeUp(t, A(c, capAt, all + .3), .5, 10)}><T s={36} c={RS.sub} style={{marginTop: 40}}>{cap}</T></div>}
  </Col>; };

// the top-down view of the first Grand Theft Auto: a police car chasing a getaway car round a block; the "you" marker sits on one of them
const BW = 470, BH = 240, SW = 112; const CX = [378, 960, 1542], CY = [188, 540, 892];
const LOOP = [[669, 364], [1251, 364], [1251, 716], [669, 716]]; const SEGL = LOOP.map((p, i) => { const q = LOOP[(i + 1) % 4]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }); const PER = SEGL.reduce((a, b) => a + b, 0);
const along = d => { d = ((d % PER) + PER) % PER; for (let i = 0; i < 4; i++) { if (d <= SEGL[i]) { const p = LOOP[i], q = LOOP[(i + 1) % 4]; const k = d / SEGL[i]; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI]; } d -= SEGL[i]; } return [...LOOP[0], 0]; };
const Car = ({x, y, r, cop, t}) => { const on = Math.floor(t * 5) % 2 === 0;
  return <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-44} y={-23} width={88} height={46} rx={11} fill={cop ? '#e9e9ec' : RS.yellow} stroke="#000" strokeWidth={3}/>
    <rect x={-8} y={-19} width={30} height={38} rx={6} fill={cop ? '#1a1b1f' : '#3b2c06'}/>
    {cop ? <><rect x={-30} y={-19} width={16} height={38} rx={4} fill="#1a1b1f"/><rect x={-4} y={-21} width={9} height={20} rx={2} fill={on ? '#ff3b3b' : '#5a1010'}/><rect x={-4} y={1} width={9} height={20} rx={2} fill={on ? '#1f3c75' : '#3d7bff'}/>
      <circle cx={0} cy={-11} r={30} fill={on ? 'rgba(255,60,60,.18)' : 'rgba(60,120,255,.18)'}/></> : <rect x={-34} y={-17} width={18} height={34} rx={4} fill="#3b2c06"/>}
  </g>; };
export const Chase = ({t, c, at: at0 = .2, flipAt, hitAt, speed = 430, gap = 250, youLabel = 'you', penalty = 'penalty', zoom = 1.75}) => { const at = A(c, at0); if (t < at) return null; const tt = t - at; const k = eo5(seg(t, at, at + .7));
  const dC = 380 + tt * speed, dP = dC - gap; const [cx, cy, cr] = along(dC), [px, py, pr] = along(dP);
  const fa = A(c, flipAt, 1e9), ha = A(c, hitAt, 1e9); const fk = eio(seg(t, fa, fa + .7)); const [mx, my] = [lerp(px, cx, fk), lerp(py, cy, fk) - 70 - Math.sin(fk * Math.PI) * 90];
  const hp = along(380 + (ha - at) * speed - gap); const hk = seg(t, ha, ha + .6); const Zs = ([x, y]) => [960 + (x - 960) * zoom, 540 + (y - 540) * zoom]; const [hsx, hsy] = Zs([hp[0] + 6 + 70, hp[1] - 34 - 40]); const [msx, msy] = Zs([lerp(px, cx, fk), lerp(py, cy, fk)]);   // the pedestrian sits where the police car will be at hitAt
  const peds = [[640, 250], [1290, 470], [1120, 330], [800, 760], [700, 600], [1300, 820]];
  return <AbsoluteFill style={{opacity: clamp(k * 1.4), background: '#121214'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}><g transform={`translate(960 540) scale(${zoom}) translate(-960 -540)`}>
      {CX.map((bx, i) => CY.map((by, j) => <g key={`${i}${j}`}><rect x={bx - BW / 2 - 10} y={by - BH / 2 - 10} width={BW + 20} height={BH + 20} rx={18} fill="#1d1e22"/>
        <rect x={bx - BW / 2 + 14} y={by - BH / 2 + 14} width={BW - 28} height={BH - 28} rx={8} fill="#25262b" stroke="#2f3036" strokeWidth={2}/>
        <rect x={bx - BW / 2 + 40} y={by - BH / 2 + 40} width={BW * .38} height={BH * .42} rx={4} fill="#2b2d33"/></g>))}
      {[669, 1251].map(x => <line key={x} x1={x} y1={0} x2={x} y2={1080} stroke="#3a3a3e" strokeWidth={3} strokeDasharray="26 22"/>)}
      {[364, 716].map(y => <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke="#3a3a3e" strokeWidth={3} strokeDasharray="26 22"/>)}
      {peds.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#d8c6a5" stroke="#000" strokeWidth={2}/>)}
      {ha < 1e8 && t >= ha - 2 && <circle cx={hp[0] + 6 + hk * 70} cy={hp[1] - 34 - hk * 40} r={9} fill={hk > 0 ? '#8d6b5a' : '#d8c6a5'} stroke="#000" strokeWidth={2} opacity={1 - hk * .6}/>}
      <Car x={cx} y={cy} r={cr} t={t}/><Car x={px} y={py} r={pr} cop t={t}/>
    </g></svg>
    {t >= ha && <div style={{position: 'absolute', left: hsx + 20, top: hsy - 60, ...fadeUp(t, ha + .1, .35, 10), opacity: 1 - seg(t, ha + 2.4, ha + 2.9)}}><T s={34} w={600} c={RS.red} style={{textShadow: '0 2px 12px rgba(0,0,0,.9)'}}>{penalty}</T></div>}
    <div style={{position: 'absolute', left: msx - 60, top: msy - 64 * zoom - 50 - Math.sin(fk * Math.PI) * 90, width: 120, textAlign: 'center', ...fadeIn(t, at + .6, .4)}}>
      <T s={34} w={600} style={{textShadow: '0 2px 12px rgba(0,0,0,.95)'}}>{youLabel}</T>
      <svg width={36} height={24} viewBox="0 0 36 24" style={{marginTop: 2}}><path d="M2 2 L18 20 L34 2" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"/></svg></div>
  </AbsoluteFill>; };

// the real Rockstar Games logo (official vector, Simple Icons), black on Rockstar's yellow
// the path is read from the official file (rm/public/a/logos/rockstargames.svg) by h1/build.py and passed in as `path`
export const RLogo = ({t, c, at: at0 = .2, size = 300, path}) => { const at = A(c, at0); if (t < at || !path) return null; const k = eo5(seg(t, at, at + .9));
  return <div style={{width: size, height: size, background: RS.yellow, borderRadius: size * .06, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.3), transform: `scale(${lerp(.94, 1, k)})`, boxShadow: '0 40px 120px rgba(0,0,0,.65)'}}>
    <svg viewBox="0 0 24 24" width={size * .74} height={size * .74}><path d={path} fill="#000"/></svg></div>; };

export const RSK = {cash: Cash, stars: Stars, chase: Chase, rlogo: RLogo};
