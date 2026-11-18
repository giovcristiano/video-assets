// v7: Part 6 (The Bill), rebuilt on real captures + clean diagrams. Scene keys are prefixed v6_.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, Clip, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, Reply, Sys, Avatar, Toast, Mid, Full, Row, Cal} from './v7kit.jsx';

const Chip = ({children, c = C7.text, bg = '#3a3833', s = 30, style}) => <div style={{background: bg, borderRadius: s * .5, padding: `${s * .3}px ${s * .75}px`, whiteSpace: 'nowrap', display: 'inline-flex', ...style}}><T7 s={s} c={c} w={540}>{children}</T7></div>;
const Card = ({w, h, children, style, hot}) => <div style={{width: w, height: h, background: C7.panel, borderRadius: 22, boxShadow: `0 40px 100px rgba(0,0,0,.6), 0 0 0 ${hot ? 3 : 1}px ${hot || 'rgba(255,255,255,.08)'}`, padding: '38px 44px', boxSizing: 'border-box', ...style}}>{children}</div>;

// millions of books (real footage)
const Feed = ({t, dur, c}) => <AbsoluteFill><Full vid="V12_pexels_2" t={t} dur={dur} from={1.04} to={1.16} dim={.25} vfrom={1}/></AbsoluteFill>;
// the lawsuit, as a case file
const Sued = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[6, -3]} z={[-80, 230]}><Mid>
  <Card w={1240} h={600}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, ...fadeIn(t, .15, .4)}}><Mask name="scale" size={60} c={C7.clay}/><T7 s={28} c={C7.sub}>U.S. District Court, Northern District of California · filed August 2024</T7></div>
    <div style={{marginTop: 30, ...fadeUp(t, c.sues - .5, .5, 20)}}><T7 s={96} f="SSerif" w={480} lh={1.05}>Bartz v. Anthropic</T7></div>
    <div style={{marginTop: 40, display: 'flex', gap: 60}}>
      <div style={fadeUp(t, c.sues, .4, 14)}><T7 s={25} c={C7.dim}>Brought by</T7><T7 s={38} style={{marginTop: 6}}>three authors, for a class of writers</T7></div></div>
    <div style={{marginTop: 34, ...fadeUp(t, c.perm - 1.6, .4, 14)}}><T7 s={25} c={C7.dim}>The claim</T7><T7 s={38} style={{marginTop: 6}}>Claude was built on their books <span style={{background: t >= c.perm ? `linear-gradient(transparent 60%, ${hexA(C7.clay, .55)} 60%)` : 'none'}}>without permission</span></T7></div>
  </Card></Mid></Cam3></Stage7>;

