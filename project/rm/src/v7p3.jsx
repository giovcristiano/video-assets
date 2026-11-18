// v7: Part 3 (Catch-Up), rebuilt on real captures + Claude's interface. Scene keys are prefixed v3_.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, abs} from './v6kit.jsx';
import {Track} from './h1kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, UserMsg, Reply, Sys, Avatar, Mid, Full, Row, Cal} from './v7kit.jsx';

const Chip = ({children, c = C7.sub, bg = '#3a3833', s = 26}) => <div style={{background: bg, borderRadius: s * .5, padding: `${s * .28}px ${s * .7}px`, whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: s * .4}}>{children}</div>;
const Panel = ({x, y = 450, w = 700, h = 500, title, children, style}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: C7.panel, borderRadius: 20, boxShadow: '0 40px 100px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', padding: '30px 40px', boxSizing: 'border-box', ...style}}>{title && <T7 s={28} c={C7.sub}>{title}</T7>}{children}</div>;

// the switch from Part 2 finally goes on
const Launch = ({t, dur, c}) => { const k = eo5(seg(t, c.launch, c.launch + .25));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[6, -3]} z={[-200, 90]}>
    <div style={{position: 'absolute', left: 360, top: 170}}><Win w={1200} h={330} title="Claude"><div style={{padding: '20px 64px'}}>
      <Row t={t} at={.05} label="Released to the public" sub={k > .5 ? 'March 14, 2023' : 'held back since summer 2022'} subc={k > .5 ? C7.clay : C7.dim} k={k} w={1072} s={58} last/></div></Win></div>
    <div style={{position: 'absolute', left: 360, top: 600, ...fadeUp(t, c.launch - .1, .5, 40)}}><Shot src="ant_intro_claude_head" iw={1568} ih={153} w={1200} t={t} cap="anthropic.com · March 14, 2023" capAt={c.mar}/></div>
  </Cam3></Stage7>; };

// Constitutional AI, in their own words
const PARA = {src: 'ant_constitution_para', iw: 1505, ih: 284};
const Const1 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-230, 60]}>
  <div style={{position: 'absolute', left: 210, top: 190, ...fadeUp(t, .05, .5, 40)}}><Shot src="ant_constitution_head" iw={1568} ih={140} w={1500} t={t} cap="anthropic.com · May 9, 2023" capAt={.5}/></div>
  <div style={{position: 'absolute', left: 210, top: 480, ...fadeUp(t, c.cai - 1.3, .5, 40)}}><Shot {...PARA} w={1500} t={t} hl={[{x: 40, y: 65, w: 323, h: 44, at: c.cai, d: .5}]}/></div>
</Cam3></Stage7>;
// graded by people vs checked against written principles
const Const2 = ({t, dur, c}) => { const GREY = 'rgba(120,120,120,.38)';
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -3]} z={[-200, 50]}>
    <div style={{position: 'absolute', left: 210, top: 70}}><Shot {...PARA} w={1500} t={t} hl={[{x: 40, y: 65, w: 323, h: 44, at: -1}, {x: 545, y: 120, w: 850, h: 44, at: 1.2, d: .9, c: GREY}, {x: 40, y: 175, w: 395, h: 44, at: 2.0, d: .5, c: GREY}, {x: 1186, y: 65, w: 242, h: 44, at: c.prin, d: .3}, {x: 40, y: 120, w: 488, h: 44, at: c.prin + .3, d: .5}]}/></div>
    <Panel x={210} y={440} title="Graded by people" style={{opacity: lerp(1, .45, seg(t, c.claude, c.claude + .5))}}>
      {[0, 1, 2, 3].map(i => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 30, ...fadeUp(t, .5 + i * .28, .3, 12)}}>
        <div style={{flex: 1, height: 20, borderRadius: 10, background: '#45433e'}}/><Mask name="user" size={44} c={C7.sub}/><Mask name={i === 2 ? 'thumbs-down' : 'thumbs-up'} size={44} c={C7.sub}/></div>)}
    </Panel>
    <Panel x={1010} y={440} title="Checked against written principles" style={fadeUp(t, c.claude - .2, .5, 30)}>
      <div style={{display: 'flex', gap: 34, marginTop: 34}}>
        <div style={{width: 190, flexShrink: 0}}><Mask name="scroll-text" size={170} c={C7.clay}/></div>
        <div style={{flex: 1}}>{[0, 1, 2, 3].map(i => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 34, ...fadeUp(t, c.prin + i * .2, .3, 12)}}>
          <div style={{flex: 1, height: 20, borderRadius: 10, background: '#45433e'}}/><Mask name="check" size={44} c={C7.clay}/></div>)}</div>
      </div>
      <div style={{marginTop: 4, ...fadeUp(t, c.con, .5, 16)}}><T7 s={56} f="SSerif" w={480}>A constitution</T7></div>
    </Panel>
  </Cam3></Stage7>; };

