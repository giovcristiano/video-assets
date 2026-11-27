// ed.jsx: the editorial kinds, shared by every film of the channel (the theme in edtheme.js is the only thing that changes per company).
// The grammar of the approved film: ONE real thing per frame, centred and calm, on a soft dark stage. A real photograph filling the frame, a capture of a real
// page on a paper card with a highlighter, a date or a number set in type, a person's photograph with a name. Nothing in this file draws an object.
import React from 'react';
import {AbsoluteFill, Img, staticFile, OffthreadVideo, Sequence} from 'remotion';
import {clamp, seg, eo, eo5, lerp} from './lib.jsx';
import SHOTS from './shots.json';
import {TH} from './edtheme.js';

const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
export const Tx = ({children, s = 40, w = 400, c = TH.text, ls, lh = 1.2, up, f = TH.font, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, letterSpacing: ls ?? (up ? s * .16 : s * (TH.track || 0)), lineHeight: lh,
  textTransform: up ? 'uppercase' : 'none', fontFeatureSettings: '"tnum" 1', ...style}}>{children}</div>;
const rich = (s, ac = TH.accent, base) => String(s).split(/(\[\[.*?\]\]|\{\{.*?\}\})/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p.startsWith('{{') ? <span key={i} style={{color: TH.sub, fontWeight: 400}}>{p.slice(2, -2)}</span> : p);
const richN = (s, n) => { let left = n; return String(s).split(/(\[\[.*?\]\])/).map((p, i) => { const ac = p.startsWith('[['); const txt = ac ? p.slice(2, -2) : p; const show = txt.slice(0, Math.max(0, left)), hide = txt.slice(Math.max(0, left)); left -= txt.length;
  return <span key={i} style={ac ? {color: TH.accent} : undefined}>{show}<span style={{opacity: 0}}>{hide}</span></span>; }); };
