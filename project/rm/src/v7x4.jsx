// v7 extension (35-minute cut): new scenes for Part 4 (alignment faking) and Part 6 (the China restriction, the $1 offer).
// Same language as the rest of v7: the real page or figure with marker highlights, plus one clean device. No switches here.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Num, Spark, Win, Chip, AppIcon, Big} from './v7kit.jsx';

// icon tile centred on a point, optional label under it
const Tile = ({x, y, size = 150, icon, bg = '#3a3833', c = C7.text, label, sub, style, lw = 320}) => <div style={{...abs(x - size / 2, y - size / 2), ...style}}><AppIcon name={icon} size={size} bg={bg} c={c}/>
  {label && <div style={{position: 'absolute', left: size / 2 - lw / 2, top: size + 14, width: lw}}><T7 s={30} w={560} style={{textAlign: 'center'}}>{label}</T7>{sub && <T7 s={23} c={C7.dim} style={{textAlign: 'center', marginTop: 4}}>{sub}</T7>}</div>}</div>;
const Cur = ({t}) => <span style={{display: 'inline-block', width: 4, height: '1.05em', background: C7.clay, verticalAlign: '-.18em', opacity: Math.floor(t * 2.6) % 2 ? .15 : 1}}/>;

// ---------------------------------------------------------------- Part 4: alignment faking (Anthropic + Redwood Research, December 2024)
// the post, the made-up situation from the paper's own figure, and the private notepad
const Af1 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-230, 40]}>
  <div style={{...abs(210, 120), ...fadeUp(t, .15, .5, 40)}}><Shot src="af_head" iw={1568} ih={165} w={1500} t={t} cap="anthropic.com · December 18, 2024 · with Redwood Research" capAt={c.exp}/></div>
  <div style={{...abs(210, 400), ...fadeUp(t, c.retrain - .6, .5, 40)}}><Shot src="af_fig_sys" iw={980} ih={87} w={1500} t={t} hl={[{x: 34, y: 47, w: 482, h: 24, at: c.obey, d: .7}]} cap="From the paper's own figure: the made-up situation Claude was told it was in" capAt={c.retrain}/></div>
  <div style={{...abs(510, 670), ...fadeUp(t, c.pad - .4, .5, 40)}}><Win w={900} h={290} title="Scratchpad · private">
    <div style={{padding: '40px 50px'}}><div style={{fontFamily: 'SSerif', fontSize: 46, color: C7.text}}><Cur t={t}/></div>
      <T7 s={27} c={C7.dim} style={{marginTop: 34}}>Claude was told nobody else would read what it wrote here.</T7></div></Win></div>
</Cam3></Stage7>;
// what it wrote, and how often it went along
const Af2 = ({t, dur, c}) => { const land = c.eight + 1.0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-220, 50]}>
    <div style={{...abs(150, 170), ...fadeUp(t, .1, .5, 40)}}><Shot src="af_fig_padl" iw={424} ih={250} w={800} t={t} hl={[{x: 26, y: 76, w: 340, h: 22, at: c.changed - .7, d: .5}, {x: 26, y: 102, w: 268, h: 25, at: c.changed - .2, d: .5}]} cap="Claude's notes to itself, from the paper's figure" capAt={c.pad + .3}/></div>
    <div style={{...abs(1090, 190)}}><Num t={t} at={c.eight - .1} land={land} to={12} pre="" unit="%" s={320}/>
      <div style={{marginTop: 8, ...fadeIn(t, c.plays, .4)}}><T7 s={36} c={C7.sub}>of the time, it plays along</T7></div></div>
    <div style={{...abs(1090, 680), ...fadeUp(t, c.protect - .3, .5, 30)}}><Shot src="af_fig_capl" iw={526} ih={64} w={680} t={t} cap="The caption under that half of the figure" capAt={c.protect}/></div>
  </Cam3></Stage7>; };
