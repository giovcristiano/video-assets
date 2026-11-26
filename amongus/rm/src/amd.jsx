// The Among Us film's own devices: things that only make sense in a film about this game. None of them draws a character:
// the crew appear only in Innersloth's own footage and screenshots (press kit), never redrawn.
//   zclip   real gameplay footage (Innersloth's public-use B-roll) filling the frame
//   ztask   the game's task bar, used as the film's progress bar (months of development, players, updates)
//   zeject  the eject screen's grammar: stars drifting, one white line typed out letter by letter
//   AuChapter  the chapter card, set the way the game reveals your role
import React from 'react';
import {AbsoluteFill, Img, staticFile, OffthreadVideo, Freeze} from 'remotion';
import {clamp, seg, eo, eo5, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const Tx = ({children, s = 40, w = 400, c = TH.text, f = TH.font, lh = 1.2, ls, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, lineHeight: lh, letterSpacing: ls, ...style}}>{children}</div>;
const rich = (s, ac = TH.accent) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p);
const pad4 = n => String(n).padStart(4, '0');

export const ZClip = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + (e.fade ?? .5)); const fr = Math.min(e.n - 1, (e.from || 0) + Math.floor((t - at) * 30 * (e.rate ?? 1)));
  const k = clamp((t - at) / Math.max(2.5, sd - at)); const zm = e.zoom || [1.0, 1.05]; const la = A(c, e.labAt, at + .5);
  const dim = e.dim ? lerp(1, e.dim[1], seg(t, A(c, e.dim[0]) - .3, A(c, e.dim[0]) + .3)) : 1;
  return <AbsoluteFill style={{opacity: o, background: '#000'}}>
    <Img src={staticFile(`a/clips/${e.src}/${pad4(fr + 1)}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', transformOrigin: e.org || '50% 50%', transform: `scale(${lerp(zm[0], zm[1], k)})`, filter: `brightness(${(e.b ?? .96) * dim})`}}/>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 84% 82% at 50% 46%, rgba(4,5,10,0) 52%, rgba(4,5,10,${e.vig ?? .5}) 100%)`}}/>
    {e.label && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,5,10,.82) 0%, rgba(4,5,10,.36) 24%, rgba(4,5,10,0) 46%)'}}/>}
    {e.label && <div style={{position: 'absolute', left: 120, bottom: 104}}>
      <div style={{width: 56 * eo5(seg(t, la, la + .45)), height: 4, background: TH.accent, marginBottom: 20, borderRadius: 2}}/>
      <div style={{opacity: seg(t, la + .05, la + .5), transform: `translateY(${(1 - eo5(seg(t, la + .05, la + .6))) * 16}px)`}}><Tx s={e.ls ?? 60} w={TH.labW} lh={1.12} style={{textShadow: '0 3px 30px rgba(0,0,0,.8)', whiteSpace: 'pre'}}>{rich(e.label)}</Tx></div>
      {e.sub && <div style={{opacity: seg(t, la + .3, la + .8)}}><Tx s={28} c={'rgba(255,255,255,.8)'} style={{marginTop: 12, textShadow: '0 2px 16px rgba(0,0,0,.85)'}}>{e.sub}</Tx></div>}</div>}
    <div style={{position: 'absolute', right: 30, bottom: 20, opacity: seg(t, at + .6, at + 1.2)}}><Tx s={15} c={'rgba(255,255,255,.62)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)'}}>{e.credit || 'Among Us footage · Innersloth press kit'}</Tx></div>
  </AbsoluteFill>; };

