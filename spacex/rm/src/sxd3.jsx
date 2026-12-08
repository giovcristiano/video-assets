// SpaceX devices 3: real photographs, company marks (real files only), radio-loop transcripts, the spreadsheet, tags, badges, documents.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import {SX, T, Mono, fadeIn, fadeUp, wipe, Brackets, Face} from './sxkit.jsx';
import LOGOS from './logos.json';

import BOX from './svgbox.json';
// an icon file shown through a mask. `crop` shows only the drawing itself (a wide wordmark stored in a square file comes out at its real size); size = its height
export const Ic = ({name, size = 40, w, c = SX.text, style, crop}) => { const B = BOX[name];
  if (crop && B) { const k = size / B[3]; return <div style={{width: B[2] * k, height: size, background: c, WebkitMaskImage: `url(${staticFile(`svg/${name}.svg`)})`, WebkitMaskSize: `${B[4] * k}px ${B[5] * k}px`, WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: `${-B[0] * k}px ${-B[1] * k}px`, flexShrink: 0, ...style}}/>; }
  return <div style={{width: w || size, height: size, background: c, WebkitMaskImage: `url(${staticFile(`svg/${name}.svg`)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flexShrink: 0, ...style}}/>; };
// a company's real mark on a tile: its own site header as captured, or the pack's symbol with the name beside it
export const Logo = ({name, h = 96, word = true, shadow = true}) => { const L = LOGOS[name]; const box = {height: h, boxSizing: 'border-box', display: 'inline-flex', verticalAlign: 'top', alignItems: 'center', justifyContent: 'center', boxShadow: shadow ? '0 18px 44px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.18)' : '0 0 0 1px rgba(255,255,255,.18)', flexShrink: 0};
  if (!L) return <div style={{...box, padding: `0 ${h * .3}px`, background: '#fff'}}><T s={h * .36} w={700} c={SX.ink} up={!/[A-Z]/.test(name)} ls={h * .03} style={{whiteSpace: 'nowrap'}}>{name}</T></div>;
  if (L.kind === 'png') { let ih = h * (L.f || .62), iw = ih * L.w / L.h; if (L.max && iw > h * L.max) { iw = h * L.max; ih = iw * L.h / L.w; }
    return <div style={{...box, padding: `0 ${h * (L.pad ?? .22)}px`, background: L.bg}}><Img src={staticFile(`a/logos/${name}.png`)} style={{height: ih, width: iw, display: 'block'}}/></div>; }
  const g = h * (L.f || .56); const wide = !L.word; const B = BOX[L.file]; const ar = B ? B[2] / B[3] : 1;
  return <div style={{...box, minWidth: h, padding: `0 ${h * (L.word && word ? .28 : .22)}px`, gap: h * .15, background: L.bg || '#ffffff'}}>
    <Ic name={L.file} size={wide && ar > 2.2 ? Math.min(g, h * 3.4 / ar) : g} crop c={L.c}/>{L.word && word && <T s={h * .36} w={700} c={L.bg ? SX.text : SX.ink} style={{whiteSpace: 'nowrap'}}>{L.word}</T>}</div>; };

// a real photograph; the credit (author, licence) is logged in h1/photos.json and shown under it
export const Photo = ({t, at = 0, src, w = 900, h = 600, credit, cap, capS = 28, zoom = [1.08, 1.0], pos = '50% 50%', ext = 'jpg', fit = 'cover', credW, brackets, tilt = 0}) => { if (t < at) return null;
  const k = eo5(seg(t, at, at + .55)); const z = lerp(zoom[0], zoom[1], clamp((t - at) / 9));
  return <div style={{width: w, opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 40}px) rotate(${tilt}deg)`}}>
    <div style={{width: w, height: h, position: 'relative'}}><div style={{width: w, height: h, overflow: 'hidden', background: '#0b0f15', boxShadow: '0 50px 120px rgba(0,0,0,.8), 0 0 0 1px rgba(255,255,255,.16)'}}>
      <Img src={staticFile(`a/photos/${src}.${ext}`)} style={{width: w, height: h, objectFit: fit, objectPosition: pos, transform: `scale(${z})`, display: 'block'}}/></div>{(cap || credit) && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '26px 12px 7px', background: 'linear-gradient(0deg, rgba(0,0,0,.72), rgba(0,0,0,0))', ...fadeIn(t, at + .35)}}><T s={15} c={'rgba(255,255,255,.82)'} lh={1.25}>{[cap, credit].filter(Boolean).join(' · ')}</T></div>}</div>
  </div>; };

