// fbv.jsx: real moving footage as a scene element (kind fb_vid). Clips live in rm/public/a/vid/<src>.mp4, made by h1/clips.py on the box:
// constant 30 fps h264, yuv420p, a keyframe every 15 frames, no sound. Nothing is stretched or enlarged past its own size:
//  - a 1920 px wide clip fills the frame;
//  - a smaller landscape clip sits at its own size in a plain screen frame over a blurred, darkened copy of itself;
//  - a portrait (phone) clip plays inside a phone frame, one to three phones side by side, over the blurred copy (never taller than its own pixels).
// The Board fades an element out at its `out` cue, so a clip can sit over a device or a picture for part of a scene.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {clamp, seg} from './lib.jsx';
import {TH} from './edtheme.js';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const Vid = ({src, frm, style}) => <OffthreadVideo src={staticFile(`a/vid/${src}.mp4`)} startFrom={Math.round(frm * 30)} muted style={style}/>;
const Phone = ({src, frm, h, vw, vh}) => { const sh = Math.min(h - 150, vh), sw = Math.round(sh * vw / vh); return <div style={{width: sw + 36, height: sh + 150, background: '#141416', borderRadius: 54, boxShadow: '0 30px 80px rgba(0,0,0,.55), inset 0 0 0 4px #3a3a3f', padding: '75px 18px', boxSizing: 'border-box', position: 'relative', flexShrink: 0}}>
  <div style={{position: 'absolute', left: '50%', top: 32, width: 84, height: 10, marginLeft: -42, borderRadius: 5, background: '#33333a'}}/><div style={{position: 'absolute', left: '50%', bottom: 12, width: 52, height: 52, marginLeft: -26, borderRadius: '50%', border: '3px solid #3a3a3f', boxSizing: 'border-box'}}/>
  <div style={{width: sw, height: sh, overflow: 'hidden', background: '#000'}}><Vid src={src} frm={frm} style={{width: sw, height: sh, objectFit: 'cover', display: 'block'}}/></div></div>; };
export const fb_vid = ({t, cues: c, sd, T0, ...e}) => { const {fps} = useVideoConfig(); const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + (e.fade ?? .2)); const [vw, vh] = e.size || [1280, 720]; const frm = e.frm ?? 0;
  const items = e.items || [{src: e.src, frm, size: [vw, vh]}]; const portrait = vh > vw; const full = !portrait && vw >= 1900 && !e.framed; const la = e.labAt != null ? A(c, e.labAt) : at + .4; const sa = e.subAt != null ? A(c, e.subAt) : la + .25;
  return <AbsoluteFill style={{opacity: o, background: '#000'}}><Sequence from={Math.round(at * fps)} layout="none">
    {full ? <Vid src={e.src} frm={frm} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover'}}/> : <>
      <Vid src={items[0].src} frm={items[0].frm ?? 0} style={{position: 'absolute', left: -160, top: -90, width: 2240, height: 1260, objectFit: 'cover', filter: 'blur(38px) brightness(.5) saturate(1.1)'}}/>
      <AbsoluteFill style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: e.gap ?? 90}}>
        {portrait ? items.map((it, i) => <Phone key={i} src={it.src} frm={it.frm ?? 0} h={e.ph ?? 1010} vw={(it.size || [vw, vh])[0]} vh={(it.size || [vw, vh])[1]}/>)
          : <div style={{background: '#101012', padding: 14, borderRadius: 18, boxShadow: '0 40px 100px rgba(0,0,0,.6), inset 0 0 0 3px #2c2c30'}}><Vid src={e.src} frm={frm} style={{width: Math.min(vw, 1600), height: Math.round(Math.min(vw, 1600) * vh / vw), display: 'block'}}/></div>}
      </AbsoluteFill></>}
    </Sequence>
    {e.label && <><AbsoluteFill style={{opacity: seg(t, la - .3, la + .2), background: 'linear-gradient(0deg, rgba(6,6,7,.72) 0%, rgba(6,6,7,.25) 18%, rgba(6,6,7,0) 34%)'}}/>
      <div style={{position: 'absolute', left: 110, bottom: 84, opacity: seg(t, la, la + .4)}}><div style={{fontFamily: TH.font, fontWeight: 700, fontSize: 52, color: '#fff', textShadow: '0 3px 24px rgba(0,0,0,.8)', whiteSpace: 'pre'}}>{e.label}</div>
        {e.sub && <div style={{fontFamily: TH.font, fontSize: 30, color: 'rgba(255,255,255,.86)', marginTop: 10, textShadow: '0 2px 14px rgba(0,0,0,.85)', whiteSpace: 'pre', opacity: seg(t, sa, sa + .4)}}>{e.sub}</div>}</div></>}
  </AbsoluteFill>; };
