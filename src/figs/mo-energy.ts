import { rounds } from '../lib/rounds'; import { beside, pan, tx } from '../lib/target';
type X = [number, number]; const f = (x: X) => x[0] * x[1] * x[1], T = (v: number) => (v === 1 ? 'the same' : v === 0.5 ? 'half' : `${v} times`), L = (v: number) => (v === 1 ? 'Unchanged' : v === 0.5 ? 'One half' : `${v} times`);
const A: X[] = [[2, 1], [1, 2], [1, 3], [2, 2], [0.5, 2], [2, 0.5], [4, 0.5], [2, 3]];
export default (el: HTMLElement) => {
  const d = pan('Two bars that compare the kinetic energy before and after', 320);
  const r = rounds<X>(el, A, { word: 'change', ask: 'What happens to the kinetic energy?', opts: ['One half', 'Unchanged', '2 times', '4 times', '8 times', '9 times', '18 times'], cls: 'six', ans: (x) => L(f(x)), why: (x) => `The mass is ${T(x[0])} and the speed ${T(x[1])}. The speed counts twice: ${x[0]} × ${x[1]} × ${x[1]} = ${f(x)}.`, show: (x, done) => d.set(`${tx(30, 56, `Mass: ${T(x[0])}`, 'w', 'start')}${tx(30, 102, `Speed: ${T(x[1])}`, 'w', 'start')}${tx(30, 158, 'Before', 'w', 'start')}<rect class="bu" x="190" y="130" width="30" height="40"/>${tx(30, 228, 'After', 'w', 'start')}${done ? `<rect class="ye" x="190" y="200" width="${Math.min(21 * f(x) + 9, 390)}" height="40"/>` : tx(206, 230, '?', 'w')}`) });
  el.append(beside(d.el, r)); r.open();
};
