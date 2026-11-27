// The Rocket League film's own devices, part 1: the arena in real 3D (CSS) and what happens on the pitch. Original designs in the game's visual language
// (night stadium, blue against orange, a pitch with two goals, an oversized ball, plain box cars, the match HUD). No licensed car and no branded character is drawn.
//   Arena      the pitch, walls and goals under stadium lights; Car (a plain box car, with a boost flame), Ball (a billboard sphere)
//   rl_kick    kickoff: the countdown is the fact (years, steps), then the cars go for the ball
//   rl_hud     the match HUD over the arena or a real picture: scoreboard and clock top centre, boost gauge bottom right, quick chat top left, a big number
//   rl_goal    the ball goes in, the goal explodes in the team colour, and the number is what bursts out
//   rl_gauge   the boost gauge full screen: it fills to the figure
//   rl_ranks   the ranked ladder as rising steps with a badge on each: Bronze to Supersonic Legend, or any climb told on it
//   rl_zero    side-on: the clock at 0:00, the ball kept in the air, the match that will not end until it lands
//   rl_crowd   the stand filling seat by seat under a rolling count
//   rl_jumbo   the stadium's big screen with a line typed on it
//   rl_shoot   era piece: a 2003 arena shooter's HUD with a boxy vehicle driving in
//   RlChapter  the chapter card: the arena before kickoff, the title on a slanted banner, the question in quick chat
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {VidIn} from './ed.jsx';
export const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
export const RL = {blue: '#1c8cff', orange: '#ff8a1c', pitch: '#2c8a4b', pitch2: '#267c43', night: '#070b18', panel: 'rgba(8,14,34,.86)', gold: '#ffd23c', red: '#ff4055', green: '#39e58c', cyan: '#5fe3ff', purple: '#b45cff'};
export const Tx = ({children, s = 40, w = 400, c = '#fff', f = TH.font, lh = 1.2, ls, it, up, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, lineHeight: lh, letterSpacing: ls, fontFeatureSettings: '"tnum" 1', textTransform: up ? 'uppercase' : 'none', transform: it ? 'skewX(-9deg)' : undefined, ...style}}>{children}</div>;
export const SH = '0 0 3px rgba(0,0,0,.9), 0 3px 0 rgba(0,0,0,.35), 0 8px 30px rgba(0,0,0,.6)';
export const fin = (t, at, d = .45) => ({opacity: seg(t, at, at + d)});
export const up = (t, at, d = .55, dy = 16) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.4), transform: `translateY(${(1 - k) * dy}px)`}; };
export const num = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
export const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
export const roll = (t, e, at) => { const ra = at, d = e.dur ?? 1.2; return lerp(e.from ?? 0, e.to ?? 0, eo(seg(t, ra, ra + d))); };
export const val = (t, c, e, at0) => e.to != null ? `${e.pre ?? ''}${num(roll(t, e, A(c, e.runAt ?? e.at, at0)), e.dec || 0)}${e.unit ?? ''}` : (e.v ?? e.text ?? '');
export const Slab = ({children, c = RL.panel, sk = -12, style, pad = '10px 34px'}) => <div style={{background: c, transform: `skewX(${sk}deg)`, padding: pad, ...style}}><div style={{transform: `skewX(${-sk}deg)`}}>{children}</div></div>;

// ---- the 3D stage. x to the right, y up, z towards the viewer.
const Face = ({w, h, tf, bg, br = 1, style, children}) => <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: tf, background: bg, filter: br === 1 ? undefined : `brightness(${br})`, ...style}}>{children}</div>;
export const Box = ({x = 0, y = 0, z = 0, w = 100, h = 60, d = 100, c = '#888', o = 1, front, top, edge}) => o <= 0 ? null : <>
  <Face w={w} h={h} tf={`translate3d(${x - w / 2}px, ${-(y + h)}px, ${z + d / 2}px)`} bg={c} style={{opacity: o, boxShadow: edge ? `inset 0 0 0 4px ${edge}` : 'inset 0 -6px 0 rgba(0,0,0,.16)'}}>{front}</Face>
  <Face w={w} h={d} tf={`translate3d(${x - w / 2}px, ${-(y + h)}px, ${z + d / 2}px) rotateX(-90deg)`} bg={c} br={1.22} style={{opacity: o, boxShadow: edge ? `inset 0 0 0 4px ${edge}` : undefined}}>{top}</Face>
  <Face w={d} h={h} tf={`translate3d(${x + w / 2}px, ${-(y + h)}px, ${z + d / 2}px) rotateY(90deg)`} bg={c} br={.7} style={{opacity: o, boxShadow: edge ? `inset 0 0 0 4px ${edge}` : undefined}}/>
  <Face w={d} h={h} tf={`translate3d(${x - w / 2}px, ${-(y + h)}px, ${z - d / 2}px) rotateY(-90deg)`} bg={c} br={.8} style={{opacity: o}}/></>;
