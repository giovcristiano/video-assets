import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, random} from 'remotion';
import {C, F, FPS, useFonts, clamp, seg, eo, eo5, eio, lerp, sp, Cam, Enter, Glitch, Defs, Backdrop, Finish, LightSweep, Flash,
  Label, Svg, Stamp, Words, Captions, hexA, shake} from './lib.jsx';
import MAP from './map.json';
import CUES from './cues.json';

const SC = CUES.scenes;

// ---------------------------------------------------------------- map
const RED_IDS = {'156': 1, '643': 1, '364': 1, '408': 1}; // China, Russia, Iran, North Korea
const WorldMap = ({t, keys, hl = {}, hlAt = 0, pins = [], states = false, dimLand = .9}) => {
  // keys: [[time, x, y, zoom]] camera keyframes in map space
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [ta, xa, ya, za] = keys[i], [tb, xb, yb, zb] = keys[Math.min(i + 1, keys.length - 1)];
  const k = tb > ta ? eio(seg(t, ta, tb)) : 1;
  const z = Math.exp(lerp(Math.log(za), Math.log(zb), k));
  // keep the motion feeling like a flight: centre moves in screen space proportional to zoom
  const x = lerp(xa, xb, k), y = lerp(ya, yb, k);
  const hk = eo(seg(t, hlAt, hlAt + .5));
  return <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs>
      <radialGradient id="land" cx="50%" cy="40%" r="80%"><stop offset="0" stopColor="#3a3029"/><stop offset="1" stopColor="#221c18"/></radialGradient>
    </defs>
    <g transform={`translate(${960 - x * z},${540 - y * z}) scale(${z})`}>
      {MAP.countries.map(c => {
        const h = hl[c.id];
        return <path key={c.id + c.n} d={c.d} fill={h ? hexA(h, .25 + .55 * hk) : 'url(#land)'} fillOpacity={h ? 1 : dimLand}
          stroke={h ? h : '#5a4d42'} strokeWidth={h ? 1.6 : .7} vectorEffect="non-scaling-stroke"
          style={h ? {filter: `drop-shadow(0 0 ${10 * hk}px ${h})`} : undefined}/>;
      })}
      {states && MAP.states.map(s => <path key={s.id} d={s.d} fill="none" stroke="#6b5b4d" strokeWidth={.5} vectorEffect="non-scaling-stroke"/>)}
      {pins.map(([p, at, col], j) => {
        if (t < at) return null;
        const [px, py] = MAP.P[p];
        const r = (tt => (tt % 1.2) / 1.2)(t - at);
        return <g key={j}>
          <circle cx={px} cy={py} r={(4 + r * 26) / z * 3} fill="none" stroke={col} strokeWidth={2} vectorEffect="non-scaling-stroke" opacity={1 - r}/>
          <circle cx={px} cy={py} r={5 / z * 3 * sp(t, at, 8)} fill={col} style={{filter: `drop-shadow(0 0 6px ${col})`}}/>
        </g>;
      })}
    </g>
  </svg>;
};

// ---------------------------------------------------------------- scenes
const DateScene = ({t, dur}) => {
  const txt = 'FEBRUARY 27, 2026';
  const n = Math.floor(clamp((t - .25) / 1.1) * txt.length);
  const dc = MAP.P.dc;
  return <AbsoluteFill>
    <Cam t={t} dur={dur} push={0} drift={6}>
      <WorldMap t={t} keys={[[0, 960, 600, 1.05], [dur, dc[0], dc[1], 3.2]]} pins={[['dc', 1.25, C.gold]]} dimLand={.55}/>
    </Cam>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{...F.mono, fontWeight: 600, fontSize: 92, color: C.cream, letterSpacing: 10, textShadow: '0 0 40px rgba(0,0,0,.9)'}}>
        {txt.slice(0, n)}<span style={{opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.gold}}>▌</span>
      </div>
      <Label style={{marginTop: 22, opacity: seg(t, 1.4, 1.8)}}>Washington, D.C.</Label>
    </AbsoluteFill>
  </AbsoluteFill>;
};