// radio-loop transcript: verified words set the way a mission's voice loop is logged. lines: [{who, text, at, c}] ; src = where the words are on record
// (fourth pass) a quote is set as a quote: no recording light, no level meter, no capitals. Proper nouns are put back after lower-casing the old all-caps labels.
const PN = [['spacex', 'SpaceX'], ['reuters', 'Reuters'], ['elon musk', 'Elon Musk'], ['dan huot', 'Dan Huot'], ['houston', 'Houston'], ['don pettit', 'Don Pettit'], ['jim bridenstine', 'Jim Bridenstine'], ['nasa', 'NASA'], ['september', 'September'], ['june', 'June'], ['america', 'America'], ['us crew', 'US crew']];
export const sc = v => { let x = String(v || ''); if (x !== x.toUpperCase()) return x; x = x.toLowerCase(); PN.forEach(([a, b]) => { x = x.split(a).join(b); }); return x.charAt(0).toUpperCase() + x.slice(1); };
export const Comm = ({t, at = 0, lines, w = 1100, s = 50, title, src, typed = true}) => { if (t < at) return null;
  return <div style={{width: w, ...fadeIn(t, at, .35)}}>
    {title && <div style={{marginBottom: s * .42, display: 'flex', alignItems: 'center', gap: 18}}><div style={{width: 54, height: 5, background: SX.blue}}/><T s={Math.max(28, s * .46)} c={SX.sub} w={500}>{sc(title)}</T></div>}
    {lines.map((l, i) => { if (t < l.at) return null; const n = typed ? Math.floor(clamp((t - l.at) / Math.max(.6, l.text.length * .028)) * l.text.length) : l.text.length; const k = eo5(seg(t, l.at, l.at + .3));
      return <div key={i} style={{marginTop: i ? s * .5 : 0, opacity: clamp(k * 2)}}>
        {l.who && sc(l.who) !== sc(title) && <T s={Math.max(26, s * .42)} w={700} c={l.c === 'red' ? SX.red : SX.blue} style={{marginBottom: s * .12}}>{sc(l.who)}</T>}
        <T s={s * 1.08} lh={1.2} c={'#fff'} w={500}>{l.q === false ? '' : '“'}{l.text.slice(0, n)}{n >= l.text.length && l.q !== false ? '”' : ''}</T></div>; })}
    {src && <div style={{marginTop: s * .5, ...fadeIn(t, lines[lines.length - 1].at + 1, .4)}}><T s={16} c={SX.dim}>{src}</T></div>}</div>; };

// spreadsheet: cells fill in as the narrator gets to them. rows: [[a, b, at, hi]]
export const Sheet = ({t, at = 0, rows, w = 980, s = 34, title = 'rocket.xls', cols = ['A', 'B'], hd}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .45)); const cw = [w * .62, w * .38 - 60];
  return <div style={{width: w, background: '#f4f6f8', boxShadow: '0 50px 120px rgba(0,0,0,.75)', opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 30}px)`}}>
    <div style={{height: s * 1.3, background: '#1f7244', display: 'flex', alignItems: 'center', padding: `0 ${s * .5}px`}}><T s={s * .56} c="#fff" w={700}>{title}</T></div>
    <div style={{display: 'flex', background: '#e3e7eb', borderBottom: '1px solid #c5ccd3'}}><div style={{width: 60}}/>{cols.map((cn, i) => <div key={i} style={{width: cw[i], textAlign: 'center', padding: `${s * .12}px 0`, borderLeft: '1px solid #c5ccd3'}}><T s={s * .5} c="#5a6672">{cn}</T></div>)}</div>
    {(hd ? [[hd[0], hd[1], at, 'head']] : []).concat(rows).map((r, i) => { const on = t >= r[2]; const n = on ? Math.floor(clamp((t - r[2]) / .5) * String(r[1]).length) : 0; const active = on && t < r[2] + .9;
      return <div key={i} style={{display: 'flex', borderBottom: '1px solid #d3d9df', background: r[3] === 'hi' && on ? '#fff7d6' : '#fff'}}><div style={{width: 60, background: '#e3e7eb', textAlign: 'center', padding: `${s * .26}px 0`}}><T s={s * .5} c="#5a6672">{i + 1}</T></div>
        <div style={{width: cw[0], padding: `${s * .26}px ${s * .4}px`, borderLeft: '1px solid #d3d9df', boxSizing: 'border-box'}}><T s={s * .78} c={SX.ink} w={r[3] === 'head' ? 700 : 400} style={{opacity: on ? 1 : 0}}>{r[0]}</T></div>
        <div style={{width: cw[1], padding: `${s * .26}px ${s * .4}px`, borderLeft: '1px solid #d3d9df', boxSizing: 'border-box', outline: active ? '3px solid #1f7244' : 'none', outlineOffset: -3}}><T s={s * .78} c={SX.ink} w={700} f="m" style={{textAlign: 'right'}}>{String(r[1]).slice(0, n)}</T></div></div>; })}</div>; };

// price tag on a string
export const Tag = ({t, at = 0, label, price, sub, w = 420, s = 1, c, strike}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .45));   // a figure the way SpaceX's vehicle pages set one: a rule, a label, the value, a line under it. No paper, no string.
  return <div style={{width: w * s, opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 26}px)`}}><div style={{height: 3, background: '#fff', width: `${k * 100}%`, marginBottom: 20 * s}}/>
    {label && <T s={25 * s} up ls={3.6 * s} w={700} c={SX.sub}>{label}</T>}<T s={132 * s} w={700} f="c" c="#fff" lh={1.06} style={{textDecoration: strike && t >= strike ? 'line-through' : 'none', textDecorationColor: SX.red}}>{price}</T>{sub && <T s={30 * s} c={SX.sub} style={{marginTop: 2 * s}}>{sub}</T>}</div>; };