export const G = ({x = 0, y = 0, z = 0, yaw = 0, children}) => <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translate3d(${x}px, ${-y}px, ${z}px) rotateY(${yaw}deg)`}}>{children}</div>;
// a plain box car: body, cabin, four wheels; it faces +x; boost 0..1 draws the flame behind it
export const Car = ({x = 0, y = 0, z = 0, yaw = 0, c = RL.blue, boost = 0, s = 1, cab = '#111a33'}) => <G x={x} y={y} z={z} yaw={yaw}>
  {[[-48, 40], [48, 40], [-48, -40], [48, -40]].map(([wx, wz], i) => <Box key={i} x={wx * s} z={wz * s} w={36 * s} h={36 * s} d={14 * s} c={'#0c0e14'}/>)}
  <Box w={156 * s} h={32 * s} d={76 * s} y={16 * s} c={c}/>
  <Box x={-14 * s} w={76 * s} h={26 * s} d={60 * s} y={48 * s} c={cab}/>
  {boost > 0 && [0, 1].map(i => <Face key={i} w={260 * s * boost} h={44 * s} tf={`translate3d(${(-78 - 260 * boost) * s}px, ${-54 * s}px, ${i ? 22 * s : 0}px)${i ? ' rotateX(-90deg)' : ''}`} bg={'linear-gradient(90deg, rgba(255,140,30,0) 0%, rgba(255,170,40,.9) 70%, #fff6c8 100%)'} style={{borderRadius: 22 * s, filter: 'blur(3px)'}}/>)}
</G>;
const HEX = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="56" height="97"><path d="M28 0L56 16V48L28 64L0 48V16ZM28 64V97M0 48L-28 64M56 48L84 64" fill="none" stroke="rgba(40,60,110,.42)" stroke-width="3"/></svg>')}")`;
// the ball: a sphere drawn as a disc that always faces the camera (rx, ry = the stage's angles), with its shadow on the ground
export const Ball = ({x = 0, y = 0, z = 0, r = 60, rx = -32, ry = -20, glow}) => <>
  <Face w={r * 2.2} h={r * 2.2} tf={`translate3d(${x - r * 1.1}px, -1px, ${z + r * 1.1}px) rotateX(-90deg)`} bg={'radial-gradient(circle, rgba(0,0,0,.5) 0%, rgba(0,0,0,0) 70%)'} style={{opacity: clamp(1 - y / 900, .15, 1)}}/>
  <div style={{position: 'absolute', left: 0, top: 0, width: r * 2, height: r * 2, marginLeft: -r, marginTop: -r, transform: `translate3d(${x}px, ${-(y + r)}px, ${z}px) rotateY(${-ry}deg) rotateX(${-rx}deg)`, borderRadius: '50%', backgroundImage: `${HEX}, radial-gradient(circle at 34% 28%, #ffffff 0%, #e3eaf6 32%, #94a2bf 72%, #56617f 100%)`, backgroundSize: `${r * .56}px ${r * .97}px, cover`, boxShadow: glow ? `0 0 ${r}px ${glow}` : '0 0 24px rgba(255,255,255,.25)'}}/></>;