// the race again. power: still far behind. warning: the leader pulls away. win: Anthropic decides to run.
const LANES = [{c: '#8a8076', s: 44, dy: -84}, {c: C7.sub, s: 52, dy: 0, icon: 'openai'}, {c: '#8a8076', s: 44, dy: 84}];
const Race = ({t, Y, X0 = 300, X1 = 1680, lead, sp, spv = .05, gap}) => { const X = p => lerp(X0, X1, clamp(p));
  return <>
    <Track t={t} y={Y} x0={X0} x1={X1} runners={[{...LANES[0], pos: lead - .16, v: .5}, {...LANES[1], pos: lead, v: .7}, {...LANES[2], pos: lead - .24, v: .45}, {c: C7.clay, icon: 'claude', s: 110, pos: sp, dy: 190, v: spv}]}/>
    {lead < 1.02 && <div style={{...abs(X(lead) - 150, Y - 172), width: 300}}><T7 s={30} c={C7.text} w={560} style={{textAlign: 'center'}}>ChatGPT</T7></div>}
    <div style={{...abs(X(sp) + 86, Y + 190 - 22)}}><T7 s={34} c={C7.clay} w={600}>Anthropic</T7></div>
    {gap && <><div style={{...abs(X(sp) + 60, Y + 310), width: Math.max(0, X(Math.min(1, lead)) - X(sp) - 60), height: 3, background: C7.line}}/>
      <div style={{...abs((X(sp) + X(Math.min(1, lead))) / 2 - 150, Y + 326), width: 300}}><T7 s={28} c={C7.sub} style={{textAlign: 'center'}}>the gap</T7></div></>}
  </>; };
const Power = ({t, dur, c}) => { const ph = seg(t, c.cp - .45, c.cp + .15);
  return <AbsoluteFill style={{background: C7.bg}}>
    <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 2]} ry={[3, -3]} z={[120, 300]}><Race t={t} Y={520} lead={.84 + .03 * t / dur} sp={.26 + .01 * t / dur} gap/></Cam3></Stage7>
    {ph > 0 && <AbsoluteFill style={{opacity: ph}}><Full vid="V02_pexels_2" t={t - c.cp + .45} dur={dur - c.cp + .45} from={1.03} to={1.1} dim={.15} vfrom={1}/></AbsoluteFill>}
  </AbsoluteFill>; };
const Warning = ({t, dur, c}) => { const run = eo(seg(t, c.ahead - .2, dur + 1)); const sw = eo(seg(t, c.warn - .3, c.warn + .4));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 1]} ry={[-4, 3]} z={[-200, 60]}>
    <div style={{position: 'absolute', left: 180, top: 100, opacity: sw, transform: `translateY(${(1 - sw) * 40}px)`}}><Shot src="tc_far" iw={1392} ih={228} w={1560} t={t}
      hl={[{x: 986, y: 90, w: 294, h: 42, at: c.dec, d: .4}, {x: 32, y: 144, w: 128, h: 42, at: c.dec + .4, d: .2}, {x: 282, y: 144, w: 616, h: 42, at: c.ahead, d: .8}]} cap="Anthropic's pitch deck, as quoted by TechCrunch · April 6, 2023" capAt={c.warn + .3}/></div>
    <Race t={t} Y={690} lead={.86 + .5 * run} sp={.27}/>
  </Cam3></Stage7>; };
