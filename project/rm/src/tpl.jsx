import React from 'react';
import {AbsoluteFill, Img, staticFile, random} from 'remotion';
import {C, F, FPS, clamp, seg, eo, eo5, eio, lerp, sp, Cam, Enter, Glitch, LightSweep, Flash, Label, Svg, Stamp, Words, hexA} from './lib.jsx';
import MAP from './map.json';

const COL = n => C[n] || n;
// "*gold*" "_red_" "~green~" markup -> spans
export const Mk = ({text, base}) => {
  const parts = text.split(/(\*[^*]+\*|_[^_]+_|~[^~]+~)/g).filter(Boolean);
  return <>{parts.map((p, i) => {
    if (p[0] === '*') return <span key={i} style={{color: C.gold}}>{p.slice(1, -1)}</span>;
    if (p[0] === '_') return <span key={i} style={{color: C.red}}>{p.slice(1, -1)}</span>;
    if (p[0] === '~') return <span key={i} style={{color: C.green}}>{p.slice(1, -1)}</span>;
    return <span key={i} style={{color: base}}>{p}</span>;
  })}</>;
};
// word-by-word reveal that respects markup
const MkWords = ({t, at = 0, text, stagger = .07, style}) => {
  const toks = [];
  text.split(/(\*[^*]+\*|_[^_]+_|~[^~]+~)/g).filter(Boolean).forEach(p => {
    const col = p[0] === '*' ? C.gold : p[0] === '_' ? C.red : p[0] === '~' ? C.green : null;
    const body = col ? p.slice(1, -1) : p;
    body.split(' ').filter(Boolean).forEach(w => toks.push([w, col]));
  });
  return <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 .26em', ...style}}>
    {toks.map(([w, col], i) => {
      const k = eo5(seg(t, at + i * stagger, at + i * stagger + .32));
      return <span key={i} style={{display: 'inline-block', color: col || undefined, opacity: clamp(k * 1.6),
        transform: `translateY(${(1 - k) * 50}px) scale(${lerp(1.2, 1, k)})`, filter: k < .99 ? `blur(${(1 - k) * 9}px)` : 'none'}}>{w}</span>;
    })}
  </div>;
};
const Center = ({children, style}) => <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', ...style}}>{children}</AbsoluteFill>;

