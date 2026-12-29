import { calm, h, range, say, svg } from '../lib/ui';
/** Ions on either side of a cell membrane. The share of potassium inside falls once the pump has no ATP. */
const K = 26, N = 26, rnd = (i: number) => { const v = Math.sin(i * 78.233 + 4.1) * 43758.5; return v - Math.floor(v); };
export default (el: HTMLElement) => {
  const dots = (c: string, n: number, o: number) => Array.from({ length: n }, (_, i) => `<circle r="${c === 'k' ? 8 : 6}" class="${c}" data-${c}="${i}" data-s="${o + i}"/>`).join('');
  const art = svg('0 0 640 300', 'A cell, with potassium and sodium ions inside and outside it', `<rect class="out" width="640" height="300"/><rect class="cell" x="150" y="36" width="340" height="228" rx="90"/><g class="pumps">${[210, 320, 430].map((x) => `<path d="M${x - 14} 24h28v26h-28z"/>`).join('')}</g><text x="320" y="286" text-anchor="middle">Outside the cell</text><text x="320" y="82" text-anchor="middle">Inside</text>${dots('n', N, 100)}${dots('k', K, 0)}`, 'pump');
  const q = h('p', { class: 'big' }), s = say(), list = h('ul', { class: 'state' }), t = range('Time', 0, 72, 1, 0, (v) => (v ? `${v} h after death` : 'In life'), () => draw());
  const inside = (r: number, u: number) => [190 + r * 260, 104 + u * 134], outside = (r: number, u: number) => (r < 0.5 ? [18 + r * 230, 20 + u * 260] : [508 + (r - 0.5) * 230, 20 + u * 260]);
  const draw = () => {
    const v = t.v, atp = v === 0 ? 1 : Math.max(0, 1 - v / 5), leak = v <= 1 ? 0 : 1 - Math.exp(-(v - 1) / 26), kin = Math.round(K * (0.92 - 0.52 * leak)), nin = Math.round(N * (0.1 + 0.4 * leak));
    ([['k', K, kin], ['n', N, nin]] as const).forEach(([c, n, inn]) => art.querySelectorAll<SVGCircleElement>(`[data-${c}]`).forEach((e, i) => { const a = +e.dataset.s!, [x, y] = (i < inn ? inside : outside)(rnd(a), rnd(a + 57)); e.style.transition = calm() ? 'none' : 'transform .5s'; e.style.transform = `translate(${x}px, ${y}px)`; }));
    art.querySelector('.pumps')!.setAttribute('class', atp > 0.02 ? 'pumps on' : 'pumps');
    q.textContent = v === 0 ? 'The pumps hold the balance' : atp > 0.02 ? 'ATP is running out' : v < 48 ? 'The pumps have stopped' : 'The two sides are becoming alike';
    s.textContent = v === 0 ? 'Pumps in the membrane use ATP to keep potassium inside the cell and sodium outside.' : atp > 0.02 ? 'The last ATP is spent, and ions begin to cross the membrane.' : 'Potassium leaks out and sodium passes in. The fluid around the cells therefore gains potassium with time, and that rise can be measured.';
    list.replaceChildren(...([['Potassium outside', `${Math.round(((K - kin) / K) * 100)}% of the ions drawn`], ['Sodium outside', `${Math.round(((N - nin) / N) * 100)}% of the ions drawn`]] as const).map(([a, b]) => h('li', { class: 'on' }, h('strong', {}, a), b)));
  };
  el.append(t.el, art, h('p', { class: 'key' }, h('span', { class: 'k' }), 'Potassium ', h('span', { class: 'n' }), 'Sodium'), q, s, list, h('p', { class: 'note' }, 'The number of dots shows the direction of change. It is not a measurement.')); draw();
};