const WinIt = ({t, dur, c}) => { const go = eo(seg(t, c.win, dur + 1.2));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 2]} ry={[3, -3]} z={[120, 320]}><Race t={t} Y={520} lead={.9} sp={.27 + .46 * go} spv={.05 + go}/></Cam3></Stage7>; };

// the leaked plan: TechCrunch's headline, the number, the claim
const Deck = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[7, -3]} z={[-240, 80]}><Mid>
  <div style={fadeUp(t, .05, .5, 40)}><Shot src="tc_5b_head" iw={1568} ih={252} w={1500} t={t} dark cap="TechCrunch · April 6, 2023 · from company documents it obtained" capAt={c.leak}/></div></Mid></Cam3></Stage7>;
const Five = ({t, dur, c}) => { const land = c.bn + 1.0; const k = eo(seg(t, c.ten, c.ten + 1.2));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-230, 60]}>
    <div style={{...abs(190, 90)}}><div style={fadeIn(t, .2, .4)}><T7 s={30} c={C7.sub}>The plan: raise as much as</T7></div><div style={{height: 230}}><Num t={t} at={c.bn - .1} land={land} to={5} s={230}/></div></div>
    <div style={{position: 'absolute', left: 190, top: 420, ...fadeUp(t, c.ten - 1.0, .5, 40)}}><Shot src="tc_ten" iw={1392} ih={284} w={1240} t={t} hl={[{x: 630, y: 92, w: 386, h: 42, at: c.ten, d: .5}]} cap="TechCrunch · April 6, 2023" capAt={c.ten - .6}/></div>
    <div style={{...abs(190, 790), width: 1540, ...fadeIn(t, c.ten - .2, .4)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}><div style={{width: 140, height: 38, borderRadius: 8, background: C7.sub}}/><T7 s={30} c={C7.sub}>the most powerful AI of 2023</T7></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 24}}><div style={{width: lerp(140, 1400, k), height: 38, borderRadius: 8, background: C7.clay}}/><T7 s={30} w={600}>{Math.round(lerp(1, 10, k))}x</T7></div>
    </div>
  </Cam3></Stage7>; };

// the two giants without a champion
const Giant = ({t, at, icon, name, champ, hot, pulse}) => <div style={{width: 480, height: 400, background: C7.panel, borderRadius: 22, boxShadow: `0 40px 100px rgba(0,0,0,.6), 0 0 0 ${hot > 0 ? 3 : 1}px ${hot > 0 ? hexA(C7.clay, hot) : 'rgba(255,255,255,.08)'}`, padding: '44px 40px', boxSizing: 'border-box', ...fadeUp(t, at, .4, 30)}}>
  <Mask name={icon} size={88} c={C7.text}/><T7 s={52} f="SSerif" style={{marginTop: 22}}>{name}</T7>
  <T7 s={25} c={C7.dim} style={{marginTop: 30}}>Its AI lab</T7>
  <div style={{marginTop: 12, height: 62, borderRadius: 14, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 14, background: champ ? '#3a3833' : 'transparent', border: champ ? 'none' : `2.5px dashed ${hexA(C7.clay, .35 + .45 * pulse)}`}}>
    {champ && <><Mask name="openai" size={34} c={C7.text}/><T7 s={30} w={560}>OpenAI</T7></>}</div></div>;
const Giants = ({t, dur, c}) => { const hot = seg(t, c.two, c.two + .3); const pulse = t > c.champ ? .5 + .5 * Math.sin((t - c.champ) * 7) : 0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-60, 160]}><Mid><div style={{display: 'flex', gap: 50}}>
    <Giant t={t} at={.15} icon="microsoft" name="Microsoft" champ hot={0}/><Giant t={t} at={.35} icon="amazon" name="Amazon" hot={hot} pulse={pulse}/><Giant t={t} at={.55} icon="google" name="Google" hot={hot} pulse={pulse}/>
  </div></Mid></Cam3></Stage7>; };

