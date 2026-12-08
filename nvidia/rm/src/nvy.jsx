// Devices built for single scenes of the Nvidia film (third pass, after "the same table over and over").
// Each one is shaped by what its scene says: an index swap, a price tag, a delivery label, a registry form...
// Company marks are real files: the icon pack in public/svg (Simple Icons) or the header of the company's own site (public/a/logos).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import {NV, T, Mono, fadeUp, fadeIn} from './nvkit.jsx';
import LOGOS from './logos.json';

const COL = {green: NV.green, red: NV.red, dim: NV.dim, sub: NV.sub, text: NV.text, amber: NV.amber, blue: NV.blue, line: NV.line, panel: NV.panel2};
const col = (v, d = NV.green) => v ? (COL[v] || v) : d;
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? (c[v[0]] ?? 0) + v[1] : (c[v] ?? 0);
const rich = (s, ac = NV.green) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p);
const SH = '0 40px 100px rgba(0,0,0,.62)';
const INK = '#16170f', PAPER = '#f4f1e6';
const pop = (t, at, d = .42, dy = 26) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `translateY(${(1 - k) * dy}px) scale(${lerp(.965, 1, k)})`}; };

// an icon from the pack, tinted
export const Ic = ({name, size = 40, w, c = NV.text, style}) => <div style={{width: w || size, height: size, background: c, WebkitMaskImage: `url(${staticFile(`svg/${name}.svg`)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flexShrink: 0, ...style}}/>;
export const Pill = ({children, c = NV.amber, s = 20, fill}) => <div style={{display: 'inline-block', border: `1.5px solid ${c}`, background: fill ? c : hexA(c.startsWith('#') ? c : NV.amber, .1), borderRadius: 999, padding: `${s * .22}px ${s * .7}px`}}><Mono s={s} w={700} c={fill ? '#0b0d0b' : c} ls={s * .08}>{children}</Mono></div>;

// a company's real mark on a tile: its own site header as captured, or the pack's symbol with the name beside it
export const Logo = ({name, h = 96, word = true, shadow = true}) => { const L = LOGOS[name]; const box = {height: h, borderRadius: h * .2, boxSizing: 'border-box', display: 'inline-flex', verticalAlign: 'top', alignItems: 'center', justifyContent: 'center', boxShadow: shadow ? '0 18px 44px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.16)' : '0 0 0 1px rgba(255,255,255,.16)', flexShrink: 0};
  if (!L) return <div style={{...box, padding: `0 ${h * .3}px`, background: PAPER}}><T s={h * .4} w={800} c={INK} style={{whiteSpace: 'nowrap'}}>{name}</T></div>;
  if (L.kind === 'png') { let ih = h * (L.f || .62), iw = ih * L.w / L.h; if (L.max && iw > h * L.max) { iw = h * L.max; ih = iw * L.h / L.w; }
    return <div style={{...box, padding: `0 ${h * (L.pad ?? .22)}px`, background: L.bg}}><Img src={staticFile(`a/logos/${name}.png`)} style={{height: ih, width: iw, display: 'block'}}/></div>; }
  const g = h * (L.f || .56);
  return <div style={{...box, minWidth: h, padding: `0 ${h * (L.word && word ? .28 : .2)}px`, gap: h * .15, background: L.bg || '#ffffff'}}>
    <Ic name={L.file} size={g} c={L.c}/>{L.word && word && <T s={h * .37} w={750} c={L.bg ? NV.text : INK} style={{whiteSpace: 'nowrap'}}>{L.word}</T>}</div>; };
const Mark = ({it, h = 84}) => it.logo ? <Logo name={it.logo} h={h} word={it.word !== false}/> : it.photo ? <div style={{width: h, height: h, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${NV.green}`, flexShrink: 0}}><Img src={staticFile(`a/photos/${it.photo}.jpg`)} style={{width: h, height: h, objectFit: 'cover', objectPosition: it.pos || '50% 30%'}}/></div>
  : it.icon ? <div style={{width: h, height: h, borderRadius: h * .24, background: hexA(col(it.c).startsWith('#') ? col(it.c) : NV.green, .13), border: `1.5px solid ${hexA(col(it.c).startsWith('#') ? col(it.c) : NV.green, .45)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ic name={it.icon} size={h * .54} c={col(it.c)}/></div>
  : it.big ? <T s={h * 1.1} w={850} c={col(it.c)} lh={1} style={{fontFeatureSettings: '"tnum" 1'}}>{it.big}</T> : it.ini ? <div style={{width: h, height: h, borderRadius: '50%', background: NV.panel2, border: `3px solid ${NV.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><T s={h * .36} w={800}>{it.ini}</T></div> : null;

export const LogoEl = ({t, c, e}) => { const at = A(c, e.at); return <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: e.align || 'flex-start', ...pop(t, at)}}><Logo name={e.name} h={e.h || 96} word={e.word !== false}/>
  {e.label && <T s={e.s || 30} w={650} c={NV.sub} style={{marginTop: 14}}>{rich(e.label)}</T>}</div>; };

// cards in a row: a mark, a title, a line under it. `join` puts a sign between them ("+", "→")
export const Cards = ({t, c, e}) => { const n = e.items.length, gap = e.gap ?? 30, jw = e.join ? 64 : 0, w = e.w || 1500, cw = (w - (n - 1) * (gap + jw)) / n, s = e.s || 42;
  return <div style={{width: w, display: 'flex', alignItems: 'stretch'}}>{e.items.map((it, i) => { const at = A(c, it.at);
    return <React.Fragment key={i}>
      {i > 0 && e.join && <div style={{width: jw + gap, display: 'flex', alignItems: 'center', justifyContent: 'center', ...fadeIn(t, at - .05)}}><T s={62} w={300} c={NV.dim}>{e.join}</T></div>}
      <div style={{width: cw, minHeight: e.h || 280, marginLeft: i > 0 && !e.join ? gap : 0, background: NV.panel, border: `1.5px solid ${it.hi ? NV.green : it.bc ? col(it.bc) : NV.line}`, borderRadius: 18, padding: `${s * .76}px ${s * .78}px ${s * .7}px`, boxSizing: 'border-box', boxShadow: SH, ...pop(t, at)}}>
        <Mark it={it} h={e.mh || 84}/>
        <T s={s} w={750} lh={1.14} style={{marginTop: s * .56}}>{rich(it.title)}</T>
        {it.sub && <T s={s * .64} c={NV.sub} lh={1.26} style={{marginTop: s * .26}}>{rich(it.sub)}</T>}
        {it.tag && <div style={{marginTop: s * .46}}><Pill c={col(it.tc, NV.amber)} s={s * .44}>{it.tag}</Pill></div>}
      </div></React.Fragment>; })}</div>; };

// a rail of stations, top to bottom: where someone has been (schools, employers, offices held)
export const Rail = ({t, c, e}) => { const s = e.s || 46, rh = e.rh || 150, lw = e.lw || 96, n = e.items.length; const ats = e.items.map(it => A(c, it.at)); const last = ats.reduce((m, a, i) => t >= a ? i : m, -1);
  const grow = last < 1 ? 0 : (last - 1) * rh + rh * eo(seg(t, ats[last], ats[last] + .45));
  return <div style={{width: e.w || 1000}}>
    {e.title && <Mono s={s * .5} c={NV.dim} w={600} ls={2} style={{marginBottom: s * .4, ...fadeIn(t, A(c, e.at))}}>{e.title}</Mono>}
    <div style={{position: 'relative', height: n * rh}}>
      <div style={{position: 'absolute', left: 10, top: rh / 2, width: 3, height: (n - 1) * rh, background: NV.panel2}}/>
      <div style={{position: 'absolute', left: 10, top: rh / 2, width: 3, height: grow, background: NV.green}}/>
      {e.items.map((it, i) => { const k = eo5(seg(t, ats[i], ats[i] + .4)); return <div key={i} style={{position: 'absolute', left: 0, top: i * rh, height: rh, width: '100%', display: 'flex', alignItems: 'center'}}>
        <div style={{width: 23, height: 23, borderRadius: '50%', background: t >= ats[i] ? col(it.c, NV.green) : NV.panel2, border: `3px solid ${NV.bg}`, flexShrink: 0, transform: `scale(${lerp(.6, 1, k)})`}}/>
        <div style={{display: 'flex', alignItems: 'center', gap: s * .6, marginLeft: s * .7, opacity: t < ats[i] ? 0 : clamp(k * 1.6), transform: `translateX(${(1 - k) * 24}px)`}}>
          <div style={{width: lw, display: 'flex', justifyContent: 'flex-start'}}><Mark it={it} h={e.mh || 78}/></div>
          <div><T s={s} w={750} lh={1.12} c={it.tcol ? col(it.tcol) : NV.text}>{rich(it.head)}</T>{it.sub && <T s={s * .64} c={NV.sub} style={{marginTop: 6}}>{rich(it.sub, col(it.ac, NV.green))}</T>}</div>
        </div></div>; })}
    </div></div>; };

// an index with a fixed number of seats: the newcomer waits under the row, then the two trade places
export const Swap = ({t, c, e}) => { const w = e.w || 1500, n = e.n || 7, gap = 16, sw = (w - (n - 1) * gap) / n, hh = e.h || 150, slot = e.slot ?? Math.floor(n / 2); const jo = A(c, e.join.at), lv = A(c, e.leave.at), at = A(c, e.at);
  const kin = eo5(seg(t, jo, jo + .55)), kout = eio(seg(t, lv, lv + .6)), kup = eio(seg(t, lv + .4, lv + 1.0)); const x = slot * (sw + gap), lane = hh + 44;
  const Seat = ({children, style}) => <div style={{position: 'absolute', width: sw, height: hh, borderRadius: 12, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, ...style}}>{children}</div>;
  return <div style={{width: w, ...fadeIn(t, at, .35)}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><Mono s={30} c={NV.sub} w={700} ls={3}>{e.title}</Mono>{e.tag && <Mono s={24} c={NV.dim}>{e.tag}</Mono>}</div>
    <div style={{position: 'relative', height: lane + hh + 30, marginTop: 22}}>
      {Array.from({length: n}).map((_, i) => i === slot ? null : <div key={i} style={{position: 'absolute', left: i * (sw + gap), top: 0, width: sw, height: hh, borderRadius: 12, background: NV.panel, border: `1px solid ${NV.line}`, boxSizing: 'border-box', padding: 18}}>
        <div style={{height: 12, width: `${50 + 40 * rnd(i * 3 + 1)}%`, borderRadius: 6, background: NV.panel2}}/><div style={{height: 9, width: `${30 + 30 * rnd(i * 5 + 2)}%`, borderRadius: 5, background: NV.panel2, marginTop: 12}}/></div>)}
      <div style={{position: 'absolute', left: x, top: 0, width: sw, height: hh, borderRadius: 12, border: `2px dashed ${NV.line}`, boxSizing: 'border-box'}}/>
      <Seat style={{left: x + kout * (sw + gap) * 1.06, top: kout * lane, background: kout > 0 ? '#1c1110' : NV.panel, border: `2px solid ${kout > 0 ? NV.red : NV.line}`, transform: `rotate(${kout * (e.tilt ?? 5)}deg)`, boxShadow: kout > 0 ? SH : 'none'}}>
        {t >= lv ? <>{e.leave.logo ? <Logo name={e.leave.logo} h={hh * .46} shadow={false}/> : <T s={hh * .3} w={800} c={NV.text}>{e.leave.name}</T>}<Mono s={20} w={700} c={NV.red} ls={3}>LEAVES</Mono></> : <><div style={{height: 12, width: '56%', borderRadius: 6, background: NV.panel2}}/><div style={{height: 9, width: '34%', borderRadius: 5, background: NV.panel2}}/></>}</Seat>
      {t >= jo && <Seat style={{left: x, top: lerp(lane + (1 - kin) * 50, 0, kup), background: '#101608', border: `2px solid ${NV.green}`, opacity: clamp(kin * 2), boxShadow: `0 30px 80px rgba(0,0,0,.6), 0 0 50px ${hexA(NV.green, .18)}`}}>
        {e.join.logo ? <Logo name={e.join.logo} h={hh * .46} shadow={false} word={e.join.word !== false}/> : <T s={hh * .3} w={800}>{e.join.name}</T>}<Mono s={20} w={700} c={NV.green} ls={3}>JOINS</Mono></Seat>}
    </div></div>; };

// a price tag on a string
export const PriceTag = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const sway = Math.sin((t - at) * 2.1) * 2.4 * Math.exp(-(t - at) * .55); const w = e.w || 560, s = e.s || 96;
  return <div style={{width: w, transformOrigin: '9% 50%', transform: `rotate(${lerp(-16, e.rot ?? -4, k) + sway}deg)`, opacity: clamp(k * 2)}}>
    <div style={{background: PAPER, clipPath: 'polygon(13% 0, 100% 0, 100% 100%, 13% 100%, 0 50%)', padding: `${s * .3}px ${s * .44}px ${s * .32}px ${w * .19}px`, position: 'relative', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.6))'}}>
      <div style={{position: 'absolute', left: w * .075, top: '50%', width: 22, height: 22, marginTop: -11, borderRadius: '50%', background: NV.bg, boxShadow: 'inset 0 0 0 3px #b9b19b'}}/>
      <Mono s={s * .22} c="#6b6453" w={600} ls={2}>{e.label}</Mono>
      <div style={{fontFamily: 'Archivo', fontWeight: 850, fontSize: s, color: INK, letterSpacing: -s * .03, lineHeight: 1.05, whiteSpace: 'nowrap', fontFeatureSettings: '"tnum" 1'}}>{e.price}</div>
      {e.sub && <T s={s * .28} c="#5c5648" w={600} style={{marginTop: 4}}>{e.sub}</T>}</div></div>; };

// n chips in a tray, switching on one after another
export const Dies = ({t, c, e}) => { const n = e.n, per = e.per || n, d = e.d || 96, g = e.g || 18; const at = A(c, e.at);
  return <div style={{width: per * (d + g), ...fadeIn(t, at - .2, .3)}}><div style={{display: 'flex', flexWrap: 'wrap', gap: g}}>{Array.from({length: n}).map((_, i) => { const a = at + i * (e.step ?? .1); const k = eo5(seg(t, a, a + .3));
    return <div key={i} style={{width: d, height: d, borderRadius: d * .1, background: '#0e100e', border: `2px solid ${k > 0 ? NV.green : NV.line}`, position: 'relative', boxSizing: 'border-box', boxShadow: k > 0 ? `0 0 ${34 * k}px ${hexA(NV.green, .22)}` : 'none'}}>
      {[0, 1, 2, 3].map(j => <div key={j} style={{position: 'absolute', left: j % 2 ? undefined : -6, right: j % 2 ? -6 : undefined, top: j < 2 ? d * .26 : d * .62, width: 6, height: d * .1, background: k > 0 ? NV.green : NV.line}}/>)}
      <div style={{position: 'absolute', inset: d * .2, borderRadius: 4, background: hexA(NV.green, .12 + .6 * k)}}/></div>; })}</div>
    {e.label && <div style={{marginTop: 18, ...fadeIn(t, at + n * (e.step ?? .1))}}><T s={e.s || 36} w={700}>{rich(e.label)}</T></div>}</div>; };

// two columns side by side: what was expected, what came
export const Versus = ({t, c, e}) => { const w = e.w || 820, h = e.h || 400, bw = e.bw || 230, gap = e.gap || 110; const max = e.max || Math.max(e.a.v, e.b.v); const x0 = (w - 2 * bw - gap) / 2;
  return <div style={{width: w}}>
    {e.title && <Mono s={26} c={NV.dim} w={600} ls={2} style={{...fadeIn(t, A(c, e.at)), marginBottom: 14}}>{e.title}</Mono>}
    <div style={{height: h + 150, position: 'relative'}}>
      <div style={{position: 'absolute', left: 0, top: h + 60, width: w, height: 2, background: NV.line, ...fadeIn(t, A(c, e.at))}}/>
      {[e.a, e.b].map((it, i) => { const at = A(c, it.at); if (t < at) return null; const k = eo5(seg(t, at, at + .8)); const bh = h * it.v / max * k; const x = x0 + i * (bw + gap);
        return <div key={i}><div style={{position: 'absolute', left: x, top: h + 60 - bh, width: bw, height: bh, background: col(it.c, '#4a5046'), borderRadius: '8px 8px 0 0'}}/>
          <div style={{position: 'absolute', left: x - 60, top: h + 60 - bh - 62, width: bw + 120, textAlign: 'center', opacity: seg(t, at + .25, at + .6)}}><T s={50} w={800} style={{fontFeatureSettings: '"tnum" 1'}}>{rich(it.val)}</T></div>
          <div style={{position: 'absolute', left: x - 60, top: h + 76, width: bw + 120, textAlign: 'center', ...fadeIn(t, at)}}><T s={30} w={600} c={NV.sub}>{it.label}</T></div></div>; })}
    </div></div>; };

// someone says something: a speaker's mark and a speech bubble
export const Bubble = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const right = e.side === 'right'; const s = e.s || 44; const paper = e.paper;
  return <div style={{width: e.w || 760, display: 'flex', flexDirection: right ? 'row-reverse' : 'row', gap: 22, alignItems: 'flex-end', ...pop(t, at)}}>
    <Mark it={e} h={e.mh || 78}/>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: right ? 'flex-end' : 'flex-start', minWidth: 0}}>
      {e.who && <Mono s={s * .46} c={NV.dim} w={600} ls={1.5} style={{marginBottom: 8}}>{e.who}</Mono>}
      <div style={{background: paper ? PAPER : NV.panel2, border: paper ? 'none' : `1.5px solid ${e.bc ? col(e.bc) : NV.line}`, borderRadius: right ? '24px 24px 6px 24px' : '24px 24px 24px 6px', padding: `${s * .46}px ${s * .66}px`, boxShadow: SH}}><T s={s} w={650} lh={1.2} c={paper ? INK : NV.text}>{rich(e.text)}</T></div>
      {e.tag && <div style={{marginTop: 12}}><Pill c={col(e.tc, NV.dim)} s={s * .4}>{e.tag}</Pill></div>}
    </div></div>; };

