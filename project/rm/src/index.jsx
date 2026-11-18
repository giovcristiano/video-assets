import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {ColdOpen} from './coldopen.jsx';
import {Full} from './full.jsx';
import {T3D} from './three1.jsx';
import {V6, V6Small} from './v6.jsx';
import TL6 from './v6.json';
import CUES from './cues.json';
import TL from './timeline.json';
import {mkPart, small} from './h1.jsx';
import H1 from './h1_p1.json';
import H2 from './h1_p2.json';
import H3 from './h1_p3.json';
import H4 from './h1_p4.json';
import H5 from './h1_p5.json';
import H6 from './h1_p6.json';
import H7 from './h1_p7.json';
import H8 from './h1_p8.json';
import H9 from './h1_p9.json';
import H10 from './h1_p10.json';   // the standalone closing scene ("this video, end to end")
import CV from './cv_all.json';   // voice audition: the cold open retimed to each narrator's own take (h1/cv_prep.py)
const cvs = Object.entries(CV).map(([k, tl]) => [k, tl, small(mkPart(tl, {fadeIn: true}))]);
const PARTS = [[1, H1, true], [2, H2, false], [3, H3, false], [4, H4, false], [5, H5, false], [6, H6, false], [7, H7, false], [8, H8, false], [9, H9, false], [10, H10, true]];
const parts = PARTS.map(([n, tl, fi]) => { const C = mkPart(tl, {fadeIn: fi}); return [n, tl, C, small(C)]; });
const Small = () => <div style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden', width: 1920, height: 1080, transform: 'scale(0.666667)', transformOrigin: '0 0'}}><Full/></div>;

const Root = () => <>
  <Composition id="ColdOpen" component={ColdOpen} durationInFrames={Math.round(CUES.total * 30)} fps={30} width={1920} height={1080} defaultProps={{captions: true}}/>
  <Composition id="Full" component={Full} durationInFrames={Math.round(TL.total * 30)} fps={30} width={1920} height={1080}/>
  <Composition id="Preview" component={Small} durationInFrames={Math.round(TL.total * 15)} fps={15} width={1280} height={720}/>
  <Composition id="T3D" component={T3D} durationInFrames={150} fps={15} width={1280} height={720}/>
  <Composition id="V6P" component={V6Small} durationInFrames={Math.round(TL6.total * 15)} fps={15} width={1280} height={720}/>
  <Composition id="V6" component={V6} durationInFrames={Math.round(TL6.total * 30)} fps={30} width={1920} height={1080}/>
  {cvs.map(([k, tl, C]) => <Composition key={k} id={`CV${k}`} component={C} durationInFrames={Math.round(tl.total * 30)} fps={30} width={1280} height={720}/>)}
  {parts.map(([n, tl, C, Sm]) => <React.Fragment key={n}>
    <Composition id={`H1P${n}`} component={C} durationInFrames={Math.round(tl.total * 30)} fps={30} width={1920} height={1080}/>
    <Composition id={`H1P${n}p`} component={Sm} durationInFrames={Math.round(tl.total * 15)} fps={15} width={1280} height={720}/>
  </React.Fragment>)}
</>;
registerRoot(Root);
