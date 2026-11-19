// SpaceX devices 4: scene-specific pieces, added chapter by chapter.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd, q2} from './lib.jsx';
import {SX, T, Mono, fadeIn, fadeUp, wipe, Brackets} from './sxkit.jsx';
import {Vehicle, vw} from './sxd1.jsx';
import {Logo, Ic} from './sxd3.jsx';
import BOX from './svgbox.json';

// the film's title: the company's real wordmark (Simple Icons file), drawn on by a wipe, with a thin rule that keeps travelling
const Title = ({t, at = 0, w = 1100, sub}) => { if (t < at) return null; const k = eo5(seg(t, at, at + 1.1)); const B = BOX['si-spacexword']; const h = w * B[3] / B[2];
  return <div style={{width: w}}><div style={{clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}><Ic name="si-spacexword" size={h} crop c="#fff"/></div>
    <div style={{height: 3, background: '#fff', width: w * eo(seg(t, at + .5, at + 3.5)), marginTop: 40, opacity: .9}}/>
    {sub && <div style={{marginTop: 26, ...fadeIn(t, at + 1.0, .6)}}><T s={34} up ls={14} c={SX.sub}>{sub}</T></div>}</div>; };

export const KIND4 = {title: p => <Title {...p}/>};
