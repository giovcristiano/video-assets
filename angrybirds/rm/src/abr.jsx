// The realistic layer of the Angry Birds devices (27 Nov 2026, Gio: "the animations need to actually be REALISTIC").
//   Scenery    the game's world with depth: sun, haze, far mountains, tree lines, hills, grass blades, soil, foreground bushes, moving in parallax under a camera
//   TexBlock   wood, glass and stone with gradients, grain, bevels, glare, speckle, end caps and cracks once they have been hit
//   sim        real rigid-body physics (matter.js), stepped deterministically from zero for whatever frame is asked: blocks settle, the ball flies and hits,
//              the structure tumbles, slides and comes to rest; collisions give dust, debris and the camera shake
// No bird and no pig is drawn: the shot is a plain ball.
import React from 'react';
import {AbsoluteFill, Img, staticFile, OffthreadVideo, Sequence} from 'remotion';
import Matter from 'matter-js';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
export const G = 880, FLOOR = G - 12, INK = '#3a2410';
const MOOD = {
  day: {sky: ['#2f9fe6', '#7fcdf5', '#d9f3fb'], sun: '#fffbe0', far: ['#8fc3e6', '#b9dcf0'], mid: ['#5fae6b', '#3f8f52'], near: ['#86cf4a', '#4f9e2c'], grass: ['#a6e052', '#63b12e'], lit: 1},
  dusk: {sky: ['#d9573b', '#f39a55', '#fde0aa'], sun: '#fff1c2', far: ['#b9786e', '#e2a98a'], mid: ['#7c8f4c', '#5a6f38'], near: ['#8fb548', '#557f2a'], grass: ['#a9c956', '#5f8c2e'], lit: .93},
  night: {sky: ['#0b1430', '#1f3566', '#3f6394'], sun: '#dfe9ff', far: ['#243b63', '#35527f'], mid: ['#24554a', '#1b4038'], near: ['#3f7a3a', '#28562a'], grass: ['#4f8f44', '#2f6030'], lit: .72},
  storm: {sky: ['#4a5766', '#7d8b99', '#c3ccd4'], sun: '#eef2f5', far: ['#6f7f8e', '#93a2af'], mid: ['#557a5a', '#40604a'], near: ['#739f4e', '#4a7733'], grass: ['#86b356', '#527f35'], lit: .84}};
export const Defs = () => <defs>
  <linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6cf8b"/><stop offset=".18" stopColor="#e8b469"/><stop offset=".8" stopColor="#cf9148"/><stop offset="1" stopColor="#a96d2e"/></linearGradient>
  <linearGradient id="gWoodV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6cf8b"/><stop offset=".18" stopColor="#e8b469"/><stop offset=".8" stopColor="#cf9148"/><stop offset="1" stopColor="#a96d2e"/></linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3a8"/><stop offset=".25" stopColor="#ffd94a"/><stop offset=".8" stopColor="#f2b21c"/><stop offset="1" stopColor="#c98708"/></linearGradient>
  <linearGradient id="gStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5d9de"/><stop offset=".2" stopColor="#b6bbc2"/><stop offset=".85" stopColor="#8d939b"/><stop offset="1" stopColor="#6c7279"/></linearGradient>
  <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="rgba(225,247,255,.9)"/><stop offset=".35" stopColor="rgba(150,214,242,.62)"/><stop offset=".7" stopColor="rgba(120,196,232,.55)"/><stop offset="1" stopColor="rgba(190,234,250,.8)"/></linearGradient>
  <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8f7f"/><stop offset=".3" stopColor="#e9523f"/><stop offset="1" stopColor="#a52518"/></linearGradient>
  <linearGradient id="gDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a9098"/><stop offset=".3" stopColor="#666c74"/><stop offset="1" stopColor="#3b4047"/></linearGradient>
  <linearGradient id="gGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9f58c"/><stop offset=".3" stopColor="#8fd14f"/><stop offset="1" stopColor="#4f8f2a"/></linearGradient>
  <radialGradient id="gBall" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#ff9a86"/><stop offset=".35" stopColor="#e6402f"/><stop offset="1" stopColor="#8f1710"/></radialGradient>
  <pattern id="pGrain" width="220" height="36" patternUnits="userSpaceOnUse"><path d="M0 9 C 40 4, 70 14, 110 9 S 180 5, 220 9 M0 22 C 50 27, 90 17, 130 23 S 190 26, 220 22 M0 31 C 30 29, 80 34, 120 31 S 200 28, 220 31" fill="none" stroke="#9a6328" strokeWidth="1.6" opacity=".55"/><ellipse cx="62" cy="17" rx="9" ry="4" fill="none" stroke="#8a5622" strokeWidth="1.5" opacity=".5"/><ellipse cx="62" cy="17" rx="3.4" ry="1.6" fill="#8a5622" opacity=".5"/></pattern>
  <pattern id="pSpeck" width="90" height="70" patternUnits="userSpaceOnUse">{Array.from({length: 22}, (_, i) => <circle key={i} cx={rnd(i + 40) * 90} cy={rnd(i + 70) * 70} r={1 + rnd(i + 90) * 2.6} fill={i % 3 ? '#5f656c' : '#eef0f2'} opacity={.35}/>)}<path d="M8 50 l14 -6 l10 5 M52 18 l12 4 l9 -6" stroke="#5a6067" strokeWidth="1.4" fill="none" opacity=".45"/></pattern>
  <pattern id="pSoil" width="260" height="170" patternUnits="userSpaceOnUse">{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={rnd(i + 3) * 260} cy={rnd(i + 31) * 170} rx={4 + rnd(i + 5) * 15} ry={3 + rnd(i + 9) * 7} fill={i % 4 === 0 ? '#9a6a3a' : '#3f2410'} opacity={.38}/>)}<path d="M0 60 C 60 52, 120 70, 260 58 M0 120 C 80 128, 170 110, 260 122" stroke="#3f2410" strokeWidth="3" fill="none" opacity=".25"/></pattern>
  <filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="fHaze" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>;
