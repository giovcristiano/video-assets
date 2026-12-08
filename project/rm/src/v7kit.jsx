// v7 kit: real material + Claude's own interface as the design language. No glow, no particles, no invented pictures.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {K, Tx, Mask, Clip, P, abs} from './v6kit.jsx';

export const C7 = {bg: '#0b0a09', panel: '#262624', panel2: '#30302e', line: '#45433e', text: '#f4f2ea', sub: '#bdbaae', dim: '#8d8a80', clay: '#d97757', user: '#141413', green: '#62c88d', red: '#e5594d', blue: '#74a7ee'};
const T7 = ({children, s = 40, w = 500, c = C7.text, f = 'Inter', it, ls, lh = 1.25, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, fontStyle: it ? 'italic' : 'normal', letterSpacing: ls ?? (f === 'Inter' ? -s * .012 : -s * .008), lineHeight: lh, fontFeatureSettings: '"tnum" 1, "cv11" 1', ...style}}>{children}</div>;
export {T7};
export const fadeUp = (t, at, d = .45, dy = 22) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
export const fadeIn = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});

// clean dark stage with one soft light
export const Stage7 = ({t = 0, children, light = C7.clay, k = .055, cx = 50, cy = 42, bg = C7.bg}) => <AbsoluteFill style={{background: bg}}>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at ${cx + Math.sin(t * .11) * 4}% ${cy + Math.cos(t * .09) * 3}%, ${hexA(light, k)} 0%, transparent 70%)`}}/>{children}</AbsoluteFill>;

// camera that never stops: perspective tilt and dolly, linear over the scene
export const Cam3 = ({t, dur, rx = [0, 0], ry = [0, 0], z = [0, 0], x = [0, 0], y = [0, 0], s = [1, 1], persp = 2400, origin = '50% 50%', children, style}) => { const k = clamp(t / Math.max(.01, dur)); const L = a => lerp(a[0], a[1], k);
  return <AbsoluteFill style={{perspective: persp, perspectiveOrigin: origin, ...style}}><AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `translate3d(${L(x)}px, ${L(y)}px, ${L(z)}px) rotateX(${L(rx)}deg) rotateY(${L(ry)}deg) scale(${L(s)})`, transformOrigin: origin}}>{children}</AbsoluteFill></AbsoluteFill>; };

// a real capture (page, post, paper) as a card, with marker highlights given in the image's own pixels
export const Shot = ({src, iw, ih, w, t = 0, hl = [], radius = 14, dark, cap, capAt = 0, style, ext = 'png', crop, bare}) => { const h = w * ih / iw, sc = w / iw; const vh = crop ? crop * sc : h;
  return <div style={{width: w, ...style}}>
    <div style={{width: w, height: vh, position: 'relative', borderRadius: bare ? 0 : radius, overflow: 'hidden', boxShadow: bare ? 'none' : '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.09)'}}>
      <Img src={staticFile(`a/shots/${src}.${ext}`)} style={{width: w, height: h, display: 'block'}}/>
      {hl.map((q, i) => { const k = eo(seg(t, q.at, q.at + (q.d || .45)));
        return k > 0 ? <div key={i} style={{position: 'absolute', left: q.x * sc - 5, top: q.y * sc - 3, width: (q.w * sc + 10) * k, height: q.h * sc + 6, background: q.c || (dark ? 'rgba(217,119,87,.62)' : 'rgba(255,190,50,.6)'), mixBlendMode: dark ? 'screen' : 'multiply', borderRadius: 5}}/> : null; })}
    </div>
    {cap && <div style={{marginTop: 20, ...fadeIn(t, capAt)}}><T7 s={25} c={C7.dim} w={500}>{cap}</T7></div>}
  </div>; };

// a real photo in a frame, colour, drifting
export const Photo = ({src, w, h, t = 0, pos = '50% 50%', from = 1.04, to = 1.14, dur = 8, radius = 16, cap, capAt = 0, style, round, dx = 0}) => <div style={{width: w, ...style}}>
  <div style={{width: w, height: h, borderRadius: round ? '50%' : radius, overflow: 'hidden', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.1)'}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${lerp(from, to, clamp(t / dur))}) translateX(${dx * clamp(t / dur)}px)`}}/></div>
  {cap && <div style={{marginTop: 18, ...fadeIn(t, capAt)}}><T7 s={24} c={C7.dim}>{cap}</T7></div>}
