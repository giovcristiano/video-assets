import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {seg, Defs} from './lib.jsx';
import {SCENES} from './v6scenes.jsx';
import TL from './v6.json';

const OV = .5;
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const Host = ({sc, hasExit}) => {
  const t = useCurrentFrame() / useVideoConfig().fps; const Comp = SCENES[sc.name]; const tr = sc.enter; const e = ease(t / OV);
  let st = {};
  if (tr === 'fade') st = {opacity: Math.min(1, t / .6)};
  if (tr === 'push') st = {transform: `perspective(1800px) translateX(${(1 - e) * 60}%) rotateY(${(1 - e) * -32}deg) scale(${1 - (1 - e) * .12})`, filter: e < 1 ? `blur(${(1 - e) * 12}px)` : 'none'};
  if (tr === 'fly') st = {transform: `scale(${1 + (1 - e) * 3.2})`, opacity: Math.min(1, e * 2), filter: e < 1 ? `blur(${(1 - e) * 26}px)` : 'none'};
  if (tr === 'burn') st = {opacity: Math.min(1, e * 1.5), filter: e < 1 ? `brightness(${1 + (1 - e) * 4}) blur(${(1 - e) * 14}px)` : 'none'};
  if (tr === 'slide') st = {transform: `translateY(${(1 - e) * 100}%)`, filter: e < 1 ? `blur(${(1 - e) * 10}px)` : 'none'};
  const x = hasExit ? ease((t - sc.dur) / OV) : 0;
  return <AbsoluteFill style={x > 0 ? {transform: `perspective(1800px) translateZ(${-x * 260}px) rotateY(${x * 14}deg)`, filter: `brightness(${1 - x * .6})`} : undefined}>
    <AbsoluteFill style={st}>{Comp ? <Comp t={t} dur={sc.dur} c={sc.cues}/> : null}</AbsoluteFill>
  </AbsoluteFill>;
};

export const V6 = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const T = f / fps;
  return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    <Defs/>
    {TL.scenes.map((s, i) => {
      const a = Math.round(s.start * fps), b = Math.round((s.start + s.dur) * fps); const nx = TL.scenes[i + 1];
      const ov = nx && ['push', 'fly', 'slide', 'burn'].includes(nx.enter) ? Math.round(OV * fps) : 0;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, b - a + ov)}><Host sc={s} hasExit={!!ov}/></Sequence>;
    })}
    <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 75% at 50% 50%, transparent 55%, rgba(0,0,0,.55) 100%)'}}/>
    <AbsoluteFill style={{pointerEvents: 'none', opacity: .06, mixBlendMode: 'overlay'}}><Img src={staticFile(`grain/g${f % 6}.png`)} style={{width: '100%', height: '100%'}}/></AbsoluteFill>
    <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - seg(T, 0, .5), seg(T, TL.total - .8, TL.total)), pointerEvents: 'none'}}/>
  </AbsoluteFill>;
};
export const V6Small = () => <div style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden', width: 1920, height: 1080, transform: 'scale(0.666667)', transformOrigin: '0 0'}}><V6/></div>;
