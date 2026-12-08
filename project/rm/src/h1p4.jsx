import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, DateCard, Say, A, Bars, Chat, Brain} from './h1kit.jsx';

// ---------------------------------------------------------------- Part 4: The Breakthrough
const TESTS = ['MMLU · knowledge', 'GPQA · reasoning', 'MATH · maths', 'GSM8K · word problems', 'HumanEval · coding'];
const Claude3 = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.14}>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.c3]} amp={16}>
    <P x={470} y={280} c><DateCard t={t} top="MARCH" v={2024} from={2023} a={.1} b={c.mar + .7} s={150}/></P>
    <P x={470} y={560} c fx={pop(t, c.c3, .4, 1.2)}><Tx s={180} w={600} font="Fraunces" ls={-4} glow={K.clayD}>Claude 3</Tx></P>
    <P x={470} y={740} c><div style={{display: 'flex', gap: 16}}>{['HAIKU', 'SONNET', 'OPUS'].map((n, i) => <div key={n} style={pop(t, c.c3 + .3 + i * .15, .25)}><Chip c={i === 2 ? K.clay : K.ivory} s={30}>{n}</Chip></div>)}</div></P>
    <P x={1380} y={190} c><Tag t={t} at={c.beats - .4} c={K.grey} s={28}>ANTHROPIC'S OWN TEST RESULTS</Tag></P>
    {TESTS.map((n, i) => { const at = c.beats - .2 + i * .14;
      return <div key={i} style={{...abs(980, 260 + i * 118), width: 800, height: 96, borderRadius: 14, background: '#14110f', border: '1.5px solid #3a322b', display: 'flex', alignItems: 'center', padding: '0 30px', ...rise(t, at, .3, 18)}}>
        <Tx s={32} w={700} ls={0}>{n}</Tx><div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12, opacity: seg(t, at + .25, at + .45)}}><Mask name="check" size={40} c={K.green}/><Tx s={24} w={800} ls={3} c={K.green}>AHEAD OF GPT-4</Tx></div></div>; })}
    <P x={1380} y={900} c><Tag t={t} at={c.beats + .8} c={K.clay} s={30}>CLAUDE 3 OPUS · ITS TOP MODEL</Tag></P>
  </Cam><Flash t={t} at={c.c3} color={K.clay} max={.3}/></Stage>;

const Contender = ({t, dur, c}) => { const up = eo(seg(t, c.cont - .2, c.cont + .7));
  return <Stage t={t} tint={K.clayD} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.cont + .7]} amp={18}>
      <P x={960} y={170} c fx={pop(t, c.safe, .3)}><Chip c={K.grey} s={44} strike={eo(seg(t, c.cont - .3, c.cont))}>JUST THE SAFE ALTERNATIVE</Chip></P>
      <P x={520} y={540} c fx={pop(t, .3, .3)}><GIcon name="openai" size={210} c={K.teal}/></P>
      <P x={960} y={540} c fx={pop(t, .45, .3)}><GIcon name="google" size={200} c="#6aa8ff"/></P>
      <P x={1400} y={540 + 330 * (1 - up)} c><div style={{opacity: seg(t, .3, .6) * (.3 + .7 * up)}}><GIcon name="claude" size={230} c={K.clay} g={.5 + up}/></div></P>
      <div style={{...abs(330, 700), width: 1260, height: 5, background: '#5a5048'}}/>
      <Say t={t} at={c.cont + .1} y={900} s={110} glow={K.clayD}>a <A>contender</A> for the best</Say>
    </Cam><Flash t={t} at={c.cont + .7} color={K.clay} max={.3}/></Stage>; };

const Sonnet = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('coder_23')} b={.8} sat={.9}/>
  <P x={150} y={110}><Tag t={t} at={.2} c={K.clay} s={36}>JUNE 2024</Tag></P>
  <P x={960} y={300} c fx={pop(t, c.son, .4, 1.2)}><Tx s={150} w={600} font="Fraunces" ls={-3} glow={K.clayD}>Claude 3.5 Sonnet</Tx></P>
  <P x={960} y={470} c fx={pop(t, c.love, .3)}><GIcon name="heart" size={120} c={K.red}/></P>
  <Say t={t} at={c.prog} y={910} s={150} glow={K.clayD}><A>programmers</A></Say></AbsoluteFill>;