// Amazon: $4B, then another $4B (both from Anthropic's own posts)
const Amazon = ({t, dur, c}) => { const l1 = c.four + .9, l2 = c.eight + .7;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[6, -4]} z={[-230, 60]}>
    <div style={{position: 'absolute', left: 130, top: 80, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_amazon_head" iw={1568} ih={150} w={1100} t={t} cap="anthropic.com · September 25, 2023" capAt={.6}/></div>
    <div style={{position: 'absolute', left: 130, top: 290, ...fadeUp(t, c.four - 1.6, .5, 40)}}><Shot src="ant_amazon_p1" iw={1505} ih={381} crop={140} w={1100} t={t} hl={[{x: 966, y: 35, w: 161, h: 44, at: c.four, d: .4}]}/></div>
    <div style={{position: 'absolute', left: 130, top: 520, ...fadeUp(t, c.another - .3, .5, 40)}}><Shot src="ant_aws2_para" iw={1505} ih={385} crop={300} w={1100} t={t} hl={[{x: 915, y: 145, w: 161, h: 44, at: c.another + .6, d: .4}, {x: 860, y: 257, w: 156, h: 44, at: c.eight, d: .4}]} cap="anthropic.com · November 22, 2024" capAt={c.another + .2}/></div>
    <div style={{...abs(1340, 250), ...fadeIn(t, .3, .4)}}><Mask name="amazon" size={110} c={C7.text}/></div>
    <div style={{...abs(1330, 400)}}>{t < c.eight - .05 ? <Num t={t} at={c.four - .1} land={l1} to={4} s={240}/> : <Num t={t} at={c.eight - .05} land={l2} from={4} to={8} s={240}/>}</div>
    <div style={{...abs(1340, 660), ...fadeIn(t, l2, .4)}}><T7 s={34} c={C7.sub}>in total</T7></div>
  </Cam3></Stage7>; };
const Google = ({t, dur, c}) => { const l1 = c.two + .8, l2 = c.another + .7;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 3]} z={[-200, 70]}>
    <div style={{...abs(230, 300), ...fadeIn(t, .1, .3)}}><Mask name="google" size={150} c={C7.text}/></div>
    <div style={{...abs(450, 240)}}>{t < c.another - .05 ? <Num t={t} at={c.two - .15} land={l1} to={2} s={300}/> : <Num t={t} at={c.another - .05} land={l2} from={2} to={3} s={300}/>}</div>
    <div style={{...abs(1200, 290), width: 500}}>
      {[['October 2023', 'up to $2B', c.two], ['January 2025', '+ $1B', c.another]].map(([a, b, at]) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '20px 0', borderBottom: `1px solid ${C7.line}`, ...fadeUp(t, at, .35, 14)}}><T7 s={34} c={C7.sub}>{a}</T7><T7 s={40} w={600}>{b}</T7></div>)}
      <div style={{marginTop: 22, ...fadeIn(t, c.two + .3, .4)}}><T7 s={25} c={C7.dim}>as reported at the time</T7></div></div>
  </Cam3></Stage7>; };