const net = c => ({backgroundImage: `linear-gradient(${c}55, ${c}22), repeating-linear-gradient(0deg, rgba(255,255,255,.35) 0 2px, transparent 2px 22px), repeating-linear-gradient(90deg, rgba(255,255,255,.35) 0 2px, transparent 2px 22px)`});
const wall = c => ({backgroundImage: `linear-gradient(180deg, ${c}08 0%, ${c}40 100%), repeating-linear-gradient(60deg, ${c}30 0 2px, transparent 2px 46px), repeating-linear-gradient(-60deg, ${c}30 0 2px, transparent 2px 46px)`, borderTop: `6px solid ${c}`, boxSizing: 'border-box'});
export const Arena = ({t = 0, rx = -32, ry = -20, cx = 960, cy = 660, s = 1, dim = 0, W = 2400, D = 1500, ox = 0, kind = 'pitch', children}) => { const WH = 360, GW = 560, GH = 240;
  return <AbsoluteFill style={{background: kind === 'dust' ? 'linear-gradient(180deg, #6b4a3a 0%, #b08a5e 44%, #2a1d16 46%, #17100c 100%)' : 'radial-gradient(ellipse 90% 70% at 50% 0%, #20357a 0%, #0b1434 46%, #05070f 100%)', overflow: 'hidden'}}>
    {kind !== 'dust' && <><AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.7) 0 1.3px, transparent 1.8px)', backgroundSize: '23px 15px', opacity: .22 + .04 * Math.sin(t * 3), WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 26%, transparent 44%)'}}/>
      {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 240 + i * 480, top: -80, width: 150, height: 700, transformOrigin: '50% 0', transform: `rotate(${(i - 1.5) * 16 + Math.sin(t * .5 + i) * 5}deg)`, background: 'linear-gradient(180deg, rgba(170,200,255,.28), rgba(170,200,255,0))', filter: 'blur(26px)'}}/>)}</>}
    <div style={{position: 'absolute', inset: 0, perspective: 2400, perspectiveOrigin: '50% 30%'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translate3d(${cx}px, ${cy}px, 0px) scale3d(${s}, ${s}, ${s}) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${-ox}px, 0px, 0px)`}}>
        {kind === 'pitch' && <><Face w={W} h={D} tf={`translate3d(${-W / 2}px, 0px, ${D / 2}px) rotateX(-90deg)`} bg={`repeating-linear-gradient(90deg, ${RL.pitch} 0 150px, ${RL.pitch2} 150px 300px)`} style={{boxShadow: 'inset 0 0 0 7px rgba(255,255,255,.6), inset 0 0 260px rgba(0,0,0,.45)'}}>
            <div style={{position: 'absolute', left: W / 2 - 4, top: 0, width: 8, height: D, background: 'rgba(255,255,255,.6)'}}/>
            <div style={{position: 'absolute', left: W / 2 - 210, top: D / 2 - 210, width: 420, height: 420, borderRadius: '50%', border: '8px solid rgba(255,255,255,.6)', boxSizing: 'border-box'}}/>
            {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: i ? W - 340 : 0, top: D / 2 - 400, width: 340, height: 800, border: '8px solid rgba(255,255,255,.55)', boxSizing: 'border-box'}}/>)}
            {[[.5, .12], [.5, .88], [.12, .12], [.88, .12], [.12, .88], [.88, .88]].map(([px, pz], i) => <div key={i} style={{position: 'absolute', left: W * px - 34, top: D * pz - 34, width: 68, height: 68, borderRadius: '50%', background: 'radial-gradient(circle, #fff3b0 0%, #ffb020 45%, rgba(255,140,0,0) 72%)', opacity: .7 + .3 * Math.sin(t * 4 + i)}}/>)}</Face>
          <Face w={W} h={WH} tf={`translate3d(${-W / 2}px, ${-WH}px, ${-D / 2}px)`} style={wall('#7fb2ff')}/>
          <Face w={D} h={WH} tf={`translate3d(${-W / 2}px, ${-WH}px, ${D / 2}px) rotateY(90deg)`} style={wall(RL.blue)}/>
          <Face w={D} h={WH} tf={`translate3d(${W / 2}px, ${-WH}px, ${D / 2}px) rotateY(90deg)`} style={wall(RL.orange)}/>
          {[[-1, RL.blue], [1, RL.orange]].map(([sd, col]) => <Face key={sd} w={GW} h={GH} tf={`translate3d(${sd * (W / 2 - 3)}px, ${-GH}px, ${GW / 2}px) rotateY(90deg)`} style={{...net(col), border: `10px solid ${col}`, borderBottom: 'none', boxSizing: 'border-box', boxShadow: `0 0 60px ${col}`}}/>)}</>}
        {kind === 'bare' && <Face w={1400} h={1400} tf={'translate3d(-700px, 0px, 700px) rotateX(-90deg)'} bg={'radial-gradient(circle, rgba(60,120,255,.42) 0%, rgba(60,120,255,.12) 38%, rgba(0,0,0,0) 66%)'}/>}
        {kind === 'dust' && <Face w={5000} h={3000} tf={'translate3d(-2500px, 0px, 1200px) rotateX(-90deg)'} bg={'#5a4030'} style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 3px, transparent 3px 160px), repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 3px, transparent 3px 160px)'}}/>}
        {children}</div></div>
    {dim > 0 && <AbsoluteFill style={{background: `rgba(4,7,16,${dim})`}}/>}
  </AbsoluteFill>; };

// ---- HUD parts
const mmss = s => { s = Math.max(0, Math.ceil(s - .001)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export const Score = ({t, c, sb, at = 0, y = 26}) => { const side = (d, col, flip) => { const a = A(c, d.at, at); return <Slab c={col} sk={flip ? 12 : -12} pad={'8px 30px'} style={{minWidth: sb.w ?? 300, display: 'flex', justifyContent: flip ? 'flex-start' : 'flex-end'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, flexDirection: flip ? 'row-reverse' : 'row'}}><Tx s={sb.ns ?? 30} w={700} up it style={{whiteSpace: 'nowrap', opacity: .95}}>{d.name}</Tx><Tx s={sb.vs ?? 64} w={800} lh={1} it style={{whiteSpace: 'nowrap', opacity: t >= a ? 1 : .25}}>{t >= a ? val(t, c, d, at) : (d.to != null ? `${d.pre ?? ''}0${d.unit ?? ''}` : (d.v0 ?? ''))}</Tx></div></Slab>; };
  const ck = sb.clock || {}; const ca = A(c, ck.at, at); const sec = ck.from != null ? lerp(ck.from, ck.to ?? 0, seg(t, ca, ca + (ck.dur ?? 3))) : null; const zero = sec != null && sec <= 0;
  return <div style={{position: 'absolute', left: 0, width: 1920, top: y, display: 'flex', justifyContent: 'center', alignItems: 'stretch', gap: 6, ...fin(t, at, .4)}}>
    {sb.l && side(sb.l, RL.blue, false)}
    <div style={{background: zero || ck.hot ? '#b01226' : 'rgba(6,10,26,.92)', minWidth: 190, padding: '6px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <Tx s={ck.s ?? 58} w={800} lh={1.05}>{sec != null ? mmss(sec) : (ck.text ?? '5:00')}</Tx>{(ck.sub || (zero && ck.zsub)) && <Tx s={18} w={700} up ls={2} c={'#ffd9de'}>{zero && ck.zsub ? ck.zsub : ck.sub}</Tx>}</div>
    {sb.r && side(sb.r, RL.orange, true)}</div>; };
export const Gauge = ({v, max = 100, size = 300, label, text, col = RL.orange}) => { const r = size * .4, C = 2 * Math.PI * r, arc = .75; const k = clamp(v / max);
  return <div style={{position: 'relative', width: size, height: size}}><svg width={size} height={size} style={{position: 'absolute', transform: 'rotate(135deg)'}}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="rgba(6,10,26,.78)" stroke="rgba(255,255,255,.16)" strokeWidth={size * .09} strokeDasharray={`${C * arc} ${C}`}/>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={col} strokeWidth={size * .09} strokeDasharray={`${C * arc * k} ${C}`} style={{filter: `drop-shadow(0 0 ${size * .04}px ${col})`}}/></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Tx s={size * (String(text ?? '').length > 4 ? .2 : .27)} w={800} lh={1} it>{text ?? num(v)}</Tx>{label && <Tx s={size * .075} w={700} up ls={2} c={'#ffd9a8'} style={{marginTop: 4}}>{label}</Tx>}</div></div>; };
export const Chat = ({t, c, msgs, at = 0, x = 40, y = 150, w = 900, s = 36}) => !msgs || !msgs.length ? null : <div style={{position: 'absolute', left: x, top: y, width: w}}>{msgs.map((m, i) => { const a = A(c, m.at, at + .5 + i * .6); return t < a ? null : <div key={i} style={{...up(t, a, .3, 8), marginBottom: 8}}>
  <Tx s={m.s ?? s} w={700} lh={1.3} style={{textShadow: '0 2px 0 rgba(0,0,0,.8), 0 0 12px rgba(0,0,0,.8)'}}>{m.name && <span style={{color: m.c || RL.blue}}>{m.name}: </span>}{m.type ? typed(m.text, t, a + .05, m.type) : m.text}</Tx></div>; })}</div>;
export const Big = ({t, c, big, at = 0}) => { if (!big) return null; const a = A(c, big.at, at); if (t < a) return null; const ra = A(c, big.runAt, a + .3), d = big.dur ?? 1.4; const v = lerp(big.from ?? 0, big.to || 0, eo(seg(t, ra, ra + d))); const land = t >= ra + d ? lerp(1.05, 1, eo5(seg(t, ra + d, ra + d + .4))) : 1;
  return <div style={{position: 'absolute', left: 0, width: 1920, top: big.y ?? 380, textAlign: 'center', ...fin(t, a, .35)}}>
    {big.top && <Tx s={big.ts ?? 44} w={700} up it style={{textShadow: SH, marginBottom: 4}}>{big.top}</Tx>}
    <div style={{transform: `scale(${land})`}}><Tx s={big.s ?? 220} w={800} lh={1.05} ls={-3} it c={big.c || '#fff'} style={{textShadow: `0 0 50px ${big.glow || RL.blue}, ${SH}`, whiteSpace: 'pre'}}>{big.text != null ? big.text : <>{big.pre ?? ''}{num(v, big.dec || 0)}{big.unit ?? ''}{t >= ra + d ? (big.plus ?? '') : ''}</>}</Tx></div>
    {big.sub && <div style={up(t, A(c, big.subAt, ra + d + .1))}><Tx s={big.ss ?? 44} w={600} style={{textShadow: SH, marginTop: 6}}>{big.sub}</Tx></div>}</div>; };
const Head = ({t, at, top, sub, subAt, y = 60, s = 84}) => <div style={{position: 'absolute', left: 0, width: 1920, top: y, textAlign: 'center'}}>
  {top && <div style={up(t, at + .1)}><Tx s={s} w={800} up it lh={1.08} style={{textShadow: SH, whiteSpace: 'pre-line'}}>{top}</Tx></div>}
  {sub && <div style={up(t, subAt ?? at + .5)}><Tx s={40} w={600} c={'#dfe8ff'} style={{textShadow: SH, marginTop: 10}}>{sub}</Tx></div>}</div>;
export {Head};
const idle = (t, i) => ({x: Math.sin(t * .5 + i * 2.1) * 620 + (i % 2 ? 260 : -260), z: Math.cos(t * .37 + i * 1.3) * 420, yaw: -(Math.atan2(-Math.sin(t * .37 + i * 1.3) * 420 * .37, Math.cos(t * .5 + i * 2.1) * 620 * .5) * 180 / Math.PI)});

// ---- kickoff: the countdown carries the fact, then the cars go
export const RlKick = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ga = A(c, e.goAt, at + 3); const k = eio(seg(t, ga, ga + .85)); const its = e.items || []; const cur = its.reduce((m, x, i) => t >= A(c, x.at) ? i : m, -1); const kk = clamp((t - at) / sd); const n = e.n ?? 3;
  const rx = -30, ry = lerp(-28, -12, kk); const hit = t >= ga + .8; const bt = t - ga - .8;
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} rx={rx} ry={ry} cy={e.cy ?? 720} s={.74} dim={e.dim ?? .1}>
      {Array.from({length: n}, (_, i) => { const z = (i - (n - 1) / 2) * 300; return <React.Fragment key={i}><Car x={lerp(-820, -120 - Math.abs(z) * .5, k)} z={z * (1 - k * .6)} c={RL.blue} boost={k > 0 && k < 1 ? .8 : 0}/>{!e.solo && <Car x={lerp(820, 120 + Math.abs(z) * .5, k)} z={z * (1 - k * .6)} yaw={180} c={RL.orange} boost={k > 0 && k < 1 ? .8 : 0}/>}</React.Fragment>; })}
      {(e.dropAt == null || t >= A(c, e.dropAt)) && <Ball x={hit ? bt * 240 * (e.dir ?? 1) : 0} y={hit ? Math.abs(Math.sin(bt * 2.6)) * 420 * Math.exp(-bt * .5) : (e.dropAt != null ? (d => d < .5 ? 1100 * (1 - (d / .5) ** 2) : Math.abs(Math.sin((d - .5) * 5)) * 260 * Math.exp(-(d - .5) * 1.6))(t - A(c, e.dropAt)) : 0)} z={hit ? -bt * 60 : 0} r={70} rx={rx} ry={ry}/>}
    </Arena>
    {e.sb && <Score t={t} c={c} sb={e.sb} at={at}/>}
    <Head t={t} at={at} top={e.top} y={e.sb ? 150 : 60} s={e.ts ?? 64}/>
    {cur >= 0 && (() => { const it = its[cur], a = A(c, it.at); const p = eo5(seg(t, a, a + .3)); return <div style={{position: 'absolute', left: 0, width: 1920, top: e.y ?? 300, textAlign: 'center', transform: `scale(${lerp(1.5, 1, p)})`, opacity: clamp(p * 1.5)}}>
      <Tx s={it.s ?? 280} w={800} it lh={1} c={it.c || '#fff'} style={{textShadow: `0 0 60px ${it.glow || RL.blue}, ${SH}`, whiteSpace: 'pre'}}>{it.label}</Tx>{it.sub && <Tx s={52} w={700} style={{textShadow: SH, marginTop: 6}}>{it.sub}</Tx>}</div>; })()}
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 70, textAlign: 'center', ...up(t, A(c, e.subAt, at + 1))}}><Tx s={42} w={600} style={{textShadow: SH}}>{e.sub}</Tx></div>}
  </AbsoluteFill>; };

// ---- the match HUD over the arena or a real picture
export const RlHud = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const kk = clamp((t - at) / Math.max(3, sd - at)); const g = e.gauge; const rx = -31, ry = lerp(-24, -14, kk);
  return <AbsoluteFill style={fin(t, at, .45)}>
    {(e.bg === 'arena' || !e.bg) && !e.bgv ? <Arena t={t} rx={rx} ry={ry} cy={e.cy ?? 700} s={e.sc ?? .78} dim={e.dim ?? .18}>
        {(e.cars ?? [0, 1, 2, 3]).map(i => { const p = idle(t, i); return <Car key={i} x={p.x} z={p.z} yaw={p.yaw} c={i % 2 ? RL.orange : RL.blue} boost={(Math.sin(t * 1.3 + i * 2) > .5) ? .6 : 0}/>; })}
        {e.ball !== false && <Ball x={Math.sin(t * .8) * 500} y={Math.abs(Math.sin(t * 1.7)) * 300} z={Math.cos(t * .6) * 300} r={66} rx={rx} ry={ry}/>}</Arena>
      : e.bgv ? <><VidIn src={e.bgv} at={at} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', filter: `brightness(${e.b ?? .62})`}}/>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 80% at 50% 48%, rgba(4,6,14,0) 40%, rgba(4,6,14,.55) 100%)'}}/></>
      : <><Img src={staticFile(`a/photos/${e.bg}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', objectPosition: e.pos || '50% 50%', transform: `scale(${lerp(1.04, 1.12, kk)})`, filter: `brightness(${e.b ?? .6})`}}/>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 80% at 50% 48%, rgba(4,6,14,0) 40%, rgba(4,6,14,.6) 100%)'}}/></>}
    {e.sb && <Score t={t} c={c} sb={e.sb} at={at}/>}
    <Chat t={t} c={c} msgs={e.chat} at={at} w={e.chatW ?? 900} s={e.chatS ?? 36}/>
    <Big t={t} c={c} big={e.big} at={at}/>
    {g && t >= A(c, g.at, at) && <div style={{position: 'absolute', right: g.x ?? 50, bottom: g.yb ?? 40, ...fin(t, A(c, g.at, at), .3)}}><Gauge v={roll(t, g, A(c, g.runAt ?? g.at, at))} max={g.max ?? 100} size={g.size ?? 330} label={g.label} text={g.text ? `${g.pre ?? ''}${num(roll(t, g, A(c, g.runAt ?? g.at, at)), g.dec || 0)}${g.unit ?? ''}` : undefined}/></div>}
    {e.credit && <div style={{position: 'absolute', left: 30, bottom: 20}}><Tx s={15} c={'rgba(255,255,255,.7)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)'}}>{e.credit}</Tx></div>}
  </AbsoluteFill>; };

