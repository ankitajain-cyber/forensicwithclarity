import { btn, h, say } from '../lib/ui';
type F = { v: string[]; out: number; why: string };
const T = ['Colour on edge', 'Thickness', 'Refractive index', 'Strontium'], REF = ['Pale green', '3.98 to 4.03 mm', '1.5181 to 1.5183', '58 to 63 µg/g'];
const KIND: F[] = [
  { v: ['Bluish', '4.00 mm', '1.5182', '61 µg/g'], out: 0, why: 'The colour differs, so no further test was needed.' },
  { v: ['Pale green', '4.01 mm', '1.5204', '60 µg/g'], out: 2, why: 'It looks the same, but its refractive index lies outside the range of the window.' },
  { v: ['Pale green', '3.99 mm', '1.5182', '112 µg/g'], out: 3, why: 'Only a trace element separates it from the window.' },
  { v: ['Pale green', '4.02 mm', '1.5182', '60 µg/g'], out: -1, why: 'Every property agrees. It could have come from this window or from another with the same properties.' },
];
export default function (el: HTMLElement) {
  let set: F[] = [], on = 0, run: number[] = [], done: (boolean | null)[] = [];
  const tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': 'Fragment' }), rows = h('div', { class: 'cmp' }), bins = h('div', { class: 'bins' }), s = say(), big = h('p', { class: 'big', role: 'status' }), again = btn('New set', () => ask(), 'fwc-btn line');
  const draw = () => {
    const f = set[on], d = done[on];
    tabs.replaceChildren(...set.map((_, i) => h('button', { type: 'button', 'aria-pressed': String(i === on), onclick: () => { on = i; draw(); } }, `${'ABCD'[i]}${done[i] === null ? '' : done[i] ? ' ✓' : ' ✗'}`)));
    rows.replaceChildren(h('div', { class: 'r top' }, h('b', {}, 'Test'), h('b', {}, 'Window'), h('b', {}, `Fragment ${'ABCD'[on]}`)), ...T.map((t, i) => h('div', { class: d !== null && i === f.out ? 'r hit' : 'r' }, h('span', {}, t), h('span', {}, REF[i]), i < run[on] ? h('strong', {}, f.v[i]) : i === run[on] && d === null ? h('button', { type: 'button', onclick: () => { run[on]++; draw(); rows.querySelector('button')?.focus({ preventScroll: true }); } }, 'Test') : h('span', {}, '–'))));
    bins.replaceChildren(...([['x', 'Exclude'], ['k', 'Cannot exclude']] as const).map(([k, t]) => { const b = h('button', { type: 'button', onclick: () => { done[on] = (k === 'x') === f.out >= 0; run[on] = 4; draw(); } }, t); if (d !== null || !run[on]) b.disabled = true; if (d !== null && (k === 'x') === f.out >= 0) b.classList.add('yes'); return b; }));
    const all = done.every((x) => x !== null); big.textContent = all ? `${done.filter(Boolean).length} of 4 correct` : d === null ? 'Test, then decide' : d ? 'Correct' : 'Look again'; s.textContent = d === null ? 'The tests run in order, from the simplest to the most demanding.' : f.why;
  };
  const ask = () => { set = [...KIND].sort(() => Math.random() - 0.5); el.dataset.match = set.map((f) => (f.out < 0 ? 'k' : 'x')).join(''); on = 0; run = [0, 0, 0, 0]; done = [null, null, null, null]; draw(); };
  el.append(h('div', { class: 'casefig' }, tabs, rows, big, bins, s, again)); ask();
}
