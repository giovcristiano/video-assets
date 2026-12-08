import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Paper, Node, Line, Balance, Say, A, Bars, Calendar, Term, Dots, Stamp} from './h1kit.jsx';

// ---------------------------------------------------------------- Part 7: The Standoff
const Contract = ({t, dur, c}) => { const land = c.m + 1.1;
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('pentagon_23')} b={.6} sat={.8} wash={K.blue} washA={.2}/>
    <P x={960} y={150} c><Tag t={t} at={c.jul} c={K.ivory} s={40}>JULY 2025</Tag></P>
    <P x={960} y={290} c fx={pop(t, c.signs, .3)}><Chip c={K.blue} s={46} icon="file-signature">A CONTRACT WITH THE PENTAGON</Chip></P>
    <Center style={{paddingTop: 150}}><Money t={t} at={c.m - .1} land={land} to={200} unit="MILLION" s={290} c={K.green} g={K.green} small={<Tx s={36} w={700} ls={6} c={K.ivory}>WORTH UP TO</Tx>}/></Center>
    <Flash t={t} at={land} color={K.green} max={.3}/></AbsoluteFill>; };

const Cleared = ({t, dur, c}) => <Stage t={t} tint={K.blue} k={.14}>
  <Cam t={t} dur={dur} from={1} to={1.07} hits={[c.cleared]} amp={22}>
    <Net t={t} at={.1} cx={960} cy={520} r={640} n={70} seed="cls" c={K.blue} bright={.45} grow={1.6}/>
    <P x={960} y={470} c fx={pop(t, .2, .35)}><div style={{width: 250, height: 250, borderRadius: '50%', background: '#0b0f16', border: `3px solid ${K.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 80px ${hexA(K.blue, .5)}`}}><Mask name="claude" size={150} c={K.clay}/></div></P>
    <P x={960} y={160} c><Tag t={t} at={c.first} c={K.ivory} s={38}>THE FIRST AI COMPANY</Tag></P>
    <P x={960} y={740} c rot={-5} fx={pop(t, c.cleared, .14, 2.6)}><Stamp c={K.blue} s={130} rot={0}>CLEARED</Stamp></P>
    <P x={960} y={950} c fx={pop(t, c.cls, .3)}><Chip c={K.blue} s={40} icon="lock-keyhole">AMERICA'S CLASSIFIED MILITARY NETWORKS</Chip></P>
  </Cam><Flash t={t} at={c.cleared} color={K.blue} max={.3}/></Stage>;

const Maduro = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="S_soldier_pexels_1" b={.45} sat={.5} wash={K.blue} washA={.35}/>
  <Say t={t} at={c.used} y={300} s={150} glow={K.clayD}>Claude gets <A>used</A></Say>
  <P x={960} y={520} c fx={pop(t, c.reports, .3)}><Chip c={K.ivory} s={38} icon="newspaper">EARLY 2026 · ACCORDING TO NEWS REPORTS</Chip></P>
  <P x={960} y={720} c fx={pop(t, c.op, .35)}><Tx s={62} w={800} style={{textAlign: 'center', lineHeight: 1.2}}>it played a part in the U.S. operation<br/>that captured <A c={K.blue}>Venezuela's Nicolás Maduro</A></Tx></P></AbsoluteFill>;

const FinePrint = ({t, dur, c}) => { const mx = lerp(-260, 240, eo(seg(t, c.fine - .2, dur)));
  return <Stage t={t} tint={AMB} k={.11}>
    <Cam t={t} dur={dur} from={1} to={1.08}>
      <P x={300} y={520} c><div style={{opacity: seg(t, c.behind, c.behind + .4)}}><GIcon name="claude" size={210} c={K.clay} g={.7}/></div></P>
      <P x={1620} y={520} c><div style={{opacity: seg(t, c.behind + .2, c.behind + .6)}}><GIcon name="landmark" size={210} c={K.blue} g={.7}/></div></P>
      <P x={960} y={540} c style={{perspective: 1800}}><Paper t={t} w={760} h={640} title="CONTRACT" date="TERMS OF USE" rows={[90, 84, 92, 70, 88, 76, 82]} rot={2}/></P>
      <P x={960 + mx} y={640} c><div style={{opacity: seg(t, c.fine - .3, c.fine)}}><GIcon name="search" size={230} c={AMB} g={.8}/></div></P>
      <Say t={t} at={c.fine} y={970} s={80}>fighting over the <A c={AMB}>fine print</A></Say>
    </Cam></Stage>; };

