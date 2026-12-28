/** The picture: glow around lamps, a graded print, and a floor that reflects the room. Quality is lowered by itself on slower machines. */
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const GRADE = {
  uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uPx: { value: new T.Vector2(1, 1) }, uView: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uT, uView; uniform vec2 uPx;
    float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; vec3 n = texture2D(tDiffuse, vUv + vec2(uPx.x, 0.)).rgb + texture2D(tDiffuse, vUv - vec2(uPx.x, 0.)).rgb + texture2D(tDiffuse, vUv + vec2(0., uPx.y)).rgb + texture2D(tDiffuse, vUv - vec2(0., uPx.y)).rgb; c = max(c + (c - n * .25) * .32, 0.);
      float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.3); vec3 s = c * c * (3. - 2. * c); c = mix(c, s, .42); c += mix(vec3(-.006, .002, .018), vec3(.02, .008, -.016), smoothstep(.08, .7, l)) * (1. - uView);
      vec2 q = vUv - .5; c *= 1. - smoothstep(.32, .86, length(q * vec2(1.05, 1.))) * .5 * (1. - uView); c += (h(vUv * 913. + uT) - .5) * .022; gl_FragColor = vec4(c, 1.); }`,
};
export class Post {
  comp: EffectComposer; bloom: UnrealBloomPass; grade: ShaderPass; level: number; slow = 0; n = 0; sum = 0; rt?: T.WebGLRenderTarget; vcam = new T.PerspectiveCamera(); mat = new T.Matrix4(); on = { value: 0 }; refl: { value: T.Texture | null } = { value: null };
  constructor(public gl: T.WebGLRenderer, public scene: T.Scene, public cam: T.PerspectiveCamera, small: boolean) {
    this.level = small ? 1 : 3; const t = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: small ? 2 : 4 }); this.comp = new EffectComposer(gl, t); this.comp.addPass(new RenderPass(scene, cam)); this.bloom = new UnrealBloomPass(new T.Vector2(4, 4), 0.1, 0.45, 1.15); this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass()); this.grade = new ShaderPass(GRADE); this.comp.addPass(this.grade);
    if (!small) { this.rt = new T.WebGLRenderTarget(640, 360, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }); this.refl.value = this.rt.texture; this.on.value = 1; }
  }
  /** Lets a floor material show the mirrored room, blurred by its polish. */
  polish(m: T.MeshStandardMaterial) {
    if (!this.rt) return; const old = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { old?.call(m, sh, r); Object.assign(sh.uniforms, { uRefl: this.refl, uReflM: { value: this.mat }, uReflOn: this.on });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec4 vRefl; uniform mat4 uReflM;').replace('#include <project_vertex>', '#include <project_vertex>\nvRefl = uReflM * modelMatrix * vec4(transformed, 1.);');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vRefl; uniform sampler2D uRefl; uniform float uReflOn;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec2 ru = vRefl.xy / vRefl.w; float gz = pow(1. - clamp(dot(geometryNormal, geometryViewDir), 0., 1.), 3.2); float tex = dot(diffuseColor.rgb, vec3(.33)); vec3 rc = textureLod(uRefl, ru + (tex - .4) * .006, 1.6).rgb * .55 + textureLod(uRefl, ru, 3.4).rgb * .45; float k = (.05 + .62 * gz) * uReflOn; reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, rc, k); reflectedLight.indirectDiffuse *= 1. - k * .5; }`); }; m.customProgramCacheKey = () => 'flat-floor'; m.needsUpdate = true;
  }
  mirror(hide: T.Object3D[]) {
    const c = this.cam, v = this.vcam; if (!this.rt || !this.on.value || c.position.y < 0.05) return; const f = new T.Vector3(0, 0, -1).applyQuaternion(c.quaternion).add(c.position), u = new T.Vector3(0, 1, 0).applyQuaternion(c.quaternion); v.position.set(c.position.x, -c.position.y, c.position.z); v.up.set(u.x, -u.y, u.z); v.lookAt(f.x, -f.y, f.z); v.near = c.near; v.far = c.far; v.updateMatrixWorld(); v.projectionMatrix.copy(c.projectionMatrix); v.projectionMatrixInverse.copy(c.projectionMatrixInverse); this.mat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    const was = hide.map((o) => o.visible), s = this.gl.shadowMap.autoUpdate, keep = this.gl.getRenderTarget(), k = this.on.value; hide.forEach((o) => { o.visible = false; }); this.gl.shadowMap.autoUpdate = false; this.on.value = 0; this.refl.value = null; this.gl.setRenderTarget(this.rt); this.gl.clear(); this.gl.render(this.scene, v); this.gl.setRenderTarget(keep); this.gl.shadowMap.autoUpdate = s; this.on.value = k; this.refl.value = this.rt.texture; hide.forEach((o, i) => { o.visible = was[i]; });
  }
  size(w: number, h: number, ratio: number) { this.comp.setPixelRatio(ratio); this.comp.setSize(w, h); this.grade.uniforms.uPx.value.set(1 / (w * ratio), 1 / (h * ratio)); this.rt?.setSize(Math.round(w * 0.5), Math.round(h * 0.5)); }
  render(t: number, view: boolean, hide: T.Object3D[]) { this.mirror(hide); this.grade.uniforms.uT.value = t % 10; this.grade.uniforms.uView.value = view ? 1 : 0; this.comp.render(); }
  /** Watches the frame rate and returns true when the quality has been lowered. */
  watch(ms: number) { if (ms > 250) return false; this.n++; this.sum += ms; if (this.n < 60) return false; const a = this.sum / this.n; this.n = this.sum = 0; if (a < 24 || this.level === 0) return false; this.level--; if (this.level <= 2) this.on.value = 0; if (this.level === 0) this.bloom.enabled = false; return true; }
  dispose() { this.comp.dispose(); this.bloom.dispose(); this.rt?.dispose(); }
}