const President = ({t, dur}) => {
  const k = sp(t, 0, 13);
  const rings = [0, .35, .7, 1.05, 1.4];
  return <Cam t={t} dur={dur} push={.08} hits={[.05]}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      {rings.map((a, i) => {
        const r = ((t - a) % 1.4) / 1.4;
        if (t < a) return null;
        return <div key={i} style={{position: 'absolute', width: 260 + r * 1500, height: 260 + r * 1500, borderRadius: '50%',
          border: `3px solid ${hexA(C.gold, (1 - r) * .7)}`}}/>;
      })}
      <div style={{transform: `scale(${k})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle at 50% 35%, #2b241e, #120f0d)',
          border: `4px solid ${C.gold}`, boxShadow: `0 0 80px ${hexA(C.gold, .45)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Svg name="landmark" size={170} color={C.gold}/>
        </div>
      </div>
      <div style={{position: 'absolute', top: 175, textAlign: 'center'}}>
        <Label size={30}>The White House</Label>
      </div>
      <div style={{position: 'absolute', bottom: 190, ...F.wide, fontSize: 64, color: C.cream, letterSpacing: 2}}>
        <Words t={t} at={.5} text="ORDER: STOP USING IT." hi={[2, 3]} hiColor={C.red}/>
      </div>
    </AbsoluteFill>
  </Cam>;
};

const AGENCIES = ['DOD', 'STATE', 'TREASURY', 'DOJ', 'DHS', 'HHS', 'DOE', 'NASA', 'VA', 'USDA', 'DOT', 'EPA', 'HUD', 'DOL', 'DOC', 'ED',
  'DOI', 'GSA', 'SBA', 'SSA', 'OPM', 'NSF', 'NRC', 'FDA'];
const Agencies = ({t, dur}) => {
  const cols = 8, w = 200, h = 128, gap = 18;
  const dive = seg(t, dur - 1.1, dur);
  return <Cam t={t} dur={dur} push={.04} hits={[2.5]}>
    <AbsoluteFill style={{transform: `scale(${1 + eio(dive) * 5}) rotateX(${12 * (1 - dive)}deg)`, transformOrigin: '50% 50%', perspective: 1400}}>
      <div style={{position: 'absolute', left: 960 - (cols * (w + gap) - gap) / 2, top: 300, display: 'grid',
        gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap, transform: 'rotateX(14deg)', transformStyle: 'preserve-3d'}}>
        {AGENCIES.map((a, i) => {
          const at = .25 + i * .085;
          const flip = eo5(seg(t, at, at + .25));
          const isCo = i === 11;
          return <div key={a} style={{height: h, borderRadius: 10, position: 'relative', transformStyle: 'preserve-3d',
            transform: `rotateY(${flip * 180}deg)`, opacity: seg(t, 0, .2)}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 10, background: '#1d1916',
              border: '2px solid #3d342c', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
              <Svg name="building-2" size={38} color="#8a7a69"/>
              <div style={{...F.mono, fontSize: 20, color: '#b9aa98', letterSpacing: 2}}>{a}</div>
            </div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 10,
              background: isCo ? '#000' : hexA(C.red, .9), border: `2px solid ${isCo ? C.gold : '#ff8a80'}`, display: 'flex',
              alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${hexA(isCo ? C.gold : C.red, .5)}`}}>
              {isCo ? <div style={{width: 130, height: 26, background: C.gold}}/> :
                <div style={{...F.tall, fontSize: 44, color: '#fff', letterSpacing: 2}}>{a}</div>}
              {!isCo && <div style={{position: 'absolute', left: 14, right: 14, top: '50%', height: 6, background: '#fff', transform: 'rotate(-14deg)'}}/>}
            </div>
          </div>;
        })}
      </div>
    </AbsoluteFill>
    <div style={{position: 'absolute', top: 92, width: '100%', textAlign: 'center', opacity: 1 - dive}}>
      <Label size={30} color={C.red}>Every federal agency</Label>
    </div>
  </Cam>;
};

const WeekLater = ({t, dur}) => <Enter t={t} kind="whip"><Cam t={t} dur={dur} push={.1}>
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
    <Label size={34} style={{opacity: seg(t, .1, .3)}}>One week later</Label>
    <div style={{...F.wide, fontSize: 190, color: C.cream, lineHeight: 1, marginTop: 18, transform: `scale(${lerp(1.15, 1, eo(seg(t, 0, .5)))})`}}>MARCH 5</div>
  </AbsoluteFill></Cam></Enter>;

const Pentagon = ({t, dur}) => {
  const pent = (r, rot = -90) => Array.from({length: 5}, (_, i) => {
    const a = (rot + i * 72) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)];
  });
  const ring = r => pent(r).map(p => p.join(',')).join(' ');
  const rs = [380, 330, 280, 230, 180, 130];
  const tilt = lerp(62, 48, eo(seg(t, 0, dur)));
  return <Cam t={t} dur={dur} push={.06} hits={[.1]}>
    <AbsoluteFill style={{perspective: 1600, justifyContent: 'center', alignItems: 'center'}}>
      <svg width={1100} height={1000} viewBox="-550 -500 1100 1000" style={{transform: `rotateX(${tilt}deg) rotateZ(${t * 6}deg)`, overflow: 'visible'}}>
        {rs.map((r, i) => {
          const L = 5 * 2 * r * Math.sin(Math.PI / 5);
          const k = eo(seg(t, .1 + i * .12, .9 + i * .12));
          return <polygon key={r} points={ring(r)} fill={i === rs.length - 1 ? hexA(C.gold, .12 * k) : 'none'} stroke={C.gold}
            strokeWidth={i === 0 ? 6 : 3} strokeDasharray={L} strokeDashoffset={L * (1 - k)} style={{filter: `drop-shadow(0 0 8px ${hexA(C.gold, .8)})`}}/>;
        })}
        {pent(380).map(([x, y], i) => {
          const k = eo(seg(t, .9 + i * .06, 1.4 + i * .06));
          return <line key={i} x1={x * .34} y1={y * .34} x2={x * (.34 + .66 * k)} y2={y * (.34 + .66 * k)} stroke={C.gold} strokeWidth={2.5}/>;
        })}
      </svg>
    </AbsoluteFill>
    <div style={{position: 'absolute', bottom: 150, width: '100%', textAlign: 'center'}}>
      <div style={{...F.wide, fontSize: 96, color: C.cream, letterSpacing: 6, opacity: seg(t, 1.1, 1.5)}}>THE PENTAGON</div>
    </div>
  </Cam>;
};

const File = ({t, dur, stampAt = .55}) => {
  const k = eo5(seg(t, 0, .35));
  return <Cam t={t} dur={dur} push={.05} hits={[stampAt]}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 1800}}>
      <div style={{width: 1040, height: 600, background: '#e9e1d2', borderRadius: 6, transform: `translateY(${(1 - k) * 900}px) rotateX(10deg) rotateZ(-2deg)`,
        boxShadow: '0 40px 90px rgba(0,0,0,.7)', padding: '54px 70px', position: 'relative', color: '#1d1a17'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '3px solid #1d1a17', paddingBottom: 12}}>
          <div style={{...F.mono, fontWeight: 600, fontSize: 24, letterSpacing: 4}}>DEPARTMENT OF DEFENSE</div>
          <div style={{...F.mono, fontSize: 24}}>MAR 05 2026</div>
        </div>
        <div style={{...F.serif, fontSize: 64, marginTop: 40}}>Designation</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 30, ...F.mono, fontSize: 30}}>
          COMPANY: <div style={{width: 430, height: 40, background: '#111'}}/>
        </div>
        {[0, 1, 2].map(i => <div key={i} style={{height: 14, background: '#cfc6b5', marginTop: 26, width: `${88 - i * 14}%`}}/>)}
        <div style={{position: 'absolute', left: '54%', top: '58%'}}><Stamp t={t} at={stampAt} text="Supply chain risk" size={104}/></div>
      </div>
    </AbsoluteFill>
    <Flash t={t} at={stampAt} color={C.red} max={.35}/>
  </Cam>;
};

const Adversary = ({t, dur}) => {
  const P = MAP.P;
  return <Enter t={t} kind="zoom"><AbsoluteFill>
    <Cam t={t} dur={dur} push={0} drift={8}>
      <WorldMap t={t} keys={[[0, 1250, 380, 2.0], [dur, 1350, 400, 2.4]]} hl={{'156': C.red, '643': C.red, '364': C.red, '408': C.red}} hlAt={.2}
        pins={[['beijing', .5, C.red], ['moscow', .7, C.red], ['tehran', .9, C.red], ['pyongyang', 1.1, C.red]]}/>
    </Cam>
    <div style={{position: 'absolute', bottom: 150, width: '100%', display: 'flex', justifyContent: 'center'}}>
      <Label size={30} color={C.cream} style={{background: 'rgba(0,0,0,.75)', padding: '14px 26px', borderLeft: `6px solid ${C.red}`}}>Usually reserved for America's adversaries</Label>
    </div>
  </AbsoluteFill></Enter>;
};

const NotFlag = ({t, dur, flag, text}) => {
  const k = sp(t, 0, 12);
  const x = eo5(seg(t, .45, .62)), x2 = eo5(seg(t, .55, .72));
  return <Cam t={t} dur={dur} push={.05} hits={[.5]}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{position: 'relative', transform: `scale(${k}) rotate(${-3 + t}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,.8)'}}>
        <Img src={staticFile(`svg/flag_${flag}.svg`)} style={{width: 720, display: 'block', filter: `saturate(${1 - x * .6}) brightness(${1 - x * .35})`}}/>
        <div style={{position: 'absolute', left: '50%', top: '50%', width: 900 * x, height: 26, background: C.red, transform: 'translate(-50%,-50%) rotate(34deg)', boxShadow: '0 0 30px #000'}}/>
        <div style={{position: 'absolute', left: '50%', top: '50%', width: 900 * x2, height: 26, background: C.red, transform: 'translate(-50%,-50%) rotate(-34deg)', boxShadow: '0 0 30px #000'}}/>
      </div>
      <div style={{...F.tall, fontSize: 150, color: C.cream, marginTop: 40, letterSpacing: 3}}><Words t={t} at={.1} text={text}/></div>
    </AbsoluteFill>
  </Cam>;
};

const SF = ({t, dur}) => {
  const sf = MAP.P.sf;
  return <AbsoluteFill>
    <WorldMap t={t} keys={[[0, 1150, 420, 1.3], [.9, 560, 430, 3.5], [dur - .3, sf[0], sf[1], 26]]} states pins={[['sf', 1.35, C.gold]]}/>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `translateY(${-150}px) scale(${sp(t, 1.4, 10)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <Img src={staticFile('svg/flag_us.svg')} style={{width: 120, boxShadow: '0 8px 20px rgba(0,0,0,.6)'}}/>
        <div style={{...F.wide, fontSize: 120, color: C.cream, textShadow: '0 0 40px rgba(0,0,0,.9)'}}>SAN FRANCISCO</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};

const Crazy = ({t, dur}) => <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center'}}>
  <Glitch t={t} at={[0, 1.1]}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{...F.tall, fontSize: 168, color: C.cream, letterSpacing: 2, whiteSpace: 'nowrap', transform: `scale(${lerp(1.08, 1, eo(seg(t, 0, dur)))})`}}>
        HERE'S THE <span style={{color: C.gold}}>CRAZY</span> PART
      </div>
    </AbsoluteFill>
  </Glitch>
</AbsoluteFill>;

const Months = ({t, dur}) => {
  const ms = ['MAR', 'APR', 'MAY'];
  return <Cam t={t} dur={dur} push={.06}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 1400}}>
      <Label size={30}>Less than three months later</Label>
      <div style={{display: 'flex', gap: 40, marginTop: 40}}>
        {ms.map((m, i) => {
          const at = .15 + i * .42;
          const k = eo5(seg(t, at, at + .3));
          const active = t >= at && (i === 2 || t < at + .42);
          return <div key={m} style={{width: 300, height: 340, borderRadius: 16, background: active ? C.cream : '#221d19',
            color: active ? '#15120f' : '#5b5047', transform: `rotateX(${(1 - k) * -90}deg)`, transformOrigin: '50% 0%', opacity: k > 0 ? 1 : 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: active ? `0 0 60px ${hexA(C.gold, .4)}` : 'none'}}>
            <div style={{...F.mono, fontSize: 28, letterSpacing: 6, color: active ? C.red : '#5b5047'}}>2026</div>
            <div style={{...F.wide, fontSize: 86, lineHeight: 1.1}}>{m}</div>
          </div>;
        })}
      </div>
    </AbsoluteFill>
  </Cam>;
};

const Digit = ({d, t, at, h}) => {
  const k = eo5(seg(t, at - .9, at));
  const spins = 2;
  const target = (spins * 10 + d);
  const pos = k * target;
  return <div style={{height: h, overflow: 'hidden', display: 'inline-block'}}>
    <div style={{transform: `translateY(${-pos * h}px)`, filter: k < .999 ? `blur(${(1 - k) * 6}px)` : 'none'}}>
      {Array.from({length: target + 1}, (_, i) => <div key={i} style={{height: h, lineHeight: `${h}px`}}>{i % 10}</div>)}
    </div>
  </div>;
};
const Counter = ({t, dur, land = 2.4}) => {
  const s = '965,000,000,000';
  let di = 0;
  const h = 160;
  const landed = t >= land;
  return <Cam t={t} dur={dur} push={.05} hits={[land]}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <Label size={30} style={{marginBottom: 26}}>Valuation · May 2026</Label>
      <div style={{...F.wide, fontSize: 142, color: landed ? C.gold : C.cream, display: 'flex', alignItems: 'center',
        filter: landed ? `drop-shadow(0 0 ${lerp(60, 22, seg(t, land, land + .8))}px ${hexA(C.gold, .75)})` : 'none', transform: `scale(${landed ? lerp(1.12, 1, eo(seg(t, land, land + .4))) : 1})`}}>
        <span>$</span>
        {s.split('').map((ch, i) => {
          if (ch === ',') return <span key={i} style={{width: 44}}>,</span>;
          const at = land - .9 + (di++) * .1;
          return <Digit key={i} d={+ch} t={t} at={Math.min(at, land)} h={h}/>;
        })}
      </div>
      <div style={{marginTop: 30, opacity: seg(t, land + .3, land + .7), ...F.semi, fontSize: 40, color: C.cream}}>for the company the government blacklisted</div>
    </AbsoluteFill>
    <Flash t={t} at={land} color={C.gold} max={.5}/>
    <Particles t={t} at={land}/>
  </Cam>;
};

const Particles = ({t, at, n = 70, color = C.gold}) => {
  if (t < at) return null;
  const dt = t - at;
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: n}, (_, i) => {
      const a = random('pa' + i) * Math.PI * 2, v = 300 + random('pv' + i) * 900;
      const x = 960 + Math.cos(a) * v * dt, y = 540 + Math.sin(a) * v * dt + 300 * dt * dt;
      const o = clamp(1 - dt / (0.8 + random('pl' + i)));
      const s = 3 + random('ps' + i) * 6;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: color, opacity: o,
        boxShadow: `0 0 10px ${color}`}}/>;
    })}
  </AbsoluteFill>;
};

const FLAPCH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$';
const Flap = ({ch, t, at, size = 150, bg = '#161310', fg = C.cream}) => {
  const settled = t >= at;
  const j = Math.floor(t * 24);
  const c = settled ? ch : FLAPCH[Math.floor(random(ch + j) * FLAPCH.length)];
  return <div style={{width: size * .72, height: size * 1.05, background: bg, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
    ...F.tall, fontSize: size, color: fg, position: 'relative', boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.4)'}}>
    {c}<div style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: '#000'}}/>
  </div>;
};
const IPO = ({t, dur}) => {
  const tape = 'ANT  IPO  NASDAQ  ▲  ANT  IPO  NASDAQ  ▲  ANT  IPO  NASDAQ  ▲  ANT  IPO  NASDAQ  ▲  ';
  return <Enter t={t} kind="whip"><Cam t={t} dur={dur} push={.06}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <Label size={30} color={C.green}>Going public · This week</Label>
      <div style={{display: 'flex', gap: 14, marginTop: 30}}>
        {'ANT'.split('').map((ch, i) => <Flap key={i} ch={ch} t={t} at={.5 + i * .25} size={210}/>)}
      </div>
      <div style={{display: 'flex', gap: 8, marginTop: 26}}>
        {'NASDAQ'.split('').map((ch, i) => <Flap key={i} ch={ch} t={t} at={1.2 + i * .08} size={70} fg={C.green}/>)}
      </div>
    </AbsoluteFill>
    <div style={{position: 'absolute', bottom: 200, left: 0, right: 0, height: 64, background: hexA(C.green, .1), borderTop: `2px solid ${C.green}`,
      borderBottom: `2px solid ${C.green}`, overflow: 'hidden'}}>
      <div style={{...F.mono, fontWeight: 600, fontSize: 34, color: C.green, whiteSpace: 'nowrap', lineHeight: '60px', transform: `translateX(${-t * 260}px)`}}>{tape}{tape}</div>
    </div>
  </Cam></Enter>;
};

const Trillion = ({t, dur}) => {
  const pts = Array.from({length: 40}, (_, i) => [i / 39, Math.pow(i / 39, 2.6) + Math.sin(i * 1.7) * .02]);
  const k = eo(seg(t, 0, 1.6));
  const d = pts.slice(0, Math.max(2, Math.floor(k * pts.length))).map(([x, y], i) => `${i ? 'L' : 'M'}${x * 1700},${(1 - y) * 700}`).join(' ');
  return <Cam t={t} dur={dur} push={.08} hits={[1.0]}>
    <svg width={1920} height={1080} style={{position: 'absolute', opacity: .55}}>
      <g transform="translate(110,190)"><path d={d} fill="none" stroke={C.green} strokeWidth={6} style={{filter: `drop-shadow(0 0 12px ${C.green})`}}/></g>
    </svg>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <Label size={30} style={{opacity: seg(t, .2, .5)}}>Could be worth around</Label>
      <div style={{...F.wide, fontSize: 250, color: C.cream, lineHeight: 1.05, transform: `scale(${sp(t, .85, 9)})`, textShadow: `0 0 50px ${hexA(C.green, .5)}`}}>
        $1.4<span style={{color: C.green}}>T</span>
      </div>
      <div style={{...F.tall, fontSize: 70, color: C.green, letterSpacing: 10, opacity: seg(t, 1.3, 1.7)}}>TRILLION</div>
    </AbsoluteFill>
    <Flash t={t} at={1.0} color={C.green} max={.3}/>
  </Cam>;
};

const Reveal = ({t, dur}) => {
  const wipe = eo5(seg(t, .55, 1.1));
  return <Cam t={t} dur={dur} push={.07} hits={[1.0]}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 50}}>
        <div style={{opacity: wipe, transform: `scale(${lerp(.6, 1, wipe)})`}}><Svg name="anthropic" size={190} color={C.cream}/></div>
        <div style={{...F.wide, fontSize: 150, color: C.cream, letterSpacing: 8, clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`}}>ANTHROPIC</div>
        <div style={{position: 'absolute', left: lerp(0, 1300, wipe) - 20, top: -10, bottom: -10, width: Math.max(0, 1300 * (1 - wipe)), background: '#000',
          borderLeft: `6px solid ${C.gold}`, display: wipe >= 1 ? 'none' : 'block'}}/>
      </div>
    </AbsoluteFill>
    <LightSweep t={t} at={1.1} dur={1.1}/>
    <Flash t={t} at={1.0} max={.4}/>
  </Cam>;
};

const Scared = ({t, dur}) => {
  const beat = (Math.sin(t * Math.PI * 2 * 1.15) + 1) / 2;
  return <Glitch t={t} at={[.0, 1.6, 2.9]} len={.16}>
    <Cam t={t} dur={dur} push={.1}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${hexA(C.red, .22 + beat * .12)}, transparent 65%)`}}/>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{transform: `scale(${1 + beat * .06})`, filter: `drop-shadow(0 0 ${20 + beat * 30}px ${C.red})`}}>
          <Svg name="triangle-alert" size={330} color={C.red}/>
        </div>
        <div style={{...F.tall, fontSize: 120, color: C.cream, marginTop: 30, letterSpacing: 2}}>
          <Words t={t} at={.4} text="FOUNDED BY PEOPLE SCARED OF AI" hi={[3, 4, 5]} hiColor={C.red} stagger={.09}/>
        </div>
      </AbsoluteFill>
    </Cam>
  </Glitch>;
};

const Montage = ({t, dur}) => {
  const cards = [
    () => <Svg name="claude" size={300} color="#d97757"/>,
    () => <div style={{...F.wide, fontSize: 200, color: C.gold}}>$65B<span style={{fontSize: 70, color: C.cream}}>/yr</span></div>,
    () => <div style={{display: 'flex', gap: 30, alignItems: 'center'}}><Svg name="amazon" size={170} color={C.cream}/><Svg name="google" size={170} color={C.cream}/></div>,
    () => <div style={{...F.wide, fontSize: 230, color: C.green}}>ANT</div>,
    () => <div style={{...F.wide, fontSize: 230, color: C.cream}}>$1.4T</div>,
  ];
  const step = dur / cards.length;
  const i = Math.min(cards.length - 1, Math.floor(t / step));
  const lt = t - i * step;
  const k = eo5(seg(lt, 0, .18));
  const hits = cards.map((_, j) => j * step);
  return <Cam t={t} dur={dur} push={.12} hits={hits}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `scale(${lerp(1.35, 1, k) + lt * .05})`, filter: `blur(${(1 - k) * 12}px)`}}>{cards[i]()}</div>
    </AbsoluteFill>
    <Flash t={lt} at={0} len={.1} max={.35}/>
  </Cam>;
};

const Title = ({t, dur}) => {
  const k = eo5(seg(t, .15, .6));
  const out = 1 - seg(t, dur - .5, dur);
  return <AbsoluteFill style={{opacity: out}}>
    <Cam t={t} dur={dur} push={.05} hits={[.15]}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <Label size={28} style={{opacity: seg(t, .5, .9)}}>A Magnates-style breakdown</Label>
        <div style={{...F.wide, fontSize: 132, color: C.cream, lineHeight: 1.02, textAlign: 'center', marginTop: 24, letterSpacing: 2,
          transform: `scale(${lerp(1.3, 1, k)})`, filter: `blur(${(1 - k) * 14}px)`, opacity: clamp(k * 2)}}>
          THE COMPANY<br/>THAT SAID <span style={{color: C.gold}}>NO</span>
        </div>
      </AbsoluteFill>
      <LightSweep t={t} at={.7} dur={1.2}/>
    </Cam>
  </AbsoluteFill>;
};

// ---------------------------------------------------------------- composition
const ORDER = [
  ['date', DateScene], ['president', President], ['agencies', Agencies], ['weeklater', WeekLater], ['pentagon', Pentagon],
  ['stamp', File], ['adversary', Adversary], ['notcn', p => <NotFlag {...p} flag="cn" text="NOT CHINESE."/>],
  ['notru', p => <NotFlag {...p} flag="ru" text="NOT RUSSIAN."/>], ['sf', SF], ['crazy', Crazy], ['months', Months], ['counter', Counter],
  ['ipo', IPO], ['trillion', Trillion], ['reveal', Reveal], ['scared', Scared], ['montage', Montage], ['title', Title],
];

const SceneHost = ({Comp, dur}) => {
  const t = useCurrentFrame() / FPS;
  return <AbsoluteFill><Backdrop/><Comp t={t} dur={dur}/></AbsoluteFill>;
};

export const ColdOpen = ({captions = true}) => {
  useFonts();
  const f = useCurrentFrame();
  const T = f / FPS;
  return <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Defs/>
    {ORDER.map(([key, Comp]) => {
      const [a, b] = SC[key];
      const from = Math.round(a * FPS), len = Math.round(b * FPS) - from;
      return <Sequence key={key} from={from} durationInFrames={len}><SceneHost Comp={Comp} dur={b - a}/></Sequence>;
    })}
    <Finish/>
    <Captions t={T} list={CUES.captions} on={captions}/>
    <AbsoluteFill style={{background: '#000', opacity: 1 - seg(T, 0, .4), pointerEvents: 'none'}}/>
  </AbsoluteFill>;
};