const Lawful = ({t, dur, c}) => <Stage t={t} tint={K.blue} k={.15}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.any]} amp={20}>
    <P x={960} y={220} c fx={pop(t, c.pent, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 24}}><Mask name="landmark" size={80} c={K.blue}/><Tx s={44} w={800} ls={8} c={K.blue}>THE PENTAGON WANTS</Tx></div></P>
    <Say t={t} at={c.any} y={520} s={170} glow={K.blue}>any <A c={K.blue}>lawful</A> purpose</Say>
    <P x={960} y={760} c><Tag t={t} at={c.any + .5} c={K.grey} s={32}>NO EXTRA LIMITS FROM THE COMPANY THAT BUILT IT</Tag></P>
  </Cam><Flash t={t} at={c.any} color={K.blue} max={.25}/></Stage>;

const Exceptions = ({t, dur, c}) => { const Half = ({left, src, at, icon, a, b, sub, subAt}) => <div style={{position: 'absolute', left: left ? 0 : 960, top: 0, width: 960, height: 1080, overflow: 'hidden', opacity: seg(t, at - .15, at + .25)}}>
    <Img src={staticFile(src)} style={{position: 'absolute', left: -200, top: 0, width: 1360, height: 1080, objectFit: 'cover', filter: 'brightness(.5) saturate(.7)', transform: `scale(${1.05 + t * .006})`}}/>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(6,4,3,.2), rgba(6,4,3,.85))'}}/>
    <P x={480} y={360} c fx={pop(t, at, .25, 1.8)}><GIcon name="ban" size={240} c={K.red} g={.8}/></P>
    <P x={480} y={360} c><div style={{opacity: seg(t, at, at + .3)}}><Mask name={icon} size={110} c={K.ivory}/></div></P>
    <P x={480} y={600} c fx={pop(t, at + .1, .3)}><Tx s={38} w={800} ls={8} c={K.red}>{a}</Tx></P>
    <P x={480} y={720} c fx={pop(t, at + .25, .3)}><Tx s={66} w={900} style={{textAlign: 'center', lineHeight: 1.1}}>{b}</Tx></P>
    {sub && <P x={480} y={910} c fx={rise(t, subAt, .4, 18)}><div style={{width: 800, textAlign: 'center'}}><Tx s={27} w={700} ls={5} style={{lineHeight: 1.45}}>{sub}</Tx></div></P>}</div>;
  return <AbsoluteFill style={{background: K.bg}}>
    <Half left src={ill('cameras_23')} at={c.surv} icon="scan-eye" a="EXCEPTION ONE" b={<>no mass surveillance<br/>of Americans</>}/>
    <Half src={ill('drones_11')} at={c.auto} icon="crosshair" a="EXCEPTION TWO" b={<>no fully autonomous<br/>weapons</>} sub={<>MACHINES THAT DECIDE TO KILL<br/>WITH NO HUMAN INVOLVED</>} subAt={c.kill}/>
    <div style={{...abs(957, 0), width: 6, height: 1080 * eo5(seg(t, c.surv - .3, c.surv + .3)), background: K.red, boxShadow: `0 0 30px ${K.red}`}}/>
    <P x={960} y={100} c fx={pop(t, c.two, .3)}><Chip c={K.clay} s={42} icon="claude" style={{background: 'rgba(6,4,3,.8)'}}>ANTHROPIC INSISTS ON TWO EXCEPTIONS</Chip></P></AbsoluteFill>; };

const Reliable = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.13}>
  <Cam t={t} dur={dur} from={1} to={1.06}>
    <P x={960} y={200} c><Tag t={t} at={c.arg} c={K.clay} s={36}>ANTHROPIC'S ARGUMENT</Tag></P>
    <P x={960} y={420} c fx={pop(t, c.arg + .2, .3)}><GIcon name="gauge" size={230} c={K.clay} g={.7}/></P>
    <Say t={t} at={c.rel} y={700} s={94}>today's AI isn't <A>reliable enough</A></Say></Cam></Stage>;