const plainLen = s => String(s).replace(/\[\[|\]\]/g, '').length;
const up_ = (t, at, d = .55, dy = 16) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.4), transform: `translateY(${(1 - k) * dy}px)`}; };
const fin = (t, at, d = .45) => ({opacity: seg(t, at, at + d)});
const Dash = () => null;   // Gio, 26 Nov 2026: the short accent dash above labels and names 'looks AI'. Removed everywhere, never bring it back.
const Col = ({children, dy = 0, dx = 0, style}) => <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translate(${dx}px, ${dy}px)`, ...style}}>{children}</AbsoluteFill>;

// real moving footage (rm/public/v/<src>.mp4, cut beforehand to constant 30 fps, muted): full frame, or inside a set of its era when the source is small
export const VidIn = ({src, at = 0, frm = 0, style}) => <Sequence from={Math.round(at * 30)} layout="none"><OffthreadVideo muted src={staticFile(`v/${src}.mp4`)} startFrom={Math.round(frm * 30)} style={style}/></Sequence>;
const ZVid = ({t, c, e, sd = 8}) => { const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + (e.fade ?? .3)); const la = A(c, e.labAt, at + .5); const fr = e.frame; const W = e.w || 1280, H = e.h || 720, cy = e.cy ?? (fr ? 90 + H / 2 : 500);
  return <AbsoluteFill style={{opacity: o}}>
    {!fr ? <VidIn src={e.src} at={at} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', objectPosition: e.pos || '50% 50%', filter: `brightness(${e.b ?? 1}) saturate(${e.sat ?? 1})`}}/>
      : <><AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 65% at 50% 42%, #1a2a5c 0%, #0a1024 55%, #05070f 100%)'}}/>
        <div style={{position: 'absolute', left: 960 - W / 2 - 30, top: cy - H / 2 - 30, width: W + 60, height: H + 60 + (fr === 'tv' ? 44 : 0), borderRadius: fr === 'tv' ? 30 : 16, background: 'linear-gradient(180deg, #1b1d24 0%, #0c0d11 100%)', boxShadow: '0 40px 120px rgba(0,0,0,.75), inset 0 0 0 2px #2c3040'}}>
          <div style={{position: 'absolute', left: 30, top: 30, width: W, height: H, overflow: 'hidden', borderRadius: fr === 'tv' ? 10 : 4, background: '#000'}}><VidIn src={e.src} at={at} style={{width: W, height: H, objectFit: e.fit || 'cover', display: 'block'}}/>
            <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 60px rgba(0,0,0,.5)'}}/></div>
          {fr === 'tv' && <><div style={{position: 'absolute', right: 44, bottom: 18, width: 10, height: 10, borderRadius: 5, background: '#ff4055', boxShadow: '0 0 12px #ff4055'}}/>{e.badge && <div style={{position: 'absolute', left: 40, bottom: 13}}><Tx s={17} w={600} c={'rgba(255,255,255,.5)'} ls={2}>{e.badge}</Tx></div>}</>}
        </div>
        <div style={{position: 'absolute', left: 960 - 170, top: cy + H / 2 + 30 + (fr === 'tv' ? 44 : 0), width: 340, height: 26, background: 'linear-gradient(180deg, #14161c, #08090c)', clipPath: 'polygon(18% 0, 82% 0, 100% 100%, 0 100%)'}}/></>}
    {!fr && <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 82% at 50% 46%, rgba(6,6,7,0) 55%, rgba(6,6,7,${e.vig ?? .38}) 100%)`}}/>}
    {e.label && !fr && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(6,6,7,.8) 0%, rgba(6,6,7,.36) 22%, rgba(6,6,7,0) 42%)', ...fin(t, la - .2, .5)}}/>}
    {e.label && <div style={fr ? {position: 'absolute', left: 0, width: 1920, top: Math.min(cy + H / 2 + (fr === 'tv' ? 96 : 60), 962), textAlign: 'center'} : {position: 'absolute', left: e.lx ?? 120, bottom: e.ly ?? 104}}>
      <div style={up_(t, la + .05)}><Tx s={e.ls ?? (fr ? 44 : 60)} w={e.lw ?? TH.labW} lh={1.12} style={{textShadow: '0 3px 30px rgba(0,0,0,.8)', whiteSpace: 'pre'}}>{rich(e.label)}</Tx></div>
      {e.sub && <div style={up_(t, A(c, e.subAt, la + .2))}><Tx s={fr ? 30 : 28} c={'rgba(255,255,255,.8)'} style={{marginTop: fr ? 4 : 12, textShadow: '0 2px 16px rgba(0,0,0,.85)', whiteSpace: 'pre'}}>{e.sub}</Tx></div>}</div>}
    {e.credit && <div style={{position: 'absolute', right: 30, bottom: 20}}><Tx s={15} c={'rgba(255,255,255,.62)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)', whiteSpace: 'pre'}}>{e.credit}</Tx></div>}
    {e.notice && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 26, textAlign: 'center', ...fin(t, at + 1.0, .6)}}><Tx s={19} c={'rgba(255,255,255,.72)'} lh={1.4} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)', whiteSpace: 'pre'}}>{e.notice}</Tx></div>}
  </AbsoluteFill>; };

