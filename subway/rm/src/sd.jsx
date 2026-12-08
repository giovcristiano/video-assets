// sd.jsx: the Stardew Valley film's own devices. Everything here is drawn for the video in the game's visual language (wooden menu frames, cream paper,
// dark maroon pixel type, a top-down tile farm) as original designs: no sprite is copied and no character, villager or animal is drawn.
// The interface devices sit over ConcernedApe's own published frames (the board puts the picture behind); sd_farm draws its own farm.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const PX = 'Pixelify Sans';
export const K = {ink: '#56160c', paper: '#ffdc94', paper2: '#f6c477', paper3: '#e9a955', wood: '#c4611a', woodL: '#f0a23c', woodD: '#7c300b', line: '#3d1505', gold: '#ffd23a', green: '#2fb53a', red: '#e0352b', blue: '#3f8be0', cream: '#fff3d2'};
const o = K.line, h_ = '#a8642a', m_ = '#cfd6dc';
const Tx = ({children, s = 44, c = K.ink, w = 600, sh = true, style}) => <div style={{fontFamily: PX, fontWeight: w, fontSize: s, color: c, lineHeight: 1.16, textShadow: sh ? `-${Math.max(2, s * .05)}px ${Math.max(2, s * .05)}px 0 rgba(150,84,30,.32)` : 'none', whiteSpace: 'pre-line', ...style}}>{children}</div>;
// white type with a dark outline, for labels that stand on the picture or the farm
const Out = ({children, s = 60, c = '#fff', style}) => <div style={{fontFamily: PX, fontWeight: 700, fontSize: s, color: c, lineHeight: 1.1, whiteSpace: 'pre', WebkitTextStroke: `${Math.max(6, s * .16)}px ${K.line}`, paintOrder: 'stroke fill', textShadow: `-4px 5px 0 rgba(0,0,0,.35)`, ...style}}>{children}</div>;
const pop = (t, at, d = .26) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : 1, transform: `scale(${lerp(.84, 1, k)})`}; };
const slide = (t, at, dx = -60, d = .3) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : 1, transform: `translateX(${(1 - k) * dx}px)`}; };
const Box = ({x, y, w, h, children, style, pad = 26, tone}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 12,
  background: `repeating-linear-gradient(0deg, rgba(255,255,255,.07) 0 4px, rgba(170,96,24,.05) 4px 8px), ${tone || K.paper}`,
  boxShadow: `0 0 0 6px ${K.line}, inset 0 0 0 5px ${K.woodL}, inset 0 0 0 13px ${K.wood}, inset 0 0 0 17px ${K.woodD}, -14px 16px 0 rgba(20,8,0,.3)`, padding: pad + 17, ...style}}>{children}</div>;
