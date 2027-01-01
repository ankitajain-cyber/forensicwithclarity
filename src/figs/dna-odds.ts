import { h, range, say } from '../lib/ui';
const F = [0.04, 0.09, 0.06, 0.11, 0.05, 0.08, 0.07, 0.1, 0.03, 0.09, 0.06, 0.05, 0.08, 0.04, 0.07, 0.06, 0.09, 0.05, 0.04, 0.08], U: [number, string][] = [[1e24, 'million million million million'], [1e18, 'million million million'], [1e12, 'million million'], [1e9, 'thousand million'], [1e6, 'million']];
const say1 = (v: number) => { const u = U.find(([k]) => v >= k); return u ? `${(v / u[0]).toLocaleString('en-IN', { maximumSignificantDigits: 2 })} ${u[1]}` : Number(v.toPrecision(2)).toLocaleString('en-IN'); };
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say(), bar = h('div', { class: 'load' }, h('i', {}), h('b', { style: 'inset-inline-start:36%' })), list = h('p', { class: 'mul10' });
  const draw = () => { const n = r.v, f = F.slice(0, n).reduce((a, b) => a * b, 1), one = 1 / f, exp = 1.4e9 * f; el.dataset.a = String(one); q.textContent = `1 in ${say1(one)}`; list.textContent = `${F.slice(0, Math.min(n, 5)).join(' × ')}${n > 5 ? ` × … (${n} loci)` : ''}`; bar.querySelector('i')!.style.width = `${Math.min(100, (Math.log10(one) / 25.4) * 100)}%`;
    s.textContent = exp >= 1.5 ? `In a population of 1,400 million, about ${say1(exp)} unrelated people would be expected to share this profile. It cannot identify anyone alone.` : `In a population of 1,400 million, no other unrelated person would be expected to share this profile. Close relatives are a different matter.`; };
  const r = range('Loci that match', 1, 20, 1, 3, (v) => String(v), draw); el.append(h('div', { class: 'stack10' }, r.el, list, q, bar, s, h('p', { class: 'note10' }, 'The mark on the bar is a population of 1,400 million. The frequencies are examples, not those of a real kit.'))); draw();
};
