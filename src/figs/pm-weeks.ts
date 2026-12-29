import { h, range, say } from '../lib/ui';
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say(), facts = h('ul', { class: 'state' });
  const bar = h('div', { class: 'weeks', 'aria-hidden': 'true' }, h('i', { style: 'flex:8' }, 'Slices'), h('i', { style: 'flex:10' }, 'Mini-necropsy'), h('i', { style: 'flex:18' }, 'Full necropsy'));
  const w = range('Age of the fetus', 4, 40, 1, 18, (v) => `${v} weeks`, () => draw());
  const draw = () => {
    const v = w.v, k = v < 12 ? 0 : v <= 22 ? 1 : 2; [...bar.children].forEach((e, i) => e.classList.toggle('on', i === k));
    q.textContent = ['Free-hand slices', 'Mini-necropsy', 'Full necropsy'][k];
    s.textContent = ['The trunk is cut into slices about 1 cm thick, which are examined under a dissecting microscope where needed.', 'The organs are removed in one block and examined.', 'The examination is that of a routine autopsy, with the abdomen opened first.'][k];
    facts.replaceChildren(...([['Usual weight', v < 12 ? 'Under about 25 g' : v <= 22 ? 'Up to about 400 g' : 'Over about 400 g', true], ['Viable at 210 days', v >= 30 ? 'Yes' : 'Not reached', v >= 30]] as [string, string, boolean][]).map(([a, b, on]) => h('li', { class: on ? 'on' : '' }, h('strong', {}, a), b)));
  };
  el.append(w.el, bar, q, s, facts, h('p', { class: 'note' }, '210 days is the figure in Indian textbooks. It equals 30 weeks.')); draw();
};
