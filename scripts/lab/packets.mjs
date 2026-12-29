/** Paints the sealed packets of the case "The locked shop": brown paper, string and wax, lit from the upper left. See README.md. */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright-core');
const dir = process.argv[2], font = (f) => readFileSync(`${dir}/${f}.woff2`).toString('base64');
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage();
await p.setContent(`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${font('nothing-you-could-do')})}</style><p style="font-family:B">b</p>`); await p.evaluate(() => document.fonts.ready);
const LIST = [
  { id: 'pane', w: 1200, h: 900, kind: 0, tint: [0.66, 0.49, 0.31], seal: 'PS 4', seals: [[600, 450, 82]], label: [80, 80, 450, 215], text: ['A', 'Broken pane,', 'rear window'] },
  { id: 'jacket', w: 1100, h: 720, kind: 1, tint: [0.80, 0.67, 0.45], seal: 'PS 7', seals: [[550, 420, 84]], label: [60, 440, 390, 215], text: ['B', 'Glass from', 'jacket'] },
  { id: 'swab', w: 1100, h: 460, kind: 2, tint: [0.90, 0.90, 0.87], seal: 'PS 4', seals: [[880, 230, 78]], label: [70, 120, 560, 220], text: ['C', 'Swab, inside of', 'window latch'] },
  { id: 'pad', w: 900, h: 1100, kind: 3, tint: [0.72, 0.56, 0.38], seal: 'PS 4', seals: [[450, 330, 82]], label: [200, 700, 500, 230], text: ['D', 'Day book from', 'the counter'] },
  { id: 'folder', w: 1000, h: 1240, kind: 4, tint: [0.83, 0.70, 0.46], seal: '', seals: [[-900, -900, 10]], label: [130, 210, 740, 235], text: ['118', '', 'The locked shop'] },
  { id: 'sheet', w: 800, h: 1040, kind: 5, tint: [0.93, 0.93, 0.89], seal: '', seals: [[-900, -900, 10]], label: [60, 70, 680, 160], text: ['E', 'Mortuary sheet'] },
];
for (const k of LIST) {
  const url = await p.evaluate((k) => {
    const { w, h } = k, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
    const t = document.createElement('canvas'); t.width = w; t.height = h; const g = t.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    const [lx, ly, lw, lh] = k.label; g.fillStyle = '#0f0'; g.fillRect(lx, ly, lw, lh); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#f00'; g.font = '700 74px "Liberation Sans"'; g.fillText(k.text[0], lx + 22, ly + 80); g.font = '50px B'; k.text.slice(1).forEach((s, i) => g.fillText(s, lx + (i || k.text.length > 2 ? 22 : 22) + (i ? 0 : 70), ly + 82 + i * 72)); if (k.kind === 5) { g.fillStyle = '#900'; for (let i = 0; i < 11; i++) { g.fillRect(70, 300 + i * 58, 190, 9); g.fillRect(300, 300 + i * 58, 240 + ((i * 97) % 190), 9); } } g.fillStyle = '#c00000'; g.fillRect(lx + 20, ly + lh - 26, lw - 40, 3);
    g.filter = 'blur(1.6px)'; g.fillStyle = '#00f'; g.textAlign = 'center'; for (const [x, y, r] of k.seals) { g.font = '700 50px "Liberation Serif"'; g.fillText(k.seal, x, y + 17); g.strokeStyle = '#00f'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r * 0.7, 0, 7); g.stroke(); }
    const F = `#version 300 es
precision highp float; out vec4 o; uniform vec2 S; uniform sampler2D T; uniform vec3 tint; uniform float kind; uniform vec3 seal;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float gr(vec2 i, vec2 f){ float a = hash(i) * 6.2831853; return dot(vec2(cos(a), sin(a)), f); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*f*(f*(f*6.-15.)+10.); return clamp(.5 + .78 * mix(mix(gr(i,f), gr(i+vec2(1,0), f-vec2(1,0)), u.x), mix(gr(i+vec2(0,1), f-vec2(0,1)), gr(i+vec2(1,1), f-vec2(1,1)), u.x), u.y), 0., 1.); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.62, 1.22, -1.22, 1.62) * p + 17.1; a *= .5; } return s; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
float box(vec2 q){ vec2 e = abs(q - S * .5) - S * .5 + 26.; e += 5. * (noise(q.yx * .006 + 3.) - .5) + 1.4 * (noise(q * .09) - .5); return max(e.x, e.y); }
float wax(vec2 q){ vec2 d = q - seal.xy; float a = atan(d.y, d.x); return length(d) - seal.z * (1. + .17 * (noise(vec2(cos(a), sin(a)) * 1.7 + seal.xy) - .5) + .05 * sin(a * 5. + 1.)); }
float str(vec2 q){ float r = 1e3; if (kind == 0. && wax(q) > -4.) { float bx = 5. * sin(q.x * .008), by = 5. * sin(q.y * .009 + 2.); r = min(abs(q.y - S.y * .5 - bx), abs(q.x - S.x * .5 - by)); } return r; }
float H(vec2 q){ float e = box(q); float c = 0.; for (int i = 0; i < 9; i++) { float f = float(i); vec2 a = vec2(hash(vec2(f, 1. + kind)), hash(vec2(f, 5. + kind))) * S, b = a + (vec2(hash(vec2(f, 9.)), hash(vec2(f, 13. + kind))) - .5) * S * .8; float d = seg(q + 7. * (noise(q * .02 + f) - .5), a, b); c += exp(-d / 5.) * (hash(vec2(f, 21.)) - .5) * (kind == 2. || kind >= 4. ? 0. : 5.); }
  float z = c + fbm(q * .010 + kind * 9.) * (kind == 2. || kind == 5. ? 5. : kind == 4. ? 9. : 27.) + fbm(q * .16) * 1.8 + noise(q * .8) * .5; z -= 16. * smoothstep(-20., 0., e);
  if (kind == 0. && wax(q) > -4.) { z += 9. * smoothstep(0., 5., q.y - S.y * .5 + 90. + 8. * noise(q * .01)) ; float s = str(q); z -= 11. * exp(-s / 13.); if (s < 7.) z += sqrt(49. - s * s) * 1.6 + 1.5 * sin((q.x + q.y) * .55 + s * .3); }
  if (kind == 1.) { float f = q.y - (S.y * .20 + S.y * .42 * (1. - abs(q.x / S.x - .5) * 2.)); z -= 8. * smoothstep(-3., 3., f); }
  if (kind == 2.) { z += 7. * smoothstep(2., -2., abs(q.x - S.x * .66) - 2.) * -1.; }
  if (kind == 4.) { z -= 7. * smoothstep(-3., 3., S.x * .055 - q.x); z += 10. * smoothstep(3., -3., abs(q.x - S.x * .055) - 3.) * -.6; }
  if (kind == 3.) { float f = q.y - S.y * .30 - 3. * noise(q * .02); z -= 8. * smoothstep(-3., 3., f); }
  vec4 t = texture(T, q / S); z = mix(z, z + 4., t.g); float w = wax(q); if (w < 0.) { float d = min(1., -w / 15.); float press = smoothstep(-seal.z * .16, -seal.z * .26, w); z = mix(z, z * .2 + 8., .9) + 24. * sqrt(1. - (1. - d) * (1. - d)) - 11. * press + t.b * 7. * press + 3. * noise(q * .03); } return z; }
void main(){ vec2 q = vec2(gl_FragCoord.x, S.y - gl_FragCoord.y); float e = box(q); vec4 t = texture(T, q / S); vec2 d = vec2(1.2, 0.); vec3 n = normalize(vec3(H(q - d) - H(q + d), H(q - d.yx) - H(q + d.yx), 7.)); vec3 L = normalize(vec3(-.55, -.62, .72)); float dif = max(0., dot(n, L)) * 1.36; vec3 V = vec3(0., 0., 1.), R = normalize(L + V);
  float fib = noise(vec2(q.x * .03 + noise(q * .04) * 3., q.y * .5)); vec3 c = tint * (.90 + .16 * fbm(q * .02 + 4.)) * (.94 + .12 * fib); c *= dif * .8 + .2; 
  if (kind == 0.) { float s = str(q); if (s < 7.5) { c = vec3(.86, .80, .66) * (dif * .8 + .2) * (.82 + .2 * sin((q.x + q.y) * .55 + s * .3)); } else c *= 1. - .38 * exp(-(s - 7.) / 7.); }
  c = mix(c, vec3(.95, .94, .89) * (dif * .5 + .5), step(.5, t.g)); c = mix(c, vec3(.10, .13, .33), t.r * step(.3, t.g) * .9); if (kind == 5.) c = mix(c, vec3(.35, .37, .42), t.r * step(t.g, .3) * .7);
  vec4 h2 = texture(T, (q - vec2(5., 6.)) / S); c *= 1. - .25 * step(.5, h2.g) * step(t.g, .5);
  float w = wax(q); c *= 1. - .5 * smoothstep(16., 0., wax(q - vec2(6., 8.))) * step(0., w); if (w < 0.) { float sp = pow(max(0., dot(n, R)), 38.) * .75 + pow(max(0., dot(n, R)), 7.) * .10; c = vec3(.50, .035, .045) * (dif * .85 + .16) * (.9 + .2 * noise(q * .05)) + vec3(1., .86, .8) * sp; }
  o = vec4(pow(clamp(c, 0., 1.), vec3(.92)), smoothstep(1., -1., e)); }`;
    const sh = (ty, src) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, t); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE);
    const u = (n) => gl.getUniformLocation(pr, n); gl.uniform2f(u('S'), w, h); gl.uniform3f(u('tint'), ...k.tint); gl.uniform1f(u('kind'), k.kind); gl.uniform3f(u('seal'), ...k.seals[0]); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); const e = gl.getError(); if (e) throw new Error('gl ' + e);
    const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; c2.getContext('2d').drawImage(cv, 0, 0); return c2.toDataURL('image/webp', 0.84);
  }, k);
  const d = Buffer.from(url.split(',')[1], 'base64'); writeFileSync(`public/case/${k.id}.webp`, d); console.log(k.id, d.length);
}
await b.close();
