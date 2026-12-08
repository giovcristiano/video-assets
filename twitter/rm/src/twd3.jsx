// Twitter devices, third set (26 Nov, after Gio's note on the list cards: "this square with text... just lazy, change it to animations specific to twitter").
// Each one replaces a bullet list with the thing itself happening, in the app's dark mode. Original drawings: no bird, no logo, no copied screen, no avatars.
//   access    the workforce as dots: about half light up and reach the users' data; one dot turns red (the complaint's claims)
//   staff     a team as dots, one dot = one person: one drops out, then twenty more; some of them had spoken up
//   adfeed    a feed with advertisers' slots in it: each slot goes dark as its advertiser pauses
//   links     a post being written with links to rival platforms: each is blocked, then the rule is withdrawn
//   thread    a thread: posts joined by the rail, typed one after another; a row can be a context note
//   limits    the daily reading limits as bars to scale: 600 raised to 800, and 8,000 for paying accounts
//   blackseq  the map: one country switching on and off in sequence, with what happened beside it
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP} from './oad.jsx';
import WM from './wmap.json';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font;
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, dim: BP.dim, text: BP.text, sub: BP.sub};
const col = (x, d = BP.text) => TONE[x] || x || d;
const Tiny = ({children, o = 1, style}) => <div style={{fontFamily: F, fontSize: 22, color: BP.dim, opacity: o, ...style}}>{children}</div>;
const Small = ({children, o = 1, c = BP.sub, s = 30, style}) => <div style={{fontFamily: F, fontSize: s, color: c, opacity: o, ...style}}>{children}</div>;
const typed = (text, k) => { const n = Math.floor(clamp(k) * text.length); return <>{text.slice(0, n)}<span style={{opacity: 0}}>{text.slice(n)}</span></>; };
const order = (n, salt = 3) => Array.from({length: n}, (_, i) => [rnd(i * 7.13 + salt), i]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

// ---- access: half (cue: about half light up), agent (cue: one turns red), labels
const Access = ({t, c, at, half, agent, n = 150, cols = 15, who = "Twitter's employees", data = "users' personal data", halfText = 'about half could reach it', agentText = 'and one, the FBI had warned, was an agent of Chinese intelligence', note}) => {
  const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const ha = A(c, half, a0 + 1), ga = agent != null ? A(c, agent) : null;
  const ord = React.useMemo(() => order(n), [n]); const lit = new Set(ord.slice(0, Math.round(n / 2 * eo(seg(t, ha, ha + 1.6)))));
  const gi = ord[7]; const D = 30, G = 14, X0 = 190, Y0 = 300; const px = i => X0 + (i % cols) * (D + G) + D / 2, py = i => Y0 + Math.floor(i / cols) * (D + G) + D / 2;
  const PX = 1200, PY = 290, PW = 530, PH = 470; const port = [PX, PY + PH / 2]; const hk = seg(t, ha, ha + 1.6); const red = ga != null && t >= ga; const rk = red ? eo5(seg(t, ga, ga + .5)) : 0;
  const glow = hk > 0 ? .25 + .75 * eo(hk) : 0;
  return <AbsoluteFill style={{opacity: k0}}>
    <div style={{position: 'absolute', left: X0, top: Y0 - 74}}><Small s={32}>{who}</Small></div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[...lit].map(i => <line key={'l' + i} x1={px(i)} y1={py(i)} x2={port[0]} y2={port[1]} stroke={i === gi && red ? BP.red : BP.blue} strokeOpacity={i === gi && red ? .9 : .13} strokeWidth={i === gi && red ? 3 : 1.6}/>)}
      {Array.from({length: n}, (_, i) => { const k = eo5(seg(t, a0 + .1 + (i % cols) * .025, a0 + .5 + (i % cols) * .025)); const on = lit.has(i); const isA = i === gi && red;
        return <g key={i} opacity={k}>{isA && <circle cx={px(i)} cy={py(i)} r={D / 2 + 8 + 10 * Math.abs(Math.sin((t - ga) * 4))} fill="none" stroke={BP.red} strokeOpacity={.55} strokeWidth={3}/>}
          <circle cx={px(i)} cy={py(i)} r={D / 2 - 1} fill={isA ? BP.red : on ? BP.blue : 'rgba(8,10,13,.6)'} stroke={isA ? BP.red : on ? BP.blue : BP.line2} strokeWidth={2}/></g>; })}
    </svg>
    <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 26, background: BP.p1, boxShadow: `inset 0 0 0 ${2 + 2 * glow}px ${glow > 0 ? `rgba(29,155,240,${.35 + .5 * glow})` : BP.line2}, 0 30px 80px rgba(0,0,0,.55)`, padding: '30px 36px', boxSizing: 'border-box'}}>
      <Small s={32} c={BP.text} style={{fontWeight: 600, marginBottom: 22}}>{data}</Small>
      {Array.from({length: 5}, (_, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '13px 0', borderTop: `1px solid ${BP.line}`}}>
        <div style={{width: 44, height: 44, borderRadius: '50%', background: '#2a3447'}}/><div style={{flex: 1}}><div style={{width: 150 + rnd(i * 3.1) * 130, height: 14, borderRadius: 7, background: '#3a4760'}}/><div style={{width: 250 + rnd(i * 5.3) * 110, height: 12, borderRadius: 6, background: '#2a3447', marginTop: 11}}/></div></div>)}
    </div>
    <div style={{position: 'absolute', left: X0, top: Y0 + 10 * (D + G) + 26, width: 1500}}>
      <div style={{fontFamily: F, fontWeight: 600, fontSize: 50, color: BP.text, opacity: seg(t, ha + .3, ha + .8)}}><span style={{color: BP.blue}}>{halfText.split(' ').slice(0, 2).join(' ')}</span> {halfText.split(' ').slice(2).join(' ')}</div>
      {ga != null && <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 16, opacity: rk, transform: `translateY(${(1 - rk) * 12}px)`}}><div style={{width: 22, height: 22, borderRadius: '50%', background: BP.red, flexShrink: 0}}/><div style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: BP.text}}>{agentText}</div></div>}
    </div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: X0, top: 1000}}>{note}</Tiny>}
  </AbsoluteFill>; };