// ---- the ball goes in; the goal explodes; the number is what bursts out
export const RlGoal = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ha = A(c, e.hitAt, at + 1.2); const col = e.side === 'blue' ? RL.blue : RL.orange; const sgn = e.side === 'blue' ? -1 : 1; const k = seg(t, ha - 1.1, ha); const x = (t - ha);
  const rx = -24, ry = sgn * lerp(-34, -26, clamp((t - at) / sd)); const W = 2400;
  return <AbsoluteFill style={fin(t, at, .35)}><Arena t={t} rx={rx} ry={ry} cx={960 + sgn * 330} cy={700} s={.9} ox={sgn * 1000} dim={e.dim ?? .12}>
      <Car x={sgn * lerp(-200, 760, eo(k))} z={lerp(260, 40, k)} yaw={sgn > 0 ? -12 : 192} c={sgn > 0 ? RL.blue : RL.orange} boost={k < 1 ? .9 : 0}/>
      {t < ha && <Ball x={sgn * lerp(300, W / 2 + 40, k * k)} y={60 + Math.sin(k * Math.PI) * 190} z={lerp(120, 0, k)} r={70} rx={rx} ry={ry}/>}
    </Arena>
    {x >= 0 && <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${50 + sgn * 26}% 52%, #fff 0%, ${col} 18%, rgba(0,0,0,0) ${30 + x * 60}%)`, opacity: clamp(1 - x / .9)}}/>
      {[0, 1, 2].map(i => { const r = (x - i * .12) * 1500; return r <= 0 ? null : <div key={i} style={{position: 'absolute', left: 960 + sgn * 500 - r, top: 560 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${Math.max(2, 26 - x * 20)}px solid ${i === 1 ? '#fff' : col}`, opacity: clamp(1 - (x - i * .12) / 1.1), boxSizing: 'border-box'}}/>; })}
      {Array.from({length: 22}, (_, i) => { const an = i / 22 * Math.PI * 2 + rnd(i) * .4, sp = 500 + rnd(i + 9) * 900; const d = eo(clamp(x / 1.3)) * sp; return <div key={i} style={{position: 'absolute', left: 960 + sgn * 500 + Math.cos(an) * d, top: 560 + Math.sin(an) * d * .7, width: 60 + rnd(i + 3) * 90, height: 12, background: i % 3 ? col : '#fff', transform: `rotate(${an}rad)`, opacity: clamp(1.2 - x / 1.3), borderRadius: 6}}/>; })}
    </AbsoluteFill>}
    {x >= .08 && <div style={{position: 'absolute', left: 0, width: 1920, top: e.y ?? 300, textAlign: 'center', transform: `scale(${lerp(.3, 1, eo5(seg(x, .08, .55)))})`}}>
      {e.top && <Tx s={e.ts ?? 56} w={800} up it style={{textShadow: SH}}>{e.top}</Tx>}
      <Tx s={e.s ?? 240} w={800} it lh={1.05} ls={-3} style={{textShadow: `0 0 70px ${col}, 0 0 20px ${col}, ${SH}`, whiteSpace: 'pre'}}>{e.to != null ? `${e.pre ?? ''}${num(lerp(0, e.to, eo(seg(x, .1, .1 + (e.dur ?? 1.1)))), e.dec || 0)}${e.unit ?? ''}` : e.text}</Tx>
      {e.sub && <div style={up(t, A(c, e.subAt, ha + 1.2))}><Tx s={e.ss ?? 48} w={600} style={{textShadow: SH, marginTop: 8, whiteSpace: 'pre-line'}}>{e.sub}</Tx></div>}</div>}
    {x < 0 && e.pre0 && <Head t={t} at={at} top={e.pre0} s={64}/>}
    {e.sb && <Score t={t} c={c} sb={e.sb} at={at}/>}
  </AbsoluteFill>; };

// ---- the boost gauge, full screen: it fills to the figure, in steps if there are several
export const RlGauge = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const st = e.steps || [{to: e.to, at: e.runAt ?? [null, 0]}]; let v = e.from ?? 0, lab = e.label, txt = null; const rx = -30, ry = -18;
  st.forEach(s => { const a = A(c, s.at, at + .4); if (t >= a) { const k = eo(seg(t, a, a + (s.dur ?? 1.0))); v = lerp(v, s.to, k); if (s.label) lab = s.label; if (s.text) txt = s.text; } });
  const cx = ((t - at) * 420) % 3400 - 1700;
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} rx={rx} ry={ry} cy={760} s={.8} dim={e.dim ?? .5}><Car x={cx} z={260} c={e.col === 'blue' ? RL.blue : RL.orange} boost={clamp(v / (e.max ?? 100)) * .9 + .1}/></Arena>
    <Head t={t} at={at} top={e.top} s={e.ts ?? 66}/>
    <div style={{position: 'absolute', left: 960 - (e.size ?? 560) / 2 + (e.dx ?? 0), top: e.y ?? 250}}><Gauge v={v} max={e.max ?? 100} size={e.size ?? 560} label={lab} text={txt ?? `${e.pre ?? ''}${num(v, e.dec || 0)}${e.unit ?? ''}`}/></div>
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, top: (e.y ?? 250) + (e.size ?? 560) + 10, textAlign: 'center', ...up(t, A(c, e.subAt, at + 1.6))}}><Tx s={46} w={600} style={{textShadow: SH}}>{e.sub}</Tx></div>}
  </AbsoluteFill>; };

// ---- the ranked ladder: rising steps with a badge on each
const TIERS = ['#b06a3b', '#b9c2cc', '#f0c23c', '#63d8e6', '#3d8bff', '#b45cff', '#ff3d5a', '#ffffff'];
export const RlRanks = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const n = its.length; const SX = e.sx ?? Math.min(300, 2300 / n); const kk = clamp((t - at) / sd); const bw = SX * .82;
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} kind={'bare'} rx={-14} ry={lerp(-16, -6, kk)} cy={e.cy ?? 900} s={e.sc ?? .78} dim={0}>
      {its.map((it, i) => { const a = A(c, it.at, at + .4 + i * .25); const on = seg(t, a, a + .3); const h = 50 + i * (e.rise ?? 54); const col = it.c || TIERS[Math.round(i * (TIERS.length - 1) / Math.max(1, n - 1))]; const x = (i - (n - 1) / 2) * SX;
        return <React.Fragment key={i}><Box x={x} y={0} z={0} w={bw} h={h} d={220} c={on > .5 ? '#16254f' : '#0d1530'} edge={on > .5 ? col : 'rgba(255,255,255,.12)'}/>
          <Face w={SX * 1.3} h={330} tf={`translate3d(${x - SX * .65}px, ${-(h + 330 + (1 - eo5(on)) * 40)}px, 0px)`} bg={'transparent'} style={{opacity: lerp(it.ghost ? .0 : .28, 1, on), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end'}}>
            {it.v != null && <Tx s={it.vs ?? e.vs ?? 62} w={800} it lh={1.05} style={{textShadow: SH, whiteSpace: 'nowrap'}}>{it.v}</Tx>}
            <div style={{width: 120, height: 132, margin: '8px 0', clipPath: 'polygon(50% 0, 100% 22%, 100% 70%, 50% 100%, 0 70%, 0 22%)', background: `linear-gradient(160deg, #fff 0%, ${col} 30%, ${col} 60%, rgba(0,0,0,.55) 130%)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 46, height: 46, borderLeft: '10px solid rgba(255,255,255,.9)', borderTop: '10px solid rgba(255,255,255,.9)', transform: 'rotate(45deg) translate(8px, 8px)'}}/></div>
            <Tx s={it.ls ?? e.ls ?? 30} w={700} up style={{textShadow: SH, whiteSpace: 'pre', textAlign: 'center', lineHeight: 1.1}}>{it.label}</Tx></Face></React.Fragment>; })}
    </Arena><Head t={t} at={at} top={e.top} sub={e.sub} subAt={e.subAt != null ? A(c, e.subAt) : undefined} s={e.ts ?? 68}/></AbsoluteFill>; };

// ---- side-on: the clock at zero, the ball still in the air
export const RlZero = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const pts = (e.pts || []).map(p => ({...p, a: A(c, p.at)})); const GY = 880; let bx = pts.length ? pts[0].x : 960, by = 0;
  for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; if (t >= p.a) { const k = clamp((t - p.a) / Math.max(.01, q.a - p.a)); bx = lerp(p.x, q.x, k); by = lerp(p.h, q.h, k) + (q.arc ?? 260) * 4 * k * (1 - k); } }
  if (pts.length && t < pts[0].a) { bx = pts[0].x; by = pts[0].h; } const last = pts[pts.length - 1]; const done = last && t >= last.a; const flash = last && last.goal ? clamp(1 - (t - last.a) / .8) * (t >= last.a ? 1 : 0) : 0;
  return <AbsoluteFill style={{...fin(t, at, .4), background: 'radial-gradient(ellipse 90% 70% at 50% 0%, #20357a 0%, #0b1434 50%, #05070f 100%)', overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.7) 0 1.3px, transparent 1.8px)', backgroundSize: '23px 15px', opacity: .2, WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 30%, transparent 55%)'}}/>
    <div style={{position: 'absolute', left: 0, top: GY, width: 1920, height: 200, background: `linear-gradient(180deg, ${RL.pitch} 0%, #1a5a31 100%)`, borderTop: '6px solid rgba(255,255,255,.7)'}}/>
    {[[40, RL.blue], [1920 - 40 - 170, RL.orange]].map(([x, col], i) => <div key={i} style={{position: 'absolute', left: x, top: GY - 300, width: 170, height: 300, border: `12px solid ${col}`, borderBottom: 'none', boxSizing: 'border-box', ...net(col), boxShadow: `0 0 50px ${col}`}}/>)}
    {pts.slice(0, -1).map((p, i) => p.car === false ? null : (() => { const d = t - p.a; const j = Math.exp(-d * d * 14); const col = p.c === 'o' ? RL.orange : RL.blue; return <div key={i} style={{position: 'absolute', left: p.x - 80 + (p.c === 'o' ? 40 : -40), top: GY - 56 - (p.h - 20) * j, width: 150, height: 50, transform: `rotate(${(p.c === 'o' ? 1 : -1) * 28 * j}deg)`}}>
      <div style={{position: 'absolute', left: 0, top: 14, width: 150, height: 30, background: col, borderRadius: 6}}/><div style={{position: 'absolute', left: 40, top: 0, width: 66, height: 22, background: '#111a33', borderRadius: 4}}/>{[14, 104].map(wx => <div key={wx} style={{position: 'absolute', left: wx, top: 30, width: 30, height: 30, borderRadius: 15, background: '#0c0e14'}}/>)}</div>; })())}
    <div style={{position: 'absolute', left: bx - 60, top: GY - 120 - by, width: 120, height: 120, borderRadius: '50%', backgroundImage: `${HEX}, radial-gradient(circle at 34% 28%, #fff 0%, #e3eaf6 32%, #94a2bf 72%, #56617f 100%)`, backgroundSize: '34px 58px, cover', boxShadow: '0 0 30px rgba(255,255,255,.35)'}}/>
    <div style={{position: 'absolute', left: bx - 50, top: GY - 8, width: 100, height: 16, borderRadius: '50%', background: 'rgba(0,0,0,.45)', opacity: clamp(1 - by / 600, .1, 1)}}/>
    {e.hline && <div style={{position: 'absolute', left: bx + 90, top: GY - 60 - by / 2 - 20, ...fin(t, A(c, e.hline.at, at), .3)}}><Tx s={34} w={700} it style={{textShadow: SH}}>{by > 6 ? e.hline.up : e.hline.down}</Tx></div>}
    {flash > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at ${last.x / 19.2}% 70%, #fff 0%, ${last.goal === 'blue' ? RL.blue : RL.orange} 22%, rgba(0,0,0,0) 60%)`, opacity: flash}}/>}
    {e.sb && <Score t={t} c={c} sb={e.sb} at={at}/>}
    {(e.lines || []).map((l, i) => { const a = A(c, l.at); const o = l.out != null ? 1 - seg(t, A(c, l.out), A(c, l.out) + .3) : 1; return t < a ? null : <div key={i} style={{position: 'absolute', left: 0, width: 1920, top: l.y ?? 220, textAlign: 'center', opacity: o}}><div style={up(t, a, .4)}><Tx s={l.s ?? 84} w={800} it up={l.up !== false} c={l.c || '#fff'} style={{textShadow: SH, whiteSpace: 'pre-line'}}>{l.text}</Tx></div></div>; })}
    {e.replay && <div style={{position: 'absolute', left: 50, top: 150, ...fin(t, A(c, e.replay, at), .3)}}><Slab c={'#b01226'}><Tx s={34} w={800} it up ls={3}>Replay</Tx></Slab></div>}
  </AbsoluteFill>; };