// the strings: main cloud provider, and the money loops back
const Strings = ({t, dur, c}) => { const A = [470, 760], B = [1450, 760]; const d1 = (t - c.str) % 2.6 / 2.6, d2 = (t - c.back) % 2.2 / 2.2; const on2 = t > c.back;
  const Node = ({p, children, label}) => <div style={{...abs(p[0] - 150, p[1] - 80), width: 300, height: 160, borderRadius: 22, background: C7.panel, boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>{children}
    <div style={{position: 'absolute', top: 178, left: -50, width: 400}}><T7 s={30} c={C7.sub} style={{textAlign: 'center'}}>{label}</T7></div></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[5, -3]} z={[-210, 60]}>
    <div style={{position: 'absolute', left: 210, top: 80, ...fadeUp(t, c.cloud - 1.4, .5, 40)}}><Shot src="ant_amazon_p2" iw={1505} ih={326} crop={140} w={1500} t={t} hl={[{x: 546, y: 35, w: 392, h: 44, at: c.cloud, d: .5}]} cap="anthropic.com · September 25, 2023" capAt={c.cloud - .8}/></div>
    <div style={fadeIn(t, c.str - .3, .5)}>
      <div style={{...abs(A[0] + 150, A[1] - 42), width: B[0] - A[0] - 300, height: 4, background: C7.line}}/>
      <div style={{...abs(A[0] + 150, A[1] + 38), width: B[0] - A[0] - 300, height: 4, background: on2 ? C7.line : 'transparent'}}/>
      <div style={{...abs((A[0] + B[0]) / 2 - 200, A[1] - 96), width: 400}}><T7 s={28} c={C7.text} style={{textAlign: 'center'}}>investment  →</T7></div>
      <div style={{...abs((A[0] + B[0]) / 2 - 200, A[1] + 54), width: 400, ...fadeIn(t, c.back, .4)}}><T7 s={28} c={C7.clay} w={560} style={{textAlign: 'center'}}>←  cloud bills</T7></div>
      {t > c.str && <div style={{...abs(lerp(A[0] + 150, B[0] - 150, d1) - 13, A[1] - 53), width: 26, height: 26, borderRadius: '50%', background: C7.text}}/>}
      {on2 && <div style={{...abs(lerp(B[0] - 150, A[0] + 150, d2) - 13, A[1] + 27), width: 26, height: 26, borderRadius: '50%', background: C7.clay}}/>}
      <Node p={A} label="Amazon and Google"><Mask name="amazon" size={76} c={C7.text}/><Mask name="google" size={70} c={C7.text}/></Node>
      <Node p={B} label="Anthropic"><Spark size={90}/></Node>
    </div>
  </Cam3></Stage7>; };

// the Responsible Scaling Policy: the post, the commitment, the levels
const Rsp = ({t, dur, c}) => { const lock = seg(t, c.safe, c.safe + .3);
  const Lv = ({n, sub, at, st}) => <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '17px 0', borderBottom: `1px solid ${C7.line}`, ...fadeUp(t, at, .3, 12)}}>
    <T7 s={34} w={600} style={{width: 120}}>ASL-{n}</T7><T7 s={24} c={C7.dim} style={{flex: 1}}>{sub}</T7>
    {st === 'ok' ? <Mask name="check" size={40} c={C7.sub}/> : <Mask name={lock > .5 ? 'lock' : 'lock-open'} size={40} c={lock > .5 ? C7.clay : C7.sub}/>}</div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 4]} z={[-230, 50]}>
    <div style={{position: 'absolute', left: 120, top: 90, ...fadeUp(t, .3, .5, 40)}}><Shot src="ant_rsp_head" iw={1568} ih={150} w={1120} t={t} hl={[{x: 748, y: 42, w: 690, h: 70, at: c.rsp, d: .7}]} cap="anthropic.com · September 19, 2023" capAt={1.0}/></div>
    <div style={{position: 'absolute', left: 120, top: 330, ...fadeUp(t, c.rsp + 2.0, .5, 40)}}><Shot src="ant_rsp_para" iw={1505} ih={300} w={1120} t={t} hl={[{x: 548, y: 145, w: 396, h: 44, at: c.lev - .9, d: .4}, {x: 950, y: 145, w: 495, h: 44, at: c.lev - .5, d: .5}, {x: 40, y: 202, w: 381, h: 44, at: c.lev, d: .4}]}/></div>
    <div style={{position: 'absolute', left: 1310, top: 150, ...fadeUp(t, c.lev - 1.6, .5, 40)}}><Win w={500} h={470} title="AI Safety Levels"><div style={{padding: '8px 34px'}}>
      <Lv n={1} sub="no meaningful risk" at={c.lev - 1.3} st="ok"/><Lv n={2} sub="models of 2023" at={c.lev - 1.1} st="ok"/><Lv n={3} sub="needs stronger safeguards" at={c.lev - .9}/><Lv n={4} sub="not yet defined" at={c.lev - .7}/></div></Win></div>
  </Cam3></Stage7>; };