// real footage from a video file (Innersloth's public-use B-roll and trailers, converted to 1080p in rm/public/a/vid): same look as zclip
export const ZVid = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + (e.fade ?? .5)); const fr = Math.max(0, Math.min(Math.round(((e.len || 999) - (e.frm || 0) - .2) * 30), Math.round((t - at) * 30 * (e.rate ?? 1))));
  const k = clamp((t - at) / Math.max(2.5, sd - at)); const zm = e.zoom || [1.0, 1.05]; const la = A(c, e.labAt, at + .5);
  const dim = e.dim ? lerp(1, e.dim[1], seg(t, A(c, e.dim[0]) - .3, A(c, e.dim[0]) + .3)) : 1;
  return <AbsoluteFill style={{opacity: o, background: '#000'}}>
    <Freeze frame={fr}><OffthreadVideo muted src={staticFile(`a/vid/${e.src}.mp4`)} startFrom={Math.round((e.frm || 0) * 30)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', transformOrigin: e.org || '50% 50%', transform: `scale(${lerp(zm[0], zm[1], k)})`, filter: `brightness(${(e.b ?? .96) * dim})`}}/></Freeze>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 84% 82% at 50% 46%, rgba(4,5,10,0) 52%, rgba(4,5,10,${e.vig ?? .5}) 100%)`}}/>
    {e.label && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,5,10,.82) 0%, rgba(4,5,10,.36) 24%, rgba(4,5,10,0) 46%)'}}/>}
    {e.label && <div style={{position: 'absolute', left: 120, bottom: 104}}>
      <div style={{width: 56 * eo5(seg(t, la, la + .45)), height: 4, background: TH.accent, marginBottom: 20, borderRadius: 2}}/>
      <div style={{opacity: seg(t, la + .05, la + .5), transform: `translateY(${(1 - eo5(seg(t, la + .05, la + .6))) * 16}px)`}}><Tx s={e.ls ?? 60} w={TH.labW} lh={1.12} style={{textShadow: '0 3px 30px rgba(0,0,0,.8)', whiteSpace: 'pre'}}>{rich(e.label)}</Tx></div>
      {e.sub && <div style={{opacity: seg(t, la + .3, la + .8)}}><Tx s={28} c={'rgba(255,255,255,.8)'} style={{marginTop: 12, textShadow: '0 2px 16px rgba(0,0,0,.85)'}}>{e.sub}</Tx></div>}</div>}
    <div style={{position: 'absolute', right: 30, bottom: 20, opacity: seg(t, at + .6, at + 1.2)}}><Tx s={15} c={'rgba(255,255,255,.62)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)'}}>{e.credit || 'Among Us footage · Innersloth press kit'}</Tx></div>
  </AbsoluteFill>; };

// the task bar: a title, a row of segments in a grey frame that fill green on their cues, a label at each end, one quiet line under it
export const ZTask = ({t, c, ...e}) => { const at = A(c, e.at, .2); if (t < at) return null; const k = eo5(seg(t, at, at + .55)); const w = e.w ?? 1240, n = e.n ?? 7; const fills = e.fills || [];
  const drains = e.drains || [];
  const done = i => { const f = fills[i]; if (f == null) return 0; const up = eo(seg(t, A(c, f), A(c, f) + .32)); const dr = drains[i] != null ? eo(seg(t, A(c, drains[i]), A(c, drains[i]) + .4)) : 0; return up * (1 - dr); };
  const tv = (e.vals || []).reduce((m, x) => t >= A(c, x.at) ? x : m, null);
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${-10 + (1 - k) * 20}px)`, opacity: clamp(k * 1.4)}}>
    {e.top && <Tx s={30} c={TH.dim} style={{marginBottom: 14}}>{e.top}</Tx>}
    {(tv ? tv.top : e.top2) && <Tx s={34} c={TH.sub} style={{marginBottom: 6, marginTop: -6}}>{tv ? tv.top : e.top2}</Tx>}{e.title && <Tx s={e.s ?? 104} w={TH.headW} lh={1.08} style={{marginBottom: 54, whiteSpace: 'pre'}}>{rich(tv ? tv.text : e.title)}</Tx>}
    <div style={{width: w, padding: 10, borderRadius: 14, background: '#3b4743', boxShadow: '0 0 0 5px #aab7b3, 0 0 0 9px #0c0f12, 0 30px 90px rgba(0,0,0,.6)', display: 'flex', gap: 8}}>
      {Array.from({length: n}, (_, i) => <div key={i} style={{flex: 1, height: 58, borderRadius: 6, background: '#27302d', overflow: 'hidden'}}><div style={{width: `${done(i) * 100}%`, height: 58, background: `linear-gradient(180deg, #6cf06f 0%, ${TH.green} 45%, #2fae36 100%)`}}/></div>)}
    </div>
    <div style={{width: w + 20, display: 'flex', justifyContent: 'space-between', marginTop: 24}}>
      <Tx s={30} w={600} c={TH.text}>{e.left || ''}</Tx>
      <div style={{opacity: e.rightAt != null ? seg(t, A(c, e.rightAt), A(c, e.rightAt) + .4) : 1}}><Tx s={30} w={600} c={TH.text}>{e.right || ''}</Tx></div></div>
    {e.sub && <div style={{opacity: seg(t, A(c, e.subAt, at + .8), A(c, e.subAt, at + .8) + .5)}}><Tx s={38} c={TH.sub} style={{marginTop: 40}}>{rich(e.sub)}</Tx></div>}
  </AbsoluteFill>; };