// ---- the stand filling seat by seat under a rolling count
export const RlCrowd = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ra = A(c, e.runAt, at + .4), dur = e.dur ?? 1.8; const k = eo(seg(t, ra, ra + dur)); const v = (e.to || 0) * k; const cols = e.cols ?? 30, n = e.n ?? 180; const rows = Math.ceil(n / cols); const per = e.per ?? ((e.to || n) / n); const cap = e.cap; const kk = clamp((t - at) / sd);
  const sw = Math.min(54, 1700 / cols), shh = sw * .8;
  return <AbsoluteFill style={{...fin(t, at, .4), background: 'radial-gradient(ellipse 90% 70% at 50% 0%, #20357a 0%, #0b1434 50%, #05070f 100%)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, perspective: 1800, perspectiveOrigin: '50% 20%'}}><div style={{position: 'absolute', left: 960 - cols * sw / 2, top: e.y ?? 470, width: cols * sw, transformOrigin: '50% 0', transform: `rotateX(${lerp(38, 30, kk)}deg) scale(${lerp(.96, 1.02, kk)})`}}>
      {Array.from({length: rows}, (_, r) => <div key={r} style={{display: 'flex', marginBottom: shh * .55, paddingBottom: 6, borderBottom: '4px solid rgba(120,150,220,.25)'}}>{Array.from({length: cols}, (_, i) => { const id = r * cols + i; if (id >= n) return <div key={i} style={{width: sw}}/>; const order = (id * 7919) % n; const on = (order + .5) * per <= v; const over = cap != null && (order + .5) * per > cap;
        return <div key={i} style={{width: sw, height: shh, display: 'flex', justifyContent: 'center'}}><div style={{width: sw * .74, height: shh, borderRadius: `${sw * .3}px ${sw * .3}px 4px 4px`, background: on ? (over ? RL.red : [RL.blue, RL.orange, '#e9eefb'][id % 3]) : 'rgba(255,255,255,.08)', boxShadow: on ? `0 0 12px ${over ? RL.red : 'rgba(255,255,255,.35)'}` : 'none'}}/></div>; })}</div>)}</div></div>
    <div style={{position: 'absolute', left: 0, width: 1920, top: e.ty ?? 50, textAlign: 'center'}}>
      {e.top && <Tx s={42} w={700} up it style={{textShadow: SH}}>{e.top}</Tx>}
      <Tx s={e.s ?? 200} w={800} it lh={1.05} ls={-3} style={{textShadow: `0 0 50px ${RL.blue}, ${SH}`}}>{e.text != null ? e.text : `${e.pre ?? ''}${e.div ? num(v / e.div, e.dec || 0) : num(v)}${e.unit ?? ''}${t >= ra + dur ? (e.plus ?? '') : ''}`}</Tx>
      {e.sub && <div style={up(t, A(c, e.subAt, ra + dur + .2))}><Tx s={44} w={600} style={{textShadow: SH}}>{e.sub}</Tx></div>}</div>
    {e.banner && t >= A(c, e.banner.at) && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 90, display: 'flex', justifyContent: 'center', ...up(t, A(c, e.banner.at), .3)}}><Slab c={e.banner.c || '#b01226'}><Tx s={54} w={800} it up>{e.banner.text}</Tx></Slab></div>}
    {e.note && <div style={{position: 'absolute', right: 34, bottom: 22}}><Tx s={18} c={'rgba(255,255,255,.8)'}>{e.note}</Tx></div>}
  </AbsoluteFill>; };