const FILL = {w: 'url(#gWood)', g: 'url(#gGlass)', s: 'url(#gStone)', gold: 'url(#gGold)', r: 'url(#gRed)', k: 'url(#gDark)', gr: 'url(#gGreen)'};
const EDGE = {w: '#6f4317', g: '#3b8fb9', s: '#4c5157', gold: '#8f5c00', r: '#761810', k: '#22252a', gr: '#35671c'};
// one block, drawn around its centre (the caller places and rotates it)
export const TexBlock = ({w, h, m = 'w', label, ls = 34, cracked = 0, seed = 0}) => { const tall = h > w * 1.3; const x = -w / 2, y = -h / 2; const e = EDGE[m] || EDGE.w; const glass = m === 'g', wood = m === 'w', stone = m === 's';
  return <g>
    <rect x={x} y={y} width={w} height={h} rx={glass ? 3 : 5} fill={wood && tall ? 'url(#gWoodV)' : FILL[m] || FILL.w} stroke={e} strokeWidth={4.5}/>
    {wood && (tall ? <g transform="rotate(90)"><rect x={-h / 2 + 3} y={-w / 2 + 3} width={h - 6} height={w - 6} fill="url(#pGrain)" opacity={.9}/></g> : <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="url(#pGrain)" opacity={.9}/>)}
    {stone && <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="url(#pSpeck)"/>}
    {(wood || m === 'gold') && Math.max(w, h) > 120 && (tall ? <><rect x={x + 2.5} y={y + 2.5} width={w - 5} height={11} fill="rgba(90,52,16,.45)"/><rect x={x + 2.5} y={y + h - 13.5} width={w - 5} height={11} fill="rgba(90,52,16,.45)"/></> : <><rect x={x + 2.5} y={y + 2.5} width={12} height={h - 5} fill="rgba(90,52,16,.4)"/><rect x={x + w - 14.5} y={y + 2.5} width={12} height={h - 5} fill="rgba(90,52,16,.4)"/></>)}
    <path d={`M ${x + 6} ${y + 5.5} H ${x + w - 6}`} stroke="rgba(255,255,255,.62)" strokeWidth={3} strokeLinecap="round"/><path d={`M ${x + 5.5} ${y + 7} V ${y + h - 7}`} stroke="rgba(255,255,255,.3)" strokeWidth={2.5} strokeLinecap="round"/>
    <path d={`M ${x + 6} ${y + h - 5.5} H ${x + w - 6}`} stroke="rgba(0,0,0,.28)" strokeWidth={3} strokeLinecap="round"/><path d={`M ${x + w - 5.5} ${y + 7} V ${y + h - 7}`} stroke="rgba(0,0,0,.18)" strokeWidth={2.5} strokeLinecap="round"/>
    {glass && (() => { const sl = Math.min(w, h) * .55, gw = Math.max(8, Math.min(w, h) * .3); const yy0 = y + 5, yy1 = y + h - 5; const bar = (px, ww, o) => <polygon points={`${px},${yy0} ${px + ww},${yy0} ${px + ww - sl},${yy1} ${px - sl},${yy1}`} fill={`rgba(255,255,255,${o})`}/>;
      return <g clipPath="none"><svg x={x + 3} y={y + 3} width={w - 6} height={h - 6} viewBox={`${x + 3} ${y + 3} ${w - 6} ${h - 6}`} overflow="hidden">{bar(x + w * .3 + sl * .5, gw, .45)}{w > 120 && bar(x + w * .62 + sl * .5, gw * .45, .32)}</svg></g>; })()}
    {cracked > 0 && <g stroke={glass ? 'rgba(255,255,255,.95)' : 'rgba(40,24,8,.75)'} strokeWidth={glass ? 2.5 : 3} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(cracked)}>
      <path d={`M ${x + w * (.3 + rnd(seed) * .3)} ${y + 3} l ${w * .06} ${h * .34} l ${-w * .08} ${h * .22} l ${w * .05} ${h * .4}`}/><path d={`M ${x + w * (.3 + rnd(seed) * .3) + w * .06} ${y + h * .34} l ${w * .16} ${h * .12} M ${x + w * (.25 + rnd(seed) * .3)} ${y + h * .56} l ${-w * .14} ${h * .1}`}/></g>}
    {label && <text textAnchor="middle" y={ls * .36} fontFamily={TH.game} fontSize={ls} fill="#fff" stroke={INK} strokeWidth={ls * .2} paintOrder="stroke" strokeLinejoin="round">{label}</text>}
  </g>; };