// the ruling that splits the case in two. step 0: the headline and the split; 1: fair use; 2: the pirated library goes to trial
const Ruling = ({t, dur, c, step}) => { const C = k => c[k] ?? 99; const sp = step === 0 ? eo(seg(t, C('split') - .1, C('split') + .7)) : 1; const fair = step === 1 ? t >= C('fair') : step > 1; const trial = step === 2 && t >= C('trial'); const dimL = step === 2 ? .55 : 1;
  return <Stage7 t={t} light={trial ? C7.red : C7.clay}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={step === 1 ? [4, 1] : step === 2 ? [1, -4] : [6, 4]} z={step === 0 ? [-240, -120] : step === 1 ? [-120, -40] : [-40, 60]}>
    <div style={{position: 'absolute', left: 310, top: 60, ...(step === 0 ? fadeUp(t, C('hands') - 1.4, .5, 40) : {})}}><Shot src="npr_ruling" iw={1568} ih={322} w={1300} t={t} cap="NPR · June 25, 2025" capAt={step === 0 ? C('hands') : -1}/></div>
    <div style={{...abs(960 - 6 - lerp(0, 640, sp), 440), opacity: (step === 0 ? seg(t, C('split') - .1, C('split') + .2) : 1) * dimL}}><Card w={640} h={470} hot={fair ? hexA(C7.green, .8) : null}>
      <Mask name="book-open" size={70} c={C7.sub}/><T7 s={44} f="SSerif" lh={1.2} style={{marginTop: 20}}>Training Claude on books it had bought</T7>
      <div style={{marginTop: 30, height: 60}}>{fair && <div style={{display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(t, step === 1 ? C('fair') : -1, .3, 12)}}><Mask name="circle-check" size={52} c={C7.green}/><T7 s={44} w={620} c={C7.green}>Fair use</T7></div>}</div>
      {step === 1 && <div style={{marginTop: 14, ...fadeIn(t, C('win'), .4)}}><T7 s={28} c={C7.sub}>a win for the whole AI industry</T7></div>}</Card></div>
    <div style={{...abs(960 + 6 + lerp(-640, 0, sp), 440), opacity: step === 0 ? seg(t, C('split') - .1, C('split') + .2) : step === 1 ? .55 : 1}}><Card w={640} h={470} hot={trial ? hexA(C7.red, .8) : null}>
      <Mask name="library-big" size={70} c={C7.sub}/><T7 s={44} f="SSerif" lh={1.2} style={{marginTop: 20}}>Downloading millions of pirated books to keep</T7>
      <div style={{marginTop: 30, height: 60}}>{trial && <div style={{display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(t, C('trial'), .3, 12)}}><Mask name="gavel" size={52} c={C7.red}/><T7 s={44} w={620} c={C7.red}>Goes to trial</T7></div>}</div>
      {step === 2 && <div style={{marginTop: 14, ...fadeIn(t, C('pir'), .4)}}><T7 s={28} c={C7.sub}>a permanent library, the court found</T7></div>}</Card></div>
  </Cam3></Stage7>; };

// what the filings showed: one continuous move past four stations
const ST = [['book-copy', 'Bought', 'millions of printed books'], ['scissors', 'Sliced', 'the spines cut off'], ['scan-line', 'Scanned', 'every page'], ['trash-2', 'Thrown away', 'the paper']];
const Scan = ({t, dur, c}) => { const at = [c.bought, c.sliced, c.scanned, c.thrown]; const stops = [[0, -200], [c.bought - .6, -200], [c.bought + .3, 0], [c.sliced - .4, 0], [c.sliced + .4, 760], [c.scanned - .4, 760], [c.scanned + .4, 1520], [c.thrown - .4, 1520], [c.thrown + .4, 2280], [dur, 2330]]; let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
  const px = lerp(stops[i][1], stops[i + 1][1], eio(seg(t, stops[i][0], stops[i + 1][0])));
  return <Stage7 t={t}><div style={{...abs(0, 110), width: 1920, ...fadeIn(t, c.filings, .4)}}><T7 s={30} c={C7.sub} style={{textAlign: 'center'}}>From the court filings</T7></div>
    {c.pan != null && <div style={{...abs(0, 862), width: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, ...fadeUp(t, c.pan - .3, .4, 16)}}><Chip s={38} c="#fff" bg={C7.clay}>Project Panama</Chip><T7 s={25} c={C7.dim}>the internal name, from filings unsealed in January 2026</T7></div>}
    <AbsoluteFill style={{perspective: 2200}}><AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `rotateY(${lerp(7, -4, t / dur)}deg) rotateX(3deg) translateX(${-px}px)`}}>
      {ST.map(([ic, a, b], k) => { const on = clamp(1 - Math.abs(px - k * 760) / 620); const lit = t >= at[k] - .2;
        return <div key={a} style={{position: 'absolute', left: 660 + k * 760, top: 250, width: 600, height: 560, opacity: lerp(.3, 1, on), transform: `translateZ(${lerp(-180, 0, on)}px)`}}>
          <Card w={600} h={560} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26}} hot={lit && on > .6 ? hexA(C7.clay, .7) : null}>
            <Mask name={ic} size={170} c={lit ? C7.clay : C7.dim}/><T7 s={74} f="SSerif" w={480} lh={1.05} style={{textAlign: 'center'}}>{a}</T7><T7 s={32} c={C7.sub} style={{textAlign: 'center'}}>{b}</T7></Card></div>; })}
    </AbsoluteFill></AbsoluteFill></Stage7>; };