// a real photograph filling the frame: a slow push, a soft vignette, a quiet label at the lower left, the credit very small inside the picture
const ZPhoto = ({t, c, e, sd = 8}) => { const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + (e.fade ?? .7)); const k = clamp((t - at) / Math.max(2.5, (e.len ?? sd - at)));
  const zm = e.zoom || [1.03, 1.11]; const pn = e.pan || [0, 0, 0, 0]; const la = A(c, e.labAt, at + .5); const fit = e.fit || 'cover';
  return <AbsoluteFill style={{opacity: o}}>
    {fit !== 'cover' && <AbsoluteFill style={{background: e.back || '#000'}}/>}
    <Img src={staticFile(`a/${e.dir || 'photos'}/${e.src}.${e.ext || 'jpg'}`)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: fit, objectPosition: e.pos || '50% 50%', transformOrigin: e.org || '50% 50%',
      transform: `scale(${lerp(zm[0], zm[1], k)}) translate(${lerp(pn[0], pn[1], k)}px, ${lerp(pn[2] || 0, pn[3] || 0, k)}px)`, filter: `brightness(${e.b ?? .94}) saturate(${e.sat ?? .97})`}}/>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 82% 80% at 50% 46%, rgba(6,6,7,0) 48%, rgba(6,6,7,${e.vig ?? .55}) 100%)`}}/>
    {e.label && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(6,6,7,.78) 0%, rgba(6,6,7,.34) 24%, rgba(6,6,7,0) 46%)'}}/>}
    {e.year && <div style={{position: 'absolute', left: 110, top: 84, ...fin(t, A(c, e.yearAt, at + .4), .6)}}><Tx s={150} w={TH.numW} c={'rgba(255,255,255,.82)'} f={TH.numFont} lh={1} style={{textShadow: '0 6px 50px rgba(0,0,0,.55)'}}>{e.year}</Tx></div>}
    {e.label && <div style={{position: 'absolute', left: e.lx ?? 120, bottom: e.ly ?? 104}}>
      <Dash t={t} at={la}/>{e.over && <div style={fin(t, la, .5)}><Tx s={30} c={'rgba(255,255,255,.8)'} style={{marginBottom: 8, textShadow: '0 2px 16px rgba(0,0,0,.8)'}}>{e.over}</Tx></div>}<div style={up_(t, la + .05)}><Tx s={e.ls ?? 60} w={e.lw ?? TH.labW} lh={1.12} style={{textShadow: '0 3px 30px rgba(0,0,0,.7)', whiteSpace: 'pre'}}>{rich(e.label)}</Tx></div>
      {e.sub && <div style={up_(t, A(c, e.subAt, la + .2))}><Tx s={28} c={'rgba(255,255,255,.78)'} style={{marginTop: 12, textShadow: '0 2px 16px rgba(0,0,0,.8)', whiteSpace: 'pre'}}>{e.sub}</Tx></div>}</div>}
    {e.credit && <div style={{position: 'absolute', right: 30, bottom: 20, ...fin(t, at + .6, .6)}}><Tx s={15} c={'rgba(255,255,255,.62)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)', whiteSpace: 'pre'}}>{e.credit}</Tx></div>}
  </AbsoluteFill>; };

// a date alone in type: a small line above (the weekday, the place), the date, a small line under it
const ZDate = ({t, c, e}) => { const at = A(c, e.at, .25); if (t < at) return null; const s = e.s ?? 128;
  return <Col dy={e.dy ?? -10} dx={e.dx}>{e.top && <div style={fin(t, at, .5)}><Tx s={30} c={TH.dim} ls={2} style={{marginBottom: 20}}>{e.top}</Tx></div>}
    <div style={up_(t, at + .08, .6, 14)}><Tx s={s} w={TH.headW} lh={1.05} f={TH.numFont} style={{whiteSpace: 'pre'}}>{rich(e.text)}</Tx></div>
    {e.sub && <div style={fin(t, A(c, e.subAt, at + .55), .5)}><Tx s={34} c={TH.sub} style={{marginTop: 26, whiteSpace: 'pre'}}>{rich(e.sub)}</Tx></div>}</Col>; };

// a number alone: what it is in a small line above, the figure, a small line under it; optionally one plain bar or a row of segments
const ZNum = ({t, c, e}) => { const at = A(c, e.at, .3); if (t < Math.min(at, A(c, e.capAt, at))) return null; const s = e.s ?? 290; const land = at + (e.dur ?? 1.2); let body;
  if (e.to != null) { const v = lerp(e.from || 0, e.to, eo(seg(t, at, land))); const txt = e.dec ? v.toFixed(e.dec) : Math.round(v).toLocaleString('en-US'); body = <>{e.pre ?? ''}{txt}<span style={{color: TH.accent}}>{e.unit ?? ''}</span></>; }
  else body = rich(e.text);
  const bar = e.bar, sg = e.segs; const bw = (bar && bar.w) || (sg && sg.w) || 980; const bk = bar ? eo(seg(t, A(c, bar.at, land), A(c, bar.at, land) + (bar.d || 1.1))) : 0;
  return <Col dy={e.dy ?? -14} dx={e.dx}>
    {e.cap && <div style={fin(t, A(c, e.capAt, at - .05), .5)}><Tx s={36} c={TH.sub} style={{marginBottom: 6, whiteSpace: 'pre'}}>{rich(e.cap)}</Tx></div>}
    <div style={{opacity: t < at ? 0 : seg(t, at, at + .3), transform: `scale(${t >= land ? lerp(1.025, 1, eo5(seg(t, land, land + .4))) : 1})`}}><Tx s={s} w={TH.numW} f={TH.numFont} lh={1.08} ls={s * (TH.numTrack ?? -.02)} style={{whiteSpace: 'nowrap', textShadow: '0 10px 60px rgba(0,0,0,.55)'}}>{body}</Tx></div>
    {e.sub && <div style={up_(t, A(c, e.subAt, at + .7), .5, 10)}><Tx s={38} c={TH.sub} style={{marginTop: 14, whiteSpace: 'pre', textAlign: 'center'}}>{rich(e.sub)}</Tx></div>}
    {bar && <div style={{width: bw, marginTop: 56, ...fin(t, A(c, bar.show, at + .4), .5)}}>
      <div style={{width: bw, height: 18, borderRadius: 9, background: 'rgba(255,255,255,.1)', overflow: 'hidden'}}><div style={{width: bw * (bar.frac ?? 1) * bk, height: 18, borderRadius: 9, background: bar.c || TH.accent}}/></div>
      {(bar.label || bar.rest) && <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16}}><Tx s={26} c={TH.text}>{bar.label || ''}</Tx><Tx s={26} c={TH.dim}>{bar.rest || ''}</Tx></div>}</div>}
    {sg && <div style={{width: bw, marginTop: 56, display: 'flex', gap: 14, ...fin(t, at + .3, .5)}}>{Array.from({length: sg.n}, (_, i) => { const kk = i < sg.fill ? eo(seg(t, A(c, sg.at, at + .5) + i * .22, A(c, sg.at, at + .5) + i * .22 + .5)) : 0;
      return <div key={i} style={{flex: 1, height: 18, borderRadius: 9, background: 'rgba(255,255,255,.1)', overflow: 'hidden'}}><div style={{width: `${kk * 100}%`, height: 18, background: TH.accent}}/></div>; })}</div>}
  </Col>; };

// a capture of a real page on a paper card: centred, a slow push, the highlighter over the words as they are said, where it is from very small inside the card
const ZShot = ({t, c, e, sd = 8}) => { const at = A(c, e.at, 0); if (t < at) return null; const [iw, ih, dk0] = SHOTS[e.src] || [1600, 900, 0]; const dark = e.dark ?? !!dk0; const w = e.w || 1440; const sc = w / iw; const top = e.top || 0; const vh = (e.crop || ih - top) * sc;
  const k = eo5(seg(t, at, at + .6)); const z = lerp(1, e.push ?? 1.035, clamp((t - at) / Math.max(3, sd - at)));
  return <AbsoluteFill>{e.veil && <AbsoluteFill style={{background: `rgba(6,6,7,${e.veil * clamp(k * 1.5)})`}}/>}<AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${e.dx || 0}px, ${(e.dy || 0) + (1 - k) * 34}px) scale(${z})`, opacity: clamp(k * 1.5)}}>
    <div style={{width: w, height: vh + (e.cap ? 26 : 0), position: 'relative', borderRadius: e.radius ?? 14, overflow: 'hidden', background: dark ? '#10141a' : '#fff', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.09)'}}>
      <div style={{width: w, height: vh, overflow: 'hidden'}}><Img src={staticFile(`a/shots/${e.src}.png`)} style={{width: w, height: ih * sc, display: 'block', marginTop: -top * sc}}/></div>
      {(e.hl || []).map((q, i) => { const qa = A(c, q.at, 0); const kk = eo(seg(t, qa, qa + (q.d || .5))); const [x, y, bw, bh] = q.b;
        return kk > 0 ? <div key={i} style={{position: 'absolute', left: x * sc - 5, top: (y - top) * sc - 3, width: (bw * sc + 10) * kk, height: bh * sc + 6, background: dark ? TH.hlDark : TH.hl, mixBlendMode: dark ? 'screen' : 'multiply', borderRadius: 5}}/> : null; })}
      {e.cap && <div style={{position: 'absolute', right: 0, bottom: 0, padding: '2px 14px 6px 12px', ...fin(t, at + .5, .5)}}><Tx s={14} c={dark ? '#8f959d' : '#757a80'} f={TH.font} style={{whiteSpace: 'nowrap'}}>{e.cap}</Tx></div>}
    </div></AbsoluteFill></AbsoluteFill>; };

