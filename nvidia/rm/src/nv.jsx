// Part root: plays a timeline (rm/src/nv_p<N>.json) scene by scene with short, motivated transitions.
import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {seg} from './lib.jsx';
import {NVP1} from './nvp1.jsx';
import {NVT} from './nvt.jsx';
const ALL = {...NVP1, ...NVT};
export const register = more => Object.assign(ALL, more);
const OV = .45;
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const Host = ({sc, hasExit}) => {
  const t = useCurrentFrame() / useVideoConfig().fps; const Comp = ALL[sc.comp || sc.name]; const tr = sc.enter; const e = ease(t / OV);
  let st = {};
  if (tr === 'fade') st = {opacity: Math.min(1, t / .5)};
  if (tr === 'push') st = {transform: `perspective(1800px) translateX(${(1 - e) * 60}%) rotateY(${(1 - e) * -30}deg) scale(${1 - (1 - e) * .1})`, filter: e < 1 ? `blur(${(1 - e) * 10}px)` : 'none'};
  if (tr === 'slide') st = {transform: `translateY(${(1 - e) * 100}%)`, filter: e < 1 ? `blur(${(1 - e) * 8}px)` : 'none'};
  if (tr === 'zoom') st = {transform: `scale(${.75 + .25 * e})`, opacity: Math.min(1, e * 2), filter: e < 1 ? `blur(${(1 - e) * 14}px)` : 'none'};
  const x = hasExit ? ease((t - sc.dur) / OV) : 0;
  return <AbsoluteFill style={x > 0 ? {transform: `perspective(1800px) translateZ(${-x * 240}px) rotateY(${x * 12}deg)`, filter: `brightness(${1 - x * .6})`} : undefined}>
    <AbsoluteFill style={st}>{Comp ? <Comp t={t} dur={sc.dur} c={sc.cues} {...(sc.props || {})}/> : null}</AbsoluteFill>
  </AbsoluteFill>;
};
export const mkPart = (TL, {fadeIn = true} = {}) => () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const T = f / fps;
  return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    {TL.scenes.map((s, i) => {
      const a = Math.round(s.start * fps), b = Math.round((s.start + s.dur) * fps); const nx = TL.scenes[i + 1];
      const ov = nx && ['push', 'slide', 'zoom'].includes(nx.enter) ? Math.round(OV * fps) : 0;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, b - a + ov)}><Host sc={s} hasExit={!!ov}/></Sequence>;
    })}
    <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 75% at 50% 50%, transparent 58%, rgba(0,0,0,.5) 100%)'}}/>
    <AbsoluteFill style={{pointerEvents: 'none', opacity: .05, mixBlendMode: 'overlay'}}><Img src={staticFile(`grain/g${f % 6}.png`)} style={{width: '100%', height: '100%'}}/></AbsoluteFill>
    {fadeIn && <AbsoluteFill style={{background: '#000', opacity: 1 - seg(T, 0, .5), pointerEvents: 'none'}}/>}
  </AbsoluteFill>;
};
