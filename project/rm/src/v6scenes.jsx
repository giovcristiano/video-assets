import React from 'react';
import {AbsoluteFill, Img, staticFile, random} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, sp, hexA, Flash, Glitch} from './lib.jsx';
import {K, FILL, Overlay, Clip, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, GlowMap, ll, Net, Roll, Flap, glowTS} from './v6kit.jsx';
import {Logo3D} from './three1.jsx';

const Center = ({children, style}) => <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', ...style}}>{children}</AbsoluteFill>;
const NIGHT = 'brightness(.5) contrast(1.25) saturate(.6)';
const Night = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,45,95,.55), rgba(4,6,14,.8))', mixBlendMode: 'multiply'}}/>;

// ------------------------------------------------------------------ 1. the date
export const SDate = ({t, dur, c}) => {
  const a = .3, b = c.L_co1 + .95; const roll = eo(seg(t, a, b)); const day = Math.max(1, Math.round(lerp(1, 27, roll))); const landed = t >= b;
  const yr = '2026'; const yn = Math.floor(clamp((t - (b + .55)) / .5) * 4.99);
  return <Stage t={t} tint={K.blue} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.08} hits={[b]} amp={12}>
      <Center>
        <Tx s={62} w={700} ls={30} c={hexA(K.ivory, .78)} style={{...rise(t, .1, .6, 30), marginRight: -30}}>FEBRUARY</Tx>
        <div style={{height: 470, display: 'flex', alignItems: 'center', transform: `scale(${landed ? lerp(1.1, 1, eo5(seg(t, b, b + .35))) : 1})`}}>
          <Roll v={String(day).padStart(2, '0')} moving={!landed} s={470} c={landed ? '#fff' : hexA(K.ivory, .85)} style={{textShadow: landed ? glowTS(K.clay, 200) : 'none'}}/>
        </div>
        <div style={{width: 520 * eo5(seg(t, b, b + .5)), height: 5, background: K.clay, boxShadow: `0 0 20px ${K.clay}`, margin: '6px 0 26px'}}/>
        <Tx s={120} w={800} c={K.clay} ls={14} style={{height: 120, marginRight: -14}}>{yr.slice(0, yn)}</Tx>
      </Center>
    </Cam>
    <Flash t={t} at={b} len={.2} max={.25} color={K.clay}/>
  </Stage>;
};

