// SpaceX kit: real captures and photographs, plus panels drawn in the manner of SpaceX's own screens (the launch webcast's telemetry, mission clocks, flight profiles).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd, clock} from './lib.jsx';

export const SX = {bg: '#030508', panel: '#0b1017', panel2: '#121922', line: '#27323f', text: '#f3f6f9', sub: '#aeb8c4', dim: '#6c7785', blue: '#45a2f5', ice: '#a9d6ff', deep: '#005288',
  green: '#35d68f', red: '#ff5b4d', amber: '#ffb648', flame: '#ff8b3d', paper: '#ffffff', ink: '#10151c'};
const FAM = {d: 'DDIN', c: 'DDINC', x: 'DDINX', m: 'B612'};
// T: D-DIN. f = d (text) | c (condensed) | x (expanded); up = SpaceX-style capitals with wide tracking
export const T = ({children, s = 40, w = 400, c = SX.text, f = 'd', ls, lh = 1.2, up, it, style}) =>
  <div style={{fontFamily: FAM[f] || f, fontWeight: w, fontSize: s, color: c, fontStyle: it ? 'italic' : 'normal', letterSpacing: ls ?? (up ? s * .14 : s * .005), lineHeight: lh, textTransform: up ? 'uppercase' : 'none', ...style}}>{children}</div>;
export const Mono = ({children, s = 26, w = 400, c = SX.text, style, ls = 0}) => <div style={{fontFamily: 'B612', fontWeight: w, fontSize: s, color: c, letterSpacing: ls, lineHeight: 1.35, whiteSpace: 'pre', ...style}}>{children}</div>;
export const abs = (x = 0, y = 0, o = {}) => ({position: 'absolute', left: x, top: y, ...o});
export const fadeUp = (t, at, d = .45, dy = 22) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
export const fadeIn = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
export const wipe = (t, at, d = .6) => { const k = eo5(seg(t, at, at + d)); return {clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, opacity: t < at ? 0 : 1}; };

// black stage with one cold light that drifts; limb = the curve of the Earth along the bottom (a thin lit horizon, no stars, no dust)
export const Stage = ({t = 0, children, light = SX.blue, k = .06, cx = 50, cy = 38, bg = SX.bg, limb}) => <AbsoluteFill style={{background: bg}}>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at ${cx + Math.sin(t * .1) * 4}% ${cy + Math.cos(t * .08) * 3}%, ${hexA(light, k)} 0%, transparent 70%)`}}/>
  {limb && <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <defs><radialGradient id="limbg" cx="50%" cy="50%" r="50%"><stop offset="96.4%" stopColor={SX.blue} stopOpacity="0"/><stop offset="99%" stopColor={SX.ice} stopOpacity=".26"/><stop offset="99.7%" stopColor="#fff" stopOpacity=".55"/><stop offset="100%" stopColor={SX.blue} stopOpacity="0"/></radialGradient>
      <radialGradient id="limbf" cx="50%" cy="50%" r="50%"><stop offset="90%" stopColor="#060b12"/><stop offset="100%" stopColor="#0b1622"/></radialGradient></defs>
    <circle cx={960 + (limb.x || 0)} cy={(limb.y ?? 1010) + (limb.r || 4200)} r={limb.r || 4200} fill="url(#limbf)"/>
    <circle cx={960 + (limb.x || 0)} cy={(limb.y ?? 1010) + (limb.r || 4200)} r={(limb.r || 4200) * 1.012} fill="url(#limbg)"/></svg>}
  {children}</AbsoluteFill>;

// camera that never stops: perspective tilt and dolly, linear over the scene
export const Cam3 = ({t, dur, rx = [0, 0], ry = [0, 0], z = [0, 0], x = [0, 0], y = [0, 0], s = [1, 1], persp = 2400, origin = '50% 50%', children, style}) => { const k = clamp(t / Math.max(.01, dur)); const L = a => lerp(a[0], a[1], k);
  return <AbsoluteFill style={{perspective: persp, perspectiveOrigin: origin, ...style}}><AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `translate3d(${L(x)}px, ${L(y)}px, ${L(z)}px) rotateX(${L(rx)}deg) rotateY(${L(ry)}deg) scale(${L(s)})`}}>{children}</AbsoluteFill></AbsoluteFill>; };

// corner brackets: the frame telemetry draws around whatever it is tracking
export const Brackets = ({w, h, c = SX.ice, n = 22, th = 2, o = .8, inset = -8}) => <>{[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], i) =>
  <div key={i} style={{position: 'absolute', left: a ? undefined : inset, right: a ? inset : undefined, top: b ? undefined : inset, bottom: b ? inset : undefined, width: n, height: n, opacity: o,
    borderLeft: a ? 'none' : `${th}px solid ${c}`, borderRight: a ? `${th}px solid ${c}` : 'none', borderTop: b ? 'none' : `${th}px solid ${c}`, borderBottom: b ? `${th}px solid ${c}` : 'none'}}/>)}</>;

// a real capture (page, filing, post) as a card; marker highlights are given in the image's own pixels and sweep left to right
export const Shot = ({src, iw, ih, w, t = 0, hl = [], radius = 8, cap, capAt = 0, style, ext = 'png', crop, top = 0, at = 0, dark, tilt = 0}) => { const sc = w / iw; const vh = (crop || ih - top) * sc; const k = eo5(seg(t, at, at + .5));
  if (t < at) return null;
  return <div style={{width: w, opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 46}px) rotate(${tilt}deg)`, ...style}}>
    <div style={{width: w, height: vh, position: 'relative', borderRadius: radius, overflow: 'hidden', background: dark ? '#10141a' : '#fff', boxShadow: '0 50px 120px rgba(0,0,0,.8), 0 0 0 1px rgba(255,255,255,.14)'}}>
      <Img src={staticFile(`a/shots/${src}.${ext}`)} style={{width: w, height: ih * sc, display: 'block', marginTop: -top * sc}}/>
      {hl.map((q, i) => { const kk = eo(seg(t, q.at, q.at + (q.d || .45)));
        return kk > 0 ? <div key={i} style={{position: 'absolute', left: q.x * sc - 5, top: (q.y - top) * sc - 3, width: (q.w * sc + 10) * kk, height: q.h * sc + 6, background: q.c || (dark ? 'rgba(69,162,245,.45)' : 'rgba(56,160,255,.36)'), mixBlendMode: dark ? 'screen' : 'multiply', borderRadius: 3}}/> : null; })}
    </div>
    {cap && <div style={{marginTop: 16, display: 'flex', gap: 14, alignItems: 'baseline', ...fadeIn(t, Math.max(at + .3, capAt))}}><Mono s={17} c={SX.blue} w={700} ls={2}>SOURCE</Mono><T s={24} c={SX.dim}>{cap}</T></div>}
  </div>; };

