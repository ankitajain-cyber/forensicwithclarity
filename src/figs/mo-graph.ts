import { rounds } from '../lib/rounds'; import { beside, pan, tx } from '../lib/target';
type X = [string, string, string, string]; const O = ['At rest', 'Steady speed', 'Speeding up', 'Braking'];
const A: X[] = [['Speed', 'M110 120H540', O[1], 'The speed has the same value all the time.'], ['Speed', 'M110 290L540 80', O[2], 'The slope of this graph is the acceleration, and it is positive.'], ['Speed', 'M110 90L540 290', O[3], 'The slope is negative. The area beneath gives the distance for stopping.'], ['Distance', 'M110 160H540', O[0], 'The distance does not change, so the car stands still.'], ['Distance', 'M110 290L540 80', O[1], 'The slope of a distance graph is the speed, and it is constant here.'], ['Distance', 'M110 290Q380 280 540 70', O[2], 'The curve becomes steeper, so the speed rises.'], ['Distance', 'M110 290Q220 90 540 84', O[3], 'The curve becomes flatter, so the speed falls.'], ['Speed', 'M110 290H540', O[0], 'The line lies on the axis. The speed is zero.']];
export default (el: HTMLElement) => {
  const d = pan('A graph of a moving car against time');
  const r = rounds<X>(el, A, { word: 'graph', ask: 'What is the car doing? Read the name of the upright axis first.', opts: O, ans: (x) => x[2], why: (x) => x[3], show: (x) => d.set(`<path class="wh" d="M110 40V290H560"/><path class="yl" d="${x[1]}"/>${tx(128, 62, x[0], 'w', 'start')}${tx(540, 340, 'Time', 'w', 'end')}`) });
  el.append(beside(d.el, r)); r.open();
};
