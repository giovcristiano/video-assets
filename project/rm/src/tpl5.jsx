import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, Flash} from './lib.jsx';
import {Paper, Spark} from './tpl3.jsx';
const INK = '#141413', CLAY = '#d97757', IVORY = '#f0eee6';

// rows of Claude sparks drifting, like Coke's rows of bottles
const SparkRows = ({t, color, rows = 5, size = 150, opacity = 1}) => <AbsoluteFill style={{opacity}}>
  {Array.from({length: rows}, (_, r) => <div key={r} style={{position: 'absolute', top: r * (1080 / rows) + (1080 / rows - size) / 2, left: -300, display: 'flex', gap: size * .9,
    transform: `translateX(${(r % 2 ? -1 : 1) * t * 40 - (r % 2 ? 0 : 160)}px)`}}>
    {Array.from({length: 12}, (_, i) => <Spark key={i} size={size} color={color} rot={(r % 2 ? -1 : 1) * t * 25 + i * 20}/>)}
  </div>)}
</AbsoluteFill>;
// thick 3D object: stacked copies
const Spark3D = ({size, t, color = INK, side = '#000'}) => <div style={{position: 'relative', width: size, height: size, transform: `perspective(1600px) rotateY(${Math.sin(t * .9) * 22}deg) rotateX(${8 + Math.cos(t * .7) * 6}deg)`, transformStyle: 'preserve-3d'}}>
  {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', inset: 0, transform: `translateZ(${-i * 5}px)`}}><Spark size={size} color={i === 0 ? color : side} rot={t * 14}/></div>)}
</div>;

export const ChapterA = ({t, dur, num, title}) => {
  const k = eo5(seg(t, 0, 1.0));           // camera flies out of the type
  const band = eo5(seg(t, 1.15, 1.6));
  const out = eio(seg(t, dur - .4, dur));
  return <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{transform: `scale(${lerp(7, 1, k) * (1 + t * .012) * (1 + out * 2.5)}) rotate(${lerp(-28, 0, k)}deg)`, transformOrigin: '42% 50%',
      filter: (k < .98 || out > 0) ? `blur(${(1 - k) * 16 + out * 22}px)` : 'none', opacity: 1 - out}}>
      <Paper color={CLAY}>
        <SparkRows t={t} color="#f0eee6" opacity={.9}/>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div style={{fontFamily: 'Fraunces', fontWeight: 800, fontSize: 250, color: IVORY, letterSpacing: -6, textShadow: '0 12px 50px rgba(60,20,5,.55)', opacity: 1 - band}}>Chapter {num}</div>
        </AbsoluteFill>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div style={{width: '100%', height: 170, background: INK, transform: `scaleX(${band})`, boxShadow: '0 20px 60px rgba(0,0,0,.5)'}}/>
        </AbsoluteFill>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div style={{fontFamily: 'Mont', fontWeight: 900, fontSize: Math.min(92, 1900 / title.length), color: CLAY, letterSpacing: -1, opacity: seg(t, 1.35, 1.6),
            clipPath: `inset(0 ${(1 - eo5(seg(t, 1.35, 1.9))) * 100}% 0 0)`}}>{title}</div>
        </AbsoluteFill>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div style={{filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.55))', transform: `translateX(${lerp(0, -640, band)}px) scale(${lerp(1, .5, band)})`}}><Spark3D size={520} t={t}/></div>
        </AbsoluteFill>
      </Paper>
    </AbsoluteFill>
  </AbsoluteFill>;
};

export const TitleA = ({t, dur}) => {
  const k = eo5(seg(t, 0, 1.1)); const out = eio(seg(t, dur - .35, dur));
  return <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{transform: `scale(${lerp(9, 1, k) * (1 + t * .015) * (1 + out * 3)}) rotate(${lerp(40, 0, k)}deg)`, filter: (k < .98 || out > 0) ? `blur(${(1 - k) * 18 + out * 24}px)` : 'none', opacity: 1 - out}}>
      <Paper>
        <SparkRows t={t} color={CLAY} opacity={.22} rows={6} size={120}/>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div style={{fontFamily: 'Mont', fontWeight: 700, fontSize: 30, letterSpacing: 16, color: CLAY, opacity: seg(t, 1, 1.4), marginBottom: 20}}>THE STORY OF</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 50}}>
            <div style={{filter: 'drop-shadow(0 24px 30px rgba(60,20,5,.4))'}}><Spark3D size={250} t={t} color={CLAY} side="#8c3a1c"/></div>
            <div style={{fontFamily: 'Fraunces', fontWeight: 700, fontSize: 250, color: INK, letterSpacing: -8}}>Anthropic</div>
          </div>
        </AbsoluteFill>
      </Paper>
    </AbsoluteFill>
    <Flash t={t} at={0} len={.25} max={.7}/>
  </AbsoluteFill>;
};
export const TPL5 = {chapterg: ChapterA, titleg: TitleA};