// ------------------------------------------------------------------ map
const P = MAP.P;
const pt = k => (typeof k[1] === 'string' ? [k[0], P[k[1]][0], P[k[1]][1], k[2]] : k);
export const MapT = ({t, dur, keys = [[0, 960, 560, 1.1]], hl = {}, hlAt = .2, pins = [], states = false, label, labelColor = 'cream', dim = .9}) => {
  const K = keys.map(pt).map(k => [k[0] < 0 ? dur + k[0] : k[0], k[1], k[2], k[3]]);
  if (K.length === 1) K.push([dur, K[0][1], K[0][2], K[0][3] * 1.12]);
  let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const [ta, xa, ya, za] = K[i], [tb, xb, yb, zb] = K[i + 1];
  const k = tb > ta ? eio(seg(t, ta, tb)) : 1;
  const z = Math.exp(lerp(Math.log(za), Math.log(zb), k)), x = lerp(xa, xb, k), y = lerp(ya, yb, k);
  const hk = eo(seg(t, hlAt, hlAt + .5));
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs><radialGradient id="land" cx="50%" cy="40%" r="80%"><stop offset="0" stopColor="#3a3029"/><stop offset="1" stopColor="#221c18"/></radialGradient></defs>
      <g transform={`translate(${960 - x * z},${540 - y * z}) scale(${z})`}>
        {MAP.countries.map(c => {
          const h = hl[c.id] && COL(hl[c.id]);
          return <path key={c.id + c.n} d={c.d} fill={h ? hexA(h, .25 + .5 * hk) : 'url(#land)'} fillOpacity={h ? 1 : dim}
            stroke={h || '#5a4d42'} strokeWidth={h ? 1.6 : .7} vectorEffect="non-scaling-stroke"/>;
        })}
        {states && MAP.states.map(s => <path key={s.id} d={s.d} fill="none" stroke="#6b5b4d" strokeWidth={.5} vectorEffect="non-scaling-stroke"/>)}
        {pins.map(([p, at, col], j) => {
          if (t < at) return null; col = COL(col || 'gold');
          const [px, py] = P[p]; const r = ((t - at) % 1.2) / 1.2;
          return <g key={j}>
            <circle cx={px} cy={py} r={(4 + r * 26) / z * 3} fill="none" stroke={col} strokeWidth={2} vectorEffect="non-scaling-stroke" opacity={1 - r}/>
            <circle cx={px} cy={py} r={5 / z * 3 * sp(t, at, 8)} fill={col}/>
          </g>;
        })}
      </g>
    </svg>
    {label && <div style={{position: 'absolute', bottom: 150, width: '100%', display: 'flex', justifyContent: 'center', opacity: seg(t, .3, .7)}}>
      <Label size={30} color={C.cream} style={{background: 'rgba(0,0,0,.75)', padding: '14px 26px', borderLeft: `6px solid ${COL(labelColor === 'cream' ? 'gold' : labelColor)}`}}>{label}</Label>
    </div>}
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ text
export const DateT = ({t, dur, text, sub}) => {
  const n = Math.floor(clamp((t - .2) / Math.min(1.1, dur * .5)) * text.length);
  return <Cam t={t} dur={dur} push={.06}><Center>
    <div style={{...F.mono, fontWeight: 600, fontSize: 92, color: C.cream, letterSpacing: 10}}>{text.slice(0, n)}<span style={{opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.gold}}>▌</span></div>
    {sub && <Label style={{marginTop: 22, opacity: seg(t, 1.2, 1.6)}}>{sub}</Label>}
  </Center></Cam>;
};
export const Big = ({t, dur, kicker, text, sub, size = 150, font = 'wide', color = 'cream', glitch, black, kickerColor = 'gold', enter = 'zoom'}) => {
  const body = <Cam t={t} dur={dur} push={.07} hits={[0]}>
    <Center style={black ? {background: '#000'} : null}>
      {kicker && <Label size={30} color={COL(kickerColor)} style={{marginBottom: 24, opacity: seg(t, .05, .35)}}>{kicker}</Label>}
      <div style={{...F[font], fontSize: size, color: COL(color), lineHeight: 1.02, textAlign: 'center', maxWidth: 1700, whiteSpace: 'pre-line'}}>
        <MkWords t={t} at={.05} text={text} stagger={.06}/>
      </div>
      {sub && <div style={{...F.semi, fontSize: 40, color: '#bfb4a6', marginTop: 28, opacity: seg(t, .6, 1)}}><Mk text={sub}/></div>}
    </Center>
  </Cam>;
  return glitch ? <Glitch t={t} at={[0, Math.min(1.1, dur - .3)]}>{body}</Glitch> : <Enter t={t} kind={enter}>{body}</Enter>;
};
export const Lines = ({t, dur, lines, size = 120, font = 'tall', gap = .55, kicker}) => <Cam t={t} dur={dur} push={.06}>
  <Center>
    {kicker && <Label size={30} style={{marginBottom: 20}}>{kicker}</Label>}
    {lines.map((l, i) => {
      const at = .05 + i * gap;
      const dimk = i < lines.length - 1 ? eo(seg(t, at + gap, at + gap + .3)) : 0;
      return <div key={i} style={{...F[font], fontSize: size, color: C.cream, lineHeight: 1.08, opacity: 1 - dimk * .55, textAlign: 'center'}}>
        <MkWords t={t} at={at} text={l} stagger={.05}/>
      </div>;
    })}
  </Center>
</Cam>;

// ------------------------------------------------------------------ icon hero
export const Icon = ({t, dur, icon, color = 'gold', label, words, rings = true}) => {
  const col = COL(color);
  return <Cam t={t} dur={dur} push={.08} hits={[.05]}>
    <Center>
      {rings && [0, .35, .7, 1.05].map((a, i) => {
        if (t < a) return null; const r = ((t - a) % 1.4) / 1.4;
        return <div key={i} style={{position: 'absolute', width: 260 + r * 1400, height: 260 + r * 1400, borderRadius: '50%', border: `3px solid ${hexA(col, (1 - r) * .6)}`}}/>;
      })}
      <div style={{transform: `scale(${sp(t, 0, 13)})`, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle at 50% 35%, #2b241e, #120f0d)',
        border: `4px solid ${col}`, boxShadow: `0 0 80px ${hexA(col, .45)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Svg name={icon} size={160} color={col}/>
      </div>
      {label && <div style={{position: 'absolute', top: 170}}><Label size={30} color={col}>{label}</Label></div>}
      {words && <div style={{position: 'absolute', bottom: 180, ...F.wide, fontSize: 66, color: C.cream, letterSpacing: 2}}><MkWords t={t} at={.45} text={words}/></div>}
    </Center>
  </Cam>;
};

// ------------------------------------------------------------------ logo / montage / title
export const Logo = ({t, dur, logo, word, color = 'cream', sub}) => {
  const wipe = eo5(seg(t, .3, .85));
  return <Cam t={t} dur={dur} push={.07} hits={[.8]}>
    <Center>
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 46}}>
        {logo && <div style={{opacity: wipe, transform: `scale(${lerp(.6, 1, wipe)})`}}><Svg name={logo} size={180} color={COL(color)}/></div>}
        {word && <div style={{...F.wide, fontSize: 140, color: COL(color), letterSpacing: 6, clipPath: `inset(-10% ${(1 - wipe) * 100}% -10% 0)`}}>{word}</div>}
      </div>
      {sub && <Label size={30} style={{marginTop: 34, opacity: seg(t, 1, 1.4)}}>{sub}</Label>}
    </Center>
    <LightSweep t={t} at={.9} dur={1.1}/>
    <Flash t={t} at={.8} max={.3}/>
  </Cam>;
};
export const Montage = ({t, dur, cards}) => {
  const step = dur / cards.length; const i = Math.min(cards.length - 1, Math.floor(t / step)); const lt = t - i * step;
  const k = eo5(seg(lt, 0, .18)); const c = cards[i];
  return <Cam t={t} dur={dur} push={.12} hits={cards.map((_, j) => j * step)}>
    <Center><div style={{transform: `scale(${lerp(1.35, 1, k) + lt * .05})`, filter: k < .99 ? `blur(${(1 - k) * 12}px)` : 'none', display: 'flex', alignItems: 'center', gap: 40}}>
      {c.logo && <Svg name={c.logo} size={c.size || 260} color={COL(c.color || 'cream')}/>}
      {c.text && <div style={{...F[c.font || 'wide'], fontSize: c.size || 200, color: COL(c.color || 'cream')}}><Mk text={c.text}/></div>}
    </div></Center>
    <Flash t={lt} at={0} len={.1} max={.3}/>
  </Cam>;
};
export const Title = ({t, dur, kicker, text}) => {
  const k = eo5(seg(t, .1, .55));
  return <Cam t={t} dur={dur} push={.05} hits={[.1]}><Center>
    {kicker && <Label size={28} style={{opacity: seg(t, .5, .9)}}>{kicker}</Label>}
    <div style={{...F.wide, fontSize: 132, color: C.cream, lineHeight: 1.02, textAlign: 'center', marginTop: 24, whiteSpace: 'pre-line',
      transform: `scale(${lerp(1.3, 1, k)})`, filter: k < .99 ? `blur(${(1 - k) * 14}px)` : 'none', opacity: clamp(k * 2)}}><Mk text={text}/></div>
  </Center><LightSweep t={t} at={.6} dur={1.2}/></Cam>;
};
export const Chapter = ({t, dur, num, title}) => {
  const k = eo5(seg(t, .15, .6)); const bar = eo5(seg(t, .05, .5));
  return <AbsoluteFill style={{background: '#070606', opacity: 1 - seg(t, dur - .35, dur)}}>
    <Cam t={t} dur={dur} push={.06} hits={[.15]}><Center>
      <div style={{...F.mono, fontWeight: 600, fontSize: 30, letterSpacing: 14, color: C.gold, opacity: seg(t, .1, .4)}}>CHAPTER {num}</div>
      <div style={{width: 620 * bar, height: 4, background: C.gold, margin: '26px 0 30px', boxShadow: `0 0 20px ${C.gold}`}}/>
      <div style={{...F.wide, fontSize: Math.min(118, 2050 / title.length), color: C.cream, letterSpacing: 3, whiteSpace: 'nowrap', transform: `scale(${lerp(1.25, 1, k)})`, filter: k < .99 ? `blur(${(1 - k) * 14}px)` : 'none', opacity: clamp(k * 2)}}>{title}</div>
    </Center><LightSweep t={t} at={.55} dur={1.1}/></Cam>
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ documents
export const FileT = ({t, dur, org = 'CONFIDENTIAL', date = '', title, fields = [], stamp, stampAt = .55, stampColor = 'red', rot = -2}) => {
  const k = eo5(seg(t, 0, .35));
  return <Cam t={t} dur={dur} push={.05} hits={stamp ? [stampAt] : []}>
    <Center style={{perspective: 1800}}>
      <div style={{width: 1040, minHeight: 560, background: '#e9e1d2', borderRadius: 6, transform: `translateY(${(1 - k) * 900}px) rotateX(10deg) rotateZ(${rot}deg)`,
        boxShadow: '0 40px 90px rgba(0,0,0,.7)', padding: '50px 70px', position: 'relative', color: '#1d1a17'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '3px solid #1d1a17', paddingBottom: 12}}>
          <div style={{...F.mono, fontWeight: 600, fontSize: 24, letterSpacing: 4}}>{org}</div><div style={{...F.mono, fontSize: 24}}>{date}</div>
        </div>
        <div style={{...F.serif, fontSize: 60, marginTop: 34, lineHeight: 1.1}}>{title}</div>
        {fields.map(([a, b], i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 22, ...F.mono, fontSize: 28, opacity: seg(t, .3 + i * .15, .5 + i * .15)}}>
          <span style={{color: '#6b6258'}}>{a}</span>{b === 'REDACT' ? <div style={{width: 420, height: 36, background: '#111'}}/> : <span style={{fontWeight: 600}}>{b}</span>}
        </div>)}
        {[0, 1].map(i => <div key={i} style={{height: 13, background: '#cfc6b5', marginTop: 24, width: `${84 - i * 18}%`}}/>)}
        {stamp && <div style={{position: 'absolute', left: '56%', top: '60%'}}><Stamp t={t} at={stampAt} text={stamp} size={96} color={COL(stampColor)}/></div>}
      </div>
    </Center>
    {stamp && <Flash t={t} at={stampAt} color={COL(stampColor)} max={.3}/>}
  </Cam>;
};
export const Headline = ({t, dur, kicker = 'NEWS', date = '', text, hi, deck}) => {
  const k = eo5(seg(t, 0, .4)); const hk = eo(seg(t, .55, 1.05));
  const words = text.split(' ');
  return <Cam t={t} dur={dur} push={.08}>
    <Center style={{perspective: 2000}}>
      <div style={{width: 1300, background: '#f3efe6', borderRadius: 4, padding: '46px 64px 54px', color: '#141210', boxShadow: '0 50px 100px rgba(0,0,0,.75)',
        transform: `translateY(${(1 - k) * 700}px) rotateX(${lerp(25, 8, k)}deg) rotateY(-8deg) rotateZ(-1.5deg)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #141210', paddingBottom: 12, marginBottom: 26}}>
          <div style={{...F.mono, fontWeight: 600, fontSize: 22, letterSpacing: 5, color: C.red}}>{kicker}</div>
          <div style={{...F.mono, fontSize: 22, color: '#555'}}>{date}</div>
        </div>
        <div style={{...F.serif, fontWeight: 800, fontSize: 70, lineHeight: 1.12}}>
          {words.map((w, i) => {
            const on = hi && i >= hi[0] && i <= hi[1];
            return <span key={i} style={{position: 'relative', display: 'inline-block', marginRight: '.24em'}}>
              {on && <span style={{position: 'absolute', left: -6, right: -6, top: '18%', bottom: '4%', background: '#ffd84a', transformOrigin: 'left',
                transform: `scaleX(${clamp(hk * (hi[1] - hi[0] + 1) - (i - hi[0]))})`, zIndex: 0}}/>}
              <span style={{position: 'relative'}}>{w}</span>
            </span>;
          })}
        </div>
        {deck && <div style={{...F.semi, fontWeight: 400, fontSize: 30, color: '#4a453f', marginTop: 22, lineHeight: 1.35}}>{deck}</div>}
        {[0, 1, 2].map(i => <div key={i} style={{height: 12, background: '#d9d3c6', marginTop: 18, width: `${92 - i * 15}%`}}/>)}
      </div>
    </Center>
  </Cam>;
};
export const Quote = ({t, dur, text, by}) => <Cam t={t} dur={dur} push={.07} hits={[.1]}>
  <Center>
    <div style={{...F.serif, fontSize: 300, color: C.red, lineHeight: .6, height: 120, opacity: seg(t, 0, .3)}}>“</div>
    <div style={{...F.serif, fontWeight: 600, fontSize: 78, color: C.cream, maxWidth: 1450, textAlign: 'center', lineHeight: 1.2}}><MkWords t={t} at={.2} text={text} stagger={.09}/></div>
    {by && <Label size={28} style={{marginTop: 40, opacity: seg(t, 1.2, 1.6)}}>{by}</Label>}
  </Center>
</Cam>;

// ------------------------------------------------------------------ people
export const Person = ({t, dur, name, role, org, facts = [], color = 'gold', tag}) => {
  const k = eo5(seg(t, 0, .4)); const col = COL(color);
  return <Cam t={t} dur={dur} push={.06}>
    <Center style={{perspective: 1800}}>
      <div style={{display: 'flex', gap: 60, alignItems: 'center', transform: `translateX(${(1 - k) * -400}px) rotateY(${(1 - k) * 25}deg)`, opacity: clamp(k * 2)}}>
        <div style={{width: 420, height: 520, background: 'linear-gradient(160deg,#2c2520,#14110f)', border: `3px solid ${col}`, borderRadius: 8, position: 'relative',
          overflow: 'hidden', boxShadow: `0 30px 80px rgba(0,0,0,.7), 0 0 50px ${hexA(col, .25)}`}}>
          <div style={{position: 'absolute', left: '50%', top: 110, width: 190, height: 190, borderRadius: '50%', background: '#4a3f36', transform: 'translateX(-50%)'}}/>
          <div style={{position: 'absolute', left: '50%', top: 300, width: 330, height: 300, borderRadius: '50% 50% 0 0', background: '#4a3f36', transform: 'translateX(-50%)'}}/>
          <div style={{position: 'absolute', left: 0, right: 0, top: `${(t * 40) % 100}%`, height: 3, background: hexA(col, .6), boxShadow: `0 0 18px ${col}`}}/>
          <div style={{position: 'absolute', top: 16, left: 18, ...F.mono, fontSize: 18, color: col, letterSpacing: 3}}>FILE · {tag || 'SUBJECT'}</div>
        </div>
        <div style={{width: 820}}>
          <div style={{...F.mono, fontSize: 26, color: col, letterSpacing: 6}}>{org}</div>
          <div style={{...F.wide, fontSize: 96, color: C.cream, lineHeight: 1, margin: '12px 0 16px'}}>{name}</div>
          <div style={{...F.semi, fontSize: 40, color: '#cdbfae'}}>{role}</div>
          <div style={{marginTop: 30}}>{facts.map((f, i) => <div key={i} style={{...F.mono, fontSize: 28, color: C.cream, marginTop: 14, opacity: seg(t, .6 + i * .3, .9 + i * .3),
            transform: `translateX(${(1 - eo(seg(t, .6 + i * .3, .9 + i * .3))) * 40}px)`}}><span style={{color: col}}>▸ </span><Mk text={f}/></div>)}</div>
        </div>
      </div>
    </Center>
  </Cam>;
};
export const Pair = ({t, dur, a, b, link}) => {
  const card = (p, side) => {
    const k = eo5(seg(t, side ? .15 : 0, side ? .55 : .4));
    return <div style={{width: 560, padding: 40, background: '#1b1714', border: `3px solid ${COL(p.color || 'gold')}`, borderRadius: 10, transform: `translateX(${(1 - k) * (side ? 600 : -600)}px)`,
      textAlign: 'center', boxShadow: '0 30px 70px rgba(0,0,0,.6)'}}>
      <div style={{width: 170, height: 170, margin: '0 auto 24px', borderRadius: '50%', background: '#3d342d', border: `3px solid ${COL(p.color || 'gold')}`}}/>
      <div style={{...F.wide, fontSize: 60, color: C.cream, lineHeight: 1}}>{p.name}</div>
      <div style={{...F.mono, fontSize: 24, color: COL(p.color || 'gold'), marginTop: 16, letterSpacing: 3}}>{p.role}</div>
    </div>;
  };
  return <Cam t={t} dur={dur} push={.06}><Center>
    <div style={{display: 'flex', alignItems: 'center', gap: 70}}>{card(a, 0)}
      <div style={{...F.tall, fontSize: 70, color: C.gold, opacity: seg(t, .6, 1)}}>{link || '+'}</div>{card(b, 1)}</div>
  </Center></Cam>;
};

// ------------------------------------------------------------------ data
export const Counter = ({t, dur, kicker, prefix = '$', value, suffix = '', sub, land = 1.6, color = 'gold', size = 150}) => {
  let di = 0; const h = Math.round(size * 1.12); const landed = t >= land; const col = COL(color);
  return <Cam t={t} dur={dur} push={.05} hits={[land]}>
    <Center>
      {kicker && <Label size={30} style={{marginBottom: 26}}>{kicker}</Label>}
      <div style={{...F.wide, fontSize: size, color: landed ? col : C.cream, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap',
        filter: landed ? `drop-shadow(0 0 ${lerp(60, 22, seg(t, land, land + .8))}px ${hexA(col, .7)})` : 'none',
        transform: `scale(${landed ? lerp(1.12, 1, eo(seg(t, land, land + .4))) : 1})`}}>
        <span>{prefix}</span>
        {value.split('').map((ch, i) => {
          if (!/[0-9]/.test(ch)) return <span key={i}>{ch}</span>;
          const at = Math.min(land - .9 + (di++) * .08, land); const kk = eo5(seg(t, at - .9, at)); const target = 20 + +ch; const pos = kk * target;
          return <div key={i} style={{height: h, overflow: 'hidden', display: 'inline-block'}}>
            <div style={{transform: `translateY(${-pos * h}px)`, filter: kk < .999 ? `blur(${(1 - kk) * 6}px)` : 'none'}}>
              {Array.from({length: target + 1}, (_, j) => <div key={j} style={{height: h, lineHeight: `${h}px`}}>{j % 10}</div>)}
            </div></div>;
        })}
        <span>{suffix}</span>
      </div>
      {sub && <div style={{marginTop: 30, opacity: seg(t, land + .3, land + .7), ...F.semi, fontSize: 40, color: C.cream}}><Mk text={sub}/></div>}
    </Center>
    <Flash t={t} at={land} color={col} max={.4}/>
    <Burst t={t} at={land} color={col}/>
  </Cam>;
};
export const Burst = ({t, at, n = 60, color = C.gold}) => {
  if (t < at || t > at + 2.2) return null; const dt = t - at;
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{Array.from({length: n}, (_, i) => {
    const a = random('pa' + i) * Math.PI * 2, v = 300 + random('pv' + i) * 900;
    const s = 3 + random('ps' + i) * 6;
    return <div key={i} style={{position: 'absolute', left: 960 + Math.cos(a) * v * dt, top: 540 + Math.sin(a) * v * dt + 300 * dt * dt, width: s, height: s, borderRadius: '50%',
      background: color, opacity: clamp(1 - dt / (0.8 + random('pl' + i))), boxShadow: `0 0 10px ${color}`}}/>;
  })}</AbsoluteFill>;
};
export const BigNum = ({t, dur, kicker, value, unit, color = 'green', chart = true, hitAt = .8, sub}) => {
  const col = COL(color);
  const pts = Array.from({length: 40}, (_, i) => [i / 39, Math.pow(i / 39, 2.6) + Math.sin(i * 1.7) * .02]);
  const k = eo(seg(t, 0, hitAt + .6));
  const d = pts.slice(0, Math.max(2, Math.floor(k * pts.length))).map(([x, y], i) => `${i ? 'L' : 'M'}${x * 1700},${(1 - y) * 700}`).join(' ');
  return <Cam t={t} dur={dur} push={.08} hits={[hitAt]}>
    {chart && <svg width={1920} height={1080} style={{position: 'absolute', opacity: .5}}><g transform="translate(110,190)"><path d={d} fill="none" stroke={col} strokeWidth={6}/></g></svg>}
    <Center>
      {kicker && <Label size={30} style={{opacity: seg(t, .1, .4)}}>{kicker}</Label>}
      <div style={{...F.wide, fontSize: 240, color: C.cream, lineHeight: 1.05, transform: `scale(${sp(t, hitAt, 9)})`, textShadow: `0 0 50px ${hexA(col, .5)}`, whiteSpace: 'nowrap'}}><Mk text={value}/></div>
      {unit && <div style={{...F.tall, fontSize: 70, color: col, letterSpacing: 10, opacity: seg(t, hitAt + .4, hitAt + .8)}}>{unit}</div>}
      {sub && <div style={{...F.semi, fontSize: 40, color: C.cream, marginTop: 20, opacity: seg(t, hitAt + .6, hitAt + 1)}}><Mk text={sub}/></div>}
    </Center>
    <Flash t={t} at={hitAt} color={col} max={.3}/>
  </Cam>;
};
export const Bars = ({t, dur, kicker, items, color = 'gold', max}) => {
  const M = max || Math.max(...items.map(i => i[1])); const n = items.length;
  const bw = Math.min(260, 1300 / n - 40);
  return <Cam t={t} dur={dur} push={.05}>
    <Center>
      {kicker && <Label size={30} style={{position: 'absolute', top: 120}}>{kicker}</Label>}
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 60, height: 620, borderBottom: '3px solid #4a4038', marginTop: 60}}>
        {items.map(([lab, v, disp, c], i) => {
          const k = eo5(seg(t, .2 + i * .35, .9 + i * .35)); const hh = Math.max(6, 520 * v / M * k);
          return <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: bw}}>
            <div style={{...F.wide, fontSize: 56, color: C.cream, marginBottom: 14, opacity: clamp(k * 3)}}>{disp}</div>
            <div style={{width: bw, height: hh, background: COL(c || (i === n - 1 ? color : 'dim')), boxShadow: i === n - 1 ? `0 0 40px ${hexA(COL(color), .5)}` : 'none', borderRadius: '6px 6px 0 0'}}/>
          </div>;
        })}
      </div>
      <div style={{display: 'flex', gap: 60, marginTop: 18}}>
        {items.map(([lab], i) => <div key={i} style={{width: bw, textAlign: 'center', ...F.mono, fontSize: 24, color: '#a8998a', letterSpacing: 2}}>{lab}</div>)}
      </div>
    </Center>
  </Cam>;
};
export const LineT = ({t, dur, kicker, points, color = 'gold', upto}) => {
  const n = points.length; const M = Math.max(...points.map(p => p[1])); const W = 1440, Hh = 560, x0 = 240, y0 = 820;
  const shown = upto ?? n - 1;
  const k = eo(seg(t, .2, Math.max(1.2, dur - .8)));
  const prog = k * shown;
  const X = i => x0 + i / (n - 1) * W, Y = v => y0 - v / M * Hh;
  let d = `M${X(0)},${Y(points[0][1])}`;
  for (let i = 1; i <= Math.ceil(prog); i++) { const f = Math.min(1, prog - (i - 1)); const xx = lerp(X(i - 1), X(i), f), yy = lerp(Y(points[i - 1][1]), Y(points[i][1]), f); d += ` L${xx},${yy}`; }
  const col = COL(color);
  return <Cam t={t} dur={dur} push={.04}>
    {kicker && <div style={{position: 'absolute', top: 110, left: x0}}><Label size={30}>{kicker}</Label></div>}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {[0, 1, 2, 3].map(i => <line key={i} x1={x0} x2={x0 + W} y1={y0 - i * Hh / 3} y2={y0 - i * Hh / 3} stroke="#2e2823" strokeWidth={2}/>)}
      <path d={d + ` L${lerp(X(0), X(n - 1), prog / (n - 1))},${y0} L${X(0)},${y0} Z`} fill={hexA(col, .14)}/>
      <path d={d} fill="none" stroke={col} strokeWidth={7} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${hexA(col, .8)})`}}/>
      {points.map(([lab, v, disp], i) => {
        const on = prog >= i - .02;
        return <g key={i} opacity={on ? 1 : 0}>
          <circle cx={X(i)} cy={Y(v)} r={12} fill={col}/>
          <text x={X(i)} y={Y(v) - 34} textAnchor="middle" style={{...F.wide, fontSize: 54, fill: C.cream}}>{disp}</text>
          <text x={X(i)} y={y0 + 48} textAnchor="middle" style={{...F.mono, fontSize: 24, fill: '#a8998a', letterSpacing: 2}}>{lab}</text>
        </g>;
      })}
    </svg>
  </Cam>;
};
export const Ring = ({t, dur, value, label, kicker, color = 'gold'}) => {
  const col = COL(color); const k = eo(seg(t, .2, 1.8)); const R = 300, L = 2 * Math.PI * R;
  return <Cam t={t} dur={dur} push={.06}><Center>
    <svg width={760} height={760} style={{position: 'absolute', transform: 'rotate(-90deg)'}}>
      <circle cx={380} cy={380} r={R} fill="none" stroke="#2a241f" strokeWidth={40}/>
      <circle cx={380} cy={380} r={R} fill="none" stroke={col} strokeWidth={40} strokeDasharray={L} strokeDashoffset={L * (1 - k * value / 100)} strokeLinecap="round"
        style={{filter: `drop-shadow(0 0 16px ${hexA(col, .8)})`}}/>
    </svg>
    {kicker && <Label size={26} style={{marginBottom: 6}}>{kicker}</Label>}
    <div style={{...F.wide, fontSize: 190, color: C.cream}}>{Math.round(k * value)}%</div>
    <div style={{...F.mono, fontSize: 28, color: col, letterSpacing: 4, maxWidth: 480, textAlign: 'center'}}>{label}</div>
  </Center></Cam>;
};
export const Flow = ({t, dur, from, to = 'anthropic', kicker}) => {
  const n = from.length;
  return <Cam t={t} dur={dur} push={.05}>
    {kicker && <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center'}}><Label size={30}>{kicker}</Label></div>}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {from.map((f, i) => {
        const y = 540 + (i - (n - 1) / 2) * 300; const k = eo(seg(t, .5 + i * .4, 1.3 + i * .4));
        return <g key={i}>
          <path d={`M520,${y} C900,${y} 1000,540 1360,540`} fill="none" stroke="#3a322b" strokeWidth={6}/>
          <path d={`M520,${y} C900,${y} 1000,540 1360,540`} fill="none" stroke={C.gold} strokeWidth={8} strokeDasharray="1200" strokeDashoffset={1200 * (1 - k)}
            style={{filter: `drop-shadow(0 0 10px ${C.gold})`}}/>
        </g>;
      })}
    </svg>
    {from.map(([logo, amt], i) => {
      const y = 540 + (i - (n - 1) / 2) * 300; const k = sp(t, i * .2, 12);
      return <div key={i} style={{position: 'absolute', left: 170, top: y - 110, width: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${k})`}}>
        <Svg name={logo} size={130} color={C.cream}/>
        <div style={{...F.wide, fontSize: 54, color: C.gold, marginTop: 10, whiteSpace: 'nowrap', opacity: seg(t, .9 + i * .4, 1.2 + i * .4)}}>{amt}</div>
      </div>;
    })}
    <div style={{position: 'absolute', left: 1380, top: 410, width: 260, height: 260, borderRadius: '50%', background: '#1b1714', border: `4px solid ${C.cream}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(t, .3, 12)})`, boxShadow: `0 0 ${30 + 40 * seg(t, 1.3, 2)}px ${hexA(C.gold, .5)}`}}>
      <Svg name={to} size={130} color={C.cream}/>
    </div>
  </Cam>;
};