const PentSide = ({t, dur, c}) => { const sw = seg(t, c.who - .35, c.who); const Row = ({y, at, a, chip, cat}) => <P x={960} y={y} c fx={pop(t, at, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 36, whiteSpace: 'nowrap'}}>
    <Tx s={50} w={700}>{a}</Tx><div style={pop(t, cat, .2, 1.6)}><Chip c={K.blue} s={40}>{chip}</Chip></div></div></P>;
  return <Stage t={t} tint={K.blue} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.who]} amp={22}>
      <P x={960} y={150} c fx={pop(t, c.says, .3)}><Chip c={K.blue} s={42} icon="landmark">THE PENTAGON'S POSITION</Chip></P>
      <div style={{opacity: 1 - sw}}>
        <Row y={400} at={c.says + .6} a="mass surveillance of Americans" chip="ALREADY ILLEGAL" cat={c.illegal}/>
        <Row y={580} at={c.noint - 1.2} a="weapons with no human involved" chip="NO INTEREST" cat={c.noint}/></div>
      <Say t={t} at={c.who} y={420} s={170} glow={K.blue}>who <A c={K.blue}>decides?</A></Say>
      <P x={960} y={700} c fx={pop(t, c.priv, .3)}><Tx s={56} w={700} style={{textAlign: 'center', lineHeight: 1.25}}>a private contractor doesn't get to<br/><span style={{opacity: seg(t, c.rules, c.rules + .25)}}>set the rules for the <A c={K.blue}>U.S. military</A></span></Tx></P>
    </Cam><Flash t={t} at={c.who} color={K.blue} max={.25}/></Stage>; };

const Ultimatum = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.ult]} amp={26}>
    <Person src="a/cutc/hegseth.png" h={920} x="17%" rim={K.blue} bright={.8} style={rise(t, c.heg - .3, .6, 140)}/>
    <Person src="a/cutc/dario.png" h={900} x="84%" rim={K.clay} bright={.8} style={rise(t, c.dario - .3, .6, 140)}/>
    <Calendar t={t} at={.1} month="FEBRUARY 2026" days={28} first={0} marks={[{d: 24, at: c.tue + .4, c: K.red}]} x={960} y={470} cell={92}/>
    <P x={390} y={1000} c><Tag t={t} at={c.heg} c={K.blue} s={23}>PETE HEGSETH · DEFENSE SECRETARY</Tag></P>
    <P x={1560} y={1000} c><Tag t={t} at={c.dario} c={K.clay} s={23}>DARIO AMODEI</Tag></P>
    <P x={960} y={860} c rot={-5} fx={pop(t, c.ult, .14, 2.6)}><Stamp c={K.red} s={120} rot={0}>ULTIMATUM</Stamp></P>
  </Cam><Flash t={t} at={c.ult} color={K.red} max={.4}/></Stage>;

const Deadline = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="S_clock_pexels_1" b={.4} sat={.4} wash={K.red} washA={.45}/>
  <P x={960} y={150} c><Tag t={t} at={c.drop} c={K.ivory} s={38}>DROP THE RESTRICTIONS BY</Tag></P>
  <Say t={t} at={c.time} y={380} s={280} glow={K.red} d={.25}>5:01 <span style={{fontSize: '.45em'}}>PM</span></Say>
  <P x={960} y={590} c fx={pop(t, c.time + .9, .3)}><Tx s={70} w={900} ls={16} c={K.red}>FRIDAY</Tx></P>
  <P x={960} y={770} c fx={pop(t, c.lose, .3)}><Chip c={K.red} s={40} icon="file-x" style={{background: 'rgba(6,4,3,.8)'}}>OR LOSE THE CONTRACT</Chip></P>
  <P x={960} y={900} c fx={pop(t, c.risk, .3)}><Chip c={K.red} s={40} icon="triangle-alert" style={{background: 'rgba(6,4,3,.8)'}}>AND BE LABELED A NATIONAL SECURITY RISK</Chip></P>
  <Flash t={t} at={c.time} color={K.red} max={.35}/></AbsoluteFill>;

