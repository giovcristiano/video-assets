// The board: one data-driven scene. Everything on screen is an element with a place and a cue (see h1/bk.py, B(...)).
// Times are a number (seconds into the scene), a cue name, or [cue name, offset]; they are resolved here, once, for every element.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA} from './lib.jsx';
import {SX, T, Mono, fadeUp, fadeIn, wipe, Stage, Cam3, Shot, Num, Face, Rule, Dial, Chapter, Brackets} from './sxkit.jsx';
import {Vehicle, Lineup, Profile, Catch, Tries, Engines} from './sxd1.jsx';
import {Blocks, Swarm, Tank, Poll, Clock, Bars, Ladder, Tape, Votes, Log, Webcast, WorldMap, MP} from './sxd2.jsx';
import {Logo, Photo, Comm, Sheet, Tag, Badge, Flag, Ic} from './sxd3.jsx';
import {KIND4} from './sxd4.jsx';
import {KIND5} from './sxd5.jsx';
import {KIND6} from './sxd6.jsx';
import {KINDZ} from './sxz.jsx';
import {KINDZ2} from './sxz2.jsx';
import SHOTS from './shots.json';
import {ED, EdChapter} from './ed.jsx';
const KINDE = Object.fromEntries(Object.entries(ED).map(([k, C]) => [k, p => <C t={p.t} c={p.cues} sd={p.sd} e={p}/>]));   // the editorial kinds resolve their own cue times

const COL = {blue: SX.blue, ice: SX.ice, red: SX.red, dim: SX.dim, sub: SX.sub, text: SX.text, amber: SX.amber, green: SX.green, flame: SX.flame, line: SX.line, white: '#fff'};
const col = (v, d) => v ? (COL[v] || v) : d;
export const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? (c[v[0]] ?? 0) + v[1] : (c[v] ?? 0);
const TK = new Set(['at', 'arms', 'lit', 'hold', 'lockAt', 'fillAt', 'growAt', 'clockAt', 'strike', 'capAt', 'on', 'off', 'until', 'swapAt', 'cutAt', 'hitAt', 'killAt', 'openAt', 'fixAt', 'dockAt', 'tipAt', 'goAt', 'flowAt', 'snapAt', 'hotAt', 'sepAt', 'okAt', 'moveAt', 'joinAt', 'outAt', 'onAt', 'litAt', 'final']);
const walk = (c, o, key) => {
  if (Array.isArray(o)) {
    if (key === 'keys' || key === 'head' || key === 'speed' || key === 'alt' || key === 'flips') return o.map(r => [A(c, r[0]), ...r.slice(1)]);
    if (key === 'go' || key === 'ats') return o.map(v => A(c, v));
    if (key === 'rows') return o.map(r => Array.isArray(r) ? [r[0], r[1], A(c, r[2]), r[3]] : walk(c, r));
    if (key === 'pts' || key === 'b' || key === 'head_' ) return o;
    return o.map(v => (v && typeof v === 'object') ? walk(c, v) : v);
  }
  if (o && typeof o === 'object') { const out = {}; for (const [k, v] of Object.entries(o)) out[k] = TK.has(k) ? (v == null ? v : A(c, v)) : (v && typeof v === 'object') ? walk(c, v, k) : v; return out; }
  return o;
};
// "plain [[accent]] plain" -> the accent in the film's blue
const rich = (s, ac = SX.blue) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p);