// number: $115.8B, the unit letter in the accent, same font and size. Counts from `from` to `to` between `at` and `land`
export const Num = ({t, at, land, from = 0, to, dec = 0, pre = '$', unit = 'B', s = 300, c = SX.text, uc = SX.blue, style, sep = true, f = 'c'}) => {
  if (t < at) return null; const k = eo(seg(t, at, land)); const v = lerp(from, to, k); const done = t >= land;
  const txt = dec ? v.toFixed(dec) : sep ? Math.round(v).toLocaleString('en-US') : String(Math.round(v));
  return <div style={{fontFamily: FAM[f], fontWeight: 700, fontSize: s, letterSpacing: s * .005, lineHeight: 1, color: c, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap', textShadow: '0 10px 60px rgba(0,0,0,.6)',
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
      <Brackets w={size} h={size * 1.12} c={c} n={size * .1} o={seg(t, at + .2, at + .5)}/></div>
    {(name || role) && <div>{name && <T s={size * .19} w={700} up ls={size * .014}>{name}</T>}{role && <T s={size * .105} c={SX.sub} style={{marginTop: size * .035, maxWidth: row ? 9999 : size * 1.5}}>{role}</T>}{note && <div style={{marginTop: 8, fontFamily: 'B612', fontSize: 13, letterSpacing: 1.3, color: SX.dim, textTransform: 'uppercase'}}>{note}</div>}</div>}
  </div>; };

export const Rule = ({t, at, w, c = SX.blue, h = 3, d = .6}) => <div style={{width: w * eo5(seg(t, at, at + d)), height: h, background: c}}/>;

// dial from the launch webcast: an open ring with a value in the middle and a caption under it
export const Dial = ({t, at = 0, k = 0, value, label, unit, size = 230, c = SX.text}) => { const r = size * .42, cx = size / 2, cy = size / 2; const a0 = 135, sweep = 270; const kk = clamp(k) * eo(seg(t, at, at + .8));
  const pt = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const arc = (f) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a0 + sweep * f); return `M${x0},${y0} A${r},${r} 0 ${sweep * f > 180 ? 1 : 0} 1 ${x1},${y1}`; };
  return <div style={{width: size, height: size, position: 'relative', ...fadeIn(t, at, .4)}}>
    <svg width={size} height={size}><path d={arc(1)} fill="none" stroke={hexA('#ffffff', .16)} strokeWidth={size * .022} strokeLinecap="round"/>{kk > .003 && <path d={arc(kk)} fill="none" stroke={c} strokeWidth={size * .022} strokeLinecap="round"/>}</svg>
    <div style={{position: 'absolute', left: 0, top: size * .28, width: size, textAlign: 'center'}}><T s={size * (String(value).length > 5 ? .125 : .2)} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'}}>{value}</T>{unit && <T s={size * .075} c={SX.sub} up style={{marginTop: size * .03}}>{unit}</T>}</div>
    <div style={{position: 'absolute', left: 0, bottom: size * .04, width: size, textAlign: 'center'}}><T s={size * .078} c={SX.dim} up w={700}>{label}</T></div></div>; };

