import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, random, useVideoConfig} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, sp, hexA, shake} from './lib.jsx';
import MAP from './map.json';

export const K = {bg: '#0b0a09', ivory: '#f4f2ea', clay: '#e07f5b', clayD: '#d97757', teal: '#3fc7ae', blue: '#74a7ee', red: '#e5594d', green: '#62c88d', grey: '#8f8b82'};   // v7: no neon
export const FILL = {position: 'absolute', left: 0, top: 0, width: '100%', height: '100%'};

export const Overlay = ({name, from = 0, opacity = .6, blend = 'screen', style, filter}) => {
  const {fps} = useVideoConfig();
  if (opacity <= .002 || !process.env.OLD_OVERLAYS) return null;   // v7: no dust, particles, smoke or embers anywhere
  return <AbsoluteFill style={{mixBlendMode: blend, opacity, pointerEvents: 'none', ...style}}>
    <OffthreadVideo src={staticFile(`a/ov/${name}.mp4`)} muted startFrom={Math.round(from * fps)} style={{...FILL, objectFit: 'cover', filter}}/>
  </AbsoluteFill>;
};
export const Clip = ({src, from = 0, style, filter}) => {
  const {fps} = useVideoConfig();
  return <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(from * fps)} style={{...FILL, objectFit: 'cover', filter, ...style}}/>;
};