// the eject screen's grammar: black space, a few stars drifting sideways, one white line typed out; a quiet second line after it
const STARS = Array.from({length: 90}, (_, i) => { const r = n => { const x = Math.sin((i + 1) * n) * 43758.5453; return x - Math.floor(x); }; return {x: r(12.9898), y: r(78.233), s: 1 + r(39.425) * 2.6, v: .25 + r(93.989) * .9, o: .35 + r(51.7) * .65}; });
export const ZEject = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + .35); const ta = A(c, e.typeAt, at + .35); const txt = String(e.text); const n = Math.floor(clamp((t - ta) / (e.type ?? 1.4)) * txt.length);
  return <AbsoluteFill style={{background: '#000', opacity: o}}>
    {STARS.map((s, i) => <div key={i} style={{position: 'absolute', left: ((s.x * 1920 + (t - at) * 26 * s.v) % 1960) - 20, top: s.y * 1080, width: s.s, height: s.s, borderRadius: s.s, background: '#fff', opacity: s.o}}/>)}
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <Tx s={e.s ?? 62} w={600} style={{whiteSpace: 'pre'}}>{txt.slice(0, n)}<span style={{opacity: 0}}>{txt.slice(n)}</span></Tx>
      {e.sub && <div style={{opacity: seg(t, A(c, e.subAt, ta + 1.6), A(c, e.subAt, ta + 1.6) + .4)}}><Tx s={40} c={TH.sub} style={{marginTop: 26}}>{rich(e.sub, TH.red)}</Tx></div>}
    </AbsoluteFill></AbsoluteFill>; };