// $1.5B
const Settle = ({t, dur, c}) => { const land = c.bn + 1.3;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 4]} z={[-240, 50]}>
    <div style={{position: 'absolute', left: 100, top: 150, ...fadeUp(t, .2, .5, 40)}}><Shot src="ars_settlement" iw={1040} ih={410} w={820} t={t} dark hl={[{x: 535, y: 22, w: 225, h: 96, at: land - .2, d: .5}]} cap="Ars Technica · the settlement approved, July 2026" capAt={.8}/></div>
    <div style={{...abs(1020, 150)}}><div style={fadeIn(t, c.bn - .8, .4)}><T7 s={30} c={C7.sub}>September 2025 · Anthropic agrees to pay</T7></div>
      <div style={{height: 250, marginTop: 6}}><Num t={t} at={c.bn - .2} land={land} to={1.5} dec={1} s={250}/></div>
      <div style={{marginTop: 26, display: 'flex', alignItems: 'baseline', gap: 20, ...fadeUp(t, c.book - .1, .4, 16)}}><T7 s={70} w={700} ls={-2}>$3,000</T7><T7 s={34} c={C7.sub}>or so per book</T7></div>
      <div style={{marginTop: 40, ...fadeUp(t, c.largest, .5, 16)}}><T7 s={46} f="SSerif" c={C7.clay} lh={1.2}>The largest known copyright settlement<br/>in American history</T7></div></div>
  </Cam3></Stage7>; };
// two more fights, still going
const More = ({t, dur, c}) => { const on = t >= c.still; const Case = ({at, ic, a, b}) => <Card w={760} h={400} style={fadeUp(t, at, .45, 30)}>
    <Mask name={ic} size={76} c={C7.clay}/><T7 s={54} f="SSerif" w={480} lh={1.1} style={{marginTop: 22}}>{a}</T7><T7 s={32} c={C7.sub} style={{marginTop: 12}}>{b}</T7>
    <div style={{marginTop: 28, height: 50}}>{on && <div style={fadeUp(t, c.still, .3, 10)}><Chip s={28}>still in court</Chip></div>}</div></Card>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[5, -4]} z={[-60, 200]}><Mid><div style={{display: 'flex', gap: 50}}>
    <Case at={c.music + .15} ic="music" a="Music publishers" b="over song lyrics"/><Case at={c.reddit - .1} ic="messages-square" a="Reddit" b="over its users' posts"/></div></Mid></Cam3></Stage7>; };
// the money itself: the bill gets a second line
const MoneyIt = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[7, 2]} ry={[-5, 3]} z={[250, 480]}><Mid>
  <div style={{width: 760, background: '#f4f2ea', borderRadius: 14, padding: '44px 50px 50px', boxShadow: '0 60px 140px rgba(0,0,0,.75)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Mask name="receipt-text" size={54} c="#141413"/><T7 s={46} f="SSerif" c="#141413" w={560}>The bill</T7></div>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 34}}><T7 s={36} c="#141413">Books</T7><T7 s={40} c="#141413" w={700}>$1.5B</T7></div>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 22, padding: '10px 14px', margin: '22px -14px 0', borderRadius: 10, background: t >= c.money ? hexA(C7.clay, .3) : 'transparent'}}><T7 s={36} c="#141413">Where the money comes from</T7><T7 s={40} c="#141413" w={700}>?</T7></div>
  </div></Mid></Cam3></Stage7>;

// the leaked memo (WIRED), then the line from it
const WM = {src: 'wired_memo', iw: 1568, ih: 251};
const Memo = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[6, -3]} z={[-260, 60]}><Mid>
  <div style={fadeUp(t, c.leak - .3, .5, 40)}><Shot {...WM} w={1640} t={t} hl={[{x: 1043, y: 62, w: 400, h: 58, at: c.gulf, d: .5}, {x: 14, y: 124, w: 150, h: 50, at: c.avoid, d: .3}]} cap="WIRED · July 21, 2025" capAt={c.leak + .3}/>
    <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 60, ...fadeUp(t, c.leak + .9, .5, 24)}}><Avatar src="a/photos/P01_1.jpg" size={150}/><div><T7 s={50} f="SSerif">Dario Amodei</T7><T7 s={28} c={C7.sub} style={{marginTop: 6}}>CEO of Anthropic · memo to staff, July 2025</T7></div></div></div></Mid></Cam3></Stage7>;
