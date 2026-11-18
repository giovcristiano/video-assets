import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {ColdOpen} from './coldopen.jsx';
import {Full} from './full.jsx';
import {T3D} from './three1.jsx';
import {V6, V6Small} from './v6.jsx';
import TL6 from './v6.json';
import CUES from './cues.json';
import TL from './timeline.json';
const Small = () => <div style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden', width: 1920, height: 1080, transform: 'scale(0.666667)', transformOrigin: '0 0'}}><Full/></div>;

const Root = () => <>
  <Composition id="ColdOpen" component={ColdOpen} durationInFrames={Math.round(CUES.total * 30)} fps={30} width={1920} height={1080} defaultProps={{captions: true}}/>
  <Composition id="Full" component={Full} durationInFrames={Math.round(TL.total * 30)} fps={30} width={1920} height={1080}/>
  <Composition id="Preview" component={Small} durationInFrames={Math.round(TL.total * 15)} fps={15} width={1280} height={720}/>
  <Composition id="T3D" component={T3D} durationInFrames={150} fps={15} width={1280} height={720}/>
  <Composition id="V6P" component={V6Small} durationInFrames={Math.round(TL6.total * 15)} fps={15} width={1280} height={720}/>
  <Composition id="V6" component={V6} durationInFrames={Math.round(TL6.total * 30)} fps={30} width={1920} height={1080}/>
</>;
registerRoot(Root);