// ---- staff: one (cue), more (cue), spoke (cue): one dot = one person
const Staff = ({t, c, at, one, more, spoke, n = 60, cols = 12, k20 = 20, oneText = 'an engineer, fired', moreText = 'then up to 20 others', spokeText = 'some had criticised him on internal channels', note}) => {
  const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const oa = A(c, one, a0 + 1), ma = A(c, more, oa + 2), sa = spoke != null ? A(c, spoke) : null;
  const ord = React.useMemo(() => order(n, 11), [n]); const first = ord[0], rest = ord.slice(1, 1 + k20); const D = 46, G = 24, W = cols * (D + G) - G, X0 = (1920 - W) / 2, Y0 = 210; const FY = 720;
  const slot = j => [X0 + (j % 12) * (D + G) + D / 2 + (j >= 12 ? (D + G) * 1.5 : 0), FY + Math.floor(j / 12) * (D + G) + D / 2];
  return <AbsoluteFill style={{opacity: k0}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={X0 - 30} y1={FY - 50} x2={X0 + W + 30} y2={FY - 50} stroke={BP.line2} strokeWidth={2} strokeDasharray="6 10" opacity={seg(t, oa - .2, oa + .2)}/>
      {Array.from({length: n}, (_, i) => { const hx = X0 + (i % cols) * (D + G) + D / 2, hy = Y0 + Math.floor(i / cols) * (D + G) + D / 2; const k = eo5(seg(t, a0 + .1 + (i % cols) * .03, a0 + .5 + (i % cols) * .03));
        const j = i === first ? 0 : rest.indexOf(i) >= 0 ? 1 + rest.indexOf(i) : -1; const fa = j === 0 ? oa : j > 0 ? ma + (j - 1) * .07 : null; const f = fa != null ? eo(seg(t, fa, fa + .7)) : 0; const [sx, sy] = j >= 0 ? slot(j) : [hx, hy];
        const x = lerp(hx, sx, f), y = lerp(hy, sy, f) - Math.sin(Math.PI * f) * 40; const gone = f > .02; const said = sa != null && j >= 0 && (j * 7) % 3 === 0 && t >= sa + (j % 5) * .08; const sk = said ? eo5(seg(t, sa + (j % 5) * .08, sa + (j % 5) * .08 + .35)) : 0;
        return <g key={i} opacity={k}>{gone && <circle cx={hx} cy={hy} r={D / 2 - 2} fill="none" stroke={BP.line} strokeWidth={2} strokeDasharray="4 6"/>}
          <circle cx={x} cy={y} r={D / 2 - 2} fill={gone ? 'rgba(240,80,110,.16)' : BP.blue} stroke={gone ? BP.red : BP.blue} strokeWidth={2.5}/>
          {said && <g transform={`translate(${x} ${y - D / 2 - 6}) scale(${sk})`} opacity={sk}><path d="M-15 -26 h30 a7 7 0 0 1 7 7 v10 a7 7 0 0 1 -7 7 h-18 l-8 9 v-9 h-4 a7 7 0 0 1 -7 -7 v-10 a7 7 0 0 1 7 -7 Z" fill={BP.p3} stroke="#cfd6e0" strokeWidth={2}/><line x1={-10} y1={-17} x2={10} y2={-17} stroke="#cfd6e0" strokeWidth={2.5} strokeLinecap="round"/><line x1={-10} y1={-10} x2={4} y2={-10} stroke="#cfd6e0" strokeWidth={2.5} strokeLinecap="round"/></g>}</g>; })}
    </svg>
    <div style={{position: 'absolute', left: 0, top: 96, width: 1920, textAlign: 'center'}}><Small s={32}>{t >= ma ? moreText : oneText}</Small></div>
    <div style={{position: 'absolute', left: 0, top: FY + 2 * (D + G) + 26, width: 1920, textAlign: 'center', fontFamily: F, fontWeight: 500, fontSize: 42, color: BP.text, opacity: sa != null ? seg(t, sa, sa + .5) : 0}}>{spokeText}</div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: X0 - 30, top: 1010}}>{note}</Tiny>}
  </AbsoluteFill>; };