// a rubber stamp, struck onto the frame
export const Stamp = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const k = eo5(seg(t, at, at + .26)); const cc = col(e.c, NV.amber); const s = e.s || 44;
  return <div style={{display: 'inline-block', border: `${Math.max(3, s * .09)}px solid ${cc}`, borderRadius: s * .2, padding: `${s * .2}px ${s * .5}px`, transform: `rotate(${e.r ?? -5}deg) scale(${lerp(1.8, 1, k)})`, opacity: clamp(k * 2) * .94, background: hexA(NV.bg, .7)}}><Mono s={s} w={800} c={cc} ls={s * .07}>{e.text}</Mono></div>; };

// a delivery label: who handed what to whom (drawn, not a document)
export const Parcel = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const w = e.w || 980, s = e.s || 40; const k = eo5(seg(t, at, at + .55));
  return <div style={{width: w, background: PAPER, borderRadius: 10, boxShadow: SH, transform: `translateY(${(1 - k) * 40}px) rotate(${lerp(-4, e.rot ?? -1.2, k)}deg)`, opacity: clamp(k * 1.8), overflow: 'hidden'}}>
    <div style={{background: INK, padding: `${s * .34}px ${s * .8}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><Mono s={s * .6} w={800} c={PAPER} ls={3}>{e.head}</Mono><Mono s={s * .5} c="#b9b19b">{e.no}</Mono></div>
    <div style={{padding: `${s * .6}px ${s * .8}px ${s * .7}px`}}>{e.rows.map((r, i) => { const ra = A(c, r.at); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: s * .6, padding: `${s * .34}px 0`, borderTop: i ? '2px dashed #cfc8b2' : 'none', ...fadeUp(t, ra, .35, 12)}}>
      <Mono s={s * .5} c="#8a8272" w={700} ls={2} style={{width: s * 6.4, flexShrink: 0}}>{r.k}</Mono>
      {r.logo ? <Logo name={r.logo} h={s * 1.7} shadow={false}/> : null}
      <div><div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: s, color: INK, lineHeight: 1.15}}>{r.v}</div>{r.sub && <div style={{fontFamily: 'Archivo', fontWeight: 500, fontSize: s * .62, color: '#5c5648', marginTop: 3}}>{r.sub}</div>}</div></div>; })}
      <div style={{display: 'flex', gap: 5, marginTop: s * .5, height: s * .9, alignItems: 'stretch', opacity: .85}}>{Array.from({length: 46}).map((_, i) => <div key={i} style={{width: 3 + Math.round(rnd(i * 7 + 2) * 7), background: INK}}/>)}</div></div></div>; };

// a bar of revenue with one slice cut off and lifted out
export const Split = ({t, c, e}) => { const at = A(c, e.at), ca = A(c, e.cutAt); const w = e.w || 1500, h = e.h || 120, pw = w * e.pct / 100; const k = eo5(seg(t, ca, ca + .7)); const g = eo(seg(t, at, at + .7));
  return <div style={{width: w, ...fadeIn(t, at, .3)}}>
    <Mono s={26} c={NV.dim} w={600} ls={2}>{e.title}</Mono>
    <div style={{height: h + 64, position: 'relative', marginTop: 46}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: (w - pw - 10 * k) * g, height: h, background: '#3a3f37', borderRadius: 12, display: 'flex', alignItems: 'center', paddingLeft: 34, boxSizing: 'border-box', overflow: 'hidden'}}><T s={h * .34} w={700} c={NV.sub} style={{whiteSpace: 'nowrap'}}>{e.rest}</T></div>
      {t >= ca && <div style={{position: 'absolute', left: w - pw, top: -34 * k, width: pw, height: h, background: col(e.c, NV.amber), borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SH, opacity: clamp(k * 2)}}><T s={h * .5} w={850} c="#141208">{e.pct}%</T></div>}
      {t >= ca && <div style={{position: 'absolute', right: 0, top: h + 4, display: 'flex', alignItems: 'center', gap: 16, ...fadeIn(t, ca + .4)}}>{e.flag && <Img src={staticFile(`svg/${e.flag}.svg`)} style={{height: 40, borderRadius: 4}}/>}<T s={34} w={700} c={col(e.c, NV.amber)}>{e.to}</T></div>}
    </div></div>; };

// a registry entry: a company's file, field by field
export const Form = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const w = e.w || 700, s = e.s || 30;
  return <div style={{width: w, background: NV.panel, border: `1px solid ${NV.line}`, borderRadius: 16, overflow: 'hidden', boxShadow: SH, ...pop(t, at)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: `${s * .7}px ${s * .9}px`, background: NV.panel2, borderBottom: `1px solid ${NV.line}`}}>{e.logo && <Logo name={e.logo} h={e.lh || 76} shadow={false}/>}<div><Mono s={s * .56} c={NV.dim} w={600} ls={2}>{e.kicker}</Mono>{e.name && <T s={s * 1.25} w={800} style={{marginTop: 2}}>{e.name}</T>}</div></div>
    <div style={{padding: `${s * .8}px ${s * .9}px ${s}px`, display: 'grid', gridTemplateColumns: e.cols === 1 ? '1fr' : '1fr 1fr', gap: `${s * .7}px ${s * .7}px`}}>
      {e.fields.map((f, i) => { const fa = A(c, f.at); const cc = f.c ? col(f.c) : null; return <div key={i} style={{gridColumn: f.wide ? '1 / -1' : undefined, ...fadeUp(t, fa, .35, 12)}}><Mono s={s * .54} c={NV.dim} w={600} ls={1.5}>{f.label}</Mono>
        <div style={{marginTop: 8, background: '#0b0d0b', border: `1.5px solid ${cc || NV.line}`, borderRadius: 10, padding: `${s * .42}px ${s * .56}px`}}><T s={s} w={650} c={cc || NV.text} lh={1.22}>{rich(f.value)}</T></div></div>; })}
    </div></div>; };

// a stack of pages (a memo of n pages); only its title is written, the lines are grey bars
export const Pages = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const n = e.n || 7, w = e.w || 430, h = w * 1.28;
  return <div style={{width: w + n * 15, height: h + n * 9, position: 'relative'}}>{Array.from({length: n}).map((_, i) => { const j = n - 1 - i; const k = eo5(seg(t, at + j * .06, at + j * .06 + .45)); const top = i === n - 1;
    return <div key={i} style={{position: 'absolute', left: j * 15, top: j * 9, width: w, height: h, background: top ? PAPER : `hsl(48 18% ${84 - j * 4}%)`, borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,.45)', transform: `rotate(${(j - .5) * .7 * k - 1.2}deg) translateY(${(1 - k) * 46}px)`, opacity: clamp(k * 2), boxSizing: 'border-box', padding: w * .085}}>
      {top && <><Mono s={w * .042} c="#6b6453" w={600} ls={2}>{e.kicker}</Mono><div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: w * .082, color: INK, lineHeight: 1.12, marginTop: w * .03}}>{e.title}</div>
        {Array.from({length: 11}).map((_, q) => <div key={q} style={{height: w * .022, width: `${[96, 90, 94, 62, 0, 95, 88, 92, 70, 0, 93][q]}%`, background: '#d6d0bc', borderRadius: 4, marginTop: w * (q ? .034 : .07)}}/>)}
        <Mono s={w * .042} c="#8a8272" style={{position: 'absolute', right: w * .07, bottom: w * .05}}>1 / {n}</Mono></>}</div>; })}</div>; };

// a ranking: one name climbs it. keys: [[time, rank], ...]
export const Rank = ({t, c, e}) => { const w = e.w || 760, rh = e.rh || 84, n = e.n || 5; const at = A(c, e.at); const keys = e.keys.map(([a, r]) => [A(c, a), r]); let pos = n + 1.2;
  for (const [a, r] of keys) { const k = eio(seg(t, a, a + .8)); if (k > 0) pos = lerp(pos, r, k); }
  return <div style={{width: w, ...fadeIn(t, at, .35)}}>
    <Mono s={26} c={NV.dim} w={600} ls={2}>{e.title}</Mono>
    <div style={{position: 'relative', height: (n + 1.3) * rh, marginTop: 18, overflow: 'hidden'}}>
      {Array.from({length: n}).map((_, i) => <div key={i} style={{position: 'absolute', left: 0, top: i * rh, width: w, height: rh, borderTop: `1px solid ${NV.line}`, display: 'flex', alignItems: 'center', gap: 22, boxSizing: 'border-box'}}><Mono s={rh * .4} c={Math.round(pos) === i + 1 ? NV.green : NV.dim} w={700} style={{width: rh * .9}}>#{i + 1}</Mono>
        <div style={{height: 14, width: `${34 + 30 * rnd(i * 5 + 3)}%`, borderRadius: 7, background: NV.panel2, opacity: Math.abs(pos - (i + 1)) < .5 ? 0 : 1}}/></div>)}
      <div style={{position: 'absolute', left: rh * .9 + 22, top: (pos - 1) * rh + rh * .12}}><Logo name={e.logo || 'nvidia'} h={rh * .76}/></div>
    </div></div>; };

// an email as it was described: who it went to and what it said, in our words (never the original text)
export const Mail = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const w = e.w || 1100, s = e.s || 40;
  return <div style={{width: w, background: NV.panel, border: `1px solid ${NV.line}`, borderRadius: 16, boxShadow: SH, overflow: 'hidden', ...pop(t, at)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: `${s * .4}px ${s * .7}px`, background: NV.panel2, borderBottom: `1px solid ${NV.line}`}}><Ic name="mail" size={s * .62} c={NV.dim}/><Mono s={s * .48} c={NV.dim} w={600} ls={2}>{e.title}</Mono><div style={{flex: 1}}/><Pill c={NV.dim} s={s * .38}>{e.note || 'AS DESCRIBED · NOT THE ORIGINAL TEXT'}</Pill></div>
    <div style={{padding: `${s * .56}px ${s * .8}px ${s * .3}px`}}>{e.head.map(([k, v], i) => <div key={i} style={{display: 'flex', gap: 16, marginBottom: 6}}><Mono s={s * .5} c={NV.dim} style={{width: s * 2.2}}>{k}</Mono><T s={s * .62} w={650} c={NV.sub}>{v}</T></div>)}</div>
    <div style={{padding: `${s * .3}px ${s * .8}px ${s * .8}px`}}>{e.lines.map((l, i) => { const la = A(c, l.at); return <div key={i} style={{display: 'flex', gap: s * .5, alignItems: 'flex-start', padding: `${s * .34}px 0`, borderTop: `1px solid ${NV.line}`, ...fadeUp(t, la, .35, 12)}}>
      <div style={{width: 10, height: 10, borderRadius: 5, background: NV.green, marginTop: s * .48, flexShrink: 0}}/><T s={s} w={650} lh={1.22}>{rich(l.text)}</T></div>; })}</div></div>; };

// stations along a line, left to right: what happened in order
export const Path = ({t, c, e}) => { const w = e.w || 1500, n = e.items.length, s = e.s || 34, d = e.d || 92; const ats = e.items.map(it => A(c, it.at)); const seg1 = w / n; const last = ats.reduce((m, a, i) => t >= a ? i : m, -1);
  const grow = last < 0 ? 0 : last === 0 ? 0 : (last - 1) * seg1 + seg1 * eo(seg(t, ats[last] - .1, ats[last] + .4));
  return <div style={{width: w, position: 'relative', height: d + 240}}>
    <div style={{position: 'absolute', left: seg1 / 2, top: d / 2 - 2, width: w - seg1, height: 4, background: NV.panel2}}/><div style={{position: 'absolute', left: seg1 / 2, top: d / 2 - 2, width: grow, height: 4, background: NV.green}}/>
    {e.items.map((it, i) => { const k = eo5(seg(t, ats[i], ats[i] + .4)); const cc = col(it.c, NV.green); return <div key={i} style={{position: 'absolute', left: i * seg1, top: 0, width: seg1, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < ats[i] ? .22 : 1}}>
      <div style={{width: d, height: d, borderRadius: '50%', background: t >= ats[i] ? '#11160a' : NV.panel, border: `3px solid ${t >= ats[i] ? cc : NV.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t >= ats[i] ? lerp(.7, 1, k) : 1})`, boxSizing: 'border-box'}}><Ic name={it.icon} size={d * .46} c={t >= ats[i] ? cc : NV.dim}/></div>
      <div style={{marginTop: 22, width: seg1 - 40, textAlign: 'center', ...(t >= ats[i] ? fadeUp(t, ats[i], .35, 10) : {opacity: 0})}}>{it.who && <Mono s={s * .56} c={NV.dim} w={600} ls={1.5} style={{marginBottom: 8, whiteSpace: 'normal'}}>{it.who}</Mono>}<T s={s} w={700} lh={1.2} c={it.hi ? cc : NV.text}>{rich(it.text)}</T></div></div>; })}
  </div>; };

// visitor passes: who was brought in
export const Badges = ({t, c, e}) => { const w = e.bw || 400, s = e.s || 36;
  return <div style={{display: 'flex', gap: e.gap ?? 44}}>{e.items.map((it, i) => { const at = A(c, it.at); if (t < at) return <div key={i} style={{width: w}}/>; const k = eo5(seg(t, at, at + .55)); const sw = Math.sin((t - at) * 2.4) * 3 * Math.exp(-(t - at) * .7);
    return <div key={i} style={{width: w, transformOrigin: '50% -60px', transform: `rotate(${(1 - k) * (i ? 9 : -9) + sw}deg)`, opacity: clamp(k * 2)}}>
      <div style={{width: 6, height: 70, background: '#3a3f37', margin: '0 auto'}}/><div style={{width: 74, height: 22, borderRadius: 6, background: '#8a8f86', margin: '-4px auto -11px', position: 'relative', zIndex: 1}}/>
      <div style={{background: PAPER, borderRadius: 16, boxShadow: SH, overflow: 'hidden'}}>
        <div style={{background: col(it.c, NV.green), padding: '12px 0', textAlign: 'center'}}><Mono s={20} w={800} c="#0b0d0b" ls={4}>{it.band || 'BROUGHT IN'}</Mono></div>
        <div style={{padding: `${s * .9}px ${s * .8}px ${s}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <div style={{width: 110, height: 110, borderRadius: '50%', background: '#e2dcc8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic name={it.icon} size={58} c="#5c5648"/></div>
          <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: s, color: INK, lineHeight: 1.16, marginTop: s * .6}}>{it.title}</div>
          {it.sub && <div style={{fontFamily: 'Archivo', fontWeight: 500, fontSize: s * .68, color: '#5c5648', marginTop: 8, lineHeight: 1.25}}>{it.sub}</div>}</div></div></div>; })}</div>; };

