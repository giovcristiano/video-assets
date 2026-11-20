// SpaceX kit: real captures and photographs, plus panels drawn in the manner of SpaceX's own screens (the launch webcast's telemetry, mission clocks, flight profiles).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd, clock} from './lib.jsx';

// (fourth pass) the stage is SpaceX's own black and white: neutral black, grey panels, no navy cast. Blue stays as the accent for figures only.
export const SX = {bg: '#000000', panel: '#0c0c0d', panel2: '#151617', line: '#2f3133', text: '#ffffff', sub: '#a7a9ac', dim: '#6d6e71', blue: '#8fbfe8', ice: '#e6e7e8', deep: '#005288', unit: '#8a8c8f',
  green: '#35d68f', red: '#ff4d3d', amber: '#f0b23e', flame: '#ff8b3d', paper: '#ffffff', ink: '#0b0b0c'};
const FAM = {d: 'DDIN', c: 'DDIN', x: 'DDIN', m: 'DDIN'}; const FS = {c: .8, x: 1.06};
// T: D-DIN. f = d (text) | c (condensed) | x (expanded); up = SpaceX-style capitals with wide tracking
export const T = ({children, s: s0 = 40, w = 400, c = SX.text, f = 'd', ls, lh = 1.2, up, it, style}) => { const s = s0 * (FS[f] || 1);
  return <div style={{fontFamily: FAM[f] || f, fontWeight: w >= 600 ? 700 : 400, fontSize: s, color: c, fontStyle: it ? 'italic' : 'normal', letterSpacing: (up ? s * .01 : ls != null ? ls * (FS[f] || 1) : s * .01), lineHeight: f === 'c' ? lh / .8 * .86 : lh, textTransform: 'none', ...style}}>{children}</div>; };   // sixth pass: `up` no longer shouts (no capitals, no wide tracking)
// (fourth pass) the small labels are no longer monospace: D-DIN with tabular figures and modest tracking, never tiny. `Mono` keeps its name so every caller follows.
const MPN = [['spacex', 'SpaceX'], ['nasa', 'NASA'], ['falcon', 'Falcon'], ['starship', 'Starship'], ['merlin', 'Merlin'], ['dragon', 'Dragon'], ['starlink', 'Starlink'], ['mars', 'Mars'], ['moon', 'Moon'], ['earth', 'Earth'], ['omelek', 'Omelek'], ['tintin a', 'Tintin A'], ['tintin b', 'Tintin B'], ['new shepard', 'New Shepard'], ['blue origin', 'Blue Origin'], ['iss', 'ISS'], ['t+', 'T+'],
  ['january', 'January'], ['february', 'February'], ['march', 'March'], ['april', 'April'], ['june', 'June'], ['july', 'July'], ['august', 'August'], ['september', 'September'], ['october', 'October'], ['november', 'November'], ['december', 'December']];
const quiet = v => { let x = v.toLowerCase(); MPN.forEach(([a, b]) => { x = x.split(a).join(b); }); return x.charAt(0).toUpperCase() + x.slice(1); };
// (sixth pass) the small labels inside the company's own animations are quiet: sentence case, no tracking, regular weight. The widely tracked capitals read as a control room.
export const Mono = ({children, s = 26, w = 400, c = SX.text, style, ls = 0}) => { const S = Math.max(22, s * 1.12); const caps = typeof children === 'string' && children === children.toUpperCase() && /[A-Z]/.test(children);
  return <div style={{fontFamily: 'DDIN', fontWeight: 400, fontSize: S, color: c, letterSpacing: S * .01, lineHeight: 1.3, whiteSpace: 'pre', fontFeatureSettings: '"tnum" 1', ...style}}>{caps ? quiet(children) : children}</div>; };
export const abs = (x = 0, y = 0, o = {}) => ({position: 'absolute', left: x, top: y, ...o});
export const fadeUp = (t, at, d = .45, dy = 22) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
export const fadeIn = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
export const wipe = (t, at, d = .6) => { const k = eo5(seg(t, at, at + d)); return {clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, opacity: t < at ? 0 : 1}; };