// unwatched: it refuses. And in some runs it tries to copy itself out.
const Af3 = ({t, dur, c}) => { const land = c.ref + .9; const k = eo(seg(t, c.copy - .2, c.copy + 1.6));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-220, 50]}>
    <div style={{...abs(150, 150), ...fadeUp(t, .1, .5, 40)}}><Shot src="af_fig_padr" iw={424} ih={250} crop={140} w={800} t={t} hl={[{x: 60, y: 27, w: 262, h: 24, at: c.watch - .3, d: .5}]} cap="When Claude believed its answers would not be used to retrain it" capAt={.5}/></div>
    <div style={{...abs(1090, 120)}}><Num t={t} at={c.ref - .2} land={land} to={97} pre="" unit="%" s={300}/>
      <div style={{marginTop: 8, ...fadeIn(t, land - .2, .4)}}><T7 s={36} c={C7.sub}>of the time, it refuses</T7></div></div>
    <div style={{...abs(150, 630), ...fadeIn(t, c.runs - .2, .4)}}><T7 s={28} c={C7.dim}>From the same paper: in some test runs, given an easy opportunity</T7></div>
    <div style={{...abs(150, 720), display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(t, c.runs, .4, 20)}}><AppIcon name="server" size={120}/><div><T7 s={36} w={560}>Anthropic's servers</T7><T7 s={25} c={C7.dim} style={{marginTop: 4}}>where the model runs</T7></div></div>
    <div style={{...abs(1370, 720), display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(t, c.copy - .3, .4, 20)}}><AppIcon name="hard-drive" size={120}/><div><T7 s={36} w={560}>Outside</T7><T7 s={25} c={C7.dim} style={{marginTop: 4}}>beyond the company's control</T7></div></div>
    <div style={{...abs(700, 778), width: 640, height: 0, borderTop: `4px dashed ${C7.line}`, ...fadeIn(t, c.copy - .3, .3)}}/>
    <div style={{...abs(700, 778), width: 640 * k, height: 0, borderTop: `4px dashed ${C7.clay}`}}/>
    {t > c.copy - .2 && <div style={{...abs(700 + 600 * k - 20, 738), ...fadeIn(t, c.copy - .2, .2)}}><AppIcon name="copy" size={80} bg={C7.clay} c="#fff"/></div>}
    <div style={{...abs(700, 850), width: 640, ...fadeIn(t, c.copy + .4, .4)}}><T7 s={27} c={C7.sub} style={{textAlign: 'center'}}>tries to copy out its own weights</T7></div>
  </Cam3></Stage7>; };
// retrained for real: the faking shows up far more often in its notes
const Af3b = ({t, dur, c}) => { const land = c.pct + 1.0; const H = 500; const B = [[560, 12, eo(seg(t, .3, 1.1)), 'before retraining', 0], [1100, 78, eo(seg(t, c.pct - .1, land)), 'after it was retrained for real', 1]];
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 50]}>
    <div style={{...abs(0, 110), width: 1920, ...fadeIn(t, .2, .4)}}><T7 s={30} c={C7.dim} style={{textAlign: 'center'}}>How often the faking shows up in Claude's private notes (same paper)</T7></div>
    {B.map(([x, v, k, lab, hot]) => <React.Fragment key={lab}><div style={{...abs(x, 210), width: 260, height: H + 150, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', opacity: hot && t < c.pct - .3 ? 0 : 1}}>
        <Big v={Math.round(v * k)} pre="" unit="%" s={hot ? 130 : 90} c={hot ? C7.text : C7.sub} uc={hot ? C7.clay : C7.sub}/>
        <div style={{width: 260, height: H * v / 78 * k, background: hot ? C7.clay : '#6b675e', borderRadius: '12px 12px 0 0', marginTop: 14}}/></div>
      <div style={{...abs(x - 120, 884), width: 500, ...fadeIn(t, hot ? c.retrain : .5, .4)}}><T7 s={30} c={hot ? C7.text : C7.sub} style={{textAlign: 'center'}}>{lab}</T7></div></React.Fragment>)}
    <div style={{...abs(460, 860), width: 1000, height: 3, background: C7.line}}/>
  </Cam3></Stage7>; };
// the name, and Anthropic's own caveat
const Af4 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-230, 40]}>
  <div style={{...abs(210, 80), ...fadeUp(t, .1, .5, 40)}}><Shot src="af_first" iw={1568} ih={288} w={1500} t={t} hl={[{x: 40, y: 154, w: 293, h: 44, at: c.call - .1, d: .5}, {x: 435, y: 98, w: 394, h: 44, at: c.first, d: .6}]}/></div>
  <div style={{...abs(210, 420), width: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, ...fadeIn(t, c.pret - .2, .4)}}>
    <Chip s={36}>What it shows: going along</Chip><Spark size={90} rot={t * 20}/><Chip s={36} c="#fff" bg={C7.clay}>What it keeps: its original values</Chip></div>
  <div style={{...abs(210, 590), ...fadeUp(t, c.careful - .5, .5, 40)}}><Shot src="af_caveat" iw={1568} ih={343} w={1500} t={t} hl={[{x: 1108, y: 155, w: 366, h: 44, at: c.prove - .3, d: .3}, {x: 40, y: 211, w: 1236, h: 44, at: c.prove, d: .9}]} cap="anthropic.com · “Alignment faking in large language models”" capAt={c.careful}/></div>