const Conscience = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.14} cx={28}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.cannot]} amp={22}>
    <Person src="a/cutc/dario2.png" h={980} x="23%" rim={K.clay} bright={.82}/>
    <P x={1400} y={200} c><Tag t={t} at={c.thu} c={K.ivory} s={30}>THURSDAY · HIS ANSWER, IN PUBLIC</Tag></P>
    <P x={1400} y={540} c fx={pop(t, c.cannot, .3)}><Tx s={100} w={900} style={{textAlign: 'center', lineHeight: 1.12}}>cannot<br/>in <A>good conscience</A><br/>agree</Tx></P>
  </Cam><Flash t={t} at={c.cannot} color={K.clay} max={.25}/></Stage>;

const Friday = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .03})`}}>
  <div style={pop(t, c.fri, .2, 1.5)}><Tx s={300} w={900} c={K.red} glow={K.red}>FRIDAY</Tx></div>
  <div style={{marginTop: 30, ...rise(t, c.fri + .5, .4, 20)}}><Tx s={36} w={700} ls={10} c={K.ivory}>FEBRUARY 27, 2026</Tx></div></Center></AbsoluteFill>;

const Order = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('president_23')} b={.6} sat={.8} wash={K.red} washA={.25}/>
  <P x={960} y={140} c fx={pop(t, c.pres, .3)}><Chip c={K.ivory} s={42} icon="landmark" style={{background: 'rgba(6,4,3,.75)'}}>THE PRESIDENT ORDERS</Chip></P>
  <P x={960} y={320} c fx={pop(t, c.every, .3)}><Tx s={64} w={800} ls={6}>EVERY FEDERAL AGENCY</Tx></P>
  <Say t={t} at={c.stop} y={540} s={140} glow={K.red}><A c={K.red}>stop</A> using Anthropic</Say>
  <P x={960} y={800} c fx={pop(t, c.six, .3)}><Chip c={AMB} s={44} icon="hourglass" style={{background: 'rgba(6,4,3,.75)'}}>SIX MONTHS TO PHASE IT OUT</Chip></P>
  <Flash t={t} at={c.stop} color={K.red} max={.35}/></AbsoluteFill>;

const Scr = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.15} cx={72}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.scr]} amp={28}>
    <Person src="a/cutc/hegseth.png" h={960} x="78%" rim={K.red} bright={.75}/>
    <P x={640} y={200} c><Tag t={t} at={c.heg} c={K.ivory} s={27}>THE DEFENSE SECRETARY DECLARES ANTHROPIC A</Tag></P>
    <P x={640} y={480} c rot={-5} fx={pop(t, c.scr, .14, 2.6)}><div style={{textAlign: 'center'}}><Stamp c={K.red} s={116} rot={0}>SUPPLY CHAIN<br/>RISK</Stamp></div></P>
    <P x={640} y={860} c fx={pop(t, c.final, .3)}><Chip c={K.red} s={46} icon="lock">THE DECISION IS FINAL</Chip></P>
  </Cam><Flash t={t} at={c.scr} color={K.red} max={.45}/></Stage>;

const Oai = ({t, dur, c}) => <Stage t={t} tint={K.teal} k={.14} cx={28}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.oai]} amp={22}>
    <Person src="a/cutc/altman.png" h={940} x="22%" rim={K.teal} bright={.8} style={rise(t, c.oai - .4, .6, 140)}/>
    <P x={1250} y={170} c><Tag t={t} at={c.hours} c={K.ivory} s={40}>WITHIN HOURS</Tag></P>
    <P x={1250} y={400} c fx={pop(t, c.oai, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 30}}><GIcon name="openai" size={170} c={K.teal} g={.7}/><Tx s={110} w={900}>OpenAI</Tx></div></P>
    <P x={1250} y={620} c fx={pop(t, c.oai + .5, .3)}><Tx s={70} w={800}>announces <A c={K.teal}>its own deal</A></Tx></P>
    <P x={1250} y={840} c fx={pop(t, c.cls, .3)}><Chip c={K.teal} s={38} icon="lock-keyhole">ON THE PENTAGON'S CLASSIFIED NETWORKS</Chip></P>
  </Cam><Flash t={t} at={c.oai} color={K.teal} max={.25}/></Stage>;

const Strange = ({t, dur, c}) => { const k = eo(seg(t, c.strange - .5, c.strange - .1));
  return <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .014})`}}>
    <div style={{position: 'relative', opacity: lerp(1, .3, k), ...pop(t, c.end, .3)}}><Tx s={96} w={800}>the end of the story</Tx>
      <div style={{position: 'absolute', left: '-2%', top: '52%', width: `${104 * k}%`, height: 8, background: K.red}}/></div>
    <div style={{marginTop: 70, ...pop(t, c.strange, .25, 1.5)}}><Tx s={130} w={900}>something <A c={K.clay}>strange</A></Tx></div></Center></AbsoluteFill>; };