// ---- adfeed: ads [{name, at}] (at = the cue it pauses), title, note
const AdFeed = ({t, c, at, ads = [], title = 'advertising in the feed', paused = 'paused', note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const PW = 900, PX = (1920 - PW) / 2;
  const Post = ({j}) => <div style={{height: 104, padding: '22px 40px', borderBottom: `1px solid ${BP.line}`, boxSizing: 'border-box', display: 'flex', gap: 22, alignItems: 'center'}}><div style={{width: 54, height: 54, borderRadius: '50%', background: '#2a3447', flexShrink: 0}}/>
    <div><div style={{width: 170 + rnd(j * 3.3) * 150, height: 15, borderRadius: 8, background: '#3a4760'}}/><div style={{width: 480 + rnd(j * 1.7) * 200, height: 13, borderRadius: 7, background: '#2a3447', marginTop: 14}}/></div></div>;
  return <AbsoluteFill style={{opacity: k0}}>
    <div style={{position: 'absolute', left: PX, top: 60 + (1 - k0) * 30, width: PW, height: 930, borderRadius: 34, background: BP.p1, boxShadow: `inset 0 0 0 2px ${BP.line2}, 0 30px 80px rgba(0,0,0,.6)`, overflow: 'hidden'}}>
      <div style={{padding: '24px 40px 20px', borderBottom: `1px solid ${BP.line2}`}}><Small s={28} c={BP.dim}>{title}</Small></div>
      {ads.map((ad, i) => { const pa = A(c, ad.at, a0 + 1 + i); const off = eo5(seg(t, pa, pa + .5)); const fl = t >= pa ? Math.max(0, 1 - (t - pa) * 2.5) : 0;
        return <React.Fragment key={i}><Post j={i * 2 + 1}/>
          <div style={{height: 170, padding: '20px 40px', borderBottom: `1px solid ${BP.line}`, boxSizing: 'border-box', background: `rgba(29,155,240,${.07 * (1 - off)})`, transform: `translateX(${fl * Math.sin(t * 60) * 5}px)`}}>
            <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}><div style={{fontFamily: F, fontWeight: 700, fontSize: 46, color: off > .5 ? BP.dim : BP.text}}>{ad.name}</div>
              <div style={{fontFamily: F, fontWeight: off > .5 ? 700 : 500, fontSize: 28, color: off > .5 ? BP.red : BP.sub}}>{off > .5 ? paused : 'Ad'}</div></div>
            <div style={{position: 'relative', height: 62, marginTop: 14, borderRadius: 12, boxShadow: `inset 0 0 0 2px ${off > .5 ? BP.line2 : 'transparent'}`}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${100 * (1 - off)}%`, borderRadius: 12, background: `linear-gradient(90deg, ${BP.blue}, #63b8f5)`, opacity: .9}}/></div></div></React.Fragment>; })}
      <Post j={9}/><Post j={11}/>
    </div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: 0, width: 1920, textAlign: 'center', top: 1012}}>{note}</Tiny>}
  </AbsoluteFill>; };

// ---- links: items [{text, at}] (at = it is typed and blocked), back (cue: the rule is withdrawn), title, blocked, backText
const Links = ({t, c, at, items = [], back, title, blocked = 'not allowed', backText = 'withdrawn within hours', note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const ba = back != null ? A(c, back) : null; const bk = ba != null ? eo5(seg(t, ba, ba + .5)) : 0;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}>
    {title && <Small s={32} style={{marginBottom: 26}}>{title}</Small>}
    <div style={{width: 1240, background: BP.p1, borderRadius: 26, boxShadow: `inset 0 0 0 1px ${BP.line2}, 0 30px 80px rgba(0,0,0,.55)`, padding: '40px 50px 34px', transform: `translateY(${(1 - k0) * 26}px)`}}>
      <div style={{width: 420, height: 18, borderRadius: 9, background: '#3a4760'}}/>
      {items.map((it, i) => { const ia = A(c, it.at, a0 + .8 + i * .4); const ty = seg(t, ia, ia + .3); const bl = eo5(seg(t, ia + .3, ia + .6)) * (1 - bk); const sh = t >= ia + .3 && bk === 0 ? Math.max(0, 1 - (t - ia - .3) * 3) : 0;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 26, opacity: t < ia ? 0 : 1, transform: `translateX(${sh * Math.sin(t * 60) * 6}px)`}}>
          <div style={{position: 'relative', fontFamily: F, fontWeight: 500, fontSize: 56, color: bl > .5 ? BP.dim : BP.blue}}>{typed(it.text, ty)}<div style={{position: 'absolute', left: -6, right: -6, top: '54%', height: 4, borderRadius: 2, background: BP.red, transform: `scaleX(${bl})`, transformOrigin: 'left'}}/></div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 30, color: BP.red, opacity: bl}}>{blocked}</div></div>; })}
      <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 30, height: 44}}><div style={{fontFamily: F, fontWeight: 700, fontSize: 36, color: BP.blue, opacity: bk, transform: `translateY(${(1 - bk) * 10}px)`}}>{backText}</div></div>
    </div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{marginTop: 22}}>{note}</Tiny>}
  </AbsoluteFill>; };