const Inset = ({children, style}) => <div style={{background: K.paper2, borderRadius: 6, boxShadow: `inset 0 0 0 4px ${K.paper3}, inset 5px 5px 0 4px rgba(124,48,11,.25)`, ...style}}>{children}</div>;
const fmt = (v, dec = 0) => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
const roll = (t, at, dur, to, from = 0, dec = 0) => fmt(lerp(from, to, eo(seg(t, at, at + dur))), dec);
// ---- small original pixel icons on a 16 x 16 grid: [x, y, w, h, colour]
const IC = {
  coin: [[4, 1, 8, 14, o], [2, 3, 12, 10, o], [4, 2, 8, 12, '#f7b500'], [3, 4, 10, 8, '#f7b500'], [5, 3, 6, 10, '#ffd84a'], [4, 5, 2, 3, '#fff4b0'], [7, 5, 2, 6, '#b87900'], [7, 5, 3, 1, '#b87900'], [7, 10, 3, 1, '#b87900'], [9, 8, 1, 2, '#b87900']],
  star: [[7, 1, 2, 14, o], [1, 6, 14, 3, o], [4, 4, 8, 8, o], [3, 11, 3, 3, o], [10, 11, 3, 3, o], [7, 2, 2, 11, '#ffd23a'], [2, 6, 12, 2, '#ffd23a'], [5, 5, 6, 6, '#ffd23a'], [4, 11, 2, 2, '#ffd23a'], [10, 11, 2, 2, '#ffd23a'], [6, 5, 2, 3, '#fff4b0']],
  heart: [[2, 3, 5, 5, '#e8363a'], [9, 3, 5, 5, '#e8363a'], [2, 5, 12, 4, '#e8363a'], [4, 9, 8, 2, '#e8363a'], [6, 11, 4, 2, '#e8363a'], [7, 13, 2, 1, '#e8363a'], [3, 4, 2, 2, '#ff9aa0']],
  check: [[1, 8, 3, 3, '#2fb53a'], [3, 10, 3, 3, '#2fb53a'], [5, 12, 3, 3, '#2fb53a'], [7, 10, 3, 3, '#2fb53a'], [9, 8, 3, 3, '#2fb53a'], [11, 6, 3, 3, '#2fb53a'], [12, 4, 3, 3, '#2fb53a']],
  cross: [[2, 2, 3, 3, '#e0352b'], [5, 5, 3, 3, '#e0352b'], [7, 7, 2, 2, '#e0352b'], [9, 9, 3, 3, '#e0352b'], [11, 11, 3, 3, '#e0352b'], [11, 2, 3, 3, '#e0352b'], [8, 5, 3, 3, '#e0352b'], [5, 8, 3, 3, '#e0352b'], [2, 11, 3, 3, '#e0352b']],
  sprout: [[7, 7, 2, 8, '#3c9a32'], [3, 4, 4, 3, '#58c043'], [9, 3, 4, 3, '#58c043'], [5, 6, 3, 2, '#58c043'], [8, 5, 3, 2, '#58c043']],
  turnip: [[6, 1, 1, 4, '#3c9a32'], [8, 0, 1, 5, '#3c9a32'], [10, 2, 1, 3, '#3c9a32'], [4, 5, 8, 6, '#f4e3b0'], [5, 11, 6, 2, '#f4e3b0'], [7, 13, 2, 2, '#e6cf90'], [5, 6, 2, 2, '#fff8dc']],
  melon: [[3, 4, 10, 9, '#f08aa0'], [4, 3, 8, 11, '#f08aa0'], [5, 5, 2, 2, '#ffc3d0'], [7, 1, 2, 3, '#3c9a32']],
  pumpkin: [[2, 5, 12, 8, '#f08a1c'], [3, 4, 10, 10, '#f08a1c'], [5, 4, 1, 10, '#c8650a'], [10, 4, 1, 10, '#c8650a'], [7, 1, 2, 3, '#3c9a32'], [4, 6, 1, 2, '#ffc06a']],
  berry: [[3, 7, 5, 5, '#3b5fd0'], [8, 6, 5, 5, '#3b5fd0'], [6, 10, 5, 5, '#3b5fd0'], [4, 8, 1, 1, '#9db4ff'], [9, 7, 1, 1, '#9db4ff'], [7, 11, 1, 1, '#9db4ff'], [6, 2, 2, 4, '#3c9a32'], [8, 2, 4, 2, '#58c043']],
  fish: [[3, 6, 8, 5, '#4aa3df'], [5, 5, 5, 7, '#4aa3df'], [11, 5, 2, 2, '#2f7fc0'], [11, 10, 2, 2, '#2f7fc0'], [12, 6, 2, 5, '#2f7fc0'], [4, 7, 1, 1, '#fff'], [5, 9, 5, 1, '#bfe3ff']],
  hoe: [[3, 12, 2, 2, h_], [5, 10, 2, 2, h_], [7, 8, 2, 2, h_], [9, 6, 2, 2, h_], [11, 4, 2, 2, h_], [10, 2, 5, 2, m_], [13, 2, 2, 5, m_]],
  can: [[4, 6, 8, 7, '#8fa3ad'], [5, 5, 6, 1, '#6d808a'], [12, 7, 3, 2, '#8fa3ad'], [14, 5, 1, 3, '#8fa3ad'], [1, 7, 3, 1, '#6d808a'], [1, 7, 1, 4, '#6d808a'], [1, 10, 3, 1, '#6d808a'], [5, 7, 2, 3, '#c9d6dc']],
  pick: [[3, 12, 2, 2, h_], [5, 10, 2, 2, h_], [7, 8, 2, 2, h_], [9, 6, 2, 2, h_], [6, 2, 8, 2, m_], [12, 4, 2, 6, m_], [4, 3, 2, 2, m_]],
  sword: [[2, 12, 3, 3, h_], [3, 9, 5, 1, '#e0a030'], [4, 10, 2, 2, '#e0a030'], [6, 8, 2, 2, m_], [8, 6, 2, 2, m_], [10, 4, 2, 2, m_], [12, 2, 2, 2, m_]],
  rod: [[2, 13, 2, 2, h_], [4, 11, 2, 2, h_], [6, 9, 2, 2, h_], [8, 7, 2, 2, h_], [10, 5, 2, 2, h_], [12, 3, 2, 2, h_], [13, 5, 1, 7, '#eee'], [12, 12, 2, 2, '#e8363a']],
  chest: [[2, 5, 12, 9, '#a8642a'], [2, 5, 12, 3, '#c98238'], [2, 8, 12, 1, o], [7, 7, 2, 3, '#ffd23a'], [2, 5, 1, 9, '#7a4416'], [13, 5, 1, 9, '#7a4416']],
  letter: [[2, 4, 12, 9, '#fff3d0'], [2, 4, 12, 1, '#c99a55'], [2, 12, 12, 1, '#c99a55'], [2, 4, 1, 9, '#c99a55'], [13, 4, 1, 9, '#c99a55'], [3, 5, 2, 1, '#c99a55'], [5, 6, 2, 1, '#c99a55'], [7, 7, 2, 1, '#c99a55'], [9, 6, 2, 1, '#c99a55'], [11, 5, 2, 1, '#c99a55'], [7, 9, 2, 2, '#e8363a']],
  note: [[6, 2, 7, 2, o], [6, 2, 2, 10, o], [11, 2, 2, 8, o], [3, 10, 5, 4, o], [8, 8, 5, 4, o]],
  code: [[5, 3, 2, 2, o], [3, 5, 2, 2, o], [1, 7, 2, 2, o], [3, 9, 2, 2, o], [5, 11, 2, 2, o], [9, 3, 2, 2, o], [11, 5, 2, 2, o], [13, 7, 2, 2, o], [11, 9, 2, 2, o], [9, 11, 2, 2, o]],
  brush: [[11, 1, 3, 3, '#e8363a'], [9, 3, 3, 3, '#e8363a'], [7, 5, 3, 3, m_], [5, 7, 3, 3, h_], [3, 9, 3, 3, h_], [2, 12, 2, 2, h_]],
  book: [[3, 2, 10, 12, '#8a4fd0'], [3, 2, 2, 12, '#6a35a8'], [6, 4, 5, 1, '#fff'], [6, 6, 5, 1, '#fff'], [3, 13, 10, 1, '#fff3d0']],
  pc: [[2, 2, 12, 9, o], [3, 3, 10, 7, '#6fd0ff'], [6, 11, 4, 2, o], [4, 13, 8, 1, o], [4, 4, 3, 1, '#fff']],
  phone: [[5, 1, 6, 14, o], [6, 3, 4, 9, '#6fd0ff'], [7, 13, 2, 1, '#aaa']],
  pad: [[1, 5, 14, 7, '#444b55'], [2, 4, 4, 1, '#444b55'], [10, 4, 4, 1, '#444b55'], [1, 11, 3, 2, '#444b55'], [12, 11, 3, 2, '#444b55'], [3, 7, 3, 1, '#ddd'], [4, 6, 1, 3, '#ddd'], [11, 6, 1, 1, '#e8363a'], [12, 8, 1, 1, '#58c043'], [10, 8, 1, 1, '#3b5fd0']],
  globe: [[4, 2, 8, 12, '#3f8be0'], [2, 4, 12, 8, '#3f8be0'], [5, 4, 3, 3, '#58c043'], [9, 7, 3, 4, '#58c043'], [4, 9, 2, 2, '#58c043']],
  cabin: [[2, 7, 12, 7, '#a8642a'], [1, 5, 14, 2, '#7a2e0a'], [3, 3, 10, 2, '#7a2e0a'], [5, 1, 6, 2, '#7a2e0a'], [7, 10, 2, 4, o], [4, 9, 2, 2, '#ffe58a'], [10, 9, 2, 2, '#ffe58a']],
  trophy: [[4, 2, 8, 6, '#ffd23a'], [2, 3, 2, 3, '#ffd23a'], [12, 3, 2, 3, '#ffd23a'], [6, 8, 4, 2, '#ffd23a'], [7, 10, 2, 2, '#c99a10'], [4, 12, 8, 2, '#c99a10'], [5, 3, 2, 3, '#fff4b0']],
  bug: [[5, 5, 6, 7, '#58c043'], [6, 3, 4, 2, '#3c9a32'], [3, 6, 2, 1, o], [11, 6, 2, 1, o], [3, 9, 2, 1, o], [11, 9, 2, 1, o], [4, 12, 2, 1, o], [10, 12, 2, 1, o], [6, 6, 1, 1, o], [9, 6, 1, 1, o]],
  lock: [[4, 7, 8, 7, '#c99a10'], [5, 3, 6, 1, '#888'], [5, 3, 1, 4, '#888'], [10, 3, 1, 4, '#888'], [7, 9, 2, 3, o]],
  clock: [[4, 2, 8, 12, o], [2, 4, 12, 8, o], [4, 3, 8, 10, '#fff3d0'], [3, 5, 10, 6, '#fff3d0'], [7, 4, 1, 5, o], [7, 8, 4, 1, o]],
  choc: [[3, 6, 10, 7, '#6b3a1e'], [3, 6, 10, 2, '#8a4f2a'], [5, 4, 2, 2, '#e8363a'], [9, 8, 2, 2, '#4a2510'], [5, 10, 2, 2, '#4a2510']],
  dice: [[3, 3, 10, 10, '#fff3d0'], [3, 3, 10, 1, o], [3, 12, 10, 1, o], [3, 3, 1, 10, o], [12, 3, 1, 10, o], [5, 5, 2, 2, o], [9, 9, 2, 2, o], [9, 5, 2, 2, o], [5, 9, 2, 2, o]],
  tv: [[2, 3, 12, 9, o], [3, 4, 10, 7, '#6fd0ff'], [5, 12, 6, 2, o]],
  car: [[2, 7, 12, 4, '#e8363a'], [4, 5, 7, 2, '#e8363a'], [5, 5, 2, 2, '#6fd0ff'], [8, 5, 2, 2, '#6fd0ff'], [3, 11, 3, 2, o], [10, 11, 3, 2, o]],
  flag: [[3, 2, 1, 13, o], [4, 2, 8, 5, '#e8363a'], [4, 3, 3, 2, '#ff9aa0']],
  sun: [[5, 5, 6, 6, '#ffd23a'], [7, 1, 2, 3, '#ffd23a'], [7, 12, 2, 3, '#ffd23a'], [1, 7, 3, 2, '#ffd23a'], [12, 7, 3, 2, '#ffd23a'], [3, 3, 2, 2, '#ffd23a'], [11, 3, 2, 2, '#ffd23a'], [3, 11, 2, 2, '#ffd23a'], [11, 11, 2, 2, '#ffd23a'], [6, 6, 2, 2, '#fff4b0']],
  leaf: [[4, 3, 7, 8, '#58c043'], [6, 2, 6, 6, '#58c043'], [3, 6, 4, 6, '#3c9a32'], [2, 12, 3, 2, h_], [6, 5, 4, 1, '#c8f0a0']],
  mouse: [[4, 2, 8, 12, '#ddd'], [4, 2, 8, 1, o], [4, 13, 8, 1, o], [3, 3, 1, 10, o], [12, 3, 1, 10, o], [7, 2, 1, 5, o], [4, 7, 8, 1, o]],
  yarn: [[3, 4, 10, 9, '#e87ab0'], [5, 3, 6, 11, '#e87ab0'], [4, 6, 8, 1, '#b84a80'], [4, 9, 8, 1, '#b84a80'], [6, 4, 1, 9, '#b84a80'], [11, 12, 3, 1, '#b84a80']],
  card: [[3, 1, 10, 14, o], [4, 2, 8, 12, '#fff3d0'], [5, 3, 6, 5, '#58c043'], [5, 9, 6, 1, o], [5, 11, 4, 1, o]],
  mic: [[6, 1, 4, 8, '#888'], [4, 6, 1, 4, o], [11, 6, 1, 4, o], [5, 10, 6, 1, o], [7, 11, 2, 3, o], [5, 14, 6, 1, o]],
};
const Ic = ({n, s = 64, style}) => <svg width={s} height={s} viewBox="0 0 16 16" shapeRendering="crispEdges" style={{display: 'block', flexShrink: 0, ...style}}>{(IC[n] || IC.star).map((q, i) => <rect key={i} x={q[0]} y={q[1]} width={q[2]} height={q[3]} fill={q[4]}/>)}</svg>;
const Slot = ({s = 96, children, on, style}) => <div style={{width: s, height: s, borderRadius: 6, background: on ? '#ffe9b0' : K.paper2, boxShadow: `inset 0 0 0 4px ${on ? K.red : K.paper3}, inset 6px 6px 0 2px rgba(124,48,11,.22)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flexShrink: 0, ...style}}>{children}</div>;

// ---- the date and clock box with the gold counter: the film's number device
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const clockTxt = hr => { const hh = Math.floor(hr) % 24, mm = Math.floor((hr % 1) * 6) * 10; const h12 = hh % 12 === 0 ? 12 : hh % 12; return `${h12}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`; };
const SdHud = ({t, c, at = 0, day, time, gold, label, sub, x = 960, y = 470, zk = 1.75, icon = 'sun', note}) => { const a = A(c, at, 0); if (t < a) return null;
  const tm = typeof time === 'object' && time ? lerp(time.from, time.to, seg(t, A(c, time.at, a + .3), A(c, time.at, a + .3) + (time.dur || 3))) : null; const g = gold || {}; const ga = A(c, g.at, a + .4);
  const gtxt = g.text ?? (g.to != null ? (g.pre || '') + roll(t, ga, g.dur ?? 1.4, g.to, g.from ?? 0, g.dec || 0) + (g.suf || '') : ''); const ang = tm != null ? lerp(-80, 80, clamp((tm - 6) / 20)) : lerp(-60, -20, clamp((t - a) / 12));
  const W = 560, H = 330; const landed = g.to != null && t >= ga + (g.dur ?? 1.4);
  return <AbsoluteFill><div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, width: W, height: H, transform: `scale(${zk})`, ...{}}}><div style={{position: 'absolute', inset: 0, ...pop(t, a)}}>
    <div style={{position: 'absolute', left: -150, top: 40, width: 190, height: 250, borderRadius: '125px 0 0 125px', background: K.wood, boxShadow: `0 0 0 6px ${K.line}, inset 0 0 0 5px ${K.woodL}, inset 0 0 0 12px ${K.woodD}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 26, top: 24, width: 300, height: 202, borderRadius: '101px 0 0 101px', background: `conic-gradient(from 180deg at 100% 50%, #2b3a8c 0deg, #f7b24a 40deg, #8fd6ff 80deg, #8fd6ff 130deg, #f08a3c 165deg, #2b3a8c 180deg)`}}/>
      <div style={{position: 'absolute', left: 150, top: 121, width: 120, height: 8, marginLeft: -118, background: K.line, transformOrigin: '118px 4px', transform: `rotate(${ang}deg)`, borderRadius: 4}}/>
      <div style={{position: 'absolute', left: 138, top: 111, width: 28, height: 28, borderRadius: 14, background: K.gold, boxShadow: `0 0 0 4px ${K.line}`}}/></div>
    <Box x={0} y={0} w={W} h={H} pad={8}>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: 74}}><Tx s={54}>{day}</Tx></div>
      <div style={{height: 5, background: K.paper3, margin: '0 6px'}}/>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 86, padding: '0 14px'}}><div style={{display: 'flex', gap: 10}}><Slot s={62}><Ic n={icon} s={46}/></Slot><Slot s={62}><Ic n="leaf" s={46}/></Slot></div><Tx s={50}>{tm != null ? clockTxt(tm) : time}</Tx></div>
      <Inset style={{height: 84, display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', transform: landed ? `scale(${lerp(1.04, 1, eo5(seg(t, ga + (g.dur ?? 1.4), ga + (g.dur ?? 1.4) + .35)))})` : 'none'}}><Ic n={g.icon || 'coin'} s={56}/><Tx s={gtxt.length > 10 ? 50 : 60} w={700} style={{flex: 1, textAlign: 'right', fontVariantNumeric: 'tabular-nums', letterSpacing: 2}}>{t >= ga - .05 ? gtxt : ''}</Tx></Inset>
    </Box></div></div>
    {label && <div style={{position: 'absolute', left: 0, width: 1920, top: y + H * zk / 2 + 44, display: 'flex', justifyContent: 'center', ...pop(t, A(c, (g.labAt), ga + .1))}}><div style={{position: 'relative'}}><Box x={0} y={0} w={'auto'} h={'auto'} pad={6} style={{position: 'relative', padding: '26px 54px'}}><Tx s={58} style={{textAlign: 'center', whiteSpace: 'pre'}}>{label}</Tx>{sub && <Tx s={36} c={'#8a4a1e'} sh={false} style={{textAlign: 'center', marginTop: 6, whiteSpace: 'pre'}}>{sub}</Tx>}</Box></div></div>}
    {note && <div style={{position: 'absolute', left: 0, width: 1920, top: y - H * zk / 2 - 150, display: 'flex', justifyContent: 'center', ...pop(t, a + .1)}}><Out s={64}>{note}</Out></div>}
  </AbsoluteFill>; };

// ---- rows in a menu: the shipping tally at the end of a day (amounts and a total), or a shop list (things and their prices or dates)
const SdRows = ({t, c, at = 0, title, rows = [], total, w = 1240, x, y, rh = 96, foot, footAt, s = 50, zk}) => { zk = zk ?? Math.min(1.36, 1780 / w); const a = A(c, at, 0); if (t < a) return null; const H = (title ? 104 : 20) + rows.length * (rh + 10) + (total ? rh + 46 : 0) + (foot ? 70 : 0) + 60; const X = x ?? (1920 - w) / 2, Y = y ?? Math.max(40, (1080 - H) / 2 - 10);
  const cur = rows.reduce((m, r, i) => t >= A(c, r.at, a + .2 + i * .25) ? i : m, -1);
  return <AbsoluteFill style={{transform: `scale(${zk})`, transformOrigin: '960px 540px'}}><div style={{position: 'absolute', inset: 0, transformOrigin: `${X + w / 2}px ${Y + H / 2}px`, ...pop(t, a)}}><Box x={X} y={Y} w={w} h={H}>
    {title && <div style={{height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={56} w={700}>{title}</Tx></div>}
    {rows.map((r, i) => { const ra = A(c, r.at, a + .2 + i * .25); const on = t >= ra; const val = r.to != null ? (r.pre || '') + roll(t, ra, r.dur ?? 1.0, r.to, r.from ?? 0, r.dec || 0) + (r.suf || '') : r.v;
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, height: rh, marginBottom: 10, opacity: on ? 1 : .0, ...(on ? slide(t, ra, -40, .25) : {})}}>
        <Slot s={rh - 8} on={i === cur}><Ic n={r.icon || 'star'} s={rh - 34}/></Slot>
        <div style={{flex: 1, minWidth: 0}}><Tx s={r.s ?? s} style={{whiteSpace: 'pre'}}>{r.label}</Tx>{r.sub && <Tx s={30} c={'#8a4a1e'} sh={false} style={{whiteSpace: 'pre'}}>{r.sub}</Tx>}</div>
        {val != null && <Inset style={{height: rh - 14, minWidth: r.vw ?? 300, padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12}}>{r.coin && <Ic n="coin" s={46}/>}<Tx s={r.vs ?? s} w={700} c={r.c || K.ink} style={{whiteSpace: 'pre', fontVariantNumeric: 'tabular-nums'}}>{val}</Tx></Inset>}</div>; })}
    {total && (() => { const ta = A(c, total.at, a + 1); const on = t >= ta; return <div style={{marginTop: 16, paddingTop: 16, borderTop: `5px solid ${K.paper3}`, display: 'flex', alignItems: 'center', gap: 18, height: rh, opacity: on ? 1 : 0}}>
      <Ic n={total.icon || 'coin'} s={rh - 20}/><Tx s={58} w={700} style={{flex: 1}}>{total.label}</Tx><Inset style={{height: rh - 8, minWidth: 340, padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', background: '#ffe9b0'}}><Tx s={64} w={700} c={total.c || K.ink} style={{fontVariantNumeric: 'tabular-nums', whiteSpace: 'pre'}}>{total.to != null ? (total.pre || '') + roll(t, ta, total.dur ?? 1.2, total.to, total.from ?? 0, total.dec || 0) + (total.suf || '') : total.v}</Tx></Inset></div>; })()}
    {foot && <div style={{marginTop: 14, ...pop(t, A(c, footAt, a + 1))}}><Tx s={38} c={'#8a4a1e'} sh={false} style={{textAlign: 'center'}}>{foot}</Tx></div>}
  </Box></div></AbsoluteFill>; };

// ---- a community-centre bundle: things to deliver, each slot filled and ticked on its cue; complete when the last one lands
const SdBundle = ({t, c, at = 0, title, items = [], foot, footAt, per = 5, ss = 170, done, zk}) => { const a = A(c, at, 0); if (t < a) return null; const rowsN = Math.ceil(items.length / per); const cols = Math.min(per, items.length); const w = Math.max(900, cols * (ss + 90) + 150); zk = zk ?? Math.min(1.34, 1780 / w); const H = 150 + rowsN * (ss + 96) + (foot ? 84 : 0) + 30; const X = (1920 - w) / 2, Y = (1080 - H) / 2 - 10;
  const all = items.every((it, i) => t >= A(c, it.at, a + .5 + i * .4)); const da = done != null ? A(c, done) : null;
  return <AbsoluteFill style={{transform: `scale(${zk})`, transformOrigin: '960px 540px'}}><div style={{position: 'absolute', inset: 0, transformOrigin: `960px 540px`, ...pop(t, a)}}><Box x={X} y={Y} w={w} h={H} tone={K.cream}>
    <div style={{height: 92, margin: '0 40px 22px', background: K.wood, borderRadius: 8, boxShadow: `0 0 0 5px ${K.woodD}, inset 0 6px 0 ${K.woodL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}><Ic n="star" s={50}/><Tx s={52} c={'#fff3d2'} sh={false} w={700} style={{textShadow: `-3px 3px 0 ${K.woodD}`}}>{title}</Tx><Ic n="star" s={50}/></div>
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '18px 90px'}}>{items.map((it, i) => { const ia = A(c, it.at, a + .5 + i * .4); const on = t >= ia; const k = eo5(seg(t, ia, ia + .3)); const bad = it.bad != null && t >= A(c, it.bad);
      return <div key={i} style={{width: ss, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Slot s={ss} on={on && !bad} style={{background: on ? '#fff0c2' : K.paper2}}>
        <div style={{opacity: on ? 1 : .22, filter: on ? 'none' : 'grayscale(1)', transform: `scale(${on ? lerp(1.5, 1, k) : 1})`}}><Ic n={it.icon || 'star'} s={ss - 56}/></div>
        {on && (it.bad == null || bad) && <div style={{position: 'absolute', right: -14, bottom: -14, transform: `scale(${lerp(0, 1, eo5(seg(t, (bad ? A(c, it.bad) : ia) + .12, (bad ? A(c, it.bad) : ia) + .4)))})`}}><div style={{width: 60, height: 60, borderRadius: 30, background: '#fff', boxShadow: `0 0 0 5px ${K.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic n={bad ? 'cross' : 'check'} s={40}/></div></div>}</Slot>
        <Tx s={it.ls ?? 32} sh={false} style={{textAlign: 'center', marginTop: 12, opacity: on ? 1 : .4, whiteSpace: 'pre-wrap', height: 78, width: ss + 76, marginLeft: -38, marginRight: -38}}>{it.label}{it.sub ? <span style={{color: '#8a4a1e', fontSize: 28}}>{'\n' + it.sub}</span> : null}</Tx></div>; })}</div>
    {foot && <div style={{...pop(t, A(c, footAt, a + 1.2))}}><Tx s={44} w={700} c={K.red} style={{textAlign: 'center'}}>{foot}</Tx></div>}
  </Box></div>
  {da != null && t >= da && <div style={{position: 'absolute', left: 0, width: 1920, top: Y - 86, display: 'flex', justifyContent: 'center', ...pop(t, da)}}><Out s={76} c={K.gold}>Bundle complete</Out></div>}
  </AbsoluteFill>; };

// ---- the calendar: a real month in the game's calendar page, days marked on their cue, a run of days swept through
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SdCal = ({t, c, at = 0, month, year, marks = [], sweep, foot, footAt, title}) => { const a = A(c, at, 0); if (t < a) return null; const first = new Date(year, month - 1, 1).getDay(); const n = new Date(year, month, 0).getDate(); const rowsN = Math.ceil((first + n) / 7); const cw = 158, chh = rowsN > 5 ? 96 : 112; const w = 7 * cw + 110, H = 196 + rowsN * chh + (foot ? 92 : 0) + 56; const X = (1920 - w) / 2, Y = (1080 - H) / 2 - 6;
  return <AbsoluteFill><div style={{position: 'absolute', inset: 0, transformOrigin: '960px 540px', ...pop(t, a)}}><Box x={X} y={Y} w={w} h={H} tone={K.cream}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, height: 88}}><Ic n="leaf" s={52}/><Tx s={60} w={700}>{title || `${MON[month - 1]} ${year}`}</Tx></div>
    <div style={{display: 'flex', marginTop: 6}}>{DAYS.map(d => <div key={d} style={{width: cw, textAlign: 'center'}}><Tx s={32} c={'#8a4a1e'} sh={false}>{d}</Tx></div>)}</div>
    <div style={{display: 'flex', flexWrap: 'wrap', width: 7 * cw, marginTop: 8}}>{Array.from({length: rowsN * 7}, (_, i) => { const d = i - first + 1; const ok = d >= 1 && d <= n; const mk = marks.find(m => m.d === d); const ma = mk ? A(c, mk.at, a + .6) : null; const on = mk && t >= ma;
      const sw = sweep && d >= sweep.from && d <= sweep.to ? seg(t, A(c, sweep.at, a + .5) + (d - sweep.from) * (sweep.per ?? .09), A(c, sweep.at, a + .5) + (d - sweep.from) * (sweep.per ?? .09) + .15) : 0;
      return <div key={i} style={{width: cw - 8, height: chh - 8, margin: 4, borderRadius: 6, background: !ok ? 'rgba(233,169,85,.25)' : on ? (mk.c || K.gold) : sw > 0 ? `rgba(120,200,90,${.25 + .5 * sw})` : K.paper, boxShadow: ok ? `inset 0 0 0 4px ${on ? K.red : K.paper3}` : 'none', position: 'relative', transform: on ? `scale(${lerp(1.18, 1, eo5(seg(t, ma, ma + .35)))})` : 'none', zIndex: on ? 2 : 1}}>
        {ok && <Tx s={on ? 46 : 36} w={on ? 700 : 500} sh={false} style={{position: 'absolute', left: 12, top: 6}}>{d}</Tx>}{on && <div style={{position: 'absolute', right: 8, bottom: 6}}><Ic n={mk.icon || 'star'} s={50}/></div>}</div>; })}</div>
    {foot && <div style={{marginTop: 12, ...pop(t, A(c, footAt, a + 1))}}><Tx s={46} w={700} style={{textAlign: 'center', whiteSpace: 'pre'}}>{foot}</Tx></div>}
  </Box></div></AbsoluteFill>; };

// ---- the fishing bar: the bobber and the catch in the water column, the progress bar beside it filling to a value
const SdFish = ({t, c, at = 0, to = 100, max = 100, runAt, dur = 1.8, label, sub, unit = '', dec = 0, icon = 'fish', top}) => { const a = A(c, at, 0); if (t < a) return null; const ra = A(c, runAt, a + .5); const k = eo(seg(t, ra, ra + dur)); const v = to * k; const H = 640; const by = 250 + Math.sin(t * 1.9) * 150 + Math.sin(t * 4.3) * 30, fy = by + 40 + Math.sin(t * 3.1 + 1) * 46;
  const col = v / max > .66 ? '#44d04a' : v / max > .33 ? '#f0c020' : '#f07020';
  return <AbsoluteFill><div style={{position: 'absolute', inset: 0, transformOrigin: '960px 540px', ...pop(t, a)}}>
    <Box x={300} y={160} w={330} h={H + 110} pad={8}>
      <div style={{display: 'flex', gap: 22, justifyContent: 'center'}}>
        <div style={{width: 150, height: H, borderRadius: 8, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, #7fd6ff 0%, #3f9be0 45%, #1f5fb0 100%)', boxShadow: `inset 0 0 0 5px ${K.line}`}}>
          {Array.from({length: 7}, (_, i) => <div key={i} style={{position: 'absolute', left: 14 + ((i * 37) % 90), top: ((i * 97 + t * 40) % (H + 40)) - 20, width: 34, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.35)'}}/>)}
          <div style={{position: 'absolute', left: 12, top: by - 75, width: 126, height: 150, borderRadius: 10, background: 'rgba(110,230,90,.78)', boxShadow: 'inset 0 0 0 5px #2f8a34'}}/>
          <div style={{position: 'absolute', left: 39, top: fy - 36, transform: `rotate(${Math.sin(t * 5) * 10}deg)`}}><Ic n={icon} s={72}/></div></div>
        <div style={{width: 46, height: H, borderRadius: 8, position: 'relative', overflow: 'hidden', background: K.paper2, boxShadow: `inset 0 0 0 5px ${K.line}`}}><div style={{position: 'absolute', left: 5, right: 5, bottom: 5, height: (H - 10) * clamp(v / max), background: col, borderRadius: 4}}/></div></div></Box>
    <Box x={700} y={300} w={940} h={'auto'} pad={20}>{top && <Tx s={40} c={'#8a4a1e'} sh={false}>{top}</Tx>}<div style={{display: 'flex', alignItems: 'baseline', gap: 16}}><Tx s={190} w={700} style={{fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>{fmt(v, dec)}</Tx><Tx s={80} w={700} c={'#8a4a1e'}>{unit}</Tx></div><Tx s={54} style={{marginTop: 6}}>{label}</Tx>{sub && <Tx s={36} c={'#8a4a1e'} sh={false} style={{marginTop: 8}}>{sub}</Tx>}</Box>
  </div></AbsoluteFill>; };

// ---- the dialogue box: a quote typed out; the portrait panel holds a real photograph of the speaker, with the name under it
const SdTalk = ({t, c, at = 0, text, type = 2.4, photo, name, role, px = 50, py = 30, pz = 1, s = 56, lines}) => { const a = A(c, at, 0); if (t < a) return null; const W = 1720, H = photo ? 380 : 330, X = 100, Y = 1080 - H - 60; const parts = lines || [{t: text, at: a + .25, type}];
  return <AbsoluteFill><div style={{position: 'absolute', inset: 0, transformOrigin: `960px ${Y + H / 2}px`, ...pop(t, a)}}><Box x={X} y={Y} w={W} h={H} pad={18}>
    <div style={{display: 'flex', height: '100%', gap: 30}}>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12}}>{parts.map((p, i) => { const pa = A(c, p.at, a + .25); const n = p.type === 0 ? p.t.length : Math.floor(clamp((t - pa) / (p.type || 2.4)) * p.t.length); return t >= pa - .01 ? <Tx key={i} s={p.s ?? s} c={p.c || K.ink} style={{whiteSpace: 'pre-wrap'}}>{p.t.slice(0, n)}<span style={{opacity: 0}}>{p.t.slice(n)}</span></Tx> : <Tx key={i} s={p.s ?? s} style={{opacity: 0}}>{p.t}</Tx>; })}</div>
      {photo && <div style={{width: 300, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderLeft: `6px solid ${K.paper3}`, paddingLeft: 26}}>
        <div style={{width: 230, height: 230, borderRadius: 8, overflow: 'hidden', boxShadow: `0 0 0 6px ${K.woodD}, 0 0 0 11px ${K.woodL}, 0 0 0 16px ${K.line}`}}><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: 230, height: 230, objectFit: 'cover', objectPosition: `${px}% 50%`, transformOrigin: `${px}% ${py}%`, transform: `translate(${(50 - px) * 2.3}px, ${(50 - py) * 2.3}px) scale(${pz})`}}/></div>
        <Inset style={{marginTop: 26, padding: '4px 18px'}}><Tx s={34} w={700} sh={false} style={{whiteSpace: 'pre', textAlign: 'center'}}>{name}</Tx></Inset>{role && <Tx s={24} c={'#8a4a1e'} sh={false} style={{marginTop: 4, whiteSpace: 'pre', textAlign: 'center'}}>{role}</Tx>}</div>}
    </div></Box></div></AbsoluteFill>; };

// ---- the inventory: things arrive in the slots on their cue with a tooltip for the newest; or a run of slots fills up to a count
const SdInv = ({t, c, at = 0, items = [], title, cols = 12, rowsN = 3, fill, y, tipw = 900, zk}) => { const a = A(c, at, 0); if (t < a) return null; const ss = 108; const w = cols * (ss + 8) + 100; zk = zk ?? Math.min(1.4, 1760 / w); const H = (title ? 96 : 0) + rowsN * (ss + 8) + 90; const X = (1920 - w) / 2, Y = y ?? 190;
  const cur = items.reduce((m, it, i) => t >= A(c, it.at, a + .4 + i * .4) ? i : m, -1); const fa = fill ? A(c, fill.at, a + .4) : 0; const fn = fill ? Math.floor(eo(seg(t, fa, fa + (fill.dur ?? 2))) * fill.n + .001) : 0;
  return <AbsoluteFill style={{transform: `scale(${zk})`, transformOrigin: '960px 470px'}}><div style={{position: 'absolute', inset: 0, transformOrigin: '960px 400px', ...pop(t, a)}}><Box x={X} y={Y} w={w} h={H}>
    {title && <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 84, padding: '0 8px'}}><Tx s={52} w={700}>{title}</Tx>{fill && <Tx s={56} w={700} style={{fontVariantNumeric: 'tabular-nums'}}>{fn}{fill.of ? ` / ${fill.of}` : ''}</Tx>}</div>}
    <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>{Array.from({length: cols * rowsN}, (_, i) => { const it = items[i]; const ia = it ? A(c, it.at, a + .4 + i * .4) : 0; const on = it && t >= ia; const f = fill && i < fn;
      return <Slot key={i} s={ss} on={i === cur}>{on && <div style={{transform: `scale(${lerp(1.6, 1, eo5(seg(t, ia, ia + .3)))})`}}><Ic n={it.icon} s={ss - 34}/></div>}{f && <Ic n={fill.icon || 'letter'} s={ss - 40}/>}
        {on && it.n && <div style={{position: 'absolute', right: 6, bottom: 0}}><Out s={32}>{it.n}</Out></div>}</Slot>; })}</div></Box>
    {cur >= 0 && (() => { const it = items[cur]; const ia = A(c, it.at, a); return <div style={{position: 'absolute', left: 0, width: 1920, top: Y + H + 44, display: 'flex', justifyContent: 'center', ...pop(t, ia, .2)}}><Box x={0} y={0} w={'auto'} h={'auto'} pad={4} style={{position: 'relative', padding: '28px 46px', minWidth: 520, maxWidth: tipw}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Ic n={it.icon} s={84}/><div><Tx s={56} w={700} style={{whiteSpace: 'pre'}}>{it.label}</Tx>{it.sub && <Tx s={36} c={'#8a4a1e'} sh={false} style={{whiteSpace: 'pre'}}>{it.sub}</Tx>}</div></div></Box></div>; })()}
    {fill && fill.label && <div style={{position: 'absolute', left: 0, width: 1920, top: Y + H + 50, display: 'flex', justifyContent: 'center', ...pop(t, fa)}}><Out s={64}>{fill.label}</Out></div>}
  </div></AbsoluteFill>; };

// ---- the skills page: a row of ten pips for each skill, filled to its level on the cue
const SdSkills = ({t, c, at = 0, title, rows = [], foot, footAt, w = 1420, zk = 1.2}) => { const a = A(c, at, 0); if (t < a) return null; const H = 130 + rows.length * 104 + (foot ? 80 : 0) + 50; const X = (1920 - w) / 2, Y = (1080 - H) / 2 - 10;
  return <AbsoluteFill><div style={{position: 'absolute', inset: 0, transformOrigin: '960px 540px', ...pop(t, a)}}><Box x={X} y={Y} w={w} h={H}>
    <div style={{height: 84, display: 'flex', alignItems: 'center', gap: 18}}><Ic n="star" s={56}/><Tx s={56} w={700}>{title}</Tx></div>
    {rows.map((r, i) => { const ra = A(c, r.at, a + .4 + i * .35); const lv = (r.lv ?? 10) * eo(seg(t, ra, ra + (r.dur ?? .9))); const on = t >= ra;
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, height: 96, marginBottom: 8, opacity: on ? 1 : .35}}><Slot s={84}><Ic n={r.icon || 'star'} s={58}/></Slot><Tx s={46} style={{width: r.lw ?? 400, whiteSpace: 'pre'}}>{r.label}</Tx>
        <div style={{display: 'flex', gap: 7, alignItems: 'center', flex: 1}}>{Array.from({length: r.n ?? 10}, (_, j) => { const big = (j + 1) % 5 === 0; const f = j < Math.floor(lv + .001); return <div key={j} style={{width: big ? 62 : 48, height: big ? 56 : 40, borderRadius: 6, background: f ? (r.c || '#f0a020') : K.paper2, boxShadow: `inset 0 0 0 4px ${f ? '#b85a00' : K.paper3}, inset 0 -8px 0 rgba(0,0,0,.12)`}}/>; })}</div>
        {r.v && <Tx s={46} w={700} style={{minWidth: 150, textAlign: 'right', whiteSpace: 'pre'}}>{on ? r.v : ''}</Tx>}</div>; })}
    {foot && <div style={{...pop(t, A(c, footAt, a + 1.5))}}><Tx s={44} w={700} style={{textAlign: 'center'}}>{foot}</Tx></div>}
  </Box></div></AbsoluteFill>; };

// ---- a letter: lines typed onto the page on their cues, signed at the end
const SdLetter = ({t, c, at = 0, lines = [], sign, signAt, head, w = 1240, s = 54}) => { const a = A(c, at, 0); if (t < a) return null; const k = eo5(seg(t, a, a + .45));
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: w, minHeight: 560, boxSizing: 'border-box', padding: '64px 84px 70px', borderRadius: 6, transform: `translateY(${(1 - k) * 60}px) rotate(-.8deg)`, opacity: clamp(k * 2),
    background: `repeating-linear-gradient(0deg, rgba(190,140,70,.10) 0 3px, transparent 3px 62px), #fff1c9`, boxShadow: `0 0 0 6px #c99a55, 0 0 0 12px ${K.line}, -18px 22px 0 rgba(20,8,0,.3)`}}>
    {head && <Tx s={40} c={'#8a4a1e'} sh={false} style={{marginBottom: 26}}>{head}</Tx>}
    {lines.map((p, i) => { const pa = A(c, p.at, a + .4 + i * 1.2); const n = p.type === 0 ? p.t.length : Math.floor(clamp((t - pa) / (p.type || 2)) * p.t.length); return <Tx key={i} s={p.s ?? s} c={p.c || K.ink} sh={false} style={{marginBottom: 20, whiteSpace: 'pre-wrap', opacity: t >= pa ? 1 : 0}}>{p.t.slice(0, n)}<span style={{opacity: 0}}>{p.t.slice(n)}</span></Tx>; })}
    {sign && <div style={{...pop(t, A(c, signAt, a + 3))}}><Tx s={52} w={700} sh={false} style={{textAlign: 'right', marginTop: 16}}>{sign}</Tx></div>}
  </div></AbsoluteFill>; };

// ---- the energy bar, large: it drains (or fills) while the lines beside it land
const SdEnergy = ({t, c, at = 0, from = 100, to = 0, runAt, dur = 3, title, lines = [], tired}) => { const a = A(c, at, 0); if (t < a) return null; const ra = A(c, runAt, a + .6); const v = lerp(from, to, eo(seg(t, ra, ra + dur))) / 100; const col = v > .5 ? '#3fd24a' : v > .22 ? '#f0c020' : '#e0352b'; const H = 620; const sh = v < .22 ? Math.sin(t * 30) * 4 : 0;
  return <AbsoluteFill style={{transform: 'scale(1.12)', transformOrigin: '960px 540px'}}><div style={{position: 'absolute', inset: 0, ...pop(t, a)}}>
    <Box x={1500} y={170} w={190} h={H + 150} pad={6} style={{transform: `translateX(${sh}px)`}}><Tx s={64} w={700} style={{textAlign: 'center', marginBottom: 6}}>E</Tx><div style={{width: 96, height: H, margin: '0 auto', borderRadius: 8, position: 'relative', background: '#4a2a12', boxShadow: `inset 0 0 0 6px ${K.line}`, overflow: 'hidden'}}><div style={{position: 'absolute', left: 6, right: 6, bottom: 6, height: (H - 12) * clamp(v), borderRadius: 4, background: `linear-gradient(90deg, ${col}, #fff8 45%, ${col})`}}/></div></Box>
    <Box x={230} y={300} w={1160} h={'auto'} pad={22}><Tx s={60} w={700} style={{marginBottom: 10}}>{title}</Tx>{lines.map((l, i) => { const la = A(c, l.at, a + .6 + i * .8); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, ...slide(t, la, -40)}}><Ic n={l.icon || 'clock'} s={54}/><Tx s={l.s ?? 46} c={l.c || K.ink} style={{whiteSpace: 'pre'}}>{l.t}</Tx></div>; })}
      {tired && t >= A(c, tired.at) && <div style={{marginTop: 22, ...pop(t, A(c, tired.at))}}><Tx s={52} w={700} c={K.red}>{tired.t}</Tx></div>}</Box>
  </div></AbsoluteFill>; };

