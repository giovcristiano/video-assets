import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Paper, SilRow, Track, Node, Line, Balance, Say, A, Typed} from './h1kit.jsx';
import {Logo3D} from './three1.jsx';

// ---------------------------------------------------------------- Part 1, after "very wrong"
const Bio = ({t, dur, c}) => { const rows = [['map-pin', 'SAN FRANCISCO', 'born 1983', c.sf], ['atom', 'U.S. PHYSICS OLYMPIAD', 'team member · 2000', c.oly], ['graduation-cap', 'PhD · BIOPHYSICS', 'Princeton', c.phd]];
  return <Stage t={t} tint={K.blue} k={.13} cx={30}>
    <Cam t={t} dur={dur} from={1} to={1.06} origin="30% 50%">
      <Person src="a/cutc/dario2.png" h={1000} x="21%" rim={K.blue} style={rise(t, 0, .7, 160)}/>
      <Annot t={t} at={.5} text="not your typical founder" tx={980} ty={90} s={62} rot={-3}/>
      <div style={{...abs(1090, 300), width: 4, height: 520 * eo(seg(t, c.sf - .2, c.phd + .3)), background: hexA(K.ivory, .45)}}/>
      {rows.map(([ic, a, b, at], i) => <div key={i} style={{...abs(1040, 250 + i * 240), display: 'flex', alignItems: 'center', gap: 34, ...rise(t, at, .45, 30)}}>
        <div style={{width: 104, height: 104, borderRadius: '50%', background: '#0f141c', border: `2.5px solid ${K.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${hexA(K.blue, .4)}`}}><Mask name={ic} size={54} c={K.ivory}/></div>
        <div><Tx s={54} w={900}>{a}</Tx><Tx s={30} w={600} ls={3} c={K.blue} style={{marginTop: 12}}>{b}</Tx></div></div>)}
    </Cam></Stage>; };

const Join16 = ({t, dur, c}) => <AbsoluteFill style={{background: K.bg}}>
  <Bg t={t} dur={dur} src={ph('P13_3')} b={.42} sat={.5} wash={K.teal} washA={.35}/>
  <Stage t={t} tint={K.teal} k={.14} bg="transparent" dustOp={.4}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <P x={600} y={500} c><DateCard t={t} v={2016} from={2020} a={.15} b={c.y} c={K.teal} top="HE JOINS OPENAI"/></P>
      <AbsoluteFill style={{left: 470, top: -40, opacity: seg(t, .3, 1), filter: `drop-shadow(0 0 30px ${hexA(K.teal, .6)})`}}><Logo3D name="openai" cam={[0, 0, 62]} rot={[0, Math.sin(t * .5) * .55, 0]} color="#19c9a6" l1="#c8fff2" l2="#3a8dff" l3="#00ffc8" scale={.72}/></AbsoluteFill>
      <P x={1430} y={880} c fx={pop(t, c.np, .3)}><Chip c={K.teal} icon="flask-conical">NON-PROFIT RESEARCH LAB</Chip></P>
    </Cam></Stage></AbsoluteFill>;

const Change19 = ({t, dur, c}) => { const land = c.bn + 1.15;
  return <Stage t={t} tint={t > c.fp ? K.green : K.teal} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land]} amp={18}>
      <P x={960} y={220} c><DateCard t={t} v={2019} from={2016} a={.1} b={c.y + .5} c={K.teal} s={190}/></P>
      <P x={500} y={590} c fx={pop(t, .3, .3)}><Chip c={K.teal} strike={eo(seg(t, c.fp - .1, c.fp + .3))} s={40}>NON-PROFIT</Chip></P>
      <P x={500} y={740} c fx={pop(t, c.fp, .3)}><Chip c={K.green} icon="trending-up" s={40}>FOR-PROFIT ARM</Chip></P>
      <P x={1290} y={520} c fx={pop(t, c.bn - .25, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Mask name="microsoft" size={66} c={K.ivory}/><Tx s={60} w={800} ls={0}>Microsoft</Tx></div></P>
      <P x={1290} y={720} c><Money t={t} at={c.bn} land={land} to={1} unit="BILLION" s={230} c={K.green} g={K.green}/></P>
    </Cam><Flash t={t} at={land} color={K.green} max={.3}/></Stage>; };

const Race = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.1}>
  <Cam t={t} dur={dur} from={1} to={1.08}>
    <Net t={t} at={.1} cx={380} cy={470} r={90} n={10} seed="r1" c={K.teal} grow={.5}/>
    <Net t={t} at={c.bigger - .1} cx={860} cy={470} r={170} n={28} seed="r2" c={K.teal} grow={.6}/>
    <Net t={t} at={c.faster - .1} cx={1480} cy={470} r={270} n={70} seed="r3" c="#c8fff2" bright={.9} grow={.6}/>
  </Cam>
  <Say t={t} at={c.on} y={910} s={120}>the <A c={K.red}>race</A> was on</Say>