// ------------------------------------------------------------------ 2. the order
const AG = ['DEFENSE', 'STATE', 'TREASURY', 'JUSTICE', 'ENERGY', 'NASA', 'HOMELAND SECURITY', 'HEALTH', 'COMMERCE', 'VETERANS AFFAIRS', 'TRANSPORTATION', 'EDUCATION'];
export const SOrder = ({t, dur, c}) => {
  const sw = c.every - .35;                       // switch from White House to the diagram
  const cutN = AG.filter((_, i) => t >= c.stop + i * .15).length;
  return <AbsoluteFill style={{background: K.bg}}>
    {t < sw + .5 && <AbsoluteFill style={{opacity: 1 - seg(t, sw, sw + .45)}}>
      <Cam t={t} dur={sw + .5} from={1.06} to={1.2} origin="50% 40%">
        <Img src={staticFile('a/photos/P11_3.jpg')} style={{...FILL, objectFit: 'cover', filter: NIGHT}}/><Night/>
      </Cam>
      <Overlay name="OV_fog_pexels_2" opacity={.35} from={1}/>
      <Person src="a/cutc/trump.png" h={940} x="24%" rim={K.blue} bright={.7} style={rise(t, .2, .8, 140)}/>
      <div style={{...abs(1000, 340), width: 800}}><div style={pop(t, c.posts, .35, .82)}>
        <div style={{background: 'rgba(14,18,26,.94)', border: '1px solid rgba(255,255,255,.16)', borderRadius: 28, padding: '34px 38px', boxShadow: '0 30px 80px rgba(0,0,0,.7)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 84, height: 84, borderRadius: '50%', background: '#1d2740', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mask name="landmark" size={46} c={K.blue}/></div>
            <div><Tx s={38} w={800} ls={0}>The President</Tx><Tx s={26} w={500} ls={0} c={K.grey} style={{marginTop: 8}}>posted · just now</Tx></div>
            <div style={{marginLeft: 'auto', background: K.red, borderRadius: 8, padding: '8px 16px', opacity: .65 + .35 * Math.sin(t * 9)}}><Tx s={22} w={800} ls={2}>NEW POST</Tx></div>
          </div>
          {[100, 94, 97, 58].map((w, i) => <div key={i} style={{height: 20, borderRadius: 10, background: 'rgba(255,255,255,.2)', marginTop: i ? 18 : 34, width: `${w * eo5(seg(t, c.posts + .2 + i * .12, c.posts + .6 + i * .12))}%`}}/>)}
        </div>
      </div></div>
    </AbsoluteFill>}
    {t > sw && <AbsoluteFill style={{opacity: seg(t, sw, sw + .5)}}>
      <Stage t={t} tint={cutN > 0 ? K.red : K.blue} k={.12}>
        <Cam t={t - sw} dur={dur - sw} from={1.1} to={1} rot={[-2.5, 1.5]}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {AG.map((n, i) => {
              const a = (i * 30 - 90) * Math.PI / 180; const x = 960 + Math.cos(a) * 690, y = 540 + Math.sin(a) * 370;
              const on = eo(seg(t, c.every + i * .085, c.every + i * .085 + .3)); const ct = c.stop + i * .15; const off = eo(seg(t, ct, ct + .3));
              if (on <= 0) return null; const col = off > 0 ? K.red : K.blue;
              return <line key={i} x1={x} y1={y} x2={lerp(x, 960, on * (1 - off))} y2={lerp(y, 540, on * (1 - off))} stroke={col} strokeWidth={3} opacity={.85} style={{filter: `drop-shadow(0 0 6px ${col})`}}/>;
            })}
          </svg>
          {AG.map((n, i) => {
            const a = (i * 30 - 90) * Math.PI / 180; const x = 960 + Math.cos(a) * 690, y = 540 + Math.sin(a) * 370;
            const at = c.every + i * .085; const ct = c.stop + i * .15; const off = t >= ct;
            return <div key={i} style={{...abs(x, y), transform: 'translate(-50%,-50%)'}}>
              <div style={{...pop(t, at, .25, .6), background: '#0f141c', border: `2px solid ${off ? hexA(K.red, .8) : hexA(K.blue, .7)}`, borderRadius: 12, padding: '14px 22px',
                boxShadow: `0 0 24px ${hexA(off ? K.red : K.blue, .35)}`}}>
                <Tx s={25} w={800} ls={2} c={off ? hexA(K.ivory, .4) : K.ivory} style={{textDecoration: off ? 'line-through' : 'none', textDecorationColor: K.red}}>{n}</Tx>
              </div></div>;
          })}
          <div style={{...abs(960, 540), transform: 'translate(-50%,-50%)'}}>
            <div style={{width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle at 50% 35%, #1b1714, #0a0807)', border: `3px solid ${cutN ? K.red : K.ivory}`,
              boxShadow: `0 0 ${50 + 20 * Math.sin(t * 6)}px ${hexA(cutN ? K.red : K.ivory, .45)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...pop(t, sw + .1, .4, .5)}}>
              <Tx s={120} w={900}>?</Tx><Tx s={20} w={700} ls={5} c={K.grey} style={{marginTop: 4}}>ONE COMPANY</Tx>
            </div></div>
        </Cam>
        <div style={{...abs(0, 950), width: '100%', display: 'flex', justifyContent: 'center', opacity: seg(t, c.stop, c.stop + .3)}}>
          <Tx s={34} w={800} ls={6} c={K.red}>CUT OFF&nbsp;&nbsp;{String(cutN).padStart(2, '0')} / 12</Tx></div>
      </Stage>
    </AbsoluteFill>}
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ 3. the Pentagon
export const SPentagon = ({t, dur, c}) => <AbsoluteFill style={{background: K.bg}}>
  <Cam t={t} dur={dur} from={1.28} to={1.08} rot={[2, 0]}>
    <Img src={staticFile('a/photos/P10_1.jpg')} style={{...FILL, objectFit: 'cover', filter: 'brightness(.62) contrast(1.22) saturate(.7)'}}/><Night/>
  </Cam>
  <Overlay name="OV_fog_pexels_2" opacity={.4} from={3}/>
  <Annot t={t} at={.25} text="One week later" tx={140} ty={150} s={92}/>
  <div style={{...abs(146, 290), ...rise(t, .9, .4, 20)}}><Tx s={40} w={700} ls={8} c={K.blue}>THE PENTAGON · MARCH 5</Tx></div>
</AbsoluteFill>;

// ------------------------------------------------------------------ 4. supply chain risk -> adversaries -> not china / russia
const CN = ll(104, 35), RU = ll(95, 61), WORLD = ll(62, 36), IR = ll(53, 32), SFp = ll(-122.42, 37.77);
export const SRisk = ({t, dur, c}) => {
  const m0 = c.usually - .1;
  return <AbsoluteFill style={{background: K.bg}}>
    {t < m0 + .5 && <AbsoluteFill style={{opacity: 1 - seg(t, m0, m0 + .45)}}><Stage t={t} tint={K.red} k={t > c.supply ? .16 : .06}>
      <Cam t={t} dur={m0 + .5} from={1} to={1.1} hits={[c.supply]} amp={34}>
        <Center style={{perspective: 1800}}>
          <div style={{width: 1040, height: 600, background: 'linear-gradient(180deg,#ece5d8,#d9d0c0)', borderRadius: 6, transform: `rotateX(16deg) rotateZ(-3deg) translateY(${(1 - eo5(seg(t, 0, .5))) * 700}px)`,
            boxShadow: '0 50px 110px rgba(0,0,0,.8)', padding: '50px 66px', position: 'relative', color: '#191613'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '3px solid #191613', paddingBottom: 14}}>
              <Tx s={26} w={800} ls={7} c="#191613" style={{textShadow: 'none'}}>DESIGNATION</Tx><Tx s={24} w={600} ls={2} c="#191613" style={{textShadow: 'none'}}>MARCH 5, 2026</Tx></div>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 46}}><Tx s={30} w={700} ls={3} c="#6b6258" style={{textShadow: 'none'}}>COMPANY</Tx><div style={{width: 460, height: 46, background: '#111'}}/></div>
            {[86, 92, 70, 80].map((w, i) => <div key={i} style={{height: 15, background: '#c4baa8', marginTop: i ? 22 : 44, width: `${w}%`}}/>)}
            {t >= c.supply && <div style={{position: 'absolute', left: '50%', top: '56%', transform: `translate(-50%,-50%) rotate(-8deg) scale(${lerp(2.6, 1, eo5(seg(t, c.supply, c.supply + .14)))})`,
              border: `12px solid ${K.red}`, outline: `3px solid ${K.red}`, outlineOffset: 8, padding: '14px 36px', WebkitMaskImage: `url(${staticFile('grunge.png')})`, maskImage: `url(${staticFile('grunge.png')})`, WebkitMaskSize: 'cover', maskSize: 'cover'}}>
              <Tx s={104} w={900} c={K.red} ls={2} style={{textShadow: 'none'}}>SUPPLY CHAIN RISK</Tx></div>}
          </div>
        </Center>
      </Cam>
      <Flash t={t} at={c.supply} color={K.red} max={.35}/>
    </Stage></AbsoluteFill>}
    {t > m0 && <AbsoluteFill style={{opacity: seg(t, m0, m0 + .5)}}><Stage t={t} tint={K.red} k={.1} dustOp={.3}>
      <GlowMap t={t} keys={[[m0, WORLD[0], WORLD[1], 1.12], [c.adv + .9, WORLD[0] + 40, WORLD[1], 1.3], [c.cn + .15, CN[0], CN[1], 3.4], [c.ru - .25, CN[0], CN[1], 3.5], [c.ru + .25, RU[0], RU[1], 2.6], [dur, RU[0], RU[1], 2.7]]}
        hl={{'156': {c: K.red, at: m0 + .5, off: c.cn + .5}, '643': {c: K.red, at: m0 + 1.0, off: c.ru + .5}, '364': {c: K.red, at: m0 + 1.5}, '408': {c: K.red, at: m0 + 2.0}}}
        strikes={[{x: CN[0], y: CN[1], r: 42, at: c.cn}, {x: RU[0], y: RU[1] - 6, r: 52, at: c.ru}]}/>
      {t > c.adv - .1 && t < c.cn - .6 && <Center style={{paddingTop: 640}}><div style={pop(t, c.adv, .3)}><Tx s={104} w={900} c={K.red} glow={K.red} ls={8}>ADVERSARIES</Tx></div></Center>}
      {t > c.cn && t < c.ru - .15 && <div style={{...abs(1090, 300), ...pop(t, c.cn, .2)}}><Tx s={88} w={900}>not <span style={{color: K.red}}>Chinese</span></Tx></div>}
      {t > c.ru && <div style={{...abs(1090, 300), ...pop(t, c.ru, .2)}}><Tx s={88} w={900}>not <span style={{color: K.red}}>Russian</span></Tx></div>}
    </Stage></AbsoluteFill>}
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ 5. an AI lab in San Francisco
export const SSF = ({t, dur, c}) => {
  const land = c.sf + .1; const real = land + .75;
  return <AbsoluteFill style={{background: K.bg}}>
    <Stage t={t} tint={K.clayD} k={.1} dustOp={.3}>
      <GlowMap t={t} keys={[[0, RU[0], RU[1], 2.7], [land, SFp[0], SFp[1], 11], [dur, SFp[0], SFp[1], 16]]} states hl={{'156': {c: K.red, at: -9, off: -9}, '643': {c: K.red, at: -9, off: -9}}}
        pins={[{x: SFp[0], y: SFp[1], at: land, c: K.clay}]}/>
    </Stage>
    {t > real - .05 && <AbsoluteFill style={{opacity: seg(t, real, real + .6)}}>
      <Cam t={t - real} dur={dur - real} from={1.12} to={1.24}><Clip src="a/video/V01_commons_1.mp4" from={1} filter="brightness(.72) contrast(1.15) saturate(1.05)"/></Cam>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,.7) 100%)'}}/>
    </AbsoluteFill>}
    {t > land && <Center><div style={pop(t, land + .05, .3)}><Tx s={120} w={900} glow={K.clayD} ls={4}>SAN FRANCISCO</Tx></div>
      <div style={{...rise(t, land + .45, .4, 20), marginTop: 18}}><Tx s={44} w={700} ls={10} c={K.clay}>AN AI LAB</Tx></div></Center>}
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ 6. here's the crazy part
export const SCrazy = ({t, dur, c}) => {
  const words = [['And', 0], ["here's", 0], ['the', 0], ['crazy', 1], ['part.', 0]]; const a = c.L_co7, b = c.E_co7 - .25;
  return <AbsoluteFill style={{background: '#000'}}>
    <Center style={{transform: `scale(${1 + t * .018})`}}>
      <div style={{display: 'flex', gap: 26}}>{words.map(([w, hi], i) => { const at = a + i * (b - a) / 5;
        return <div key={i} style={{opacity: t < at ? 0 : eo(seg(t, at, at + .18))}}><Tx s={hi ? 104 : 84} w={hi ? 900 : 600} c={hi ? K.clay : K.ivory} glow={hi ? K.clayD : undefined} it={!!hi} ls={0}>{w}</Tx></div>; })}</div>
    </Center>
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ 7. $965 billion
const BigMoney = ({t, at, land, from, to, dec = 0, unit, small}) => {
  if (t < at) return null;
  const k = eo(seg(t, at, land)); const v = lerp(from, to, k); const landed = t >= land;
  const txt = dec ? v.toFixed(dec) : String(Math.round(v));
  return <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${landed ? lerp(1.14, 1, eo5(seg(t, land, land + .4))) : lerp(.9, 1, k)})`}}>
    {small && <div style={{opacity: .7 * seg(t, at, at + .3), marginBottom: 10}}>{small}</div>}
    <div style={{display: 'flex', alignItems: 'baseline', gap: 46}}>
      <Roll v={'$' + txt} moving={!landed} s={340} style={{textShadow: landed ? glowTS(K.clayD, 160) : '0 8px 40px rgba(0,0,0,.7)'}}/>
      <div style={{opacity: landed ? 1 : .0, transform: `translateX(${(1 - eo5(seg(t, land, land + .3))) * 80}px)`}}><Tx s={150} w={900} c={K.clay} glow={K.clayD} ls={2}>{unit}</Tx></div>
    </div>
  </div>;
};
export const SValuation = ({t, dur, c}) => {
  const land = c.nine + 1.75; const up = eo(seg(t, c.nine - .25, c.nine + .2));
  const X0 = 420, X1 = 1500; const d = eo(seg(t, .25, c.investors - .1)); const dx = lerp(X0, X1, d);
  return <Stage t={t} tint={K.clayD} k={.12}>
    <AbsoluteFill style={{opacity: .2}}><Clip src="a/video/V04_pexels_1.mp4" from={2} filter="grayscale(1) blur(5px) brightness(.8)"/></AbsoluteFill>
    <Cam t={t} dur={dur} from={1} to={1.07} hits={[land]} amp={30}>
      <AbsoluteFill style={{transform: `translateY(${-270 * up}px) scale(${1 - .25 * up})`, opacity: 1 - .72 * up}}>
        <div style={{...abs(X0, 536), width: X1 - X0, height: 4, background: '#3a312a'}}/>
        <div style={{...abs(X0, 534), width: dx - X0, height: 8, background: K.clay, boxShadow: `0 0 18px ${K.clay}`}}/>
        {['MARCH', 'APRIL', 'MAY'].map((m, i) => { const x = X0 + i * (X1 - X0) / 2; const on = dx >= x - 4;
          return <div key={m} style={{...abs(x, 540), transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Tx s={46} w={800} ls={6} c={on ? K.ivory : '#5a5048'} style={{marginBottom: 34}}>{m}</Tx>
            <div style={{width: on ? 26 : 16, height: on ? 26 : 16, borderRadius: '50%', background: on ? K.clay : '#5a5048', boxShadow: on ? `0 0 22px ${K.clay}` : 'none'}}/>
            <div style={{height: 96}}/></div>; })}
        <P x={X0} y={640} c="x" rot={-5} fx={pop(t, .15, .2, 1.8)}><div style={{border: `5px solid ${K.red}`, padding: '8px 18px'}}><Tx s={34} w={900} c={K.red} ls={3}>BLACKLISTED</Tx></div></P>
        <P x={X1} y={640} c="x" fx={pop(t, c.investors, .25)}><Tx s={34} w={700} ls={6} c={K.clay}>VALUED AT…</Tx></P>
        <P x={960} y={300} c="x" fx={rise(t, .5, .4, 20)}><Tx s={40} w={600} ls={4} c={K.grey}>less than three months</Tx></P>
      </AbsoluteFill>
      <Center style={{paddingTop: 150}}><BigMoney t={t} at={c.nine} land={land} from={0} to={965} unit="BILLION"/></Center>
    </Cam>
    <Overlay name="OV_embers_pexels_1" opacity={.9 * seg(t, land, land + .2) * (1 - seg(t, land + 1.6, dur))} from={0}/>
    <Flash t={t} at={land} color={K.clay} max={.5}/>
  </Stage>;
};

// ------------------------------------------------------------------ 8. going public, $1.4 trillion
export const SIPO = ({t, dur, c}) => {
  const land = c.one + 1.45; const dim = eo(seg(t, c.one - .3, c.one + .2)); const out = seg(t, dur - .9, dur);
  return <AbsoluteFill style={{background: K.bg, opacity: 1 - out}}>
    <Cam t={t} dur={dur} from={1.2} to={1.04} y={[40, -20]}>
      <Img src={staticFile('a/photos/P12_2.jpg')} style={{...FILL, objectFit: 'cover', filter: `brightness(${.6 - .32 * dim}) contrast(1.2) saturate(.85) blur(${dim * 6}px)`}}/><Night/>
    </Cam>
    <Overlay name="OV_bokeh_pexels_1" opacity={.25} from={1}/>
    <AbsoluteFill style={{opacity: 1 - dim, transform: `translateY(${-120 * dim}px)`}}>
      <Center>
        <div style={{...rise(t, c.public - .15, .4, 20), marginBottom: 26}}><Tx s={40} w={700} ls={10} c={K.green}>GOING PUBLIC · THIS WEEK</Tx></div>
        {t > c.public - .2 && <div style={{display: 'flex', gap: 16}}>{'ANT'.split('').map((ch, i) => <Flap key={i} ch={ch} t={t} at={c.public + .35 + i * .22} size={230}/>)}</div>}
        <div style={{...rise(t, c.public + 1.1, .4, 20), marginTop: 30}}><Tx s={44} w={800} ls={12} c={K.ivory}>NASDAQ</Tx></div>
      </Center>
    </AbsoluteFill>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[land]} amp={36}>
      <Center><BigMoney t={t} at={c.one} land={land} from={0.9} to={1.4} dec={1} unit="TRILLION" small={<Tx s={44} w={700} ls={4} c={K.grey}>from $965 billion to</Tx>}/></Center>
    </Cam>
    <Overlay name="OV_embers_pexels_2" opacity={.9 * seg(t, land, land + .2) * (1 - seg(t, land + 1.8, dur))} from={0}/>
    <Flash t={t} at={land} color="#fff" max={.55}/>
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ 9. title: the story of Anthropic
export const STitle = ({t, dur, c}) => {
  const hit = c.anthropic; const g = t < hit ? lerp(.03, .5, eo(seg(t, .3, hit))) : 1 + .9 * Math.exp(-(t - hit) * 2.2);
  const a = -1.0 + t * .13; const R = lerp(64, 50, eo(seg(t, 0, dur)));
  return <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at 50% 42%, ${hexA(K.clayD, .22 * Math.min(1, g))}, transparent 70%)`}}/>
    <AbsoluteFill style={{filter: `drop-shadow(0 0 ${26 * Math.min(1.6, g)}px ${hexA(K.clay, .6)})`}}>
      <Logo3D name="anthropic" cam={[Math.sin(a) * R, 3, Math.cos(a) * R]} look={[0, -4.5, 0]} pos={[0, 1.5, 0]} scale={.8} color="#f1e8da" metal={.7} rough={.28} glow={g} l3="#ff7a3a" depth={2.2}/>
    </AbsoluteFill>
    <Overlay name="OV_particles_pexels_2" opacity={.6} from={1}/>
    <Overlay name="OV_leak_pexels_1" opacity={.5 * Math.exp(-Math.max(0, t - hit) * 1.2) * (t > hit ? 1 : 0)} from={1}/>
    {t > hit - .05 && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 150}}>
      <div style={rise(t, hit + .05, .5, 20)}><Tx s={36} w={700} ls={22} c={K.clay} style={{marginRight: -22}}>THE STORY OF</Tx></div>
      <div style={{...pop(t, hit, .5, 1.25), marginTop: 22}}><Tx s={170} w={900} ls={26} glow={K.clayD} style={{marginRight: -26}}>ANTHROPIC</Tx></div>
    </AbsoluteFill>}
    <Flash t={t} at={hit} color={K.clay} max={.45} len={.3}/>
  </AbsoluteFill>;
};

// ------------------------------------------------------------------ 10. scared -> most powerful
export const SFear = ({t, dur, c}) => {
  const ign = eo(seg(t, c.then, c.powerful + .2)); const scared = t >= c.scared && t < c.then;
  const fl = scared ? .25 + .2 * (random('f' + Math.floor(t * 14)) > .5 ? 1 : 0) : .22;
  const g = lerp(fl, 1.5, ign); const a = -.45 + t * .07; const col = ign > .3 ? K.clay : K.red;
  const X = [20, 34, 50, 65, 80], Hh = [430, 500, 560, 480, 440];
  return <AbsoluteFill style={{background: K.bg}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 55% at 50% 38%, ${hexA(ign > .3 ? K.clayD : K.red, .12 + .3 * ign)}, transparent 70%)`}}/>
    <Cam t={t} dur={dur} from={1.16} to={1} hits={[c.powerful]} amp={14}>
      <AbsoluteFill style={{filter: `drop-shadow(0 0 ${14 + 50 * ign}px ${hexA(col, .7)})`}}>
        <Logo3D name="claude" cam={[Math.sin(a) * 52, 1, Math.cos(a) * 52]} look={[0, -6, 0]} pos={[0, 1.5, 0]} scale={.66} rot={[0, 0, t * .28]} color={ign > .3 ? '#ff8a55' : '#7a2a1c'} glow={g} emissive={ign > .3 ? '#ff5a1a' : '#000000'} emI={ign * .55}
          l1={ign > .3 ? '#ffd2b0' : '#ff5040'} l3={ign > .3 ? '#ff6a2a' : '#ff2010'}/>
      </AbsoluteFill>
      {X.map((x, i) => <div key={i} style={{position: 'absolute', left: `${x}%`, bottom: -30 + (scared ? Math.sin(t * 30 + i) * 2 : 0), height: Hh[i], transform: `translateX(-50%) scaleX(${i % 2 ? -1 : 1})`,
        filter: `drop-shadow(0 -4px 14px ${hexA(col, .35 + .4 * ign)})`}}><Img src={staticFile('a/sil/behind.png')} style={{height: '100%', filter: 'brightness(.25)'}}/></div>)}
    </Cam>
    <Overlay name="OV_smoke_pexels_2" opacity={.55 * (1 - ign) * seg(t, c.scared - .4, c.scared + .2)} filter="sepia(1) saturate(7) hue-rotate(-35deg)" from={1}/>
    <Overlay name="OV_embers_pexels_1" opacity={.85 * ign} from={2}/>
    {scared && <P x={960} y={590} c fx={pop(t, c.scared, .2)}><Tx s={150} w={900} c={K.red} glow={K.red}>scared</Tx></P>}
    {t > c.powerful && <AbsoluteFill style={{alignItems: 'center', paddingTop: 560}}><div style={pop(t, c.powerful, .3)}><Tx s={104} w={900} glow={K.clayD}>the most <span style={{color: K.clay}}>powerful</span></Tx></div></AbsoluteFill>}
    <Flash t={t} at={c.powerful} color={K.clay} max={.4}/>
  </AbsoluteFill>;
};

export const SBlack = ({t}) => <AbsoluteFill style={{background: '#000'}}><Overlay name="OV_particles_pexels_1" opacity={.22} from={4}/></AbsoluteFill>;

// ------------------------------------------------------------------ 12. chapter card typed into Claude
export const SPart = ({t, dur, num = 1, title = 'The Walkout', q = 'What is Part 1 called?'}) => {
  const ty0 = .7, ty1 = 2.6; const n = Math.floor(clamp((t - ty0) / (ty1 - ty0)) * q.length); const send = 3.05; const ui = 1 - seg(t, send + .25, send + .6);
  const tt0 = send + 1.05; const tn = Math.floor(clamp((t - tt0) / .75) * title.length); const out = 1 - seg(t, dur - 1.1, dur - .6);
  return <Stage t={t} tint={K.clayD} k={.11}>
    {ui > 0 && <Center style={{opacity: ui * seg(t, 0, .4), transform: `scale(${1.22 + t * .014 + (1 - ui) * .2})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginBottom: 46}}>
        <Mask name="claude" size={74} c={K.clayD} style={{transform: `rotate(${t * 20}deg)`}}/><Tx s={76} w={400} font="Fraunces" ls={-1} c={K.ivory}>Good evening</Tx></div>
      <div style={{width: 1180, minHeight: 190, background: '#2a2826', border: '1.5px solid #4c4843', borderRadius: 30, padding: '36px 40px', boxShadow: '0 30px 90px rgba(0,0,0,.6)', position: 'relative'}}>
        <div style={{fontFamily: 'Inter', fontWeight: 450, fontSize: 42, color: n ? K.ivory : '#8a857d', whiteSpace: 'nowrap'}}>{n ? q.slice(0, n) : 'How can I help you today?'}
          {t < send && <span style={{display: 'inline-block', width: 4, height: 46, background: K.clay, marginLeft: 4, verticalAlign: -8, opacity: Math.floor(t * 2.6) % 2 ? .15 : 1}}/>}</div>
        <div style={{position: 'absolute', right: 30, bottom: 26, width: 66, height: 66, borderRadius: 16, background: n > 3 ? K.clayD : '#5a544d', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${t > send && t < send + .15 ? .82 : 1})`, boxShadow: t > send - .05 && t < send + .3 ? `0 0 30px ${K.clay}` : 'none'}}><Mask name="arrow-up" size={36} c="#fff"/></div>
      </div>
    </Center>}
    {t > send + .3 && t < tt0 + .2 && <Center style={{opacity: seg(t, send + .3, send + .5) * (1 - seg(t, tt0 - .1, tt0 + .2))}}><Mask name="claude" size={130} c={K.clay} style={{transform: `rotate(${t * 260}deg) scale(${1 + .15 * Math.sin(t * 14)})`}}/></Center>}
    {t > tt0 - .05 && <Center style={{opacity: out, transform: `scale(${1 + (t - tt0) * .014})`}}>
      <div style={rise(t, tt0 - .05, .4, 16)}><Tx s={40} w={700} ls={24} c={K.clay} style={{marginRight: -24}}>PART {num}</Tx></div>
      <Tx s={210} w={600} font="Fraunces" ls={-5} glow={K.clayD} style={{marginTop: 26, height: 230}}>{title.slice(0, tn)}</Tx>
    </Center>}
    <Flash t={t} at={tt0} color={K.clay} max={.3} len={.3}/>
  </Stage>;
};

// ------------------------------------------------------------------ 13. back to OpenAI, 2020
export const S2020 = ({t, dur, c}) => {
  const r0 = c.L_c1a + .7, r1 = c.openai - .35; const rk = eio(seg(t, r0, r1)); const yr = Math.round(lerp(2026, 2020, rk)); const moving = rk > 0 && rk < 1;
  const sw = eo(seg(t, c.openai - .35, c.openai + .25)); const sp3 = eo5(seg(t, c.openai - .3, c.openai + .9));
  return <Stage t={t} tint={sw > .5 ? K.teal : K.clayD} k={.15}>
    {moving && <AbsoluteFill style={{opacity: .22, backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 140px, rgba(255,255,255,.5) 140px 142px)', transform: `translateX(${(t * 1800) % 142}px) scaleY(.5)`, filter: 'blur(1px)'}}/>}
    <Cam t={t} dur={dur} from={1} to={1.06}>
      <div style={{position: 'absolute', left: lerp(960, 560, sw), top: 540, transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{opacity: moving ? 1 : 0, marginBottom: 10}}><Tx s={34} w={800} ls={16} c={K.grey}>◀◀&nbsp;&nbsp;REWIND</Tx></div>
        <Roll v={yr} moving={moving} s={300} style={{textShadow: rk >= 1 ? glowTS(K.teal, 120) : 'none'}}/>
      </div>
      {t > c.openai - .35 && <AbsoluteFill style={{left: 420, opacity: seg(t, c.openai - .35, c.openai), filter: `drop-shadow(0 0 30px ${hexA(K.teal, .6)})`}}>
        <Logo3D name="openai" cam={[0, 0, 62]} rot={[0, lerp(-2.6, 0, sp3) + (t - c.openai) * .25, lerp(-1, 0, sp3)]} color="#19c9a6" l1="#c8fff2" l2="#3a8dff" l3="#00ffc8" scale={lerp(.4, 1, sp3)}/>
      </AbsoluteFill>}
      <P x={1380} y={840} c="x" fx={rise(t, c.openai + .15, .4, 20)}><Tx s={84} w={800} ls={2} glow={K.teal}>OpenAI</Tx></P>
    </Cam>
  </Stage>;
};

// ------------------------------------------------------------------ 14. Dario
export const SDario = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.16} cx={62}>
  <Cam t={t} dur={dur} from={1} to={1.07} origin="60% 50%">
    <Person src="a/cutc/dario.png" h={1010} x="63%" rim={K.teal} style={rise(t, 0, .7, 180)}/>
    <Annot t={t} at={.45} text="Dario Amodei" tx={150} ty={300} x={640} y={372} ax={900} ay={430} s={92}/>
    <div style={{...abs(156, 470), ...rise(t, c.vp, .4, 24)}}><Tx s={64} w={900}>VP of <span style={{color: K.teal}}>Research</span></Tx>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 22}}><Mask name="openai" size={46} c={K.teal}/><Tx s={36} w={700} ls={3} c={K.teal}>OPENAI</Tx></div></div>
  </Cam>
</Stage>;

// ------------------------------------------------------------------ 15. GPT-2, GPT-3: bigger, more data, smarter
export const SGPT = ({t, dur, c}) => {
  const mv = eo(seg(t, c.bigger - .5, c.bigger + .3)); const big = eo(seg(t, c.bigger, c.data + .6)); const smart = eo(seg(t, c.smarter, c.smarter + .6));
  const cx3 = lerp(1400, 1150, mv);
  return <Stage t={t} tint={K.teal} k={.13 + .12 * smart} cx={60}>
    <Cam t={t} dur={dur} from={1} to={1.06}>
      <Person src="a/cutc/dario.png" h={720} x="14%" rim={K.teal} bright={.55} style={{opacity: 1 - mv}}/>
      <AbsoluteFill style={{opacity: 1 - mv}}>
        <Net t={t} at={c.gpt2} cx={760} cy={560} r={95} n={9} seed="g2" c={K.teal} grow={.6}/>
        <P x={760} y={720} c="x" fx={rise(t, c.gpt2 + .1, .35, 16)} style={{textAlign: 'center'}}><Tx s={64} w={900}>GPT-2</Tx><Tx s={26} w={600} ls={2} c={K.teal} style={{marginTop: 10}}>2019 · 1.5 billion parameters</Tx></P>
      </AbsoluteFill>
      <Net t={t} at={c.gpt3} cx={cx3} cy={500} r={290} n={80} seed="g3" c={smart > .5 ? '#c8fff2' : K.teal} bright={.5 + .6 * smart} grow={1.6} scale={1 + .32 * big}/>
      <P x={1400} y={850} c="x" fx={rise(t, c.gpt3 + .15, .35, 16)} style={{textAlign: 'center', opacity: 1 - mv}}><Tx s={78} w={900}>GPT-3</Tx><Tx s={28} w={600} ls={2} c={K.teal} style={{marginTop: 10}}>2020 · 175 billion parameters</Tx></P>
      {t > c.data - .1 && Array.from({length: 46}, (_, i) => { const ph = ((t - c.data) * (.5 + random('v' + i) * .5) + random('p' + i)) % 1; const y0 = 140 + random('y' + i) * 800;
        return <div key={i} style={{position: 'absolute', left: lerp(-40, cx3, ph), top: lerp(y0, 500, ph * ph), width: 7, height: 7, borderRadius: '50%', background: '#c8fff2', opacity: (1 - ph) * .9 * seg(t, c.data - .1, c.data + .3), boxShadow: `0 0 10px ${K.teal}`}}/>; })}
      {smart > 0 && <div style={{...abs(cx3, 500), transform: `translate(-50%,-50%) scale(${lerp(.4, 1, smart)})`, opacity: smart}}><GIcon name="brain" size={300} c="#eafff9" g={1.6}/></div>}
    </Cam>
    <div style={{...abs(170, 800), ...pop(t, c.bigger, .25)}}><Tx s={112} w={900} c={t > c.data ? hexA(K.ivory, .4) : K.ivory}>bigger</Tx></div>
    <div style={{...abs(170, 800), transform: 'translateY(-130px)', ...(t > c.data ? {} : {opacity: 0})}}><div style={pop(t, c.data, .25)}><Tx s={112} w={900} c={t > c.smarter ? hexA(K.ivory, .4) : K.ivory}>more data</Tx></div></div>
    <div style={{...abs(170, 800), transform: 'translateY(-260px)', ...(t > c.smarter ? {} : {opacity: 0})}}><div style={pop(t, c.smarter, .3)}><Tx s={112} w={900} c={K.teal} glow={K.teal}>smarter</Tx></div></div>
    <Flash t={t} at={c.smarter} color={K.teal} max={.3}/>
  </Stage>;
};

// ------------------------------------------------------------------ 16. Daniela
export const SDaniela = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.15}>
  <Cam t={t} dur={dur} from={1.04} to={1}>
    <Person src="a/cutc/dario.png" h={800} x="24%" rim={K.teal} bright={.7}/>
    <div style={{...abs(1130, 190), width: 470, height: 600, borderRadius: 14, border: `2px solid ${hexA(K.teal, .55)}`, background: 'linear-gradient(180deg,#0f1716,#080b0b)', boxShadow: `0 0 50px ${hexA(K.teal, .2)}`,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden', ...pop(t, c.daniela - .25, .4, .85)}}>
      <Mask name="user" size={470} c={hexA(K.teal, .28)} style={{marginBottom: -60}}/></div>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M 620 470 Q 880 380 1120 470" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeDasharray="14 16" pathLength={undefined} opacity={seg(t, c.daniela + .3, c.daniela + .7)}/></svg>
    <div style={{...abs(770, 330), opacity: seg(t, c.daniela + .5, c.daniela + .8)}}><Tx s={66} font="Marker" w={400} ls={0} style={{transform: 'rotate(-5deg)'}}>siblings</Tx></div>
    <Annot t={t} at={c.daniela} text="Daniela Amodei" tx={1110} ty={90} s={78} rot={-3}/>
    <P x={1365} y={830} c="x" fx={rise(t, c.safety, .4, 22)}><Tx s={56} w={900}>VP of <span style={{color: K.teal}}>Safety &amp; Policy</span></Tx></P>
  </Cam>
</Stage>;

// ------------------------------------------------------------------ 17-19. two things
const ICONS = ['heart-pulse', 'flask-conical', 'graduation-cap', 'globe', 'briefcase', 'cpu', 'dna', 'rocket'];
const Ring = ({t, at, c, red = 0, fall = 0, jit = 0}) => <>{ICONS.map((n, i) => {
  const a = (i * 45 - 90) * Math.PI / 180; const x = 1250 + Math.cos(a) * 310, y = 540 + Math.sin(a) * 310; const k = sp(t, at + i * .07, 9);
  const fy = fall > 0 ? Math.pow(Math.max(0, fall - i * .05), 2) * 2600 : 0; const j = jit ? (random('j' + i + Math.floor(t * 24)) - .5) * 14 * jit : 0;
  return <div key={n} style={{...abs(x + j, y + fy + j), transform: `translate(-50%,-50%) scale(${k}) rotate(${fall > 0 ? (i % 2 ? 1 : -1) * fall * 140 : 0}deg)`}}><GIcon name={n} size={120} c={red ? K.red : c}/></div>; })}</>;

export const STwo = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.14 + .1 * seg(t, 0, dur)}>
  <Net t={t} at={0} cx={960} cy={480} r={520} n={70} seed="bg" c={K.teal} bright={.15 + .5 * seg(t, 0, c.two)} grow={3}/>
  <Cam t={t} dur={dur} from={1} to={1.13} origin="50% 35%">
    <Person src="a/cutc/dario.png" h={1180} x="52%" bottom={-200} rim={K.teal} bright={.8}/>
  </Cam>
  <div style={{...abs(150, 300), ...pop(t, c.two, .3)}}><Tx s={430} w={900} glow={K.teal}>2</Tx></div>
  <div style={{...abs(1380, 600), ...pop(t, c.two + .25, .3)}}><Tx s={130} w={900} c={K.teal}>things</Tx></div>
</Stage>;

export const SOne = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.16} cx={64}>
  <Cam t={t} dur={dur} from={1} to={1.06}>
    <div style={{...abs(170, 260), ...pop(t, .05, .3)}}><Tx s={540} w={900} glow={K.teal}>1</Tx></div>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>{ICONS.map((n, i) => { const a = (i * 45 - 90) * Math.PI / 180; const k = eo(seg(t, c.change + i * .07, c.change + i * .07 + .4));
      return <line key={i} x1={1250} y1={540} x2={1250 + Math.cos(a) * 240 * k} y2={540 + Math.sin(a) * 240 * k} stroke={K.teal} strokeWidth={2} opacity={.5}/>; })}</svg>
    <Ring t={t} at={c.change} c="#d9fff6"/>
    <div style={{...abs(1250, 540), transform: 'translate(-50%,-50%)'}}><div style={pop(t, c.change + .25, .3)}><Tx s={66} w={900}>everything</Tx></div></div>
  </Cam>
</Stage>;

export const SWrong = ({t, dur, c}) => {
  const red = t >= c.very1; const beat = t >= c.very1 + .38 && t < c.very2; const hit = c.very2; const out = seg(t, dur - 1.1, dur - .1);
  const hb = .5 + .5 * Math.sin((t - c.very1) * Math.PI * 2 * 1.9);
  const inner = <AbsoluteFill>
    <Stage t={t} tint={red ? K.red : K.teal} k={red ? (t >= hit ? .3 : .08 + .08 * hb) : .16} cx={red ? 50 : 64} dustOp={red ? .2 : .45}>
      {!red && <Cam t={t} dur={dur} from={1.06} to={1.1}>
        <div style={{...abs(170, 260), ...pop(t, c.L_c1g - .05, .3)}}><Tx s={540} w={900} glow={K.teal}>2</Tx></div>
        <Ring t={t} at={-2} c="#d9fff6" jit={seg(t, c.care - .2, c.very1)}/>
        <div style={{...abs(1250, 540), transform: 'translate(-50%,-50%)'}}><Tx s={66} w={900} c={hexA(K.ivory, .5)}>everything</Tx></div>
      </Cam>}
      {red && !beat && t < hit && <><Ring t={t} at={-2} red={1} fall={t - c.very1} c={K.red}/><Center><div style={pop(t, c.very1, .15, 1.6)}><Tx s={170} w={900} c={K.red} glow={K.red}>very,</Tx></div></Center></>}
      {beat && <Center style={{opacity: .5 + .5 * hb}}><GIcon name="triangle-alert" size={150} c={hexA(K.red, .9)} g={.6 + hb}/></Center>}
      {t >= hit && <>
        <Overlay name="OV_smoke_pexels_2" opacity={.75 * seg(t, hit, hit + .5)} filter="sepia(1) saturate(8) hue-rotate(-38deg) brightness(1.2)" from={0}/>
        <Overlay name="OV_embers_pexels_2" opacity={.9} from={1}/>
        {Array.from({length: 7}, (_, i) => <div key={i} style={{...abs(140 + random('wx' + i) * 1640, 110 + random('wy' + i) * 820), opacity: (random('wf' + i + Math.floor(t * 9)) > .45 ? .8 : .15) * seg(t, hit + .2 + i * .09, hit + .3 + i * .09)}}>
          <GIcon name="triangle-alert" size={70 + random('ws' + i) * 80} c={K.red}/></div>)}
        <Cam t={t - hit} dur={dur - hit} from={1} to={1.1} hits={[0]} amp={46}><Center>
          <div style={pop(t, hit, .14, 1.9)}><Tx s={236} w={900} c={K.red} glow={K.red} ls={-8}>very wrong</Tx></div></Center></Cam>
      </>}
    </Stage>
    <Flash t={t} at={c.very1} color={K.red} max={.5} len={.12}/><Flash t={t} at={hit} color={K.red} max={.7} len={.22}/>
  </AbsoluteFill>;
  return <AbsoluteFill style={{background: '#000'}}><AbsoluteFill style={{opacity: 1 - out}}><Glitch t={t} at={[c.very1, hit, hit + 1.3]} len={.2}>{inner}</Glitch></AbsoluteFill></AbsoluteFill>;
};

export const SCENES = {date: SDate, order: SOrder, pentagon: SPentagon, risk: SRisk, sf: SSF, crazy: SCrazy, valuation: SValuation, ipo: SIPO, title: STitle, fear: SFear, black: SBlack,
  part1: SPart, y2020: S2020, dario: SDario, gpt: SGPT, daniela: SDaniela, two: STwo, one: SOne, wrong: SWrong};
