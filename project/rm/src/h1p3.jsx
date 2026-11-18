import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net, glowTS} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Track, Node, Line, Balance, Say, A, Calendar, Chat} from './h1kit.jsx';
import {Logo3D} from './three1.jsx';

// ---------------------------------------------------------------- Part 3: Catch-Up
const Launch = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.16}>
  <Cam t={t} dur={dur} from={1} to={1.07} hits={[c.launch]} amp={16}>
    <P x={540} y={540} c><Chat t={t} at={.1} w={860} h={600} glow={.4} rows={[{who: 'u', at: .4, w: [72]}, {who: 'a', at: .8, w: [94, 86, 62]}, {who: 'u', at: c.launch + .3, w: [58]}, {who: 'a', at: c.launch + .7, w: [90, 74]}]}/></P>
    <P x={1400} y={330} c fx={pop(t, c.launch, .35, 1.3)}><Chip c={K.green} icon="lock-open" s={56}>RELEASED</Chip></P>
    <P x={1400} y={640} c><DateCard t={t} top="MARCH" v={2023} from={2022} a={c.mar - .4} b={c.mar + .5} s={170}/></P>
  </Cam><Flash t={t} at={c.launch} color={K.clay} max={.3}/></Stage>;

const Const1 = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('parchment_23')} b={.95} sat={.9} from={1.14} to={1.03}/>
  <Overlay name="OV_dust_mixkit_1" opacity={.5} from={4}/>
  <P x={960} y={300} c><Tag t={t} at={.3} c={K.clay} s={34}>ANTHROPIC'S BIG IDEA</Tag></P>
  <P x={960} y={480} c fx={pop(t, c.cai, .4, 1.15)}><Tx s={170} w={600} font="Fraunces" ls={-4} glow={K.clayD}>Constitutional AI</Tx></P></AbsoluteFill>;

const Const2 = ({t, dur, c}) => { const sw = eo(seg(t, c.claude - .3, c.claude + .3));
  return <Stage t={t} tint={K.clayD} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <AbsoluteFill style={{opacity: 1 - .65 * sw}}>
        <P x={480} y={170} c><Tag t={t} at={.2} c={K.grey} s={30}>THE USUAL WAY</Tag></P>
        {[0, 1, 2, 3].map(i => <div key={i} style={{...abs(170, 270 + i * 130), width: 620, height: 100, borderRadius: 14, background: '#16130f', border: '1.5px solid #3a322b', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 22, ...rise(t, .4 + i * .25, .3, 16)}}>
          <Mask name="user" size={48} c={K.grey}/><div style={{flex: 1}}><div style={{height: 14, borderRadius: 7, background: '#5a5048', width: `${88 - i * 9}%`}}/><div style={{height: 14, borderRadius: 7, background: '#5a5048', width: `${60 + i * 7}%`, marginTop: 12}}/></div>
          <div style={{opacity: seg(t, .9 + i * .25, 1.1 + i * .25)}}><Mask name={i === 2 ? 'thumbs-down' : 'thumbs-up'} size={46} c={i === 2 ? K.red : K.green}/></div></div>)}
      </AbsoluteFill>
      <P x={1380} y={170} c><Tag t={t} at={c.claude} c={K.clay} s={30}>ANTHROPIC'S WAY</Tag></P>
      <P x={1380} y={540} c fx={pop(t, c.claude, .4, .9)}><div style={{width: 560, height: 520, background: 'linear-gradient(180deg,#ece5d8,#d9d0c0)', borderRadius: 8, padding: '40px 46px', boxShadow: `0 40px 90px rgba(0,0,0,.7), 0 0 80px ${hexA(K.clay, .3)}`, transform: 'rotate(2deg)'}}>
        <Tx s={50} w={700} font="Fraunces" c="#191613" ls={-1} style={{textShadow: 'none'}}>{t > c.con ? 'A constitution' : 'Principles'}</Tx>
        {['I', 'II', 'III', 'IV', 'V'].map((r, i) => <div key={i} style={{display: 'flex', gap: 18, alignItems: 'center', marginTop: 34, opacity: seg(t, c.prin + i * .18, c.prin + i * .18 + .2)}}><Tx s={26} w={700} font="Fraunces" c="#8a7a66" style={{textShadow: 'none', width: 44}}>{r}</Tx><div style={{height: 14, background: '#b9ae9b', flex: 1, maxWidth: `${92 - i * 8}%`}}/></div>)}</div></P>
    </Cam><Flash t={t} at={c.con} color={K.clay} max={.2}/></Stage>; };