</Stage>;

const Walkout = ({t, dur, c}) => <AbsoluteFill>
  <Bg t={t} dur={dur} src={ill('walkout_23')} b={.95} sat={1} from={1.14} to={1.02}/>
  <Overlay name="OV_dust_mixkit_1" opacity={.5} from={3}/>
  <P x={150} y={110}><Tag t={t} at={.2} c={K.clay} s={38}>END OF 2020</Tag></P>
  <Say t={t} at={c.walk} y={900} s={140} glow={K.clayD}>they <A>walk out</A></Say>
  <Annot t={t} at={c.best + .2} text="with some of OpenAI's best" tx={1120} ty={180} x={1400} y={270} ax={1290} ay={470} s={56}/>
</AbsoluteFill>;

const Reason = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .015})`}}>
  <div style={rise(t, .1, .4, 16)}><Tx s={34} w={700} ls={14} c={K.grey}>THE OFFICIAL REASON</Tx></div>
  <div style={{marginTop: 44, height: 130}}><Typed t={t} at={c.dd} text="“directional differences”" dur={.9} s={118} font="Fraunces" w={500} it cursor={null}/></div>
</Center></AbsoluteFill>;

const Founders = ({t, dur, c}) => { const n = clamp(Math.floor((t - c.seven) / .16) + 1, 0, 7);
  return <AbsoluteFill style={{background: K.bg}}>
    <Bg t={t} dur={dur} src={ill('startup_23')} b={.6} sat={.9} op={1 - .6 * seg(t, c.seven - .4, c.seven + .2)}/>
    <P x={960} y={230} c><DateCard t={t} top="JANUARY" v={2021} from={2020} a={.1} b={c.jan + .9} s={180}/></P>
    <P x={960} y={440} c><Tag t={t} at={c.pan} c={K.grey} s={30}>IN THE MIDDLE OF A PANDEMIC</Tag></P>
    <SilRow t={t} at={c.seven} n={7} c={K.clay} h={400}/>
    {t > c.seven && <P x={960} y={580} c fx={pop(t, c.seven, .25)}><Tx s={96} w={900} glow={K.clayD}><A>{n}</A> co-founders</Tx></P>}
  </AbsoluteFill>; };

const Name = ({t, dur, c}) => { const a = -.7 + t * .12;
  return <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at 50% 38%, ${hexA(K.clayD, .2)}, transparent 70%)`}}/>
    <AbsoluteFill style={{top: -110, filter: `drop-shadow(0 0 26px ${hexA(K.clay, .5)})`}}><Logo3D name="anthropic" cam={[Math.sin(a) * 58, 3, Math.cos(a) * 58]} look={[0, -2, 0]} pos={[0, 1.5, 0]} scale={.6} color="#f1e8da" metal={.7} rough={.28} glow={1} l3="#ff7a3a" depth={2.2}/></AbsoluteFill>
    <Overlay name="OV_particles_pexels_2" opacity={.5} from={3}/>
    <P x={960} y={730} c fx={pop(t, c.anth, .4, 1.2)}><Tx s={130} w={900} ls={22} glow={K.clayD} style={{marginRight: -22}}>ANTHROPIC</Tx></P>
    <P x={960} y={900} c fx={rise(t, c.greek, .4, 20)}><div style={{display: 'flex', alignItems: 'baseline', gap: 34}}><Tx s={76} w={500} font="Fraunces" it c={K.clay} ls={0}>ánthropos</Tx><Tx s={36} w={700} ls={6} c={K.grey}>GREEK FOR “HUMAN”</Tx></div></P>
  </AbsoluteFill>; };

const Contra = ({t, dur, c}) => <Stage t={t} tint={t > c.build ? K.clayD : K.red} k={.13}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.build]} amp={14}>
    <P x={960} y={160} c fx={pop(t, c.contra, .3)}><Tx s={50} w={700} ls={14} c={K.grey}>ALMOST A CONTRADICTION</Tx></P>
    <P x={500} y={560} c fx={pop(t, c.danger - .6, .3)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}><GIcon name="triangle-alert" size={230} c={K.red}/><Tx s={74} w={900} c={K.red} glow={K.red}>AI is dangerous</Tx></div></P>
    <P x={960} y={520} c fx={pop(t, c.build - .15, .2)}><Tx s={130} w={900} c={K.grey}>→</Tx></P>
    <P x={1420} y={560} c fx={pop(t, c.build, .3)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}><GIcon name="cpu" size={230} c={K.clay}/><Tx s={74} w={900} c={K.clay} glow={K.clayD}>build it anyway</Tx></div></P>
  </Cam><Flash t={t} at={c.build} color={K.clay} max={.25}/></Stage>;