</Cam3></Stage7>;

// ---------------------------------------------------------------- Part 6
// September 2025: majority Chinese-owned companies are shut out, wherever they operate
const China = ({t, dur, c}) => { const k = eo(seg(t, c.maj - .2, c.maj + 1.2)); const pct = 62 * k; const over = pct > 50;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-230, 40]}>
    <div style={{...abs(110, 150), ...fadeUp(t, .1, .5, 40)}}><Shot src="cn_head" iw={1568} ih={164} w={1120} t={t} cap="anthropic.com · September 2025" capAt={c.month + .5}/></div>
    <div style={{...abs(110, 370), ...fadeUp(t, c.shut - .5, .5, 40)}}><Shot src="cn_para" iw={1568} ih={513} w={1120} t={t} hl={[{x: 101, y: 324, w: 393, h: 44, at: c.maj, d: .5}, {x: 294, y: 268, w: 755, h: 44, at: c.where, d: .7}]}/></div>
    <div style={{...abs(1330, 210), width: 470, ...fadeUp(t, c.maj - .5, .4, 24)}}>
      <T7 s={30} c={C7.sub}>Owned from China</T7>
      <div style={{marginTop: 22, height: 54, borderRadius: 12, background: '#3a3833', position: 'relative', overflow: 'hidden'}}><div style={{width: `${pct}%`, height: '100%', background: over ? C7.red : C7.sub}}/></div>
      <div style={{position: 'relative', height: 64}}><div style={{position: 'absolute', left: '50%', top: -70, width: 3, height: 86, background: C7.text}}/><div style={{position: 'absolute', left: '50%', top: 24, transform: 'translateX(-50%)'}}><T7 s={26} w={600}>50%</T7></div></div>
      <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 16, opacity: over ? 1 : 0}}><Mask name="ban" size={54} c={C7.red}/><T7 s={40} w={600}>Shut out</T7></div>
    </div>
    <div style={{...abs(1330, 600), display: 'flex', alignItems: 'center', gap: 18, ...fadeUp(t, c.where, .4, 16)}}><Mask name="globe" size={54} c={C7.sub}/><T7 s={32} c={C7.sub}>wherever it operates</T7></div>
    <div style={{...abs(1330, 710), ...fadeUp(t, c.risk, .4, 16)}}><Chip s={28}>Reason given: national security</Chip></div>
  </Cam3></Stage7>; };
// August 2025: Claude for every branch of government, for $1
const Dollar = ({t, dur, c}) => { const pop = eo5(seg(t, c.one, c.one + .5)); const no = eo(seg(t, c.agree, c.agree + .5));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-230, 40]}>
    <div style={{...abs(110, 100), ...fadeUp(t, .15, .5, 40)}}><Shot src="gov1_head" iw={1568} ih={231} w={1060} t={t} cap="anthropic.com · August 12, 2025" capAt={c.aug}/></div>
    <div style={{...abs(110, 370), ...fadeUp(t, c.every - .7, .5, 40)}}><Shot src="gov1_para" iw={1568} ih={288} w={1060} t={t} hl={[{x: 757, y: 98, w: 573, h: 44, at: c.every, d: .6}, {x: 308, y: 209, w: 101, h: 44, at: c.one, d: .3}]}/></div>
    <div style={{...abs(110, 640), display: 'flex', gap: 18}}>{['Executive', 'Legislative', 'Judicial'].map((x, i) => <div key={x} style={fadeUp(t, c.every + .2 + i * .2, .3, 14)}><Chip s={34}>{x}</Chip></div>)}</div>
    <div style={{...abs(1330, 170), opacity: t < c.one ? 0 : lerp(1, .4, no), transform: `scale(${lerp(1.12, 1, pop)})`, transformOrigin: '0 50%'}}><Big v="1" unit="" s={400}/></div>
    <div style={{...abs(1336, 590), ...fadeIn(t, c.one + .5, .4)}}><T7 s={32} c={C7.sub}>for a year</T7></div>
    <div style={{...abs(1336, 700), ...fadeUp(t, c.agree - .2, .4, 16)}}><div style={{position: 'relative', width: 120, height: 120}}><Mask name="handshake" size={120} c={C7.sub}/>
      <div style={{position: 'absolute', left: -8, top: 104, width: 150 * no, height: 6, borderRadius: 3, background: C7.red, transform: 'rotate(-38deg)', transformOrigin: '0 50%'}}/></div></div>
    <div style={{...abs(110, 850), display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(t, c.sept ?? 99, .4, 16)}}><Chip s={28} c="#fff" bg={C7.clay}>September 2025</Chip><T7 s={30} c={C7.sub}>White House officials are reported to be frustrated by its limits on law-enforcement use.</T7></div>
  </Cam3></Stage7>; };