export const Ball = ({x, y, r = 30, label, rot = 0, o = 1}) => <g transform={`translate(${x},${y})`} opacity={o}><circle r={r} fill="url(#gBall)" stroke="#5e0f0a" strokeWidth={5}/><g transform={`rotate(${rot})`}><path d={`M ${-r * .55} ${r * .35} A ${r * .65} ${r * .65} 0 0 0 ${r * .55} ${r * .35}`} fill="none" stroke="rgba(60,8,5,.35)" strokeWidth={4} strokeLinecap="round"/>
  {label && <text textAnchor="middle" y={r * .3} fontFamily={TH.game} fontSize={r * .9} fill="#fff" stroke="#5e0f0a" strokeWidth={5} paintOrder="stroke">{label}</text>}</g><ellipse cx={-r * .34} cy={-r * .4} rx={r * .3} ry={r * .17} fill="rgba(255,255,255,.7)" transform="rotate(-28)"/></g>;
export const Sling = ({x = 330, pouch, snap = 0}) => { const tl = [x - 38, G - 214], tr = [x + 38, G - 214]; const rest = [x, G - 196 + snap]; const p = pouch || rest; const st = Math.hypot(p[0] - x, p[1] - (G - 196)); const bw = clamp(13 - st * .03, 7, 13);
  const band = (a, c, w) => <line x1={a[0]} y1={a[1]} x2={p[0]} y2={p[1]} stroke={c} strokeWidth={w} strokeLinecap="round"/>;
  const fork = (w, c) => <g fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={`M ${x} ${G - 4} L ${x + 2} ${G - 122} L ${tl[0]} ${tl[1]}`}/><path d={`M ${x + 2} ${G - 122} L ${tr[0]} ${tr[1]}`}/></g>;
  return <g><ellipse cx={x + 10} cy={FLOOR + 6} rx={64} ry={11} fill="rgba(0,0,0,.28)"/>{band(tr, '#1f1208', bw + 3)}{band(tr, '#5a3418', bw - 3)}{fork(42, '#3f2410')}{fork(29, '#a8662c')}{fork(15, '#cf8f4a')}
    <path d={`M ${x - 5} ${G - 18} L ${x - 3} ${G - 112} M ${x - 26} ${G - 196} L ${x - 8} ${G - 138}`} stroke="#f0c088" strokeWidth={4.5} strokeLinecap="round" opacity={.8}/>
    {[G - 40, G - 76].map(yy => <path key={yy} d={`M ${x - 12} ${yy} q 12 6 26 0`} stroke="#6f4317" strokeWidth={3} fill="none" opacity={.7}/>)}
    {band(tl, '#1f1208', bw + 3)}{band(tl, '#6a3f1e', bw - 3)}<rect x={p[0] - 19} y={p[1] - 14} width={38} height={28} rx={9} fill="#2a180a" stroke="#120a04" strokeWidth={3}/></g>; };