// a person: the photograph (supplied by the channel owner, never fetched, never altered) in a soft frame, a short accent dash, the name, one quiet line.
// With no photograph there is no frame and no placeholder: the name stands alone.
const ZWho = ({t, c, e}) => { const at = A(c, e.at, .2); if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const pw = e.pw ?? 400, phh = e.ph ?? 500; const na = A(c, e.nameAt, at + .25);
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 80, transform: `translate(${e.dx || 0}px, ${e.dy || 0}px)`}}>
    {e.photo && <div style={{width: pw, height: phh, borderRadius: e.round ? '50%' : 16, overflow: 'hidden', flexShrink: 0, position: 'relative', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.1)', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 20}px)`}}>
      <Img src={staticFile(`a/photos/${e.photo}.${e.ext || 'jpg'}`)} style={{width: pw, height: phh, objectFit: 'cover', objectPosition: e.pos || '50% 22%', transform: `scale(${lerp(1.03, 1.1, clamp((t - at) / 9))})`}}/>
      {e.note && <div style={{position: 'absolute', right: 10, bottom: 8}}><Tx s={14} c={'rgba(255,255,255,.7)'} style={{textShadow: '0 1px 6px rgba(0,0,0,.95)'}}>{e.note}</Tx></div>}</div>}
    <div style={{maxWidth: e.tw ?? 900}}>
      {e.top && <div style={fin(t, na - .1, .5)}><Tx s={30} c={TH.dim} style={{marginBottom: 22}}>{e.top}</Tx></div>}
      <Dash t={t} at={na}/><div style={up_(t, na + .05)}><Tx s={e.s ?? 78} w={TH.labW} lh={1.1} style={{whiteSpace: 'pre'}}>{e.name}</Tx></div>
      {e.role && <div style={up_(t, A(c, e.roleAt, na + .2))}><Tx s={32} c={TH.sub} style={{marginTop: 14, whiteSpace: 'pre'}}>{rich(e.role)}</Tx></div>}
      {e.quote && <div style={up_(t, A(c, e.quoteAt, na + .8))}><Tx s={e.qs ?? 50} lh={1.3} style={{marginTop: 44, maxWidth: e.tw ?? 900}}>{rich(e.quote)}</Tx></div>}
    </div></AbsoluteFill>; };