// November 2023: the weekend
const Nov23 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 1]} ry={[5, -3]} z={[-220, 60]}><Mid>
  <div><Cal t={t} title="November 2023" days={30} first={2} w={880} marks={{17: {at: c.str, c: C7.clay, fill: true}, 18: {at: c.str + .25, c: C7.clay}, 19: {at: c.str + .5, c: C7.clay}}}/>
    <div style={{marginTop: 18, height: 40, ...fadeIn(t, c.str + .8, .4)}}><T7 s={30} c={C7.sub} style={{textAlign: 'center'}}>Friday the 17th</T7></div></div></Mid></Cam3></Stage7>;
// OpenAI's own announcement
const Fired = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-240, 70]}>
  <div style={{position: 'absolute', left: 250, top: 70, ...fadeUp(t, .1, .45, 40)}}><Shot src="oai_fired_head" iw={1568} ih={407} w={1250} t={t} dark cap="openai.com" capAt={c.fires}/></div>
  <div style={{position: 'absolute', left: 500, top: 590, ...fadeUp(t, c.altman - .5, .45, 40)}}><Shot src="oai_fired_para" iw={1188} ih={340} w={1160} t={t} dark hl={[{x: 592, y: 92, w: 354, h: 40, at: c.altman + .3, d: .5}]}/></div>
</Cam3></Stage7>;