// ---- thread: title, sub, rows [{who, text, at, tone, context: true, type: seconds}], note
const Thread = ({t, c, at, title, sub, rows = [], w = 1400, s = 46, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const R = rows.map((r, i) => ({...r, a: A(c, r.at, a0 + .6 + i * 1.2)}));
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}><div style={{width: w}}>
    {title && <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginBottom: 30}}><div style={{fontFamily: F, fontWeight: 700, fontSize: 60, color: BP.text}}>{title}</div>{sub && <Small s={30} c={BP.dim}>{sub}</Small>}</div>}
    {R.map((r, i) => { if (t < r.a) return <div key={i} style={{height: 0}}/>; const k = eo5(seg(t, r.a, r.a + .4)); const nx = R[i + 1]; const rail = nx && !nx.context ? seg(t, r.a + .3, Math.max(r.a + .6, nx.a)) : 0; const tk = seg(t, r.a + .15, r.a + .15 + (r.type ?? Math.min(1.6, r.text.length * .028)));
      if (r.context) return <div key={i} style={{marginLeft: 76, marginBottom: 26, marginTop: -6, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, borderRadius: 18, boxShadow: `inset 0 0 0 2px ${BP.line2}`, background: BP.p2, padding: '20px 28px'}}>
        <Small s={26} c={BP.dim} style={{marginBottom: 6}}>{r.who}</Small><div style={{fontFamily: F, fontWeight: 600, fontSize: s, lineHeight: 1.2, color: col(r.tone)}}>{r.text}</div></div>;
      return <div key={i} style={{display: 'flex', gap: 30, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
        <div style={{width: 46, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={{width: 46, height: 46, borderRadius: '50%', background: BP.blue, flexShrink: 0}}/><div style={{width: 4, flex: 1, minHeight: 26, background: BP.line2, transform: `scaleY(${rail})`, transformOrigin: 'top', borderRadius: 2, margin: '6px 0'}}/></div>
        <div style={{paddingBottom: 30, flex: 1}}>{r.who && <Small s={28} c={BP.dim} style={{marginBottom: 4, marginTop: 4}}>{r.who}</Small>}
          <div style={{fontFamily: F, fontWeight: 500, fontSize: s, lineHeight: 1.22, color: col(r.tone), marginTop: r.who ? 0 : 2}}>{typed(r.text, tk)}</div></div></div>; })}
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{marginTop: 6}}>{note}</Tiny>}
  </div></AbsoluteFill>; };

// ---- limits: rows [{label, from, to, at, check, tone}] drawn to one scale (max), quotes [{text, at}], title, note
const CheckMark = ({s = 40, c = BP.blue}) => <svg width={s} height={s} viewBox="0 0 48 48" style={{verticalAlign: -6, marginLeft: 12}}><path d="M24 2 l5.2 4.2 6.6-.8 2.6 6.1 6.1 2.6 -.8 6.6 L48 24 l-4.3 5.3 .8 6.6 -6.1 2.6 -2.6 6.1 -6.6-.8 L24 46 l-5.2-4.2 -6.6 .8 -2.6-6.1 -6.1-2.6 .8-6.6 L0 24 l4.3-5.3 -.8-6.6 6.1-2.6 2.6-6.1 6.6 .8 Z" fill={c}/><path d="M14 24.5 l7 7 13-14" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Limits = ({t, c, at, rows = [], quotes = [], title, max, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const W = 1500; const mx = max || Math.max(...rows.map(r => r.to));
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}><div style={{width: W}}>
    {title && <Small s={32} style={{marginBottom: 30}}>{title}</Small>}
    {rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i); const on = t >= ra; const k = eo(seg(t, ra, ra + (r.dur || 1.1))); const v = lerp(r.from ?? 0, r.to, k); const w0 = W * (r.from ?? 0) / mx, w1 = W * v / mx;
      return <div key={i} style={{marginBottom: 38, opacity: on ? 1 : .0}}>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}><div style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: BP.text}}>{r.label}{r.check && <CheckMark/>}</div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 96, lineHeight: 1, color: col(r.tone), fontFeatureSettings: '"tnum" 1'}}>{Math.round(v).toLocaleString('en-US')}</div></div>
        <div style={{position: 'relative', height: 34, marginTop: 14, borderRadius: 17, background: 'rgba(255,255,255,.07)'}}><div style={{position: 'absolute', left: 0, top: 0, height: 34, width: Math.max(34, w1), borderRadius: 17, background: col(r.bc || r.tone, BP.blue)}}/>
          {r.from != null && <div style={{position: 'absolute', left: Math.max(34, w0) - 2, top: -8, width: 4, height: 50, background: '#fff', opacity: .7}}/>}</div>
        {r.from != null && <Tiny style={{marginTop: 10}}>{r.fromLabel}</Tiny>}</div>; })}
    <div style={{minHeight: 190, marginTop: 6, marginBottom: 22}}>{quotes.map((q, i) => { const qa = A(c, q.at, a0 + 3 + i); const k = eo5(seg(t, qa, qa + .45)); return <div key={i} style={{fontFamily: F, fontWeight: 500, fontSize: 44, lineHeight: 1.3, color: BP.text, opacity: t < qa ? 0 : k, transform: `translateY(${(1 - k) * 12}px)`}}><span style={{color: BP.dim, fontWeight: 400}}>{q.k} </span>{q.text}</div>; })}</div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Tiny>}
  </div></AbsoluteFill>; };