const Logic = ({t, dur, c}) => { const run = (v, o) => clamp(.08 + o + (t / dur) * v); const j = eo(seg(t, c.safety, c.frontier + .2)); const lead = run(.62, .16);
  return <Stage t={t} tint={K.clayD} k={.12}>
    <P x={960} y={210} c fx={pop(t, c.coming - .4, .3)}><Tx s={84} w={900}>powerful AI is <A c={K.teal}>coming</A></Tx></P>
    <Track t={t} y={570} label="POWERFUL AI" labelAt={.4} runners={[{c: '#8a8076', s: 46, pos: run(.55, .1), dy: -90}, {c: K.teal, s: 54, pos: lead, name: 'THE LABS'}, {c: '#8a8076', s: 46, pos: run(.5, .05), dy: 90},
      {c: K.clay, icon: 'claude', s: 120, pos: lerp(run(.4, -.04), lead + .09, j), dy: 190 * (1 - j), name: j > .9 ? 'SAFETY FIRST' : undefined, v: .3 + j}]}/>
    <Say t={t} at={c.frontier} y={900} s={104}>at the <A>frontier</A></Say>
  </Stage>; };

const Built = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.1}>
  <Cam t={t} dur={dur} from={1.05} to={1.13}><Center style={{paddingBottom: 120}}>
    <div style={{position: 'relative', opacity: seg(t, .1, .5)}}><GIcon name="building-2" size={430} c={hexA(K.ivory, .9)} g={.4}/>
      <div style={{position: 'absolute', left: '50%', top: '58%', transform: 'translate(-50%,-50%)', opacity: seg(t, c.fear, c.fear + .3)}}><GIcon name="triangle-alert" size={130} c={K.red} g={1 + .6 * Math.sin(t * 6)}/></div></div>
  </Center></Cam>
  <Say t={t} at={c.co} y={920} s={96}>built into the <A>company</A></Say></Stage>;

const Pbc = ({t, dur, c}) => { const sw = c.mission - .7; const tilt = lerp(0, -9, eo(seg(t, c.mission, c.mission + .5))) + lerp(0, 5, eo(seg(t, c.money, c.money + .6)));
  return <Stage t={t} tint={K.clayD} k={.13}>
    {t < sw + .5 && <AbsoluteFill style={{opacity: 1 - seg(t, sw, sw + .45)}}><Cam t={t} dur={sw + .5} from={1} to={1.08} hits={[c.pbc + .35]} amp={22}><Center style={{perspective: 1800}}>
      <Paper t={t} title="CERTIFICATE OF INCORPORATION" date="DELAWARE · 2021" name="Anthropic, PBC" rows={[90, 76, 84]} stamp="PUBLIC BENEFIT CORPORATION" stampAt={c.pbc + .35} sc={K.clayD}/></Center></Cam></AbsoluteFill>}
    {t > sw && <AbsoluteFill style={{opacity: seg(t, sw, sw + .5)}}>
      <P x={960} y={150} c><Tag t={t} at={sw + .2} c={K.grey} s={34}>A PUBLIC BENEFIT CORPORATION</Tag></P>
      <Balance t={t} deg={tilt} y={330} w={1150} left={<Chip c={K.clay} s={54} icon="shield-check">THE MISSION</Chip>} right={<Chip c={K.green} s={54} icon="circle-dollar-sign">THE MONEY</Chip>}/>
      <P x={960} y={940} c fx={rise(t, c.money + .5, .4, 18)}><Tx s={44} w={700} ls={4} c={K.grey}>its directors may weigh both</Tx></P></AbsoluteFill>}
  </Stage>; };