const Cloud = ({x, y, s = 1, o = .95, shade = 'rgba(120,160,200,.35)'}) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><g fill={shade} transform="translate(0,12)"><ellipse cx={0} cy={6} rx={104} ry={36}/><ellipse cx={-70} cy={16} rx={64} ry={26}/><ellipse cx={74} cy={18} rx={70} ry={26}/></g>
  <g fill="#fff"><ellipse cx={0} cy={0} rx={100} ry={40}/><ellipse cx={-66} cy={12} rx={62} ry={28}/><ellipse cx={70} cy={14} rx={68} ry={28}/><ellipse cx={14} cy={-28} rx={56} ry={34}/><ellipse cx={-34} cy={-16} rx={44} ry={28}/></g></g>;
const ridge = (seed, y0, amp, n = 9) => { let d = `M -400 ${G + 60} L -400 ${y0}`; for (let i = 0; i <= n; i++) { const x = -400 + (2720 / n) * i; d += ` Q ${x - 2720 / n / 2} ${y0 - amp * (.3 + rnd(seed + i))} ${x} ${y0 - amp * .2 * rnd(seed + i * 3)}`; } return d + ` L 2320 ${G + 60} Z`; };
const trees = (seed, y0, n, s, c) => Array.from({length: n}, (_, i) => { const x = -300 + (2520 / n) * (i + rnd(seed + i) * .8), r = s * (.7 + rnd(seed + i * 2) * .7); return <g key={i} fill={c}><circle cx={x} cy={y0 - r * .9 - rnd(seed + i * 5) * 30} r={r}/><circle cx={x + r * .8} cy={y0 - r * .6 - rnd(seed + i * 5) * 30} r={r * .75}/><circle cx={x - r * .7} cy={y0 - r * .5 - rnd(seed + i * 5) * 30} r={r * .7}/></g>; });
// cam = {x: world x the view centres on, z: zoom, sh: shake px}
export const Scenery = ({t = 0, mood = 'day', sling = true, sx = 330, pouch, snap, under, over, children, cam, photo, dim}) => { const m = MOOD[mood] || MOOD.day; const z = cam?.z ?? 1, cx = cam?.x ?? 960; const sh = cam?.sh ?? 0; const shx = sh * Math.sin(t * 91), shy = sh * Math.cos(t * 77);
  const layer = k => { const zz = 1 + (z - 1) * k, xx = 960 + (cx - 960) * k; return `translate(${960 + shx * k} ${FLOOR + shy * k}) scale(${zz}) translate(${-xx} ${-FLOOR})`; };
  if (photo) return <AbsoluteFill style={{background: '#0b0d10', overflow: 'hidden'}}><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${1.04 + t * .004})`, filter: `brightness(${dim ?? .5}) saturate(.95)`}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 45%, rgba(6,8,12,.05) 30%, rgba(6,8,12,.6) 100%)'}}/><svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Defs/>{under}</svg>{children}</AbsoluteFill>;
  const drift = t * 7;
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${m.sky[0]} 0%, ${m.sky[1]} 46%, ${m.sky[2]} 82%)`, overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Defs/>
      <circle cx={1480} cy={210} r={330} fill={m.sun} opacity={.2} filter="url(#fSoft)"/><circle cx={1480} cy={210} r={mood === 'night' ? 52 : 74} fill={m.sun} opacity={mood === 'storm' ? .35 : .95}/>
      {mood === 'night' && Array.from({length: 70}, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 600} r={1.2 + rnd(i + 9) * 2.2} fill="#fff" opacity={.3 + .6 * rnd(i + 3) * (.7 + .3 * Math.sin(t * 2 + i))}/>)}
      <g transform={layer(.12)}>{mood !== 'night' && <><Cloud x={(300 + drift) % 2500 - 250} y={170} s={1.5} o={mood === 'storm' ? .6 : .95}/><Cloud x={(1200 + drift * .7) % 2500 - 250} y={100} s={1.0} o={mood === 'storm' ? .5 : .9}/><Cloud x={(1850 + drift * .5) % 2500 - 250} y={280} s={1.2} o={mood === 'storm' ? .45 : .85}/><Cloud x={(760 + drift * .4) % 2500 - 250} y={330} s={.7} o={.7}/></>}</g>
      <g transform={layer(.2)} filter="url(#fHaze)"><path d={ridge(3, G - 250, 260, 7)} fill={m.far[0]}/><path d={ridge(11, G - 170, 190, 8)} fill={m.far[1]} opacity={.9}/></g>
      <g transform={layer(.38)}><path d={ridge(21, G - 110, 120, 6)} fill={m.mid[1]}/>{trees(5, G - 120, 26, 34, m.mid[1])}<path d={ridge(29, G - 60, 90, 7)} fill={m.mid[0]}/>{trees(17, G - 70, 18, 30, m.mid[0])}</g>
      <g transform={layer(.62)}><path d={ridge(41, G - 14, 70, 5)} fill={m.near[1]}/>{trees(33, G - 22, 9, 46, m.near[1])}</g>
      <g transform={layer(1)}>
        <rect x={-900} y={G - 2} width={3720} height={420} fill="#6b3f1c"/><rect x={-900} y={G - 2} width={3720} height={420} fill="url(#pSoil)"/><rect x={-900} y={G + 96} width={3720} height={330} fill="rgba(40,20,6,.35)"/>
        <rect x={-900} y={G - 20} width={3720} height={52} fill={m.grass[1]}/><rect x={-900} y={G - 20} width={3720} height={22} fill={m.grass[0]}/><rect x={-900} y={G + 28} width={3720} height={9} fill="rgba(30,60,10,.45)"/>
        {Array.from({length: 124}, (_, i) => { const x = -900 + i * 30 + rnd(i) * 12, h = 16 + rnd(i + 7) * 20; return <path key={i} d={`M ${x} ${G - 16} q ${4 + rnd(i + 2) * 6} ${-h} ${10} ${-h * .2} q 6 ${-h * .8} 14 ${h * .2} L ${x + 26} ${G - 16} Z`} fill={i % 3 ? m.grass[0] : m.grass[1]}/>; })}
        {Array.from({length: 16}, (_, i) => { const x = -700 + i * 215 + rnd(i + 60) * 90; return <g key={i}><circle cx={x} cy={G - 24} r={6} fill={i % 2 ? '#fff' : '#ffe14d'}/><circle cx={x} cy={G - 24} r={2.4} fill="#f29a1c"/></g>; })}
        {under}{sling && <Sling x={sx} pouch={pouch} snap={snap}/>}{over}
      </g>
      <g transform={layer(1.25)} opacity={.96}>{[[-60, 70], [2000, 64], [150, 40]].map(([x, r], i) => <g key={i} fill="#2f6a22"><circle cx={x} cy={1040} r={r * 1.5}/><circle cx={x + r} cy={1060} r={r * 1.2}/><circle cx={x - r} cy={1070} r={r * 1.1}/></g>)}</g>
    </svg>
    <AbsoluteFill style={{background: `rgba(8,12,24,${1 - m.lit})`, mixBlendMode: 'multiply', pointerEvents: 'none'}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 85% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.28) 100%)', pointerEvents: 'none'}}/>
    {children}</AbsoluteFill>; };