// a few points on one plain line (years, attempts): each lands on its word; one that failed turns red and says so
const ZLine = ({t, c, e}) => { const at = A(c, e.at, .2); if (t < at) return null; const w = e.w || 1240, n = e.items.length; const st = n > 1 ? w / (n - 1) : 0; const x0 = (1920 - w) / 2, y = e.y ?? 560; const last = Math.max(...e.items.map(i => A(c, i.at, at)));
  const kl = eo(seg(t, at, Math.max(at + .8, last + .3)));
  return <AbsoluteFill>
    {e.cap && <div style={{position: 'absolute', left: 0, top: y - 190 - (e.ls ?? 50) * 1.2, width: 1920, textAlign: 'center', ...fin(t, at, .5)}}><Tx s={36} c={TH.sub}>{rich(e.cap)}</Tx></div>}
    <div style={{position: 'absolute', left: x0, top: y - 1.5, width: w * kl, height: 3, background: 'rgba(255,255,255,.22)', borderRadius: 2}}/>
    {e.items.map((it, i) => { const a = A(c, it.at, at + i * .4); const k = eo5(seg(t, a, a + .45)); const bad = it.badAt != null && t >= A(c, it.badAt); const col = bad ? TH.red : TH.text; const x = x0 + i * st;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: 11, background: col, transform: `scale(${k})`, boxShadow: '0 0 0 7px rgba(10,10,11,1)'}}/>
        <div style={{position: 'absolute', left: x - 240, top: y - 58 - (e.ls ?? 50) * 1.2, width: 480, textAlign: 'center', ...up_(t, a, .45, 10)}}><Tx s={e.ls ?? 50} w={TH.headW} c={TH.text} f={TH.numFont} lh={1.1}>{it.label}</Tx></div>
        <div style={{position: 'absolute', left: x - 240, top: y + 40, width: 480, textAlign: 'center', ...fin(t, a + .15, .4)}}><Tx s={e.ss ?? 27} c={TH.sub}>{it.sub}</Tx>
          {it.bad && <div style={fin(t, A(c, it.badAt), .3)}><Tx s={27} w={700} c={TH.red} style={{marginTop: 8}}>{it.bad}</Tx></div>}</div></React.Fragment>; })}
    {e.foot && <div style={{position: 'absolute', left: 0, top: y + 190, width: 1920, textAlign: 'center', ...up_(t, A(c, e.footAt, last + .6))}}><Tx s={46} c={TH.text}>{rich(e.foot)}</Tx></div>}
  </AbsoluteFill>; };

