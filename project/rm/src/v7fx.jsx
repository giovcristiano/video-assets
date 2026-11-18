// "This video, end to end": the closing scene that shows the work behind the film.
// Everything drawn here is the film's real structure, read from the nine part timelines and mixes by h1/effort_data.py
// (rm/src/effort.json): every scene, every narration line, every music bed, every sound. No invented numbers, no borrowed
// editing-software interface.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Spark, Chip, Big} from './v7kit.jsx';
import E from './effort.json';

const W = 1500, LAB = 150;                       // track width, label column
const KC = [C7.clay, '#ece8dc', '#8b867a'];      // drawn device, real page or headline, photo or footage
const fmt = n => Math.round(n).toLocaleString('en-US');
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const FOCUS = 905, DRIFT = 5.5, ZMAX = 14;       // where the timeline zooms in (Part 5), how fast it scrolls there, how far in

const Stat = ({t, at, v, label}) => { const k = eo(seg(t, at - .1, at + .9));
  return <div style={{opacity: t >= at - .15 ? 1 : .18}}><Big v={fmt(v * (t >= at - .15 ? k : 1))} pre="" unit="" s={92}/><T7 s={26} c={C7.sub} style={{marginTop: 8}}>{label}</T7></div>; };
const Row = ({icon, name, h, children}) => <div style={{display: 'flex', alignItems: 'center', height: h, marginBottom: 10}}>
  <div style={{width: LAB, display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0}}><Mask name={icon} size={26} c={C7.dim}/><T7 s={23} c={C7.sub}>{name}</T7></div>
  <div style={{position: 'relative', width: W, height: h, background: '#1b1a18', borderRadius: 8, overflow: 'hidden'}}>{children}</div></div>;

