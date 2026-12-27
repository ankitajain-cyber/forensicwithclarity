import { btn, h, say, svg } from '../lib/ui';
import { path, shatter, stopAt, type P } from '../lib/glass';
export default function (el: HTMLElement) {
  const at: P[] = [[190, 150], [500, 170], [340, 340]], names = ['A', 'B', 'C']; let order: number[] = [], got: number[] = [];
  const d = svg('0 0 700 480', 'A pane with three bullet holes, A, B and C', '<rect class="gl" width="700" height="480"/><g data-r></g><g data-h></g>', 'pane'), $ = (k: string) => d.querySelector(`[data-${k}]`)!, big = h('p', { class: 'big', role: 'status' }), s = say(), bins = h('div', { class: 'bins' }), again = btn('New pane', () => ask());
  const ask = () => {
    let out: P[][][] = [];
    for (let t = 0; t < 200; t++) { order = [0, 1, 2].sort(() => Math.random() - 0.5); out = []; let good = true; order.forEach((k, i) => { const rays = shatter(Math.floor(Math.random() * 1e8), at[k][0], at[k][1], 700, 480, 11, 0.02).rays, before = out.flat(), last = out[i - 1]; let n = 0; const cut = rays.map((r) => { if (last && stopAt(r, last)[1] && stopAt(r, last)[0].length === stopAt(r, before)[0].length) n++; return stopAt(r, before)[0]; }); if (i && n < 2) good = false; out.push(cut); }); if (good) break; }
    $('r').innerHTML = out.map((r) => `<path class="crack" d="${r.map(path).join('')}"/>`).join(''); $('h').innerHTML = at.map(([x, y], i) => `<circle class="hole" cx="${x}" cy="${y}" r="15"/><g class="tag"><rect x="${x - 17}" y="${y - 58}" width="34" height="34"/><text x="${x}" y="${y - 33}" text-anchor="middle">${names[i]}</text></g>`).join('');
    got = []; d.dataset.order = order.map((i) => names[i]).join(''); big.textContent = 'Which hole was made first?'; s.textContent = 'The cracks of the first hole are never stopped by the others.'; bins.replaceChildren(...names.map((n, i) => h('button', { type: 'button', onclick: (e: Event) => tap(i, e.currentTarget as HTMLButtonElement) }, `Hole ${n}`)));
  };
  const tap = (i: number, b: HTMLButtonElement) => {
    if (i !== order[got.length]) { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 700); s.textContent = `Look again at hole ${names[i]}. Some of its cracks end at a crack from ${got.length ? 'another hole that is still unplaced' : 'another hole'}, so that crack was already there.`; return; }
    got.push(i); b.disabled = true; b.classList.add('yes'); b.textContent = `Hole ${names[i]}: ${['first', 'second', 'third'][got.length - 1]}`;
    if (got.length === 2) { got.push(order[2]); const l = bins.children[order[2]] as HTMLButtonElement; l.disabled = true; l.classList.add('yes'); l.textContent = `Hole ${names[order[2]]}: third`; }
    big.textContent = got.length === 3 ? `The order is ${order.map((k) => names[k]).join(', ')}` : 'Which came next?'; s.textContent = got.length === 3 ? 'A crack stops at an existing crack, so each later hole has cracks that end early.' : `Hole ${names[i]} was first. Ignore its cracks and compare the other two.`;
  };
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, big, bins, s, again))); ask();
}
