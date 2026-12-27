import { h, pick, range, say, svg } from '../lib/ui';
/** Speed, surface and slope set the length of the skid. The road is drawn to scale. */
const MU: [string, string, number][] = [['0.75', 'Dry', 0.75], ['0.5', 'Wet', 0.5], ['0.1', 'Ice', 0.1]], P = 7, view = 100;
export default (el: HTMLElement) => {
  const car = '<rect x="-30" y="-13" width="60" height="26" rx="7"/><path d="M8 -10Q15 0 8 10L16 9Q21 0 16 -9Z"/>', d = svg('0 0 800 210', 'A road from above, with a car at the end of its skid marks and a scale in metres', `<rect class="as6" width="800" height="210"/><path class="cn6" d="M0 105H800"/><g class="sm6"></g><g class="cr6">${car}</g><g class="rl6"></g>`, 'len6'), s = say();
  const v = range('Speed when braking began', 20, 120, 5, 60, (x) => `${x} km/h`, () => draw()), g = range('Slope of the road', -10, 10, 1, 0, (x) => (x ? `${Math.abs(x)}% ${x > 0 ? 'uphill' : 'downhill'}` : 'Level'), () => draw()), m = pick('Road', MU.map(([k, t]) => [k, t] as [string, string]), '0.75', () => draw());
  const draw = () => {
    const f = +m.v + g.v / 100, len = f > 0.005 ? (v.v * v.v) / (254 * f) : Infinity, sc = len <= view ? P : Math.max(0.6, 700 / len), step = [10, 20, 50, 100, 200, 500].find((x) => x * sc >= 70) ?? 500, ok = len < 1160, end = 60 + (ok ? len * sc : 760);
    d.querySelector('.sm6')!.innerHTML = `<rect x="60" y="48" width="${end - 60}" height="6"/><rect x="60" y="68" width="${end - 60}" height="6"/>`; d.querySelector('.cr6')!.setAttribute('transform', `translate(${Math.min(end, 768)} 61)`); let t = ''; for (let x = 0; 60 + x * sc < 770; x += step) t += `<path d="M${60 + x * sc} 160V176"/><text x="${60 + x * sc}" y="200" text-anchor="middle">${x}</text>`; d.querySelector('.rl6')!.innerHTML = `<path d="M60 168H770"/>${t}`;
    s.replaceChildren(h('strong', {}, ok ? `The skid is ${len.toFixed(len < 10 ? 1 : 0)} m long. ` : 'The car does not stop on this slope. '), ok ? `${v.v}² ÷ (254 × ${f.toFixed(2)}) = ${len.toFixed(len < 10 ? 1 : 0)}. At ${v.v * 2} km/h it would be four times as long.` : 'The pull of the slope is as strong as the friction.'); el.dataset.len = ok ? len.toFixed(1) : 'none';
  };
  el.append(h('div', { class: 'skid6' }, d, h('div', { class: 'cols6' }, h('div', { class: 'side' }, v.el, g.el), h('div', { class: 'side' }, m.el, s)))); draw();
};
