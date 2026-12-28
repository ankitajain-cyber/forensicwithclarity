import { h, range, say, svg } from '../lib/ui';
import { bare } from '../lib/tread';
/** Stature as a range and not as one number. */
export default (el: HTMLElement) => {
  const d = svg('0 0 520 440', 'A footprint beside a scale of height', '', 'foot9'), s = say(), y = (cm: number) => 420 - (cm - 100) * 3.6;
  const draw = () => { const v = L.v, m = v / 0.15, lo = Math.round(m - 9), hi = Math.round(m + 9), k = v / 25; el.dataset.a = String(Math.round(m));
    d.querySelector('svg')!.innerHTML = `<g transform="translate(120 ${400 - 96 * 1.9 * k}) scale(${1.9 * k})"><g class="ft9">${bare()}</g></g><rect class="bd9" x="300" y="${y(hi)}" width="190" height="${y(lo) - y(hi)}"/><path class="ax9" d="M300 420V24${Array.from({ length: 12 }, (_, i) => `M286 ${y(100 + i * 10)}H300`).join('')}"/>${[100, 120, 140, 160, 180, 200].map((c) => `<text x="278" y="${y(c) + 7}" text-anchor="end">${c}</text>`).join('')}<path class="ln9" d="M300 ${y(m)}H490"/><text class="lb9" x="396" y="${y(m) - 10}" text-anchor="middle">${Math.round(m)} cm</text>`;
    s.replaceChildren(h('strong', {}, `${v} ÷ 0.15 = ${Math.round(m)} cm. `), `A report would give a range, here about ${lo} to ${hi} cm. The width of the band is twice an error of about 4.5 cm on each side.`); };
  const L = range('Length of the footprint', 20, 30, 0.5, 25, (v) => `${v} cm`, () => draw());
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, L.el, s))); draw();
};
