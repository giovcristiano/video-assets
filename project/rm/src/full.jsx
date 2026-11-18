import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FPS, seg, Defs, Backdrop, Finish} from './lib.jsx';
import {TPL} from './tpl.jsx';
import {TPL3} from './tpl3.jsx';
import {TPL4, SubLower} from './tpl4.jsx';
import {TPL5} from './tpl5.jsx';
import TL from './timeline.json';

const OV = .4;
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const Host = ({tpl, props, dur, tr, last}) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const Comp = TPL5[tpl] || TPL4[tpl] || TPL3[tpl] || TPL[tpl];
  // enter
  const e = tr === 'cut' ? 1 : ease(t / OV);
  let enter = {};
  if (tr === 'push') enter = {transform: `perspective(1800px) translateX(${(1 - e) * 70}%) rotateY(${(1 - e) * -38}deg) scale(${1 - (1 - e) * .15})`, filter: e < 1 ? `blur(${(1 - e) * 10}px)` : 'none'};
  if (tr === 'zoom') enter = {transform: `scale(${1 + (1 - e) * .7})`, opacity: Math.min(1, e * 1.6), filter: e < 1 ? `blur(${(1 - e) * 22}px)` : 'none'};
  if (tr === 'whip') enter = {transform: `translateX(${(1 - e) * -110}%) skewX(${(1 - e) * 12}deg)`, filter: e < 1 ? `blur(${(1 - e) * 30}px)` : 'none'};
  if (tr === 'flip') enter = {transform: `perspective(1800px) rotateX(${(1 - e) * 70}deg) translateY(${(1 - e) * -30}%)`, transformOrigin: '50% 0%', filter: e < 1 ? `blur(${(1 - e) * 8}px)` : 'none'};
  if (tr === 'fade') enter = {opacity: e};
  if (tr === 'fly') enter = {transform: `scale(${1 + (1 - e) * 5}) rotate(${(1 - e) * 20}deg)`, opacity: Math.min(1, e * 2), filter: e < 1 ? `blur(${(1 - e) * 30}px)` : 'none'};
  if (tr === 'slide') enter = {transform: `translateY(${(1 - e) * 100}%)`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : 'none'};
  if (tr === 'burn') enter = {opacity: e, filter: e < 1 ? `brightness(${1 + (1 - e) * 5}) saturate(${1 + (1 - e) * 2}) blur(${(1 - e) * 12}px)` : 'none'};
  // exit (overlap region after this shot's own end): drift away in 3D under the incoming shot
  const x = last ? 0 : ease((t - dur) / OV);
  const exitT = x > 0 ? `perspective(1800px) translateZ(${-x * 300}px) rotateY(${x * 18}deg)` : '';
  return <AbsoluteFill style={{transformStyle: 'preserve-3d', ...(x > 0 ? {transform: exitT, filter: `brightness(${1 - x * .5})`} : {})}}>
    <AbsoluteFill style={enter}><Backdrop/>{Comp ? <Comp t={t} dur={dur} {...props}/> : null}</AbsoluteFill>
  </AbsoluteFill>;
};

export const Full = ({from = 0}) => {
  const fps = useVideoConfig().fps;
  const T = useCurrentFrame() / fps;
  return <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Defs/>
    {TL.shots.map((s, i) => {
      const a = Math.round(s.start * fps), b = Math.round(s.end * fps);
      const nxt = TL.shots[i + 1]; const ov = nxt && nxt.tr && nxt.tr !== 'cut' ? Math.round(OV * fps) : 0;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, b - a + ov)}><Host tpl={s.tpl} props={s.props} dur={s.dur} tr={s.tr} last={!ov}/></Sequence>;
    })}
    {TL.subscribe && T >= TL.subscribe && T < TL.subscribe + 4.2 && <SubLower t={T - TL.subscribe}/>}
    <Finish/>
    <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - seg(T, 0, .5), seg(T, TL.total - 1.0, TL.total)), pointerEvents: 'none'}}/>
  </AbsoluteFill>;
};
