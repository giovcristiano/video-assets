// v7: Part 7 (The Standoff), rebuilt on real captures (Anthropic's own posts, Axios, CNBC, The Guardian, Reuters, the President's post)
// with the contract terms and the network access shown as Claude-style switches. Scene keys are prefixed v7_.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, Clip, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, Prompt, Reply, Sys, Avatar, Toast, Mid, Full, Row, Cal} from './v7kit.jsx';

const Chip = ({children, c = C7.text, bg = '#3a3833', s = 30, style}) => <div style={{background: bg, borderRadius: s * .5, padding: `${s * .3}px ${s * .75}px`, whiteSpace: 'nowrap', display: 'inline-flex', ...style}}><T7 s={s} c={c} w={540}>{children}</T7></div>;
const Card = ({w, h, children, style, hot}) => <div style={{width: w, height: h, background: C7.panel, borderRadius: 22, boxShadow: `0 40px 100px rgba(0,0,0,.6), 0 0 0 ${hot ? 3 : 1}px ${hot || 'rgba(255,255,255,.08)'}`, padding: '38px 44px', boxSizing: 'border-box', ...style}}>{children}</div>;
const Sw = ({k, s = 40}) => <div style={{width: s * 2.1, height: s * 1.16, borderRadius: s, background: k > .5 ? C7.clay : '#55514a', position: 'relative', flexShrink: 0}}><div style={{position: 'absolute', top: s * .11, left: lerp(s * .11, s * 1.05, k), width: s * .94, height: s * .94, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.4)'}}/></div>;
const AppIcon = ({name, size = 76, bg = '#3a3833', c = C7.text}) => <div style={{width: size, height: size, borderRadius: size * .24, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Mask name={name} size={size * .62} c={c}/></div>;
// one product's access: icon, name, status, and a switch or a status dot on the right
const AccessRow = ({t, at = -1, icon, ibg, ic, name, sub, subc, k, s = 44, last, right}) => <div style={{display: 'flex', alignItems: 'center', gap: s * .6, padding: `${s * .55}px 0`, borderBottom: last ? 'none' : `1px solid ${C7.line}`, ...fadeUp(t, at, .35, 14)}}>
  <AppIcon name={icon} bg={ibg} c={ic} size={s * 1.7}/>
  <div style={{flex: 1}}><T7 s={s} w={560}>{name}</T7><T7 s={s * .6} c={subc || C7.dim} style={{marginTop: 4}}>{sub}</T7></div>{right || <Sw k={k} s={s}/>}</div>;
const Person = ({t, at, src, pos, name, role, size = 140}) => <div style={{display: 'flex', alignItems: 'center', gap: 24, ...fadeUp(t, at, .4, 20)}}><Avatar src={src} size={size} pos={pos}/><div><T7 s={size * .29} f="SSerif">{name}</T7><T7 s={size * .175} c={C7.sub} style={{marginTop: 4}}>{role}</T7></div></div>;
const HEG = {src: 'a/photos/P06_1.jpg', pos: '50% 16%', name: 'Pete Hegseth'}, DARIO = {src: 'a/photos/P01_1.jpg', pos: '50% 25%', name: 'Dario Amodei', role: 'CEO of Anthropic'};
const STMT = "Dario Amodei's statement · anthropic.com · February 26, 2026";

// 1. July 2025: the contract, in Anthropic's own announcement
const Contract = ({t, dur, c}) => { const land = c.m + 1.1;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 3]} z={[-220, 40]}>
    <div style={{position: 'absolute', left: 110, top: 150, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_dod_head" iw={1568} ih={200} w={1040} t={t} cap="anthropic.com · July 14, 2025" capAt={.5}/></div>
    <div style={{position: 'absolute', left: 110, top: 440, ...fadeUp(t, c.signs - .4, .5, 40)}}><Shot src="ant_dod_para" iw={1505} ih={284} w={1040} t={t} hl={[{x: 937, y: 90, w: 152, h: 44, at: c.signs + .6, d: .3}, {x: 541, y: 145, w: 213, h: 44, at: land - .1, d: .4}]}/></div>
    <div style={{...abs(1240, 340)}}><div style={fadeIn(t, c.m - .9, .4)}><T7 s={32} c={C7.sub}>Worth up to</T7></div>
      <div style={{height: 190, marginTop: 8}}><Num t={t} at={c.m - .1} land={land} to={200} unit="M" s={184}/></div>
      <div style={{marginTop: 12, ...fadeIn(t, land, .4)}}><T7 s={30} c={C7.sub}>over two years, with the Pentagon</T7></div></div>
  </Cam3></Stage7>; };

// 2 / 15 / 24. who is switched on, on the military's classified networks. step 0: Claude is cleared; 1: OpenAI's deal; 2: Claude is switched off
const Access = ({t, dur, c, step}) => { const C = k => c[k] ?? 99;
  const kc = step === 0 ? eo5(seg(t, C('cleared'), C('cleared') + .25)) : step === 1 ? 1 : 1 - eo5(seg(t, C('stopped'), C('stopped') + .25));
  const ko = step === 1 ? eo5(seg(t, C('cls'), C('cls') + .25)) : 0;
  const sub = step === 0 ? (kc > .5 ? 'Cleared' : 'No access') : step === 1 ? 'Ordered out · six months to phase out' : (kc > .5 ? 'Phase-out' : 'No longer in use');
  const subc = step === 0 ? (kc > .5 ? C7.green : C7.dim) : step === 1 ? C7.clay : (kc > .5 ? C7.clay : C7.red);
  const panel = <Card w={940} h={step === 1 ? 480 : 300} style={{padding: '30px 46px'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6}}><Mask name="lock-keyhole" size={38} c={C7.sub}/><T7 s={29} c={C7.sub}>U.S. military · classified networks</T7></div>
    <AccessRow t={t} icon="claude" ibg={C7.clay} ic="#fff" name="Claude" sub={sub} subc={subc} k={kc} last={step !== 1}/>
    {step === 1 && <AccessRow t={t} at={C('oai') - .2} icon="openai" ibg="#fff" ic="#000" name="OpenAI" sub={ko > .5 ? 'Deal announced' : 'No access'} subc={ko > .5 ? C7.green : C7.dim} k={ko} last/>}</Card>;
  if (step === 1) return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 50]}>
    <div style={{position: 'absolute', left: 460, top: 70, ...fadeUp(t, C('oai') - .3, .5, 40)}}><Shot src="oai_dow_agreement" iw={1568} ih={347} w={1000} t={t} dark cap="openai.com · February 28, 2026" capAt={C('oai') + .2}/></div>
    <div style={{...abs(490, 440)}}>{panel}</div></Cam3></Stage7>;
  return <AbsoluteFill><Full src="a/photos/P10_1.jpg" t={t} dur={dur} from={step ? 1.14 : 1.04} to={step ? 1.05 : 1.14} dim={.6}/>
    <Cam3 t={t} dur={dur} rx={[4, 0]} ry={step ? [-5, 3] : [5, -3]} z={[-120, 60]}>
      <div style={{...abs(490, 330)}}>{panel}</div>
      {step === 0 && <div style={{...abs(490, 670), width: 940, display: 'flex', justifyContent: 'center', ...fadeUp(t, C('cls'), .4, 16)}}><Chip s={32} c="#fff" bg={C7.clay}>The first AI company on America's classified networks</Chip></div>}
    </Cam3>
    <div style={{...abs(110, 880)}}><Lower t={t} at={.3} name="The Pentagon" role={step ? 'October 2026' : 'July 2025'} s={54}/></div></AbsoluteFill>; };

// 3. "And Claude gets used": the Axios report
const Maduro = ({t, dur, c}) => { const on = t >= c.used;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -3]} z={[-200, 60]}>
    <div style={{...abs(410, 110)}}><Card w={1100} h={190} style={{padding: '0 46px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      <AccessRow t={t} icon="claude" ibg={C7.clay} ic="#fff" name="Claude" sub="On the military's classified networks" last
        right={<div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{width: 20, height: 20, borderRadius: '50%', background: on ? C7.green : C7.dim, opacity: on ? .65 + .35 * Math.sin(t * 7) : 1}}/><T7 s={36} w={600} c={on ? C7.green : C7.dim}>{on ? 'In use' : 'Standing by'}</T7></div>}/></Card></div>
    <div style={{position: 'absolute', left: 260, top: 420, ...fadeUp(t, c.reports - .3, .5, 40)}}><Shot src="axios_maduro" iw={1568} ih={338} w={1400} t={t} hl={[{x: 530, y: 120, w: 793, h: 76, at: c.reports + .7, d: .6}, {x: 80, y: 222, w: 459, h: 76, at: c.op + 1.2, d: .5}]} cap="Axios · February 13, 2026" capAt={c.reports + .2}/></div>
  </Cam3></Stage7>; };

// 4-6. the contract's terms as one panel with two versions. step 0: the fine print; 1: the Pentagon's version; 2: Anthropic's two exceptions
const Tab = ({on, children}) => <div style={{padding: '10px 2px', borderBottom: `4px solid ${on ? C7.clay : 'transparent'}`}}><T7 s={30} w={on ? 620 : 470} c={on ? C7.text : C7.dim}>{children}</T7></div>;
const Terms = ({t, dur, c, step}) => { const C = k => c[k] ?? 99;
  const any = step === 0 ? 0 : step === 1 ? eo5(seg(t, C('any'), C('any') + .25)) : 1;
  const k1 = step === 2 ? 1 - eo5(seg(t, C('surv'), C('surv') + .25)) : 1, k2 = step === 2 ? 1 - eo5(seg(t, C('auto'), C('auto') + .25)) : 1;
  const grow = step === 2 ? eo(seg(t, C('two') - .35, C('two') + .15)) : 0; const H = lerp(300, 566, grow);
  const head = step < 2 ? 1 : 1 - seg(t, .1, .5); const capA = step === 2 ? seg(t, C('surv') - .45, C('surv') - .05) * (1 - seg(t, C('auto') - .55, C('auto') - .3)) : 0, capB = step === 2 ? seg(t, C('auto') - .45, C('auto') - .05) : 0;
  const fine = step === 0 && t >= C('fine') - .1; const yo = lerp(120, 0, grow);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 1]} ry={[[5, 3], [3, 1], [1, -3]][step]} z={[[-170, -120], [-120, -80], [-80, 10]][step]}>
    {head > 0 && <div style={{position: 'absolute', left: 550, top: 70 + yo, opacity: head}}><div style={step === 0 ? fadeUp(t, C('behind') - .3, .5, 40) : {}}><Shot src="ti_pentagon" iw={1090} ih={300} w={820} t={t} hl={[{x: 39, y: 213, w: 258, h: 74, at: step === 0 ? C('behind') + .7 : -1, d: .4}]} cap="The Information" capAt={step === 0 ? C('behind') : -1}/></div></div>}
    {capA > 0 && <div style={{position: 'absolute', left: 260, top: 100, opacity: capA, transform: `translateY(${(1 - capA) * 24}px)`}}><Shot src="ant_dow_surveillance" iw={1505} ih={345} w={1400} crop={200} t={t} hl={[{x: 95, y: 38, w: 495, h: 44, at: C('surv') + .35, d: .5}, {x: 470, y: 148, w: 660, h: 44, at: C('surv') + 1.3, d: .6}]} cap={STMT} capAt={-1}/></div>}
    {capB > 0 && <div style={{position: 'absolute', left: 260, top: 100, opacity: capB, transform: `translateY(${(1 - capB) * 24}px)`}}><Shot src="ant_dow_weapons" iw={1505} ih={345} w={1400} crop={200} t={t} hl={[{x: 95, y: 38, w: 493, h: 44, at: C('auto') + .35, d: .5}]} cap={STMT} capAt={-1}/></div>}
    <div style={{position: 'absolute', left: 410, top: 400 + yo}}><div style={step === 0 ? fadeUp(t, C('fine') - .6, .45, 30) : {}}><Card w={1100} h={H} style={{padding: '26px 50px', overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mask name="file-text" size={38} c={C7.sub}/><T7 s={30} c={C7.sub}>The contract · what the AI may be used for</T7></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 10, height: 62, opacity: step ? 1 : 0}}><Tab on={step === 1}>The Pentagon's version</Tab><Tab on={step === 2}>Anthropic's version</Tab>
        {step === 2 && <div style={{marginLeft: 'auto', ...fadeUp(t, C('two'), .3, 10)}}><Chip s={26} c="#fff" bg={C7.clay}>Two exceptions</Chip></div>}</div>
      {step === 0 ? <div style={{marginTop: -30}}>{[.92, .7, .84].map((w, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 22}}><div style={{width: `${w * 78}%`, height: 16, borderRadius: 8, background: fine && i === 1 ? C7.clay : '#3a3833'}}/>{fine && i === 1 && <T7 s={26} c={C7.clay} w={560} style={fadeIn(t, C('fine') - .1, .3)}>the fine print</T7>}</div>)}</div>
        : <><Row t={t} at={-1} label="Any lawful purpose" sub={any > .5 ? 'Allowed' : 'Not set'} subc={any > .5 ? C7.green : C7.dim} k={any} s={38} w={1000} last={step === 1}/>
          {step === 2 && <><Row t={t} at={C('two') - .25} label="Mass surveillance of Americans" sub={k1 < .5 ? 'Not allowed' : 'Allowed'} subc={k1 < .5 ? C7.clay : C7.dim} k={k1} s={38} w={1000}/>
            <Row t={t} at={C('two') - .1} label="Fully autonomous weapons" sub={t >= C('kill') ? 'Machines that decide to kill with no human involved' : k2 < .5 ? 'Not allowed' : 'Allowed'} subc={k2 < .5 ? C7.clay : C7.dim} k={k2} s={38} w={1000} last/></>}</>}
    </Card></div></div>
  </Cam3></Stage7>; };

