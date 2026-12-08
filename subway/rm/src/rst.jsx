// The board: one data-driven scene (h1/bk.py writes it). The editorial kinds (ed.jsx), the film's own devices (sd.jsx), a real photograph behind when asked.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, lerp} from './lib.jsx';
import {T, fadeIn, Stage, Cam3} from './rskit.jsx';
import {ED} from './ed.jsx';
import {FNK, FnChapter} from './fn.jsx';
import {SSK, SsChapter} from './ss.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const KIND = {...Object.fromEntries(Object.entries(ED).map(([k, C]) => [k, p => <C t={p.t} c={p.cues} sd={p.sd} e={p}/>])), ...Object.fromEntries(Object.entries({...FNK, ...SSK}).map(([k, C]) => [k, p => <C {...p} c={p.cues}/>]))};
const CAMS = [{z: [-40, 50], rx: [1.4, .3], ry: [-1.8, 1.1]}, {z: [20, 90], rx: [.7, 0], ry: [1.4, -1.1]}, {z: [40, -20], rx: [.3, 1.6], ry: [1.4, -1.4]}, {z: [-20, 60], rx: [1.6, .6], ry: [1.1, -1.8]}];
const Backdrop = ({t, dur, c, bg}) => { const at = A(c, bg.at ?? 0); if (t < at) return null; const fo = bg.out != null ? 1 - seg(t, A(c, bg.out), A(c, bg.out) + .5) : 1; const o = (at > 0 ? seg(t, at, at + (bg.fade ?? .9)) : 1) * fo;   // the first picture of a scene is there from its first frame; a later one dissolves in if (o <= 0) return null;
  const zm = bg.zoom || [1.1, 1.0]; const z = lerp(zm[0], zm[1], clamp((t - at) / Math.max(1, dur - at)));
  return <><div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', opacity: o}}>
      {bg.w && bg.w < 1400 ? <>   {/* a picture smaller than the frame: a blurred copy fills it, the picture itself sits at its own size (never enlarged) */}
        <Img src={staticFile(`a/photos/${bg.src}.jpg`)} style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, objectFit: 'cover', filter: `blur(34px) brightness(${(bg.b ?? .4) * .7})`}}/>
        {(() => { const k = Math.min(1, 1700 / bg.w, 950 / bg.h); const W = bg.w * k, H = bg.h * k; return <Img src={staticFile(`a/photos/${bg.src}.jpg`)} style={{position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2, width: W, height: H, transform: `scale(${Math.min(z, 1.04)})`, filter: `brightness(${bg.b ?? .4}) saturate(${bg.sat ?? .9})${bg.blur ? ` blur(${Math.round(bg.blur*.6)}px)` : ''}`, boxShadow: '0 30px 100px rgba(0,0,0,.8)'}}/>; })()}</>
      : <Img src={staticFile(`a/photos/${bg.src}.jpg`)} style={{width: 1920, height: 1080, objectFit: 'cover', objectPosition: bg.pos || '50% 50%', transformOrigin: bg.org || '50% 50%', transform: `scale(${z})`, filter: `brightness(${bg.b ?? .4}) saturate(${bg.sat ?? .9})${bg.blur ? ` blur(${bg.blur}px)` : ''}`, display: 'block'}}/>}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 85% 80% at 50% 48%, rgba(6,6,7,0) 55%, rgba(6,6,7,.30) 100%)'}}/></div>
    {bg.cap && <div style={{position: 'absolute', right: 30, bottom: 20, opacity: o, ...fadeIn(t, at + .5, .5)}}><T s={15} c={'rgba(255,255,255,.66)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)', whiteSpace: 'pre'}}>{bg.cap}</T></div>}</>; };
export const Board = ({t, dur, c, els = [], cam, seed = 0, flat, bg}) => { const cm = cam || CAMS[seed % CAMS.length];
  return <Stage t={t} k={.03} bg={'#08090b'}>
    {bg && (Array.isArray(bg) ? bg : [bg]).map((g, i) => <Backdrop key={i} t={t} dur={dur} c={c} bg={g}/>)}
    <Cam3 t={t} dur={dur} {...(flat ? {} : cm)}>{els.map((e, i) => { const K = KIND[e.k]; if (!K) return null; const out = e.out != null ? 1 - seg(t, A(c, e.out), A(c, e.out) + .35) : 1; if (out <= 0) return null;
      return <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: out}}><K {...e} t={t} cues={c} sd={dur}/></div>; })}</Cam3>
  </Stage>; };
const Black = () => <AbsoluteFill style={{background: '#000'}}/>;
export const RST = {t: Board, fn_chapter: FnChapter, ss_chapter: SsChapter, rs_black: Black};
