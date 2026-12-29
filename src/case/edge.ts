/** The edge of a broken pane. A crack leaves curved ribs on the glass, square to the face where it began. */
import { shatter } from '../lib/glass';
import { view } from '../instruments/gl';
import { btn, h, hold, keys, shell, wheel, type Job } from '../instruments/shell';
const FRAG = `
uniform float lamp, k, px, conc, flip, sd;
const float T = 160.;
float ribs(vec2 q){ float t = clamp(flip > .5 ? 1. - q.y / T : q.y / T, 0., 1.); if (conc > .5) t = 1. - t; float g = 34. * (1. / sqrt(1.02 - t * t) - 1.); float x = q.x - g * (1. + .25 * sin(q.x * .004 + sd)) + 9. * (noise(vec2(q.x * .012, sd)) - .5) + sd * 77.; float p = x / 30., i = floor(p), f = fract(p), w = .10 + .10 * hash(vec2(i, sd)); float a = .45 + .9 * hash(vec2(i, sd + 3.)); float b = a * exp(-pow((f - .5) / w, 2.)); float p2 = x / 11.3, i2 = floor(p2), f2 = fract(p2); b += .30 * hash(vec2(i2, sd + 7.)) * exp(-pow((f2 - .5) / .2, 2.)); 
  float hk = smoothstep(.82, 1., t) * noise(vec2(q.x * .30 + t * 4., t * 2.5 + sd)) * 1.6; return b * 7. * smoothstep(1.02, .90, t) + hk * 3. + fbm(q * .02 + sd) * 5.; }
void main(){ vec2 q = vec2(px, T * .5) + vec2(uv.x, uv.y) * size * .5 * k; float y = q.y + 3. * (noise(vec2(q.x * .01, sd + 5.)) - .5); vec3 c = vec3(.018, .022, .026) * (1.2 - .4 * length(uv)); float dusty = flip > .5 ? y - T : -y;
  if (y > 0. && y < T) { vec2 e = vec2(max(1., k * 1.2), 0.); vec2 g = vec2(ribs(q + e) - ribs(q - e), ribs(q + e.yx) - ribs(q - e.yx)) / (2. * e.x); vec2 L = vec2(cos(lamp), sin(lamp)); float s = dot(g, L); float edge = min(y, T - y); c = vec3(.05, .13, .12) + vec3(.04, .10, .09) * fbm(q * vec2(.006, .02)); c += vec3(.55, .80, .74) * max(0., s) * 1.15; c += vec3(1., 1., .96) * pow(clamp(s * 1.25, 0., 1.4), 4.) * .5; c *= 1. - .55 * clamp(-s, 0., 1.); c += vec3(.35, .6, .55) * exp(-edge / 5.) * .8; c += vec3(.8, 1., .95) * exp(-edge / 1.3) * .7; }
  if (dusty > 0. && dusty < 46.) { float a = dusty / 46.; float d = smoothstep(.40 + a * .42, .62 + a * .42, noise(q * .16 + 3.) * .6 + noise(q * .45) * .5); float sh = .55 + .7 * noise(q * .45 + vec2(1.4, -1.4)); c = mix(c, vec3(.47, .41, .33) * sh, d); }
  if (dusty > -14. && dusty <= 0.) c = mix(c, vec3(.40, .35, .28) * (.6 + .6 * noise(q * .4)), smoothstep(.60, .74, noise(q * .2 + 9.)) * .8);
  c += (hash(gl_FragCoord.xy) - .5) * .02; o = vec4(pow(clamp(c, 0., 1.), vec3(1. / 1.35)), 1.); }`;
