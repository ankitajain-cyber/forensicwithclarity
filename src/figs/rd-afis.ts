import { btn, h, range, say } from '../lib/ui';
import { int } from '../lib/bench';
/** A model of a search: a poor latent print brings the true source down the list. */
export default (el: HTMLElement) => {
  let seed: number[] = [], who = 0, sel = -1; const s = say(), list = h('ol', { class: 'cand7' }), next = btn('New search', () => start());
  const M = range('Clear minutiae in the latent print', 6, 40, 1, 14, (v) => String(v), () => { if (sel < 0) draw(); });
  const score = (i: number) => (i === who ? Math.round(170 * M.v + 900 + seed[i] * 700) : Math.round(2600 + seed[i] * 1500 - (M.v - 6) * 18));
  const draw = () => {
    const r = Array.from({ length: 8 }, (_, i) => [i, score(i)]).sort((a, b) => b[1] - a[1]), top = Math.max(...r.map((x) => x[1])), pos = r.findIndex((x) => x[0] === who) + 1; el.dataset.a = String(pos);
    list.replaceChildren(...r.map(([i, v]) => h('li', { class: sel >= 0 && i === who ? 'yes' : i === sel ? 'no' : '' }, h('button', { type: 'button', disabled: sel >= 0, onclick: () => { sel = i; next.hidden = false; draw(); s.replaceChildren(h('strong', {}, i === who ? 'The examiner agrees. ' : 'Excluded by the examiner. '), `The true source was number ${pos} of 8. ${pos > 1 ? 'A close stranger had a higher score.' : 'With enough minutiae it leads by a clear margin.'}`); } }, `Record ${100 + i * 37}`), h('i', { style: `--v:${((v / top) * 100).toFixed(0)}%` }), h('b', {}, String(v)))));
  };
  const start = () => { seed = Array.from({ length: 8 }, () => Math.random()); who = int(0, 7); sel = -1; next.hidden = true; M.v = int(9, 20); s.textContent = 'Change the quality of the latent print and watch the order. Then select the record that you would compare first.'; draw(); };
  el.append(h('div', { class: 'two' }, h('div', { class: 'side' }, M.el, s, next), list)); start();
};