// ------------------------------------------------------------------ timeline / list
export const TimelineT = ({t, dur, items, focus}) => {
  const n = items.length, gap = 520; const f = focus ?? n - 1;
  const pan = lerp(Math.max(0, f - 1) * gap, f * gap, eio(seg(t, 0, Math.min(1.4, dur * .5))));
  return <Cam t={t} dur={dur} push={.03}>
    <AbsoluteFill style={{transform: `translateX(${960 - 200 - pan}px)`}}>
      <div style={{position: 'absolute', left: -2000, width: 6000, top: 520, height: 4, background: '#4a4038'}}/>
      {items.map(([lab, txt], i) => {
        const on = i <= f; const isF = i === f;
        return <div key={i} style={{position: 'absolute', left: 200 + i * gap - 200, top: 380, width: 400, textAlign: 'center'}}>
          <div style={{...F.mono, fontWeight: 600, fontSize: 30, color: isF ? C.gold : '#7d7064', letterSpacing: 4}}>{lab}</div>
          <div style={{width: isF ? 34 : 20, height: isF ? 34 : 20, borderRadius: '50%', background: on ? (isF ? C.gold : C.cream) : '#4a4038', margin: `${isF ? 98 : 105}px auto 0`,
            boxShadow: isF ? `0 0 30px ${C.gold}` : 'none'}}/>
          <div style={{...F.wide, fontSize: isF ? 50 : 34, color: isF ? C.cream : '#8a7d70', marginTop: 50, lineHeight: 1.1, opacity: isF ? seg(t, .6, 1) : .8}}>{txt}</div>
        </div>;
      })}
    </AbsoluteFill>
  </Cam>;
};
export const List = ({t, dur, kicker, items, color = 'red', numbered = true, gap = .5}) => <Cam t={t} dur={dur} push={.05}>
  <AbsoluteFill style={{justifyContent: 'center', paddingLeft: 300}}>
    {kicker && <Label size={30} style={{marginBottom: 40}}>{kicker}</Label>}
    {items.map((it, i) => {
      const k = eo5(seg(t, .2 + i * gap, .55 + i * gap));
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 40, marginBottom: 34, opacity: clamp(k * 2), transform: `translateX(${(1 - k) * 120}px)`}}>
        {numbered && <div style={{...F.tall, fontSize: 96, color: COL(color), width: 110}}>{String(i + 1).padStart(2, '0')}</div>}
        <div style={{...F.semi, fontWeight: 700, fontSize: 54, color: C.cream, maxWidth: 1200}}><Mk text={it}/></div>
      </div>;
    })}
  </AbsoluteFill>