const KIND = {
  t: ({t, at, text, s = 44, w, c, f, up, ls, lh, wd, wipeIn, align, it}) => <div style={{width: wd, textAlign: align, ...(wipeIn ? wipe(t, at, .7) : fadeUp(t, at))}}><T s={s} w={w} c={col(c, /\[\[/.test(String(text)) ? '#a7a9ac' : SX.text)} f={f} up={up} ls={ls} lh={lh} it={it} style={{whiteSpace: wd ? 'normal' : 'pre'}}>{rich(text)}</T></div>,
  // a caption that carries information: ordinary text. (The letter-spaced monospace capitals of the first three passes are gone.)
  // a small label, the way spacex.com sets one: D-DIN capitals, widely tracked
  m: ({t, at, text, s = 24, c}) => <div style={fadeIn(t, at, .35)}><T s={Math.max(22, s)} w={700} up ls={Math.max(22, s) * .16} c={col(c, SX.sub)} style={{whiteSpace: 'pre'}}>{text}</T></div>,
  num: ({t, at, to, from, dur = 1.3, s = 300, unit = 'B', pre = '$', dec = 0, c, uc, f, sep}) => <Num t={t} at={at} land={at + dur} to={to} from={from} s={s} unit={unit} pre={pre} dec={dec} c={col(c, SX.text)} uc={uc && uc !== 'blue' ? col(uc, SX.unit) : SX.unit} f={f} sep={sep}/>,
  shot: ({t, at = 0, src, w, hl = [], cap, capAt, crop, top, tilt, dark}) => { const [iw, ih, dk] = SHOTS[src] || [1600, 900, 0];
    return <Shot t={t} at={at} src={src} iw={iw} ih={ih} w={w} dark={dark ?? !!dk} crop={crop} top={top} tilt={tilt} cap={cap} capAt={capAt} hl={hl.map(h => ({x: h.b[0], y: h.b[1], w: h.b[2], h: h.b[3], at: h.at, d: h.d}))}/>; },
  photo: p => <Photo {...p}/>, face: p => <Face {...p} c={col(p.c, SX.ice)}/>, rule: p => <Rule {...p} c={col(p.c, SX.blue)}/>, flag: p => <Flag {...p} c={col(p.c, SX.red)}/>,
  logo: ({t, at = 0, name, h = 96, label, word}) => t < at ? null : <div style={{display: 'flex', alignItems: 'center', gap: h * .3, ...fadeUp(t, at, .4, 14)}}><Logo name={name} h={h} word={word}/>{label && <T s={h * .34} c={SX.sub}>{label}</T>}</div>,
  icon: ({t, at = 0, name, size = 80, c}) => t < at ? null : <div style={fadeUp(t, at, .35, 12)}><Ic name={name} size={size} c={col(c, SX.text)}/></div>,
  veh: ({t, at = 0, kind, h = 400, c, flame = 0, rot = 0}) => t < at ? null : <div style={{...fadeIn(t, at, .5), transform: `rotate(${rot}deg)`}}><Vehicle kind={kind} h={h} c={col(c, '#fff')} flame={flame} t={t}/></div>,
  dial: p => <Dial {...p} k={p.frac ?? 0} c={col(p.c, SX.text)}/>,
  lineup: p => <Lineup {...p}/>, profile: p => <Profile {...p} c={col(p.c, '#fff')}/>, catch: p => <Catch {...p}/>, tries: p => <Tries {...p}/>, engines: p => <Engines {...p}/>,
  blocks: p => <Blocks {...p} c={col(p.c, SX.blue)}/>, swarm: p => <Swarm {...p} c={col(p.c, SX.blue)}/>, tank: p => <Tank {...p} c={col(p.c, SX.blue)}/>, poll: p => <Poll {...p}/>, clock: p => <Clock {...p} c={col(p.c, '#fff')}/>,
  bars: p => <Bars {...p}/>, ladder: p => <Ladder {...p}/>, tape: p => <Tape {...p}/>, votes: p => <Votes {...p}/>, log: p => <Log {...p}/>, webcast: p => <Webcast {...p}/>,
  comm: p => <Comm {...p}/>, sheet: p => <Sheet {...p}/>, tag: p => <Tag {...p}/>, badge: p => <Badge {...p}/>,
  ...KIND4, ...KIND5, ...KIND6, ...KINDZ, ...KINDZ2, ...KINDE,
};
const CAMS = [{z: [-40, 50], rx: [1.6, .4], ry: [-2, 1.2]}, {z: [20, 100], rx: [.8, 0], ry: [1.6, -1.2]}, {z: [50, -20], rx: [.4, 2], ry: [1.6, -1.6]}, {z: [-20, 70], rx: [2, .8], ry: [1.2, -2]}, {z: [0, 80], rx: [1.2, 0], ry: [-1.2, 1.6]}, {z: [-40, 30], rx: [.8, 1.6], ry: [-1.6, 2]}];
const mapProps = (c, m) => ({keys: m.keys.map(([a, x, y, z]) => [A(c, a), x, y, z]), states: m.states, allAt: m.allAt != null ? A(c, m.allAt) : undefined, allD: m.allD,
  hl: Object.fromEntries(Object.entries(m.hl || {}).map(([n, v]) => [n, typeof v === 'object' && !Array.isArray(v) ? {...v, at: A(c, v.at), c: col(v.c, undefined)} : {at: A(c, v)}])),
  pins: (m.pins || []).map(p => { const [x, y] = typeof p.p === 'string' ? MP[p.p] : p.p; return {...p, x, y, at: A(c, p.at), c: col(p.c, undefined)}; }),
  zones: (m.zones || []).map(z => { const [x, y] = typeof z.p === 'string' ? MP[z.p] : z.p; return {...z, x, y, at: A(c, z.at), c: col(z.c, undefined)}; }),
  routes: (m.routes || []).map(r => ({...r, from: typeof r.a === 'string' ? MP[r.a] : r.a, to: typeof r.b === 'string' ? MP[r.b] : r.b, at: A(c, r.at), c: col(r.c, undefined)}))});

// A real photograph (or a capture of a page) as the scene's backdrop: full frame or a rectangle, dimmed so the board stays readable, never still. What it shows and whose it is goes in a line at the foot.
const MASK = {l: 'linear-gradient(90deg, transparent 0%, #000 42%)', r: 'linear-gradient(270deg, transparent 0%, #000 42%)', t: 'linear-gradient(180deg, transparent 0%, #000 42%)', b: 'linear-gradient(0deg, transparent 0%, #000 42%)', tb: 'linear-gradient(180deg, transparent 0%, #000 20%, #000 80%, transparent 100%)', lr: 'linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%)'};
const Backdrop = ({t, dur, c, bg}) => { const at = A(c, bg.at ?? 0); if (t < at) return null; const fo = bg.out != null ? 1 - seg(t, A(c, bg.out), A(c, bg.out) + .5) : 1; const o = seg(t, at, at + (bg.fade ?? .9)) * fo; if (o <= 0) return null;
  const [x, y, w, h] = bg.rect || [0, 0, 1920, 1080]; const zm = bg.zoom || [1.1, 1.0]; const z = lerp(zm[0], zm[1], clamp((t - at) / Math.max(1, dur - at))); const mk = MASK[bg.mask]; const dx = bg.pan ? lerp(bg.pan[0], bg.pan[1], clamp(t / Math.max(1, dur))) : 0;
  return <><div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', opacity: o, WebkitMaskImage: mk, maskImage: mk}}>
      <Img src={staticFile(`a/${bg.dir || 'photos'}/${bg.src}.${bg.ext || 'jpg'}`)} style={{width: w, height: h, objectFit: 'cover', objectPosition: bg.pos || '50% 50%', transform: `translateX(${dx}px) scale(${z})`, filter: `brightness(${bg.b ?? .46}) saturate(${bg.sat ?? .92})`, display: 'block'}}/>
      {bg.shade !== false && <div style={{position: 'absolute', inset: 0, background: bg.shade || 'radial-gradient(ellipse 85% 80% at 50% 48%, rgba(5,8,12,0) 40%, rgba(5,8,12,.62) 100%)'}}/>}</div>
    {bg.cap && <div style={{position: 'absolute', ...(bg.capX != null ? {left: bg.capX + 14} : bg.capL ? {left: 34} : {right: 34}), bottom: bg.capY ?? 22, opacity: o, ...fadeIn(t, at + .5, .5)}}><T s={15} c={'rgba(255,255,255,.72)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)', whiteSpace: 'pre'}}>{bg.cap}</T></div>}</>; };

export const Board = ({t, dur, c, els = [], cam, seed = 0, light, map, src, limb, flat, bg, fit}) => { const cm = cam || CAMS[seed % CAMS.length];
  const fitS = fit ? {position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${fit[3]}px ${fit[4]}px`, transform: `translate(${fit[1]}px, ${fit[2]}px) scale(${fit[0]})`} : {position: 'absolute', left: 0, top: 0, width: 1920, height: 1080};
  return <Stage t={t} light={col(light, SX.blue)} k={map ? .03 : .06} limb={limb}>
    {bg && (Array.isArray(bg) ? bg : [bg]).filter(g => !g.over).map((g, i) => <Backdrop key={i} t={t} dur={dur} c={c} bg={g}/>)}
    {map && <WorldMap t={t} {...mapProps(c, map)}/>}
    {bg && (Array.isArray(bg) ? bg : [bg]).filter(g => g.over).map((g, i) => <Backdrop key={'o' + i} t={t} dur={dur} c={c} bg={g}/>)}
    <Cam3 t={t} dur={dur} {...(flat ? {} : cm)}>
      {els.map((e0, i) => { const K = KIND[e0.k]; if (!K || e0.k[0] !== 'z') return null; const e = walk(c, e0); const out = e0.out != null ? 1 - seg(t, A(c, e0.out), A(c, e0.out) + .3) : 1; if (out <= 0) return null;
        return <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: out}}><K t={t} cues={c} sd={dur} {...e}/></div>; })}
      <div style={fitS}>{els.map((e0, i) => { const K = KIND[e0.k]; if (!K || e0.k[0] === 'z') return null; const e = walk(c, e0); const out = e0.out != null ? 1 - seg(t, A(c, e0.out), A(c, e0.out) + .3) : 1; if (out <= 0) return null; const body = <K t={t} cues={c} {...e}/>;
        const tf = [e.rot ? `rotate(${e.rot}deg)` : '', e.sc ? `scale(${e.sc})` : ''].join(' ').trim() || undefined;
        return e.cx ? <div key={i} style={{position: 'absolute', left: 0, top: e.y || 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: out, transform: tf}}>{body}</div>
          : <div key={i} style={{position: 'absolute', left: e.x || 0, top: e.y || 0, opacity: out, transform: tf, transformOrigin: '0 0'}}>{body}</div>; })}</div>
    </Cam3>
    {src && <div style={{position: 'absolute', left: 60, bottom: 30, ...fadeIn(t, .6, .5)}}><T s={15} c={'#666b72'}>{src}</T></div>}
  </Stage>; };
const Black = () => <AbsoluteFill style={{background: '#000'}}/>;
const Chap = ({t, ...p}) => <Stage t={t} k={.04}><EdChapter t={t} {...p}/></Stage>;
export const SXT = {t: Board, sx_chapter: Chap, sx_black: Black};
