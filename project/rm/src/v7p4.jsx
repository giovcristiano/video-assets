// v7: Part 4 (The Breakthrough), rebuilt on real captures + Claude's interface. Scene keys are prefixed v4_.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, Clip, Net, abs} from './v6kit.jsx';
import {Track} from './h1kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, UserMsg, Reply, Sys, Avatar, Toast, Mid, Full, Row} from './v7kit.jsx';

const Chip = ({children, c = C7.text, bg = '#3a3833', s = 30, style}) => <div style={{background: bg, borderRadius: s * .5, padding: `${s * .3}px ${s * .75}px`, whiteSpace: 'nowrap', display: 'inline-flex', ...style}}><T7 s={s} c={c} w={540}>{children}</T7></div>;
const Slider = ({k, label, val, w = 900, hot}) => <div style={{width: w}}>
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><T7 s={30} c={C7.sub}>{label}</T7><T7 s={34} w={620} c={hot ? C7.clay : C7.text}>{val}</T7></div>
  <div style={{marginTop: 24, height: 10, borderRadius: 5, background: '#45433e', position: 'relative'}}><div style={{width: `${k * 100}%`, height: '100%', borderRadius: 5, background: C7.clay}}/>
    <div style={{position: 'absolute', left: `calc(${k * 100}% - 20px)`, top: -15, width: 40, height: 40, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,.5)'}}/></div></div>;

// Claude 3: the post, the claim, the real table
const Claude3 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[6, -4]} z={[-230, 50]}>
  <div style={{position: 'absolute', left: 110, top: 80, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_claude3_head" iw={1568} ih={145} w={900} t={t} cap="anthropic.com · March 4, 2024" capAt={c.mar + .5}/></div>
  <div style={{...abs(110, 300), ...fadeUp(t, c.c3 - .15, .5, 24)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 28}}><Spark size={110} rot={lerp(-120, 0, eo5(seg(t, c.c3 - .15, c.c3 + .8)))}/><T7 s={130} f="SSerif" w={480} lh={1}>Claude 3</T7></div>
    <div style={{display: 'flex', gap: 16, marginTop: 30}}>{['Opus', 'Sonnet', 'Haiku'].map((x, i) => <div key={x} style={fadeUp(t, c.c3 + .35 + i * .15, .3, 12)}><Chip c={i ? C7.text : '#fff'} bg={i ? '#3a3833' : C7.clay} s={34}>{x}</Chip></div>)}</div></div>
  <div style={{position: 'absolute', left: 110, top: 640, ...fadeUp(t, c.beats - 1.1, .5, 40)}}><Shot src="ant_claude3_para" iw={1505} ih={343} crop={140} w={900} t={t} hl={[{x: 607, y: 35, w: 361, h: 44, at: c.beats, d: .4}, {x: 1027, y: 35, w: 348, h: 44, at: c.beats + .4, d: .3}, {x: 40, y: 90, w: 400, h: 44, at: c.beats + .7, d: .3}]}/></div>
  <div style={{position: 'absolute', left: 1090, top: 80, ...fadeUp(t, c.c3 + 1.0, .6, 50)}}><Shot src="ant_claude3_table" iw={1176} ih={1031} w={740} t={t} hl={[{x: 222, y: 122, w: 125, h: 862, at: c.beats + .3, d: .9, c: 'rgba(217,119,87,.25)'}, {x: 617, y: 122, w: 120, h: 862, at: c.beats + 1.2, d: .9, c: 'rgba(110,110,110,.25)'}]} cap="Anthropic's published benchmark table" capAt={c.beats}/></div>
</Cam3></Stage7>;

// the race: Claude draws level
const LANES = [{c: '#8a8076', s: 44, dy: -84}, {c: C7.sub, s: 52, dy: 0, icon: 'openai'}, {c: '#8a8076', s: 44, dy: 84}];
const Contender = ({t, dur, c}) => { const Y = 500, X0 = 300, X1 = 1680; const X = p => lerp(X0, X1, clamp(p)); const lead = .74 + .03 * t / dur; const sp = lerp(.5, lead + .02, eo(seg(t, c.safe - .4, c.cont + 1.0)));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 2]} ry={[3, -3]} z={[120, 300]}>
    <div style={{...abs(X(.92), Y - 150), width: 3, height: 400, background: C7.line}}/>
    <div style={{...abs(X(.92) - 200, Y + 262), width: 400}}><T7 s={30} c={C7.sub} style={{textAlign: 'center'}}>the frontier</T7></div>
    <Track t={t} y={Y} x0={X0} x1={X1} runners={[{...LANES[0], pos: lead - .15, v: .4}, {...LANES[1], pos: lead, v: .5}, {...LANES[2], pos: lead - .22, v: .4}, {c: C7.clay, icon: 'claude', s: 110, pos: sp, dy: 190, v: .9}]}/>
    <div style={{...abs(X(lead) - 150, Y - 172), width: 300}}><T7 s={30} c={C7.text} w={560} style={{textAlign: 'center'}}>GPT-4</T7></div>
    <div style={{...abs(X(sp) - 150, Y + 190 + 66), width: 300}}><T7 s={34} c={C7.clay} w={600} style={{textAlign: 'center'}}>Claude 3</T7></div>
  </Cam3></Stage7>; };