// a sentence in type: a short verified quote with who said it, or a plain statement (a paraphrase says so in its small line)
const ZWords = ({t, c, e}) => { const at = A(c, e.at, .25); if (t < at) return null; const ta = A(c, e.typeAt, at); const typed = e.type ? Math.floor(clamp((t - ta) / (e.type === true ? 2.2 : e.type)) * plainLen(e.text)) : null;
  return <AbsoluteFill>{e.veil && <AbsoluteFill style={{background: `rgba(6,6,7,${e.veil * seg(t, at, at + .5)})`}}/>}<Col dy={e.dy ?? -8} dx={e.dx}>{e.top && <div style={fin(t, at, .5)}><Tx s={30} c={e.veil ? TH.sub : TH.dim} style={{marginBottom: 30}}>{e.top}</Tx></div>}
    <div style={{maxWidth: e.w ?? 1360, textAlign: 'center', ...(e.type ? {} : up_(t, A(c, e.textAt, at + .05), .6))}}><Tx s={e.s ?? 74} w={e.wt ?? TH.labW} lh={1.22} style={{whiteSpace: 'pre-line'}}>{typed != null ? richN(e.text, typed) : rich(e.text)}</Tx></div>
    {e.by && <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 40, ...fin(t, A(c, e.byAt, (e.type ? ta + 2.3 : at + .7)), .5)}}><Tx s={30} c={TH.sub}>{e.by}</Tx></div>}</Col></AbsoluteFill>; };