// chapter card, drawn like the launch webcast: the film's eleven chapters are the events along the mission timeline, and the clock is the film's real running time
export const Chapter = ({t, q, n, title, total = 11, names = [], T0 = 0, era = ''}) => { const R = 5200, cy = 930 + R; const span = 17; const ang = i => (-90 - span / 2 + span * (i + .5) / total) * Math.PI / 180;
  const P = i => [960 + R * Math.cos(ang(i)), cy + R * Math.sin(ang(i))]; const a0 = (-90 - span / 2) * Math.PI / 180, a1 = (-90 + span / 2) * Math.PI / 180;
  const A0 = [960 + R * Math.cos(a0), cy + R * Math.sin(a0)], A1 = [960 + R * Math.cos(a1), cy + R * Math.sin(a1)]; const prog = eo(seg(t, .5, 2.0)); const [px, py] = P(n - 1);
  const head = lerp(A0[0], px, prog); const typed = Math.floor(clamp((t - 2.3) / 2.0) * q.length); const cur = t > 2.1 && (typed < q.length || Math.floor(t * 2.2) % 2 === 0);
  return <Stage t={t} k={.05} cy={30}><Cam3 t={t} dur={10} z={[-30, 50]} rx={[1.2, 0]}>
    <div style={{...abs(0, 150), width: 1920, textAlign: 'center', ...fadeIn(t, .3, .5)}}><Mono s={24} c={SX.blue} w={700} ls={8}>CHAPTER {String(n).padStart(2, '0')}  /  {total}</Mono></div>
    <div style={{...abs(0, 215), width: 1920, display: 'flex', justifyContent: 'center'}}><div style={wipe(t, .9, .9)}><T s={title.length > 13 ? 128 : 156} w={700} f="x" up ls={title.length > 13 ? 10 : 16} lh={1.05}>{title}</T></div></div>
    <div style={{...abs(0, 440), width: 1920, display: 'flex', justifyContent: 'center'}}><div style={{opacity: seg(t, 2.1, 2.3), display: 'flex', alignItems: 'center', gap: 6}}>
      <T s={54} c={SX.sub} style={{whiteSpace: 'pre'}}>{q.slice(0, typed)}</T><div style={{width: 20, height: 52, background: cur ? SX.blue : 'transparent'}}/></div></div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, ...fadeIn(t, .2, .5)}}>
      <path d={`M${A0[0]},${A0[1]} A${R},${R} 0 0 1 ${A1[0]},${A1[1]}`} fill="none" stroke={hexA('#ffffff', .2)} strokeWidth={3}/>
      <path d={`M${A0[0]},${A0[1]} A${R},${R} 0 0 1 ${head},${cy - Math.sqrt(R * R - (head - 960) * (head - 960))}`} fill="none" stroke="#fff" strokeWidth={4}/>
      {Array.from({length: total}, (_, i) => { const [x, y] = P(i); const done = i < n - 1 || (i === n - 1 && prog >= 1); const me = i === n - 1; const pulse = me && prog >= 1 ? ((t - 2) % 1.6) / 1.6 : 0;
        return <g key={i}>{me && prog >= 1 && <circle cx={x} cy={y} r={11 + pulse * 26} fill="none" stroke="#fff" strokeWidth={2} opacity={(1 - pulse) * .7}/>}
          <circle cx={x} cy={y} r={me ? 11 : 7} fill={done ? '#fff' : SX.bg} stroke={done ? '#fff' : hexA('#ffffff', .45)} strokeWidth={2.5}/>
          <line x1={x} y1={y - 14} x2={x} y2={y - (i % 2 ? 62 : 32)} stroke={hexA('#ffffff', me ? .7 : .22)} strokeWidth={1.5}/></g>; })}</svg>
    {Array.from({length: total}, (_, i) => { const [x, y] = P(i); const me = i === n - 1;
      return <div key={i} style={{position: 'absolute', left: x - 130, top: y - (i % 2 ? 92 : 62), width: 260, textAlign: 'center', ...fadeIn(t, .4 + i * .05, .4)}}><T s={18} w={me ? 700 : 400} c={me ? '#fff' : i < n - 1 ? SX.sub : SX.dim} up ls={2.5}>{names[i] || ''}</T></div>; })}
    <div style={{...abs(0, 990), width: 1920, textAlign: 'center', ...fadeIn(t, .5, .5)}}><Mono s={38} w={700} style={{fontFeatureSettings: '"tnum" 1'}}>T+ {clock(T0 + t)}</Mono></div>
    <div style={{...abs(110, 600), ...fadeIn(t, .6, .5)}}><Dial t={t} at={.6} k={n / total} value={String(n).padStart(2, '0')} unit={`of ${total}`} label="chapter" size={190}/></div>
    <div style={{...abs(1620, 600), ...fadeIn(t, .6, .5)}}><Dial t={t} at={.6} k={n / total} value={era} label="years" size={190}/></div>
  </Cam3></Stage>; };