// Claude 3.5 Sonnet and the programmers
const Sonnet = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 3]} z={[-220, 60]}>
  <div style={{position: 'absolute', left: 120, top: 110, ...fadeUp(t, c.son - .6, .5, 40)}}><Shot src="ant_c35_head" iw={1568} ih={140} w={1000} t={t} cap="anthropic.com · June 2024" capAt={c.son}/></div>
  <div style={{position: 'absolute', left: 120, top: 400, ...fadeUp(t, c.love - 1.2, .5, 40)}}><Shot src="ant_c35_code" iw={1505} ih={300} crop={140} w={1000} t={t} hl={[{x: 134, y: 35, w: 575, h: 44, at: c.love, d: .5}, {x: 1038, y: 35, w: 403, h: 44, at: c.prog, d: .4}]}/></div>
  <div style={{position: 'absolute', left: 1180, top: 250, width: 640, height: 360, borderRadius: 18, overflow: 'hidden', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.1)', ...fadeUp(t, c.love - .4, .5, 40)}}><Clip src="a/video/V03_pexels_1.mp4" from={1}/></div>
</Cam3></Stage7>;

// "Remember that": Claude saves it. Later (recall) it comes back.
const MEM = 'Programmers fell for Claude.';
const Memory = ({t, dur, c, recall}) => { const C = k => (c && c[k]) ?? 99; const at = recall ? C('group') - .2 : .9;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={recall ? [-4, 3] : [5, -3]} z={recall ? [-80, 120] : [-160, 80]}><Mid><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}>
    <Win w={1200} h={330} title="Memory"><div style={{padding: '50px 64px', display: 'flex', alignItems: 'center', gap: 30}}>
      <Mask name="bookmark" size={66} c={C7.clay}/>
      {recall ? <div style={{background: t >= at ? hexA(C7.clay, .22) : 'transparent', borderRadius: 10, padding: '4px 12px'}}><T7 s={58} f="SSerif" w={460}>{MEM}</T7></div> : <Reply t={t} at={.25} end={1.2} text={MEM} s={58} w={980} spark={false}/>}
    </div></Win>
    <div style={{height: 80}}><Toast t={t} at={at} icon={recall ? 'search' : 'bookmark'}>{recall ? 'Recalled from memory' : 'Saved to memory'}</Toast></div>
  </div></Mid></Cam3></Stage7>; };