// 7. Anthropic's argument, in its own words
const Reliable = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[3, 0]} ry={[-3, 2]} z={[-80, 110]} origin="50% 62%"><Mid>
  <div><Shot src="ant_dow_weapons" iw={1505} ih={345} w={1620} crop={305} t={t} hl={[{x: 95, y: 38, w: 493, h: 44, at: -1}, {x: 95, y: 257, w: 1296, h: 44, at: c.rel - .6, d: 1.1}]} cap={STMT} capAt={.3}/></div></Mid></Cam3></Stage7>;

// 8. the Pentagon's side (paraphrased, labelled): the two points, then the real question
const Pentside = ({t, dur, c}) => { const pick = eo5(seg(t, c.rules, c.rules + .3));
  const Line = ({at, a, b}) => <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 0', borderBottom: `1px solid ${C7.line}`}}><T7 s={36}>{a}</T7><div style={fadeUp(t, at, .3, 10)}><Chip s={28}>{b}</Chip></div></div>;
  const Opt = ({at, on, off, children}) => <div style={{border: `2px solid ${on > .5 ? C7.clay : C7.line}`, background: on > .5 ? hexA(C7.clay, .16) : 'transparent', borderRadius: 16, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 18, ...fadeUp(t, at, .35, 14), opacity: t < at ? 0 : off ? lerp(1, .45, off) : 1}}>
    <div style={{width: 32, height: 32, borderRadius: '50%', border: `3px solid ${on > .5 ? C7.clay : C7.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{on > .5 && <div style={{width: 16, height: 16, borderRadius: '50%', background: C7.clay}}/>}</div><T7 s={36} w={on > .5 ? 620 : 500}>{children}</T7></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[6, -4]} z={[-200, 40]}>
    <div style={{position: 'absolute', left: 110, top: 220}}><Photo src="a/photos/P10_1.jpg" w={700} h={470} t={t} dur={dur} cap="The Pentagon · Arlington, Virginia" capAt={.4}/></div>
    <div style={{...abs(880, 150), ...fadeUp(t, .15, .5, 30)}}><Card w={930} h={760}>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}><T7 s={46} f="SSerif">The Pentagon's position</T7><T7 s={24} c={C7.dim}>paraphrased</T7></div>
      <div style={{marginTop: 16}}><Line at={c.illegal} a="Mass surveillance of Americans" b="already illegal"/><Line at={c.noint} a="Weapons with no human involved" b="no interest"/></div>
      <div style={{marginTop: 40, ...fadeUp(t, c.who - .4, .4, 20)}}><T7 s={28} c={C7.sub}>Its point</T7><T7 s={62} f="SSerif" lh={1.1} style={{marginTop: 4}}>Who decides?</T7></div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 26}}><Opt at={c.priv} on={0} off={pick}>A private contractor</Opt><Opt at={c.rules - 1.2} on={pick}>The United States military</Opt></div>
    </Card></div></Cam3></Stage7>; };

// 9 / 10 / 12. one week in February, on a calendar. step 0: Tuesday's meeting; 1: the deadline; 2: Friday arrives
const Clock = ({m, s = 170, c = C7.text}) => <div style={{fontFamily: 'Inter', fontWeight: 740, fontSize: s, letterSpacing: -s * .034, lineHeight: 1, color: c, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'}}>{Math.floor(m / 60)}:{String(m % 60).padStart(2, '0')}<span style={{color: C7.clay, marginLeft: s * .12}}>PM</span></div>;
const Week = ({t, dur, c, step}) => { const C = k => c[k] ?? 99;
  const marks = step === 0 ? {24: {at: C('tue') + .35, fill: true}} : step === 1 ? {24: {at: -1, fill: true}, 27: {at: 99, ring: C('time') + .5}} : {24: {at: -1, fill: true}, 26: {at: -1, fill: true, c: C7.text, tc: '#141413'}, 27: {at: C('fri'), fill: true, ring: -1}};
  const m = step === 1 ? Math.round(lerp(296, 301, eo(seg(t, C('time') - .6, C('time') + .5)))) : t < C('fri') - .45 ? 299 : t < C('fri') + .45 ? 300 : 301;
  const rows = <Card w={960} h={336} style={{padding: '28px 40px'}}><T7 s={28} c={C7.sub}>{step === 1 ? 'Drop the two restrictions' : 'The two restrictions'}</T7>
    <Row t={t} at={-1} label="Mass surveillance of Americans" sub="Not allowed" subc={C7.clay} k={0} s={34} w={880}/><Row t={t} at={-1} label="Fully autonomous weapons" sub="Not allowed" subc={C7.clay} k={0} s={34} w={880} last/></Card>;
  return <Stage7 t={t} light={step === 2 ? C7.red : C7.clay}><Cam3 t={t} dur={dur} rx={[4, 2]} ry={[[5, 3], [3, 1], [1, -1]][step]} z={[[-140, -90], [-90, -40], [-40, 0]][step]}>
    <div style={{...abs(110, 250), ...(step === 0 ? fadeIn(t, .05, .4) : {})}}><Cal t={t} title="February 2026" days={28} first={6} marks={marks} w={620}/></div>
    {step === 0 && <><div style={{...abs(830, 210), display: 'flex', gap: 46}}><Person t={t} at={C('heg')} {...HEG} role="U.S. defense secretary"/><Person t={t} at={C('dario')} {...DARIO}/></div>
      <div style={{position: 'absolute', left: 830, top: 440, ...fadeUp(t, C('ult') - .35, .45, 30)}}><Shot src="axios_ultimatum" iw={1568} ih={431} w={980} t={t} hl={[{x: 79, y: 222, w: 419, h: 76, at: C('ult') + .5, d: .5}]} cap="Axios · February 24, 2026" capAt={C('ult')}/></div></>}
    {step > 0 && <><div style={{...abs(830, 130), ...(step === 1 ? fadeUp(t, C('drop') + .1, .4, 24) : {})}}>{rows}</div>
      <div style={{...abs(830, 510)}}><div style={step === 1 ? fadeIn(t, C('time') - .7, .3) : {}}><T7 s={30} c={C7.sub}>{step === 1 ? 'by Friday, February 27' : 'Friday, February 27'}</T7></div>
        <div style={{marginTop: 8, opacity: step === 2 || t >= C('time') - .6 ? 1 : 0}}><Clock m={m}/></div><div style={{marginTop: 8, ...(step === 1 ? fadeIn(t, C('time') + .5, .3) : {})}}><T7 s={26} c={C7.dim}>Eastern time</T7></div></div>
      {step === 1 && <div style={{...abs(830, 800), display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, ...fadeUp(t, C('lose'), .35, 14)}}><Mask name="circle-x" size={42} c={C7.red}/><T7 s={36}>Or lose the contract</T7></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, ...fadeUp(t, C('risk'), .35, 14)}}><Mask name="triangle-alert" size={42} c={C7.red}/><T7 s={36}>and be labeled a risk to national security</T7></div></div>}
      {step === 2 && t >= C('fri') + .45 && <div style={{...abs(830, 810), ...fadeUp(t, C('fri') + .45, .3, 12)}}><Chip s={32} c="#fff" bg={C7.red}>The deadline passes</Chip></div>}</>}
  </Cam3></Stage7>; };

// 11. Thursday: the answer, in public
const Conscience = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 3]} z={[-200, 80]}>
  <div style={{position: 'absolute', left: 360, top: 130, ...fadeUp(t, c.thu - .1, .5, 40)}}><Shot src="ant_dow_statement_head" iw={1568} ih={200} w={1200} t={t} cap="anthropic.com · Thursday, February 26, 2026" capAt={c.thu + .3}/></div>
  <div style={{position: 'absolute', left: 160, top: 450, ...fadeUp(t, c.thu + 1.0, .5, 40)}}><Shot src="ant_dow_conscience" iw={1505} ih={176} w={1600} t={t} hl={[{x: 933, y: 35, w: 504, h: 44, at: c.cannot, d: .6}, {x: 40, y: 90, w: 390, h: 44, at: c.cannot + 1.1, d: .5}]}/></div>
  <div style={{...abs(160, 730)}}><Person t={t} at={c.thu + 1.4} {...DARIO}/></div>
</Cam3></Stage7>;

// 13. the order itself: the same post as the opening, now read to the end
const Order = ({t, dur, c}) => { const W = 1480; const down = eio(seg(t, c.every - 1.25, c.every - .15)), d2 = eio(seg(t, c.six - 1.1, c.six - .1));
  return <Stage7 t={t} light="#3a3f8a" k={.09}><Cam3 t={t} dur={dur} rx={[7, 1]} ry={[8, -3]} z={[-230, 150]}>
    <div style={{position: 'absolute', left: (1920 - W) / 2, top: lerp(70, -330, down) - 70 * d2}}>
      <Shot src="trump_post" iw={1726} ih={1340} w={W} t={t} dark radius={22}
        hl={[{x: 459, y: 664, w: 390, h: 46, at: c.every, d: .5}, {x: 32, y: 720, w: 935, h: 46, at: c.stop, d: .8}, {x: 926, y: 776, w: 468, h: 46, at: c.six, d: .6}]}/></div>
  </Cam3></Stage7>; };

// 14. the designation, as Anthropic's own statement recorded it that day
const Scr = ({t, dur, c}) => <Stage7 t={t} light={C7.red} k={.05}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-200, 60]}>
  <div style={{...abs(110, 110)}}><Person t={t} at={.1} {...HEG} role="U.S. defense secretary · on X, February 27" size={150}/></div>
  <div style={{position: 'absolute', left: 840, top: 96, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_hegseth_statement_head" iw={1568} ih={200} w={970} t={t} cap="Anthropic's statement · February 27, 2026" capAt={.5}/></div>
  <div style={{position: 'absolute', left: 110, top: 380, ...fadeUp(t, .5, .5, 40)}}><Shot src="ant_hegseth_para" iw={1505} ih={334} w={1700} t={t} hl={[{x: 414, y: 90, w: 372, h: 44, at: c.scr, d: .4}, {x: 792, y: 90, w: 288, h: 44, at: c.scr + .4, d: .4}]}/></div>
  <div style={{...abs(110, 830), display: 'flex', alignItems: 'center', gap: 18, ...fadeUp(t, c.final - .2, .4, 16)}}><Mask name="lock" size={46} c={C7.red}/><T7 s={42}>The decision, he says, is final.</T7></div>
</Cam3></Stage7>;

// 16. the end of the story, in Claude's own chat window. Then someone joins
const Strange = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-170, 90]}><Mid>
  <Win w={1300} h={680} title="Claude">
    <div style={{display: 'flex', flexDirection: 'column', gap: 44, padding: '70px 60px 0'}}>
      <Sys t={t} at={.4} s={46}>Federal agencies left the chat</Sys><Sys t={t} at={1.3} s={46}>The Pentagon left the chat</Sys>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, alignSelf: 'center', ...fadeUp(t, c.strange, .35, 14)}}><Mask name="users-round" size={52} c={C7.clay}/><T7 s={46} c={C7.clay} w={580}>Everyone else joined the chat</T7></div>
    </div>
    <div style={{position: 'absolute', left: 60, bottom: 46}}><Prompt t={t} w={1180} a={99} b={100} s={34}/></div>
  </Win></Mid></Cam3></Stage7>;

// 17. the campaign, the chart, the headline
const BUB = [[40, 0, 36], [330, 56, 30], [0, 130, 32], [290, 190, 38], [70, 268, 30], [350, 320, 34], [20, 392, 36]];
const Appstore = ({t, dur, c}) => { const sw = eo5(seg(t, c.one - .35, c.one + .15)); const RH = 150;
  const AppRow = ({y, icon, ibg, ic, name, hot}) => <div style={{position: 'absolute', left: 80, right: 0, top: y, height: RH, display: 'flex', alignItems: 'center', gap: 28}}>
    <AppIcon name={icon} bg={ibg} c={ic} size={104}/><div style={{flex: 1}}><T7 s={46} w={600}>{name}</T7></div><div style={{background: hot ? C7.clay : '#3a3833', borderRadius: 30, padding: '10px 32px'}}><T7 s={28} w={650} c={hot ? '#fff' : C7.sub}>Get</T7></div></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 50]}>
    <div style={{...abs(110, 120), width: 700, height: 470}}>{BUB.map(([x, y, s], i) => <div key={i} style={{position: 'absolute', left: x, top: y, background: C7.panel2, border: `1.5px solid ${C7.line}`, borderRadius: s * .55, padding: `${s * .42}px ${s * .7}px`, whiteSpace: 'nowrap', ...fadeUp(t, c.cancel + .1 + i * .32, .3, 16)}}><T7 s={s} w={500}>Cancel ChatGPT</T7></div>)}</div>
    <div style={{...abs(940, 150)}}><Card w={860} h={470} style={{padding: '34px 44px'}}>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}><T7 s={40} w={640}>Top Free Apps</T7><T7 s={25} c={C7.dim}>Apple's App Store · U.S.</T7></div>
      <div style={{position: 'relative', height: RH * 2, marginTop: 22}}>
        {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 0, top: i * RH, height: RH, display: 'flex', alignItems: 'center'}}><T7 s={54} w={700} c={i === 0 && sw > .5 ? C7.clay : C7.dim}>{i + 1}</T7></div>)}
        <AppRow y={lerp(0, RH, sw)} icon="openai" ibg="#fff" ic="#000" name="ChatGPT"/><AppRow y={lerp(RH, 0, sw)} icon="claude" ibg={C7.clay} ic="#fff" name="Claude" hot={sw > .5}/></div></Card></div>
    <div style={{position: 'absolute', left: 110, top: 640, ...fadeUp(t, c.one + .7, .45, 30)}}><Shot src="cnbc_appstore" iw={1568} ih={426} w={760} t={t} hl={[{x: 572, y: 84, w: 734, h: 86, at: c.one + 1.2, d: .5}]} cap="CNBC · February 28, 2026" capAt={c.one + 1.0}/></div>
  </Cam3></Stage7>; };

// 18. sign-ups: 4x
const Signups = ({t, dur, c}) => { const land = c.quad + .8; const g = eo(seg(t, c.quad - .2, land)); const B = 800, U = 130;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 4]} z={[-180, 80]}>
    <div style={{...abs(230, 250)}}><div style={fadeUp(t, c.says + .2, .4, 16)}><T7 s={40} c={C7.sub}>Daily sign-ups</T7></div>
      <div style={{height: 380, marginTop: 6}}><Num t={t} at={c.quad - .2} land={land} from={1} to={4} pre="" unit="x" s={380}/></div>
      <div style={{marginTop: 20, ...fadeIn(t, land, .4)}}><T7 s={30} c={C7.sub}>since the start of the year · according to Anthropic</T7></div></div>
    <div style={{...abs(1180, B), width: 560, height: 3, background: C7.line}}/>
    {[['January', U, '#55514a', 0], ['Late February', lerp(U, U * 4, g), C7.clay, 1]].map(([lab, h, col, i]) => <div key={lab} style={{...abs(1230 + i * 260, B - h), width: 190, ...fadeIn(t, c.says + .2 + i * .15, .4)}}>
      <div style={{width: 190, height: h, borderRadius: '12px 12px 0 0', background: col}}/><T7 s={28} c={C7.sub} style={{textAlign: 'center', marginTop: 18, whiteSpace: 'nowrap'}}>{lab}</T7></div>)}
  </Cam3></Stage7>; };

// 19. the ban as an advertisement: the real post, with the result next to it
const Advert = ({t, dur, c}) => <Stage7 t={t} light="#3a3f8a" k={.06}><Cam3 t={t} dur={dur} rx={[5, 1]} ry={[8, 1]} z={[-200, 40]}>
  <div style={{position: 'absolute', left: 110, top: 230, ...fadeUp(t, .2, .5, 40)}}>
    <div style={{height: 64}}><div style={fadeUp(t, c.best, .3, 12)}><Chip s={28} c="#141413" bg={C7.text}>Advertisement</Chip></div></div>
    <Shot src="trump_post" iw={1726} ih={1340} w={1000} crop={612} t={t} dark radius={18}/></div>
  <div style={{...abs(1150, 470), ...fadeIn(t, c.best + .6, .3)}}><Mask name="chevron-right" size={90} c={C7.dim}/></div>
  <div style={{...abs(1270, 290), ...fadeUp(t, c.best + .9, .45, 24)}}><Card w={540} h={420} style={{padding: '34px 40px'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 24}}><T7 s={64} w={700} c={C7.clay}>1</T7><AppIcon name="claude" bg={C7.clay} c="#fff" size={96}/><div><T7 s={42} w={600}>Claude</T7><T7 s={24} c={C7.dim}>Top Free Apps</T7></div></div>
    <div style={{height: 1, background: C7.line, margin: '30px 0'}}/>
    <T7 s={28} c={C7.sub}>Daily sign-ups</T7><div style={{fontFamily: 'Inter', fontWeight: 740, fontSize: 120, letterSpacing: -4, lineHeight: 1.05, color: C7.text}}>4<span style={{color: C7.clay}}>x</span></div></Card></div>
</Cam3></Stage7>;

// 20. The Guardian's report, and why: the six-month phase-out had only just begun
const Iran = ({t, dur, c}) => { const X0 = 260, W = 1400, Y = 580; const prog = eo(seg(t, c.under, c.under + 1.3));
  return <Stage7 t={t} light={C7.red} k={.04}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-4, 4]} z={[-200, 60]}>
    <div style={{position: 'absolute', left: 310, top: 80, ...fadeUp(t, c.guard - .2, .5, 40)}}><Shot src="guardian_iran" iw={1300} ih={200} w={1300} t={t} hl={[{x: 718, y: 30, w: 449, h: 66, at: c.still, d: .5}, {x: 25, y: 108, w: 343, h: 66, at: c.iran, d: .4}]} cap="The Guardian · March 1, 2026" capAt={c.guard + .3}/></div>
    <div style={{opacity: seg(t, c.under - .2, c.under + .2)}}>
      <div style={{...abs(X0, Y - 66)}}><T7 s={30} c={C7.sub}>The six-month phase-out</T7></div>
      <div style={{...abs(X0, Y), width: W, height: 20, borderRadius: 10, background: '#3a3833', overflow: 'hidden'}}><div style={{width: W * prog, height: 20, background: hexA(C7.clay, .5)}}/></div>
      {['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'].map((m, i) => <div key={m} style={{...abs(X0 + i * W / 6, Y + 34), width: W / 6}}><T7 s={26} c={C7.dim}>{m}</T7></div>)}
      <div style={{...abs(X0 + 4, Y - 8), width: 36, height: 36, borderRadius: '50%', background: C7.red, boxShadow: `0 0 0 6px ${hexA(C7.red, .25)}`, ...fadeIn(t, c.under + .4, .3)}}/></div>
    <div style={{...abs(460, 730), ...fadeUp(t, c.wired - .6, .4, 20)}}><Card w={1000} h={170} style={{padding: '0 46px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}} hot={t >= c.wired ? hexA(C7.clay, .7) : null}>
      <AccessRow t={t} icon="claude" ibg={C7.clay} ic="#fff" name="Claude" sub="The military's systems · still connected" subc={C7.clay} k={1} last/></Card></div>
  </Cam3></Stage7>; };

// 21-23. Anthropic sues, and two courts point in opposite directions. step 0: the suit; 1: California; 2: Washington
const Courts = ({t, dur, c, step}) => { const C = k => c[k] ?? 99; const sp = step === 0 ? eo(seg(t, C('split') - .1, C('split') + .7)) : 1; const vis = step === 0 ? seg(t, C('split') - .1, C('split') + .2) : 1;
  const blocks = step === 1 ? t >= C('blocks') : step > 1; const two = step === 2 && t >= C('two'); const CW = 800, CH = 500, CY = 470;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[[5, 3], [3, 0], [0, -4]][step]} z={[[-200, -130], [-130, -70], [-70, 20]][step]}>
    {step < 2 ? <div style={{position: 'absolute', left: 460, top: 50, ...(step === 0 ? fadeUp(t, .1, .5, 40) : {})}}><Shot src="ant_dow_stand_paras" iw={1505} ih={464} w={1000} t={t} hl={[{x: 262, y: 389, w: 345, h: 44, at: step === 0 ? C('sues') + .1 : -1, d: .5}]} cap="Dario Amodei · anthropic.com · March 5, 2026" capAt={step === 0 ? .5 : -1}/></div>
      : <div style={{position: 'absolute', left: 360, top: 70, ...fadeUp(t, C('sep') + .1, .5, 40)}}><Shot src="reuters_appeals" iw={1635} ih={368} w={1200} t={t} hl={[{x: 698, y: 118, w: 746, h: 74, at: C('sep') + 1.3, d: .6}, {x: 30, y: 214, w: 425, h: 74, at: C('sep') + 1.9, d: .4}]} cap="Reuters, via Defense News · September 25, 2026" capAt={C('sep') + .5}/></div>}
    <div style={{...abs(960 - 8 - lerp(0, CW, sp), CY), opacity: vis * (step === 2 ? .5 : 1)}}><Card w={CW} h={CH} hot={step === 1 && blocks ? hexA(C7.green, .8) : null}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mask name="gavel" size={50} c={C7.sub}/><T7 s={25} c={C7.dim}>U.S. District Court · Northern District of California</T7></div>
      <T7 s={46} f="SSerif" lh={1.15} style={{marginTop: 16}}>A federal judge in California</T7>
      <div style={{marginTop: 24, height: 64}}>{blocks && <div style={{display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(t, step === 1 ? C('blocks') : -1, .3, 12)}}><Mask name="circle-check" size={50} c={C7.green}/><T7 s={44} w={620} c={C7.green}>Blocks the ban</T7><T7 s={26} c={C7.dim} style={{marginLeft: 12}}>March 26, 2026</T7></div>}</div>
      {step >= 1 && <div style={{marginTop: 22, ...fadeUp(t, step === 1 ? C('classic') - .2 : -1, .4, 14)}}><T7 s={40} f="SSerif" it lh={1.3}>“<span style={{background: step === 1 && t >= C('classic') || step === 2 ? `linear-gradient(transparent 62%, ${hexA(C7.clay, .55)} 62%)` : 'none'}}>classic First Amendment retaliation</span>”</T7><T7 s={25} c={C7.dim} style={{marginTop: 10}}>Judge Rita Lin, in her order</T7></div>}</Card></div>
    <div style={{...abs(960 + 8 + lerp(-CW, 0, sp), CY), opacity: vis * (step === 1 ? .5 : 1)}}><Card w={CW} h={CH} hot={two ? hexA(C7.red, .8) : null}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mask name="landmark" size={50} c={C7.sub}/><T7 s={25} c={C7.dim}>U.S. Court of Appeals · D.C. Circuit</T7></div>
      <T7 s={46} f="SSerif" lh={1.15} style={{marginTop: 16}}>An appeals court in Washington</T7>
      <div style={{marginTop: 24, height: 64}}>{step === 2 && <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        {[0, 1, 2].map(i => <div key={i} style={{width: 44, height: 44, borderRadius: '50%', boxSizing: 'border-box', background: i < 2 ? C7.red : 'transparent', border: `4px solid ${i < 2 ? C7.red : C7.dim}`, ...fadeUp(t, C('two') - .15 + i * .12, .25, 10)}}/>)}
        <div style={{marginLeft: 12, ...fadeUp(t, C('two') + .4, .3, 12)}}><T7 s={44} w={620} c={C7.red}>2 to 1 for the Pentagon</T7></div></div>}</div>
      {step === 2 && <div style={{marginTop: 22, ...fadeUp(t, C('reason'), .4, 14)}}><T7 s={32} c={C7.sub} lh={1.35}>It found the Pentagon had reason to see Claude's built-in limits as a risk in military operations.</T7><T7 s={25} c={C7.dim} style={{marginTop: 10}}>September 25, 2026</T7></div>}</Card></div>
  </Cam3></Stage7>; };

// 25. not over (Reuters), and then the scale: the contract next to what the company had become
const Bigger = ({t, dur, c}) => { const g = eo(seg(t, c.bigger - .9, c.bigger + 1.1)); const out = seg(t, c.bigger - 1.4, c.bigger - .9);
  return <Stage7 t={t} k={.055 + .06 * g}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-160, 60]}>
    {out < 1 && <div style={{position: 'absolute', left: 260, top: 330, opacity: 1 - out}}><div style={fadeUp(t, c.fight - .1, .5, 40)}><Shot src="reuters_rehearing" iw={1580} ih={240} w={1400} t={t} hl={[{x: 330, y: 89, w: 450, h: 62, at: c.fight + .7, d: .5}]} cap="Reuters · October 14, 2026" capAt={c.fight + .3}/></div></div>}
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: seg(t, c.bigger - .9, c.bigger - .5)}}>
      <div style={{transform: `scale(${lerp(.1, 1, g)})`}}><Spark size={640}/></div></AbsoluteFill>
    <div style={{...abs(170, 880), ...fadeUp(t, c.bigger - .9, .4, 14)}}><Chip s={30}>The Pentagon contract · up to $200M</Chip></div>
  </Cam3></Stage7>; };

export const V7P7 = {v7_contract: Contract, v7_access: Access, v7_maduro: Maduro, v7_terms: Terms, v7_reliable: Reliable, v7_pentside: Pentside, v7_week: Week, v7_conscience: Conscience, v7_order: Order, v7_scr: Scr,
  v7_strange: Strange, v7_appstore: Appstore, v7_signups: Signups, v7_advert: Advert, v7_iran: Iran, v7_courts: Courts, v7_bigger: Bigger};
