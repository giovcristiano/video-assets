// The board: one data-driven scene (h1/bk.py writes it). The editorial kinds (ed.jsx) and the film's own devices (oad.jsx), a real photograph behind.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo5, lerp} from './lib.jsx';
import {RS, T, fadeUp, fadeIn, Stage, Cam3} from './rskit.jsx';
import {ED} from './ed.jsx';
import {RSK, Radar, A} from './rsd.jsx';
import {RSK2} from './rsd2.jsx';
import {PLK, BP, Icon} from './oad.jsx';
import {FTK} from './ftd.jsx';
import {WWK} from './wwd.jsx';
import {RBK} from './rbd.jsx';
import {RBK2} from './rbd2.jsx';
import {RBK3} from './rbd3.jsx';
import {TH} from './edtheme.js';
const KINDE = Object.fromEntries(Object.entries(ED).map(([k, C]) => [k, p => <C t={p.t} c={p.cues} sd={p.sd} e={p}/>]));
const KIND = {...KINDE, ...Object.fromEntries(Object.entries({...RSK, ...RSK2, ...PLK, ...FTK, ...WWK, ...RBK, ...RBK2, ...RBK3}).map(([k, C]) => [k, p => <C {...p} c={p.cues}/>])),
  t: ({t, cues, at, text, s = 44, w = 400, c, ls = 0}) => <div style={fadeUp(t, A(cues, at))}><T s={s} w={w} c={c || RS.text} ls={ls} style={{whiteSpace: 'pre', textAlign: 'center'}}>{text}</T></div>};
const CAMS = [{z: [-40, 50], rx: [1.4, .3], ry: [-1.8, 1.1]}, {z: [20, 90], rx: [.7, 0], ry: [1.4, -1.1]}, {z: [40, -20], rx: [.3, 1.6], ry: [1.4, -1.4]}, {z: [-20, 60], rx: [1.6, .6], ry: [1.1, -1.8]}];
const MASK = {l: 'linear-gradient(90deg, transparent 0%, #000 42%)', r: 'linear-gradient(270deg, transparent 0%, #000 42%)'};
const Backdrop = ({t, dur, c, bg}) => { const at = A(c, bg.at ?? 0); if (t < at) return null; const fo = bg.out != null ? 1 - seg(t, A(c, bg.out), A(c, bg.out) + .5) : 1; const o = seg(t, at, at + (bg.fade ?? .9)) * fo; if (o <= 0) return null;
  const zm = bg.zoom || [1.1, 1.0]; const z = lerp(zm[0], zm[1], clamp((t - at) / Math.max(1, dur - at))); const mk = MASK[bg.mask];
  return <><div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', opacity: o, WebkitMaskImage: mk, maskImage: mk}}>
      <Img src={staticFile(`a/${bg.dir || 'photos'}/${bg.src}.${bg.ext || 'jpg'}`)} style={{width: 1920, height: 1080, objectFit: 'cover', objectPosition: bg.pos || '50% 50%', transform: `scale(${z})`, filter: `brightness(${bg.b0 != null ? lerp(bg.b0, bg.b ?? .4, seg(t, bg.dim ?? 1.2, (bg.dim ?? 1.2) + .7)) : (bg.b ?? .4)}) saturate(${bg.b0 != null ? lerp(1, bg.sat ?? .9, seg(t, bg.dim ?? 1.2, (bg.dim ?? 1.2) + .7)) : (bg.sat ?? .9)})`, display: 'block'}}/>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 85% 80% at 50% 48%, rgba(8,7,5,0) 40%, rgba(8,7,5,.62) 100%)'}}/></div>
    {bg.cap && <div style={{position: 'absolute', right: 30, bottom: 20, opacity: o, ...fadeIn(t, at + .5, .5)}}><T s={15} c={'rgba(255,255,255,.66)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)', whiteSpace: 'pre'}}>{bg.cap}</T></div>}</>; };
const FULL = new Set(['mission', 'busted', 'phone', 'wheel', 'stats', 'graph', 'obj', 'seats', 'days', 'spark', 'plogo', 'ticker', 'sheet', 'wd', 'post', 'chat', 'bars', 'pipe', 'liq', 'cal', 'mark', 'floor', 'lease', 'votes', 'towers', 'doc', 'count', 'alt', 'split', 'cans', 'tag']);
export const Board = ({t, dur, c, els = [], cam, seed = 0, map, flat, bg}) => { const cm = cam || CAMS[seed % CAMS.length];
  const bz = els.find(e => e.k === 'busted'); const gray = bz ? seg(t, A(c, bz.at) - .2, A(c, bz.at) + .3) : 0;   // BUSTED turns everything behind it grey
  const under = els.filter(e => e.k !== 'busted'), over = els.filter(e => e.k === 'busted');
  const draw = list => list.map((e, i) => { const K = KIND[e.k]; if (!K) return null; const out = e.out != null ? 1 - seg(t, A(c, e.out), A(c, e.out) + .35) : 1; if (out <= 0) return null;
        const body = <K {...e} t={t} cues={c} sd={dur}/>;
        return e.k[0] === 'z' || e.full || FULL.has(e.k) ? <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: out}}>{body}</div>
          : <div key={i} style={{position: 'absolute', left: 0, top: e.y ?? 0, width: 1920, height: e.y != null ? undefined : 1080, display: 'flex', justifyContent: 'center', alignItems: e.y != null ? 'flex-start' : 'center', opacity: out}}>{body}</div>; });
  return <Stage t={t} k={map ? .0 : .05}>
    <AbsoluteFill style={{filter: gray > 0 ? `grayscale(${gray}) brightness(${1 - .32 * gray})` : 'none'}}>
      {bg && (Array.isArray(bg) ? bg : [bg]).map((g, i) => <Backdrop key={i} t={t} dur={dur} c={c} bg={g}/>)}
      {map && <Cam3 t={t} dur={dur} z={[0, 40]}><Radar t={t} c={c} {...map}/></Cam3>}
      <Cam3 t={t} dur={dur} {...(flat ? {} : cm)}>{draw(under)}</Cam3>
    </AbsoluteFill>
    {over.length > 0 && <Cam3 t={t} dur={dur} {...(flat ? {} : cm)}>{draw(over)}</Cam3>}
  </Stage>; };