</Cam>;

// ------------------------------------------------------------------ special
export const Agencies = ({t, dur}) => {
  const A = ['DOD', 'STATE', 'TREASURY', 'DOJ', 'DHS', 'HHS', 'DOE', 'NASA', 'VA', 'USDA', 'DOT', 'EPA', 'HUD', 'DOL', 'DOC', 'ED', 'DOI', 'GSA', 'SBA', 'SSA', 'OPM', 'NSF', 'NRC', 'FDA'];
  const cols = 8, w = 200, h = 128, gap = 18; const dive = seg(t, dur - 1.0, dur);
  return <Cam t={t} dur={dur} push={.04}>
    <AbsoluteFill style={{transform: `scale(${1 + eio(dive) * 5})`, transformOrigin: '50% 50%', perspective: 1400}}>
      <div style={{position: 'absolute', left: 960 - (cols * (w + gap) - gap) / 2, top: 300, display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap, transform: 'rotateX(14deg)', transformStyle: 'preserve-3d'}}>
        {A.map((a, i) => {
          const at = .25 + i * .085; const flip = eo5(seg(t, at, at + .25)); const isCo = i === 11;
          return <div key={a} style={{height: h, position: 'relative', transformStyle: 'preserve-3d', transform: `rotateY(${flip * 180}deg)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 10, background: '#1d1916', border: '2px solid #3d342c', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
              <Svg name="building-2" size={38} color="#8a7a69"/><div style={{...F.mono, fontSize: 20, color: '#b9aa98', letterSpacing: 2}}>{a}</div></div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 10, background: isCo ? '#000' : hexA(C.red, .9),
              border: `2px solid ${isCo ? C.gold : '#ff8a80'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {isCo ? <div style={{width: 130, height: 26, background: C.gold}}/> : <div style={{...F.tall, fontSize: 44, color: '#fff'}}>{a}</div>}
              {!isCo && <div style={{position: 'absolute', left: 14, right: 14, top: '50%', height: 6, background: '#fff', transform: 'rotate(-14deg)'}}/>}
            </div></div>;
        })}
      </div>
    </AbsoluteFill>
    <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', opacity: 1 - dive}}><Label size={30} color={C.red}>Every federal agency</Label></div>
  </Cam>;
};
export const Pentagon = ({t, dur, label = 'THE PENTAGON'}) => {
  const pent = r => Array.from({length: 5}, (_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; });
  const rs = [380, 330, 280, 230, 180, 130];
  return <Cam t={t} dur={dur} push={.06}>
    <Center style={{perspective: 1600}}>
      <svg width={1100} height={1000} viewBox="-550 -500 1100 1000" style={{transform: `rotateX(${lerp(62, 48, eo(seg(t, 0, dur)))}deg) rotateZ(${t * 6}deg)`, overflow: 'visible'}}>
        {rs.map((r, i) => { const L = 10 * r * Math.sin(Math.PI / 5); const k = eo(seg(t, .1 + i * .12, .9 + i * .12));
          return <polygon key={r} points={pent(r).map(p => p.join(',')).join(' ')} fill={i === 5 ? hexA(C.gold, .12 * k) : 'none'} stroke={C.gold} strokeWidth={i ? 3 : 6}
            strokeDasharray={L} strokeDashoffset={L * (1 - k)}/>; })}
        {pent(380).map(([x, y], i) => { const k = eo(seg(t, .9 + i * .06, 1.4 + i * .06)); return <line key={i} x1={x * .34} y1={y * .34} x2={x * (.34 + .66 * k)} y2={y * (.34 + .66 * k)} stroke={C.gold} strokeWidth={2.5}/>; })}
      </svg>
    </Center>
    {label && <div style={{position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', ...F.wide, fontSize: 92, color: C.cream, letterSpacing: 6, opacity: seg(t, 1.1, 1.5)}}>{label}</div>}
  </Cam>;
};
export const FlagT = ({t, dur, flag, text, strike = true}) => {
  const x = strike ? eo5(seg(t, .45, .62)) : 0, x2 = strike ? eo5(seg(t, .55, .72)) : 0;
  return <Cam t={t} dur={dur} push={.05} hits={[.5]}><Center>
    <div style={{position: 'relative', transform: `scale(${sp(t, 0, 12)}) rotate(${-3 + t}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,.8)'}}>
      <Img src={staticFile(`svg/flag_${flag}.svg`)} style={{width: 680, display: 'block', filter: `saturate(${1 - x * .6}) brightness(${1 - x * .35})`}}/>
      {strike && <><div style={{position: 'absolute', left: '50%', top: '50%', width: 860 * x, height: 26, background: C.red, transform: 'translate(-50%,-50%) rotate(34deg)'}}/>
        <div style={{position: 'absolute', left: '50%', top: '50%', width: 860 * x2, height: 26, background: C.red, transform: 'translate(-50%,-50%) rotate(-34deg)'}}/></>}
    </div>
    <div style={{...F.tall, fontSize: 140, color: C.cream, marginTop: 40}}><MkWords t={t} at={.1} text={text}/></div>
  </Center></Cam>;
};
export const Months = ({t, dur, items, kicker, year = '2026'}) => <Cam t={t} dur={dur} push={.06}>
  <Center style={{perspective: 1400}}>
    {kicker && <Label size={30}>{kicker}</Label>}
    <div style={{display: 'flex', gap: 40, marginTop: 40}}>
      {items.map((m, i) => {
        const at = .15 + i * .42; const k = eo5(seg(t, at, at + .3)); const active = t >= at && (i === items.length - 1 || t < at + .42);
        return <div key={i} style={{width: 300, height: 340, borderRadius: 16, background: active ? C.cream : '#221d19', color: active ? '#15120f' : '#5b5047',
          transform: `rotateX(${(1 - k) * -90}deg)`, transformOrigin: '50% 0%', opacity: k > 0 ? 1 : 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{...F.mono, fontSize: 28, letterSpacing: 6, color: active ? C.red : '#5b5047'}}>{year}</div>
          <div style={{...F.wide, fontSize: 86, lineHeight: 1.1}}>{m}</div></div>;
      })}
    </div>
  </Center>
</Cam>;
const FL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$';
const Flap = ({ch, t, at, size, fg = C.cream}) => {
  const c = t >= at ? ch : FL[Math.floor(random(ch + Math.floor(t * 24)) * FL.length)];
  return <div style={{width: size * .72, height: size * 1.05, background: '#161310', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', ...F.tall, fontSize: size, color: fg, position: 'relative'}}>
    {c}<div style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: '#000'}}/></div>;
};
export const FlapT = ({t, dur, big = 'ANT', small = 'NASDAQ', kicker, tape}) => <Enter t={t} kind="whip"><Cam t={t} dur={dur} push={.06}>
  <Center>
    {kicker && <Label size={30} color={C.green}>{kicker}</Label>}
    <div style={{display: 'flex', gap: 14, marginTop: 30}}>{big.split('').map((ch, i) => <Flap key={i} ch={ch} t={t} at={.5 + i * .25} size={210}/>)}</div>
    {small && <div style={{display: 'flex', gap: 8, marginTop: 26}}>{small.split('').map((ch, i) => <Flap key={i} ch={ch} t={t} at={1.2 + i * .08} size={70} fg={C.green}/>)}</div>}
  </Center>
  {tape && <div style={{position: 'absolute', bottom: 200, left: 0, right: 0, height: 64, background: hexA(C.green, .1), borderTop: `2px solid ${C.green}`, borderBottom: `2px solid ${C.green}`, overflow: 'hidden'}}>
    <div style={{...F.mono, fontWeight: 600, fontSize: 34, color: C.green, whiteSpace: 'nowrap', lineHeight: '60px', transform: `translateX(${-t * 260}px)`}}>{(tape + '   ▲   ').repeat(12)}</div></div>}
</Cam></Enter>;
export const Warn = ({t, dur, text, icon = 'triangle-alert'}) => {
  const beat = (Math.sin(t * Math.PI * 2 * 1.15) + 1) / 2;
  return <Glitch t={t} at={[0, Math.max(.5, dur - .7)]} len={.16}><Cam t={t} dur={dur} push={.1}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${hexA(C.red, .22 + beat * .12)}, transparent 65%)`}}/>
    <Center>
      <div style={{transform: `scale(${1 + beat * .06})`, filter: `drop-shadow(0 0 ${20 + beat * 30}px ${C.red})`}}><Svg name={icon} size={300} color={C.red}/></div>
      <div style={{...F.tall, fontSize: 112, color: C.cream, marginTop: 30, maxWidth: 1600, textAlign: 'center'}}><MkWords t={t} at={.35} text={text} stagger={.08}/></div>
    </Center>
  </Cam></Glitch>;
};
export const Terminal = ({t, dur, lines}) => {
  const rate = 34; let budget = Math.max(0, t - .3) * rate; const k = eo5(seg(t, 0, .4));
  return <Cam t={t} dur={dur} push={.05}><Center style={{perspective: 1800}}>
    <div style={{width: 1380, height: 720, background: '#0d0f10', borderRadius: 14, border: '2px solid #2b2f31', boxShadow: `0 40px 100px rgba(0,0,0,.8), 0 0 60px ${hexA('#d97757', .18)}`,
      transform: `translateY(${(1 - k) * 600}px) rotateX(8deg)`, overflow: 'hidden'}}>
      <div style={{height: 52, background: '#1a1d1f', display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
        {['#ff5f57', '#febc2e', '#28c840'].map(c => <div key={c} style={{width: 16, height: 16, borderRadius: '50%', background: c}}/>)}
        <div style={{...F.mono, fontSize: 20, color: '#7b8387', marginLeft: 20}}>~/project — claude</div>
      </div>
      <div style={{padding: '28px 36px', ...F.mono, fontSize: 30, lineHeight: 1.55}}>
        {lines.map(([kind, txt], i) => {
          if (budget <= 0) return null; const show = txt.slice(0, Math.floor(budget)); budget -= txt.length + 6;
          const col = kind === 'cmd' ? '#e8e3da' : kind === 'ok' ? C.green : kind === 'ai' ? '#d97757' : '#8f979b';
          return <div key={i} style={{color: col}}>{kind === 'cmd' ? <span style={{color: '#d97757'}}>&gt; </span> : kind === 'ok' ? '✔ ' : kind === 'ai' ? '● ' : '  '}{show}</div>;
        })}
        <span style={{display: 'inline-block', width: 16, height: 32, background: '#e8e3da', opacity: Math.floor(t * 2.5) % 2}}/>
      </div>
    </div>
  </Center></Cam>;
};
export const Versus = ({t, dur, left, right}) => {
  const side = (s, i) => {
    const k = eo5(seg(t, i * .5, .4 + i * .5)); const col = COL(s.color);
    return <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', opacity: clamp(k * 2),
      transform: `translateY(${(1 - k) * 80}px)`}}>
      <Label size={26} color={col}>{s.kicker}</Label>
      <div style={{...F.wide, fontSize: 68, color: C.cream, textAlign: 'center', marginTop: 16, lineHeight: 1.05}}>{s.title}</div>
      <div style={{...F.semi, fontSize: 32, color: '#b6a999', marginTop: 16}}>{s.sub}</div>
      {s.stamp && <div style={{position: 'absolute', top: '74%', left: '50%'}}><Stamp t={t} at={s.stampAt ?? (.9 + i * .6)} text={s.stamp} size={70} color={col} rot={i ? 6 : -6}/></div>}
    </div>;
  };
  return <Cam t={t} dur={dur} push={.04} hits={[left.stampAt ?? .9, right.stampAt ?? 1.5]}>
    <AbsoluteFill style={{display: 'flex', flexDirection: 'row'}}>{side(left, 0)}<div style={{width: 4, background: '#3a322b', margin: '160px 0'}}/>{side(right, 1)}</AbsoluteFill>
    <div style={{position: 'absolute', left: 900, top: 470, width: 120, height: 120, borderRadius: '50%', background: C.bg, border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      ...F.tall, fontSize: 56, color: C.gold}}>VS</div>
  </Cam>;
};
export const Switch = ({t, dur, label, offAt = .8, onAt}) => {
  const off = t >= offAt && !(onAt && t >= onAt);
  const flick = t >= offAt && t < offAt + .35 ? (Math.floor(t * 30) % 2) : 0;
  const lvl = off ? 0 : 1;
  return <Cam t={t} dur={dur} push={.05} hits={[offAt].concat(onAt ? [onAt] : [])}><Center>
    <div style={{...F.wide, fontSize: 96, whiteSpace: 'nowrap', color: lvl && !flick ? C.cream : '#2a2420', textShadow: lvl && !flick ? `0 0 40px ${hexA(C.gold, .5)}` : 'none'}}>{label}</div>
    <div style={{...F.mono, fontWeight: 600, fontSize: 40, letterSpacing: 8, marginTop: 30, color: off ? C.red : C.green}}>{off ? '● OFFLINE' : '● ONLINE'}</div>
  </Center>
  {off && <AbsoluteFill style={{background: 'rgba(0,0,0,.35)'}}/>}</Cam>;
};
export const Chat = ({t, dur, users = 1000000, days = 5}) => {
  const k = eo(seg(t, .2, Math.max(1, dur - .8))); const n = Math.round(Math.pow(k, 2.2) * users);
  const bubbles = Array.from({length: 14}, (_, i) => i);
  return <Cam t={t} dur={dur} push={.06}>
    {bubbles.map(i => {
      const at = .2 + i * (dur - 1) / 14; if (t < at) return null; const kk = eo5(seg(t, at, at + .3));
      const x = 160 + random('bx' + i) * 1500, y = 120 + random('by' + i) * 760;
      return <div key={i} style={{position: 'absolute', left: x, top: y, padding: '14px 22px', borderRadius: 20, background: i % 3 ? '#262019' : '#3a2f25', opacity: .75 * kk,
        transform: `scale(${kk})`, ...F.semi, fontSize: 24, color: '#d8ccbd', width: 200 + random('bw' + i) * 140}}>
        <div style={{height: 10, background: '#5a4c40', borderRadius: 5, width: '90%'}}/><div style={{height: 10, background: '#5a4c40', borderRadius: 5, width: '60%', marginTop: 8}}/></div>;
    })}
    <Center>
      <div style={{background: 'rgba(12,11,10,.85)', padding: '30px 60px', borderRadius: 20, textAlign: 'center'}}>
        <div style={{...F.wide, fontSize: 170, color: C.cream}}>{n.toLocaleString('en-US')}</div>
        <Label size={34} color={C.green}>users in {days} days</Label>
      </div>
    </Center>
  </Cam>;
};
export const Books = ({t, dur, label, value}) => {
  const n = 18;
  return <Cam t={t} dur={dur} push={.06} hits={[.3]}>
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 260}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 6}}>
        {Array.from({length: n}, (_, i) => { const k = eo5(seg(t, i * .05, .3 + i * .05)); const h = 260 + random('bh' + i) * 160;
          return <div key={i} style={{width: 46 + random('bw' + i) * 20, height: h, transform: `translateY(${(1 - k) * -900}px)`, borderRadius: 3,
            background: ['#7a3b2e', '#2f4a5a', '#5a4a2a', '#3e3a52', '#6b5b3e'][i % 5], borderTop: '6px solid rgba(255,255,255,.12)'}}/>; })}
      </div>
    </AbsoluteFill>
    <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center'}}>
      {value && <div style={{...F.wide, fontSize: 130, color: C.cream}}><MkWords t={t} at={.8} text={value}/></div>}
      <Label size={30} style={{marginTop: 10}}>{label}</Label>
    </div>
  </Cam>;
};
export const Outro = ({t, dur}) => {
  const k = sp(t, .2, 11); const click = t > 1.4;
  return <Cam t={t} dur={dur} push={.04}><Center>
    <div style={{...F.wide, fontSize: 90, color: C.cream, marginBottom: 50, opacity: seg(t, 0, .4)}}>WHICH COMPANY <span style={{color: C.gold}}>NEXT?</span></div>
    <div style={{transform: `scale(${k * (click && t < 1.6 ? .92 : 1)})`, padding: '30px 80px', borderRadius: 14, background: click ? '#2a2420' : C.red, ...F.wide, fontSize: 60,
      color: '#fff', letterSpacing: 4}}>{click ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
  </Center></Cam>;
};

export const TPL = {map: MapT, date: DateT, big: Big, lines: Lines, icon: Icon, logo: Logo, montage: Montage, title: Title, chapter: Chapter, file: FileT, headline: Headline,
  quote: Quote, person: Person, pair: Pair, counter: Counter, bignum: BigNum, bars: Bars, line: LineT, ring: Ring, flow: Flow, timeline: TimelineT, list: List,
  agencies: Agencies, pentagon: Pentagon, flag: FlagT, months: Months, flap: FlapT, warn: Warn, terminal: Terminal, versus: Versus, switch: Switch, chat: Chat,
  books: Books, outro: Outro};
