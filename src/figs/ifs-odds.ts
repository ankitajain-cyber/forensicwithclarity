import { h, say, svg } from '../lib/ui';
const W: [string, number, (i: number) => boolean][] = [['Shoe size', 10, (i) => i % 10 === 0], ['Sole pattern', 5, (i) => Math.floor(i / 10) % 5 === 0], ['Worn heel', 4, (i) => Math.floor(i / 50) % 4 === 0], ['Cut in the sole', 5, (i) => Math.floor(i / 200) === 0]];
const at = Array.from({ length: 1000 }, (_, i) => i); for (let i = 999, r = 41; i > 0; i--) { r = (r * 16807) % 2147483647; const j = r % (i + 1); [at[i], at[j]] = [at[j], at[i]]; }
export default function (el: HTMLElement) {
  const on = new Set<number>(), s = say(), big = h('p', { class: 'big', role: 'status' });
  const d = svg('0 0 500 320', 'One thousand people, each shown as a dot', at.map((p, i) => `<circle cx="${(p % 40) * 12.5 + 6.2}" cy="${Math.floor(p / 40) * 12.8 + 6.4}" r="4.2" data-i="${i}"/>`).join(''), 'odds'), cs = [...d.querySelectorAll('circle')];
  const bs = W.map(([t, n], k) => h('button', { type: 'button', 'aria-pressed': 'false', onclick: (e: Event) => { on.has(k) ? on.delete(k) : on.add(k); (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(on.has(k))); draw(); } }, h('strong', {}, t), h('span', {}, `1 in ${n}`)));
  const draw = () => { let n = 0; cs.forEach((c, i) => { const ok = [...on].every((k) => W[k][2](i)); if (ok) n++; c.setAttribute('class', on.size && ok ? 'hit' : ''); c.setAttribute('r', on.size && ok ? (n && on.size > 2 ? '9' : '5.6') : '4.2'); }); const one = [...on].reduce((x, k) => x * W[k][1], 1);
    big.textContent = on.size ? `${n} of 1,000 people remain` : 'No feature compared yet'; s.textContent = on.size ? `P = ${n} ÷ (${n} + ${(1000 - n).toLocaleString('en-IN')}) = 1 in ${one.toLocaleString('en-IN')}. In a city of 10 lakh, ${(1e6 / one).toLocaleString('en-IN')} people would agree by chance.` : 'Any of the thousand could have left the shoeprint.'; };
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, big, h('div', { class: 'feats' }, bs), s)), h('p', { class: 'note' }, 'The frequencies are invented for the exercise, and the four features are treated as independent.')); draw();
}