// ---- physics. spec = {blocks: [{x, y, w, h, m, born}], shots: [{at, x0, y0, tx, ty, fly, miss}]}
const SIMS = new Map(); const GS = .001 * (1000 / 60) * (1000 / 60);
const DENS = {w: .0011, g: .0007, s: .0026, gold: .0011, r: .0011, k: .002, gr: .0011};
const mkSim = spec => { const {Engine, Bodies, Body, Composite, Events, Common} = Matter; Common._nextId = 0; Common._seed = 0;
  const engine = Engine.create(); engine.gravity.y = 1; engine.positionIterations = 12; engine.velocityIterations = 10; engine.enableSleeping = false;
  const ground = Bodies.rectangle(960, FLOOR + 300, 9000, 600, {isStatic: true, friction: 1, label: 'ground'}); const wallR = Bodies.rectangle(2460, 0, 200, 4000, {isStatic: true, label: 'ground'}); Composite.add(engine.world, [ground, wallR]);
  const blocks = spec.blocks.map((b, i) => Bodies.rectangle(b.x, b.y, b.w, b.h, {density: DENS[b.m] || .001, friction: .85, frictionStatic: 1.2, restitution: .04, slop: .02, label: 'b' + i}));
  const balls = spec.shots.map((s, k) => Bodies.circle(s.x0, s.y0, 30, {density: s.miss ? .004 : .03, restitution: .25, friction: .7, frictionAir: 0, label: 'ball' + k}));
  const st = {engine, step: 0, frames: [], blocks, balls, inB: blocks.map(() => false), inS: balls.map(() => false), out: blocks.map(() => false), outS: balls.map(() => false), trail: balls.map(() => ({pts: [], done: false})), puffs: [], hit: blocks.map(() => null), impact: balls.map(() => null)};
  Events.on(engine, 'collisionStart', ev => { for (const p of ev.pairs) { const a = p.bodyA, b = p.bodyB; const rv = Math.hypot(a.velocity.x - b.velocity.x, a.velocity.y - b.velocity.y); const tt = st.step / 60;
      for (const q of [a, b]) { if (q.label.startsWith('ball')) { const k = +q.label.slice(4); st.trail[k].done = true; if (st.impact[k] == null) st.impact[k] = tt; q.frictionAir = .02; } }
      const sup = p.collision.supports && p.collision.supports[0]; const px = sup ? sup.x : (a.position.x + b.position.x) / 2, py = sup ? sup.y : (a.position.y + b.position.y) / 2;
      if (rv > 3.2 && st.puffs.length < 90 && (a.label.startsWith('ball') || b.label.startsWith('ball') || st.puffs.filter(u => tt - u.t < .12).length < 3)) st.puffs.push({t: tt, x: px, y: py, s: Math.min(1.6, rv / 9), g: a.label === 'ground' || b.label === 'ground'});
      for (const q of [a, b]) if (q.label[0] === 'b' && q.label[1] !== 'a') { const i = +q.label.slice(1); const born = spec.blocks[i].born; if (rv > 6 && st.hit[i] == null && tt > (born ?? -9) + .7 && spec.shots.some(z => tt >= z.at)) st.hit[i] = tt; } } });
  return st; };