const Remember = ({t}) => <AbsoluteFill style={{background: '#000'}}><Center><div style={{display: 'flex', alignItems: 'center', gap: 44}}><div style={pop(t, .1, .3)}><GIcon name="bookmark" size={150} c={K.clay}/></div>
  <div style={{fontFamily: 'Marker', fontSize: 124, color: '#fff', transform: 'rotate(-3deg)', minWidth: 900}}>{'remember that.'.slice(0, Math.ceil(clamp((t - .15) / .7) * 14))}</div></div></Center></AbsoluteFill>;

const Experiment = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="S_lab_pexels_1" b={.6} sat={.8} wash={K.teal} washA={.2}/>
  <P x={960} y={300} c fx={pop(t, c.prod - .3, .3)}><Chip c={K.ivory} s={46} icon="package" strike={eo(seg(t, c.prod + .5, c.prod + .9))}>NOT A PRODUCT</Chip></P>
  <P x={960} y={520} c fx={pop(t, c.exp, .35)}><GIcon name="flask-conical" size={180} c={K.teal}/></P>
  <Say t={t} at={c.exp} y={770} s={150} glow={K.teal}>an <A c={K.teal}>experiment</A></Say></AbsoluteFill>;

const Blackbox = ({t, dur, c}) => { const g = eo(seg(t, c.grown - .2, dur));
  return <Stage t={t} tint={K.teal} k={.1}>
    <Cam t={t} dur={dur} from={1} to={1.07}>
      <AbsoluteFill style={{opacity: 1 - .85 * seg(t, c.grown - .3, c.grown + .3)}}><Center><div style={{width: 420, height: 420, background: 'linear-gradient(145deg,#1d1a17,#060504)', border: '2px solid #4c4843', borderRadius: 24, boxShadow: '0 50px 120px rgba(0,0,0,.8), inset 0 2px 0 rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...pop(t, .2, .4, .9)}}>
        <div style={{opacity: seg(t, c.inside, c.inside + .3)}}><Tx s={260} w={900} c={K.grey}>?</Tx></div></div></Center></AbsoluteFill>
      <Net t={t} at={c.grown - .2} cx={960} cy={540} r={120 + 300 * g} n={110} seed="gb" c={K.teal} bright={.5} grow={2.5}/>
    </Cam>
    <Say t={t} at={c.nobody} y={140} s={66}>nobody fully understands what happens <A c={K.teal}>inside</A></Say>
    <Say t={t} at={c.grown} y={950} s={96}><A c={K.teal}>grown</A>, not programmed</Say></Stage>; };

const Features = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.1}>
  <Cam t={t} dur={dur} from={1.22} to={1}>
    <Brain t={t} at={0} n={170} seed="ft" marks={[{px: -.6, py: -.45, at: c.cities, label: 'cities'}, {px: .5, py: -.35, at: c.people, label: 'famous people', left: true}, {px: -.5, py: .35, at: c.bugs, label: 'bugs in code'}, {px: .45, py: .5, at: c.dec, label: 'deception', c: K.red, left: true}]}/>
  </Cam>
  <P x={960} y={90} c><Tag t={t} at={c.inside} c={K.teal} s={34}>INSIDE CLAUDE</Tag></P>
  <P x={960} y={990} c fx={pop(t, c.mil, .3)}><Tx s={70} w={900}><A c={K.teal}>millions</A> of patterns</Tx></P></Stage>;

const OR = '#ff8a3a';
const Ggb = ({t, dur, c}) => { const up = eo(seg(t, c.up, c.up + 1.0));
  return <AbsoluteFill style={{background: K.bg}}>
    <Bg t={t} dur={dur} src={ph('P18_2')} from={1.4} to={1.5} y={[-170, -190]} b={.6 + .5 * up} sat={.9 + .5 * up} wash="#ff5a1a" washA={.2 + .25 * up} op={seg(t, c.ggb - .2, c.ggb + .6)}/>
    <AbsoluteFill style={{opacity: 1 - seg(t, c.ggb - .2, c.ggb + .5) * .85}}><Brain t={t} at={-3} n={170} seed="ft" dim={.35} marks={[{i: 60, at: .4, c: OR}]}/></AbsoluteFill>
    <P x={960} y={200} c fx={pop(t, c.ggb, .35)}><Tx s={110} w={900} glow="#ff5a1a">the Golden Gate Bridge</Tx></P>
    <P x={960} y={880} c><div style={{opacity: seg(t, c.up - .5, c.up - .2), width: 900}}>
      <div style={{display: 'flex', justifyContent: 'space-between'}}><Tx s={30} w={800} ls={5}>FEATURE STRENGTH</Tx><Tx s={30} w={900} ls={5} c={up > .95 ? K.red : K.ivory}>{up > .95 ? 'MAX' : `${Math.max(1, Math.round(up * 10))}×`}</Tx></div>
      <div style={{height: 24, borderRadius: 12, background: 'rgba(0,0,0,.6)', border: '1.5px solid #6b5f55', marginTop: 16, overflow: 'hidden'}}><div style={{height: '100%', width: `${8 + 92 * up}%`, background: `linear-gradient(90deg, ${OR}, ${K.red})`, boxShadow: '0 0 24px #ff5a1a'}}/></div></div></P>
    <Flash t={t} at={c.up + 1.0} color="#ff5a1a" max={.4}/></AbsoluteFill>; };

const Obsessed = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ph('P18_2')} from={1.4} to={1.5} y={[-170, -190]} b={.6} sat={1.2} wash="#ff5a1a" washA={.4}/>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.is]} amp={20}>
    <P x={600} y={540} c><Chat t={t} at={.1} w={900} h={780} c={OR} title="Golden Gate Claude" glow={.5} rows={[{who: 'u', at: c.any - .4, w: [66]}, {who: 'a', at: c.any, w: [90, 70], img: 'a/photos/P18_2.jpg'}, {who: 'u', at: c.looks - .5, w: [74]}, {who: 'a', at: c.looks + .3, w: [86], img: 'a/photos/P18_2.jpg'}]}/></P>
    <P x={1450} y={330} c fx={pop(t, c.obs, .3)}><Tx s={104} w={900} c={OR} glow="#ff5a1a">obsessed</Tx></P>
    <P x={1450} y={620} c fx={pop(t, c.is, .3, 1.5)}><div style={{textAlign: 'center'}}><Tx s={80} w={900}>it says it <A c={OR}>is</A></Tx><Tx s={80} w={900} style={{marginTop: 16}}>the bridge</Tx></div></P>
  </Cam><Flash t={t} at={c.is} color="#ff5a1a" max={.35}/></AbsoluteFill>;