const AppStore = ({t, dur, c}) => { const up = eo5(seg(t, c.one - .9, c.one)); const rows = ['', '', '', ''];
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('phones_23')} b={.5} sat={.8} wash={K.clayD} washA={.2}/>
    <P x={960} y={130} c fx={pop(t, c.cancel, .3)}><Chip c={K.ivory} s={44} icon="megaphone" style={{background: 'rgba(6,4,3,.8)'}}>A "CANCEL CHATGPT" CAMPAIGN SPREADS ONLINE</Chip></P>
    <div style={{...abs(560, 270), width: 800, opacity: seg(t, c.one - 1.3, c.one - .9)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20}}><Mask name="apple" size={44} c={K.ivory}/><Tx s={32} w={700} ls={6}>APP STORE · TOP FREE APPS</Tx></div>
      {[0, 1, 2, 3].map(i => { const me = i === 0; return <div key={i} style={{height: 120, marginBottom: 18, borderRadius: 20, border: `2px solid ${me ? K.clay : '#3a322b'}`, background: me ? '#1d120d' : 'rgba(14,12,11,.88)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px',
        transform: me ? `translateY(${(1 - up) * 414}px) scale(${lerp(1, 1.06, up)})` : `translateY(${i <= 3 && i > 0 ? (1 - up) * -138 : 0}px)`, boxShadow: me ? `0 0 ${60 * up}px ${hexA(K.clay, .6)}` : 'none', position: 'relative', zIndex: me ? 2 : 1}}>
        <Tx s={62} w={900} c={me ? K.clay : '#6b6258'}>{me ? (up > .95 ? 1 : 4) : (up > .95 ? i + 1 : i)}</Tx>
        {me ? <><Mask name="claude" size={70} c={K.clay}/><Tx s={60} w={600} font="Fraunces">Claude</Tx></> : <><div style={{width: 70, height: 70, borderRadius: 16, background: '#3a322b'}}/><div style={{height: 20, width: [0, 300, 380, 250][i], borderRadius: 10, background: '#3a322b'}}/></>}</div>; })}</div>
    <Say t={t} at={c.one} y={950} s={110} glow={K.clayD}><A>#1</A> on the App Store</Say>
    <Flash t={t} at={c.one} color={K.clay} max={.35}/></AbsoluteFill>; };

const Signups = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.13}>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.quad + .8]} amp={22}>
    <P x={960} y={110} c><Tag t={t} at={c.says} c={K.grey} s={34}>DAILY SIGN-UPS · ACCORDING TO ANTHROPIC</Tag></P>
    <Bars t={t} x={1250} base={900} maxH={560} w={260} gap={160} items={[{label: 'START OF 2026', v: 1, at: c.says + .5, c: K.grey, text: '1×'}, {label: 'AFTER THE BAN', v: 4, at: c.quad, c: K.clay, text: '4×'}]}/>
    <P x={440} y={470} c fx={pop(t, c.quad + .8, .3)}><Tx s={300} w={900} glow={K.clayD}>4<A>×</A></Tx></P>
    <P x={440} y={680} c><Tag t={t} at={c.quad + 1} c={K.ivory} s={34}>QUADRUPLED</Tag></P>
  </Cam><Flash t={t} at={c.quad + .8} color={K.clay} max={.3}/></Stage>;