// ---- small messages stacked at the left, as the game reports what you just picked up
const SdToast = ({t, c, at = 0, items = [], y = 120, x = 70, s = 66}) => { const a = A(c, at, 0); if (t < a) return null;
  return <AbsoluteFill>{items.map((it, i) => { const ia = A(c, it.at, a + i * .5); if (t < ia) return null; return <div key={i} style={{position: 'absolute', left: x, top: y + i * (s * 2.2 + 26), ...slide(t, ia, -260, .32)}}><Box x={0} y={0} w={'auto'} h={'auto'} pad={0} style={{position: 'relative', padding: '24px 40px 24px 30px'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Ic n={it.icon || 'star'} s={s * 1.5}/><div><Tx s={s} w={700} c={it.c || K.ink} style={{whiteSpace: 'pre'}}>{it.t}</Tx>{it.sub && <Tx s={s * .66} c={'#8a4a1e'} sh={false} style={{whiteSpace: 'pre'}}>{it.sub}</Tx>}</div></div></Box></div>; })}</AbsoluteFill>; };

// ---- a wooden sign with a few words on it
const SdSign = ({t, c, at = 0, text, sub, subAt, s = 110, y = 540, top}) => { const a = A(c, at, 0); if (t < a) return null;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${y - 540}px)`}}><div style={{...pop(t, a, .3)}}><div style={{position: 'relative', padding: '46px 90px 52px', borderRadius: 16, background: `repeating-linear-gradient(0deg, ${K.wood} 0 58px, ${K.woodD} 58px 64px)`, boxShadow: `0 0 0 7px ${K.line}, inset 0 0 0 6px ${K.woodL}, -16px 18px 0 rgba(20,8,0,.32)`}}>
    {top && <Tx s={40} c={'#ffe0a0'} sh={false} style={{textAlign: 'center', marginBottom: 8}}>{top}</Tx>}
    <Tx s={s} w={700} c={'#fff3d2'} sh={false} style={{textAlign: 'center', whiteSpace: 'pre', textShadow: `-5px 6px 0 ${K.line}`}}>{text}</Tx>
    {sub && <div style={{...pop(t, A(c, subAt, a + .6))}}><Tx s={50} c={K.gold} sh={false} style={{textAlign: 'center', whiteSpace: 'pre', marginTop: 14, textShadow: `-3px 4px 0 ${K.line}`}}>{sub}</Tx></div>}
  </div></div></AbsoluteFill>; };

// ---- the farm, seen from above: tilled rows where each bar of the chart is a column of crops that grow through their stages; seasons, weather, light
const hex = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
const mix = (a, b, k) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], k))).join(',')})`; };
const SEAS = {spring: {g: '#5db83c', g2: '#4aa52f', g3: '#86d658', tr: '#2f8a34', tr2: '#49ad47', pt: '#ffb7d9', fl: '#ff8fc4'}, summer: {g: '#6cc02f', g2: '#55a524', g3: '#9bdc4c', tr: '#2a7d2c', tr2: '#3f9c38', pt: '#fff6b0', fl: '#ffd23a'},
  fall: {g: '#c7a03a', g2: '#ac8629', g3: '#e2bf55', tr: '#c4551a', tr2: '#e68f28', pt: '#e8742a', fl: '#d04a1a'}, winter: {g: '#e6eef8', g2: '#cbd9ea', g3: '#ffffff', tr: '#7f9bb8', tr2: '#c2d4e6', pt: '#ffffff', fl: '#bcd0e4'}};
const TS = 60, GW = 32, GH = 18;
const CANOPY = ['..######..', '.########.', '##########', '##########', '##########', '.########.', '..######..'];
const PINE = ['....##....', '...####...', '..######..', '.########.', '..######..', '.########.', '##########', '.########.', '##########'];
const Tree = ({x, y, col, col2, sway, pine, bare}) => { const rowsM = pine ? PINE : CANOPY; const u = pine ? 11 : 13; const w = 10 * u; const top = y - rowsM.length * u - 26;
  return <g><ellipse cx={x} cy={y + 6} rx={w * .42} ry={16} fill="rgba(0,0,0,.25)"/><rect x={x - 11} y={y - 44} width={22} height={48} fill="#7a4a22"/><rect x={x - 11} y={y - 44} width={7} height={48} fill="#5c3516"/>
    <g transform={`translate(${sway}, 0)`}>{rowsM.map((r, j) => { const a = r.indexOf('#'), b = r.lastIndexOf('#'); if (bare && j % 2) return null; return <g key={j}><rect x={x - w / 2 + a * u} y={top + j * u} width={(b - a + 1) * u} height={u + 1} fill={col}/>{j < rowsM.length - 2 && <rect x={x - w / 2 + (a + 1) * u} y={top + j * u} width={Math.max(u, (b - a - 2) * u * .5)} height={u * .6} fill={col2}/>}</g>; })}</g></g>; };
const Crop = ({x, y, st, col, ph, t}) => { if (st <= 0) return <g><rect x={x + 20} y={y + 30} width={6} height={6} fill="#3d2410"/><rect x={x + 34} y={y + 24} width={6} height={6} fill="#3d2410"/></g>; const sw = Math.sin(t * 2.2 + ph) * 1.6;
  if (st === 1) return <g><rect x={x + 27} y={y + 26} width={6} height={14} fill="#3c9a32"/><rect x={x + 21} y={y + 22} width={8} height={6} fill="#6fd24f"/><rect x={x + 31} y={y + 20} width={8} height={6} fill="#6fd24f"/></g>;
  if (st === 2) return <g transform={`translate(${sw},0)`}><rect x={x + 27} y={y + 16} width={6} height={26} fill="#3c9a32"/><rect x={x + 14} y={y + 14} width={14} height={8} fill="#58c043"/><rect x={x + 32} y={y + 10} width={14} height={8} fill="#58c043"/><rect x={x + 18} y={y + 26} width={10} height={7} fill="#6fd24f"/><rect x={x + 32} y={y + 24} width={10} height={7} fill="#6fd24f"/></g>;
  return <g transform={`translate(${sw},0)`}><rect x={x + 10} y={y + 14} width={40} height={30} fill="#2f8a34"/><rect x={x + 14} y={y + 8} width={32} height={40} fill="#3c9a32"/><rect x={x + 16} y={y + 10} width={16} height={10} fill="#6fd24f"/><rect x={x + 8} y={y + 44} width={44} height={6} fill="rgba(0,0,0,.22)"/>
    {st >= 4 && <><rect x={x + 14} y={y + 24} width={12} height={12} fill={col}/><rect x={x + 32} y={y + 16} width={12} height={12} fill={col}/><rect x={x + 30} y={y + 34} width={12} height={12} fill={col}/><rect x={x + 16} y={y + 26} width={4} height={4} fill="rgba(255,255,255,.6)"/><rect x={x + 34} y={y + 18} width={4} height={4} fill="rgba(255,255,255,.6)"/></>}</g>; };
const SdFarm = ({t, c, at = 0, bars = [], max, title, sub, subAt, season = 'spring', seasons, unit = '', pre = '', dec = 0, seed = 3, dayAt, days, light = 1}) => {
  // the season in force and how far the turn to it has got
  let S0 = SEAS[season], S1 = SEAS[season], sk = 0, sname = season;
  if (seasons) for (let i = 0; i < seasons.length; i++) { const sa = A(c, seasons[i].at, 0); if (t >= sa) { S0 = i ? SEAS[seasons[i - 1].s] : SEAS[seasons[i].s]; S1 = SEAS[seasons[i].s]; sk = seg(t, sa, sa + .7); sname = seasons[i].s; } }
  const P = Object.fromEntries(Object.keys(S1).map(k => [k, mix(S0[k], S1[k], sk)])); const winter = sname === 'winter' && sk > .5;
  const px0 = 4, py0 = 4, pw = 24, ph = 10; const mx = max || Math.max(1, ...bars.map(b => b.v)); const n = Math.max(1, bars.length); const gap = n > 4 ? 1 : 2; const bw = Math.max(1, Math.floor((pw - (n + 1) * gap) / n)); const used = n * bw + (n - 1) * gap; const off = px0 + Math.floor((pw - used) / 2);
  const tufts = React.useMemo(() => Array.from({length: 150}, (_, i) => { const gx = Math.floor(rnd(i * 3 + seed) * GW), gy = Math.floor(rnd(i * 7 + seed + 1) * GH); const inPlot = gx >= px0 - 1 && gx <= px0 + pw && gy >= py0 - 1 && gy <= py0 + ph; return inPlot ? null : {x: gx * TS + rnd(i * 11) * 40, y: gy * TS + rnd(i * 13) * 40, k: Math.floor(rnd(i * 17) * 4)}; }).filter(Boolean), [seed]);
  const trees = React.useMemo(() => [[1, 2.2], [2.6, 5.2], [1.2, 9], [2.4, 13.4], [1, 16.6], [30.6, 3], [29.4, 7.4], [30.8, 11.6], [29.6, 15.6], [6, 2.4], [11.5, 2], [17, 2.5], [22.5, 2], [27, 2.6], [8, 17.6], [14, 17.9], [24, 17.7], [19.5, 17.9]].map((q, i) => ({x: q[0] * TS, y: q[1] * TS, pine: i % 3 === 1, ph: i * 1.3})), []);
  const lit = clamp(light) * (days && dayAt != null ? 1 : 1);
  return <AbsoluteFill style={{background: P.g}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" shapeRendering="crispEdges" style={{position: 'absolute', inset: 0}}>
      <defs><pattern id="sdg" width={120} height={120} patternUnits="userSpaceOnUse"><rect width={120} height={120} fill={P.g}/>{Array.from({length: 22}, (_, i) => <rect key={i} x={Math.floor(rnd(i * 5 + 1) * 19) * 6} y={Math.floor(rnd(i * 9 + 2) * 19) * 6} width={i % 3 ? 6 : 12} height={6} fill={i % 2 ? P.g2 : P.g3} opacity={.8}/>)}</pattern>
        <pattern id="sds" width={60} height={60} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill="#8f5a2c"/><rect y={0} width={60} height={5} fill="#754722"/><rect y={30} width={60} height={5} fill="#754722"/><rect x={12} y={12} width={8} height={5} fill="#a66d38"/><rect x={38} y={44} width={10} height={5} fill="#a66d38"/><rect x={0} y={0} width={3} height={60} fill="rgba(0,0,0,.08)"/></pattern>
        <pattern id="sdw" width={60} height={60} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill="#5e3a1b"/><rect y={0} width={60} height={5} fill="#4a2c12"/><rect y={30} width={60} height={5} fill="#4a2c12"/><rect x={14} y={14} width={8} height={5} fill="#70482a"/></pattern>
        <pattern id="sdp" width={60} height={60} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill={winter ? '#d8e2ee' : '#d9b36a'}/><rect x={8} y={10} width={12} height={8} fill="rgba(0,0,0,.08)"/><rect x={36} y={34} width={14} height={8} fill="rgba(255,255,255,.18)"/></pattern></defs>
      <rect width={1920} height={1080} fill="url(#sdg)"/>
      <rect x={15 * TS} y={(py0 + ph + 1) * TS} width={2 * TS} height={4 * TS} fill="url(#sdp)"/><rect x={(px0 - 1) * TS} y={(py0 + ph) * TS + 36} width={(pw + 2) * TS} height={TS - 20} fill="url(#sdp)"/>
      {/* a pond in the corner */}
      <rect x={24.5 * TS} y={15.4 * TS} width={5 * TS} height={2.2 * TS} rx={0} fill="#2f7fc0"/><rect x={24.7 * TS} y={15.55 * TS} width={4.6 * TS} height={1.9 * TS} fill="#4aa3df"/>{[0, 1, 2, 3].map(i => <rect key={i} x={24.9 * TS + ((i * 70 + t * 24) % 230)} y={15.7 * TS + i * 24} width={34} height={5} fill="rgba(255,255,255,.5)"/>)}
      {tufts.map((q, i) => q.k === 0 ? <g key={i}><rect x={q.x} y={q.y} width={8} height={8} fill={P.fl}/><rect x={q.x + 2} y={q.y + 8} width={4} height={8} fill={P.g2}/></g> : q.k === 1 ? <rect key={i} x={q.x} y={q.y} width={18} height={12} fill="#9aa3ad"/> : <g key={i} transform={`translate(${Math.sin(t * 2 + i) * 1.5},0)`}><rect x={q.x} y={q.y} width={5} height={14} fill={P.g2}/><rect x={q.x + 8} y={q.y - 4} width={5} height={18} fill={P.g3}/><rect x={q.x + 16} y={q.y + 2} width={5} height={12} fill={P.g2}/></g>)}
      {/* the tilled plot and its fence */}
      <rect x={px0 * TS - 8} y={py0 * TS - 8} width={pw * TS + 16} height={ph * TS + 16} fill="rgba(0,0,0,.2)"/><rect x={px0 * TS} y={py0 * TS} width={pw * TS} height={ph * TS} fill="url(#sds)"/>
      {bars.map((b, i) => { const ba = A(c, b.at, at + .4 + i * .5); if (t < ba) return null; const hh = Math.max(1, Math.round(b.v / mx * ph)); const x0 = off + i * (bw + gap); const k = seg(t, ba, ba + (b.dur ?? 1.2)); const shown = Math.ceil(k * hh * bw + .001);
        return <g key={i}><rect x={x0 * TS} y={(py0 + ph - hh) * TS + (1 - eo(k)) * hh * TS} width={bw * TS} height={eo(k) * hh * TS} fill="url(#sdw)"/>
          {Array.from({length: hh * bw}, (_, j) => { if (j >= shown) return null; const row = Math.floor(j / bw), col = j % bw; const ca = ba + (j / (hh * bw)) * (b.dur ?? 1.2); const st = Math.min(4, Math.floor(seg(t, ca, ca + .9) * 4.99)); return <Crop key={j} x={(x0 + col) * TS} y={(py0 + ph - 1 - row) * TS} st={st} col={b.c || '#e8363a'} ph={i * 3 + j} t={t}/>; })}</g>; })}
      {Array.from({length: pw + 2}, (_, i) => <g key={i}>{[py0 * TS - 34, (py0 + ph) * TS + 4].map((fy, j) => (j === 1 && (i === 12 || i === 13)) ? null : <g key={j}><rect x={(px0 - 1 + i) * TS + 24} y={fy} width={14} height={34} fill="#c98a46"/><rect x={(px0 - 1 + i) * TS + 24} y={fy} width={5} height={34} fill="#8a5a28"/><rect x={(px0 - 1 + i) * TS} y={fy + 10} width={TS} height={7} fill="#a8703a"/><rect x={(px0 - 1 + i) * TS + 26} y={fy + 34} width={14} height={5} fill="rgba(0,0,0,.2)"/></g>)}</g>)}
      {Array.from({length: ph}, (_, i) => <g key={i}>{[(px0 - 1) * TS + 24, (px0 + pw) * TS + 22].map((fx, j) => <g key={j}><rect x={fx} y={(py0 + i) * TS + 4} width={14} height={34} fill="#c98a46"/><rect x={fx} y={(py0 + i) * TS + 4} width={5} height={34} fill="#8a5a28"/><rect x={fx + 4} y={(py0 + i) * TS - 20} width={6} height={TS} fill="#a8703a"/></g>)}</g>)}
      {trees.map((q, i) => <Tree key={i} x={q.x} y={q.y} col={P.tr} col2={P.tr2} pine={q.pine} bare={winter && !q.pine} sway={Math.sin(t * 1.4 + q.ph) * 3}/>)}
    </svg>
    {/* drifting petals, leaves or snow, cloud shadows, the warm light of the day */}
    {Array.from({length: 46}, (_, i) => { const sp = 50 + rnd(i * 3) * 70; const x = ((rnd(i * 7) * 2300 + t * sp) % 2300) - 180, y = ((rnd(i * 11) * 1300 + t * sp * .55 + Math.sin(t * 2 + i) * 20) % 1300) - 100; return <div key={i} style={{position: 'absolute', left: x, top: y, width: i % 3 ? 10 : 14, height: i % 3 ? 10 : 8, background: P.pt, opacity: .85, transform: `rotate(${(t * 90 + i * 40) % 360}deg)`}}/>; })}
    {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: ((i * 900 + t * 26) % 2800) - 700, top: 120 + i * 300, width: 700, height: 260, borderRadius: '50%', background: 'rgba(0,20,40,.10)', filter: 'blur(30px)'}}/>)}
    <AbsoluteFill style={{background: `linear-gradient(160deg, rgba(255,214,120,${.20 * lit}) 0%, rgba(255,255,255,0) 45%, rgba(40,20,80,${.14 * lit}) 100%)`, mixBlendMode: 'soft-light'}}/>
    {bars.map((b, i) => { const ba = A(c, b.at, at + .4 + i * .5); if (t < ba) return null; const hh = Math.max(1, Math.round(b.v / mx * ph)); const x0 = off + i * (bw + gap); const k = eo(seg(t, ba, ba + (b.dur ?? 1.2))); const cx = (x0 + bw / 2) * TS; const topY = (py0 + ph - hh * k) * TS;
      return <React.Fragment key={i}><div style={{position: 'absolute', left: cx - 300, width: 600, top: Math.max(96, topY - (b.vs ?? 76) - 22), display: 'flex', justifyContent: 'center'}}><Out s={b.vs ?? 76}>{b.txt ?? (pre + fmt(b.v * k, b.dec ?? dec) + unit)}</Out></div>
        <div style={{position: 'absolute', left: cx - 300, width: 600, top: (py0 + ph) * TS + 46, display: 'flex', justifyContent: 'center', ...pop(t, ba)}}><Box x={0} y={0} w={'auto'} h={'auto'} pad={0} style={{position: 'relative', padding: '20px 26px 18px'}}><Tx s={b.ls ?? 38} w={700} style={{whiteSpace: 'pre', textAlign: 'center'}}>{b.label}</Tx></Box></div></React.Fragment>; })}
    {title && <div style={{position: 'absolute', left: 0, width: 1920, top: 26, display: 'flex', justifyContent: 'center', ...pop(t, A(c, at, 0))}}><Box x={0} y={0} w={'auto'} h={'auto'} pad={0} style={{position: 'relative', padding: '24px 50px 22px'}}><Tx s={54} w={700} style={{whiteSpace: 'pre', textAlign: 'center'}}>{title}</Tx></Box></div>}
    {sub && <div style={{position: 'absolute', left: 0, width: 1920, top: 980, display: 'flex', justifyContent: 'center', ...pop(t, A(c, subAt, 1))}}><Out s={56}>{sub}</Out></div>}
    {seasons && <div style={{position: 'absolute', right: 60, top: 40}}><Box x={-420} y={0} w={420} h={150} pad={4}><Tx s={60} w={700} style={{textAlign: 'center', textTransform: 'capitalize'}}>{sname}</Tx>{days && <Tx s={34} c={'#8a4a1e'} sh={false} style={{textAlign: 'center'}}>{days}</Tx>}</Box></div>}
  </AbsoluteFill>; };

