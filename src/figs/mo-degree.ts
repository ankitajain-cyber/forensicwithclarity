import { range } from '../lib/ui'; import { pan, target, tx } from '../lib/target';
type X = [number, 'F' | 'K', string];
const A: X[] = [[37, 'F', 'This is the normal temperature of the body.'], [-40, 'F', 'Here both scales show the same number.'], [100, 'K', 'Water boils at this temperature.'], [0, 'F', 'This is the ice point.'], [25, 'K', 'Many laboratory values are quoted at this temperature.'], [60, 'F', 'It is the temperature of very hot tap water.'], [-20, 'K', 'It is the usual temperature of a deep freezer.'], [40, 'F', 'This is a high fever.']];
export default (el: HTMLElement) => {
  const d = pan('A thermometer marked in degrees Celsius'), s = range('Celsius', -50, 110, 1, 20, (v) => `${v}°C`, () => t?.draw()), Y = (c: number) => 300 - (c + 50) * 1.6;
  const val = (x: X) => (x[1] === 'F' ? `${+(x[0] * 1.8 + 32).toFixed(1)}°F` : `${(x[0] + 273.15).toFixed(2)} K`);
  let t: { draw: () => void } | undefined; t = target<X>(el, [s], d.el, { word: 'reading', make: (i) => A[i % A.length], ask: (x) => `Set the thermometer to ${val(x)}.`, ans: (x) => [x[0]], near: [1], miss: (x) => `That is not ${val(x)}. ${x[1] === 'F' ? 'Take away 32, then multiply by 5 and divide by 9.' : 'Take away 273.'}`, why: (x) => `${val(x)} is ${x[0]}°C. ${x[2]}`,
    draw: () => d.set(`<rect class="cab" x="250" y="20" width="60" height="310" rx="30"/><circle class="re" cx="280" cy="326" r="42"/><path class="hg" d="M280 320V${Y(s.v)}"/>${[-40, 0, 40, 80].map((c) => `<path class="wh" d="M322 ${Y(c)}H352"/>${tx(366, Y(c) + 11, `${c}°`, 'w', 'start')}`).join('')}`) });
};