// ---- the stadium's big screen
export const RlJumbo = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const kk = clamp((t - at) / sd); const W = e.w ?? 1500, H = e.h ?? 560; const rx = -22, ry = lerp(-10, 6, kk);
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} rx={rx} ry={ry} cy={1010} s={.62} dim={.25}><Car x={-500} z={0} c={RL.blue}/><Car x={500} z={0} yaw={180} c={RL.orange}/><Ball r={70} rx={rx} ry={ry}/></Arena>
    {[-1, 1].map(s => <div key={s} style={{position: 'absolute', left: 960 + s * W * .36 - 5, top: 0, width: 10, height: 80, background: '#2a3350'}}/>)}
    <div style={{position: 'absolute', left: 960 - W / 2, top: 70, width: W, height: H, background: 'linear-gradient(180deg, #0a1a44 0%, #071230 100%)', border: '14px solid #1a2444', borderRadius: 18, boxSizing: 'border-box', boxShadow: `0 0 120px rgba(40,120,255,.5), inset 0 0 120px rgba(40,120,255,.25)`, overflow: 'hidden', transform: `scale(${lerp(.98, 1.02, kk)})`}}>
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 2px, transparent 2px 6px)'}}/>
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 12, background: `linear-gradient(90deg, ${RL.blue} 0 50%, ${RL.orange} 50% 100%)`}}/>
      <div style={{position: 'absolute', inset: '30px 50px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: e.gap ?? 14}}>
        {(e.lines || []).map((l, i) => { const a = A(c, l.at, at + .3 + i * .5); if (t < a && !l.keep) return null; const st = l.strikeAt != null ? seg(t, A(c, l.strikeAt), A(c, l.strikeAt) + .3) : 0; const txt = l.type ? typed(l.text, t, a, l.type) : l.text;
          return <div key={i} style={{...(l.type ? {} : up(t, a, .4, 14)), position: 'relative', opacity: lerp(1, .4, st)}}><Tx s={l.s ?? 80} w={l.w ?? 800} it={l.it !== false} up={l.up} c={l.c || '#fff'} lh={1.12} style={{textAlign: 'center', whiteSpace: 'pre-line', textShadow: `0 0 26px ${l.glow || 'rgba(90,160,255,.8)'}`}}>{txt}{l.type && txt.length < l.text.length ? '▌' : ''}</Tx>
            {st > 0 && <div style={{position: 'absolute', left: '-2%', top: '50%', width: `${104 * st}%`, height: 8, background: RL.red}}/>}</div>; })}</div></div>
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, top: 70 + H + 24, textAlign: 'center', ...up(t, A(c, e.subAt, at + 1.5))}}><Tx s={40} w={600} style={{textShadow: SH}}>{e.sub}</Tx></div>}
  </AbsoluteFill>; };