const Effort = ({t, dur, c, voice}) => {
  const fill = eo(seg(t, c.whole - .4, c.whole + 2.6));
  const z0 = c.scenes + .2, zin = eio(seg(t, z0, z0 + 1.5)), zout = eio(seg(t, c.worth - 1.3, c.worth - .1)), zk = zin - zout;
  const Z = lerp(1, ZMAX, zk), pps = W / E.total * Z;
  const PHz = lerp(E.total, FOCUS + (Math.min(t, c.worth) - z0) * DRIFT, zin);
  const PH = t < z0 ? fill * E.total : lerp(PHz, E.total, eio(seg(t, c.worth, c.next)));   // the playhead: sweeps the film, sits on the zoomed section, then runs out to the end
  const VC = lerp(E.total / 2, PH, zk);                                                       // the time at the centre of the view
  const X = s => (s - VC) * pps + W / 2;
  const shown = s => t >= z0 || s <= fill * E.total;
  const vis = (a, d) => X(a + d) > -4 && X(a) < W + 4;
  const ticks = E.fx.filter(s => shown(s) && X(s) > 0 && X(s) < W).map(s => `M${X(s).toFixed(1)} 5V55`).join('');
  const like = eo5(seg(t, c.like - .1, c.like + .25)), sub = eo5(seg(t, c.sub - .1, c.sub + .25));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[3, 0]} ry={[-3, 2]} z={[-150, 20]}>
    <div style={{...abs(110, 56), ...fadeIn(t, .2, .5)}}><T7 s={28} c={C7.dim}>This video, end to end · {mmss(E.total)}</T7></div>
    <div style={{...abs(110, 112), display: 'flex', gap: 96, ...fadeIn(t, .3, .5)}}>
      <Stat t={t} at={c.scenes} v={E.stats.scenes} label="scenes"/><Stat t={t} at={c.shots} v={E.stats.shots} label="captures of real pages"/>
      <Stat t={t} at={c.sounds} v={E.stats.sounds} label="sounds placed"/><Stat t={t} at={c.sounds + .7} v={E.stats.frames} label="frames rendered"/></div>
    {/* the film's own timeline */}
    <div style={{...abs(110, 296), width: LAB + W + 56, background: C7.panel, borderRadius: 20, padding: '20px 28px 14px', boxSizing: 'border-box', boxShadow: '0 40px 100px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, .35, .5, 30)}}>
      <div style={{position: 'relative', height: 34, marginLeft: LAB, width: W, overflow: 'hidden'}}>
        {E.parts.map(p => { if (!vis(p.start, p.dur) || !shown(p.start)) return null; const x0 = Math.max(0, X(p.start)), x1 = Math.min(W, X(p.start + p.dur)), w = x1 - x0 - 3; const full = `Part ${p.n} · ${p.title}`;
          return <div key={p.n} style={{position: 'absolute', left: x0, top: 0, width: Math.max(0, w), height: 34, borderLeft: `2px solid ${C7.line}`, paddingLeft: 8, boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap'}}>
            <T7 s={19} c={C7.sub}>{w > full.length * 10.5 ? full : w > (p.title.length + 2) * 10.5 ? `${p.n} ${p.title}` : p.n}</T7></div>; })}</div>
      <Row icon="image" name="Picture" h={120}>{E.scenes.map(([a, d, k], i) => vis(a, d) && shown(a) && <div key={i} style={{position: 'absolute', left: X(a), top: 8, width: Math.max(1.5, d * pps - (Z > 3 ? 3 : 1)), height: 104, borderRadius: Z > 3 ? 6 : 2, background: KC[k]}}/>)}</Row>
      <Row icon="mic" name="Voice" h={70}>{E.voice.map(([a, b], i) => vis(a, b - a) && shown(a) && <div key={i} style={{position: 'absolute', left: X(a), top: 14, width: Math.max(1.5, (b - a) * pps - 1), height: 42, borderRadius: Z > 3 ? 5 : 2, background: '#bdbaae'}}/>)}</Row>
      <Row icon="music" name="Music" h={56}>{E.beds.map(([a, b], i) => vis(a, b - a) && shown(a) && <div key={i} style={{position: 'absolute', left: X(a), top: i % 2 ? 31 : 7, width: Math.max(2, (b - a) * pps), height: 18, borderRadius: 9, background: i % 2 ? '#6f8f7a' : '#5f86a8'}}/>)}</Row>
      <Row icon="audio-lines" name="Sound" h={60}><svg width={W} height={60} style={{position: 'absolute', left: 0, top: 0}}><path d={ticks} stroke={C7.clay} strokeWidth={Z > 3 ? 2.2 : 1} opacity={.9} fill="none"/></svg></Row>
      {/* playhead */}
      <div style={{position: 'absolute', left: 28 + LAB + clamp(X(PH), 0, W) - 1.5, top: 50, width: 3, height: 346, background: '#fff', borderRadius: 2, opacity: t >= c.whole - .4 ? .95 : 0}}/>
      <div style={{position: 'absolute', left: 28 + LAB + clamp(X(PH), 0, W) - 40, top: 22, width: 80, textAlign: 'center', opacity: t >= c.whole - .4 ? 1 : 0}}><span style={{fontFamily: 'JBMono', fontSize: 19, color: '#141413', background: '#fff', borderRadius: 6, padding: '2px 7px'}}>{mmss(Math.min(PH, E.total))}</span></div>
    </div>
    <div style={{...abs(110 + 28 + LAB, 762), display: 'flex', gap: 34, ...fadeIn(t, c.whole + 1.2, .5)}}>
      {[[KC[1], 'a real page or headline'], [KC[2], 'photo or footage'], [KC[0], 'diagram or interface']].map(([col, lab]) => <div key={lab} style={{display: 'flex', alignItems: 'center', gap: 10}}><div style={{width: 18, height: 18, borderRadius: 4, background: col}}/><T7 s={22} c={C7.dim}>{lab}</T7></div>)}
      {voice && <div style={{display: 'flex', alignItems: 'center', gap: 10, marginLeft: 20}}><Mask name="mic" size={22} c={C7.clay}/><T7 s={22} c={C7.sub}>{voice}</T7></div>}</div>
    {/* the ask */}
    <div style={{...abs(0, 850), width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: like > .5 ? '#f4f2ea' : '#3a3833', borderRadius: 40, padding: '20px 40px', opacity: seg(t, c.worth - .2, c.worth + .3), transform: `scale(${1 + .08 * Math.sin(like * Math.PI)})`}}>
        <Mask name="thumbs-up" size={40} c={like > .5 ? '#141413' : C7.text}/><T7 s={40} w={600} c={like > .5 ? '#141413' : C7.text}>Like</T7></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: sub > .5 ? C7.clay : '#3a3833', borderRadius: 40, padding: '20px 44px', opacity: seg(t, c.worth, c.worth + .5), transform: `scale(${1 + .08 * Math.sin(sub * Math.PI)})`}}>
        <Mask name="bell" size={40} c="#fff"/><T7 s={40} w={600} c="#fff">Subscribe</T7></div>
    </div>
  </Cam3></Stage7>; };

export const V7FX = {x_effort: Effort};