const Dictators = ({t, dur, c}) => <Stage7 t={t} light={C7.red} k={.04}><Cam3 t={t} dur={dur} rx={[3, 0]} ry={[-3, 3]} z={[40, 200]} origin="30% 62%"><Mid>
  <div><Shot {...WM} w={1640} t={t} hl={[{x: 1043, y: 62, w: 400, h: 58, at: -1}, {x: 14, y: 124, w: 150, h: 50, at: -1}, {x: 232, y: 186, w: 515, h: 34, at: c.and + .4, d: .9}, {x: 752, y: 186, w: 455, h: 34, at: c.hard - .6, d: .9}]} cap="WIRED · July 21, 2025 · quoting Dario Amodei's memo to staff" capAt={-1}/></div></Mid></Cam3></Stage7>;
// Qatar joins the $13B round (Anthropic's own announcement)
const Qatar = ({t, dur, c}) => { const land = c.bn + 1.0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 3]} z={[-230, 60]}>
    <div style={{position: 'absolute', left: 130, top: 90, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_series_f_head" iw={1568} ih={200} w={1040} t={t} hl={[{x: 830, y: 48, w: 116, h: 58, at: land - .2, d: .4}]} cap="anthropic.com · September 2, 2025" capAt={.5}/></div>
    <div style={{position: 'absolute', left: 130, top: 380, ...fadeUp(t, .5, .5, 40)}}><div style={{width: 1040, height: 1040 * 300 / 1505, overflow: 'hidden', borderRadius: 14, position: 'relative', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.09)'}}>
      <div style={{position: 'absolute', top: -1040 * 400 / 1505}}><Shot bare src="ant_series_f_paras" iw={1505} ih={690} w={1040} t={t} hl={[{x: 700, y: 587, w: 469, h: 44, at: c.qatar, d: .6}]}/></div></div></div>
    <div style={{...abs(1270, 300)}}><Num t={t} at={c.bn - .1} land={land} to={13} s={230}/><div style={{marginTop: 8, ...fadeIn(t, land, .4)}}><T7 s={34} c={C7.sub}>raised in one round</T7></div></div>
  </Cam3></Stage7>; };

// November 2025: the disclosure, in Anthropic's own words
const EP = {src: 'ant_espionage_para', iw: 1505, ih: 453};
const Hack = ({t, dur, c}) => { const n = Math.floor(clamp((t - c.thirty) / 2.0) * 30);
  return <Stage7 t={t} light={C7.red} k={.05}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -5]} z={[-260, 50]}>
    <div style={{position: 'absolute', left: 130, top: 70, ...fadeUp(t, c.nov - .2, .5, 40)}}><Shot src="ant_espionage_head" iw={1568} ih={200} w={1060} t={t} cap="anthropic.com · November 13, 2025" capAt={c.nov + .4}/></div>
    <div style={{position: 'absolute', left: 130, top: 370, ...fadeUp(t, c.group - 1.6, .5, 40)}}><Shot {...EP} w={1060} t={t} hl={[{x: 1050, y: 35, w: 290, h: 44, at: c.group, d: .4}, {x: 40, y: 90, w: 290, h: 44, at: c.group + .4, d: .4}, {x: 652, y: 90, w: 216, h: 44, at: c.tool - .6, d: .5}, {x: 114, y: 145, w: 475, h: 44, at: c.thirty, d: .6}, {x: 972, y: 312, w: 458, h: 44, at: c.self, d: .5}, {x: 40, y: 367, w: 220, h: 44, at: c.self + .5, d: .3}]}/></div>
    <div style={{...abs(1300, 160), width: 500, ...fadeIn(t, c.thirty - .5, .4)}}><T7 s={30} c={C7.sub}>Organizations targeted</T7>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 22}}>{Array.from({length: 30}, (_, i) => <div key={i} style={{width: 66, height: 66, borderRadius: 12, background: i < n ? hexA(C7.red, .85) : '#3a3833', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mask name="building-2" size={38} c={i < n ? '#fff' : C7.dim}/></div>)}</div>
      <div style={{marginTop: 24, height: 80}}>{t > c.thirty && <T7 s={70} w={720} ls={-2}>about {Math.max(1, n)}</T7>}</div></div>
  </Cam3></Stage7>; };
const Weapon6 = ({t, dur, c}) => { const red = seg(t, c.weapon - .3, c.weapon + .2);
  return <Stage7 t={t} light={C7.red} k={.04 + .08 * red}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-80, 240]}><Mid><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}>
    <div style={{width: 1300, height: 420, background: '#0d0d0c', borderRadius: 16, boxShadow: `0 60px 140px rgba(0,0,0,.75), 0 0 0 ${1 + 2 * red}px ${hexA(C7.red, .15 + .7 * red)}`, overflow: 'hidden'}}>
      <div style={{height: 52, background: '#1c1c1a', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>{[0, 1, 2].map(i => <div key={i} style={{width: 14, height: 14, borderRadius: '50%', background: '#5f5b53'}}/>)}<T7 s={22} c={C7.dim} f="JBMono" style={{marginLeft: 16}}>claude</T7></div>
      <div style={{padding: '34px 46px', fontFamily: 'JBMono', fontSize: 38, lineHeight: 1.6, color: C7.text}}>
        <div style={{border: `2px solid ${C7.clay}`, borderRadius: 10, padding: '.5em .9em', display: 'inline-block'}}><span style={{color: C7.clay}}>✻</span> Claude Code</div>
        <div style={{marginTop: '.9em', color: lerpc(red)}}>● the safety company's own product</div></div></div>
    <div style={{height: 80}}><Toast t={t} at={c.weapon} icon="shield-alert" s={38}>Used in a real attack</Toast></div></div></Mid></Cam3></Stage7>; };
const lerpc = k => k > .5 ? C7.red : C7.sub;

// Washington
const Dc = ({t, dur, c}) => <AbsoluteFill><Full src="a/photos/P19_2.jpg" t={t} dur={dur} from={1.04} to={1.13} dim={.25}/>
  <div style={{...abs(110, 850)}}><Lower t={t} at={c.dc - .3} name="Washington, D.C." role="2025"/></div></AbsoluteFill>;
// more rules vs fewer rules; the accusation (paraphrased, attributed)
const Rules = ({t, dur, c, lines}) => { const C = k => c[k] ?? -9; const a = lines ? .9 : lerp(.5, .82, eo(seg(t, C('more') - .2, C('more') + .8))); const w = lines ? .1 : lerp(.5, .18, eo(seg(t, C('fewer') - .2, C('fewer') + .8))); const X0 = 300, X1 = 1620, Y = lines ? 600 : 330; const X = p => lerp(X0, X1, p);
  const sep = lines ? eo(seg(t, C('lines') - .1, C('lines') + .6)) : 0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 1]} ry={lines ? [2, -3] : [-5, 2]} z={lines ? [-80, 60] : [-220, -80]}>
    {lines && <div style={{position: 'absolute', left: 360, top: 90, ...fadeUp(t, C('denies'), .5, 40)}}><Shot src="ant_leadership_head" iw={1568} ih={200} w={1200} t={t} cap="anthropic.com · October 21, 2025" capAt={C('denies') + .4}/></div>}
    <div style={{...abs(X0, Y - 3), width: X1 - X0, height: 6, borderRadius: 3, background: C7.line}}/>
    <div style={{...abs(X0 - 20, Y + 30)}}><T7 s={30} c={C7.sub}>fewer AI rules</T7></div><div style={{...abs(X1 - 230, Y + 30), width: 250}}><T7 s={30} c={C7.sub} style={{textAlign: 'right'}}>more AI rules</T7></div>
    {lines && <div style={{...abs(960 - 2, Y - 150), width: 4, height: 300 * sep, background: C7.text}}/>}
    <div style={{...abs(X(a) - 55, Y - 150), width: 110, display: 'flex', flexDirection: 'column', alignItems: 'center', ...(lines ? {} : fadeIn(t, C('more') - .5, .4))}}><Spark size={90}/><div style={{width: 4, height: 30, background: C7.clay, marginTop: 6}}/></div>
    <div style={{...abs(X(a) - 150, Y - 196), width: 300, ...(lines ? {} : fadeIn(t, C('more'), .4))}}><T7 s={30} c={C7.clay} w={600} style={{textAlign: 'center'}}>Anthropic</T7></div>
    <div style={{...abs(X(w) - 55, Y - 150), width: 110, display: 'flex', flexDirection: 'column', alignItems: 'center', ...(lines ? {} : fadeIn(t, C('fewer') - .5, .4))}}><div style={{width: 90, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mask name="landmark" size={80} c={C7.text}/></div><div style={{width: 4, height: 30, background: C7.text, marginTop: 6}}/></div>
    <div style={{...abs(X(w) - 150, Y - 196), width: 300, ...(lines ? {} : fadeIn(t, C('fewer'), .4))}}><T7 s={30} c={C7.text} w={600} style={{textAlign: 'center'}}>The White House</T7></div>
    {!lines && <div style={{position: 'absolute', left: 300, top: 560, ...fadeUp(t, C('adviser'), .5, 30)}}><Card w={1320} h={330}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Mask name="megaphone" size={54} c={C7.sub}/><div><T7 s={36} w={560}>David Sacks</T7><T7 s={25} c={C7.dim}>White House adviser on AI · posting on X, October 2025</T7></div></div>
      <div style={{marginTop: 26, opacity: t >= C('fear') - 2.2 ? 1 : 0}}><Reply t={t} at={C('fear') - 2.2} end={C('fear') + 1.4} text="Accused Anthropic of using fear to win rules that would favor itself." s={46} w={1220} spark={false} hl={[{a: 4, b: 5, at: C('fear') + .2}]}/></div>
      <div style={{position: 'absolute', right: 44, bottom: 28, ...fadeIn(t, C('fear'), .4)}}><T7 s={23} c={C7.dim}>paraphrased</T7></div></Card></div>}
  </Cam3></Stage7>; };

// 2026
const EV = [0, 1, 1, 2, 0, 2, 1, 0, 1, 2, 1, 0];
const Y2026 = ({t, dur, c}) => { const land = c.y + .85;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 0]} ry={[-4, 3]} z={[-200, 100]}>
    <div style={{...abs(0, 200), width: 1920, display: 'flex', justifyContent: 'center'}}><Num t={t} at={c.y - .1} land={land} from={2021} to={2026} pre="" unit="" s={330} sep={false} c={t >= land ? C7.clay : C7.text}/></div>
    <div style={{...abs(240, 640), width: 1440, display: 'flex', justifyContent: 'space-between'}}>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => <div key={m} style={{width: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, ...fadeIn(t, land - .2 + i * .03, .3)}}>
      <div style={{height: 76, display: 'flex', flexDirection: 'column-reverse', gap: 8}}>{Array.from({length: EV[i]}, (_, j) => <div key={j} style={{width: 26, height: 26, borderRadius: '50%', background: C7.clay, ...fadeUp(t, c.all + (i * 2 + j) * .06, .25, 10)}}/>)}</div>
      <div style={{width: 100, height: 3, background: C7.line}}/><T7 s={28} c={C7.sub}>{m}</T7></div>)}</div>
  </Cam3></Stage7>; };

export const V7P6 = {v6_feed: Feed, v6_sued: Sued, v6_ruling: Ruling, v6_scan: Scan, v6_settle: Settle, v6_more: More, v6_moneyit: MoneyIt, v6_memo: Memo, v6_dictators: Dictators, v6_qatar: Qatar, v6_hack: Hack, v6_weapon: Weapon6,
  v6_dc: Dc, v6_rules: Rules, v6_y2026: Y2026};