// the chapter card, set the way the game tells you your role: black, the word in cyan pixel type with a glow rising under it, one line under it with one word in the Impostor's red
export const AuChapter = ({t, n, title, q}) => { const a = .5; const k = seg(t, a, a + 1.1); const g = eo5(seg(t, a, a + 2.2)); const qa = a + 1.9;
  return <AbsoluteFill style={{background: '#000'}}>
    <div style={{position: 'absolute', left: 160, top: 420 + (1 - g) * 160, width: 1600, height: 760, background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(125,249,243,${.34 * g}) 0%, rgba(125,249,243,${.1 * g}) 45%, rgba(125,249,243,0) 100%)`}}/>
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'translateY(-30px)'}}>
      <div style={{opacity: seg(t, .25, .8)}}><Tx s={44} f={TH.pix} c={'rgba(255,255,255,.8)'} ls={2}>Part {n}</Tx></div>
      <div style={{opacity: k, transform: `scale(${lerp(.94, 1, eo5(k))})`}}><Tx s={230} f={TH.pix} c={TH.accent} lh={1.0} ls={2} style={{textShadow: '0 0 60px rgba(125,249,243,.35)', whiteSpace: 'pre'}}>{title}</Tx></div>
      <div style={{opacity: seg(t, qa, qa + .6), marginTop: 22}}><Tx s={58} f={TH.pix} c={'#fff'} ls={1} style={{whiteSpace: 'pre'}}>{rich(q, TH.red)}</Tx></div>
    </AbsoluteFill></AbsoluteFill>; };

// ---------------------------------------------------------------------------------------------------------------------------------------
// Animations only this film could have: the game's own vocabulary (its tasks, its meeting, its sabotage, its eject screen), redrawn as original
// flat designs in the film's type and colours. Objects only: wires, a card reader, a keypad, a fuel can, a chat log. Never a character.
const PANEL = {background: '#c5ccd3', borderRadius: 26, boxShadow: '0 0 0 7px #151821, 0 40px 110px rgba(0,0,0,.65), inset 0 -10px 0 rgba(0,0,0,.12)'};
const INK = '#151821';
const WCOL = ['#ff3b3b', '#2f6bff', '#ffd23b', '#ff5fd2', '#44d94a'];
const Wrap = ({t, at, children, dy = 0}) => { const k = eo5(seg(t, at, at + .55)); return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.4), transform: `translateY(${dy + (1 - k) * 26}px)`}}>{children}</AbsoluteFill>; };
const Head = ({top, title}) => <>{top && <Tx s={30} c={TH.dim} style={{marginBottom: 12}}>{top}</Tx>}{title && <Tx s={64} w={TH.headW} lh={1.1} style={{marginBottom: 40, whiteSpace: 'pre', textAlign: 'center'}}>{rich(title)}</Tx>}</>;

// the wires task: each link in a chain is a wire that crosses the panel and plugs in on its cue; the label by its socket lights when it lands
export const ZWires = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const n = e.items.length; const W = e.w ?? 1380, rowH = 112, H = n * rowH + 70; const ord = e.order || [2, 0, 3, 1, 4].filter(i => i < n);
  const lx = 150, rx = W - 560; const yL = i => 62 + i * rowH + 20, yR = j => 62 + j * rowH + 20;
  return <Wrap t={t} at={at}><Head top={e.top} title={e.title}/>
    <div style={{...PANEL, width: W, height: H, position: 'relative'}}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {e.items.map((it, i) => { const j = ord.indexOf(i); const a = A(c, it.at, at + .6 + i * .5); const k = eo(seg(t, a - .45, a)); const x1 = lx, y1 = yL(i), x2 = rx, y2 = yR(j); const mx = (x1 + x2) / 2;
          const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`; const len = 1400;
          return <g key={i}><rect x={40} y={y1 - 22} width={lx - 40} height={44} rx={8} fill={WCOL[i % 5]} stroke={INK} strokeWidth={6}/>
            <rect x={rx} y={y2 - 22} width={90} height={44} rx={8} fill={k >= 1 ? WCOL[i % 5] : '#8d959e'} stroke={INK} strokeWidth={6}/>
            {k > 0 && <><path d={d} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)}/>
              <path d={d} fill="none" stroke={WCOL[i % 5]} strokeWidth={18} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)}/></>}</g>; })}
      </svg>
      {e.items.map((it, i) => { const j = ord.indexOf(i); const a = A(c, it.at, at + .6 + i * .5); const on = t >= a;
        return <div key={i} style={{position: 'absolute', left: rx + 112, top: yR(j) - 30, opacity: on ? 1 : .32, transform: `scale(${on ? lerp(1.06, 1, eo5(seg(t, a, a + .35))) : 1})`, transformOrigin: '0 50%'}}>
          <Tx s={e.s ?? 40} w={on ? 800 : 600} c={INK} style={{whiteSpace: 'pre'}}>{it.text}</Tx></div>; })}
    </div>
    {e.sub && <div style={{opacity: seg(t, A(c, e.subAt, at + 1), A(c, e.subAt, at + 1) + .5)}}><Tx s={34} c={TH.sub} style={{marginTop: 34}}>{rich(e.sub)}</Tx></div>}</Wrap>; };

// the download task: files cross from one folder to the other while the counter runs; a second target can follow on its own cue
const Folder = ({x, label}) => <div style={{position: 'absolute', left: x, top: 40, width: 230, textAlign: 'center'}}>
  <div style={{width: 230, height: 160, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: 0, width: 96, height: 40, background: '#e8b33a', borderRadius: '12px 12px 0 0', boxShadow: `0 0 0 6px ${INK}`}}/>
    <div style={{position: 'absolute', left: 0, top: 26, width: 230, height: 134, background: '#f4c64e', borderRadius: 14, boxShadow: `0 0 0 6px ${INK}`}}/></div>
  <Tx s={28} w={700} c={INK} style={{marginTop: 16}}>{label}</Tx></div>;