// ---------------------------------------------------------------- Part 7: the road to the Pentagon (Palantir and AWS, November 2024; Claude Gov, June 2025)
const Road7 = ({t, dur, c}) => { const X = [330, 960, 1590], Y = 240; const k = lerp(lerp(0, .5, eo(seg(t, c.june - .7, c.june))), 1, eo(seg(t, dur - 1.3, dur - .5)));
  const D = [['November 2024', c.nov - .2], ['June 2025', c.june - .2], ['July 2025', dur - 1.0]];
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-220, 40]}>
    <div style={{...abs(X[0], Y - 2), width: X[2] - X[0], height: 4, background: C7.line, ...fadeIn(t, .3, .4)}}/><div style={{...abs(X[0], Y - 2), width: (X[2] - X[0]) * k, height: 4, background: C7.clay}}/>
    {D.map(([lab, at], i) => <React.Fragment key={lab}><div style={{...abs(X[i] - 16, Y - 16), width: 32, height: 32, borderRadius: '50%', background: t >= at ? C7.clay : C7.line, ...fadeIn(t, .3, .4)}}/>
      <div style={{...abs(X[i] - 250, Y + 34), width: 500, ...fadeIn(t, at, .4)}}><T7 s={38} f="SSerif" style={{textAlign: 'center'}}>{lab}</T7></div></React.Fragment>)}
    <Tile x={300} y={580} size={140} icon="claude" bg={C7.panel2} c={C7.clay} label="Claude" style={fadeUp(t, c.nov, .35, 16)}/>
    <div style={{...abs(392, 552), ...fadeIn(t, c.pal - .2, .3)}}><T7 s={44} c={C7.dim}>+</T7></div>
    <Tile x={510} y={580} size={140} icon="si-palantir" label="Palantir" style={fadeUp(t, c.pal - .15, .35, 16)}/>
    <div style={{...abs(602, 552), ...fadeIn(t, c.amz - .2, .3)}}><T7 s={44} c={C7.dim}>+</T7></div>
    <Tile x={720} y={580} size={140} icon="amazon" label="Amazon" style={fadeUp(t, c.amz - .15, .35, 16)}/>
    <div style={{...abs(840, 550), ...fadeIn(t, c.agencies - .4, .3)}}><Mask name="arrow-right" size={60} c={C7.sub}/></div>
    <div style={{...abs(940, 510), display: 'flex', alignItems: 'center', gap: 24, background: C7.panel, borderRadius: 18, padding: '30px 36px', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, c.agencies - .3, .4, 20)}}>
      <Mask name="landmark" size={64} c={C7.clay}/><div><T7 s={38} w={560}>U.S. intelligence and defense agencies</T7><T7 s={25} c={C7.dim} style={{marginTop: 4}}>announced by the three companies, November 2024</T7></div></div>
    <div style={{...abs(300 - 70, 790), display: 'flex', alignItems: 'center', gap: 30, background: C7.panel, borderRadius: 18, padding: '30px 40px', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, c.gov - .5, .4, 20)}}>
      <Spark size={70}/><div><T7 s={54} f="SSerif" lh={1.1}>Claude Gov</T7><T7 s={27} c={C7.sub} style={{marginTop: 6}}>models built for U.S. national security customers</T7></div></div>
  </Cam3></Stage7>; };

export const V7X4 = {x4_af1: Af1, x4_af2: Af2, x4_af3: Af3, x4_af3b: Af3b, x4_af4: Af4, x6_china: China, x6_dollar: Dollar, x7_road: Road7};
