import { btn, h, range, say } from '../lib/ui'; import { int } from '../lib/bench';
export default (el: HTMLElement) => {
  let a = 6, b = 9, done = false; const X = h('p', { class: 'seq10' }), Y = h('p', { class: 'seq10' }), s = say();
  const put = (p: HTMLElement, n: number) => p.replaceChildren('CCTGTGG', ...Array.from({ length: n }, () => h('b', { class: done ? 'on' : '' }, 'AATG')), 'CCTAGGA');
  const draw = () => { put(X, a); put(Y, b); }, p = range('From the mother', 3, 12, 1, 3, (v) => `${v} repeats`, () => {}), q = range('From the father', 3, 12, 1, 3, (v) => `${v} repeats`, () => {});
  const check = btn('Check', () => { const ok = p.v === a && q.v === b; done = true; draw(); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `The counts are ${a} and ${b}. `), `The profile at this locus is ${[a, b].sort((x, y) => x - y).join(', ')}. The person is ${a === b ? 'homozygous' : 'heterozygous'}.`); check.hidden = true; next.hidden = false; }), next = btn('Next person', () => open());
  const open = () => { a = int(4, 11); b = Math.random() < 0.25 ? a : int(4, 11); el.dataset.a = `${a},${b}`; done = false; p.v = q.v = 3; check.hidden = false; next.hidden = true; s.textContent = 'Count how many times AATG is repeated on each chromosome.'; draw(); };
  el.append(h('div', { class: 'stack10' }, X, p.el, Y, q.el, s, check, next)); open();
};
