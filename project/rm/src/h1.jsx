import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {seg, Defs} from './lib.jsx';
import {SCENES} from './v6scenes.jsx';
import {P1} from './h1p1.jsx';
import {P2} from './h1p2.jsx';
import {P3} from './h1p3.jsx';
import {P4} from './h1p4.jsx';
import {P5} from './h1p5.jsx';
import {P6} from './h1p6.jsx';
import {P7} from './h1p7.jsx';
import {P8} from './h1p8.jsx';
import {P9} from './h1p9.jsx';
import {V7P1} from './v7p1.jsx';
import {V7P2} from './v7p2.jsx';
import {V7P3} from './v7p3.jsx';
import {V7P4} from './v7p4.jsx';
import {V7P5} from './v7p5.jsx';
import {V7P6} from './v7p6.jsx';
import {V7P7} from './v7p7.jsx';
import {V7P8} from './v7p8.jsx';
import {V7P9} from './v7p9.jsx';
import {V7X4} from './v7x4.jsx';
import {V7X5} from './v7x5.jsx';
import {V7X8} from './v7x8.jsx';
import {V7FX} from './v7fx.jsx';

const ALL = {...SCENES, ...P1, ...P2, ...P3, ...P4, ...P5, ...P6, ...P7, ...P8, ...P9, ...V7P1, ...V7P2, ...V7P3, ...V7P4, ...V7P5, ...V7P6, ...V7P7, ...V7P8, ...V7P9, ...V7X4, ...V7X5, ...V7X8, ...V7FX};   // v7 scenes override the old ones of the same name
export const register = more => Object.assign(ALL, more);
const OV = .5;
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const Host = ({sc, hasExit}) => {
  const t = useCurrentFrame() / useVideoConfig().fps; const Comp = ALL[sc.comp || sc.name]; const tr = sc.enter; const e = ease(t / OV);
  let st = {};
  if (tr === 'fade') st = {opacity: Math.min(1, t / .6)};
  if (tr === 'push') st = {transform: `perspective(1800px) translateX(${(1 - e) * 60}%) rotateY(${(1 - e) * -32}deg) scale(${1 - (1 - e) * .12})`, filter: e < 1 ? `blur(${(1 - e) * 12}px)` : 'none'};
  if (tr === 'fly') st = {transform: `scale(${1 + (1 - e) * 3.2})`, opacity: Math.min(1, e * 2), filter: e < 1 ? `blur(${(1 - e) * 26}px)` : 'none'};
  if (tr === 'burn') st = {opacity: Math.min(1, e * 1.5), filter: e < 1 ? `brightness(${1 + (1 - e) * 4}) blur(${(1 - e) * 14}px)` : 'none'};
  if (tr === 'slide') st = {transform: `translateY(${(1 - e) * 100}%)`, filter: e < 1 ? `blur(${(1 - e) * 10}px)` : 'none'};
  if (tr === 'zoom') st = {transform: `scale(${.7 + .3 * e})`, opacity: Math.min(1, e * 2), filter: e < 1 ? `blur(${(1 - e) * 16}px)` : 'none'};
  const x = hasExit ? ease((t - sc.dur) / OV) : 0;
  return <AbsoluteFill style={x > 0 ? {transform: `perspective(1800px) translateZ(${-x * 260}px) rotateY(${x * 14}deg)`, filter: `brightness(${1 - x * .6})`} : undefined}>
    <AbsoluteFill style={st}>{Comp ? <Comp t={t} dur={sc.dur} c={sc.cues} {...(sc.props || {})}/> : null}</AbsoluteFill>
  </AbsoluteFill>;
};

export const mkPart = (TL, {fadeIn = true} = {}) => () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const T = f / fps;
  return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    <Defs/>
    {TL.scenes.map((s, i) => {
      const a = Math.round(s.start * fps), b = Math.round((s.start + s.dur) * fps); const nx = TL.scenes[i + 1];
      const ov = nx && ['push', 'fly', 'slide', 'burn', 'zoom'].includes(nx.enter) ? Math.round(OV * fps) : 0;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, b - a + ov)}><Host sc={s} hasExit={!!ov}/></Sequence>;
    })}
    <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 75% at 50% 50%, transparent 55%, rgba(0,0,0,.55) 100%)'}}/>
    <AbsoluteFill style={{pointerEvents: 'none', opacity: .06, mixBlendMode: 'overlay'}}><Img src={staticFile(`grain/g${f % 6}.png`)} style={{width: '100%', height: '100%'}}/></AbsoluteFill>
    {fadeIn && <AbsoluteFill style={{background: '#000', opacity: 1 - seg(T, 0, .5), pointerEvents: 'none'}}/>}
  </AbsoluteFill>;
};
export const small = C => () => <div style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden', width: 1920, height: 1080, transform: 'scale(0.666667)', transformOrigin: '0 0'}}><C/></div>;