// employee badge on a lanyard clip: a real photograph (supplied) or initials
export const Badge = ({t, at = 0, name, role, no, ini, photo, w = 330, pos, note}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const sw = Math.sin((t - at) * 2.5) * Math.exp(-(t - at) * 1.1) * 5;
  return <div style={{width: w, transformOrigin: '50% -30px', transform: `rotate(${sw}deg) translateY(${(1 - k) * -40}px)`, opacity: clamp(k * 2)}}>
    <div style={{width: 46, height: 30, border: `3px solid ${SX.sub}`, borderBottom: 'none', borderRadius: '10px 10px 0 0', margin: '0 auto'}}/>
    <div style={{background: '#f4f6f8', padding: 20, boxShadow: '0 30px 70px rgba(0,0,0,.6)'}}>
      {photo && <div style={{width: w - 40, height: (w - 40) * 1.0, background: '#cfd6de', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: w - 40, height: w - 40, objectFit: 'cover', objectPosition: pos || '50% 25%'}}/></div>}
      {photo ? <T s={w * .1} w={700} up ls={2} c={SX.ink} style={{marginTop: 16}}>{name}</T> : <div style={{borderLeft: `5px solid ${SX.blue}`, paddingLeft: 16, margin: '14px 0 6px'}}>{String(name || '').split(' ').map((x, i) => <T key={i} s={Math.min(w * .17, (w - 80) / (x.length * .62))} w={700} up ls={2} lh={1.06} c={SX.ink}>{x}</T>)}</div>}
      <T s={w * (photo ? .066 : .072)} c="#5c6470" style={{marginTop: photo ? 4 : 12, minHeight: w * (photo ? .16 : .1)}}>{role}</T>
      {note && <div style={{fontFamily: 'DDIN', fontSize: 14, letterSpacing: 1.2, color: '#8a8c8f', textTransform: 'uppercase', marginTop: -2}}>{note}</div>}
      {no && <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '2px solid #cfd6de', marginTop: 10, paddingTop: 10}}><T s={w * .05} up ls={3} c="#5c6470" w={700}>Employee</T><T s={w * .12} w={700} f="m" c={SX.ink}>{no}</T></div>}</div></div>; };

// a stamped flag: GO / NO-GO / HOLD / DENIED, set square like a console light
// (fourth pass, after "all the stamps are AI slop") a status is no longer a stamp. It is an event marker, as on SpaceX's webcast timeline:
// a ring that fills when the event is reached (or carries a cross when it failed), and its name in the site's own tracked capitals.
export const Flag = ({t, at = 0, text, c = SX.red, s = 44}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .35)); const fail = c === SX.red; if (c === SX.green) c = '#fff'; const d = Math.max(30, s * .8) * 1.0;
  return <div style={{display: 'inline-flex', alignItems: 'center', gap: s * .36, opacity: clamp(k * 2)}}>
    <svg width={d} height={d} viewBox="0 0 28 28" style={{transform: `scale(${lerp(1.9, 1, k)})`, flexShrink: 0, overflow: 'visible'}}><circle cx={14} cy={14} r={11.5} fill="none" stroke={c} strokeWidth={3}/>
      {fail ? <path d="M9,9 L19,19 M19,9 L9,19" stroke={c} strokeWidth={3} strokeLinecap="round"/> : <circle cx={14} cy={14} r={6.5 * eo5(seg(t, at + .1, at + .4))} fill={c}/>}</svg>
    <div style={{clipPath: `inset(-10% ${(1 - eo5(seg(t, at + .08, at + .5))) * 100}% -10% 0)`}}><T s={Math.max(30, s * .8)} w={700} up ls={Math.max(30, s * .8) * .11} c={'#fff'} style={{whiteSpace: 'nowrap'}}>{text}</T></div></div>; };