// black stage with one cold light that drifts; limb = the curve of the Earth along the bottom (a thin lit horizon, no stars, no dust)
export const Stage = ({t = 0, children, light = '#ffffff', k = .06, cx = 50, cy = 40, bg = '#0a0a0b', limb}) => <AbsoluteFill style={{background: bg}}>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 72% 62% at ${cx + Math.sin(t * .1) * 4}% ${cy + Math.cos(t * .08) * 3}%, rgba(214,222,235,${k * .9}) 0%, transparent 72%)`}}/>
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 78% at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,.5) 100%)'}}/>
  {children}</AbsoluteFill>;

// camera that never stops: perspective tilt and dolly, linear over the scene
export const Cam3 = ({t, dur, rx = [0, 0], ry = [0, 0], z = [0, 0], x = [0, 0], y = [0, 0], s = [1, 1], persp = 2400, origin = '50% 50%', children, style}) => { const k = clamp(t / Math.max(.01, dur)); const L = a => lerp(a[0], a[1], k);
  return <AbsoluteFill style={{perspective: persp, perspectiveOrigin: origin, ...style}}><AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `translate3d(${L(x)}px, ${L(y)}px, ${L(z)}px) rotateX(${L(rx)}deg) rotateY(${L(ry)}deg) scale(${L(s)})`}}>{children}</AbsoluteFill></AbsoluteFill>; };

// corner brackets: the frame telemetry draws around whatever it is tracking
export const Brackets = ({w, h, c = SX.ice, n = 22, th = 2, o = .8, inset = -8}) => <>{[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], i) =>
  <div key={i} style={{position: 'absolute', left: a ? undefined : inset, right: a ? inset : undefined, top: b ? undefined : inset, bottom: b ? inset : undefined, width: n, height: n, opacity: o,
    borderLeft: a ? 'none' : `${th}px solid ${c}`, borderRight: a ? `${th}px solid ${c}` : 'none', borderTop: b ? 'none' : `${th}px solid ${c}`, borderBottom: b ? `${th}px solid ${c}` : 'none'}}/>)}</>;

// a real capture (page, filing, post) as a card; marker highlights are given in the image's own pixels and sweep left to right
export const Shot = ({src, iw, ih, w, t = 0, hl = [], radius = 2, cap, capAt = 0, style, ext = 'png', crop, top = 0, at = 0, dark, tilt = 0}) => { const sc = w / iw; const vh = (crop || ih - top) * sc; const k = eo5(seg(t, at, at + .5));
  if (t < at) return null;
  return <div style={{width: w, opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 46}px) rotate(${tilt}deg)`, ...style}}>
    <div style={{width: w, height: vh, position: 'relative', borderRadius: radius, overflow: 'hidden', background: dark ? '#10141a' : '#fff', boxShadow: '0 50px 120px rgba(0,0,0,.8), 0 0 0 1px rgba(255,255,255,.14)'}}>
      <Img src={staticFile(`a/shots/${src}.${ext}`)} style={{width: w, height: ih * sc, display: 'block', marginTop: -top * sc}}/>
      {hl.map((q, i) => { const kk = eo(seg(t, q.at, q.at + (q.d || .45)));
        return kk > 0 ? <div key={i} style={{position: 'absolute', left: q.x * sc - 5, top: (q.y - top) * sc - 3, width: (q.w * sc + 10) * kk, height: q.h * sc + 6, background: q.c || (dark ? 'rgba(255,255,255,.3)' : 'rgba(20,30,45,.2)'), mixBlendMode: dark ? 'screen' : 'multiply', borderRadius: 3}}/> : null; })}
      {cap && <div style={{position: 'absolute', right: 0, bottom: 0, padding: '3px 9px 4px 12px', background: dark ? 'rgba(16,20,26,.86)' : 'rgba(255,255,255,.9)', ...fadeIn(t, Math.max(at + .3, capAt))}}><T s={14} c={dark ? '#8f959d' : '#6a7078'} lh={1.2} style={{whiteSpace: 'nowrap'}}>{cap}</T></div>}
    </div>

  </div>; };

// number: $115.8B, the unit letter in the accent, same font and size. Counts from `from` to `to` between `at` and `land`
export const Num = ({t, at, land, from = 0, to, dec = 0, pre = '$', unit = 'B', s: s0 = 300, c = SX.text, uc = SX.unit, style, sep = true, f = 'c'}) => { const s = s0 * (FS[f] || 1);
  if (t < at) return null; const k = eo(seg(t, at, land)); const v = lerp(from, to, k); const done = t >= land;
  const txt = dec ? v.toFixed(dec) : sep ? Math.round(v).toLocaleString('en-US') : String(Math.round(v));
  return <div style={{fontFamily: FAM[f], fontWeight: 700, fontSize: s, letterSpacing: s * .01, lineHeight: 1.16, color: c, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap', textShadow: '0 10px 60px rgba(0,0,0,.6)',
    transform: `scale(${done ? lerp(1.03, 1, eo5(seg(t, land, land + .35))) : 1})`, transformOrigin: '0 60%', opacity: seg(t, at, at + .2), ...style}}>{pre}{txt}<span style={{color: uc}}>{unit}</span></div>; };