const Proof = ({t, dur, c}) => { const ch = t >= c.change;
  return <Stage t={t} tint={ch ? K.clayD : K.teal} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.08}><Brain t={t} at={-3} n={150} seed="pf" c={ch ? K.clay : K.teal} dim={.45} marks={[{i: 40, at: c.find, c: ch ? K.clay : '#fff'}]}/></Cam>
    <Say t={t} at={c.find} y={900} x={540} s={100}><A c={K.teal}>find</A> a thought.</Say>
    <Say t={t} at={c.change} y={900} x={1400} s={100}><A>change</A> it.</Say>
    <Flash t={t} at={c.change} color={K.clay} max={.3}/></Stage>; };

const Essay = ({t, dur, c}) => { const sc = (t - c.essay - .6) * 20;
  return <Stage t={t} tint={K.clayD} k={.13} cx={30}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <Person src="a/cutc/dario.png" h={940} x="24%" rim={K.clay} bright={.8}/>
      <P x={1300} y={570} c fx={pop(t, c.essay - .2, .4, .9)}><div style={{width: 760, height: 840, background: 'linear-gradient(180deg,#ece5d8,#d9d0c0)', borderRadius: 8, padding: '54px 60px', boxShadow: `0 40px 90px rgba(0,0,0,.7), 0 0 80px ${hexA(K.clay, .25)}`, overflow: 'hidden', transform: 'rotate(1.5deg)'}}>
        <div style={{transform: `translateY(${-Math.max(0, sc)}px)`}}>
          <Tx s={22} w={700} ls={5} c="#8a7a66" style={{textShadow: 'none'}}>OCTOBER 2024 · DARIO AMODEI</Tx>
          <div style={{fontFamily: 'Fraunces', fontWeight: 600, fontSize: 68, lineHeight: 1.08, color: '#191613', marginTop: 22}}>Machines of<br/>Loving Grace</div>
          {Array.from({length: 44}, (_, i) => <div key={i} style={{height: 13, background: '#c4baa8', marginTop: i % 6 === 0 ? 40 : 15, width: `${[96, 100, 92, 98, 88, 70][i % 6]}%`}}/>)}</div></div></P>
      <P x={150} y={110}><Tag t={t} at={c.oct} c={K.clay} s={34}>WHAT HE BELIEVES IS COMING</Tag></P>
    </Cam></Stage>; };

