import { h, range, say } from '../lib/ui';
const E: [string, number, number][] = [['Amylase', 36, 48], ['Acid phosphatase', 36, 48], ['Alkaline phosphatase', 36, 48], ['Transaminases', 48, 60], ['Lactate dehydrogenase', 72, 96]];
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say(), rows = h('ul', { class: 'peaks' }), t = range('Time since death', 0, 120, 1, 40, (v) => `${v} hours`, () => draw());
  rows.append(...E.map(([n, a, b]) => h('li', {}, h('strong', {}, n), h('span', {}, h('i', { style: `left:${a / 1.2}%;width:${(b - a) / 1.2}%` }), h('u', {}))))); const li = [...rows.children] as HTMLElement[];
  const draw = () => { const v = t.v, on = E.filter(([, a, b]) => v >= a && v <= b).map((e) => e[0]); rows.style.setProperty('--at', `${v / 1.2}%`); li.forEach((e, i) => e.classList.toggle('on', on.includes(E[i][0]))); q.textContent = on.length ? on.map((n, i) => (i ? n.toLowerCase() : n)).join(', ') : v < 36 ? 'None yet at its peak' : v > 96 ? 'All past their peak' : 'Between two peaks'; s.textContent = on.length ? 'Activity is at its highest in this interval.' : v < 36 ? 'Enzymes are leaking from broken cells, and activity is rising.' : v > 96 ? 'The enzymes are themselves being destroyed, and activity falls.' : 'The first group has begun to fall, and lactate dehydrogenase is still rising.'; };
  el.append(t.el, rows, q, s, h('p', { class: 'note' }, 'Intervals are those in the table above. The 4th day is drawn as 72 to 96 hours.')); draw();
};