// ---- the chapter card: the load-game list, one save per chapter, the hand on the one that is starting; the chapter's question typed in a dialogue box
export const SdChapter = ({t, n, title, q, photo, all = [], years = []}) => { const rh = 74; const W = 1180, H = 96 + all.length * (rh + 8) + 56; const X = (1920 - W) / 2, Y = 44; const qa = 2.4; const qn = Math.floor(clamp((t - qa) / (q.length * .03)) * q.length);
  return <AbsoluteFill style={{background: '#274a2a'}}>
    {photo && <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${lerp(1.08, 1.0, clamp(t / 8))})`, filter: 'brightness(.82) saturate(1.02)'}}/>}
    <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 400px', ...pop(t, .15, .35)}}><Box x={X} y={Y} w={W} h={H} pad={10}>
      <div style={{height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={44} w={700} c={'#8a4a1e'}>The Entire Story of Stardew Valley</Tx></div>
      {all.map((nm, i) => { const cur = i + 1 === n; const past = i + 1 < n; const ka = .5 + i * .07; const pulse = cur ? 1 + Math.sin(t * 5) * .012 : 1; const typed = cur ? Math.floor(clamp((t - 1.0) / (nm.length * .05)) * nm.length) : nm.length;
        return <div key={i} style={{height: rh, marginBottom: 8, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 20, padding: '0 20px', background: cur ? '#fff0c2' : K.paper2, boxShadow: `inset 0 0 0 4px ${cur ? K.red : K.paper3}`, opacity: t < ka ? 0 : (cur || past ? 1 : .55), transform: `scale(${pulse})`, position: 'relative'}}>
          <Tx s={cur ? 46 : 38} w={700} c={'#8a4a1e'} sh={false} style={{width: 56}}>{i + 1}</Tx><Tx s={cur ? 52 : 40} w={cur ? 700 : 500} sh={cur} style={{flex: 1, whiteSpace: 'pre'}}>{nm.slice(0, typed)}</Tx><Tx s={32} c={'#8a4a1e'} sh={false}>{years[i] || ''}</Tx>{past && <Ic n="check" s={40}/>}
          {cur && t > .9 && <div style={{position: 'absolute', left: -96 + Math.sin(t * 6) * 8, top: 6}}><svg width={70} height={60} viewBox="0 0 14 12" shapeRendering="crispEdges"><rect x={0} y={4} width={9} height={4} fill="#fff"/><rect x={9} y={2} width={3} height={8} fill="#fff"/><rect x={12} y={5} width={2} height={2} fill="#fff"/><rect x={0} y={3} width={9} height={1} fill={K.line}/><rect x={0} y={8} width={9} height={1} fill={K.line}/><rect x={9} y={1} width={3} height={1} fill={K.line}/><rect x={9} y={10} width={3} height={1} fill={K.line}/><rect x={12} y={4} width={2} height={1} fill={K.line}/><rect x={12} y={7} width={2} height={1} fill={K.line}/></svg></div>}</div>; })}
    </Box></div>
    {t >= qa - .3 && <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 960px', ...pop(t, qa - .3)}}><Box x={260} y={1080 - 150} w={1400} h={120} pad={0} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={50} style={{whiteSpace: 'pre'}}>{q.slice(0, qn)}<span style={{opacity: 0}}>{q.slice(qn)}</span></Tx></Box></div>}
  </AbsoluteFill>; };

export const SDK = {sd_hud: SdHud, sd_rows: SdRows, sd_bundle: SdBundle, sd_cal: SdCal, sd_fish: SdFish, sd_talk: SdTalk, sd_inv: SdInv, sd_skills: SdSkills, sd_letter: SdLetter, sd_energy: SdEnergy, sd_toast: SdToast, sd_sign: SdSign, sd_farm: SdFarm};