const advance = (st, spec, toStep) => { const {Engine, Body, Composite} = Matter;
  while (st.step < toStep) { const tt = st.step / 60;
    spec.blocks.forEach((b, i) => { if (!st.inB[i] && (b.born == null || tt >= b.born)) { st.inB[i] = true; if (b.born != null) Body.setPosition(st.blocks[i], {x: b.x, y: b.y - 150}); Composite.add(st.engine.world, st.blocks[i]); } });
    spec.blocks.forEach((b, i) => { if (b.die != null && st.inB[i] && !st.out[i] && tt >= b.die) { st.out[i] = true; Composite.remove(st.engine.world, st.blocks[i]); } });
    spec.shots.forEach((s, k) => { if (s.die != null && st.inS[k] && !st.outS[k] && tt >= s.die) { st.outS[k] = true; Composite.remove(st.engine.world, st.balls[k]); } });
    spec.shots.forEach((s, k) => { if (!st.inS[k] && tt >= s.at) { st.inS[k] = true; const N = Math.max(8, Math.round((s.fly ?? .85) * 60)); Body.setVelocity(st.balls[k], {x: (s.tx - s.x0) / N, y: (s.ty - s.y0) / N - GS * N / 2}); Composite.add(st.engine.world, st.balls[k]); } });
    Engine.update(st.engine, 1000 / 60); st.step++;
    st.balls.forEach((bl, k) => { if (st.inS[k] && !st.trail[k].done && st.step % 3 === 0) st.trail[k].pts.push([bl.position.x, bl.position.y, st.step / 60]); });
    if (st.step % 2 === 0) st.frames.push({b: st.blocks.map((q, i) => st.inB[i] && !st.out[i] ? [q.position.x, q.position.y, q.angle * 57.29578] : null), s: st.balls.map((q, k) => st.inS[k] && !st.outS[k] ? [q.position.x, q.position.y, q.angle * 57.29578] : null)}); } };