export const Stage = ({t, tint = K.clayD, k = .2, dust = 'OV_dust_mixkit_1', dustOp = .7, children, cx = 50, cy = 50, bg = K.bg}) =>
  <AbsoluteFill style={{background: bg}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at ${cx + Math.sin(t * .17) * 5}% ${cy + Math.cos(t * .13) * 4}%, ${hexA(tint, k * .38)} 0%, transparent 74%)`}}/>
    {children}
    {dust && <Overlay name={dust} opacity={dustOp} from={2}/>}
  </AbsoluteFill>;

// slow continuous camera + impact shake
export const Cam = ({t, dur, from = 1, to = 1.08, x = [0, 0], y = [0, 0], rot = [0, 0], hits = [], amp = 22, children, origin = '50% 50%', style}) => {
  const k = seg(t, 0, dur); const s = shake(t, hits, amp, 6);
  return <AbsoluteFill style={{transform: `translate(${lerp(x[0], x[1], k) + s.x}px, ${lerp(y[0], y[1], k) + s.y}px) scale(${lerp(from, to, k)}) rotate(${lerp(rot[0], rot[1], k) + s.r}deg)`, transformOrigin: origin, ...style}}>{children}</AbsoluteFill>;
};

export const glowTS = (c, s) => `0 ${s * .03}px ${s * .22}px rgba(0,0,0,.55)`;   // v7: no coloured glow
const FONT = {Mont: 'Inter', Marker: 'Inter', Caveat: 'Inter', Fraunces: 'SSerif', 'Plex Mono': 'JBMono'};
const WGT = w => w >= 900 ? 760 : w >= 800 ? 700 : w >= 700 ? 620 : w >= 600 ? 540 : w;
export const Tx = ({children, s = 120, w = 900, c = K.ivory, glow, ls, style, font = 'Mont', it}) => { const f = FONT[font] || font; const serif = f === 'SSerif';
  return <div style={{fontFamily: f, fontWeight: serif ? Math.min(600, Math.max(400, w - 100)) : WGT(w), fontSize: s, color: c, letterSpacing: ls ?? (serif ? -s * .012 : -s * .018), lineHeight: 1.04, whiteSpace: 'nowrap', fontStyle: it ? 'italic' : 'normal',
    fontFeatureSettings: '"tnum" 1, "cv11" 1, "ss03" 1', textShadow: `0 ${s * .03}px ${s * .2}px rgba(0,0,0,.5)`, ...style}}>{children}</div>; };

export const pop = (t, at, d = .3, from = 1.3) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `scale(${lerp(from, 1, k)})`, filter: k < .99 ? `blur(${(1 - k) * 10}px)` : 'none'}; };
export const rise = (t, at, d = .5, dy = 60) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `translateY(${(1 - k) * dy}px)`}; };
export const abs = (x, y, extra) => ({position: 'absolute', left: x, top: y, ...extra});

export const Mask = ({name, size = 100, c = '#fff', style}) => <div style={{width: size, height: size, background: c, WebkitMaskImage: `url(${staticFile(`svg/${name}.svg`)})`,
  maskImage: `url(${staticFile(`svg/${name}.svg`)})`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center', ...style}}/>;
export const GIcon = ({name, size = 160, c = K.teal, style, g = 1}) => <div style={style}><Mask name={name} size={size} c={c}/></div>;   // v7: no glow

// dark cutout with rim light
export const Person = ({src, h = 900, x = '50%', bottom = -40, rim = K.teal, gray = false, bright = .85, style, fade = 72, flip}) =>
  <div style={{position: 'absolute', left: x, bottom, height: h, transform: `translateX(-50%)${flip ? ' scaleX(-1)' : ''}`}}>
    <div style={{height: '100%', ...style}}>
      <div style={{height: '100%', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,.6))'}}>
        <Img src={staticFile(src)} style={{height: '100%', filter: `${gray ? 'grayscale(1) ' : ''}contrast(1.04) saturate(.96) brightness(${Math.max(bright, .92)})`, WebkitMaskImage: `linear-gradient(180deg,#000 ${fade}%,transparent 100%)`, maskImage: `linear-gradient(180deg,#000 ${fade}%,transparent 100%)`}}/>
      </div>
    </div>
  </div>;
// positioned box whose inner wrapper takes the animation style (so translate() is never overwritten)
export const P = ({x, y, c, fx, rot = 0, children, style}) => <div style={{position: 'absolute', left: x, top: y, transform: `${c === 'x' ? 'translateX(-50%)' : c ? 'translate(-50%,-50%)' : ''} rotate(${rot}deg)`, ...style}}><div style={fx}>{children}</div></div>;

// handwritten label + drawn arrow
export const Annot = ({t, at, text, tx, ty, x, y, ax, ay, c = '#fff', s = 68, rot = -4}) => {
  if (t < at) return null;
  const k = eo(seg(t, at, at + .45)), k2 = eo(seg(t, at + .3, at + .75)); const n = Math.ceil(k * text.length);
  const mx = (x + ax) / 2 + (ay - y) * .22, my = (y + ay) / 2 - (ax - x) * .22;
  const ang = Math.atan2(ay - my, ax - mx); const L = 26;
  const h1 = [ax - L * Math.cos(ang - .5), ay - L * Math.sin(ang - .5)], h2 = [ax - L * Math.cos(ang + .5), ay - L * Math.sin(ang + .5)];
  return <>
    {x !== undefined && <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,.7))'}}>
      <path d={`M${x},${y} Q${mx},${my} ${ax},${ay}`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k2}/>
      {k2 > .97 && <path d={`M${h1[0]},${h1[1]} L${ax},${ay} L${h2[0]},${h2[1]}`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"/>}
    </svg>}
    <div style={{position: 'absolute', left: tx, top: ty, fontFamily: 'Marker', fontSize: s, color: c, transform: `rotate(${rot}deg)`, whiteSpace: 'nowrap', textShadow: '0 4px 18px rgba(0,0,0,.85)'}}>{text.slice(0, n)}</div>
  </>;
};

// ------------------------------------------------------------ map
const SC = 1920 / (2 * Math.PI);
export const ll = (lon, lat) => [960 + SC * lon * Math.PI / 180, 640 - SC * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
export const GlowMap = ({t, keys, hl = {}, pins = [], strikes = [], states = false}) => {
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [ta, xa, ya, za] = keys[i], [tb, xb, yb, zb] = keys[Math.min(i + 1, keys.length - 1)];
  const k = tb > ta ? eio(seg(t, ta, tb)) : 1;
  const z = Math.exp(lerp(Math.log(za), Math.log(zb), k)), x = lerp(xa, xb, k), y = lerp(ya, yb, k);
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform={`translate(${960 - x * z},${540 - y * z}) scale(${z})`}>
      {MAP.countries.map(c => {
        const h = hl[c.id]; const hk = h ? eo(seg(t, h.at, h.at + .45)) : 0; const dead = h && h.off !== undefined ? eo(seg(t, h.off, h.off + .5)) : 0;
        const col = h ? h.c : null;
        return <path key={c.id + c.n} d={c.d} fill={h && hk > 0 ? hexA(dead > 0 ? '#5b4a40' : col, .14 + .3 * hk * (1 - dead * .5)) : '#1e1713'} stroke={h && hk > 0 ? (dead > .5 ? '#7a6658' : col) : '#6a5546'}
          strokeWidth={h && hk > 0 ? 1.8 : .7} vectorEffect="non-scaling-stroke" style={h && hk > 0 && dead < .5 ? {filter: `drop-shadow(0 0 ${6 * hk / Math.sqrt(z)}px ${col})`} : undefined}/>;
      })}
      {states && MAP.states.map(s => <path key={s.id} d={s.d} fill="none" stroke="#7a6452" strokeWidth={.8} vectorEffect="non-scaling-stroke"/>)}
      {strikes.map((s, j) => {
        if (t < s.at) return null; const a = eo5(seg(t, s.at, s.at + .16)), b = eo5(seg(t, s.at + .1, s.at + .26)); const r = s.r;
        return <g key={j} stroke={K.red} strokeWidth={12} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{filter: `drop-shadow(0 0 ${5 / z}px ${K.red})`}}>
          <line x1={s.x - r} y1={s.y - r} x2={s.x - r + 2 * r * a} y2={s.y - r + 2 * r * a} vectorEffect="non-scaling-stroke"/>
          <line x1={s.x + r} y1={s.y - r} x2={s.x + r - 2 * r * b} y2={s.y - r + 2 * r * b} vectorEffect="non-scaling-stroke"/>
        </g>;
      })}
      {pins.map((p, j) => {
        if (t < p.at) return null; const r = ((t - p.at) % 1.3) / 1.3;
        return <g key={j}>
          <circle cx={p.x} cy={p.y} r={(5 + r * 34) / z} fill="none" stroke={p.c} strokeWidth={2.5} vectorEffect="non-scaling-stroke" opacity={1 - r}/>
          <circle cx={p.x} cy={p.y} r={7 / z * sp(t, p.at, 8)} fill={p.c} style={{filter: `drop-shadow(0 0 ${8 / z}px ${p.c})`}}/>
        </g>;
      })}
    </g>
  </svg>;
};

// ------------------------------------------------------------ neural net cluster
export const Net = ({t, at = 0, cx, cy, r, n, seed = 'n', c = K.teal, bright = .6, grow = 1.2, scale = 1}) => {
  if (t < at) return null;
  const pts = Array.from({length: n}, (_, i) => { const a = random(seed + 'a' + i) * Math.PI * 2, d = Math.sqrt(random(seed + 'd' + i)) * r; return [Math.cos(a) * d, Math.sin(a) * d]; });
  const edges = [];
  pts.forEach((p, i) => { const near = pts.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1]), j]).filter(e => e[1] !== i).sort((a, b) => a[0] - b[0]).slice(0, 3); near.forEach(([d, j]) => { if (i < j || near.length) edges.push([i, j]); }); });
  const k = seg(t, at, at + grow);
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, filter: `drop-shadow(0 0 ${8 + 14 * bright}px ${hexA(c, .7)})`}}>
    <g transform={`translate(${cx},${cy}) scale(${scale})`}>
      {edges.map(([i, j], e) => { const ek = clamp(k * edges.length - e) ; if (ek <= 0) return null;
        return <line key={e} x1={pts[i][0]} y1={pts[i][1]} x2={lerp(pts[i][0], pts[j][0], ek)} y2={lerp(pts[i][1], pts[j][1], ek)} stroke={c} strokeWidth={1.6} opacity={.25 + .45 * bright + .15 * Math.sin(t * 3 + e)}/>; })}
      {pts.map((p, i) => { const pk = clamp(k * n - i); if (pk <= 0) return null;
        return <circle key={i} cx={p[0]} cy={p[1]} r={(4 + 3 * random(seed + 's' + i)) * pk} fill={bright > .9 ? '#fff' : c} opacity={.6 + .4 * Math.sin(t * 2.5 + i * 1.7)}/>; })}
    </g>
  </svg>;
};

// rolling integer (odometer feel): shows value with blur while moving
export const Roll = ({v, moving, s = 300, c = '#fff', w = 900, style}) => <Tx s={s} w={w} c={c} style={{fontVariantNumeric: 'tabular-nums', filter: moving ? `blur(${s * .012}px)` : 'none', ...style}}>{v}</Tx>;

const FL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const Flap = ({ch, t, at, size = 200, fg = K.ivory}) => {
  const c = t >= at ? ch : FL[Math.floor(random(ch + Math.floor(t * 20)) * FL.length)];
  return <div style={{width: size * .78, height: size * 1.1, background: 'linear-gradient(180deg,#1c1815,#0e0c0a)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'Mont', fontWeight: 900, fontSize: size * .9, color: fg, position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.08)'}}>
    {c}<div style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: '#000'}}/></div>;
};
