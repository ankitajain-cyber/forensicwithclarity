import { h, pick, say, svg } from '../lib/ui';
/** A cloth with four traces, under three lamps and through three camera filters. */
export default (el: HTMLElement) => {
  let l = 'white', f = 'none'; const q = h('p', { class: 'big' }), s = say();
  const d = svg('0 0 640 420', 'A dark cloth with traces on it', '<rect class="cl" width="640" height="420"/><path class="fold" d="M0 90C160 60 300 140 640 80M0 300C200 340 420 260 640 330" fill="none" stroke-width="16"/><path class="bl" d="M96 96Q150 66 190 104Q214 150 170 176Q120 192 92 160Q74 124 96 96ZM206 190a11 11 0 1 0 .1 0ZM232 150a7 7 0 1 0 .1 0Z"/><path class="fl" d="M352 210Q420 178 474 218Q520 262 470 300Q410 328 356 296Q318 250 352 210ZM520 316a13 13 0 1 0 .1 0Z"/><path class="fi" d="M430 70C470 40 500 110 540 80S590 60 604 96" fill="none" stroke-width="5"/><path class="de" d="M110 300Q160 270 210 306Q230 348 180 366Q120 372 104 340Z"/><rect class="veil" width="640" height="420"/><g class="tag9"><text x="96" y="222">1</text><text x="410" y="354">2</text><text x="560" y="134">3</text><text x="140" y="400">4</text></g>', 'uv9');
  type Look = { cl: string; fold: string; bl: string; fl: string; fi: string; de: string; veil: string; t: string; s: string };
  const N: Look = { cl: '#26324a', fold: '#1d283d', bl: '#1c1a26', fl: '#2a364e', fi: '#4a5670', de: '#28344c', veil: 'transparent', t: 'An ordinary photograph', s: 'Only a dark patch at 1 can be suspected. It must be taken first, because it shows where everything lies.' };
  const V: Record<string, Look> = {
    'white-none': N, 'white-stop': { ...N, s: 'The filter has removed ultraviolet, which the picture did not need. Nothing new is seen.' },
    'white-pass': { cl: '#0d0d0f', fold: '#0a0a0c', bl: '#09090a', fl: '#0e0e10', fi: '#111113', de: '#0d0d0f', veil: 'transparent', t: 'Almost black', s: 'A white lamp gives very little ultraviolet, and this filter blocks everything else.' },
    'uv-none': { cl: '#2b1f63', fold: '#241a56', bl: '#140f30', fl: '#7f9fd6', fi: '#8fb98a', de: '#7f93d8', veil: 'rgb(96 60 200 / .45)', t: 'The glow is veiled', s: 'Violet light from the lamp and stray ultraviolet lie over the picture. The camera needs a barrier filter.' },
    'uv-stop': { cl: '#090b14', fold: '#070911', bl: '#020203', fl: '#a9dcff', fi: '#8dff7a', de: '#8fb6ff', veil: 'transparent', t: 'Ultraviolet fluorescence', s: 'Only the visible glow is recorded. Stain 2 and fibre 3 are clear, and blood at 1 stays dark. Mark 4 is washing powder: it glows too, so a glow is only a sign for further testing.' },
    'uv-pass': { cl: '#7d7d7b', fold: '#6e6e6c', bl: '#1b1b1a', fl: '#5b5b59', fi: '#8f8f8c', de: '#4a4a48', veil: 'transparent', t: 'Reflected ultraviolet', s: 'The glow is blocked, and ultraviolet itself forms the picture. Blood at 1 absorbs it strongly. The camera must be sensitive to ultraviolet.' },
  };
  const draw = () => { const v = V[`${l}-${f}`]; (['cl', 'bl', 'fl', 'de', 'veil'] as const).forEach((k) => { d.querySelector<SVGElement>(`.${k}`)!.style.fill = v[k]; }); (['fold', 'fi'] as const).forEach((k) => { d.querySelector<SVGElement>(`.${k}`)!.style.stroke = v[k]; }); q.textContent = v.t; s.textContent = v.s; };
  const a = pick('Lamp', [['white', 'White'], ['uv', 'Ultraviolet, 365 nm']], 'white', (v) => { l = v; draw(); }), b = pick('Filter on the camera', [['none', 'None'], ['pass', 'Passes only UV'], ['stop', 'Stops UV']], 'none', (v) => { f = v; draw(); });
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, a.el, b.el, q, s))); draw();
};
