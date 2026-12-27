import { h, pick, say, svg } from '../lib/ui';
const M: Record<string, [string, string, string, string]> = {
  fe: ['Iron', '#a9d3a0', 'Green or blue-green', 'Iron arrives as an impurity in the sand. It gives ordinary window and bottle glass its tint.'],
  mno2: ['Manganese dioxide', '#eef5f4', 'Almost colourless', 'In a small amount it cancels the green of iron, so it is called a decolouriser.'],
  co: ['Cobalt oxide', '#1f49d8', 'Blue', 'A very small amount is enough to give a deep blue.'],
  mn: ['Manganese oxide', '#7b3fa8', 'Purple', 'In a larger amount manganese colours the glass instead of clearing it.'],
  cr: ['Chromium oxide', '#1d8a4a', 'Green', 'It gives a stronger green than iron.'],
  cu: ['Copper oxide', '#27b3b0', 'Blue-green or red', 'The colour depends on the conditions in the furnace.'],
  au: ['Gold or selenium', '#d3203f', 'Red', 'Gold gives a rich ruby.'],
  fs: ['Iron with sulphur', '#b86a12', 'Amber', 'This is the brown of many medicine and beer bottles.'],
};
export default function (el: HTMLElement) {
  const d = svg('0 0 300 380', 'A glass bottle against the light', `<rect width="300" height="380" fill="#fffdf0"/><circle cx="150" cy="190" r="150" fill="#fff3b8"/><g data-b style="transition:fill .4s" stroke="#0a1c6633" stroke-width="3"><path d="M126 30h48v78q0 20 22 38 20 16 20 46v132q0 24-24 24h-84q-24 0-24-24V192q0-30 20-46 22-18 22-38z" fill-opacity=".78"/></g><path d="M104 200v120M112 176q-6 8-8 14" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".75"/><rect x="120" y="22" width="60" height="18" fill="#0a1c66" opacity=".25"/>`, 'tall');
  const big = h('p', { class: 'big' }), s = say(), g = d.querySelector<SVGElement>('[data-b]')!, set = (k: string) => { g.setAttribute('fill', M[k][1]); big.textContent = M[k][2]; s.textContent = M[k][3]; };
  const p = pick('Additive', Object.entries(M).map(([k, v]) => [k, v[0]] as [string, string]), 'fe', set);
  el.append(h('div', { class: 'two fig-body' }, d, h('div', { class: 'side' }, p.el, big, s))); set('fe');
}