// the chapter's question typed into a chat box, the way you would ask ChatGPT: the key words in its green
const rich = s => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: RS.yellow}}>{p.slice(2, -2)}</span> : p);
const plainQ = s => String(s).replace(/\[\[|\]\]/g, '');
// the chapter card: a photograph (when there is one), "Chapter N", the title typed, then the question typed into the chat box and sent
export const RsChapter = ({t, n, title, q, photo, pos = '50% 50%', b = .5, cap}) => { const T0 = .9, per = .075; const typed = Math.floor(clamp((t - T0) / (title.length * per)) * title.length); const done = T0 + title.length * per;
  const cur = t > T0 - .2 && t < done + .6 && Math.floor(t * 2.4) % 2 === 0; const qa = done + .5; const qd = Math.min(2.2, plainQ(q).length * .045); const qn = Math.floor(clamp((t - qa - .3) / qd) * plainQ(q).length); const qdone = t > qa + .3 + qd;
  const qcur = !qdone && Math.floor(t * 2.4) % 2 === 0; const bk = eo5(seg(t, qa - .2, qa + .35));
  return <Stage t={t} k={.04}>
    {photo && <AbsoluteFill style={{opacity: seg(t, 0, 1)}}><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', objectPosition: pos, transform: `scale(${lerp(1.1, 1.02, clamp(t / 10))})`, filter: `brightness(${b}) saturate(.9)`}}/>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(4,7,16,.88) 0%, rgba(4,7,16,.6) 38%, rgba(4,7,16,.1) 72%, rgba(4,7,16,.25) 100%)'}}/>
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,7,16,.8) 0%, rgba(4,7,16,0) 38%)'}}/></AbsoluteFill>}
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 150, transform: 'translateY(-90px)'}}>
      <div style={fadeIn(t, T0 - .6, .5)}><T s={34} w={500} c={RS.yellow} style={{marginBottom: 18}}>Chapter {n}</T></div>
      <T s={TH.chapS} w={600} lh={1.04} style={{whiteSpace: 'pre', textShadow: '0 8px 50px rgba(0,0,0,.7)'}}>{title.slice(0, typed)}<span style={{display: 'inline-block', width: 7, height: TH.chapS * .74, marginLeft: 8, marginRight: -15, background: cur ? RS.yellow : 'transparent'}}/><span style={{opacity: 0}}>{title.slice(typed)}</span></T>
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 150, bottom: 140, width: 1360, opacity: bk, transform: `translateY(${(1 - bk) * 20}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, minHeight: 104, padding: '0 22px 0 30px', background: 'rgba(14,22,44,.97)', borderRadius: 16, boxShadow: '0 24px 70px rgba(0,0,0,.6), inset 0 0 0 1px rgba(255,201,6,.28)'}}>
        <T s={24} w={500} c={BP.blue} style={{fontFamily: BP.mono, letterSpacing: '.08em', flexShrink: 0}}>QUESTION {n} ›</T>
        <div style={{flex: 1, position: 'relative'}}>
          {t < qa + .3 && <T s={42} w={400} c={BP.dim} style={{position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', opacity: 1 - seg(t, qa + .15, qa + .3)}}>ask it</T>}
          <T s={42} w={400}>{qdone ? rich(q) : plainQ(q).slice(0, qn)}<span style={{display: 'inline-block', width: 3, height: 42, marginLeft: 4, verticalAlign: -8, background: qcur && t > qa + .2 ? BP.text : 'transparent'}}/></T>
        </div>
        <div style={{height: 56, padding: '0 18px', borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${qn > 0 || qdone ? BP.blue : BP.line2}`, background: qdone && t > qa + .45 + qd ? 'rgba(255,201,6,.22)' : 'transparent',
          transform: `scale(${1 - .1 * Math.sin(Math.PI * seg(t, qa + .45 + qd, qa + .75 + qd))})`}}><T s={26} w={500} c={qn > 0 || qdone ? BP.blue : BP.dim} style={{fontFamily: BP.mono}}>GO</T></div>
      </div></div>
    {cap && <div style={{position: 'absolute', right: 30, bottom: 20, ...fadeIn(t, 1.2, .6)}}><T s={15} c={'rgba(255,255,255,.62)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)'}}>{cap}</T></div>}
  </Stage>; };
const Black = () => <AbsoluteFill style={{background: '#000'}}/>;
export const RST = {t: Board, rs_chapter: RsChapter, rs_black: Black};