const Advert = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .014})`}}>
  <div style={pop(t, c.banned, .3)}><Tx s={78} w={600}>getting <A c={K.red}>banned</A> by the government</Tx></div>
  <div style={{marginTop: 50, ...pop(t, c.best, .25, 1.4)}}><Tx s={84} w={900}>the best <A>advertisement</A> it ever had</Tx></div></Center></AbsoluteFill>;

const Iran = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="V13_pexels_1" b={.45} sat={.5} wash={K.red} washA={.35}/>
  <P x={960} y={130} c fx={pop(t, c.guard, .3)}><Chip c={K.ivory} s={40} icon="newspaper" style={{background: 'rgba(6,4,3,.75)'}}>DAYS LATER · THE GUARDIAN REPORTS</Chip></P>
  <Say t={t} at={c.still} y={380} s={96} glow={K.red}>the military is <A c={K.red}>still using</A> Claude</Say>
  <P x={960} y={580} c fx={pop(t, c.iran, .3)}><Tx s={58} w={800} ls={6}>IN ITS STRIKES ON IRAN</Tx></P>
  <P x={960} y={850} c fx={pop(t, c.under, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '24px 40px', borderRadius: 18, background: 'rgba(6,4,3,.8)', border: `2px solid ${hexA(AMB, .7)}`}}>
    <Mask name="hourglass" size={80} c={AMB}/><div><Tx s={28} w={700} ls={4} c={AMB}>UNDER THE SIX-MONTH PHASE-OUT</Tx><div style={{marginTop: 8, opacity: seg(t, c.wired, c.wired + .3)}}><Tx s={48} w={900}>still wired into the military's systems</Tx></div></div></div></P>
  <Flash t={t} at={c.still} color={K.red} max={.3}/></AbsoluteFill>;

// three lines share one layout: Anthropic sues, California blocks, Washington reverses
const Courts = ({t, dur, c, step = 0}) => { const C = k => c[k] ?? 99; const L = step >= 1, R = step >= 2; const lk = step === 0 ? eo5(seg(t, C('split'), C('split') + .5)) : 1;
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('scales_23')} b={.45} sat={.6} wash={R ? K.blue : L ? K.clayD : K.ivory} washA={.18}/>
    <div style={{...abs(957, step ? 100 : 620 - 190 * lk), width: 6, height: step ? 880 : 380 * lk, background: K.ivory, boxShadow: '0 0 24px rgba(255,255,255,.7)'}}/>
    {step === 1 && <P x={1440} y={500} c><Tx s={260} w={900} c="#2e2925">?</Tx></P>}
    {step === 0 && <><Say t={t} at={C('sues')} y={300} s={130} glow={K.clayD}><A>Anthropic</A> sues</Say>
      <P x={960} y={620} c fx={pop(t, C('sues') + .1, .3)}><div style={{opacity: 1 - seg(t, C('split') - .2, C('split') + .2)}}><GIcon name="gavel" size={230} c={K.ivory} g={.6}/></div></P>
      <P x={960} y={900} c fx={pop(t, C('split') + .3, .3)}><Chip c={K.ivory} s={44} icon="split" style={{background: 'rgba(6,4,3,.8)'}}>THE COURTS SPLIT</Chip></P></>}
    {L && <div style={{opacity: R ? .4 : 1}}>
      <P x={480} y={170} c><Tag t={t} at={step === 1 ? C('mar') : -1} c={K.ivory} s={26}>MARCH · FEDERAL JUDGE · CALIFORNIA</Tag></P>
      <P x={480} y={420} c rot={-5} fx={pop(t, step === 1 ? C('blocks') : -1, .14, 2.6)}><Stamp c={K.green} s={100} rot={0}>BAN BLOCKED</Stamp></P>
      <P x={480} y={680} c><Tag t={t} at={step === 1 ? C('classic') - .5 : -1} c={K.grey} s={26}>THE JUDGE WRITES THAT IT LOOKS LIKE</Tag></P>
      <P x={480} y={810} c fx={pop(t, step === 1 ? C('classic') : -1, .3)}><Tx s={56} w={900} style={{textAlign: 'center', lineHeight: 1.15}}>classic <A>First Amendment</A><br/>retaliation</Tx></P></div>}
    {R && <>
      <P x={1440} y={170} c><Tag t={t} at={C('sep')} c={K.ivory} s={25}>SEPTEMBER · APPEALS COURT · WASHINGTON</Tag></P>
      <P x={1440} y={400} c fx={pop(t, C('two'), .2, 1.8)}><div style={{display: 'flex', alignItems: 'center', gap: 34}}><Tx s={190} w={900} c={K.blue} glow={K.blue}>2–1</Tx>
        <div style={{display: 'flex', gap: 10}}>{[1, 1, 0].map((b, i) => <Mask key={i} name="user-round" size={74} c={b ? K.blue : '#6b6258'}/>)}</div></div></P>
      <P x={1440} y={590} c fx={pop(t, C('two') + .5, .3)}><Chip c={K.blue} s={42} icon="landmark" style={{background: 'rgba(6,4,3,.8)'}}>FOR THE PENTAGON</Chip></P>
      <P x={1440} y={810} c fx={pop(t, C('reason'), .3)}><Tx s={40} w={700} style={{textAlign: 'center', lineHeight: 1.3}}>it had reason to see Claude's<br/><A c={K.blue}>built-in limits</A> as a risk<br/>in military operations</Tx></P></>}
    {step === 1 && <Flash t={t} at={C('blocks')} color={K.green} max={.3}/>}{step === 2 && <Flash t={t} at={C('two')} color={K.blue} max={.3}/>}</AbsoluteFill>; };

const Stopped = ({t, dur, c}) => { const off = eo(seg(t, c.stopped, c.stopped + .6));
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('pentagon_11')} b={.5} sat={.6}/>
    <P x={960} y={150} c><Tag t={t} at={c.oct} c={K.ivory} s={40}>BY OCTOBER</Tag></P>
    <P x={960} y={440} c><div style={{opacity: lerp(1, .22, off), filter: `grayscale(${off})`}}><GIcon name="claude" size={300} c={K.clay} g={1 - off}/></div></P>
    <P x={960} y={440} c fx={pop(t, c.stopped, .2, 1.8)}><GIcon name="power-off" size={200} c={K.red} g={.8}/></P>
    <Say t={t} at={c.stopped + .2} y={800} s={78}>the Pentagon has <A c={K.red}>stopped</A> using Claude</Say></AbsoluteFill>; };

const Bigger = ({t, dur, c}) => { const g = eo(seg(t, c.bigger - .4, dur));
  return <Stage t={t} tint={K.clayD} k={.12 + g * .1}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <P x={960} y={160} c fx={pop(t, c.fight, .3)}><Chip c={K.ivory} s={40} icon="swords">THE FIGHT ISN'T OVER</Chip></P>
      <P x={960} y={520} c><div style={{transform: `scale(${lerp(.25, 1.25, g)})`, opacity: seg(t, c.bigger - .4, c.bigger)}}><GIcon name="claude" size={420} c={K.clay} g={.9}/></div></P>
      <P x={960} y={520} c><div style={{opacity: 1 - seg(t, c.bigger - .5, c.bigger), transform: `scale(${lerp(1, .7, g)})`}}><Chip c={K.grey} s={40} icon="file-signature">A GOVERNMENT CONTRACTOR</Chip></div></P>
      <Say t={t} at={c.bigger} y={930} s={100}>something <A>much bigger</A></Say>
    </Cam></Stage>; };

export const P7 = {contract: Contract, cleared: Cleared, maduro: Maduro, fineprint: FinePrint, lawful: Lawful, exceptions: Exceptions, reliable: Reliable, pentside: PentSide, ultimatum: Ultimatum, deadline: Deadline, conscience: Conscience, friday: Friday, order: Order, scr: Scr, oai: Oai, strange: Strange, appstore: AppStore, signups: Signups, advert: Advert, iran: Iran, courts: Courts, stopped: Stopped, bigger: Bigger};
