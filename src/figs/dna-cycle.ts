import { h, pick, range, say, svg } from '../lib/ui';
const big = (v: number) => (v >= 1e9 ? `${(v / 1e9).toFixed(v < 1e10 ? 1 : 0)} thousand million` : v >= 1e6 ? `${(v / 1e6).toFixed(v < 1e7 ? 1 : 0)} million` : Math.round(v).toLocaleString('en-IN'));
type S = 'd' | 'a' | 'e';
export default (el: HTMLElement) => {
  const d = svg('0 0 600 250', 'The strands at this step', '', 'pcr10'), n = h('p', { class: 'big' }), s = say(), out = h('dl', { class: 'res10' });
  const draw = () => { const c = r.v, x = st.v * 2 ** c, y = 2 ** c, gap = k.v === 'd' ? 66 : k.v === 'a' ? 66 : 66, T = { d: '95 °C', a: '60 °C', e: '72 °C' }[k.v]; el.dataset.a = String(x);
    const pegs = (a: number, b: number, y0: number, dir: number) => Array.from({ length: Math.max(0, Math.floor((b - a) / 20)) }, (_, i) => `M${a + 10 + i * 20} ${y0}v${dir * 20}`).join('');
    d.querySelector('svg')!.innerHTML = `<rect class="bg" width="600" height="250"/><path class="t1" d="M40 ${125 - gap}H560"/><path class="t1" d="M40 ${125 + gap}H560"/><path class="pg" d="${pegs(40, 560, 125 - gap, 1)}${pegs(40, 560, 125 + gap, -1)}"/>${k.v === 'd' ? '' : `<path class="pr1" d="M460 ${125 - gap + 24}H560"/><path class="pr1" d="M40 ${125 + gap - 24}H140"/>`}${k.v === 'e' ? `<path class="nw" d="M460 ${125 - gap + 24}H40"/><path class="nw" d="M140 ${125 + gap - 24}H560"/><circle class="tq" cx="40" cy="${125 - gap + 22}" r="17"/><circle class="tq" cx="560" cy="${125 + gap - 22}" r="17"/>` : ''}<text x="300" y="134" text-anchor="middle">${T}</text>`;
    n.textContent = c ? `After ${c} ${c === 1 ? 'cycle' : 'cycles'}` : 'Before the first cycle'; out.replaceChildren(h('dt', {}, 'Copies from the stain'), h('dd', {}, big(x)), h('dt', {}, 'Copies from one foreign molecule'), h('dd', {}, big(y)));
    s.textContent = { d: 'Denaturation: the hydrogen bonds break, and the strands part.', a: 'Annealing: the primers join to the two ends of the wanted part.', e: 'Extension: Taq polymerase builds the new strands from the primers.' }[k.v] + (c >= 20 ? ' One stray molecule has been copied as faithfully as the sample.' : ''); };
  const k = pick<S>('Step', [['d', 'Denature'], ['a', 'Anneal'], ['e', 'Extend']], 'd', () => draw()), st = range('Molecules at the start', 1, 100, 1, 10, (v) => String(v), () => draw()), r = range('Cycles', 0, 30, 1, 0, (v) => String(v), () => draw());
  el.append(h('div', { class: 'two fig-body' }, h('div', { class: 'side' }, d, k.el, s), h('div', { class: 'side' }, n, r.el, st.el, out))); draw();
};