export const ZData = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const W = 1320, H = 390; const a1 = A(c, e.runAt, at + .4), d1 = e.dur ?? 1.4; const a2 = e.to2 != null ? A(c, e.at2, a1 + 3) : null;
  let v = lerp(e.from || 0, e.to, eo(seg(t, a1, a1 + d1))); if (a2 != null && t >= a2) v = lerp(e.to, e.to2, eo(seg(t, a2, a2 + d1)));
  const run = (t >= a1 && t < a1 + d1 + .3) || (a2 != null && t >= a2 && t < a2 + d1 + .3); const pk = a2 != null && t >= a2 ? seg(t, a2, a2 + d1) : seg(t, a1, a1 + d1);
  const cap = a2 != null && t >= a2 ? (e.cap2 || e.cap) : e.cap;
  return <Wrap t={t} at={at}>{cap && <Tx s={36} c={TH.sub} style={{marginBottom: 8}}>{rich(cap)}</Tx>}
    <Tx s={230} w={TH.numW} lh={1.05} ls={-3} style={{marginBottom: 34, fontFeatureSettings: '"tnum" 1'}}>{e.dec ? v.toFixed(e.dec) : Math.round(v).toLocaleString('en-US')}<span style={{color: TH.accent}}>{e.unit || ''}</span></Tx>
    <div style={{...PANEL, width: W, height: H, position: 'relative', overflow: 'hidden'}}>
      <Folder x={90} label={e.left || 'App stores'}/><Folder x={W - 320} label={e.right || 'Phones'}/>
      {run && [0, 1, 2, 3, 4].map(i => { const ph_ = ((t * 1.6 + i * .2) % 1); const x = lerp(330, W - 420, ph_), y = 110 - Math.sin(ph_ * Math.PI) * 70;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 54, height: 68, background: '#fff', borderRadius: 6, boxShadow: `0 0 0 5px ${INK}`, transform: `rotate(${(ph_ - .5) * 40}deg)`}}/>; })}
      <div style={{position: 'absolute', left: 90, bottom: 30, width: W - 180, height: 30, borderRadius: 15, background: '#8d959e', boxShadow: `0 0 0 5px ${INK}`, overflow: 'hidden'}}><div style={{width: `${pk * 100}%`, height: 30, background: TH.green}}/></div>
    </div>
    {e.sub && <Tx s={32} c={TH.sub} style={{marginTop: 30}}>{e.sub}</Tx>}</Wrap>; };

// the meeting's vote: rows arrive on their words; when the vote lands, chips pile onto one row and it turns green
export const ZVote = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const W = e.w ?? 1240; const va = A(c, e.voteAt, at + 3);
  return <Wrap t={t} at={at}><Head top={e.top} title={e.title}/>
    <div style={{...PANEL, width: W, padding: '26px 30px'}}>
      {e.rows.map((r, i) => { const a = A(c, r.at, at + .3 + i * .3); const k = eo5(seg(t, a, a + .4)); const win = r.win && t >= va;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, height: 86, margin: '10px 0', padding: '0 26px', borderRadius: 16, background: win ? '#8ff09a' : '#eef1f4', boxShadow: `0 0 0 5px ${INK}`, opacity: t < a ? .0 : clamp(k * 1.5), transform: `translateX(${(1 - k) * -30}px)`}}>
          <div style={{width: 34, height: 34, borderRadius: 9, background: WCOL[i % 5], boxShadow: `0 0 0 4px ${INK}`}}/>
          <Tx s={40} w={800} c={INK} style={{flex: 1, whiteSpace: 'pre'}}>{r.text}</Tx>
          {r.win && <div style={{display: 'flex', gap: 8}}>{Array.from({length: e.votes ?? 7}, (_, j) => { const kk = eo5(seg(t, va + j * .09, va + j * .09 + .25)); return <div key={j} style={{width: 30, height: 30, borderRadius: 8, background: INK, transform: `scale(${kk})`}}/>; })}</div>}
          {r.note && <Tx s={26} w={700} c={'#5a626d'}>{r.note}</Tx>}</div>; })}
    </div>
    {e.sub && <div style={{opacity: seg(t, va + .5, va + 1)}}><Tx s={34} c={TH.sub} style={{marginTop: 30}}>{rich(e.sub)}</Tx></div>}</Wrap>; };

