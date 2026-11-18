import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Track, Node, Line, Say, A, Calendar, Chat} from './h1kit.jsx';
import {Logo3D} from './three1.jsx';

// ---------------------------------------------------------------- Part 2: The Crypto King
const R580 = ({t, dur, c}) => { const land = c.m + 1.9;
  return <Stage t={t} tint={K.clayD} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land]} amp={26}>
      <P x={960} y={200} c><DateCard t={t} top="APRIL" v={2022} from={2021} a={.1} b={c.apr + .9} s={150}/></P>
      <Center style={{paddingTop: 210}}><Money t={t} at={c.m} land={land} to={580} unit="MILLION" s={300}/></Center>
      <P x={960} y={970} c><Tag t={t} at={land + .3} c={K.grey} s={32}>ONE FUNDING ROUND</Tag></P>
    </Cam><Overlay name="OV_embers_pexels_1" opacity={.8 * seg(t, land, land + .2) * (1 - seg(t, land + 1.4, dur))} from={0}/><Flash t={t} at={land} color={K.clay} max={.4}/></Stage>; };

const Sbf = ({t, dur, c}) => { const split = eo(seg(t, c.m500 + .2, c.m500 + 1.0)); const x0 = 150;
  return <Stage t={t} tint={AMB} k={.12} cx={72}>
    <Cam t={t} dur={dur} from={1} to={1.06} origin="70% 50%">
      <Person src="a/cutc/sbf.png" h={920} x="77%" rim={AMB} style={rise(t, c.one - .2, .7, 160)}/>
      <P x={x0} y={170}><Tx s={38} w={700} ls={6} c={K.grey}>THE $580 MILLION ROUND</Tx></P>
      <div style={{...abs(x0, 240), width: 900, height: 80, background: '#2a2420', borderRadius: 10, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>
        <div style={{width: `${split * 86.2}%`, height: '100%', background: `linear-gradient(90deg, ${AMB}, #ff9a3a)`, boxShadow: `0 0 40px ${AMB}`}}/></div>
      <P x={x0} y={370} fx={pop(t, c.m500, .3)}><Tx s={190} w={900} c={AMB} glow={AMB}>$500M</Tx></P>
      <P x={x0} y={590} fx={pop(t, c.one, .3)}><Tx s={84} w={900}>from <A c={AMB}>one man</A></Tx></P>
      <Annot t={t} at={c.sbf} text="Sam Bankman-Fried" tx={170} ty={750} x={860} y={800} ax={1130} ay={640} s={74}/>
      <P x={180} y={890} fx={rise(t, c.ftx, .4, 16)}><Tx s={36} w={700} ls={6} c={AMB}>FOUNDER OF THE CRYPTO EXCHANGE FTX</Tx></P>
    </Cam></Stage>; };

const Celebrated = ({t, dur, c}) => <AbsoluteFill>
  <Bg t={t} dur={dur} src={ill('trader_23')} b={.95} sat={1} wash={AMB} washA={.18}/>
  {[.5, 1.3, 2.0, 2.9].map((a, i) => <Flash key={i} t={t} at={a} len={.12} max={.45} color="#fff"/>)}
  <Say t={t} at={c.cel - .5} x={960} y={720} s={80}>one of the most</Say>
  <Say t={t} at={c.cel} x={960} y={840} s={150} glow={AMB} c={AMB}>celebrated</Say>
  <Say t={t} at={c.bil} x={960} y={970} s={76}>young billionaires in the world</Say></AbsoluteFill>;

const Compute = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="V02_pexels_2" b={1.0} sat={.9} wash={K.clayD} washA={.22} vig={.6}/>
  <P x={960} y={320} c fx={pop(t, c.runs - .2, .3)}><GIcon name="cpu" size={210} c={K.clay}/></P>
  <Say t={t} at={c.cp} y={600} s={150} glow={K.clayD}>computing <A>power</A></Say>
  <P x={960} y={770} c><Tag t={t} at={c.cp + .5} c={K.ivory} s={32}>WHAT THE WHOLE INDUSTRY RUNS ON</Tag></P></AbsoluteFill>;

const Claude1 = ({t, dur, c}) => { const k = eo(seg(t, .4, c.fin + .3)); const born = eo(seg(t, c.cl - .2, c.cl + .5)); const a = -.4 + t * .08;
  return <AbsoluteFill style={{background: K.bg}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 55% at 50% 40%, ${hexA(K.clayD, .08 + .25 * born)}, transparent 70%)`}}/>
    {born > 0 && <AbsoluteFill style={{top: -120, opacity: born, filter: `drop-shadow(0 0 ${20 + 40 * born}px ${hexA(K.clay, .7)})`}}><Logo3D name="claude" cam={[Math.sin(a) * 52, 1, Math.cos(a) * 52]} look={[0, -3, 0]} pos={[0, 1.5, 0]} scale={.52} rot={[0, 0, t * .3]} color="#ff8a55" glow={1.2} emissive="#ff5a1a" emI={.4} l1="#ffd2b0" l3="#ff6a2a"/></AbsoluteFill>}
    <AbsoluteFill style={{opacity: 1 - born}}>
      <P x={960} y={300} c><Tag t={t} at={.2} c={K.grey} s={36}>SUMMER 2022 · TRAINING THE FIRST MODEL</Tag></P>
      <div style={{...abs(360, 500), width: 1200, height: 46, borderRadius: 23, background: '#211c18', overflow: 'hidden'}}><div style={{width: `${k * 100}%`, height: '100%', background: `linear-gradient(90deg, ${K.clayD}, ${K.clay})`, boxShadow: `0 0 30px ${K.clay}`}}/></div>
      <P x={960} y={660} c><Tx s={120} w={900} style={{fontVariantNumeric: 'tabular-nums'}}>{Math.round(k * 100)}%</Tx></P></AbsoluteFill>
    <P x={960} y={760} c fx={pop(t, c.cl, .4, 1.2)}><Tx s={210} w={600} font="Fraunces" ls={-4} glow={K.clayD}>Claude</Tx></P>
    <P x={960} y={960} c fx={pop(t, c.works, .25)}><Chip c={K.green} icon="check" s={40}>IT WORKS</Chip></P>
    <Flash t={t} at={c.cl} color={K.clay} max={.35}/></AbsoluteFill>; };

const Before = ({t, dur, c}) => { const X0 = 400, X1 = 1520; const k = eo(seg(t, .2, 1.2));
  return <Stage t={t} tint={K.teal} k={.1}>
    <div style={{...abs(X0, 500), width: (X1 - X0) * k, height: 5, background: '#5a5048'}}/>
    <P x={X0} y={502} c fx={pop(t, .2, .3)}><div style={{width: 48, height: 48, borderRadius: '50%', background: K.clay, boxShadow: `0 0 30px ${K.clay}`}}/></P>
    <P x={X0} y={380} c fx={rise(t, .3, .4, 16)}><Tx s={64} w={900} c={K.clay}>Claude works</Tx></P>
    <P x={X0} y={590} c><Tag t={t} at={.4} c={K.grey} s={30}>SUMMER 2022</Tag></P>
    <P x={X1} y={502} c fx={pop(t, c.gpt, .3)}><div style={{width: 48, height: 48, borderRadius: '50%', border: `4px dashed ${K.teal}`}}/></P>
    <P x={X1} y={380} c fx={rise(t, c.gpt, .4, 16)}><Tx s={64} w={900} c={K.teal}>ChatGPT</Tx></P>
    <P x={X1} y={590} c><Tag t={t} at={c.gpt + .2} c={K.grey} s={30}>NOT OUT YET</Tag></P>
    <Say t={t} at={c.months} y={840} s={120}><A>months</A> before</Say></Stage>; };

const Hold = ({t, dur, c, late}) => { const lk = late ? 1 - eo(seg(t, c.catch, c.catch + .6)) : eo(seg(t, c.not, c.not + .4)); const T = v => late ? -1 : v;
  return <Stage t={t} tint={lk > .5 ? K.grey : K.clayD} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={late ? [] : [c.not]} amp={14}><Center style={{paddingBottom: 110}}>
      <Chat t={t} at={T(.1)} lock={lk} rows={[{who: 'u', at: T(.5), w: [80]}, {who: 'a', at: T(1.0), w: [92, 84, 60]}, {who: 'u', at: T(1.9), w: [64]}, {who: 'a', at: T(2.4), w: [88, 70]}]}/></Center>
      {lk > 0 && <Center style={{paddingBottom: 110, opacity: lk}}><div style={{transform: `scale(${lerp(1.6, 1, lk)})`}}><GIcon name="lock" size={260} c={K.ivory} g={.8}/></div></Center>}
    </Cam>
    {!late && <Say t={t} at={c.not + .3} y={960} s={84}>it chooses <A c={K.red}>not</A> to release it</Say>}
    {late && <Say t={t} at={c.catch} y={950} s={120} glow={K.clayD}>playing <A>catch-up</A></Say>}
  </Stage>; };

const Reason2 = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.09}>
  <Net t={t} at={0} cx={960} cy={520} r={560} n={60} seed="rz" c={K.red} bright={.1} grow={4}/>
  <P x={960} y={170} c><Tag t={t} at={.2} c={K.grey} s={36}>WHY HOLD IT BACK?</Tag></P>
  <P x={960} y={370} c fx={pop(t, c.test, .3)}><Chip c={K.ivory} icon="shield-check" s={56}>MORE SAFETY TESTING</Chip></P>
  <P x={960} y={560} c fx={pop(t, c.fear, .3)}><Chip c={K.red} icon="flag" s={56}>FEAR OF STARTING A RACE</Chip></P>
  <Say t={t} at={c.prev} y={860} s={80}>the race it was created to <A>prevent</A></Say></Stage>;

const Nov22 = ({t, dur, c}) => <Stage t={t} tint={K.grey} k={.1}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <Calendar t={t} at={.2} month="NOVEMBER 2022" marks={[{d: 11, at: c.two, c: K.red}, {d: 30, at: c.two + .35, c: K.teal}]} x={640} y={600}/>
    <P x={1440} y={400} c fx={pop(t, c.two, .3)}><Tx s={320} w={900} glow={K.ivory}>2</Tx></P>
    <P x={1440} y={610} c fx={rise(t, c.two + .2, .4, 16)}><Tx s={76} w={900}>things happen</Tx></P>
    <P x={1440} y={770} c fx={pop(t, c.three, .3)}><Chip c={K.ivory} s={44} icon="hourglass">IN 3 WEEKS</Chip></P>
  </Cam></Stage>;

const Collapse = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}>
  <Bg t={t} dur={dur} src={ill('collapse_23')} b={.95} sat={1} from={1.02} to={1.2} wash={K.red} washA={.4 * seg(t, c.ftx, c.ftx + .5)}/>
  <Cam t={t} dur={dur} from={1} to={1} hits={[c.ftx]} amp={40}>
    <P x={150} y={110}><Tag t={t} at={.1} c={K.red} s={38}>NOVEMBER 11, 2022</Tag></P>
    <Say t={t} at={c.ftx} y={460} s={200} c={K.red} glow={K.red}>FTX collapses</Say>
    <Say t={t} at={c.fraud} y={920} s={72}>one of the biggest <A c={K.red}>frauds</A> in financial history</Say>
  </Cam>
  <Overlay name="OV_embers_pexels_2" opacity={.7 * seg(t, c.ftx, c.ftx + .3)} from={1}/>
  <Flash t={t} at={c.ftx} color={K.red} max={.6} len={.2}/></AbsoluteFill>;

const Prison = ({t, dur, c}) => { const sw = c.y25 - .35; const land = c.y25 + .9;
  return <AbsoluteFill style={{background: '#000'}}>
    {t < sw ? <Bg t={t} dur={dur} vid="V10_pexels_1" b={.6} sat={1.1}/> : <Bg t={t} dur={dur} src={ill('cell_23')} b={.9} sat={.9}/>}
    <Person src="a/cutc/sbf.png" h={860} x="25%" rim={t < sw ? K.blue : K.red} bright={.6} style={{opacity: 1 - .45 * seg(t, c.y25, c.y25 + .5)}}/>
    {t < sw && <P x={1260} y={500} c fx={pop(t, c.arr, .15, 2.2)}><div style={{border: `10px solid ${K.red}`, padding: '10px 30px', transform: 'rotate(-7deg)', background: 'rgba(6,4,3,.5)'}}><Tx s={130} w={900} c={K.red}>ARRESTED</Tx></div></P>}
    {t >= sw && <><P x={1260} y={450} c><Money t={t} at={c.y25 - .2} land={land} to={25} pre="" s={400} c={K.red} g={K.red}/></P>
      <P x={1260} y={720} c fx={pop(t, land, .3)}><Tx s={96} w={900} c={K.red} glow={K.red} ls={10}>YEARS</Tx></P></>}
    <Flash t={t} at={c.arr} color="#fff" max={.4} len={.12}/><Flash t={t} at={land} color={K.red} max={.4}/></AbsoluteFill>; };

const Shareholder = ({t, dur, c}) => <Stage t={t} tint={t > c.bank ? K.red : AMB} k={.11}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.bank]} amp={24}>
    <Line x1={640} y1={500} x2={1100} y2={500} k={eo(seg(t, .5, 1.1))} c={AMB} w={4}/>
    <Node x={420} y={500} w={420} c={K.clay} icon="claude" fx={pop(t, .2, .3)} s={44}>ANTHROPIC</Node>
    <Node x={1340} y={500} w={480} c={AMB} fx={pop(t, .9, .3)} s={56} sub="ONE OF ITS BIGGEST SHAREHOLDERS">FTX</Node>
    {t >= c.bank && <P x={1340} y={690} c fx={pop(t, c.bank, .14, 2.4)}><div style={{border: `11px solid ${K.red}`, outline: `3px solid ${K.red}`, outlineOffset: 8, padding: '10px 34px', transform: 'rotate(-7deg)', background: 'rgba(6,4,3,.7)'}}><Tx s={116} w={900} c={K.red}>BANKRUPT</Tx></div></P>}
  </Cam><Flash t={t} at={c.bank} color={K.red} max={.4}/></Stage>;

const Gpt = ({t, dur, c}) => <AbsoluteFill style={{background: K.bg}}>
  <Stage t={t} tint={K.teal} k={.16}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.gpt]} amp={18}>
      <P x={500} y={500} c><DateCard t={t} top="NOVEMBER" v={30} from={11} a={.1} b={c.d30 + .5} c={K.teal} s={340} sub="2022"/></P>
      <P x={1340} y={520} c><Chat t={t} at={c.gpt} w={860} h={560} c={K.teal} title="ChatGPT" icon="openai" glow={.45} rows={[{who: 'u', at: c.gpt + .4, w: [70]}, {who: 'a', at: c.gpt + .8, w: [94, 88, 72, 40]}]}/></P>
    </Cam></Stage><Flash t={t} at={c.gpt} color={K.teal} max={.35}/></AbsoluteFill>;

const Million = ({t, dur, c}) => { const a0 = c.mil - .5, land = c.five + .5;
  return <AbsoluteFill>
    <Bg t={t} dur={dur} src={ill('phones_23')} b={.7} sat={1}/>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[land]} amp={22}>
      <P x={960} y={300} c><Money t={t} at={a0} land={land} to={1000000} pre="" s={250} c={K.teal} g={K.teal}/></P>
      <P x={960} y={480} c fx={pop(t, land, .3)}><Tx s={80} w={900} c={K.teal} glow={K.teal} ls={10}>USERS IN 5 DAYS</Tx></P>
      <P x={960} y={610} c><div style={{display: 'flex', gap: 18, opacity: seg(t, a0, a0 + .3)}}>{[1, 2, 3, 4, 5].map(i => { const on = t >= a0 + (land - a0) * i / 5;
        return <div key={i} style={{width: 74, height: 74, borderRadius: 12, border: `2px solid ${on ? K.teal : '#4a4038'}`, background: on ? hexA(K.teal, .3) : 'rgba(6,4,3,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={32} w={800} c={on ? '#fff' : K.grey}>{i}</Tx></div>; })}</div></P>
      <Say t={t} at={c.face} y={900} s={120}>the <A c={K.teal}>face</A> of AI</Say>
    </Cam><Flash t={t} at={land} color={K.teal} max={.35}/></AbsoluteFill>; };

const Without = ({t, dur, c}) => { const go = eo(seg(t, c.started - .2, dur));
  return <Stage t={t} tint={K.teal} k={.12}>
    <Track t={t} y={500} runners={[{c: K.teal, s: 60, pos: .1 + .8 * go, name: 'OPENAI', v: 1}, {c: '#8a8076', s: 46, pos: .1 + .62 * go, dy: -100, v: .8}, {c: '#8a8076', s: 46, pos: .1 + .5 * go, dy: 100, v: .7},
      {c: K.clay, icon: 'claude', s: 120, pos: .1, dy: 210, name: 'ANTHROPIC', v: 0}]}/>
    <Say t={t} at={c.started} y={200} s={90}>the race had <A c={K.teal}>started</A></Say>
    <Say t={t} at={c.without} y={940} s={130} glow={K.clayD}>without <A>them</A></Say></Stage>; };

const Stake = ({t, dur, c}) => { const land = c.bn + 1.5;
  return <Stage t={t} tint={AMB} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land]} amp={24}>
      <P x={960} y={150} c><Tag t={t} at={c.sold - .3} c={K.grey} s={36}>2024 · THE BANKRUPTCY ESTATE SELLS THE STAKE</Tag></P>
      <Center style={{paddingBottom: 190}}><Money t={t} at={c.bn} land={land} to={1.3} dec={1} unit="BILLION" s={290} c={AMB} g={AMB}/></Center>
      {t > c.rep - .2 && Array.from({length: 14}, (_, i) => { const k = eo(seg(t, c.rep + i * .05, c.rep + i * .05 + .5));
        return <div key={i} style={{...abs(960 + (i - 6.5) * 118 * k, 600 + 200 * k), transform: 'translate(-50%,-50%)', opacity: k}}><GIcon name="user" size={70} c={K.ivory} g={.4}/></div>; })}
      <P x={960} y={950} c fx={rise(t, c.rep + .5, .4, 16)}><Tx s={44} w={700} ls={4} c={K.grey}>repaying the people FTX burned</Tx></P>
    </Cam><Flash t={t} at={land} color={AMB} max={.35}/></Stage>; };

const Tens = ({t, dur, c}) => <Stage t={t} tint={K.green} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.08}>
    <P x={470} y={500} c><div style={{opacity: .6, textAlign: 'center'}}><Tx s={130} w={900} c={AMB}>$1.3B</Tx><Tx s={30} w={700} ls={5} c={K.grey} style={{marginTop: 16}}>SOLD IN 2024</Tx></div></P>
    <P x={800} y={500} c fx={pop(t, .5, .3)}><Tx s={110} w={900} c={K.grey}>→</Tx></P>
    <P x={1320} y={500} c fx={pop(t, c.tens, .4, 1.3)}><div style={{border: `4px dashed ${hexA(K.green, .7)}`, borderRadius: 24, padding: '34px 54px', textAlign: 'center'}}><Tx s={150} w={900} c={K.green} glow={K.green}>$10s of</Tx><Tx s={150} w={900} c={K.green} glow={K.green} style={{marginTop: 10}}>billions</Tx></div></P>
    <P x={1320} y={830} c><Tag t={t} at={c.tens + .5} c={K.grey} s={30}>TODAY, IF IT HAD HELD ON · AN ESTIMATE</Tag></P>
  </Cam></Stage>;

export const P2 = {r580: R580, sbf: Sbf, celebrated: Celebrated, compute: Compute, claude1: Claude1, before: Before, hold: Hold, reason2: Reason2, nov22: Nov22, collapse: Collapse, prison: Prison, shareholder: Shareholder, gpt22: Gpt, million: Million, without: Without, stake: Stake, tens: Tens};