// not a product: an experiment
const Experiment = ({t, dur, c}) => { const k = eo5(seg(t, c.exp - .15, c.exp + .2)); const Tab = ({children, on}) => <div style={{padding: '18px 6px', marginRight: 50, borderBottom: `4px solid ${on ? C7.clay : 'transparent'}`}}><T7 s={36} w={on ? 620 : 480} c={on ? C7.text : C7.dim}>{children}</T7></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -3]} z={[-200, 70]}><Mid>
    <Win w={1460} h={600} title="Anthropic · 2024"><div style={{padding: '8px 60px'}}>
      <div style={{display: 'flex', borderBottom: `1px solid ${C7.line}`}}><Tab on={k < .5}>Products</Tab><Tab on={k >= .5}>Research</Tab></div>
      {k < .5 ? <div style={{marginTop: 30}}>{[['Claude 3', 'March'], ['Claude 3.5 Sonnet', 'June']].map(([a, b], i) => <div key={a} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '22px 0', borderBottom: `1px solid ${C7.line}`, ...fadeUp(t, .4 + i * .25, .3, 12)}}><Spark size={44}/><T7 s={42} w={520}>{a}</T7><T7 s={28} c={C7.dim} style={{marginLeft: 'auto'}}>{b}</T7></div>)}</div>
        : <div style={{marginTop: 50, ...fadeUp(t, c.exp + .05, .4, 24)}}><Shot src="ant_mapping_head" iw={1568} ih={145} w={1340} t={t} cap="anthropic.com · May 21, 2024" capAt={c.exp + .4}/></div>}
    </div></Win></Mid></Cam3></Stage7>; };

// nobody fully understands what happens inside: something goes in, something comes out. Grown, not programmed.
const Blackbox = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 1]} ry={[-4, 4]} z={[-220, 120]}>
  <Net t={t} at={.2} cx={960} cy={520} r={250} n={46} seed="bb" c={C7.sub} bright={.25} grow={4.2}/>
  <Net t={t} at={c.grown - .3} cx={960} cy={520} r={420} n={90} seed="bb2" c={C7.clay} bright={.2} grow={3.4}/>
  <div style={{...abs(170, 495), ...fadeIn(t, .5, .5)}}><T7 s={36} c={C7.sub}>a question  →</T7></div>
  <div style={{...abs(1490, 495), ...fadeIn(t, 1.4, .5)}}><T7 s={36} c={C7.sub}>→  an answer</T7></div>
  <div style={{...abs(0, 930), width: 1920, ...fadeIn(t, c.inside, .5)}}><T7 s={30} c={C7.dim} style={{textAlign: 'center'}}>what happens in between?</T7></div>
</Cam3></Stage7>;

// looking inside: the research post, the real map of features, two real examples
const Features = ({t, dur, c}) => { const sw = eo(seg(t, c.cities - 1.0, c.cities - .3));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -5]} z={[-240, 60]}>
    <div style={{opacity: 1 - sw, transform: `translateY(${-sw * 60}px)`}}>
      <div style={{position: 'absolute', left: 110, top: 130, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_mapping_head" iw={1568} ih={145} w={900} t={t} cap="anthropic.com · May 21, 2024" capAt={.6}/></div>
      <div style={{position: 'absolute', left: 110, top: 400, ...fadeUp(t, c.inside - .7, .5, 40)}}><Shot src="ant_mapping_para" iw={1505} ih={343} w={900} t={t} hl={[{x: 576, y: 90, w: 332, h: 44, at: c.mil, d: .5}, {x: 1085, y: 145, w: 370, h: 44, at: c.mil + 1.3, d: .4}, {x: 40, y: 202, w: 101, h: 44, at: c.mil + 1.7, d: .2}]}/></div>
    </div>
    <div style={{position: 'absolute', left: 1090, top: 150, ...fadeUp(t, c.mil + .4, .7, 60)}}><Shot src="ant_feature_map" iw={1120} ih={1074} w={740} t={t} cap="A real map of features inside Claude, from the paper" capAt={c.mil + 1.2}/></div>
    {sw > 0 && <div style={{opacity: sw}}>
      <div style={{...abs(110, 150), display: 'flex', gap: 20}}><div style={fadeUp(t, c.cities, .3, 14)}><Chip s={42}>cities</Chip></div><div style={fadeUp(t, c.people, .3, 14)}><Chip s={42}>famous people</Chip></div></div>
      <div style={{position: 'absolute', left: 110, top: 300, ...fadeUp(t, c.bugs - .3, .4, 30)}}><Shot src="ant_feat_code" iw={1150} ih={260} w={900} t={t}/></div>
      <div style={{position: 'absolute', left: 110, top: 560, ...fadeUp(t, c.dec - .3, .4, 30)}}><Shot src="ant_feat_secrecy" iw={1150} ih={260} w={900} t={t}/></div>
    </div>}
  </Cam3></Stage7>; };

// the Golden Gate Bridge feature (the real figure), turned all the way up
const Ggb = ({t, dur, c}) => { const k = lerp(.1, 1, eo(seg(t, c.up, c.up + 1.1)));
  return <Stage7 t={t} light="#c0452b" k={.05 + .1 * (k - .1)}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 3]} z={[-260, 100]}>
    <div style={{position: 'absolute', left: 330, top: 40, ...fadeUp(t, .1, .5, 50)}}><Shot src="ant_gg_feature" iw={1422} ih={840} w={1260} t={t} hl={[{x: 100, y: 96, w: 455, h: 40, at: c.ggb, d: .5}]}/></div>
    <div style={{position: 'absolute', left: 430, top: 830, ...fadeUp(t, c.up - .9, .4, 30)}}><div style={{background: C7.panel, borderRadius: 20, padding: '30px 50px 40px', boxShadow: '0 40px 100px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.1)'}}>
      <Slider k={k} label="Golden Gate Bridge feature" val={`${Math.round(lerp(1, 10, (k - .1) / .9))}x`} w={960} hot={k > .95}/></div></div>
  </Cam3></Stage7>; };