// ten players out in space: on the cue, nine drift away the way an ejected player does; one is left
export const ZTen = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ga = A(c, e.goAt, at + 1.2); const n = e.n ?? 10, keep = e.keep ?? 1;
  return <AbsoluteFill style={{background: '#000', opacity: seg(t, at, at + .4)}}>
    {STARS.map((s, i) => <div key={i} style={{position: 'absolute', left: ((s.x * 1920 + (t - at) * 26 * s.v) % 1960) - 20, top: s.y * 1080, width: s.s, height: s.s, borderRadius: s.s, background: '#fff', opacity: s.o}}/>)}
    {e.top && <div style={{position: 'absolute', left: 0, top: 200, width: 1920, textAlign: 'center'}}><Tx s={30} c={TH.dim}>{e.top}</Tx></div>}
    {Array.from({length: n}, (_, i) => { const gone = i >= keep; const g = gone ? seg(t, ga + (i - keep) * .13, ga + (i - keep) * .13 + 1.6) : 0; const x0 = 960 - (n - 1) * 62 + i * 124, y0 = 470;
      return <div key={i} style={{position: 'absolute', left: x0 + g * (700 + i * 60) - 38, top: y0 - g * (120 - i * 40) - 38, width: 76, height: 76, borderRadius: 22, background: gone ? '#dfe5ea' : TH.accent, opacity: 1 - g * .9, transform: `rotate(${g * (200 + i * 40)}deg) scale(${1 - g * .5})`}}/>; })}
    <div style={{position: 'absolute', left: 0, top: 640, width: 1920, textAlign: 'center', opacity: seg(t, A(c, e.textAt, ga + .4), A(c, e.textAt, ga + .4) + .5)}}><Tx s={e.s ?? 70} w={700} style={{whiteSpace: 'pre'}}>{rich(e.text)}</Tx>
      {e.sub && <Tx s={30} c={TH.sub} style={{marginTop: 18}}>{e.sub}</Tx>}</div>
  </AbsoluteFill>; };

// the card reader: the card is swiped on each cue; the little screen answers in red or green
export const ZSwipe = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const W = 1100; const cur = e.msgs.reduce((m, x, i) => t >= A(c, x.at) ? i : m, -1); const m = cur >= 0 ? e.msgs[cur] : null; const sa = m ? A(c, m.at) : 1e9; const sw = eo(seg(t, sa - .55, sa));
  return <Wrap t={t} at={at}><Head top={e.top} title={e.title}/>
    <div style={{...PANEL, width: W, height: 380, position: 'relative', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 60, top: 44, width: W - 120, height: 92, borderRadius: 14, background: '#10231a', boxShadow: `0 0 0 6px ${INK}`, display: 'flex', alignItems: 'center', padding: '0 30px'}}>
        <Tx s={52} f={TH.pix} c={m ? (m.ok ? '#5dff7a' : '#ff5a5a') : '#6f8f7b'} ls={2}>{m ? m.text : (e.idle || 'PLEASE SWIPE CARD')}</Tx></div>
      <div style={{position: 'absolute', left: 60, top: 196, width: W - 120, height: 26, borderRadius: 13, background: '#5a626d', boxShadow: `0 0 0 6px ${INK}`}}/>
      <div style={{position: 'absolute', left: 60, top: 300, width: 20, height: 20, borderRadius: 10, background: m && m.ok ? TH.green : '#3c424c', boxShadow: `0 0 0 5px ${INK}`}}/>
      <div style={{position: 'absolute', left: 100, top: 300, width: 20, height: 20, borderRadius: 10, background: m && !m.ok ? TH.red : '#3c424c', boxShadow: `0 0 0 5px ${INK}`}}/>
      <div style={{position: 'absolute', left: lerp(80, W - 400, m ? sw : 0), top: 170, width: 300, height: 180, borderRadius: 18, background: '#f3f6f8', boxShadow: `0 0 0 6px ${INK}, 0 14px 30px rgba(0,0,0,.35)`, padding: 22}}>
        <div style={{width: 70, height: 50, borderRadius: 8, background: TH.accent, boxShadow: `0 0 0 4px ${INK}`}}/><div style={{width: 200, height: 12, borderRadius: 6, background: '#aab2bb', marginTop: 26}}/><div style={{width: 130, height: 12, borderRadius: 6, background: '#aab2bb', marginTop: 14}}/></div>
    </div>
    {e.sub && <div style={{opacity: seg(t, A(c, e.subAt, at + 1), A(c, e.subAt, at + 1) + .5)}}><Tx s={36} c={TH.sub} style={{marginTop: 34}}>{rich(e.sub)}</Tx></div>}</Wrap>; };

