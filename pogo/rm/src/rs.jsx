// Part root: plays a timeline (rm/src/rs_p<N>.json) scene by scene with short, motivated transitions.
import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {seg} from './lib.jsx';
import {RST} from './rst.jsx';
import {Probe} from './probe.jsx';
const ALL = {...RST};
const OV = .4;
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const Host = ({sc, hasExit, T0}) => {
  const t = useCurrentFrame() / useVideoConfig().fps; const Comp = ALL[sc.comp || sc.name]; const tr = sc.enter; const e = ease(t / OV);
  let st = {};
  if (tr === 'fade') st = {opacity: Math.min(1, t / .5)};
  if (tr === 'rise') st = {transform: `translateY(${(1 - e) * 100}%)`};                                   // the next scene comes up from below, like a stage climbing
  if (tr === 'drop') st = {transform: `translateY(${(1 - e) * -100}%)`};
  if (tr === 'side') st = {transform: `translateX(${(1 - e) * 100}%)`};
  if (tr === 'zoom') st = {transform: `scale(${.8 + .2 * e})`, opacity: Math.min(1, e * 2)};
  const x = hasExit ? ease((t - sc.dur) / OV) : 0; const nx = hasExit;
  const ex = x > 0 ? (nx === 'rise' ? {transform: `translateY(${-x * 28}%)`, filter: `brightness(${1 - x * .7})`} : nx === 'drop' ? {transform: `translateY(${x * 28}%)`, filter: `brightness(${1 - x * .7})`}
    : nx === 'side' ? {transform: `translateX(${-x * 28}%)`, filter: `brightness(${1 - x * .7})`} : {transform: `scale(${1 + x * .08})`, filter: `brightness(${1 - x * .7})`}) : undefined;
  return <AbsoluteFill style={ex}><AbsoluteFill style={st}>{Comp ? <Comp t={t} dur={sc.dur} c={sc.cues} T0={T0 + sc.start} {...(sc.props || {})}/> : null}</AbsoluteFill></AbsoluteFill>;
};
export const mkPart = (TL, {fadeIn = true} = {}) => () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const T = f / fps;
  return <AbsoluteFill id="remotion-probe-root" style={{background: '#000', overflow: 'hidden'}}>
    <Probe/>
    {TL.scenes.map((s, i) => {
      const a = Math.round(s.start * fps), b = Math.round((s.start + s.dur) * fps); const nx = TL.scenes[i + 1];
      const mv = nx && ['rise', 'drop', 'side', 'zoom'].includes(nx.enter) ? nx.enter : null; const ov = mv ? Math.round(OV * fps) : 0;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, b - a + ov)}><Host sc={s} hasExit={mv} T0={TL.t0 || 0}/></Sequence>;
    })}
    <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 68%, rgba(0,0,0,.30) 100%)'}}/>
    <AbsoluteFill style={{pointerEvents: 'none', opacity: .045, mixBlendMode: 'overlay'}}><Img src={staticFile(`grain/g${f % 6}.png`)} style={{width: '100%', height: '100%'}}/></AbsoluteFill>
    {fadeIn && <AbsoluteFill style={{background: '#000', opacity: 1 - seg(T, 0, .5), pointerEvents: 'none'}}/>}
  </AbsoluteFill>;
};