// ---- blackseq: country, seq [{at, lit: 0 | 1}] (the first entry's lit is the opening state), state [on text, off text], rows, title, big
const CEN = Object.fromEntries(WM.countries.map(x => [x.n, x.c]));
const BlackSeq = ({t, c, at, country = 'Brazil', zoom = 2.6, lit0 = 0, seq = [], state = ['X: back online', 'X: blocked'], rows = [], title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .7)); const [fx, fy] = CEN[country];
  let lit = lit0, flick = 1; seq.forEach(s => { const sa = A(c, s.at); lit = lerp(lit, s.lit, seg(t, sa, sa + .5)); if (t >= sa && t < sa + .5) flick = Math.sin(t * 70) > 0 ? 1 : .35; });
  return <AbsoluteFill style={{opacity: k0}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(1300 560) scale(${zoom}) translate(${-fx} ${-fy})`}>
      {WM.countries.map((x, i) => x.n === country ? <path key={i} d={x.d} fill={BP.blue} fillOpacity={(.12 + .8 * lit) * flick} stroke={lit > .5 ? '#bfe3ff' : BP.red} strokeWidth={2.4 / zoom}/> : <path key={i} d={x.d} fill="#151c2b" fillOpacity={.94} stroke="#2e3a52" strokeWidth={1.1 / zoom}/>)}
      <text x={fx} y={fy + 6 / zoom} textAnchor="middle" fill="#fff" fontFamily={F} fontWeight={700} fontSize={34 / zoom} style={{paintOrder: 'stroke', stroke: 'rgba(8,11,18,.8)', strokeWidth: 6 / zoom}}>{lit > .5 ? state[0] : state[1]}</text></g></svg>
    <div style={{position: 'absolute', left: 120, top: 250, width: 700}}>{title && <Small s={32} style={{marginBottom: 18}}>{title}</Small>}
      {rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i * .6); const k = eo5(seg(t, ra, ra + .45)); return <div key={i} style={{opacity: t < ra ? 0 : k, transform: `translateX(${(1 - k) * 24}px)`, fontFamily: F, fontWeight: r.big ? 700 : 500, fontSize: r.s || 48, lineHeight: 1.2, color: col(r.tone), padding: '14px 0'}}>{r.text}</div>; })}
      {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{marginTop: 18}}>{note}</Tiny>}</div></AbsoluteFill>; };

// ---- seat: one job, one name at a time: the name is typed, selected and replaced by the next. holders [{name, y, at, out: {text, at}}], second {title, name, y, at}
const Seat = ({t, c, at, title = 'chief executive of Twitter', holders = [], second, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const H = holders.map(h => ({...h, a: A(c, h.at, a0 + .3)}));
  let cur = -1; H.forEach((h, i) => { if (t >= h.a) cur = i; }); const h = cur >= 0 ? H[cur] : null; const nx = H[cur + 1]; const sel = nx ? seg(t, nx.a - .45, nx.a - .1) : 0; const ty = h ? seg(t, h.a, h.a + .55) : 0;
  const outs = h ? [h.out, h.out2].filter(Boolean).map(x => ({...x, a: A(c, x.at)})).filter(x => t >= x.a) : []; const ho = outs.pop(); const ok = ho ? eo5(seg(t, ho.a, ho.a + .4)) : 0; const caret = Math.floor(t * 2.4) % 2 === 0; const sa = second ? A(c, second.at) : null; const sk = sa != null ? eo5(seg(t, sa, sa + .5)) : 0;
  const Field = ({label, name, y, k = 1, sl = 0, car, hot, o = 1, dy = 0, gone = 0}) => <div style={{opacity: o, transform: `translateY(${dy}px)`, marginBottom: 34}}><Small s={32} style={{marginBottom: 14}}>{label}</Small>
    <div style={{height: 176, borderRadius: 24, background: BP.p1, boxShadow: `inset 0 0 0 ${hot ? 3 : 2}px ${hot ? BP.blue : BP.line2}, 0 30px 80px rgba(0,0,0,.55)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px'}}>
      <div style={{position: 'relative', fontFamily: F, fontWeight: 700, fontSize: 96, lineHeight: 1.1, color: BP.text, whiteSpace: 'nowrap'}}><div style={{position: 'absolute', left: -8, top: 4, bottom: 4, width: `calc(${sl * 100}% + 16px)`, background: 'rgba(29,155,240,.42)', borderRadius: 8, opacity: sl > 0 ? 1 : 0}}/>
        <span style={{position: 'relative', opacity: 1 - .55 * gone}}>{typed(name, k)}</span><div style={{position: 'absolute', left: -8, right: -8, top: '52%', height: 6, borderRadius: 3, background: BP.red, transform: `scaleX(${gone})`, transformOrigin: 'left'}}/>{car && <span style={{display: 'inline-block', width: 5, height: 92, background: BP.blue, marginLeft: 6, verticalAlign: -14}}/>}</div>
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 46, color: BP.dim, fontFeatureSettings: '"tnum" 1'}}>{y}</div></div></div>;
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: k0}}><div style={{width: 1300}}>
    <Field label={title} name={h ? h.name : ''} y={h ? h.y : ''} k={ty} sl={sel} car={!(ho && ho.gone) && (h && ty < 1 || (caret && sel === 0))} hot={!(ho && ho.gone)} gone={ho && ho.gone ? ok : 0}/>
    <div style={{height: 64, marginTop: -8}}>{ho && <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: ok * (1 - sel), transform: `translateX(${(1 - ok) * -14}px)`}}><div style={{width: 18, height: 18, borderRadius: '50%', background: col(ho.tone, BP.red)}}/><div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: col(ho.tone, BP.red)}}>{ho.text}</div></div>}</div>
    {second && <Field label={second.title} name={second.name} y={second.y} o={sk} dy={(1 - sk) * 20}/>}
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Tiny>}</div></AbsoluteFill>; };

