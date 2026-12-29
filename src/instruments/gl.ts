/** One picture drawn by one fragment program. The instruments share it. */
const VERT = `#version 300 es
in vec2 a; out vec2 uv; void main(){ uv = a; gl_Position = vec4(a, 0., 1.); }`;
export const HEAD = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o; uniform vec2 size; uniform float time;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float gr(vec2 i, vec2 f){ float a = hash(i) * 6.2831853; return dot(vec2(cos(a), sin(a)), f); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.); return clamp(.5 + .78 * mix(mix(gr(i, f), gr(i + vec2(1, 0), f - vec2(1, 0)), u.x), mix(gr(i + vec2(0, 1), f - vec2(0, 1)), gr(i + vec2(1, 1), f - vec2(1, 1)), u.x), u.y), 0., 1.); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.62, 1.22, -1.22, 1.62) * p + 17.1; a *= .5; } return s; }
`;
export type View = ReturnType<typeof view>;
export function view(canvas: HTMLCanvasElement, frag: string, before: (v: { w: number; h: number; dt: number }) => boolean | void) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true }); if (!gl) throw new Error('gl');
  const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) || 'shader'); return s; };
  const pr = gl.createProgram()!; gl.attachShader(pr, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, make(gl.FRAGMENT_SHADER, HEAD + frag)); gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = new Map<string, WebGLUniformLocation | null>(), loc = (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(pr, n)); return at.get(n)!; };
  let units = 0, raf = 0, dirty = true, last = 0, scale = 1, slow = 0, dead = false;
  const v = {
    gl, el: canvas,
    set(n: string, ...x: number[]) { const l = loc(n); if (x.length === 1) gl.uniform1f(l, x[0]); else if (x.length === 2) gl.uniform2f(l, x[0], x[1]); else if (x.length === 3) gl.uniform3f(l, x[0], x[1], x[2]); else gl.uniform4f(l, x[0], x[1], x[2], x[3]); },
    /** A texture made by the caller while it is bound. */
    tex(n: string, fill: () => void) { const t = gl.createTexture(), u = units++; gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); fill(); gl.uniform1i(loc(n), u); return { fill(f: () => void) { gl.activeTexture(gl.TEXTURE0 + u); f(); dirty = true; } }; },
    redraw() { dirty = true; }, shot: (q = 0.82) => { frame(performance.now(), true); return canvas.toDataURL('image/jpeg', q); },
    end() { dead = true; cancelAnimationFrame(raf); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
  function fit() { const d = Math.min(devicePixelRatio || 1, 2) * scale, w = Math.max(2, Math.round(canvas.clientWidth * d)), h = Math.max(2, Math.round(canvas.clientHeight * d)); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl!.viewport(0, 0, w, h); dirty = true; } }
  function frame(t: number, force = false) {
    if (dead) return; const dt = Math.min(0.1, (t - last) / 1000 || 0); if (!force) last = t; fit(); const live = before({ w: canvas.clientWidth, h: canvas.clientHeight, dt: force ? 0 : dt }) === true;
    if (live || dirty || force) { const s = performance.now(); dirty = false; v.set('size', canvas.width, canvas.height); v.set('time', t / 1000); gl!.drawArrays(gl!.TRIANGLES, 0, 3); if (!force && scale > 0.5) { gl!.flush(); slow = dt > 0.045 || performance.now() - s > 30 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 14) { slow = 0; scale *= 0.8; } } }
    if (!force) raf = requestAnimationFrame((x) => frame(x));
  }
  raf = requestAnimationFrame((x) => frame(x)); return v;
}
export const picture = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('picture')); i.src = src; });
export function imageTexture(gl: WebGL2RenderingContext, img: HTMLImageElement) { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, img); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); }
