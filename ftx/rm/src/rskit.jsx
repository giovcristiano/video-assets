// OpenAI kit: the stage, the camera that never stops, type in Geist. RS keeps its key names; 'yellow' is the accent (ChatGPT green).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo5, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
export const RS = {bg: '#080b10', text: TH.text, sub: TH.sub, dim: TH.dim, yellow: '#19b8d1', green: '#22c58b', red: '#f0506e', purple: '#a58bf2', blue: '#6aa2ff', gold: '#e2b34b', panel: '#131923', panel2: '#1c2532', line: '#283444', water: '#101418', land: '#232323', coast: '#3d3d3d'};
export const T = ({children, s = 40, w = 400, c = RS.text, ls = 0, lh = 1.2, style}) => <div style={{fontFamily: 'IBM Plex Sans', fontWeight: w, fontSize: s, color: c, letterSpacing: ls, lineHeight: lh, fontFeatureSettings: '"tnum" 1', ...style}}>{children}</div>;
export const fadeUp = (t, at, d = .45, dy = 22) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
export const fadeIn = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
// a soft near-black stage with one faint neutral light that drifts, and a vignette
export const Stage = ({t = 0, children, k = .05, cx = 50, cy = 42, bg = RS.bg}) => <AbsoluteFill style={{background: bg}}>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at ${cx + Math.sin(t * .1) * 4}% ${cy + Math.cos(t * .08) * 3}%, rgba(235,240,238,${k * .7}) 0%, transparent 72%)`}}/>
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 78% at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,.5) 100%)'}}/>
  {children}</AbsoluteFill>;
export const Cam3 = ({t, dur, rx = [0, 0], ry = [0, 0], z = [0, 0], x = [0, 0], y = [0, 0], s = [1, 1], persp = 2400, children}) => { const k = clamp(t / Math.max(.01, dur)); const L = a => lerp(a[0], a[1], k);
  return <AbsoluteFill style={{perspective: persp}}><AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `translate3d(${L(x)}px, ${L(y)}px, ${L(z)}px) rotateX(${L(rx)}deg) rotateY(${L(ry)}deg) scale(${L(s)})`}}>{children}</AbsoluteFill></AbsoluteFill>; };