// a short quiet list on one card (a list in the company's own app, not a diagram): rows arrive on their words; the row being spoken is lit
const ZList = ({t, c, e}) => { const at = A(c, e.at, .2); if (t < at) return null; const w = e.w ?? 760; const k = eo5(seg(t, at, at + .5)); const rows = e.items;
  const cur = rows.reduce((m, r, i) => t >= A(c, r.at, at) ? i : m, -1);
  return <AbsoluteFill>{e.veil && <AbsoluteFill style={{background: `rgba(6,6,7,${e.veil * clamp(k * 1.4)})`}}/>}<AbsoluteFill style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: e.side === 'right' ? 'flex-end' : e.side === 'left' ? 'flex-start' : 'center', padding: '0 140px', transform: `translateY(${(e.dy || 0) + (1 - k) * 22}px)`, opacity: clamp(k * 1.4)}}>
    <div style={{width: w, background: TH.card, borderRadius: 20, boxShadow: '0 40px 110px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', padding: '14px 0'}}>
      {e.title && <div style={{padding: '18px 40px 20px'}}><Tx s={26} c={TH.dim}>{e.title}</Tx></div>}
      {rows.map((r, i) => { const a = A(c, r.at, at + i * .3); const on = t >= a; const kk = eo5(seg(t, a, a + .4));
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 40px', borderTop: i || e.title ? '1px solid rgba(255,255,255,.07)' : 'none', opacity: on ? 1 : .28}}>
          <div style={{width: 14, height: 14, borderRadius: 7, background: i === cur ? TH.accent : on ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.2)', transform: `scale(${on ? lerp(1.6, 1, kk) : 1})`}}/>
          <Tx s={e.s ?? 44} w={i === cur ? TH.headW : 400} c={on ? TH.text : TH.sub} style={{flex: 1}}>{r.text}</Tx>{r.note && <Tx s={26} c={TH.dim}>{r.note}</Tx>}</div>; })}
    </div></AbsoluteFill></AbsoluteFill>; };