// the board turns to Dario (as reported)
const REP = 'Reported by The Information and Reuters · November 2023';
const Turn = ({t, dur, c}) => { const k = eo(seg(t, c.turn, c.turn + 1.1)); const x0 = 560, x1 = 1290, y = 470;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 1]} ry={[-5, 3]} z={[-200, 70]}>
    <div style={{...abs(x0 - 250, y - 110), width: 220, height: 220, borderRadius: '50%', background: C7.panel2, boxShadow: `0 0 0 3px ${C7.line}, 0 30px 70px rgba(0,0,0,.6)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...fadeIn(t, .1, .4)}}><Mask name="openai" size={120} c={C7.text}/></div>
    <div style={{...abs(x0 - 340, y + 140), width: 400, ...fadeIn(t, .2, .4)}}><T7 s={42} f="SSerif" style={{textAlign: 'center'}}>OpenAI's board</T7></div>
    <div style={{...abs(x0, y - 2), width: (x1 - x0) * k, height: 4, background: C7.clay}}/>
    {k > 0 && k < 1 && <div style={{...abs(lerp(x0, x1, k) - 12, y - 12), width: 24, height: 24, borderRadius: '50%', background: C7.clay}}/>}
    <div style={{...abs(x1 + 30, y - 110), ...fadeIn(t, c.turn - .3, .4)}}><Avatar src="a/photos/P01_1.jpg" size={220} pos="46% 24%" ring={k >= 1 ? C7.clay : C7.line}/></div>
    <div style={{...abs(x1 - 60, y + 140), width: 400, ...fadeIn(t, c.turn, .4)}}><T7 s={42} f="SSerif" style={{textAlign: 'center'}}>Dario Amodei</T7></div>
    <div style={{...abs(0, 840), width: 1920, ...fadeIn(t, c.rep, .4)}}><T7 s={27} c={C7.dim} style={{textAlign: 'center'}}>{REP}</T7></div>
  </Cam3></Stage7>; };
// what they asked; and the answer. no: both switches go off
const Offer = ({t, dur, c, no}) => { const C = k => c[k] ?? -9; const k = no ? .45 * (1 - eo5(seg(t, C('no'), C('no') + .18))) : 1; const off = no && t >= C('no') + .15;
  const kk = at => no ? k : .45 * eo(seg(t, at, at + .6));
  return <Stage7 t={t} light={off ? C7.red : C7.clay}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={no ? [-3, 4] : [5, -3]} z={no ? [60, 140] : [-200, 60]}><Mid>
    <div><Win w={1300} h={470} title="What OpenAI's board asked"><div style={{padding: '10px 70px'}}>
      <Row t={t} at={no ? -1 : C('ceo') - .3} label="Take over as CEO of OpenAI" sub={off ? 'Declined' : 'asked'} subc={off ? C7.red : C7.dim} k={kk(C('ceo'))} w={1160} s={48}/>
      <Row t={t} at={no ? -1 : C('merge') - .3} label="Merge OpenAI and Anthropic" sub={off ? 'Declined' : 'asked'} subc={off ? C7.red : C7.dim} k={kk(C('merge'))} w={1160} s={48} last/></div></Win>
      <div style={{marginTop: 26}}><T7 s={27} c={C7.dim} style={{textAlign: 'center'}}>{REP}</T7></div></div>
  </Mid></Cam3></Stage7>; };
// the man who walked out (OpenAI's own 2020 post) is offered the keys
const Keys = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[6, -4]} z={[-230, 70]}>
  <div style={{position: 'absolute', left: 130, top: 250, ...fadeUp(t, .1, .5, 40)}}><Shot src="oai_org_para" iw={1224} ih={364} w={1010} t={t} dark
    hl={[{x: 488, y: 48, w: 208, h: 42, at: c.walked - .3, d: .4}, {x: 988, y: 48, w: 112, h: 42, at: c.walked + .1, d: .25}, {x: 44, y: 104, w: 120, h: 42, at: c.walked + .3, d: .25}]} cap="openai.com · December 29, 2020" capAt={.5}/></div>
  <div style={{...abs(1330, 230), ...fadeIn(t, c.keys - 1.4, .5)}}><Avatar src="a/photos/P01_1.jpg" size={260} pos="46% 24%"/></div>
  <div style={{...abs(1620, 300), ...fadeUp(t, c.keys, .5, 30)}}><Mask name="key-round" size={130} c={C7.clay}/></div>
  <div style={{...abs(1290, 540), width: 520, ...fadeIn(t, c.keys + .2, .4)}}><T7 s={40} f="SSerif" style={{textAlign: 'center'}}>CEO of OpenAI?</T7><T7 s={26} c={C7.dim} style={{textAlign: 'center', marginTop: 10}}>November 2023, as reported</T7></div>
</Cam3></Stage7>;

// Altman is back (OpenAI's post); Anthropic goes back to training
const Back = ({t, dur, c}) => { const p = .34 * eo(seg(t, c.model - .2, dur + 3));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 3]} z={[-230, 60]}>
    <div style={{position: 'absolute', left: 310, top: 70, ...fadeUp(t, c.back - .9, .5, 40)}}><Shot src="oai_altman_returns" iw={1568} ih={390} w={1300} t={t} dark cap="openai.com" capAt={c.back}/></div>
    <div style={{position: 'absolute', left: 360, top: 600, ...fadeUp(t, c.model - .9, .5, 40)}}><Win w={1200} h={300}><div style={{padding: '50px 66px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Spark size={70} rot={t * 120}/><T7 s={50} f="SSerif">Training the next Claude</T7></div>
      <div style={{marginTop: 40, height: 16, borderRadius: 8, background: '#3a3833', overflow: 'hidden'}}><div style={{width: `${p * 100}%`, height: '100%', background: C7.clay}}/></div>
    </div></Win></div>
  </Cam3></Stage7>; };

export const V7P3 = {v3_launch: Launch, v3_const1: Const1, v3_const2: Const2, v3_power: Power, v3_deck: Deck, v3_five: Five, v3_warning: Warning, v3_win: WinIt, v3_giants: Giants, v3_amazon: Amazon, v3_google: Google,
  v3_strings: Strings, v3_rsp: Rsp, v3_nov23: Nov23, v3_fired: Fired, v3_turn: Turn, v3_offer: Offer, v3_keys: Keys, v3_back: Back};
