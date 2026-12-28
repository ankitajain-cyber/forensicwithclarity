/** The flat: a room lit in advance, with live lamps on top. Positions are written as x east, y north, z up, in metres. */
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const at = (x: number, y: number, z = 0) => new T.Vector3(x, z, -y);
export const plan = (v: T.Vector3) => ({ x: v.x, y: -v.z, z: v.y });
export const ROOM = { w: 4.6, d: 4, h: 2.9 };
/** The lighting pictures were divided by these figures when they were saved. */
export const RANGE = { on: 1, off: 1, envOn: 1, envOff: 1 };

export type World = { room: T.Group; meshes: T.Mesh[]; mix: { value: number }; flick: { value: number }; setTube: (on: boolean, quiet?: boolean) => void; tube: boolean; tick: (dt: number, t: number) => void; bulb: T.Mesh };

const NIGHT = () => { // the street behind the window
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d')!; const s = g.createLinearGradient(0, 0, 0, 512); s.addColorStop(0, '#0a0f1c'); s.addColorStop(0.6, '#1d1f2b'); s.addColorStop(1, '#3a2a22'); g.fillStyle = s; g.fillRect(0, 0, 1024, 512);
  let x = 0, k = 7; const r = () => (k = (k * 16807) % 2147483647) / 2147483647;
  while (x < 1024) { const w = 90 + r() * 130, h = 190 + r() * 190; g.fillStyle = `rgb(${14 + r() * 10},${15 + r() * 9},${22 + r() * 8})`; g.fillRect(x, 512 - h, w, h); for (let a = x + 14; a < x + w - 22; a += 30) for (let b = 512 - h + 18; b < 500; b += 40) { const lit = r(); g.fillStyle = lit < 0.16 ? `rgba(255,${190 + r() * 40},${110 + r() * 60},${0.35 + r() * 0.5})` : lit < 0.21 ? 'rgba(190,220,255,.55)' : 'rgba(6,7,11,.9)'; g.fillRect(a, b, 15, 21); } x += w + r() * 16; }
  g.filter = 'blur(2.5px)'; g.drawImage(c, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
};

export async function build(base: string, scene: T.Scene, gl: T.WebGLRenderer, small: boolean, step: (n: number) => void): Promise<World> {
  const url = `${base}scene/`, tl = new T.TextureLoader(), loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); let done = 0; const tickLoad = <X,>(x: X) => { step(++done / 6); return x; };
  const tex = (f: string) => tl.loadAsync(url + f).then(tickLoad);
  const [glb, lmOn, lmOff, envOn, envOff, info] = await Promise.all([loader.loadAsync(`${url}room.glb`).then(tickLoad), tex(small ? 'on-s.webp' : 'on.webp'), tex(small ? 'off-s.webp' : 'off.webp'), tex('env-on.webp'), tex('env-off.webp'), fetch(`${url}light.json`).then((r) => r.json()).then(tickLoad)]);
  Object.assign(RANGE, info);
  const pm = new T.PMREMGenerator(gl), envs = [envOn, envOff].map((t) => { t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.SRGBColorSpace; const e = pm.fromEquirectangular(t).texture; t.dispose(); return e; });
  for (const t of [lmOn, lmOff]) { t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.channel = 1; t.anisotropy = 4; }
  const mix = { value: 1 }, flick = { value: 1 }, shared = { uOff: { value: lmOff }, uMix: mix, uFlick: flick, uA: { value: RANGE.on }, uB: { value: RANGE.off * 1.7 } };
  const meshes: T.Mesh[] = [], room = glb.scene; room.updateMatrixWorld(true);
  room.traverse((o) => {
    const m = o as T.Mesh; if (!m.isMesh) return; meshes.push(m); m.castShadow = m.receiveShadow = true; const s = m.material as T.MeshStandardMaterial; s.lightMap = lmOn; s.lightMapIntensity = 1; if (s.map) s.map.anisotropy = 8;
    if (s.name === 'wall' || s.name === 'dado') { s.bumpMap = s.map; s.bumpScale = 0.6; }
    s.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, shared);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uOff; uniform float uMix, uFlick, uA, uB;').replace('#include <lights_fragment_maps>', `
        vec3 lm = mix(texture2D(uOff, vLightMapUv).rgb * uB, texture2D(lightMap, vLightMapUv).rgb * uA * uFlick, uMix);
        irradiance += lm * PI;
        float seen = clamp(dot(lm, vec3(.33)) * 2.6 / mix(.12, 1., uMix), 0., 1.2);
        radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * seen;`);
    };
    s.customProgramCacheKey = () => 'flat';
  });
  scene.add(room);
  // the lamp itself, the bulb outside and the street
  const glow = new T.MeshBasicMaterial({ color: '#f4fff8' }), tubeMesh = new T.Mesh(new T.CapsuleGeometry(0.014, 1.18, 4, 12), glow); tubeMesh.rotation.x = Math.PI / 2; tubeMesh.position.copy(at(0.068, 2.4, 2.49)); scene.add(tubeMesh);
  const bulb = new T.Mesh(new T.SphereGeometry(0.04, 20, 14), new T.MeshBasicMaterial({ color: '#ffe2b0' })); bulb.position.copy(at(4.05, -0.27, 2.28)); scene.add(bulb);
  const street = new T.Mesh(new T.PlaneGeometry(16, 8), new T.MeshBasicMaterial({ map: NIGHT() })); street.position.copy(at(2, 11, 1.6)); scene.add(street);
  // rain
  const N = small ? 160 : 340, pos = new Float32Array(N * 6), sp = Array.from({ length: N }, () => [Math.random() * 5 - 0.5, 4.9 + Math.random() * 4, Math.random() * 5 - 1, 6 + Math.random() * 3]), rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(pos, 3));
  const rain = new T.LineSegments(rg, new T.LineBasicMaterial({ color: '#9fb0c4', transparent: true, opacity: 0.22 })); rain.frustumCulled = false; scene.add(rain);
  let flashT = -1; const amb = new T.HemisphereLight('#eaf4f0', '#8a8172', 0.5); scene.add(amb);
  const w: World = {
    room, meshes, mix, flick, tube: true, bulb,
    setTube(on, quiet) { w.tube = on; scene.environment = envs[on ? 0 : 1]; scene.environmentIntensity = (on ? RANGE.envOn : RANGE.envOff); mix.value = on ? 1 : 0; amb.intensity = on ? 0.3 : 0.05; tubeMesh.visible = true; glow.color.set(on ? '#f4fff8' : '#3a3f3d'); flashT = on && !quiet ? 0 : -1; if (on) flick.value = 1; },
    tick(dt, t) {
      if (flashT >= 0) { flashT += dt; const lit = flashT > 0.95 || (flashT > 0.12 && flashT < 0.2) || (flashT > 0.42 && flashT < 0.5) || (flashT > 0.66 && flashT < 0.8); mix.value = lit ? 1 : 0; glow.color.set(lit ? '#f4fff8' : '#3a3f3d'); if (flashT > 0.95) flashT = -1; }
      for (let i = 0; i < N; i++) { const p = sp[i]; p[2] -= p[3] * dt; if (p[2] < -1) p[2] = 4; const k = i * 6; pos[k] = p[0]; pos[k + 1] = p[2]; pos[k + 2] = -p[1]; pos[k + 3] = p[0] + 0.01; pos[k + 4] = p[2] + 0.16; pos[k + 5] = -p[1]; } rg.attributes.position.needsUpdate = true; void t;
    },
  };
  w.setTube(true, true); return w;
}

/** Where a person can stand. Boxes are x0, y0, x1, y1. */
const FREE = [[0.22, 0.2, 4.38, 3.8], [3.5, -0.5, 4.0, 0.5], [2.2, -2.3, 4.9, -0.38]];
const SOLID = [[0, 1.6, 0.76, 3.04], [2.84, 1.66, 3.34, 2.6], [3.84, 1.26, 4.6, 2.88], [3.5, 3.46, 4.6, 4], [4.1, 0, 4.2, 0.82], [0.09, 1.23, 0.35, 1.49], [2, -2.2, 2.78, -0.62], [4.61, -0.79, 4.95, -0.45], [2.82, -0.62, 3.16, -0.2], [4.6, -1.36, 4.98, -0.96]], ROUND = [[1.32, 2.72, 0.24]];
export function walk(x: number, y: number, r = 0.17) {
  const ok = (a: number, b: number) => FREE.some(([p, q, s, t]) => a >= p && a <= s && b >= q && b <= t) && !SOLID.some(([p, q, s, t]) => { const dx = a - Math.max(p, Math.min(a, s)), dy = b - Math.max(q, Math.min(b, t)); return dx * dx + dy * dy < r * r; }) && !ROUND.some(([p, q, s]) => Math.hypot(a - p, b - q) < s + r * 0.6);
  return ok(x, y);
}