// two or three people side by side: round photographs (supplied by the channel owner), names, one quiet line each; someone without a photograph is a name alone
const ZPair = ({t, c, e}) => { const at = A(c, e.at, .2); if (t < at) return null; const sz = e.size ?? 300;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', gap: e.gap ?? 150, paddingTop: e.top ?? (540 - sz * .5 - 90)}}>
    {e.items.map((p, i) => { const a = A(c, p.at, at + i * .5); const k = eo5(seg(t, a, a + .55));
      return <div key={i} style={{width: sz + 160, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < a ? 0 : clamp(k * 1.4), transform: `translateY(${(1 - k) * 18}px)`}}>
        {p.photo ? <div style={{width: sz, height: sz, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,.65), 0 0 0 1px rgba(255,255,255,.1)'}}><Img src={staticFile(`a/photos/${p.photo}.jpg`)} style={{width: sz, height: sz, objectFit: 'cover', objectPosition: p.pos || '50% 25%'}}/></div>
          : <div style={{width: sz, height: sz, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}></div>}
        <Tx s={e.s ?? 50} w={TH.labW} style={{marginTop: 34, textAlign: 'center', whiteSpace: 'pre'}}>{p.name}</Tx>
        {p.role && <Tx s={27} c={TH.sub} style={{marginTop: 10, textAlign: 'center', whiteSpace: 'pre'}}>{rich(p.role)}</Tx>}</div>; })}
  </AbsoluteFill>; };

// a plain dark veil over whatever is already there (a map, a photograph), so the next beat stands alone
const ZVeil = ({t, c, e}) => { const at = A(c, e.at, 0); return t < at ? null : <AbsoluteFill style={{background: `rgba(8,8,9,${(e.o ?? .86) * seg(t, at, at + (e.d ?? .5))})`}}/>; };

export const ED = {zvid: ZVid, zveil: ZVeil, zpair: ZPair, zphoto: ZPhoto, zdate: ZDate, znum: ZNum, zshot: ZShot, zwho: ZWho, zline: ZLine, zwords: ZWords, zlist: ZList};

// the chapter card: the part number, the title typed out, the chapter's question under it. Over one real photograph when the film has one for the chapter.
export const EdChapter = ({t, n, title, q, photo, pos = '50% 50%', b = .6, cap, pfit = 'cover', side, qFirst}) => { const left = !!photo || side === 'left'; const ts = TH.chapS ?? 150;
  // two orders: the title typed first with the question under it (over a photograph), or the question typed alone first and then the part and its title (the approved film's card)
  const T0 = qFirst ? 4.1 : .9; const per = qFirst ? .75 / title.length : .075; const typed = Math.floor(clamp((t - T0) / (title.length * per)) * title.length); const done = T0 + title.length * per;
  const cur = t > T0 - .2 && t < done + .9 && Math.floor(t * 2.4) % 2 === 0; const qn = qFirst ? Math.floor(clamp((t - .7) / 1.9) * q.length) : Math.floor(clamp((t - done - .7) / (q.length * .035)) * q.length);
  const qo = qFirst ? 1 - seg(t, 3.2, 3.6) : 1; const qcur = qFirst && t > .4 && t < 3.2 && (qn < q.length || Math.floor(t * 2.4) % 2 === 0);
  const caret = (on, h) => <span style={{display: 'inline-block', width: Math.max(4, h * .045), height: h * .74, marginLeft: 8, marginRight: -(8 + Math.max(4, h * .045)), verticalAlign: 'baseline', transform: `translateY(${h * .06}px)`, background: on ? TH.accent : 'transparent'}}/>;
  return <AbsoluteFill>
    {photo && <AbsoluteFill style={{opacity: seg(t, 0, 1)}}>{pfit !== 'cover' && <AbsoluteFill style={{background: '#000'}}/>}
      <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: pfit, objectPosition: pos, transform: `scale(${lerp(pfit === 'cover' ? 1.1 : 1.05, pfit === 'cover' ? 1.02 : 1.0, clamp(t / 10))})`, filter: `brightness(${b}) saturate(.95)`}}/>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,6,7,.86) 0%, rgba(6,6,7,.6) 36%, rgba(6,6,7,.08) 70%, rgba(6,6,7,.16) 100%)'}}/>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 80% at 50% 46%, rgba(6,6,7,0) 50%, rgba(6,6,7,.5) 100%)'}}/></AbsoluteFill>}
    {qFirst && qo > 0 && <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: qo * seg(t, .3, .6), transform: 'translateY(-10px)'}}>
      <Tx s={66} w={TH.labW} lh={1.2} style={{whiteSpace: 'pre'}}>{q.slice(0, qn)}{caret(qcur, 66)}<span style={{opacity: 0}}>{q.slice(qn)}</span></Tx></AbsoluteFill>}
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: left ? 'flex-start' : 'center', paddingLeft: left ? 150 : 0, transform: 'translateY(-16px)'}}>
      <div style={fin(t, T0 - .6, .5)}><Tx s={28} w={700} c={TH.accent} up ls={12} style={{marginBottom: 26}}>Part {n}</Tx></div>
      <Tx s={ts} w={TH.chapW ?? TH.headW} lh={1.04} up={TH.chapUp} ls={TH.chapUp ? ts * .015 : undefined} style={{whiteSpace: 'pre', textShadow: photo ? '0 8px 50px rgba(0,0,0,.7)' : 'none'}}>{title.slice(0, typed)}{caret(cur, ts)}<span style={{opacity: 0}}>{title.slice(typed)}</span></Tx>
      {!qFirst && <div style={{marginTop: 34, height: 60}}><Tx s={46} c={photo ? 'rgba(255,255,255,.86)' : TH.sub} style={{whiteSpace: 'pre', textShadow: photo ? '0 3px 26px rgba(0,0,0,.8)' : 'none'}}>{q.slice(0, qn)}</Tx></div>}
      {qFirst && <div style={{marginTop: 30, height: 60, ...fin(t, done + .5, .7)}}><Tx s={40} c={TH.sub} style={{whiteSpace: 'pre'}}>{q}</Tx></div>}
    </AbsoluteFill>
    {cap && <div style={{position: 'absolute', right: 30, bottom: 20, ...fin(t, 1.2, .6)}}><Tx s={15} c={'rgba(255,255,255,.62)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)'}}>{cap}</Tx></div>}
  </AbsoluteFill>; };