</div>;

// number: $965B, the unit letter in clay, same font and size
export const Num = ({t, at, land, from = 0, to, dec = 0, pre = '$', unit = 'B', s = 300, c = C7.text, uc = C7.clay, style, sep = true}) => {
  if (t < at) return null; const k = eo(seg(t, at, land)); const v = lerp(from, to, k); const done = t >= land;
  const txt = dec ? v.toFixed(dec) : sep ? Math.round(v).toLocaleString('en-US') : String(Math.round(v));
  return <div style={{fontFamily: 'Inter', fontWeight: 740, fontSize: s, letterSpacing: -s * .034, lineHeight: 1, color: c, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap', textShadow: '0 10px 60px rgba(0,0,0,.6)',
    transform: `scale(${done ? lerp(1.035, 1, eo5(seg(t, land, land + .35))) : 1})`, ...style}}>{pre}{txt}<span style={{color: uc}}>{unit}</span></div>; };

// name + role, bottom-left style
export const Lower = ({t, at = 0, name, role, w, style, s = 66}) => <div style={{...style}}>
  <div style={{width: 64 * eo5(seg(t, at, at + .4)), height: 4, background: C7.clay, marginBottom: 18}}/>
  <div style={fadeUp(t, at + .05)}><T7 s={s} f="SSerif" w={500} lh={1.05} c={C7.text} style={{textShadow: '0 4px 30px rgba(0,0,0,.7)'}}>{name}</T7></div>
  {role && <div style={{marginTop: s * .16, ...fadeUp(t, at + .25)}}><T7 s={s * .46} c={C7.sub} w={450} style={{textShadow: '0 2px 20px rgba(0,0,0,.8)'}}>{role}</T7></div>}</div>;

// small quiet label
export const Label = ({t, at = 0, children, s = 28, c = C7.sub, w = 500, style}) => <div style={{...fadeUp(t, at, .4, 12), ...style}}><T7 s={s} c={c} w={w} style={{whiteSpace: 'nowrap'}}>{children}</T7></div>;