// ---- tfiles: what each instalment showed, one small enactment at a time. steps [{kind: 'link' | 'reach' | 'ban', text, at, label, state, name}]
const TFiles = ({t, c, at, title = 'The Twitter Files', sub, steps = [], note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const S = steps.map(s => ({...s, a: A(c, s.at)})); let cur = -1; S.forEach((s, i) => { if (t >= s.a) cur = i; });
  const Pane = ({s}) => { const u = t - s.a; const k = eo5(seg(u, 0, .45)); const e = eo5(seg(u, .9, 1.4)); const sh = u > .9 ? Math.max(0, 1 - (u - .9) * 3) : 0;
    const body = s.kind === 'link' ? <div style={{width: 900, borderRadius: 22, background: BP.p2, boxShadow: `inset 0 0 0 ${2 + e}px ${e > .5 ? BP.red : BP.line2}`, padding: '30px 36px', transform: `translateX(${sh * Math.sin(t * 60) * 6}px)`}}>
        <Small s={26} c={BP.dim}>{s.label}</Small><div style={{position: 'relative', marginTop: 16}}><div style={{width: 760, height: 26, borderRadius: 13, background: '#4a5870'}}/><div style={{width: 560, height: 26, borderRadius: 13, background: '#4a5870', marginTop: 14}}/><div style={{position: 'absolute', left: -10, top: 32, width: 800 * e, height: 5, borderRadius: 3, background: BP.red}}/></div>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 34, color: BP.red, marginTop: 20, opacity: e}}>{s.state}</div></div>
      : s.kind === 'reach' ? <div style={{width: 900, borderRadius: 22, background: BP.p2, boxShadow: `inset 0 0 0 2px ${BP.line2}`, padding: '30px 36px'}}>
        <div style={{display: 'flex', gap: 20, alignItems: 'center'}}><div style={{width: 60, height: 60, borderRadius: '50%', background: '#2a3447'}}/><div><div style={{width: 260, height: 16, borderRadius: 8, background: '#4a5870'}}/><div style={{width: 520, height: 14, borderRadius: 7, background: '#2a3447', marginTop: 14}}/></div></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 28}}><Small s={30} c={BP.sub} style={{width: 110}}>{s.label}</Small><div style={{flex: 1, height: 26, borderRadius: 13, background: 'rgba(255,255,255,.08)'}}><div style={{width: `${lerp(100, 14, e)}%`, height: 26, borderRadius: 13, background: e > .5 ? BP.red : BP.blue}}/></div></div>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 34, color: BP.red, marginTop: 16, opacity: e}}>{s.state}</div></div>
      : <div style={{width: 900, borderRadius: 22, background: BP.p2, boxShadow: `inset 0 0 0 ${2 + e}px ${e > .5 ? BP.red : BP.line2}`, padding: '30px 36px', transform: `translateX(${sh * Math.sin(t * 60) * 6}px)`}}>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 70, color: BP.text}}>{s.name}</div><Small s={30} style={{marginTop: 4}}>{s.label}</Small>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, opacity: e}}><div style={{width: 16, height: 16, borderRadius: '50%', background: BP.red}}/><div style={{fontFamily: F, fontWeight: 700, fontSize: 34, color: BP.red}}>{s.state}</div></div></div>;
    return <div style={{position: 'absolute', left: 0, top: 0, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: k, transform: `translateY(${(1 - k) * 26}px) scale(1.22)`, transformOrigin: 'top center'}}>{body}
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 48, lineHeight: 1.22, color: BP.text, textAlign: 'center', maxWidth: 1400, marginTop: 34}}>{s.text}</div></div>; };
  return <AbsoluteFill style={{opacity: k0}}>
    <div style={{position: 'absolute', left: 0, top: 120, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 22}}><div style={{fontFamily: F, fontWeight: 700, fontSize: 64, color: BP.text}}>{title}</div>{sub && <Small s={32} c={BP.dim}>{sub}</Small>}</div>
    <div style={{position: 'absolute', left: 0, top: 260, width: 1920, height: 560}}>{cur >= 0 && <Pane key={cur} s={S[cur]}/>}</div>
    <div style={{position: 'absolute', left: 0, top: 880, width: 1920, display: 'flex', justifyContent: 'center', gap: 16}}>{S.map((s, i) => <div key={i} style={{width: i === cur ? 46 : 16, height: 16, borderRadius: 8, background: i <= cur ? BP.blue : BP.line2}}/>)}</div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: 0, width: 1920, textAlign: 'center', top: 930}}>{note}</Tiny>}</AbsoluteFill>; };

