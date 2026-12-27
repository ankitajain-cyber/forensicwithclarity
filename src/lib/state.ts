import { btn, h, say, svg } from './ui';
import { strap } from './badges';
/** A State divided as the police divide it. Any place on the map shows the officers above it. */
type P = [number, number];
const STATE: P[] = [[60, 70], [190, 22], [330, 48], [430, 20], [560, 74], [672, 60], [742, 160], [700, 262], [738, 372], [640, 462], [520, 440], [420, 496], [300, 452], [170, 480], [90, 390], [30, 300], [66, 190]];
const LEVELS: [string, string, number, number, string][] = [
  ['State', 'Director General', 11, 2, 'Commands the whole force, under the Home Department.'], ['Zone', 'Inspector General', 10, 2, 'Supervises the ranges of the zone.'], ['Range', 'Deputy Inspector General', 9, 3, 'Supervises and coordinates a group of districts.'],
  ['District', 'Superintendent', 7, 2, 'Runs the police of the district from day to day.'], ['Sub-division', 'Deputy Superintendent', 5, 3, 'Supervises a group of police stations.'], ['Police station', 'Inspector', 4, 0, 'The Station House Officer registers the FIR and begins the investigation.'],
];
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const area = (p: P[]) => Math.abs(p.reduce((n, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return n + x * b - a * y; }, 0)) / 2;
/** The part of a shape on one side of a line. */
const side = (p: P[], [nx, ny]: P, d: number) => p.flatMap((a, i) => { const b = p[(i + 1) % p.length], u = a[0] * nx + a[1] * ny - d, v = b[0] * nx + b[1] * ny - d, out: P[] = []; if (u <= 0) out.push(a); if (u * v < 0) { const t = u / (u - v); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } return out; });
const cut = (p: P[], n: number): P[][] => {
  if (n < 2) return [p]; const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), wide = Math.max(...xs) - Math.min(...xs) > (Math.max(...ys) - Math.min(...ys)), a = (wide ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.7, v: P = [Math.cos(a), Math.sin(a)], w: P = [-v[0], -v[1]];
  const on = p.map((q) => q[0] * v[0] + q[1] * v[1]); let lo = Math.min(...on), hi = Math.max(...on); for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (area(side(p, v, m)) < area(p) / n) lo = m; else hi = m; }
  return [side(p, v, lo), ...cut(side(p, w, -lo), n - 1)];
};
type Node = { p: P[]; at: number[]; kids: Node[] };
const grow = (p: P[], at: number[]): Node => ({ p, at, kids: LEVELS[at.length][3] ? cut(p, LEVELS[at.length][3]).map((q, i) => grow(q, [...at, i])) : [] });
const d = (p: P[]) => `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
export function mountState(el: HTMLElement) {
  seed = 7; const root = grow(STATE, []), leaves: Node[] = [], lines: string[] = [];
  const walk = (n: Node) => { lines[n.at.length] = (lines[n.at.length] ?? '') + d(n.p); if (!n.kids.length) leaves.push(n); n.kids.forEach(walk); }; walk(root);
  const map = svg('0 0 770 510', 'Map of a State divided into zones, ranges, districts, sub-divisions and police stations', `<path class="land" d="${d(STATE)}"/><g data-in></g>${[5, 4, 3, 2, 1, 0].map((i) => `<path class="l${i}" d="${lines[i]}"/>`).join('')}<path class="sel" data-sel/><g data-pin><circle r="9"/></g>${leaves.map((n, i) => `<path class="hot" data-i="${i}" d="${d(n.p)}"/>`).join('')}`, 'realm');
  const list = h('div', { class: 'ladder', role: 'group', 'aria-label': 'Officers responsible for this place' }), s = say(); let leaf = 0, level = 5;
  const paint = () => {
    const path: Node[] = [root]; for (const i of leaves[leaf].at) path.push(path.at(-1)!.kids[i]);
    map.querySelector('[data-in]')!.innerHTML = path.slice(1).map((n, i) => `<path class="f${i + 1}" d="${d(n.p)}"/>`).join(''); map.querySelector('[data-sel]')!.setAttribute('d', d(path[level].p));
    const q = path[5].p, c = [0, 1].map((k) => q.reduce((n, a) => n + a[k], 0) / q.length); map.querySelector('[data-pin]')!.setAttribute('transform', `translate(${c[0]} ${c[1]})`);
    [...list.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === level))); const [area1, who, , n, text] = LEVELS[level];
    s.replaceChildren(h('strong', {}, `${who}. `), text, level < 5 ? ` Here the ${area1.toLowerCase()} has ${n} ${LEVELS[level + 1][0].toLowerCase()}s.` : '');
  };
  list.append(...LEVELS.map(([a, who, b], i) => h('button', { type: 'button', 'data-l': i, html: `${strap(b)}<span>${a}</span><b>${who}</b>`, onclick: () => { level = i; paint(); } })));
  map.addEventListener('click', (e) => { const i = (e.target as Element).getAttribute('data-i'); if (i) { leaf = +i; paint(); } });
  const other = btn('Another place', () => { leaf = (leaf + 1 + Math.floor(Math.random() * (leaves.length - 1))) % leaves.length; paint(); });
  leaf = 40; el.append(map, h('div', { class: 'post' }, list, s, other)); paint();
}