const Geniuses = ({t, dur, c}) => { const n = Math.floor(lerp(1, 96, eo(seg(t, c.mil, c.country))));
  return <Stage t={t} tint={K.clayD} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.country]} amp={16}>
      <P x={960} y={130} c fx={pop(t, c.nobel - .3, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><GIcon name="medal" size={84} c={AMB}/><Tx s={56} w={900}>smarter than <A c={AMB}>Nobel Prize</A> winners</Tx></div></P>
      <div style={{...abs(360, 230), width: 1200, height: 470, border: `2px solid ${hexA(K.clay, .5)}`, borderRadius: 18, background: 'rgba(18,14,11,.7)', padding: 26, display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 10, opacity: seg(t, c.nobel, c.nobel + .4), boxShadow: `0 0 60px ${hexA(K.clay, .2)}`}}>
        {Array.from({length: 96}, (_, i) => <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: i < n ? 1 : .08}}><Mask name="brain" size={46} c={i < n ? K.clay : '#5a5048'}/></div>)}</div>
      <P x={960} y={750} c><Tag t={t} at={c.mil} c={K.grey} s={28}>MILLIONS OF COPIES · WORKING AT ONCE</Tag></P>
      <Say t={t} at={c.country} y={860} s={84} glow={K.clayD}>a country of <A>geniuses</A> in a data center</Say>
      <P x={960} y={990} c fx={pop(t, c.y26, .3)}><Chip c={K.clay} s={38} icon="calendar">AS EARLY AS 2026</Chip></P>
    </Cam><Flash t={t} at={c.country} color={K.clay} max={.3}/></Stage>; };

const Squeeze = ({t, dur, c}) => { const k = eo(seg(t, c.ten - .5, c.ten + .5)); const W = lerp(1400, 260, k);
  return <Stage t={t} tint={K.green} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.ten + .5]} amp={18}>
      <P x={960} y={220} c><div style={{display: 'flex', gap: 44, ...rise(t, .2, .4, 16)}}><GIcon name="heart-pulse" size={96} c={K.green}/><GIcon name="dna" size={96} c={K.green}/><GIcon name="microscope" size={96} c={K.green}/></div></P>
      <div style={{...abs(960 - W / 2, 440), width: W, height: 150, borderRadius: 16, background: `linear-gradient(90deg, ${hexA(K.green, .35)}, ${K.green})`, boxShadow: `0 0 ${40 + 60 * k}px ${K.green}`, opacity: seg(t, c.hun - .2, c.hun + .2)}}/>
      <P x={960} y={515} c><Tx s={110} w={900} c="#04130a" style={{textShadow: 'none', opacity: seg(t, c.hun, c.hun + .2)}}>{k < .5 ? '100 YEARS' : '10'}</Tx></P>
      <P x={960} y={690} c fx={rise(t, c.hun, .4, 16)}><Tx s={54} w={800} ls={4}>of medical progress</Tx></P>
      <Say t={t} at={c.ten + .5} y={900} s={100}>squeezed into <A c={K.green}>ten</A></Say>
    </Cam><Flash t={t} at={c.ten + .5} color={K.green} max={.3}/></Stage>; };

