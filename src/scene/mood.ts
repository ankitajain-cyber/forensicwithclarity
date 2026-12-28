/** The night around the flat: a patrol car below the window, dust in the air and a beam in front of the torch. */
import * as T from 'three';
import { at } from './world';
import { paint } from './props';
import type { Scene } from './game';

export type Mood = { tick: (dt: number, t: number, g: Scene) => void };
export function mood(scene: T.Scene, small: boolean): Mood {
  // Patrol light, thrown up from the street through the shape of the window.
  const cookie = paint(256, 256, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.filter = 'blur(5px)'; g.fillStyle = '#fff'; g.fillRect(52, 74, 72, 40); g.fillRect(132, 74, 72, 40); g.fillRect(52, 122, 72, 62); g.fillRect(132, 122, 72, 62); });
  const beacon = new T.SpotLight('#3b6bff', 0, 18, 0.21, 0.5, 1.2); beacon.map = cookie; beacon.position.copy(at(1.4, 10.5, -3.2)); beacon.target.position.copy(at(2.25, 1.6, 2.5)); scene.add(beacon, beacon.target);
  const n = small ? 90 : 220, pos = new Float32Array(n * 3), v = Array.from({ length: n }, (_, i) => { pos.set([Math.random() * 4.4 + 0.1, Math.random() * 2.5 + 0.1, -Math.random() * 3.8 - 0.1], i * 3); return [Math.random() * 6.28, 0.01 + Math.random() * 0.02]; }), geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  const dot = paint(32, 32, (g) => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(1, '#fff0'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); }), uni = { map: { value: dot }, uP: { value: new T.Vector3() }, uD: { value: new T.Vector3(0, 0, -1) }, uOn: { value: 0 }, uAmb: { value: 0.1 }, uH: { value: 700 } };
  const motes = new T.Points(geo, new T.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'uniform vec3 uP, uD; uniform float uOn, uAmb, uH; varying float vA; void main(){ vec3 d = position - uP; float l = length(d); float c = dot(d / max(l, .01), uD); vA = uAmb + uOn * smoothstep(.9, .985, c) * smoothstep(3.4, .3, l); vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; vA *= smoothstep(.12, .5, -m.z); gl_PointSize = clamp(.0042 * uH / max(.1, -m.z), 1.2, 9.); }', fragmentShader: 'uniform sampler2D map; varying float vA; void main(){ gl_FragColor = vec4(vec3(1., .95, .85), texture2D(map, gl_PointCoord).a * vA); }' })); motes.frustumCulled = false; scene.add(motes);
  const cone = new T.Mesh(new T.ConeGeometry(0.62, 1.9, 40, 1, true), new T.ShaderMaterial({ uniforms: { uOn: uni.uOn }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, vertexShader: 'varying vec3 vN, vV; varying float vY; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); vY = uv.y; gl_Position = projectionMatrix * m; }', fragmentShader: 'uniform float uOn; varying vec3 vN, vV; varying float vY; void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); gl_FragColor = vec4(vec3(1., .92, .76), e * vY * vY * .16 * uOn); }' })); cone.visible = false; scene.add(cone);
  const up = new T.Vector3(0, 1, 0), d = new T.Vector3(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  return { tick(dt, t, g) {
    const k = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.6), blue = still || Math.sin(t * 1.3) > 0; beacon.color.set(blue ? '#2f62ff' : '#ff2a22'); beacon.intensity = k * k * (g.world.tube ? 26 : 34);
    for (let i = 0; i < n; i++) { const q = v[i]; q[0] += dt * 0.3; pos[i * 3] += Math.sin(q[0]) * q[1] * dt * 1.4; pos[i * 3 + 1] += (Math.cos(q[0] * 0.7) * 0.012 - 0.002) * dt * 2; pos[i * 3 + 2] += Math.cos(q[0] * 1.2) * q[1] * dt; if (pos[i * 3 + 1] < 0.03) pos[i * 3 + 1] = 2.6; } geo.attributes.position.needsUpdate = true;
    const s = g.spot, on = s.intensity > 0; d.copy(g.spotAt.position).sub(s.position).normalize(); uni.uP.value.copy(s.position); uni.uD.value.copy(d); uni.uOn.value = on ? (g.world.tube ? 0.25 : 0.9) : 0; uni.uAmb.value = g.world.tube ? 0.12 : 0.02; uni.uH.value = g.el.height;
    cone.visible = on && !!g.torchDown && !g.world.tube; if (cone.visible) { cone.quaternion.setFromUnitVectors(up, d.clone().negate()); cone.position.copy(s.position).addScaledVector(d, 0.95); }
  } };
}