const Trust = ({t, dur, c, over}) => { const T = k => over ? -9 : c[k]; const maj = eo(seg(t, T('maj'), T('maj') + .5)); const cut = over ? eo(seg(t, c.over, c.over + .25)) : 0; const sx = over ? -190 * eo(seg(t, 0, .6)) : 0;
  return <Stage t={t} tint={cut > 0 ? K.red : K.clayD} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.04} hits={over ? [c.over] : []} amp={16}>
      <AbsoluteFill style={{transform: `translateX(${sx}px)`}}>
        <Line x1={960} y1={300} x2={960} y2={580} k={eo(seg(t, T('maj') - .4, T('maj') + .1))} c={K.clay} w={4}/>
        <Node x={960} y={200} w={720} c={K.clay} fx={pop(t, T('trust'), .35)} icon="shield" s={42}>LONG-TERM BENEFIT TRUST</Node>
        <P x={590} y={400} c fx={pop(t, T('out'), .3)}><Chip c={K.ivory} s={28} icon="users">A FEW OUTSIDERS</Chip></P>
        <P x={1330} y={400} c fx={pop(t, T('stake'), .3)}><Chip c={K.ivory} s={28} icon="ban">NO FINANCIAL STAKE</Chip></P>
        {[0, 1, 2, 3, 4].map(i => { const on = i < 3 && maj > 0; return <P key={i} x={660 + i * 150} y={660} c fx={pop(t, T('maj') - .5 + i * .06, .25)}>
          <div style={{width: 112, height: 112, borderRadius: '50%', border: `3px solid ${on ? K.clay : '#5a5048'}`, background: on ? hexA(K.clay, .2) : '#12100e', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? `0 0 ${34 * maj}px ${K.clay}` : 'none'}}><Mask name="user" size={60} c={on ? '#fff' : '#8d8378'}/></div></P>; })}
        <P x={960} y={790} c fx={rise(t, T('maj') + .2, .4, 16)}><Tx s={32} w={800} ls={5} c={K.clay}>THE BOARD · MAJORITY PICKED BY THE TRUST</Tx></P>
      </AbsoluteFill>
      {over && <>
        <Line x1={1140} y1={660} x2={1410} y2={660} k={eo(seg(t, .5, 1))} c={K.green} cut={cut * .5}/>
        <Node x={1620} y={660} w={380} c={cut > 0 ? '#6b6258' : K.green} fx={pop(t, .4, .3)} icon="circle-dollar-sign" s={32}>SHAREHOLDERS</Node>
        {cut > 0 && <P x={1290} y={660} c fx={pop(t, c.over, .15, 2)}><GIcon name="x" size={120} c={K.red}/></P>}
      </>}
    </Cam>
    {over && <Say t={t} at={c.over + .25} y={960} s={80}>could <A c={K.red}>overrule</A> its own shareholders</Say>}
    {over && <Flash t={t} at={c.over} color={K.red} max={.3}/>}
  </Stage>; };

const SeriesA = ({t, dur, c}) => { const land = c.m + 1.9;
  return <AbsoluteFill style={{background: K.bg}}>
    <Bg t={t} dur={dur} src={ill('handshake_23')} b={.5} sat={.8} op={.4}/>
    <Stage t={t} tint={K.green} k={.1} bg="transparent" dustOp={.4}>
      <Cam t={t} dur={dur} from={1} to={1.06} hits={[land]} amp={24}>
        <P x={960} y={170} c><Tag t={t} at={c.may} c={K.grey} s={38}>MAY 2021 · THE FIRST BIG ROUND</Tag></P>
        <Center style={{paddingBottom: 70}}><Money t={t} at={c.m} land={land} to={124} unit="MILLION" s={290} c={K.green} g={K.green}/></Center>
        <Annot t={t} at={c.jaan} text="led by Jaan Tallinn" tx={1020} ty={740} s={72} rot={-3}/>
        <P x={1030} y={870} fx={rise(t, c.skype, .4, 16)}><Tx s={36} w={700} ls={6} c={K.green}>CO-FOUNDER OF SKYPE</Tx></P>
      </Cam></Stage><Flash t={t} at={land} color={K.green} max={.35}/></AbsoluteFill>; };

const Hook1 = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}>
  <Bg t={t} dur={dur} vid="V07_pexels_2" b={.4} sat={.6} blur={7} op={seg(t, c.some - .3, c.some + .8) * .8}/>
  <Center style={{paddingBottom: 90}}><div style={pop(t, c.some, .4, 1.4)}><Tx s={430} w={900} c={AMB} glow={AMB}>?</Tx></div></Center>
  <Say t={t} at={c.nobody} y={940} s={80}>somewhere <A c={AMB}>nobody</A> expected</Say>
</AbsoluteFill>;

export const P1 = {bio: Bio, join16: Join16, change19: Change19, race: Race, walkout: Walkout, reason: Reason, founders: Founders, name: Name, contra: Contra, logic: Logic, built: Built, pbc: Pbc, trust: Trust, seriesA: SeriesA, hook1: Hook1};