const Problem = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .014})`}}>
  <div style={{opacity: (1 - .6 * seg(t, c.prob - .3, c.prob)) * seg(t, .1, .5)}}><Tx s={80} w={600}>an incredible vision.</Tx></div>
  <div style={{marginTop: 54, ...pop(t, c.prob, .2, 1.5)}}><Tx s={170} w={900}>one <A c={K.red}>problem</A>.</Tx></div></Center><Flash t={t} at={c.prob} color={K.red} max={.3}/></AbsoluteFill>;

const REV = at => [{label: '2023', v: 41, at: at[0], c: K.green, text: '$41M'}, {label: '2024', v: 386, at: at[1], c: K.green, text: '$386M'}];
const Revenue = ({t, dur, c}) => <Stage t={t} tint={K.green} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.m386 + .7]} amp={18}>
    <P x={960} y={120} c><Tag t={t} at={.2} c={K.grey} s={36}>ANTHROPIC · REVENUE</Tag></P>
    <Bars t={t} base={880} maxH={520} items={REV([c.m41 - .2, c.m386 - .2])}/>
  </Cam></Stage>;

const Burn = ({t, dur, c}) => { const z = eo(seg(t, c.tiny - .2, c.burn + .3)); const up = eo(seg(t, c.burn, c.burn + .9));
  return <Stage t={t} tint={K.red} k={.08 + .12 * z}>
    <AbsoluteFill style={{transform: `translate(${-430 * z}px, ${40 * z}px) scale(${lerp(1, .34, z)})`, transformOrigin: '50% 81.5%'}}><Bars t={t + 9} base={880} maxH={520} items={REV([0, 0])}/></AbsoluteFill>
    <div style={{...abs(1040, 880 - 800 * up), width: 440, height: 800 * up, background: `linear-gradient(180deg, ${K.red}, ${hexA(K.red, .4)})`, borderRadius: '12px 12px 0 0', boxShadow: `0 0 80px ${hexA(K.red, .6)}`}}/>
    <div style={{...abs(300, 880), width: 1400, height: 3, background: '#4a4038', opacity: z}}/>
    <P x={1260} y={520} c fx={pop(t, c.burn + .7, .3)}><div style={{textAlign: 'center'}}><Tx s={60} w={900} c="#fff">THE BILL FOR</Tx><Tx s={60} w={900} c="#fff" style={{marginTop: 12}}>COMPUTING</Tx></div></P>
    <Say t={t} at={c.tiny} y={300} x={520} s={130}><A c={K.green}>tiny</A></Say>
    <Overlay name="OV_embers_pexels_2" opacity={.7 * seg(t, c.burn + .5, c.burn + .9)} from={1}/>
    <Flash t={t} at={c.burn + .9} color={K.red} max={.35}/></Stage>; };

const Weapon = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}>
  <Bg t={t} dur={dur} src={ill('coder_11')} b={.7} sat={.8} op={seg(t, c.group - .3, c.group + .6) * .8}/>
  <P x={960} y={300} c fx={pop(t, c.weapon, .3, 1.5)}><GIcon name="crosshair" size={230} c={K.clay}/></P>
  <Say t={t} at={c.weapon} y={580} s={130} glow={K.clayD}>it needed a <A>weapon</A></Say>
  <P x={960} y={840} c><div style={{opacity: seg(t, c.group, c.group + .3), display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(8,8,8,.88)', border: '1.5px solid #3a3632', borderRadius: 14, padding: '22px 34px'}}><Tx s={60} w={600} font="Plex Mono" c={K.green} ls={0}>{'>'}</Tx><div style={{width: 30, height: 60, background: K.green, opacity: Math.floor(t * 2.4) % 2 ? .15 : 1}}/></div></P></AbsoluteFill>;

export const P4 = {claude3: Claude3, contender: Contender, sonnet: Sonnet, remember: Remember, experiment: Experiment, blackbox: Blackbox, features: Features, ggb: Ggb, obsessed: Obsessed, proof: Proof, essay: Essay, geniuses: Geniuses, squeeze: Squeeze, problem: Problem, revenue: Revenue, burn: Burn, weapon: Weapon};