// ---- era piece: a 2003 arena shooter's HUD; a boxy vehicle drives into it
export const RlShoot = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ca = A(c, e.carAt, at + 1.2); const k = eo(seg(t, ca, ca + 1.6)); const F = 'Arial, Helvetica, sans-serif'; const kk = clamp((t - at) / sd);
  return <AbsoluteFill style={fin(t, at, .4)}><Arena t={t} kind={'dust'} rx={-12} ry={lerp(-30, -18, kk)} cy={760} s={1}>
      {[[-900, -700, 260, 420], [700, -900, 320, 520], [-200, -1200, 200, 300]].map(([x, z, w, h], i) => <Box key={i} x={x} z={z} w={w} h={h} d={w} c={'#7a6a58'}/>)}
      {t >= ca && <G x={lerp(-1700, e.stop ?? 60, k)} z={200}><Box w={300} h={60} d={170} y={50} c={'#8b939c'}/><Box x={-30} w={130} h={56} d={130} y={110} c={'#4a525c'}/>{[[-100, 95], [100, 95], [-100, -95], [100, -95]].map(([wx, wz], i) => <Box key={i} x={wx} z={wz} w={84} h={84} d={34} c={'#15171b'}/>)}</G>}
    </Arena>
    <div style={{position: 'absolute', left: 960 - 22, top: 540 - 22, width: 44, height: 44}}><div style={{position: 'absolute', left: 20, top: 0, width: 4, height: 44, background: '#7dff7d'}}/><div style={{position: 'absolute', left: 0, top: 20, width: 44, height: 4, background: '#7dff7d'}}/></div>
    {[['HEALTH', e.hp ?? '100', 60], ['ARMOR', '50', 330]].map(([k2, v, x]) => <div key={k2} style={{position: 'absolute', left: x, bottom: 40, padding: '10px 22px', background: 'rgba(20,40,80,.55)', border: '2px solid rgba(160,200,255,.6)'}}><Tx s={20} w={700} f={F} c={'#bcd6ff'}>{k2}</Tx><Tx s={66} w={700} f={F} lh={1} c={'#ffe680'}>{v}</Tx></div>)}
    <div style={{position: 'absolute', right: 60, bottom: 40, padding: '10px 22px', background: 'rgba(20,40,80,.55)', border: '2px solid rgba(160,200,255,.6)', textAlign: 'right'}}><Tx s={20} w={700} f={F} c={'#bcd6ff'}>AMMO</Tx><Tx s={66} w={700} f={F} lh={1} c={'#ffe680'}>{e.ammo ?? '30'}</Tx></div>
    <div style={{position: 'absolute', left: 60, top: 50, width: 1300}}>{(e.feed || []).map((m, i) => { const a = A(c, m.at, at + .5 + i * .7); return t < a ? null : <div key={i} style={up(t, a, .25, 6)}><Tx s={m.s ?? 40} w={700} f={F} c={m.c || '#fff'} lh={1.4} style={{textShadow: '2px 2px 0 #000'}}>{m.type ? typed(m.text, t, a, m.type) : m.text}</Tx></div>; })}</div>
    {e.label && <div style={{position: 'absolute', left: 0, width: 1920, top: e.ly ?? 250, textAlign: 'center', ...up(t, A(c, e.labelAt, ca + 1.2), .4)}}><Tx s={e.s ?? 120} w={700} f={F} c={'#ffe680'} style={{textShadow: '4px 4px 0 #000'}}>{e.label}</Tx>{e.sub && <Tx s={44} w={700} f={F} style={{textShadow: '2px 2px 0 #000'}}>{e.sub}</Tx>}</div>}
  </AbsoluteFill>; };