// the keypad: a line is typed onto its screen key by key; a red X can cancel it on a later cue
export const ZKeypad = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const ta = A(c, e.typeAt, at + .4); const txt = String(e.text); const n = e.typed ? txt.length : Math.floor(clamp((t - ta) / (e.type ?? 1.2)) * txt.length); const ca = e.cancelAt != null ? A(c, e.cancelAt) : null; const dead = ca != null && t >= ca;
  const keys = '123456789X0✓'.split(''); const hit = !dead && n < txt.length && t >= ta ? (n * 5) % 9 : -1;
  return <Wrap t={t} at={at}><Head top={e.top}/>
    <div style={{display: 'flex', gap: 60, alignItems: 'center'}}>
      <div style={{...PANEL, width: 380, padding: 26, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
        {keys.map((k, i) => { const red = k === 'X', grn = k === '✓'; const down = (i === hit) || (red && dead && t < ca + .3);
          return <div key={i} style={{height: 84, borderRadius: 14, background: red ? (dead ? '#ff3b3b' : '#e58a8a') : grn ? '#9be0a1' : '#eef1f4', boxShadow: `0 0 0 5px ${INK}${down ? '' : ', 0 7px 0 #151821'}`, transform: `translateY(${down ? 7 : 0}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={40} w={800} c={INK}>{k}</Tx></div>; })}
      </div>
      <div><div style={{minWidth: 760, height: 190, borderRadius: 20, background: dead ? '#2a0e10' : '#10231a', boxShadow: `0 0 0 7px ${INK}, 0 30px 80px rgba(0,0,0,.6)`, display: 'flex', alignItems: 'center', padding: '0 44px'}}>
          <Tx s={e.s ?? 104} f={TH.pix} c={dead ? '#ff5a5a' : '#5dff7a'} ls={3} style={{whiteSpace: 'pre', textDecoration: dead ? 'line-through' : 'none'}}>{txt.slice(0, n)}<span style={{opacity: Math.floor(t * 2.4) % 2 ? 1 : 0}}>{n < txt.length ? '_' : ''}</span></Tx></div>
        {(e.sub || e.dead) && <div style={{marginTop: 30, height: 50}}><Tx s={38} w={dead ? 800 : 400} c={dead ? TH.red : TH.sub}>{dead ? (e.dead || 'Cancelled') : (e.sub || '')}</Tx></div>}</div>
    </div></Wrap>; };

// the fuel task: a can fills as the number beside it climbs
export const ZFuel = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const a = A(c, e.runAt, at + .5), d = e.dur ?? 1.6; const k = eo(seg(t, a, a + d)); const v = lerp(e.from || 0, e.to, k); const lvl = lerp((e.from || 0) / (e.max || e.to), e.to / (e.max || e.to), k);
  return <Wrap t={t} at={at}><div style={{display: 'flex', alignItems: 'center', gap: 110}}>
    <div style={{width: 330, height: 470, position: 'relative'}}>
      <div style={{position: 'absolute', left: 40, top: 0, width: 110, height: 50, borderRadius: '12px 12px 0 0', background: '#8d959e', boxShadow: `0 0 0 7px ${INK}`}}/>
      <div style={{position: 'absolute', left: 0, top: 50, width: 330, height: 420, borderRadius: 30, background: '#d7dde2', boxShadow: `0 0 0 7px ${INK}, 0 40px 100px rgba(0,0,0,.6)`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, bottom: 0, width: 330, height: 420 * lvl, background: 'linear-gradient(180deg, #ffe072 0%, #f4b72a 100%)', borderTop: `7px solid ${INK}`}}/>
        <div style={{position: 'absolute', left: 60, top: 60, width: 210, height: 110, borderRadius: 18, boxShadow: `inset 0 0 0 7px ${INK}`, opacity: .35}}/></div></div>
    <div>{e.cap && <Tx s={36} c={TH.sub} style={{marginBottom: 6}}>{rich(e.cap)}</Tx>}<Tx s={300} w={TH.numW} lh={1.02} ls={-4}>{Math.round(v)}</Tx>{e.sub && <Tx s={36} c={TH.sub} style={{marginTop: 10, whiteSpace: 'pre'}}>{rich(e.sub)}</Tx>}</div>
  </div></Wrap>; };

// sabotage: the frame pulses red at its edges, the way the ship does when something is wrong; one number in the middle
export const ZAlert = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const pulse = .5 + .5 * Math.sin((t - at) * 5.2); const na = A(c, e.numAt, at + .5); const v = e.to != null ? lerp(0, e.to, eo(seg(t, na, na + 1.1))) : 0;
  return <AbsoluteFill style={{opacity: seg(t, at, at + .35)}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(255,40,40,0) 45%, rgba(255,40,40,${.22 + .3 * pulse}) 100%)`}}/>
    <div style={{position: 'absolute', left: 0, top: 110, width: 1920, textAlign: 'center'}}><Tx s={54} f={TH.pix} c={`rgba(255,90,90,${.6 + .4 * pulse})`} ls={4}>{e.banner || 'SABOTAGE'}</Tx></div>
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      {e.cap && <Tx s={36} c={TH.sub} style={{marginBottom: 6}}>{e.cap}</Tx>}
      <div style={{opacity: seg(t, na, na + .3)}}><Tx s={e.s ?? 300} w={TH.numW} lh={1.05} ls={-4}>{e.to != null ? (e.dec ? v.toFixed(e.dec) : Math.round(v)) : rich(e.text, TH.red)}<span style={{color: TH.red}}>{e.unit || ''}</span></Tx></div>
      {e.sub && <div style={{opacity: seg(t, A(c, e.subAt, na + .8), A(c, e.subAt, na + .8) + .5)}}><Tx s={36} c={TH.sub} style={{marginTop: 12}}>{e.sub}</Tx></div>}
    </AbsoluteFill></AbsoluteFill>; };

// the meeting chat: real, verified quotes arrive as lines in a chat log, each with a colour chip and a name; the newest is lit
export const ZChat = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const W = e.w ?? 1500; const cur = e.msgs.reduce((m, x, i) => t >= A(c, x.at) ? i : m, -1);
  return <Wrap t={t} at={at}><Head top={e.top}/>
    <div style={{...PANEL, width: W, padding: '30px 34px', minHeight: 200}}>
      {e.msgs.map((m, i) => { const a = A(c, m.at, at + .5 + i); if (t < a) return null; const k = eo5(seg(t, a, a + .4));
        return <div key={i} style={{display: 'flex', gap: 22, alignItems: 'flex-start', margin: '12px 0', padding: '20px 26px', borderRadius: 18, background: i === cur ? '#ffffff' : '#e3e8ec', boxShadow: `0 0 0 5px ${INK}`, opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 22}px)`}}>
          <div style={{width: 44, height: 44, borderRadius: 12, background: WCOL[(m.col ?? i) % 5], boxShadow: `0 0 0 4px ${INK}`, flexShrink: 0, marginTop: 4}}/>
          <div><Tx s={26} w={800} c={'#5a626d'}>{m.who}</Tx><Tx s={e.s ?? 40} w={700} c={INK} lh={1.25} style={{marginTop: 4}}>{m.text}</Tx></div></div>; })}
    </div>
    {e.sub && <Tx s={28} c={TH.dim} style={{marginTop: 26}}>{e.sub}</Tx>}</Wrap>; };

export const AMK = {zclip: ZClip, zvid: ZVid, zwires: ZWires, zdata: ZData, zvote: ZVote, zten: ZTen, zswipe: ZSwipe, zkeypad: ZKeypad, zfuel: ZFuel, zalert: ZAlert, zchat: ZChat, ztask: ZTask, zeject: ZEject};