// ---- diverge: two share prices on one day, as directions only: a (falls) and b (rises), each drawn on its cue
const Diverge = ({t, c, at, title, a, b, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const X0 = 430, X1 = 1330, Y = 560, n = 26;
  const path = (dir, salt) => Array.from({length: n + 1}, (_, i) => { const u = i / n; return [X0 + (X1 - X0) * u, Y + dir * (210 * Math.pow(u, 1.25)) + (i && i < n ? (rnd(i * 3.7 + salt) - .5) * 44 : 0)]; });
  const Line = ({pts, k, colr}) => { const m = Math.max(2, Math.round(k * n) + 1); const d = pts.slice(0, m).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' '); const e = pts[m - 1]; return k > 0 ? <><path d={d} fill="none" stroke={colr} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"/><circle cx={e[0]} cy={e[1]} r={13} fill={colr}/></> : null; };
  const aa = A(c, a.at), ba = A(c, b.at); const ka = eo(seg(t, aa, aa + 1.1)), kb = eo(seg(t, ba, ba + 1.1)); const pa = path(1, 5), pb = path(-1, 9);
  return <AbsoluteFill style={{opacity: k0}}>
    {title && <div style={{position: 'absolute', left: 0, top: 150, width: 1920, textAlign: 'center'}}><Small s={34}>{title}</Small></div>}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={X0} y1={Y} x2={X1} y2={Y} stroke={BP.line2} strokeWidth={2} strokeDasharray="6 10"/><circle cx={X0} cy={Y} r={11} fill="#cfd6e0"/>
      <Line pts={pa} k={ka} colr={BP.red}/><Line pts={pb} k={kb} colr={BP.blue}/></svg>
    <div style={{position: 'absolute', left: X1 + 40, top: pa[n][1] - 46, opacity: seg(t, aa + .5, aa + 1), fontFamily: F}}><div style={{fontWeight: 700, fontSize: 60, color: BP.red, lineHeight: 1.1}}>{a.label}</div><div style={{fontWeight: 500, fontSize: 36, color: BP.sub}}>{a.sub}</div></div>
    <div style={{position: 'absolute', left: X1 + 40, top: pb[n][1] - 46, opacity: seg(t, ba + .5, ba + 1), fontFamily: F}}><div style={{fontWeight: 700, fontSize: 60, color: BP.blue, lineHeight: 1.1}}>{b.label}</div><div style={{fontWeight: 500, fontSize: 36, color: BP.sub}}>{b.sub}</div></div>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: 0, width: 1920, textAlign: 'center', top: 900}}>{note}</Tiny>}</AbsoluteFill>; };

// ---- plines: a real photograph filling the frame, bright, with a few quiet lines at the lower left that arrive on their words (the photograph is the picture, the lines are its label)
const PLines = ({t, c, at, src, dir = 'photos', ext = 'jpg', pos = '50% 50%', zoom = [1.03, 1.1], b = .9, over, lines = [], credit, sd = 10, s = 56}) => { const a0 = A(c, at, 0); if (t < a0) return null; const o = seg(t, a0, a0 + .7); const k = clamp((t - a0) / Math.max(3, sd - a0));
  return <AbsoluteFill style={{opacity: o}}>
    <Img src={staticFile(`a/${dir}/${src}.${ext}`)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', objectPosition: pos, transform: `scale(${lerp(zoom[0], zoom[1], k)})`, filter: `brightness(${b}) saturate(.97)`}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 82% 80% at 50% 46%, rgba(8,7,5,0) 48%, rgba(8,7,5,.55) 100%)'}}/>
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(8,7,5,.9) 0%, rgba(8,7,5,.55) 28%, rgba(8,7,5,0) 56%)'}}/>
    <div style={{position: 'absolute', left: 120, bottom: 96, maxWidth: 1500}}>
      <div style={{width: 56 * eo5(seg(t, a0 + .4, a0 + .85)), height: 4, background: TH.accent, marginBottom: 18, borderRadius: 2}}/>
      {over && <div style={{fontFamily: F, fontSize: 30, color: 'rgba(255,255,255,.8)', marginBottom: 10, textShadow: '0 2px 16px rgba(0,0,0,.8)', opacity: seg(t, a0 + .4, a0 + .9)}}>{over}</div>}
      {lines.map((l, i) => { const la = A(c, l.at, a0 + .5 + i * .5); const kk = eo5(seg(t, la, la + .5)); return <div key={i} style={{fontFamily: F, fontWeight: l.tone ? 600 : 400, fontSize: l.s || s, lineHeight: 1.18, color: l.tone ? col(l.tone) : '#fff', textShadow: '0 3px 30px rgba(0,0,0,.75)', opacity: t < la ? 0 : clamp(kk * 1.4), transform: `translateY(${(1 - kk) * 14}px)`, whiteSpace: 'pre'}}>{l.text}</div>; })}</div>
    {credit && <div style={{position: 'absolute', right: 30, bottom: 20, fontFamily: F, fontSize: 15, color: 'rgba(255,255,255,.62)', textShadow: '0 1px 8px rgba(0,0,0,.95)', opacity: seg(t, a0 + .6, a0 + 1.2)}}>{credit}</div>}
  </AbsoluteFill>; };