const Power = ({t, dur, c}) => { const tilt = lerp(0, 14, eo(seg(t, c.cp, c.cp + .6)));
  return <Stage t={t} tint={t > c.cp ? K.red : K.clayD} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.cp + .3]} amp={18}>
      <Balance t={t} deg={tilt} y={290} w={860} left={<Chip c={K.clay} s={46} icon="scroll-text">PRINCIPLES</Chip>} right={<Chip c={K.ivory} s={46} icon="server">COMPUTING POWER</Chip>}/>
      <Say t={t} at={c.cp + .4} y={940} s={84}><A>computing power</A> wins an AI race</Say>
    </Cam></Stage>; };

const Deck = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.1}>
  <Cam t={t} dur={dur} from={1} to={1.08} hits={[c.leak + .3]} amp={22}><Center style={{perspective: 1800, paddingBottom: 50}}>
    {[2, 1, 0].map(i => <div key={i} style={{position: 'absolute', width: 980, height: 560, borderRadius: 12, background: i ? '#1b1815' : 'linear-gradient(160deg,#241f1b,#12100e)', border: '1.5px solid #4c4843',
      transform: `rotateX(14deg) rotateZ(${-3 + i * 3}deg) translate(${i * 38}px, ${-i * 30 + (1 - eo5(seg(t, .1 + (2 - i) * .12, .6 + (2 - i) * .12))) * 760}px)`, boxShadow: '0 40px 90px rgba(0,0,0,.75)', padding: '50px 60px'}}>
      {i === 0 && <><div style={{display: 'flex', justifyContent: 'space-between'}}><Tx s={26} w={800} ls={8} c={K.grey}>INVESTOR PITCH DECK</Tx><Tx s={26} w={800} ls={8} c={K.red}>CONFIDENTIAL</Tx></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 70}}><Mask name="anthropic" size={70} c={K.ivory}/><Tx s={70} w={800} ls={8}>ANTHROPIC</Tx></div>
        {[70, 84, 56].map((w, j) => <div key={j} style={{height: 18, background: '#3a332c', borderRadius: 9, width: `${w}%`, marginTop: j ? 26 : 70}}/>)}</>}</div>)}
    {t >= c.leak + .3 && <div style={{position: 'absolute', transform: `rotate(-9deg) scale(${lerp(2.6, 1, eo5(seg(t, c.leak + .3, c.leak + .44)))})`, border: `12px solid ${K.red}`, outline: `3px solid ${K.red}`, outlineOffset: 8, padding: '10px 40px', background: 'rgba(6,4,3,.5)'}}><Tx s={150} w={900} c={K.red}>LEAKED</Tx></div>}
  </Center></Cam>
  <P x={960} y={990} c><Tag t={t} at={c.leak + .8} c={K.grey} s={28}>REPORTED BY TECHCRUNCH · APRIL 2023</Tag></P>
  <Flash t={t} at={c.leak + .3} color={K.red} max={.3}/></Stage>;

const Five = ({t, dur, c}) => { const land = c.bn + 1.0; const k10 = eo(seg(t, c.ten, c.ten + 1.2)); const up = eo(seg(t, c.ten - .3, c.ten + .3));
  return <Stage t={t} tint={K.clayD} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land]} amp={24}>
      <AbsoluteFill style={{opacity: 1 - .7 * up, transform: `translateY(${-330 * up}px) scale(${1 - .5 * up})`}}>
        <Center><Money t={t} at={c.bn} land={land} to={5} unit="BILLION" s={320} small={<Tx s={40} w={700} ls={6} c={K.grey}>THE PLAN: RAISE AS MUCH AS</Tx>}/></Center></AbsoluteFill>
      <Net t={t} at={c.ten - .2} cx={520} cy={640} r={70} n={8} seed="t1" c={K.grey} grow={.4}/>
      <Net t={t} at={c.ten} cx={1500} cy={620} r={90 + 170 * k10} n={90} seed="t2" c={K.clay} bright={.4 + .5 * k10} grow={1.2}/>
      <P x={520} y={790} c fx={rise(t, c.ten - .2, .3, 14)}><Tx s={32} w={700} ls={5} c={K.grey}>TODAY'S BEST</Tx></P>
      <P x={930} y={630} c fx={pop(t, c.ten, .3)}><Tx s={220} w={900} glow={K.clayD}>10<A>×</A></Tx></P>
    </Cam><Flash t={t} at={land} color={K.clay} max={.35}/></Stage>; };