export type Edge = { crack: string; face: string; side: string; ok: boolean };
export function open(base: string, job: Job<Edge>, old?: Edge) {
  const s = shell('edge', 'Edge of the glass', base, 'The broken edge of a pane seen end on, with curved rib marks between its two faces.'), B = shatter(12, 230, 170, 460, 340, 7);
  let lamp = 0.5, z = 1, x = 0, flip = 0, at = -1; const said: Partial<Edge> = { ...old };
  const v = view(s.canvas, FRAG, () => { v.set('k', (250 / s.canvas.height) / z); v.set('px', x); v.set('lamp', lamp); v.set('flip', flip); v.set('conc', at >= 100 ? 1 : 0); v.set('sd', (at + 2) % 100 * 1.37 + 1); }); s.off.push(v.end);
  const zoom = (k: number) => { z = Math.min(5, Math.max(0.8, z * k)); wz.show(); v.redraw(); }; hold(s.canvas, { drag: (dx) => { x -= dx * (s.canvas.width / s.canvas.clientWidth) * (250 / s.canvas.height) / z; v.redraw(); }, zoom });
  const wl = wheel('Lamp', (p) => { lamp += p * 0.012; v.redraw(); }, { read: () => `${Math.round((((lamp * 180) / Math.PI) % 360 + 360) % 360)}°` }), wx = wheel('Move along the edge', (p) => { x += p * 0.8; v.redraw(); }), wz = wheel('Magnify', (p) => zoom(Math.exp(p * 0.006)), { read: () => `${(z * 25).toFixed(0)}×` });
  s.canvas.addEventListener('keydown', (e) => { const d = ({ ArrowLeft: -20, ArrowRight: 20 } as Record<string, number>)[e.key]; if (d) { x += d; v.redraw(); e.preventDefault(); } });
  s.panel.append(wl.el, wx.el, wz.el, h('div', { class: 'ix-ctl' }, h('span', { class: 'ix-l' }, 'Piece'), btn('Turn it over', () => { flip = 1 - flip; v.redraw(); }))); s.tools.append(btn('How to read an edge', help), btn('Leave', s.leave));
  const next = () => s.now(at < 0 ? 'Choose a crack on the rebuilt pane.' : 'Turn the lamp until the ribs stand out. Which face do they meet squarely? The outer face carries road dust.', btn('Another crack', pane), at >= 0 && btn('Record what you see', record, 'main'));
  /** The pane is shown rebuilt. Rays are numbered from 0, arcs from 100. */
  function pane() {
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 460 340'); svg.setAttribute('class', 'ix-pane'); svg.innerHTML = `<rect width="460" height="340" class="g"/><path d="${B.radial}" class="c"/><path d="${B.rings}" class="c"/>`;
    const pick = (d: string, id: number, name: string) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', `hit${id === at ? ' on' : ''}`); p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button'); p.setAttribute('aria-label', name); const go = () => { at = id; x = 0; flip = id % 2; s.hide(); v.redraw(); next(); }; p.addEventListener('click', go); p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); svg.append(p); };
    B.rays.forEach((r, i) => pick(r.map((q, j) => `${j ? 'L' : 'M'}${q[0]} ${q[1]}`).join(''), i, `Crack ${i + 1}, running out from the centre`)); (B.rings.match(/M[^M]+/g) ?? []).forEach((d, i) => pick(d, 100 + i, `Crack ${B.rays.length + i + 1}, crossing between two others`));
    s.paper([h('h2', {}, 'The pane, rebuilt'), h('p', {}, 'The pieces have been fitted together on tape. Choose the crack whose edge you want to put under the lamp.'), svg as unknown as HTMLElement]);
  }
  function record() {
    const go = h('button', { type: 'button', class: 'main', disabled: true, onclick: () => { const conc = at >= 100; job.done({ ...said, ok: said.crack === (conc ? 'conc' : 'radial') && said.face === (conc ? 'in' : 'out') && said.side === 'in' } as Edge); s.leave(); } }, 'Close the worksheet'), set = (k: 'crack' | 'face' | 'side') => (id: string) => { said[k] = id; go.disabled = !(said.crack && said.face && said.side); }; go.disabled = !(said.crack && said.face && said.side);
    s.paper([h('h2', {}, 'Worksheet: edge of the glass'), h('section', {}, h('h3', {}, 'The crack I examined'), keys('Crack', [['radial', 'Runs out from the centre'], ['conc', 'Crosses between two others']], set('crack'), said.crack ?? '').el), h('section', {}, h('h3', {}, 'The ribs are square to'), keys('Face', [['out', 'The dusty, outer face'], ['in', 'The clean, inner face']], set('face'), said.face ?? '').el), h('section', {}, h('h3', {}, 'So the blow came from'), keys('Side', [['in', 'Inside the shop'], ['out', 'The lane outside']], set('side'), said.side ?? '').el), h('div', { class: 'ix-row' }, go, btn('Look again', s.hide))]);
  }
  function help() { s.paper([h('h2', {}, 'How to read an edge'), h('p', {}, 'A crack begins on the face that is stretched. There the ribs stand square to the surface. They then bend and run almost level with the other face.'), h('ul', {}, h('li', {}, 'A crack that runs out from the centre begins on the face away from the blow.'), h('li', {}, 'A crack that crosses between two others begins on the face that was struck.')), h('p', {}, 'The rule fails for tempered and laminated glass. This pane is ordinary window glass.'), h('p', {}, s.link(['How glass breaks', 'glass/fractures'])), h('div', { class: 'ix-row' }, btn('Back to the lamp', at < 0 ? pane : s.hide, 'main'))]); }
  next(); s.paper([...job.intro, h('div', { class: 'ix-row' }, btn('See the rebuilt pane', pane, 'main'), btn('How to read an edge', help))]);
  return s;
}