// ---- guard: the rules and the people who enforced them, each drawn and each undone on its word: a (moderators, dots cut), b (the council, a ring that disperses), d (a rules page, struck)
const Guard = ({t, c, at, a, b, d, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const XS = [450, 960, 1470], Y = 470;
  const ia = A(c, a.show, a0 + .2), ib = A(c, b.show, a0 + .4), id = A(c, d.show, a0 + .6); const ka = eo(seg(t, A(c, a.at), A(c, a.at) + 1.1)), kb = eo(seg(t, A(c, b.at), A(c, b.at) + 1.2)), kd = eo5(seg(t, A(c, d.at), A(c, d.at) + .6));
  const ord = React.useMemo(() => order(24, 5), []); const cutN = Math.round(17 * ka); const gone = new Set(ord.slice(0, cutN));
  const Lab = ({x, it, on, show}) => <div style={{position: 'absolute', left: x - 215, top: Y + 190, width: 430, textAlign: 'center', opacity: seg(t, show, show + .4)}}><div style={{fontFamily: F, fontWeight: 500, fontSize: 36, lineHeight: 1.2, color: BP.text}}>{it.label}</div>
    <div style={{fontFamily: F, fontWeight: 700, fontSize: 38, color: BP.red, marginTop: 10, opacity: on}}>{it.state}</div></div>;
  return <AbsoluteFill style={{opacity: k0}}><AbsoluteFill style={{transform: 'scale(1.3)', transformOrigin: '960px 540px'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g opacity={seg(t, ia, ia + .4)}>{Array.from({length: 24}, (_, i) => { const x = XS[0] - 115 + (i % 6) * 46, y = Y - 70 + Math.floor(i / 6) * 46; const g = gone.has(i); return <circle key={i} cx={x} cy={y + (g ? 6 : 0)} r={15} fill={g ? 'none' : BP.blue} stroke={g ? BP.red : BP.blue} strokeOpacity={g ? .55 : 1} strokeWidth={2.5} strokeDasharray={g ? '4 5' : undefined}/>; })}</g>
      <g opacity={seg(t, ib, ib + .4)}><circle cx={XS[1]} cy={Y} r={62} fill="none" stroke={BP.line2} strokeWidth={3} opacity={1 - kb * .7}/>{Array.from({length: 12}, (_, i) => { const an = i / 12 * Math.PI * 2 - Math.PI / 2; const r = 112 + kb * (70 + rnd(i * 3.3) * 70); return <circle key={i} cx={XS[1] + Math.cos(an + kb * (rnd(i) - .5)) * r} cy={Y + Math.sin(an + kb * (rnd(i) - .5)) * r} r={17} fill={BP.blue} opacity={1 - kb}/>; })}</g>
      <g opacity={seg(t, id, id + .4)}><rect x={XS[2] - 105} y={Y - 135} width={210} height={270} rx={14} fill={BP.p1} stroke={kd > .5 ? BP.red : BP.line2} strokeWidth={2.5}/>
        {Array.from({length: 7}, (_, i) => <rect key={i} x={XS[2] - 78} y={Y - 100 + i * 32} width={[150, 120, 156, 96, 150, 132, 110][i]} height={12} rx={6} fill={kd > .5 ? '#3a3f4a' : '#4a5870'}/>)}
        <line x1={XS[2] - 90} y1={Y - 110} x2={XS[2] - 90 + 180 * kd} y2={Y - 110 + 230 * kd} stroke={BP.red} strokeWidth={6} strokeLinecap="round" opacity={kd > 0 ? 1 : 0}/></g>
    </svg>
    <Lab x={XS[0]} it={a} on={seg(t, A(c, a.at) + .2, A(c, a.at) + .6)} show={ia}/><Lab x={XS[1]} it={b} on={seg(t, A(c, b.at) + .3, A(c, b.at) + .7)} show={ib}/><Lab x={XS[2]} it={d} on={seg(t, A(c, d.at) + .2, A(c, d.at) + .6)} show={id}/></AbsoluteFill>
    {note && <Tiny o={seg(t, a0 + 1, a0 + 1.5)} style={{position: 'absolute', left: 0, width: 1920, textAlign: 'center', top: 990}}>{note}</Tiny>}</AbsoluteFill>; };

export const TWK3 = {access: Access, staff: Staff, adfeed: AdFeed, links: Links, thread: Thread, limits: Limits, blackseq: BlackSeq, seat: Seat, tfiles: TFiles, diverge: Diverge, plines: PLines, guard: Guard};
