import { btn, h, pick, say } from '../lib/ui';
import { int } from '../lib/bench';
import { print } from '../lib/ten';
/** The left thumb decides which limits apply to the right. */
type Z = 'S' | 'M' | 'L'; const O: [Z, string][] = [['S', 'S'], ['M', 'M'], ['L', 'L']], left = (n: number): Z => (n < 12 ? 'S' : n < 17 ? 'M' : 'L'), right = (n: number, l: Z): Z => (l === 'L' ? (n < 18 ? 'S' : n < 23 ? 'M' : 'L') : left(n));
export default (el: HTMLElement) => {
  let r = 0, l = 0, done = 0, good = 0; const s = say(), run = h('span', { class: 'left' }), cr = h('b'), cl = h('b'), pr = pick<Z>('Right thumb', O, 'S', () => {}), pl = pick<Z>('Left thumb', O, 'S', () => {});
  const thumb = (t: string, b: HTMLElement, i: number) => h('div', {}, print('loop', i), h('p', {}, t, b)), check = btn('Check', () => { const L = left(l), R = right(r, L), ok = pr.v === R && pl.v === L; done++; if (ok) good++; run.textContent = `${good} of ${done} correct`; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `The major division is ${R} over ${L}. `), `The left thumb, ${l}, is ${L}. ${L === 'L' ? 'The higher limits therefore apply to the right thumb' : 'The ordinary limits therefore apply to the right thumb'}, and ${r} is ${R}.`); check.hidden = true; next.hidden = false; next.focus({ preventScroll: true }); }), next = btn('Next pair', () => ask());
  const ask = () => { l = Math.random() < 0.5 ? int(17, 25) : int(3, 16); r = int(5, 26); cr.textContent = `${r} ridges`; cl.textContent = `${l} ridges`; pr.v = 'S'; pl.v = 'S'; el.dataset.a = right(r, left(l)) + left(l); s.textContent = 'Read the left thumb first.'; check.hidden = false; next.hidden = true; };
  el.append(h('div', { class: 'maj7' }, h('div', { class: 'th7' }, thumb('Left thumb', cl, 5), thumb('Right thumb', cr, 0)), h('div', { class: 'side' }, run, pr.el, pl.el, s, check, next))); ask();
};
