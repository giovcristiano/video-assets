import React, {useState} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, delayRender, continueRender, random} from 'remotion';

export const FPS = 30;
export const C = {
  bg: '#0c0b0a', ink: '#14110f', gold: '#f2b443', amber: '#ff8a1f', cream: '#f4ede1', red: '#ff3b2f',
  dim: '#6d655c', line: '#3a332c', green: '#3ddc84', blue: '#5aa9ff', white: '#ffffff',
};
export const F = {
  wide: {fontFamily: 'Archivo', fontStretch: '125%', fontWeight: 900},
  tall: {fontFamily: 'Archivo', fontStretch: '62%', fontWeight: 900},
  semi: {fontFamily: 'Archivo', fontStretch: '100%', fontWeight: 600},
  mono: {fontFamily: 'Plex Mono', fontWeight: 500},
  serif: {fontFamily: 'Serif4', fontWeight: 700},
};

if (typeof document !== 'undefined' && !window.__fontsStarted) {
  window.__fontsStarted = true;
  const h = delayRender('fonts');
  const faces = [
    new FontFace('Archivo', `url(${staticFile('archivo.woff2')})`, {weight: '100 900', stretch: '62% 125%'}),
    new FontFace('Plex Mono', `url(${staticFile('plexmono.woff2')})`, {weight: '500'}),
    new FontFace('Plex Mono', `url(${staticFile('plexmono600.woff2')})`, {weight: '600'}),
    new FontFace('Caveat', `url(${staticFile('caveat.woff2')})`, {weight: '700'}),
    new FontFace('Marker', `url(${staticFile('marker.woff2')})`, {weight: '400'}),
    new FontFace('Mont', `url(${staticFile('mont.woff2')})`, {weight: '100 900'}),
    new FontFace('Fraunces', `url(${staticFile('fraunces.woff2')})`, {weight: '100 900'}),
    new FontFace('Serif4', `url(${staticFile('serif.woff2')})`, {weight: '200 900'}),
    new FontFace('Inter', `url(${staticFile('inter.woff2')})`, {weight: '100 900'}),
    new FontFace('Inter', `url(${staticFile('inter-i.woff2')})`, {weight: '100 900', style: 'italic'}),
    new FontFace('SSerif', `url(${staticFile('sserif.woff2')})`, {weight: '200 900'}),
    new FontFace('SSerif', `url(${staticFile('sserif-i.woff2')})`, {weight: '200 900', style: 'italic'}),
    new FontFace('SSerif', `url(${staticFile('sserif-gr.woff2')})`, {weight: '200 900', unicodeRange: 'U+0370-03FF, U+1F00-1FFF'}),
    new FontFace('JBMono', `url(${staticFile('jbmono.woff2')})`, {weight: '100 800'}),
  ];
  Promise.all(faces.map(f => f.load().then(ff => document.fonts.add(ff)))).then(() => continueRender(h))
    .catch(e => { console.error('font load failed', e); continueRender(h); });
}
export const useFonts = () => {};

// ---------- math
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = x => 1 - Math.pow(1 - clamp(x), 3);
export const eo5 = x => 1 - Math.pow(1 - clamp(x), 5);
export const eio = x => {x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;};
export const lerp = (a, b, k) => a + (b - a) * k;
export const useT = () => useCurrentFrame() / FPS; // seconds since Sequence start
export const sp = (t, at, damping = 11, mass = .7) =>
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, mass, stiffness: 140}});

// smooth noise for shakes / drifts
const n1 = (seed, x) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(random(`${seed}-${i}`) * 2 - 1, random(`${seed}-${i + 1}`) * 2 - 1, u);
};
export const shake = (t, hits, amp = 26, decay = 7) => {
  let x = 0, y = 0, r = 0;
  for (const h of hits) {
    if (t < h) continue;
    const k = Math.exp(-(t - h) * decay) * amp;
    x += n1('sx' + h, (t - h) * 28) * k; y += n1('sy' + h, (t - h) * 28) * k; r += n1('sr' + h, (t - h) * 20) * k * .04;
  }
  return {x, y, r};
};

// ---------- camera wrapper: slow push + drift + shake
export const Cam = ({t, dur, push = .07, drift = 14, rot = 0, hits = [], children, origin = '50% 50%', style}) => {
  const k = seg(t, 0, dur);
  const s = shake(t, hits);
  const dx = n1('dx', t * .35) * drift + s.x, dy = n1('dy', t * .3) * drift * .6 + s.y;
  return <AbsoluteFill style={{transform: `translate(${dx}px,${dy}px) scale(${1 + push * k}) rotate(${rot * (k - .5) + s.r}deg)`, transformOrigin: origin, ...style}}>
    {children}
  </AbsoluteFill>;
};

// ---------- scene entrances
export const Enter = ({t, kind = 'cut', children}) => {
  let st = {};
  const k = eo5(seg(t, 0, .32));
  if (kind === 'whip') st = {transform: `translateX(${(1 - k) * 1100}px) skewX(${(1 - k) * -12}deg)`, filter: `blur(${(1 - k) * 28}px)`};
  if (kind === 'zoom') st = {transform: `scale(${lerp(1.5, 1, k)})`, filter: `blur(${(1 - k) * 22}px)`, opacity: clamp(k * 3)};
  if (kind === 'drop') st = {transform: `translateY(${(1 - k) * -700}px)`, filter: `blur(${(1 - k) * 18}px)`};
  if (kind === 'fade') st = {opacity: seg(t, 0, .4)};
  return <AbsoluteFill style={st}>{children}</AbsoluteFill>;
};