// Golden Gate Claude: the real bridge, Anthropic's own page, the line from it
const Obsessed = ({t, dur, c}) => { const sw = seg(t, c.any - .45, c.any + .1);
  return <AbsoluteFill style={{background: C7.bg}}>
    {sw < 1 && <AbsoluteFill><Full src="a/photos/P18_2.jpg" t={t} dur={c.any + .3} from={1.05} to={1.16} dim={.2}/><div style={{...abs(110, 850)}}><Lower t={t} at={.4} name="Golden Gate Claude" role="May 2024"/></div></AbsoluteFill>}
    {sw > 0 && <AbsoluteFill style={{opacity: sw}}><Stage7 t={t} light="#c0452b" k={.08}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 70]}>
      <div style={{position: 'absolute', left: 100, top: 120}}><Shot src="ant_ggc_head" iw={1568} ih={145} w={760} t={t}/></div>
      <div style={{position: 'absolute', left: 100, top: 240}}><Shot src="ant_ggc_hero" iw={1456} ih={819} w={760} t={t} cap="anthropic.com · May 23, 2024" capAt={c.any}/></div>
      <div style={{position: 'absolute', left: 930, top: 300}}><Shot src="ant_ggc_para" iw={1505} ih={343} crop={300} w={900} t={t} hl={[{x: 40, y: 90, w: 870, h: 44, at: c.any + .5, d: .7}, {x: 207, y: 200, w: 477, h: 44, at: c.looks + .3, d: .5}, {x: 1109, y: 200, w: 320, h: 44, at: c.is - .2, d: .3}, {x: 40, y: 257, w: 470, h: 44, at: c.is + .1, d: .5}]}/></div>
      <div style={{position: 'absolute', left: 930, top: 560, width: 900, ...fadeIn(t, c.any, .4)}}><div style={{background: C7.panel, borderRadius: 18, padding: '24px 40px 34px', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)'}}><Slider k={1} label="Golden Gate Bridge feature" val="10x" w={820} hot/></div></div>
    </Cam3></Stage7></AbsoluteFill>}
  </AbsoluteFill>; };