// a person: a real photograph supplied by the channel owner (never fetched), or initials until it arrives. Square frame with tracking brackets.
export const Face = ({t = 0, at = 0, ini, name, role, size = 240, c = SX.ice, row, photo, pos = '50% 25%', ext = 'jpg', note}) => { const k = eo5(seg(t, at, at + .5)); if (t < at) return null;
  if (!photo) { const words = String(name || ini || '').split(' '); const fs = Math.min(size * .3, size / (Math.max(...words.map(x => x.length)) * .6));   // no photograph supplied: a name plate, never a placeholder portrait
    return <div style={{width: size, height: size * 1.12 + size * .4, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 18}px)`}}>
      <div style={{borderLeft: `4px solid ${c}`, paddingLeft: size * .08}}>{words.map((x, i) => <T key={i} s={fs} w={700} up ls={fs * .04} lh={1.04}>{x}</T>)}{role && <T s={Math.max(20, size * .1)} c={SX.sub} style={{marginTop: size * .05, maxWidth: size * 1.2}}>{role}</T>}</div></div>; }
  return <div style={{display: 'flex', flexDirection: row ? 'row' : 'column', alignItems: row ? 'center' : 'flex-start', gap: row ? size * .16 : size * .1, opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 18}px)`}}>
    <div style={{width: size, height: size * 1.12, position: 'relative', flexShrink: 0}}>
      <div style={{width: size, height: size * 1.12, background: SX.panel2, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
        {photo ? <Img src={staticFile(`a/photos/${photo}.${ext}`)} style={{width: size, height: size * 1.12, objectFit: 'cover', objectPosition: pos}}/> : <T s={size * .34} w={700} f="x" c={SX.sub}>{ini}</T>}</div>
      </div>
    {(name || role) && <div>{name && <T s={size * .19} w={700} up ls={size * .014}>{name}</T>}{role && <T s={size * .105} c={SX.sub} style={{marginTop: size * .035, maxWidth: row ? 9999 : size * 1.5}}>{role}</T>}{note && <T s={17} c={SX.dim} style={{marginTop: 6}}>{note}</T>}</div>}
  </div>; };

export const Rule = ({t, at, w, c = SX.blue, h = 3, d = .6}) => <div style={{width: w * eo5(seg(t, at, at + d)), height: h, background: c}}/>;

// dial from the launch webcast: an open ring with a value in the middle and a caption under it
export const Dial = ({t, at = 0, k = 0, value, label, unit, size = 230, c = SX.text}) => { const r = size * .42, cx = size / 2, cy = size / 2; const a0 = 135, sweep = 270; const kk = clamp(k) * eo(seg(t, at, at + .8));
  const pt = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const arc = (f) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a0 + sweep * f); return `M${x0},${y0} A${r},${r} 0 ${sweep * f > 180 ? 1 : 0} 1 ${x1},${y1}`; };
  return <div style={{width: size, height: size, position: 'relative', ...fadeIn(t, at, .4)}}>
    <svg width={size} height={size}><path d={arc(1)} fill="none" stroke={hexA('#ffffff', .16)} strokeWidth={size * .022} strokeLinecap="round"/>{kk > .003 && <path d={arc(kk)} fill="none" stroke={c} strokeWidth={size * .022} strokeLinecap="round"/>}</svg>
    <div style={{position: 'absolute', left: 0, top: size * .28, width: size, textAlign: 'center'}}><T s={size * (String(value).length > 5 ? .125 : .2)} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'}}>{value}</T>{unit && <T s={size * .075} c={SX.sub} up style={{marginTop: size * .03}}>{unit}</T>}</div>
    <div style={{position: 'absolute', left: 0, bottom: size * .04, width: size, textAlign: 'center'}}><T s={size * .078} c={SX.dim} up w={700}>{label}</T></div></div>; };