export const RLK = {rl_kick: RlKick, rl_hud: RlHud, rl_goal: RlGoal, rl_gauge: RlGauge, rl_ranks: RlRanks, rl_zero: RlZero, rl_crowd: RlCrowd, rl_jumbo: RlJumbo, rl_shoot: RlShoot};

// ---- the chapter card: the arena before kickoff, the title on a slanted banner, the question typed into quick chat
export const RlChapter = ({t, n, title, q}) => { const T0 = 1.0, per = .06; const ty = Math.floor(clamp((t - T0) / (title.length * per)) * title.length); const done = T0 + title.length * per; const qa = done + .5; const plain = q.replace(/\[\[|\]\]/g, ''); const qn = Math.floor(clamp((t - qa) / (plain.length * .04)) * plain.length); const k = clamp(t / 8); const rx = -28, ry = lerp(-30, -14, k);
  return <AbsoluteFill style={{opacity: seg(t, 0, .5)}}>
    <Arena t={t} rx={rx} ry={ry} cy={760} s={.74} dim={.22}>
      {[-1, 0, 1].map(i => <React.Fragment key={i}><Car x={-820} z={i * 300} c={RL.blue}/><Car x={820} z={i * 300} yaw={180} c={RL.orange}/></React.Fragment>)}
      <Ball r={72} rx={rx} ry={ry} y={Math.max(0, 400 - t * 500)}/></Arena>
    <div style={{position: 'absolute', left: 120, top: 150}}>
      <div style={{display: 'inline-block', ...fin(t, .4, .4)}}><Slab c={n % 2 ? RL.blue : RL.orange} pad={'8px 34px'}><Tx s={44} w={800} it up ls={3}>Chapter {n}</Tx></Slab></div>
      <Tx s={title.length > 18 ? 118 : title.length > 12 ? 140 : 170} w={800} lh={1.06} ls={-2} it up style={{whiteSpace: 'pre-wrap', width: 1680, textShadow: SH, marginTop: 18}}>{title.slice(0, ty)}<span style={{opacity: 0}}>{title.slice(ty)}</span></Tx></div>
    <div style={{position: 'absolute', left: 120, bottom: 110, ...fin(t, done + .1, .4)}}><Tx s={48} w={700} lh={1.3} style={{textShadow: '0 2px 0 rgba(0,0,0,.8), 0 0 14px rgba(0,0,0,.9)', whiteSpace: 'pre'}}><span style={{color: n % 2 ? RL.blue : RL.orange}}>[Quick chat] </span>{plain.slice(0, qn)}{qn < plain.length ? '▌' : ''}</Tx></div>
  </AbsoluteFill>; };