export const simAt = (spec, t) => { const key = JSON.stringify(spec); let st = SIMS.get(key); if (!st) { st = mkSim(spec); SIMS.set(key, st); } const f = Math.max(0, Math.floor(t * 30 + 1e-6)); if (st.frames.length <= f) advance(st, spec, (f + 1) * 2); return {fr: st.frames[f], st}; };
export const Dust = ({t, puffs}) => <>{puffs.map((u, i) => { const k = (t - u.t) / (.55 + u.s * .25); if (k < 0 || k > 1) return null; const n = u.g ? 7 : 5;
  return <g key={i} opacity={(1 - k) * .9}>{Array.from({length: n}, (_, j) => { const a = (u.g ? Math.PI : 0) + (j / (n - 1) - .5) * (u.g ? 2.6 : 6.2) - Math.PI / 2 + rnd(i * 7 + j) * .5, d = (20 + 80 * u.s) * eo(k) * (.6 + rnd(i + j * 3) * .7);
      return <circle key={j} cx={u.x + Math.cos(a) * d} cy={u.y + Math.sin(a) * d * (u.g ? .55 : 1) - k * 14} r={(10 + 20 * u.s) * (1 - k * .5) * (.6 + rnd(j + i) * .6)} fill={u.g ? '#e9dcc4' : '#fff'} opacity={.8}/>; })}
    {Array.from({length: 4}, (_, j) => { const a = -Math.PI / 2 + (rnd(i * 3 + j) - .5) * 2.6, d = (60 + 150 * u.s) * k; return <rect key={'d' + j} x={u.x + Math.cos(a) * d} y={u.y + Math.sin(a) * d + 260 * k * k} width={9} height={5} fill={j % 2 ? '#c98d43' : '#8a5424'} transform={`rotate(${k * 500 + j * 40} ${u.x + Math.cos(a) * d} ${u.y + Math.sin(a) * d + 260 * k * k})`}/>; })}</g>; })}</>;
export const Shadow = ({x, y, w, h, rot = 0}) => { const a = rot * Math.PI / 180; const half = Math.abs(Math.cos(a)) * w / 2 + Math.abs(Math.sin(a)) * h / 2; const bottom = y + Math.abs(Math.sin(a)) * w / 2 + Math.abs(Math.cos(a)) * h / 2; const o = clamp(.3 - (FLOOR - bottom) / 700, 0, .3); return o <= .01 ? null : <ellipse cx={x + 8} cy={FLOOR + 5} rx={half * 1.02 + 6} ry={9} fill={`rgba(0,0,0,${o})`}/>; };

