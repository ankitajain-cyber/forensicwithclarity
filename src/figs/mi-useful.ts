import { rounds } from '../lib/rounds'; import { beside, pan, tx } from '../lib/target';
type X = [number, number, number]; const O = ['Useful', 'Empty', 'Could go higher'], M = (x: X) => x[0] * x[2], K = (x: X) => (M(x) > 1000 * x[1] ? O[1] : M(x) < 500 * x[1] ? O[2] : O[0]);
const A: X[] = [[40, 0.65, 10], [40, 0.65, 25], [100, 1.25, 10], [10, 0.25, 20], [10, 0.25, 40], [4, 0.1, 10], [100, 1.4, 5], [100, 1.25, 20]];
export default (el: HTMLElement) => {
  const d = pan('The objective and the eyepiece that are in use', 300);
  const r = rounds<X>(el, A, { word: 'setting', ask: 'Judge the total magnification. The useful range is 500 to 1,000 times the numerical aperture.', opts: O, cls: 'three11', ans: K, why: (x) => `The total is ${x[0]} × ${x[2]} = ${M(x).toLocaleString('en-IN')}. The useful range is ${Math.round(500 * x[1])} to ${Math.round(1000 * x[1])}.${K(x) === O[1] ? ' The image grows, but no detail is added.' : ''}`, show: (x, done) => d.set(`<rect class="re" x="40" y="60" width="230" height="120"/>${tx(155, 112, `${x[0]} / ${x[1]}`, 'w')}${tx(155, 154, 'Objective', 'w')}<rect class="bu" x="330" y="60" width="230" height="120"/>${tx(445, 112, `${x[2]}×`, 'w')}${tx(445, 154, 'Eyepiece', 'w')}${tx(300, 252, done ? `${M(x).toLocaleString('en-IN')} times` : '? times', 'w')}`) });
  el.append(beside(d.el, r)); r.open();
};