// ---------------------------------------------------------------- Claude's interface
export const Spark = ({size = 60, c = C7.clay, rot = 0, style}) => <Mask name="claude" size={size} c={c} style={{transform: `rotate(${rot}deg)`, ...style}}/>;
// app window
export const Win = ({w = 1500, h = 820, children, style, title}) => <div style={{width: w, height: h, background: C7.panel, borderRadius: 22, boxShadow: '0 60px 140px rgba(0,0,0,.72), 0 0 0 1px rgba(255,255,255,.08)', overflow: 'hidden', position: 'relative', ...style}}>
  {title && <div style={{height: 64, borderBottom: `1px solid ${C7.line}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 26px'}}><Spark size={28}/><T7 s={26} c={C7.sub} w={500}>{title}</T7></div>}{children}</div>;
// prompt box, types and sends
export const Prompt = ({t, w = 1180, text = '', a = .5, b = 2.4, send = 99, ph = 'How can I help you today?', s = 40, style}) => { const n = Math.floor(clamp((t - a) / (b - a)) * text.length); const sent = t >= send;
  return <div style={{width: w, minHeight: s * 4.3, background: C7.panel2, border: `1.5px solid ${C7.line}`, borderRadius: 28, padding: `${s * .85}px ${s * .95}px`, boxShadow: '0 30px 90px rgba(0,0,0,.55)', position: 'relative', ...style}}>
    <div style={{fontFamily: 'Inter', fontWeight: 450, fontSize: s, color: n && !sent ? C7.text : C7.dim, whiteSpace: 'nowrap', letterSpacing: -s * .01}}>{n && !sent ? text.slice(0, n) : ph}
      {t > a - .3 && !sent && <span style={{display: 'inline-block', width: 3, height: s * 1.1, background: C7.clay, marginLeft: 4, verticalAlign: -s * .2, opacity: Math.floor(t * 2.6) % 2 ? .15 : 1}}/>}</div>
    <div style={{position: 'absolute', right: s * .7, bottom: s * .6, width: s * 1.5, height: s * 1.5, borderRadius: s * .36, background: n > 2 && !sent ? C7.clay : '#55514a', display: 'flex', alignItems: 'center', justifyContent: 'center',
      transform: `scale(${t > send && t < send + .15 ? .84 : 1})`}}><Mask name="arrow-up" size={s * .85} c="#fff"/></div></div>; };
export const UserMsg = ({t, at = 0, children, s = 36, style}) => <div style={{alignSelf: 'flex-end', background: C7.user, borderRadius: 20, padding: `${s * .5}px ${s * .75}px`, ...fadeUp(t, at, .35, 16), ...style}}><T7 s={s} w={450}>{children}</T7></div>;
// Claude's answer: serif, streams in word by word from `at` to `end`
export const Reply = ({t, at = 0, end, text, s = 46, w = 1100, c = C7.text, hl = [], style, spark = true}) => { const words = text.split(' '); const n = Math.ceil(clamp((t - at) / Math.max(.2, (end ?? at + words.length * .12) - at)) * words.length);
  return <div style={{width: w, ...style}}>
    <div style={{fontFamily: 'SSerif', fontWeight: 440, fontSize: s, lineHeight: 1.42, color: c, letterSpacing: -s * .006}}>{words.slice(0, n).map((x, i) => { const h = hl.find(q => i >= q.a && i <= q.b && t >= q.at);
      return <span key={i} style={h ? {background: `linear-gradient(transparent 62%, ${hexA(h.c || C7.clay, .55)} 62%)`} : undefined}>{x}{' '}</span>; })}</div>
    {spark && t >= at && <div style={{marginTop: s * .5}}><Spark size={s * .95} rot={n < words.length ? t * 160 : 0}/></div>}</div>; };
// grey system line in a chat: "X left the chat"
export const Sys = ({t, at, children, s = 30, icon = 'door-open'}) => <div style={{display: 'flex', alignItems: 'center', gap: 14, alignSelf: 'center', ...fadeUp(t, at, .35, 14)}}><Mask name={icon} size={s * 1.05} c={C7.dim}/><T7 s={s} c={C7.sub} w={450}>{children}</T7></div>;
// settings row with a switch
export const Toggle = ({t, at = 0, on = 99, label, sub, s = 38, w = 1000}) => { const k = eo5(seg(t, on, on + .25));
  return <div style={{width: w, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `${s * .62}px 0`, borderBottom: `1px solid ${C7.line}`, ...fadeUp(t, at, .35, 14)}}>
    <div><T7 s={s} w={520}>{label}</T7>{sub && <T7 s={s * .66} c={C7.dim} style={{marginTop: 6}}>{sub}</T7>}</div>
    <div style={{width: s * 2.1, height: s * 1.16, borderRadius: s, background: k > .5 ? C7.clay : '#55514a', position: 'relative', flexShrink: 0}}><div style={{position: 'absolute', top: s * .11, left: lerp(s * .11, s * 1.05, k), width: s * .94, height: s * .94, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.4)'}}/></div></div>; };
// circular profile photo
export const Avatar = ({src, size = 200, pos = '50% 30%', ring = C7.line, style}) => <div style={{width: size, height: size, borderRadius: '50%', overflow: 'hidden', boxShadow: `0 0 0 3px ${ring}, 0 30px 70px rgba(0,0,0,.6)`, flexShrink: 0, ...style}}><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/></div>;
// "Thinking" line
export const Thinking = ({t, at = 0, label = 'Thinking', s = 44}) => t < at ? null : <div style={{display: 'flex', alignItems: 'center', gap: s * .45, ...fadeIn(t, at, .3)}}><Spark size={s * 1.25} rot={t * 150} style={{transform: `rotate(${t * 150}deg) scale(${1 + .08 * Math.sin(t * 9)})`}}/>
  <T7 s={s} f="SSerif" c={C7.sub} it>{label}{'.'.repeat(1 + Math.floor((t - at) * 2.5) % 3)}</T7></div>;
// memory toast
export const Toast = ({t, at, children, icon = 'bookmark', s = 34}) => t < at ? null : <div style={{display: 'flex', alignItems: 'center', gap: s * .45, background: C7.panel2, border: `1.5px solid ${C7.line}`, borderRadius: s * .5, padding: `${s * .5}px ${s * .8}px`, boxShadow: '0 30px 80px rgba(0,0,0,.6)', ...fadeUp(t, at, .35, 26)}}>
  <Mask name={icon} size={s * 1.05} c={C7.clay}/><T7 s={s} w={500}>{children}</T7></div>;

// layout helpers shared by the parts
export const Mid = ({children, style}) => <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', ...style}}>{children}</AbsoluteFill>;
// full-frame real photo or clip, slow push, darkened towards the bottom
export const Full = ({src, vid, t, dur, from = 1.03, to = 1.12, pos = '50% 50%', dim = .25, vfrom = 0}) => <AbsoluteFill style={{background: '#000'}}>
  <AbsoluteFill style={{transform: `scale(${lerp(from, to, clamp(t / dur))})`}}>{vid ? <Clip src={`a/video/${vid}.mp4`} from={vfrom}/> : <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/>}</AbsoluteFill>
  <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dim * .5}) 0%, rgba(0,0,0,${dim * .3}) 50%, rgba(0,0,0,${Math.min(.85, dim + .45)}) 100%)`}}/></AbsoluteFill>;
// switch row whose state is given directly (k: 0 off .. 1 on), so it can also be turned off
export const Row = ({t, at = 0, label, sub, subc, k = 0, s = 40, w = 900, last}) => <div style={{width: w, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `${s * .66}px 0`, borderBottom: last ? 'none' : `1px solid ${C7.line}`, ...fadeUp(t, at, .35, 14)}}>
  <div><T7 s={s} w={520}>{label}</T7>{sub && <T7 s={s * .62} c={subc || C7.dim} style={{marginTop: 6}}>{sub}</T7>}</div>
  <div style={{width: s * 2.1, height: s * 1.16, borderRadius: s, background: k > .5 ? C7.clay : '#55514a', position: 'relative', flexShrink: 0}}><div style={{position: 'absolute', top: s * .11, left: lerp(s * .11, s * 1.05, k), width: s * .94, height: s * .94, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.4)'}}/></div></div>;
// month grid with marked days: marks = {11: {at, c, fill}}; first = weekday index of the 1st (0 = Monday)
export const Cal = ({t, title, days = 30, first = 0, marks = {}, w = 760}) => { const cw = w / 7, ch = cw * .76; const rows = Math.ceil((first + days) / 7);
  return <div style={{width: w}}>
    <T7 s={w * .068} f="SSerif" w={500}>{title}</T7>
    <div style={{display: 'flex', marginTop: w * .03}}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <div key={d} style={{width: cw}}><T7 s={w * .028} c={C7.dim} style={{textAlign: 'center'}}>{d}</T7></div>)}</div>
    <div style={{display: 'flex', flexWrap: 'wrap', marginTop: w * .012}}>{Array.from({length: rows * 7}, (_, i) => { const day = i - first + 1; const m = marks[day]; const k = m ? eo5(seg(t, m.at, m.at + .3)) : 0; const col = (m && m.c) || C7.clay; const kr = m && m.ring != null ? eo5(seg(t, m.ring, m.ring + .3)) : 0;   // ring: time an outline appears, before (or without) the fill
      return <div key={i} style={{width: cw, height: ch, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        {day >= 1 && day <= days && <>
          {m && kr > 0 && k < 1 && <div style={{position: 'absolute', width: ch * .84, height: ch * .84, borderRadius: '50%', border: `${Math.max(2, w * .004)}px solid ${hexA(col, kr)}`, transform: `scale(${lerp(1.5, 1, kr)})`}}/>}
          {m && k > 0 && <div style={{position: 'absolute', width: ch * .84, height: ch * .84, borderRadius: '50%', background: m.fill ? hexA(col, k) : 'transparent', border: `${Math.max(2, w * .004)}px solid ${hexA(col, k)}`, transform: `scale(${lerp(1.5, 1, k)})`}}/>}
          <T7 s={w * .044} w={m && k > .5 ? 650 : 450} c={m && m.fill && k > .5 ? (m.tc || '#fff') : C7.text} style={{position: 'relative', opacity: m ? 1 : .7}}>{day}</T7></>}
      </div>; })}</div></div>; };

// ---------------------------------------------------------------- shared by the later parts
export const Chip = ({children, c = C7.text, bg = '#3a3833', s = 30, style}) => <div style={{background: bg, borderRadius: s * .5, padding: `${s * .3}px ${s * .75}px`, whiteSpace: 'nowrap', display: 'inline-flex', ...style}}><T7 s={s} c={c} w={540}>{children}</T7></div>;
export const Card = ({w, h, children, style, hot}) => <div style={{width: w, height: h, background: C7.panel, borderRadius: 22, boxShadow: `0 40px 100px rgba(0,0,0,.6), 0 0 0 ${hot ? 3 : 1}px ${hot || 'rgba(255,255,255,.08)'}`, padding: '38px 44px', boxSizing: 'border-box', ...style}}>{children}</div>;
export const Sw = ({k, s = 40}) => <div style={{width: s * 2.1, height: s * 1.16, borderRadius: s, background: k > .5 ? C7.clay : '#55514a', position: 'relative', flexShrink: 0}}><div style={{position: 'absolute', top: s * .11, left: lerp(s * .11, s * 1.05, k), width: s * .94, height: s * .94, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.4)'}}/></div>;
export const AppIcon = ({name, size = 76, bg = '#3a3833', c = C7.text}) => <div style={{width: size, height: size, borderRadius: size * .24, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Mask name={name} size={size * .62} c={c}/></div>;
// icon, name, status line, and a switch (or anything else) on the right
export const AccessRow = ({t, at = -1, icon, ibg, ic, name, sub, subc, k, s = 44, last, right}) => <div style={{display: 'flex', alignItems: 'center', gap: s * .6, padding: `${s * .55}px 0`, borderBottom: last ? 'none' : `1px solid ${C7.line}`, ...fadeUp(t, at, .35, 14)}}>
  <AppIcon name={icon} bg={ibg} c={ic} size={s * 1.7}/>
  <div style={{flex: 1}}><T7 s={s} w={560}>{name}</T7>{sub && <T7 s={s * .6} c={subc || C7.dim} style={{marginTop: 4}}>{sub}</T7>}</div>{right || <Sw k={k} s={s}/>}</div>;
// big figure in the house style: digits in white, the unit in clay
export const Big = ({v, s = 220, unit = 'B', pre = '$', c = C7.text, uc = C7.clay, style}) => <div style={{fontFamily: 'Inter', fontWeight: 740, fontSize: s, letterSpacing: -s * .034, lineHeight: 1, color: c, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap', textShadow: '0 10px 60px rgba(0,0,0,.6)', ...style}}>{pre}{v}<span style={{color: uc}}>{unit}</span></div>;
export const Clock = ({m, s = 170, c = C7.text}) => <Big v={`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`} pre="" unit=" PM" s={s} c={c}/>;
