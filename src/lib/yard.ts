import { btn, h, say, svg } from './ui';
import { mix, rnd } from './bench';
import { sole, type Sole } from './tread';
/** A yard of wet earth. Three people have crossed it, and the later prints lie over the earlier ones. */
type Who = { k: Sole; name: string; at: number[][] };
const WHO: [Sole, string][] = [['bare', 'The bare foot'], ['bars', 'The barred sole'], ['waves', 'The waved sole']];
export function mountYard(el: HTMLElement) {
  let order: Who[] = [], got: string[] = [], over = false; const d = svg('0 0 1000 560', 'A yard of wet earth crossed by three lines of footprints', '', 'yard9'), s = say(), list = h('ol', { class: 'who9' }), next = btn('New yard', () => start()), side = h('div', { class: 'side' }, s, list, next);
  const start = () => {
    const c = [[330 + rnd(-40, 40), 190 + rnd(-20, 20)], [690 + rnd(-40, 40), 220 + rnd(-20, 20)], [500 + rnd(-40, 40), 400 + rnd(-15, 15)]], lines = mix([[c[0], c[1]], [c[1], c[2]], [c[2], c[0]]]), kinds = mix(WHO);
    order = lines.map(([a, b], i) => { const [p, q] = Math.random() < 0.5 ? [a, b] : [b, a], L = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.max(3, Math.round(L / 112)), dx = (q[0] - p[0]) / k, dy = (q[1] - p[1]) / k, m = Math.hypot(dx, dy), an = (Math.atan2(dy, dx) * 180) / Math.PI + 90, at: number[][] = []; for (let j = -9; j < 16; j++) { const side = j % 2 ? 1 : -1, x = p[0] + dx * j - (dy / m) * 15 * side, y = p[1] + dy * j + (dx / m) * 15 * side; if (x > -40 && x < 1040 && y > -40 && y < 600) at.push([x, y, an + side * 7, side]); } return { k: kinds[i][0], name: kinds[i][1], at }; });
    got = []; over = false; el.dataset.a = order.map((o) => o.k).join(); el.dataset.done = ''; next.hidden = true; s.replaceChildren(h('strong', {}, 'Three people crossed this yard. '), 'Look where the tracks cross. Select the track that was made first.'); draw();
  };
  const draw = () => {
    d.querySelector('svg')!.innerHTML = `<rect class="so9" width="1000" height="560"/>${order.map((o) => `<g class="tr9 ${o.k} ${got.includes(o.k) ? 'on' : ''}" data-k="${o.k}" role="button" tabindex="0" aria-label="${o.name}">${o.at.map(([x, y, a, sd]) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)}) scale(${(sd * -0.47).toFixed(2)} .47)">${sole(o.k)}</g>`).join('')}</g>`).join('')}`;
    d.querySelectorAll<SVGGElement>('.tr9').forEach((g) => { const f = () => tap(g.dataset.k!); g.addEventListener('click', f); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
    list.replaceChildren(...['First', 'Second', 'Third'].map((t, i) => h('li', { class: got[i] ? 'on' : '' }, h('b', {}, t), h('span', {}, got[i] ? order[i].name : ''))));
  };
  const tap = (k: string) => {
    if (over || got.includes(k)) return; const i = got.length, o = order[i];
    if (o.k !== k) { const me = order.find((x) => x.k === k)!; s.replaceChildren(h('strong', {}, 'Not yet. '), `${me.name} lies over another track at a crossing, so it was made later.`); return; }
    got.push(k); if (got.length === 2) got.push(order[2].k);
    if (got.length === 3) { over = true; el.dataset.done = '1'; next.hidden = false; s.replaceChildren(h('strong', {}, 'The order is complete. '), `${order[2].name} came last. Its prints are whole at every crossing.`); } else s.replaceChildren(h('strong', {}, 'Correct. '), `${o.name} is covered at both crossings. Which came next?`); draw();
  };
  el.append(d, side); start();
}