const Warning = ({t, dur, c}) => { const gate = .6; const go = seg(t, .3, dur); const ahead = eo(seg(t, c.ahead, dur));
  return <Stage t={t} tint={K.red} k={.11}>
    <P x={960} y={170} c fx={pop(t, c.warn, .3)}><Chip c={K.red} icon="triangle-alert" s={44}>A WARNING INSIDE THE DECK</Chip></P>
    <div style={{...abs(220 + 1480 * gate, 390), width: 5, height: 320, background: K.red, boxShadow: `0 0 20px ${K.red}`, opacity: seg(t, c.dec - .2, c.dec + .2)}}/>
    <P x={220 + 1480 * gate} y={350} c fx={pop(t, c.dec, .3)}><Tx s={46} w={900} c={K.red}>2025 / 26</Tx></P>
    <Track t={t} y={550} runners={[{c: K.ivory, s: 60, pos: .08 + go * .46 + ahead * .42, name: ahead > .2 ? 'THE BEST MODELS' : undefined, v: .6 + ahead}, {c: '#8a8076', s: 46, pos: .06 + go * .4, dy: -100, v: .5}, {c: '#8a8076', s: 46, pos: .04 + go * .34, dy: 100, v: .5}]}/>
    <Say t={t} at={c.ahead} y={900} s={100}>too far <A c={K.red}>ahead</A> to catch</Say></Stage>; };