// RGB-split glitch overlay for the first frames of a scene (or at given times)
export const Glitch = ({t, at = [0], len = .22, children}) => {
  const active = at.find(a => t >= a && t < a + len);
  if (active === undefined) return <AbsoluteFill>{children}</AbsoluteFill>;
  const j = Math.floor((t - active) * FPS);
  const off = (random('g' + j + active) * 2 - 1) * 34;
  const cut = 20 + random('c' + j + active) * 60;
  return <AbsoluteFill>
    <AbsoluteFill style={{transform: `translateX(${off}px)`, mixBlendMode: 'screen', filter: 'url(#onlyR)', opacity: .9}}>{children}</AbsoluteFill>
    <AbsoluteFill style={{transform: `translateX(${-off}px)`, mixBlendMode: 'screen', filter: 'url(#onlyGB)', opacity: .9}}>{children}</AbsoluteFill>
    <AbsoluteFill style={{clipPath: `inset(${cut}% 0 ${100 - cut - 8}% 0)`, transform: `translateX(${off * 2.5}px)`}}>{children}</AbsoluteFill>
  </AbsoluteFill>;
};

export const Defs = () => <svg width="0" height="0" style={{position: 'absolute'}}>
  <filter id="onlyR"><feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter>
  <filter id="onlyGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter>
</svg>;

// ---------- global look
export const Backdrop = ({tint = C.amber, glowX = 50, glowY = 42, strength = .16}) => {
  const t = useT();
  const gx = glowX + Math.sin(t * .3) * 4, gy = glowY + Math.cos(t * .25) * 3;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at ${gx}% ${gy}%, ${hexA(tint, strength)} 0%, transparent 70%), radial-gradient(ellipse at 50% 50%, #1b1714 0%, ${C.bg} 75%)`}}/>;
};
export const Finish = () => {
  const f = useCurrentFrame();
  return <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 62, background: '#000'}}/>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 62, background: '#000'}}/>
    <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 75% 70% at 50% 48%, transparent 45%, rgba(0,0,0,.78) 100%)'}}/>
    <AbsoluteFill style={{pointerEvents: 'none', opacity: .085, mixBlendMode: 'overlay'}}>
      <Img src={staticFile(`grain/g${f % 6}.png`)} style={{width: '100%', height: '100%'}}/>
    </AbsoluteFill>
  </>;
};
export const LightSweep = ({t, at, dur = .9, color = 'rgba(255,214,150,.35)'}) => {
  const k = seg(t, at, at + dur);
  if (k <= 0 || k >= 1) return null;
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen',
    background: `linear-gradient(105deg, transparent ${k * 140 - 40}%, ${color} ${k * 140 - 20}%, transparent ${k * 140}%)`}}/>;
};
export const Flash = ({t, at, len = .18, color = '#fff', max = .85}) => {
  const k = seg(t, at, at + len);
  if (t < at || k >= 1) return null;
  return <AbsoluteFill style={{background: color, opacity: (1 - k) * max * .22, mixBlendMode: 'screen'}}/>;   // v7: flashes are barely there
};

export const hexA = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
};

// ---------- reusable bits
export const Label = ({children, color = C.gold, size = 28, track = 6, style}) =>
  <div style={{...F.mono, fontWeight: 600, fontSize: size, letterSpacing: track, color, textTransform: 'uppercase', ...style}}>{children}</div>;

export const Svg = ({name, size = 200, color, style}) => {
  // tint a monochrome svg via mask so it takes any colour
  const url = staticFile(`svg/${name}.svg`);
  if (!color) return <Img src={url} style={{width: size, height: 'auto', ...style}}/>;
  return <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${url})`, maskImage: `url(${url})`,
    WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center', ...style}}/>;
};

export const Stamp = ({t, at, text, color = C.red, size = 92, rot = -9, style}) => {
  if (t < at) return null;
  const k = eo5(seg(t, at, at + .16));
  return <div style={{position: 'absolute', transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${lerp(2.6, 1, k)})`, opacity: clamp(k * 2),
    border: `10px solid ${color}`, outline: `3px solid ${color}`, outlineOffset: 8, padding: '10px 34px', color, ...F.tall, fontSize: size, letterSpacing: 4,
    lineHeight: 1, whiteSpace: 'nowrap', WebkitMaskImage: `url(${staticFile('grunge.png')})`, maskImage: `url(${staticFile('grunge.png')})`,
    WebkitMaskSize: 'cover', maskSize: 'cover', textTransform: 'uppercase', ...style}}>{text}</div>;
};

// kinetic headline: words fly in one by one
export const Words = ({t, at = 0, text, style, stagger = .07, hi = [], hiColor = C.gold}) => {
  const ws = text.split(' ');
  return <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 .28em', ...style}}>
    {ws.map((w, i) => {
      const k = eo5(seg(t, at + i * stagger, at + i * stagger + .35));
      return <span key={i} style={{display: 'inline-block', opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 60}px) scale(${lerp(1.25, 1, k)})`,
        filter: `blur(${(1 - k) * 10}px)`, color: hi.includes(i) ? hiColor : undefined}}>{w}</span>;
    })}
  </div>;
};

export const Captions = ({t, list, on}) => {
  if (!on) return null;
  const c = list.find(([a, b]) => t >= a && t < b);
  if (!c) return null;
  const al = Math.min(seg(t, c[0], c[0] + .15), 1 - seg(t, c[1] - .12, c[1]));
  return <div style={{position: 'absolute', left: 240, right: 240, bottom: 64, textAlign: 'center', ...F.semi, fontSize: 36, lineHeight: 1.25,
    color: '#fff', opacity: al, textShadow: '0 2px 14px rgba(0,0,0,.95), 0 0 2px #000'}}>{c[2]}</div>;
};