// chapter card (fourth pass): SpaceX's webcast timeline laid over a real photograph, one per chapter. The clock is the film's real running time.
export const Chapter = ({t, q, n, title, total = 11, names = [], T0 = 0, era = '', photo, cap, pos = '50% 50%', b = .62, pfit = 'cover'}) => { const R = 5200, cy = 950 + R; const span = 17; const ang = i => (-90 - span / 2 + span * (i + .5) / total) * Math.PI / 180;
  const P = i => [960 + R * Math.cos(ang(i)), cy + R * Math.sin(ang(i))]; const a0 = (-90 - span / 2) * Math.PI / 180, a1 = (-90 + span / 2) * Math.PI / 180;
  const A0 = [960 + R * Math.cos(a0), cy + R * Math.sin(a0)], A1 = [960 + R * Math.cos(a1), cy + R * Math.sin(a1)]; const prog = eo(seg(t, .5, 2.0)); const [px, py] = P(n - 1);
  const head = lerp(A0[0], px, prog); const typed = Math.floor(clamp((t - 2.3) / 2.0) * q.length); const cur = t > 2.1 && (typed < q.length || Math.floor(t * 2.2) % 2 === 0); const ts = title.length > 13 ? 150 : title.length > 9 ? 176 : 210;
  return <Stage t={t} k={.05} cy={30}>
    {photo && <AbsoluteFill style={{opacity: seg(t, 0, .9)}}><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: 1920, height: 1080, objectFit: pfit, objectPosition: pos, transform: `scale(${lerp(pfit === 'cover' ? 1.12 : 1.06, pfit === 'cover' ? 1.02 : 1.0, clamp(t / 10))}) translateX(${lerp(14, -10, clamp(t / 10))}px)`, filter: `brightness(${b}) saturate(.95)`}}/>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(3,5,8,.9) 0%, rgba(3,5,8,.62) 38%, rgba(3,5,8,.12) 72%, rgba(3,5,8,.2) 100%)'}}/><AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(3,5,8,.94) 0%, rgba(3,5,8,.7) 16%, rgba(3,5,8,0) 42%)'}}/></AbsoluteFill>}
    <div style={{...abs(124, 176), ...fadeIn(t, .3, .5)}}><T s={30} c={SX.blue} w={700} up ls={7}>Chapter {String(n).padStart(2, '0')} <span style={{color: SX.dim}}>/ {total}</span><span style={{color: SX.sub, marginLeft: 34}}>{era}</span></T></div>
    <div style={{...abs(118, 236), filter: 'drop-shadow(0 10px 40px rgba(0,0,0,.75))'}}><div style={wipe(t, .9, .9)}><T s={ts} w={700} f="c" up ls={ts * .02} lh={1.0} style={{whiteSpace: 'pre'}}>{title}</T></div></div>
    <div style={{...abs(124, 236 + ts * 1.0 + 44)}}><div style={{opacity: seg(t, 2.1, 2.3), display: 'flex', alignItems: 'center', gap: 6}}>
      <T s={58} c={'#dfe6ee'} style={{whiteSpace: 'pre', textShadow: '0 4px 30px rgba(0,0,0,.8)'}}>{q.slice(0, typed)}</T><div style={{width: 22, height: 56, background: cur ? SX.blue : 'transparent'}}/></div></div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, ...fadeIn(t, .2, .5)}}>
      <path d={`M${A0[0]},${A0[1]} A${R},${R} 0 0 1 ${A1[0]},${A1[1]}`} fill="none" stroke={hexA('#ffffff', .28)} strokeWidth={4}/>
      <path d={`M${A0[0]},${A0[1]} A${R},${R} 0 0 1 ${head},${cy - Math.sqrt(R * R - (head - 960) * (head - 960))}`} fill="none" stroke="#fff" strokeWidth={6}/>
      {Array.from({length: total}, (_, i) => { const [x, y] = P(i); const done = i < n - 1 || (i === n - 1 && prog >= 1); const me = i === n - 1; const pulse = me && prog >= 1 ? ((t - 2) % 1.6) / 1.6 : 0;
        return <g key={i}>{me && prog >= 1 && <circle cx={x} cy={y} r={13 + pulse * 28} fill="none" stroke="#fff" strokeWidth={2.5} opacity={(1 - pulse) * .7}/>}
          <circle cx={x} cy={y} r={me ? 14 : 9} fill={done ? '#fff' : '#0a0f15'} stroke={done ? '#fff' : hexA('#ffffff', .6)} strokeWidth={3}/></g>; })}</svg>
    {Array.from({length: total}, (_, i) => { const [x, y] = P(i); const me = i === n - 1; if (!me) return null;
      return <div key={i} style={{position: 'absolute', left: x - 200, top: y - 66, width: 400, textAlign: 'center', ...fadeIn(t, 1.9, .4)}}><T s={24} w={700} c={'#fff'} up ls={3}>{names[i] || ''}</T></div>; })}
    <div style={{...abs(0, 1000), width: 1920, textAlign: 'center', ...fadeIn(t, .5, .5)}}><T s={40} w={700} f="c" style={{fontFeatureSettings: '"tnum" 1', letterSpacing: 2}}>T+ {clock(T0 + t)}</T></div>
    {cap && <div style={{position: 'absolute', right: 40, top: 30, ...fadeIn(t, 1.2, .6)}}><T s={15} c={'rgba(255,255,255,.72)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)'}}>{cap}</T></div>}
  </Stage>; };