const Win = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .014})`}}>
  <div style={pop(t, c.feared - .7, .3)}><Tx s={90} w={600}>the lab that <span style={{color: K.red, fontWeight: 900}}>feared</span> the race</Tx></div>
  <div style={{marginTop: 54, ...pop(t, c.win, .25, 1.4)}}><Tx s={160} w={900} glow={K.clayD}>has to <A>win it</A></Tx></div></Center>
  <Flash t={t} at={c.win} color={K.clay} max={.3}/></AbsoluteFill>;

const Giants = ({t, dur, c}) => <Stage t={t} tint={K.blue} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.06}>
    <P x={960} y={170} c fx={rise(t, .2, .4, 16)}><div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: .6}}><Mask name="microsoft" size={56} c={K.ivory}/><Tx s={40} w={800} c={K.grey}>+</Tx><Mask name="openai" size={60} c={K.teal}/><Tx s={30} w={700} ls={5} c={K.grey} style={{marginLeft: 14}}>ALREADY PAIRED UP</Tx></div></P>
    <P x={560} y={540} c fx={pop(t, c.two, .35)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}><GIcon name="amazon" size={260} c="#ff9900"/><Tx s={70} w={900}>Amazon</Tx></div></P>
    <P x={1360} y={540} c fx={pop(t, c.two + .25, .35)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}><GIcon name="google" size={240} c="#6aa8ff"/><Tx s={70} w={900}>Google</Tx></div></P>
    <Say t={t} at={c.champ} y={940} s={80}>no <A>champion</A> of their own</Say>
  </Cam></Stage>;

const Big = ({v, c}) => <div style={{display: 'flex', alignItems: 'baseline', gap: 40}}><Tx s={340} w={900} style={{fontVariantNumeric: 'tabular-nums', textShadow: glowTS(c, 150)}}>${Math.round(v)}</Tx><Tx s={150} w={900} c={c}>BILLION</Tx></div>;
const Amazon = ({t, dur, c}) => { const l1 = c.four + .9, l2 = c.eight + .7; const v = t < c.eight ? lerp(0, 4, eo(seg(t, c.four, l1))) : lerp(4, 8, eo(seg(t, c.eight, l2)));
  return <AbsoluteFill><Bg t={t} dur={dur} src={ph('P22_2')} b={.5} sat={.7} wash="#ff9900" washA={.2}/>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[l1, l2]} amp={22}>
      <P x={960} y={170} c><div style={{display: 'flex', alignItems: 'center', gap: 24, ...rise(t, .1, .4, 16)}}><Mask name="amazon" size={80} c="#ff9900"/><Tx s={64} w={900}>Amazon</Tx><Tx s={34} w={700} ls={6} c={K.ivory} style={{marginLeft: 20}}>SEPTEMBER 2023</Tx></div></P>
      <Center style={{paddingBottom: 30}}><div style={{opacity: seg(t, c.four - .1, c.four + .2)}}><Big v={v} c="#ff9900"/></div></Center>
      <P x={960} y={800} c fx={pop(t, c.another, .3)}><Chip c="#ff9900" s={44}>+ $4 BILLION A YEAR LATER</Chip></P>
      <P x={960} y={940} c fx={pop(t, l2, .3)}><Tx s={54} w={900} ls={8}>IN TOTAL</Tx></P>
    </Cam><Flash t={t} at={l1} color="#ff9900" max={.3}/><Flash t={t} at={l2} color="#ff9900" max={.4}/></AbsoluteFill>; };
const Google = ({t, dur, c}) => { const l1 = c.two + .8, l2 = c.another + .7; const v = t < c.another ? lerp(0, 2, eo(seg(t, c.two, l1))) : lerp(2, 3, eo(seg(t, c.another, l2)));
  return <AbsoluteFill><Bg t={t} dur={dur} src={ph('P23_1')} b={.5} sat={.7} wash="#4285f4" washA={.25}/>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[l1, l2]} amp={20}>
      <P x={960} y={190} c><div style={{display: 'flex', alignItems: 'center', gap: 24, ...rise(t, .1, .4, 16)}}><Mask name="google" size={76} c="#6aa8ff"/><Tx s={64} w={900}>Google</Tx></div></P>
      <Center><div style={{opacity: seg(t, c.two - .1, c.two + .2)}}><Big v={v} c="#6aa8ff"/></div></Center>
    </Cam><Flash t={t} at={l1} color="#6aa8ff" max={.3}/><Flash t={t} at={l2} color="#6aa8ff" max={.35}/></AbsoluteFill>; };

const Coin = ({x, y}) => <div style={{...abs(x, y), transform: 'translate(-50%,-50%)'}}><GIcon name="circle-dollar-sign" size={56} c={K.green}/></div>;
const Strings = ({t, dur, c}) => <Stage t={t} tint={K.green} k={.11}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <P x={960} y={150} c fx={pop(t, c.str, .3)}><Tx s={70} w={900}>the deals come with <A c={K.green}>strings</A></Tx></P>
    <Line x1={620} y1={470} x2={1300} y2={470} k={eo(seg(t, .4, 1.1))} c={K.green} w={4}/>
    <Line x1={1300} y1={650} x2={620} y2={650} k={eo(seg(t, c.back, c.back + .7))} c={K.green} w={4} dash="14 14"/>
    <Node x={400} y={560} w={420} c={K.ivory} fx={pop(t, .2, .3)} s={40} sub="INVEST BILLIONS">Amazon · Google</Node>
    <Node x={1520} y={560} w={420} c={K.clay} icon="claude" fx={pop(t, .6, .3)} s={44}>ANTHROPIC</Node>
    <P x={960} y={410} c fx={rise(t, .9, .4, 14)}><Tx s={34} w={800} ls={5} c={K.green}>INVESTMENT →</Tx></P>
    <P x={960} y={715} c fx={rise(t, c.back, .4, 14)}><Tx s={34} w={800} ls={5} c={K.green}>← SPENT ON THEIR COMPUTERS</Tx></P>
    {t > 1.1 && [0, 1, 2].map(i => <Coin key={i} x={lerp(620, 1300, ((t - .4) * .45 + i / 3) % 1)} y={470}/>)}
    {t > c.back + .5 && [0, 1, 2].map(i => <Coin key={i} x={lerp(1300, 620, ((t - c.back) * .45 + i / 3) % 1)} y={650}/>)}
    <P x={960} y={900} c fx={pop(t, c.cloud, .3)}><Chip c={K.ivory} icon="server" s={40}>AMAZON BECOMES ITS MAIN CLOUD PROVIDER</Chip></P>
  </Cam></Stage>;

const Rsp = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <P x={960} y={140} c fx={pop(t, c.rsp, .35)}><Tx s={88} w={600} font="Fraunces" ls={-2} glow={K.clayD}>Responsible Scaling Policy</Tx></P>
    <P x={960} y={240} c><Tag t={t} at={c.rsp + .4} c={K.grey} s={30}>SEPTEMBER 2023 · A PUBLIC PROMISE</Tag></P>
    {[1, 2, 3, 4].map(i => { const at = c.lev - .6 + i * .22; const hot = i >= 3;
      return <div key={i} style={{...abs(360 + (i - 1) * 30, 870 - i * 130), width: 1200 - (i - 1) * 60, height: 104, borderRadius: 14, border: `2.5px solid ${hot ? K.red : '#5a5048'}`, background: hot ? hexA(K.red, .12) : '#14110f', display: 'flex', alignItems: 'center', padding: '0 34px', gap: 26, ...rise(t, at, .35, 24)}}>
        <Tx s={46} w={900} c={hot ? K.red : K.ivory}>ASL-{i}</Tx><Tx s={26} w={600} ls={3} c={K.grey}>{['', 'smaller models', 'the models of 2023', 'higher risk', 'higher still'][i]}</Tx>
        {hot && <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14, opacity: seg(t, c.safe, c.safe + .3)}}><Mask name="lock" size={40} c={K.ivory}/><Tx s={22} w={800} ls={3}>NO RELEASE WITHOUT SAFEGUARDS</Tx></div>}</div>; })}
  </Cam></Stage>;

const Nov23 = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.1}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <Calendar t={t} at={.2} month="NOVEMBER 2023" first={3} marks={[17, 18, 19, 20, 21].map((d, i) => ({d, at: c.str + i * .14, c: i === 0 ? K.red : K.teal}))} x={640} y={600}/>
    <P x={1430} y={450} c fx={pop(t, c.str, .3)}><Tx s={110} w={900}>the <A c={K.teal}>strangest</A></Tx></P>
    <P x={1430} y={590} c fx={pop(t, c.str + .2, .3)}><Tx s={110} w={900}>weekend</Tx></P>
    <P x={1430} y={730} c><Tag t={t} at={c.str + .6} c={K.grey} s={32}>IN TECH HISTORY</Tag></P>
  </Cam></Stage>;

const Stamp = ({children, c = K.red, s = 190, rot = -7}) => <div style={{border: `12px solid ${c}`, outline: `3px solid ${c}`, outlineOffset: 8, padding: '10px 44px', transform: `rotate(${rot}deg)`, background: 'rgba(6,4,3,.55)'}}><Tx s={s} w={900} c={c}>{children}</Tx></div>;
const Fired = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('warroom_23')} b={.9} sat={.9}/>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.fires]} amp={30}>
    <Person src="a/cutc/altman.png" h={900} x="30%" rim={K.teal} bright={.75} style={rise(t, c.fires - .6, .5, 120)}/>
    <P x={150} y={110}><Tag t={t} at={.2} c={K.teal} s={36}>FRIDAY, NOVEMBER 17 · OPENAI'S BOARD</Tag></P>
    {t >= c.fires && <P x={1280} y={450} c fx={pop(t, c.fires, .14, 2.4)}><Stamp>FIRED</Stamp></P>}
    <Annot t={t} at={c.altman} text="Sam Altman, CEO" tx={1020} ty={700} x={1010} y={760} ax={770} ay={620} s={70}/>
  </Cam><Flash t={t} at={c.fires} color={K.red} max={.45}/></AbsoluteFill>;

const Turn = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.13} cx={30}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <Person src="a/cutc/dario.png" h={960} x="76%" rim={K.clay} bright={.8} style={rise(t, c.turn - .3, .6, 140)}/>
    <P x={150} y={130}><Tag t={t} at={c.rep} c={K.grey} s={32}>ACCORDING TO MULTIPLE REPORTS</Tag></P>
    <Node x={400} y={540} w={460} c={K.teal} icon="openai" fx={pop(t, .3, .3)} s={44}>OPENAI'S BOARD</Node>
    <Line x1={640} y1={540} x2={1130} y2={540} k={eo(seg(t, c.turn, c.turn + .7))} c={K.teal} w={5}/>
    {t > c.turn + .6 && <P x={1150} y={540} c fx={pop(t, c.turn + .6, .2)}><Tx s={80} w={900} c={K.teal}>→</Tx></P>}
    <Annot t={t} at={c.turn + .5} text="Dario Amodei" tx={760} ty={690} s={84} rot={-3}/>
  </Cam></Stage>;

const Offer = ({t, dur, c}) => { const m = eo(seg(t, c.merge + .2, c.merge + 1.1));
  return <Stage t={t} tint={K.teal} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <P x={960} y={150} c><Tag t={t} at={.2} c={K.grey} s={34}>THEY ASK HIM TWO THINGS</Tag></P>
      <P x={960} y={320} c fx={pop(t, c.ceo, .3)}><Chip c={K.teal} s={60} icon="crown">1 · TAKE OVER AS CEO?</Chip></P>
      <P x={960} y={510} c fx={pop(t, c.merge, .3)}><Chip c={K.clay} s={60} icon="repeat-2">2 · MERGE THE TWO COMPANIES?</Chip></P>
      <P x={960 - 320 * (1 - m) - 100} y={800} c fx={pop(t, c.merge, .3)}><GIcon name="openai" size={180} c={K.teal}/></P>
      <P x={960 + 320 * (1 - m) + 100} y={800} c fx={pop(t, c.merge, .3)}><GIcon name="claude" size={180} c={K.clay}/></P>
    </Cam></Stage>; };

const Keys = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('bubble_11')} b={.95} sat={.9}/>
  <P x={1280} y={380} c fx={pop(t, c.keys, .4, 1.4)}><GIcon name="key-round" size={300} c={K.teal} g={1.2}/></P>
  <Say t={t} at={c.walked} x={1280} y={700} s={70}>the man who <A>walked out</A></Say>
  <Say t={t} at={c.keys + .2} x={1280} y={830} s={100} glow={K.teal}>offered the <A c={K.teal}>keys</A></Say></AbsoluteFill>;

const No = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Cam t={t} dur={dur} from={1} to={1.04} hits={[c.no]} amp={30}><Center><div style={pop(t, c.no, .12, 1.8)}><Tx s={440} w={900}>No.</Tx></div></Center></Cam><Flash t={t} at={c.no} color="#fff" max={.25} len={.12}/></AbsoluteFill>;

const Back = ({t, dur, c}) => { const sw = c.model - 1.0;
  return <AbsoluteFill style={{background: K.bg}}>
    {t < sw + .5 && <AbsoluteFill style={{opacity: 1 - seg(t, sw, sw + .5)}}><Stage t={t} tint={K.teal} k={.14}>
      <Person src="a/cutc/altman.png" h={900} x="30%" rim={K.teal} bright={.8}/>
      {t >= c.back && <P x={1280} y={430} c fx={pop(t, c.back, .14, 2.2)}><Stamp c={K.teal} s={170} rot={-6}>BACK</Stamp></P>}
      <P x={1280} y={690} c><Tag t={t} at={c.back + .3} c={K.grey} s={36}>FIVE DAYS LATER</Tag></P></Stage></AbsoluteFill>}
    {t > sw && <AbsoluteFill style={{opacity: seg(t, sw, sw + .6)}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 55% at 50% 40%, ${hexA(K.clayD, .3)}, transparent 70%)`}}/>
      <AbsoluteFill style={{top: -80, filter: `drop-shadow(0 0 50px ${hexA(K.clay, .7)})`}}><Logo3D name="claude" cam={[Math.sin(t * .1) * 52, 1, Math.cos(t * .1) * 52]} look={[0, -3, 0]} pos={[0, 1.5, 0]} scale={.58} rot={[0, 0, t * .35]} color="#ff8a55" glow={1.3} emissive="#ff5a1a" emI={.45} l1="#ffd2b0" l3="#ff6a2a"/></AbsoluteFill>
      <Overlay name="OV_embers_pexels_1" opacity={.5} from={2}/>
      <Say t={t} at={c.model} y={910} s={84}>the model that would change its <A>fortunes</A></Say></AbsoluteFill>}
  </AbsoluteFill>; };

export const P3 = {launch: Launch, const1: Const1, const2: Const2, power: Power, deck: Deck, five: Five, warning: Warning, win: Win, giants: Giants, amazon: Amazon, google: Google, strings: Strings, rsp: Rsp, nov23: Nov23, fired: Fired, turn: Turn, offer: Offer, keys: Keys, no: No, back3: Back};
