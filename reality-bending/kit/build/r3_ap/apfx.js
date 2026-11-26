// Aperture-style abstract renders: particle sphere, glass orb field, minimal white room. three.js + bloom.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
let R, C, RP, BL, ENV, CANVAS;
export function initFX(w, h) {
  CANVAS = document.createElement('canvas'); CANVAS.width = w; CANVAS.height = h;
  R = new THREE.WebGLRenderer({ canvas: CANVAS, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(w, h, false); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; ENV = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture;
  C = new EffectComposer(R); RP = new RenderPass(new THREE.Scene(), new THREE.PerspectiveCamera()); BL = new UnrealBloomPass(new THREE.Vector2(w, h), 1, .5, .2); C.addPass(RP); C.addPass(BL); C.addPass(new OutputPass()); return CANVAS; }
function draw(S, cam, b) { RP.scene = S; RP.camera = cam; BL.strength = b[0]; BL.radius = b[1]; BL.threshold = b[2]; R.toneMappingExposure = b[3] ?? 1; C.render(); }
function spriteTex() { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(cv); return t; }
function rnd(s) { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// ---------- particle sphere: u = 1 assembled, 0 scattered (or blown outward)
export function particles() { const S = new THREE.Scene(); S.background = new THREE.Color(0x020409); const N = 36000, r = rnd(5), PS = new Float32Array(N * 3), PR = new Float32Array(N * 3), P = new Float32Array(N * 3), CO = new Float32Array(N * 3), PH = new Float32Array(N);
  const teal = new THREE.Color(0x29d3e6), org = new THREE.Color(0xff8a3a), wh = new THREE.Color(0xfff1d8);
  for (let i = 0; i < N; i++) { const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), rad = 1.25 + (r() - .5) * .05 + (r() < .15 ? (r() - .5) * .6 : 0); PS[i * 3] = s * Math.cos(th) * rad; PS[i * 3 + 1] = u * rad; PS[i * 3 + 2] = s * Math.sin(th) * rad;
    const k = 2.2 + r() * 5.5; PR[i * 3] = PS[i * 3] * k + (r() - .5) * 3; PR[i * 3 + 1] = PS[i * 3 + 1] * k + (r() - .5) * 3; PR[i * 3 + 2] = PS[i * 3 + 2] * k + (r() - .5) * 3; PH[i] = r() * 6.28;
    const c = teal.clone().lerp(org, cl((u + 1) / 2 + (r() - .5) * .5)); if (r() < .06) c.copy(wh); CO[i * 3] = c.r; CO[i * 3 + 1] = c.g; CO[i * 3 + 2] = c.b; }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('color', new THREE.BufferAttribute(CO, 3));
  const pts = new THREE.Points(G, new THREE.PointsMaterial({ size: .04, map: spriteTex(), vertexColors: true, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })); S.add(pts);
  const core = new THREE.Mesh(new THREE.SphereGeometry(.22, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffc98a, transparent: true, opacity: 0 })); S.add(core);
  const cam = new THREE.PerspectiveCamera(36, 16 / 9, .05, 100);
  return (t, T, o) => { const u = o.u(t); for (let i = 0; i < N; i++) { const w = io(cl(u * 1.15 - (PH[i] / 6.28) * .15)); for (let k = 0; k < 3; k++) P[i * 3 + k] = lerp(PR[i * 3 + k], PS[i * 3 + k], w) + .03 * Math.sin(T * 1.3 + PH[i] + k); } G.attributes.position.needsUpdate = true;
    pts.rotation.y = T * .12; pts.rotation.x = .25; core.material.opacity = .35 * Math.max(0, Math.min(1, (u - .85) / .15)); const d = o.dist ? o.dist(t) : 5.2; cam.position.set(Math.sin(T * .05) * .6, .3, d); cam.lookAt(0, 0, 0); draw(S, cam, [.85, .5, .12, 1]); return CANVAS; }; }
// ---------- glass orb field, linked by light; one orb lights up gold
export function orbs() { const S = new THREE.Scene(); S.background = new THREE.Color(0x03070d); S.fog = new THREE.FogExp2(0x03070d, .085); S.environment = ENV;
  const gm = new THREE.MeshPhysicalMaterial({ color: 0x6fa9ba, roughness: .04, metalness: .1, transmission: .75, thickness: .9, ior: 1.5, envMapIntensity: .8, clearcoat: 1 }); const pos = [], O = [];
  const r = rnd(9); for (let z = 0; z < 9; z++) for (let x = -4; x <= 4; x++) { const p = new THREE.Vector3(x * 1.15 + (z % 2) * .55, (r() - .5) * .9, -z * 1.3); pos.push(p); const m = new THREE.Mesh(new THREE.SphereGeometry(.27, 40, 28), gm); m.position.copy(p); S.add(m); const core = new THREE.Mesh(new THREE.SphereGeometry(.06, 16, 12), new THREE.MeshBasicMaterial({ color: 0x5fe6ff })); core.position.copy(p); S.add(core); O.push([m, core, p.clone(), r() * 6.28]); }
  const LP = []; for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) if (pos[i].distanceTo(pos[j]) < 1.45 && r() < .55) LP.push(i, j);
  const LG = new THREE.BufferGeometry(), LA = new Float32Array(LP.length * 3); LG.setAttribute('position', new THREE.BufferAttribute(LA, 3)); const lines = new THREE.LineSegments(LG, new THREE.LineBasicMaterial({ color: 0x3fd0e8, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(lines);
  const key = new THREE.DirectionalLight(0x9fdcff, 1.1); key.position.set(-3, 4, 3); S.add(key); S.add(new THREE.HemisphereLight(0x204060, 0x050505, .6)); const hi = O[4 + 9 * 1], gl = new THREE.PointLight(0xffb060, 0, 6, 1.5); gl.position.copy(hi[2]); S.add(gl);
  const cam = new THREE.PerspectiveCamera(38, 16 / 9, .05, 100);
  return (t, T, o) => { O.forEach(([m, c, p, ph]) => { const y = p.y + .12 * Math.sin(T * .8 + ph); m.position.y = y; c.position.y = y; }); for (let k = 0; k < LP.length; k++) { const q = O[LP[k]][0].position; LA[k * 3] = q.x; LA[k * 3 + 1] = q.y; LA[k * 3 + 2] = q.z; } LG.attributes.position.needsUpdate = true;
    const g = o.gold ? o.gold(t) : 0; hi[1].material.color.setRGB(lerp(.37, 1, g), lerp(.9, .78, g), lerp(1, .4, g)); hi[1].scale.setScalar(1 + 1.6 * g); gl.intensity = 9 * g;
    cam.position.set(lerp(-1.4, .4, t / 3), 1.15, 4.2 - t * .2); cam.lookAt(hi[2].x * .7, -.1, -2.6); draw(S, cam, [.55, .4, .55, .95]); return CANVAS; }; }
// ---------- minimal white room: arches + podium + optional glowing sphere
function archGeo(w, h, d, hw) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0); const p = new THREE.Path(); const ah = h * .62; p.moveTo(-hw, 0); p.lineTo(-hw, ah); p.absarc(0, ah, hw, Math.PI, 0, true); p.lineTo(hw, 0); p.lineTo(-hw, 0); s.holes.push(p); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); }
export function white() { const S = new THREE.Scene(); S.background = new THREE.Color(0xc4beb4); S.fog = new THREE.Fog(0xc4beb4, 16, 40); S.environment = ENV;
  const wm = new THREE.MeshStandardMaterial({ color: 0xf1eee8, roughness: .92, envMapIntensity: .18 }); const fl = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), wm); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; S.add(fl);
  for (let k = 0; k < 4; k++) { const a = new THREE.Mesh(archGeo(3.2, 4.6, .45, .95), wm); a.position.set(0, 0, -2.2 - k * 3.2); a.castShadow = true; a.receiveShadow = true; S.add(a); }
  const pod = new THREE.Mesh(new THREE.CylinderGeometry(.62, .66, .55, 64), wm); pod.position.set(0, .275, 0); pod.castShadow = true; pod.receiveShadow = true; S.add(pod);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(.34, 48, 32), new THREE.MeshStandardMaterial({ color: 0xffe2b8, emissive: 0xffb860, emissiveIntensity: 2.2, roughness: .3 })); orb.position.set(0, .95, 0); orb.castShadow = false; S.add(orb); const ol = new THREE.PointLight(0xffc27a, 0, 5, 1.6); ol.position.copy(orb.position); S.add(ol);
  const sun = new THREE.DirectionalLight(0xfff0dc, 3.6); sun.position.set(9, 6, 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -18; sun.shadow.camera.right = 18; sun.shadow.camera.top = 18; sun.shadow.camera.bottom = -18; sun.target.position.set(0, 0, -5); S.add(sun.target); sun.shadow.radius = 8; sun.shadow.bias = -.0005; S.add(sun); S.add(new THREE.HemisphereLight(0xfff6ea, 0x9c9488, .7));
  const cam = new THREE.PerspectiveCamera(34, 16 / 9, .05, 100);
  return (t, T, o) => { const oa = o.orb ?? 0; orb.visible = oa > .01; orb.scale.setScalar(Math.max(.001, oa)); orb.position.y = .95 + .04 * Math.sin(T * 1.4); ol.intensity = 6 * oa; pod.visible = o.pod ?? true;
    const z = o.zoom ? o.zoom(t) : 0, cp = o.cam ? o.cam(t) : [0, 1.5, 7.5], tg = o.tgt ? o.tgt(t) : [0, 1.2, -2]; cam.position.set(lerp(cp[0], 0, z), lerp(cp[1], .97, z), lerp(cp[2], .55, z)); cam.lookAt(lerp(tg[0], 0, z), lerp(tg[1], .95, z), lerp(tg[2], 0, z)); draw(S, cam, [.45 + 1.4 * z, .7, .9, .95]); return CANVAS; }; }