// find a thought, and change it
const Proof = ({t, dur, c}) => { const find = eo5(seg(t, c.find, c.find + .35)); const k = lerp(.2, .85, eo(seg(t, c.change, c.change + .9))); const W = 760, sc = W / 1120;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-220, 80]}>
    <div style={{position: 'absolute', left: 150, top: 170, ...fadeUp(t, .1, .5, 40)}}><div style={{position: 'relative'}}><Shot src="ant_feature_map" iw={1120} ih={1074} w={W} t={t}/>
      {find > 0 && <div style={{position: 'absolute', left: 668 * sc - 46, top: 318 * sc - 46, width: 92, height: 92, borderRadius: '50%', border: `5px solid ${hexA(C7.clay, find)}`, transform: `scale(${lerp(1.8, 1, find)})`, background: hexA(C7.clay, .25 * (k - .2) / .65)}}/>}</div></div>
    <div style={{...abs(1040, 300), width: 720}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(t, c.find, .4, 16)}}><Mask name="search" size={54} c={C7.clay}/><T7 s={52} f="SSerif">Find one thought</T7></div>
      <div style={{marginTop: 70, ...fadeUp(t, c.change - .5, .4, 16)}}><div style={{background: C7.panel, borderRadius: 18, padding: '26px 40px 36px', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)'}}><Slider k={k} label="and change it" val={k > .5 ? 'stronger' : 'normal'} w={640} hot={k > .5}/></div></div>
    </div>
  </Cam3></Stage7>; };

// Dario's essay (his own site), then four lines from it
const Essay = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[6, -3]} z={[-240, 80]}>
  <div style={{position: 'absolute', left: 150, top: 200, ...fadeUp(t, c.oct - .2, .5, 40)}}><Shot src="molg_title" iw={1230} ih={550} w={1060} t={t} dark cap="darioamodei.com" capAt={c.essay}/></div>
  <div style={{...abs(1340, 250), ...fadeUp(t, c.essay - .4, .5, 30)}}><Avatar src="a/photos/P01_1.jpg" size={300} pos="46% 24%"/><div style={{marginTop: 34}}><Lower t={t} at={c.essay} name="Dario Amodei" role="CEO, Anthropic" s={50}/></div></div>
</Cam3></Stage7>;
const Geniuses = ({t, dur, c}) => { const Card = ({y, at, children}) => <div style={{position: 'absolute', left: 360, top: y, ...fadeUp(t, at, .5, 40)}}>{children}</div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-260, 40]}>
    <Card y={70} at={c.nobel - .5}><Shot src="molg_nobel" iw={1230} ih={205} w={1200} t={t} dark hl={[{x: 694, y: 34, w: 436, h: 44, at: c.nobel + .1, d: .5}, {x: 116, y: 98, w: 116, h: 44, at: c.nobel + .6, d: .2}]}/></Card>
    <Card y={300} at={c.mil - .5}><Shot src="molg_millions" iw={1230} ih={255} w={1200} t={t} dark hl={[{x: 116, y: 84, w: 334, h: 44, at: c.mil + .1, d: .5}]}/></Card>
    <Card y={580} at={c.country - .7}><Shot src="molg_country" iw={1230} ih={132} w={1200} t={t} dark hl={[{x: 520, y: 36, w: 592, h: 48, at: c.country, d: .8}]}/></Card>
    <Card y={740} at={c.y26 - 1.0}><Shot src="molg_2026" iw={1230} ih={255} w={1200} t={t} dark hl={[{x: 1060, y: 76, w: 110, h: 44, at: c.y26 - .3, d: .2}, {x: 36, y: 140, w: 486, h: 44, at: c.y26, d: .6}]} cap="“Machines of Loving Grace”, October 2024" capAt={c.y26}/></Card>
  </Cam3></Stage7>; };
const Squeeze = ({t, dur, c}) => { const k = eo(seg(t, c.ten - .1, c.ten + .9)); const W = 1300;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[5, -3]} z={[-220, 70]}>
    <div style={{position: 'absolute', left: 310, top: 110, ...fadeUp(t, .1, .5, 40)}}><Shot src="molg_compress" iw={1230} ih={270} w={W} t={t} dark hl={[{x: 928, y: 160, w: 230, h: 44, at: c.hun + .9, d: .4}, {x: 36, y: 224, w: 262, h: 44, at: c.ten, d: .4}, {x: 698, y: 224, w: 430, h: 44, at: c.ten + 1.0, d: .5}]}/></div>
    <div style={{...abs(310, 560), width: W, ...fadeIn(t, .6, .4)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}><div style={{width: W - 330, height: 44, borderRadius: 8, background: C7.sub}}/><T7 s={36} c={C7.sub} style={{whiteSpace: 'nowrap'}}>100 years of progress</T7></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 44, opacity: seg(t, c.ten - .3, c.ten)}}><div style={{width: lerp(W - 330, (W - 330) / 10, k), height: 44, borderRadius: 8, background: C7.clay}}/><T7 s={36} w={600}>{Math.round(lerp(100, 10, k))} years</T7></div>
    </div>
  </Cam3></Stage7>; };