// what an outlet reported, in our words, under its real nameplate
export const Press = ({t, c, e}) => { const w = e.w || 900, s = e.s || 34;
  return <div style={{width: w, display: 'flex', flexDirection: e.row ? 'row' : 'column', gap: e.gap ?? 26}}>{e.items.map((it, i) => { const at = A(c, it.at); return <div key={i} style={{flex: e.row ? 1 : undefined, background: NV.panel, border: `1px solid ${NV.line}`, borderLeft: `6px solid ${col(it.c, NV.amber)}`, borderRadius: 14, padding: `${s * .66}px ${s * .8}px ${s * .7}px`, boxShadow: SH, boxSizing: 'border-box', ...pop(t, at)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap'}}><Logo name={it.logo} h={e.lh || 58} shadow={false}/><Mono s={s * .52} c={NV.dim} w={600} ls={1.5}>{it.verb || 'REPORTS'}</Mono><div style={{flex: 1}}/>{it.tag !== false && <Pill c={col(it.c, NV.amber)} s={s * .44}>{it.tag || 'REPORTED'}</Pill>}</div>
    <T s={s} w={650} lh={1.24} style={{marginTop: s * .5}}>{rich(it.text, col(it.c, NV.amber))}</T>
    {it.para !== false && <Mono s={s * .46} c={NV.dim} style={{marginTop: s * .36}}>paraphrased</Mono>}</div>; })}</div>; };

// one thing leads to the next
export const Chain = ({t, c, e}) => { const s = e.s || 40; return <div style={{width: e.w || 1500, display: 'flex', alignItems: 'stretch'}}>{e.items.map((it, i) => { const at = A(c, it.at); const cc = col(it.c, NV.line);
  return <React.Fragment key={i}>{i > 0 && <div style={{width: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...fadeIn(t, at - .15)}}>{e.sign ? <Mono s={s * .6} c={NV.sub} w={700} ls={2}>{e.sign}</Mono> : <Ic name="arrow-right" size={62} c={NV.sub}/>}</div>}
    <div style={{flex: it.flex || 1, background: NV.panel, border: `2px solid ${cc}`, borderRadius: 18, padding: `${s * .7}px ${s * .8}px`, boxShadow: SH, ...pop(t, at)}}><Mono s={s * .5} c={it.c ? cc : NV.dim} w={700} ls={2}>{it.k}</Mono><T s={s} w={700} lh={1.2} style={{marginTop: 10}}>{rich(it.text)}</T></div></React.Fragment>; })}</div>; };

// case folders: who is said to be looking, and into what
export const Folders = ({t, c, e}) => { const s = e.s || 30, fw = e.fw || 360;
  return <div style={{display: 'flex', gap: e.gap ?? 28}}>{e.items.map((it, i) => { const at = A(c, it.at); const cc = col(it.c, NV.amber); const bg = it.plain ? NV.panel : '#1d1a10', bd = it.plain ? NV.line : hexA(NV.amber, .5);
    return <div key={i} style={{width: fw, ...pop(t, at)}}>
      <div style={{display: 'inline-block', background: bg, border: `1.5px solid ${bd}`, borderBottom: 'none', borderRadius: '12px 12px 0 0', padding: `${s * .3}px ${s * .7}px`, marginLeft: 18 + i * 16}}><Mono s={s * .56} w={800} c={cc} ls={2}>{it.tab}</Mono></div>
      <div style={{background: bg, border: `1.5px solid ${bd}`, borderRadius: 12, marginTop: -1.5, padding: `${s * .8}px ${s * .8}px ${s * .9}px`, minHeight: e.h || 300, boxSizing: 'border-box', boxShadow: SH}}>
        {it.logo && <Logo name={it.logo} h={e.lh || 54} shadow={false}/>}{it.by && <Mono s={s * .54} c={NV.dim} w={600} ls={1.5} style={{marginTop: it.logo ? 14 : 0}}>{it.by}</Mono>}
        <T s={s} w={650} lh={1.24} style={{marginTop: s * .46}}>{rich(it.text, cc)}</T>
        {it.tag && <div style={{marginTop: s * .6}}><Pill c={cc} s={s * .46}>{it.tag}</Pill></div>}</div></div>; })}</div>; };

// what is established: each line ticked, with where it comes from
export const Checks = ({t, c, e}) => { const w = e.w || 1000, s = e.s || 40;
  return <div style={{width: w}}><div style={{display: 'flex', alignItems: 'center', gap: 14, ...fadeIn(t, A(c, e.at))}}><Pill c={col(e.c, NV.green)} s={s * .5} fill>{e.title}</Pill>{e.tag && <Mono s={s * .5} c={NV.dim}>{e.tag}</Mono>}</div>
    <div style={{marginTop: s * .5}}>{e.items.map((it, i) => { const at = A(c, it.at); const k = eo5(seg(t, at, at + .4)); const cc = col(e.c, NV.green);
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: s * .56, padding: `${s * .42}px 0`, borderTop: i ? `1px solid ${NV.line}` : 'none', opacity: t < at ? 0 : clamp(k * 1.6), transform: `translateX(${(1 - k) * 22}px)`}}>
        <div style={{width: s * 1.16, height: s * 1.16, borderRadius: '50%', background: cc, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${lerp(.4, 1, k)})`}}><Ic name={e.icon || 'check'} size={s * .74} c="#0b0d0b"/></div>
        <div style={{flex: 1}}><T s={s} w={750} lh={1.16}>{rich(it.text)}</T>{it.sub && <T s={s * .6} c={NV.sub} style={{marginTop: 4}} lh={1.25}>{rich(it.sub)}</T>}</div>
        {it.src && <div style={{display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0}}><Ic name={it.srcIcon || 'file-text'} size={s * .6} c={NV.dim}/><Mono s={s * .5} c={NV.sub} w={600}>{it.src}</Mono></div>}</div>; })}</div></div>; };

// a loose pile of clippings nobody has confirmed
export const Pile = ({t, c, e}) => { const at = A(c, e.at); if (t < at) return null; const n = e.n || 7, w = e.w || 620, cw = e.cw || 330, ch = e.ch || 118;
  return <div style={{width: w, height: e.h || 330, position: 'relative'}}>{Array.from({length: n}).map((_, i) => { const a = at + i * .09; const k = eo5(seg(t, a, a + .45)); const x = rnd(i * 3 + 1) * (w - cw), y = rnd(i * 7 + 5) * ((e.h || 330) - ch), r = (rnd(i * 11 + 2) - .5) * 16;
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: cw, height: ch, background: `hsl(48 12% ${62 + rnd(i) * 14}%)`, borderRadius: 6, boxShadow: '0 16px 36px rgba(0,0,0,.5)', transform: `rotate(${r}deg) translateY(${(1 - k) * -50}px)`, opacity: clamp(k * 2) * .9, padding: 16, boxSizing: 'border-box'}}>
      <div style={{height: 14, width: '86%', background: '#55524a', borderRadius: 4}}/><div style={{height: 14, width: '64%', background: '#55524a', borderRadius: 4, marginTop: 10}}/><div style={{height: 8, width: '40%', background: '#8a8679', borderRadius: 4, marginTop: 14}}/></div>; })}</div>; };

// two outlines side by side, each marked allowed or not (what a standard can draw)
export const Shapes = ({t, c, e}) => { const d = e.d || 300; return <div style={{display: 'flex', gap: e.gap ?? 150}}>{e.items.map((it, i) => { const at = A(c, it.at); if (t < at) return <div key={i} style={{width: d}}/>; const k = eo(seg(t, at, at + .7)); const cc = it.ok ? NV.green : NV.red; const path = it.pts.map((p, j) => `${j ? 'L' : 'M'}${p[0] * d},${p[1] * d}`).join(' ') + ' Z'; const mk = eo5(seg(t, at + .55, at + .85));
  return <div key={i} style={{width: d, textAlign: 'center'}}><div style={{width: d, height: d, position: 'relative'}}>
      <svg width={d} height={d} style={{overflow: 'visible'}}><path d={path} fill={hexA(cc, .12 * k)} stroke={cc} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`}/>{k > .9 && it.pts.map((p, j) => <circle key={j} cx={p[0] * d} cy={p[1] * d} r={9} fill={cc}/>)}</svg>
      <div style={{position: 'absolute', right: -26, top: -26, width: 84, height: 84, borderRadius: '50%', background: cc, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mk})`, boxShadow: SH}}><Ic name={it.ok ? 'check' : 'x'} size={52} c="#0b0d0b"/></div></div>
    <T s={e.s || 40} w={750} style={{marginTop: 28, ...fadeIn(t, at + .2)}}>{it.label}</T><Mono s={(e.s || 40) * .56} w={700} c={cc} ls={2} style={{marginTop: 8, ...fadeIn(t, at + .6)}}>{it.note}</Mono></div>; })}</div>; };

// a holding that drains away
export const Drain = ({t, c, e}) => { const at = A(c, e.at), da = A(c, e.drainAt); const w = e.w || 700, h = e.h || 86; const k = eio(seg(t, da, da + (e.dur || 1.1))); const v = lerp(e.from ?? 100, e.to ?? 0, k);
  return <div style={{width: w, ...fadeIn(t, at, .3)}}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><Mono s={24} c={NV.dim} w={600} ls={2}>{e.label}</Mono><T s={44} w={800} c={k > .98 ? NV.red : NV.text} style={{fontFeatureSettings: '"tnum" 1'}}>{e.delta ? (k > 0 ? '−' + Math.round((e.from ?? 100) - v) + '%' : '') : <>{e.pre || ''}{Math.round(v)}{e.unit ?? '%'}</>}</T></div>
    <div style={{height: h, borderRadius: 12, background: NV.panel, border: `1px solid ${NV.line}`, marginTop: 10, overflow: 'hidden', boxSizing: 'border-box'}}><div style={{width: `${v / (e.from ?? 100) * 100}%`, height: '100%', background: col(e.c, NV.amber)}}/></div></div>; };

export const IconEl = ({t, c, e}) => <div style={pop(t, A(c, e.at))}><Ic name={e.name} size={e.size || 80} c={col(e.c, NV.text)}/></div>;

export const KIND_Y = {icon: IconEl, logo: LogoEl, cards: Cards, rail: Rail, swap: Swap, tag: PriceTag, dies: Dies, versus: Versus, bubble: Bubble, stamp: Stamp, parcel: Parcel, split: Split, form: Form, pages: Pages, rank: Rank, mail: Mail, path: Path, badges: Badges, press: Press, chain: Chain, folders: Folders, checks: Checks, pile: Pile, shapes: Shapes, drain: Drain};
