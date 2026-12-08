import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import PATHS from './paths.json';

export const useLogoGeo = (name, depth = 1.5, bevel = .28) => useMemo(() => {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${PATHS[name]}"/></svg>`);
  const shapes = data.paths.flatMap(p => SVGLoader.createShapes(p));
  const g = new THREE.ExtrudeGeometry(shapes, {depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .8, bevelSegments: 4, curveSegments: 10});
  g.center(); g.rotateX(Math.PI); g.computeVertexNormals();
  return g;
}, [name, depth, bevel]);

const Env = () => {
  const {gl, scene} = useThree();
  useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  }, [gl, scene]);
  return null;
};
const Cam = ({pos, look = [0, 0, 0], fov = 35}) => {
  const {camera} = useThree();
  camera.position.set(...pos); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix();
  return null;
};

export const Logo3D = ({name = 'claude', cam = [0, 0, 50], look = [0, 0, 0], rot = [0, 0, 0], pos = [0, 0, 0], scale = 1, color = '#e07a52', metal = .85, rough = .22, glow = 1,
  l1 = '#ffb48a', l2 = '#5aa0ff', l3 = '#ff6a2a', env = 1.3, emissive = '#000000', emI = 0, fov = 35, depth = 1.5}) => {
  const geo = useLogoGeo(name, depth);
  return <ThreeCanvas width={1920} height={1080} style={{position: 'absolute', inset: 0}} gl={{antialias: true, alpha: true}} camera={{fov, near: .1, far: 600}}>
    <Env/>
    <Cam pos={cam} look={look} fov={fov}/>
    <ambientLight intensity={.12 * glow}/>
    <pointLight position={[18, 14, 22]} intensity={900 * glow} color={l1}/>
    <pointLight position={[-24, -6, 12]} intensity={520 * glow} color={l2}/>
    <pointLight position={[0, 2, -26]} intensity={1500 * glow} color={l3}/>
    <group rotation={rot} position={pos} scale={scale}>
      <mesh geometry={geo}><meshPhysicalMaterial color={color} metalness={metal} roughness={rough} clearcoat={.6} clearcoatRoughness={.2} envMapIntensity={env * Math.min(1, glow + .05)} emissive={emissive} emissiveIntensity={emI}/></mesh>
    </group>
  </ThreeCanvas>;
};
export const SparkScene = ({t, cam, rotY = 0, rotZ = 0, color, glow = 1, name = 'claude', scale = 1}) => <Logo3D name={name} cam={cam} rot={[0, rotY, rotZ]} color={color} glow={glow} scale={scale}/>;

export const T3D = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  const a = t * .5;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #2a130a 0%, #050302 70%)'}}>
    <SparkScene t={t} cam={[Math.sin(a - .9) * 44, 5, Math.cos(a - .9) * 44]} rotZ={t * .25}/>
  </AbsoluteFill>;
};