const Problem = ({t, dur, c}) => { const d = seg(t, c.prob - .5, c.prob);
  return <Stage7 t={t} light={d > .5 ? C7.red : C7.clay}><Cam3 t={t} dur={dur} rx={[3, 0]} z={[-120, 60]}><Mid><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50}}>
    <div style={{opacity: lerp(1, .35, d), filter: `blur(${d * 5}px)`}}><Shot src="molg_title" iw={1230} ih={550} w={900} t={t} dark/></div>
    <div style={{height: 90}}><Toast t={t} at={c.prob} icon="triangle-alert" s={44}>1 problem</Toast></div></div></Mid></Cam3></Stage7>; };

// revenue: real money, but tiny next to the computing bill
const Money = ({t, dur, c, burn}) => { const C = k => c[k] ?? -9; const W = 1100; const l1 = burn ? -1 : C('m41') + .7, l2 = burn ? -1 : C('m386') + .7; const sh = burn ? eo(seg(t, C('tiny') - .2, C('tiny') + .7)) : 0; const big = burn ? eo(seg(t, C('burn'), C('burn') + 1.0)) : 0;
  const Line = ({y, label, at, land, to, bar, col}) => <div style={{position: 'absolute', left: 250, top: y, width: 1500, ...(burn ? {} : fadeIn(t, at - .5, .4))}}>
    <T7 s={34} c={C7.sub}>{label}</T7>
    <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 8, height: 170}}><div style={{width: bar, height: 54, borderRadius: 10, background: col, flexShrink: 0}}/>{burn ? <T7 s={lerp(150, 70, sh)} w={740} ls={-4} lh={1}>${to}<span style={{color: C7.clay}}>M</span></T7> : <Num t={t} at={at - .2} land={land} to={to} unit="M" s={150}/>}</div></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={burn ? [-2, -5] : [5, -2]} z={burn ? [-40, 40] : [-200, -40]}>
    <div style={{...abs(250, 90), ...fadeIn(t, .2, .4)}}><T7 s={30} c={C7.dim}>Anthropic's revenue, as reported</T7></div>
    <div style={{opacity: lerp(1, .55, sh), transform: `scale(${lerp(1, .6, sh)})`, transformOrigin: '250px 160px'}}>
      <Line y={170} label="2023" at={C('m41')} land={l1} to={41} bar={burn ? W * 41 / 386 : W * 41 / 386 * eo(seg(t, C('m41') - .2, l1))} col={C7.sub}/>
      <Line y={420} label="2024" at={C('m386')} land={l2} to={386} bar={burn ? W : W * eo(seg(t, C('m386') - .2, l2))} col={C7.clay}/></div>
    {burn && <div style={{position: 'absolute', left: 250, top: 620, opacity: seg(t, C('burn') - .3, C('burn'))}}><T7 s={34} c={C7.sub}>Spent on computing power</T7>
      <div style={{marginTop: 16, width: lerp(60, 2400, big), height: 90, borderRadius: 12, background: C7.red}}/></div>}
  </Cam3></Stage7>; };

export const V7P4 = {v4_claude3: Claude3, v4_contender: Contender, v4_sonnet: Sonnet, v4_memory: Memory, v4_experiment: Experiment, v4_blackbox: Blackbox, v4_features: Features, v4_ggb: Ggb, v4_obsessed: Obsessed, v4_proof: Proof,
  v4_essay: Essay, v4_geniuses: Geniuses, v4_squeeze: Squeeze, v4_problem: Problem, v4_money: Money};