// ---- zvid: real footage (27 Nov 2026, Gio: "find anything like ANYTHING ... add it everywhere"). Muted clips cut by h1/cut.py to exactly the seconds they are on screen.
//   full   a 1080p clip fills the frame
//   frame  a clip under 1080p keeps its own size inside a monitor of its era, over a blurred copy of itself (never enlarged)
//   phone  vertical footage inside a phone, over a blurred copy of itself
const A2 = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
export const ZVid = ({t, c, src, at = 0, out, w = 1920, h = 1080, label, sub, credit, fade = .25, labAt}) => { const a = A2(c, at, 0); if (t < a) return null; const o = seg(t, a, a + fade); const f0 = Math.round(a * 30); const file = staticFile(`a/vid/${src}.mp4`); const la = A2(c, labAt, a + .35);
  const full = h >= 1070 && w >= h; const tall = h > w; const vid = st => <Sequence from={f0} layout="none"><OffthreadVideo src={file} muted style={st}/></Sequence>;
  const lab = (label || sub) && <><AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(6,6,7,.78) 0%, rgba(6,6,7,.3) 20%, rgba(6,6,7,0) 40%)'}}/><div style={{position: 'absolute', left: 120, bottom: 96, opacity: seg(t, la, la + .4)}}>
      {label && <div style={{fontFamily: TH.font, fontWeight: TH.labW, fontSize: 60, color: '#fff', lineHeight: 1.12, textShadow: '0 3px 30px rgba(0,0,0,.7)', whiteSpace: 'pre'}}>{label}</div>}
      {sub && <div style={{fontFamily: TH.font, fontSize: 28, color: 'rgba(255,255,255,.8)', marginTop: 12, textShadow: '0 2px 16px rgba(0,0,0,.8)', whiteSpace: 'pre'}}>{sub}</div>}</div></>;
  const cr = credit && <div style={{position: 'absolute', right: 30, bottom: 20, fontFamily: TH.font, fontSize: 15, color: 'rgba(255,255,255,.62)', textShadow: '0 1px 8px rgba(0,0,0,.95)', whiteSpace: 'pre', opacity: seg(t, a + .5, a + 1)}}>{credit}</div>;
  if (full) return <AbsoluteFill style={{opacity: o, background: '#000'}}>{vid({position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover'})}{lab}{cr}</AbsoluteFill>;
  const back = <>{vid({position: 'absolute', left: -160, top: -90, width: 2240, height: 1260, objectFit: 'cover', filter: 'blur(38px) brightness(.42) saturate(1.1)'})}<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,.55) 100%)'}}/></>;
  if (tall) { const ph = Math.min(960, h), pw = Math.round(ph * w / h); const x = (1920 - pw) / 2, y = (1080 - ph) / 2 - 10;
    return <AbsoluteFill style={{opacity: o, background: '#000', overflow: 'hidden'}}>{back}<div style={{position: 'absolute', left: x - 22, top: y - 22, width: pw + 44, height: ph + 44, borderRadius: 56, background: 'linear-gradient(160deg,#2b2b2e,#0b0b0c)', boxShadow: '0 40px 90px rgba(0,0,0,.6), inset 0 0 0 4px #5d6066'}}/>
      <div style={{position: 'absolute', left: x, top: y, width: pw, height: ph, borderRadius: 36, overflow: 'hidden', background: '#000'}}>{vid({width: pw, height: ph, objectFit: 'cover'})}</div>{lab}{cr}</AbsoluteFill>; }
  if (w <= 720 && w > h) { const vh2 = 700, vw2 = Math.round(vh2 * w / h); const x2 = (1920 - vw2) / 2, y2 = 150;     // a 2009 phone held sideways: the footage is that phone's own screen size, shown on its screen
    return <AbsoluteFill style={{opacity: o, background: '#000', overflow: 'hidden'}}>{back}<div style={{position: 'absolute', left: x2 - 150, top: y2 - 40, width: vw2 + 300, height: vh2 + 80, borderRadius: 90, background: 'linear-gradient(160deg,#2b2b2e,#0b0b0c)', boxShadow: '0 40px 100px rgba(0,0,0,.65), inset 0 0 0 5px #5d6066, inset 0 0 0 10px #17181a'}}/>
      <div style={{position: 'absolute', left: x2 + vw2 + 38, top: y2 + vh2 / 2 - 38, width: 76, height: 76, borderRadius: 38, border: '4px solid #3a3c41', boxSizing: 'border-box'}}/><div style={{position: 'absolute', left: x2 - 86, top: y2 + vh2 / 2 - 50, width: 12, height: 100, borderRadius: 6, background: '#2f3136'}}/>
      <div style={{position: 'absolute', left: x2, top: y2, width: vw2, height: vh2, overflow: 'hidden', background: '#000'}}>{vid({width: vw2, height: vh2, objectFit: 'cover'})}</div>{lab}{cr}</AbsoluteFill>; }
  const k = Math.min(1, 1500 / w, 844 / h); const vw = Math.round(w * k), vh = Math.round(h * k); const x = (1920 - vw) / 2, y = 62;
  return <AbsoluteFill style={{opacity: o, background: '#000', overflow: 'hidden'}}>{back}
    <div style={{position: 'absolute', left: x - 26, top: y - 26, width: vw + 52, height: vh + 70, borderRadius: 22, background: 'linear-gradient(180deg,#2a2c30,#141517)', boxShadow: '0 40px 100px rgba(0,0,0,.65), inset 0 0 0 2px #4a4d53'}}/>
    <div style={{position: 'absolute', left: 960 - 150, top: y + vh + 44, width: 300, height: 46, background: 'linear-gradient(180deg,#1b1c1f,#0c0d0e)', clipPath: 'polygon(22% 0, 78% 0, 100% 100%, 0 100%)'}}/><div style={{position: 'absolute', left: 960 - 6, top: y + vh + 20, width: 12, height: 12, borderRadius: 6, background: '#3a3d43'}}/>
    <div style={{position: 'absolute', left: x, top: y, width: vw, height: vh, overflow: 'hidden', background: '#000'}}>{vid({width: vw, height: vh, objectFit: 'cover'})}</div>{lab}{cr}</AbsoluteFill>; };
