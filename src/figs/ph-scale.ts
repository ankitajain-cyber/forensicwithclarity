import { h, pick, range, say, svg } from '../lib/ui';
/** An ABFO-type scale beside a heel mark. A tilt of θ shortens one direction by cos θ. */
const circ = (x: number, y: number) => `<g transform="translate(${x} ${y})"><circle r="27" fill="#fff" stroke="#111" stroke-width="7"/><path d="M-36 0H36M0 -36V36" stroke="#111" stroke-width="2.5"/></g>`;
const ticks = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const L = `<path d="M40 30H140V330H440V430H40Z" fill="#f4f2ec"/>${ticks(39, (i) => `<path d="M140 ${36 + i * 7.5}H${i % 10 ? (i % 5 ? 126 : 118) : 106}" stroke="#111" stroke-width="2.4"/>`)}${ticks(39, (i) => `<path d="M${146 + i * 7.5} 330V${i % 10 ? (i % 5 ? 344 : 352) : 364}" stroke="#111" stroke-width="2.4"/>`)}${circ(82, 76)}${circ(82, 384)}${circ(398, 392)}<path d="M200 384H330V414H200Z" fill="#8b8b89"/>`;
const HEEL = '<path d="M190 60Q290 30 390 60V210Q380 290 290 296Q200 290 190 210Z" fill="#4a3a2c"/><path d="M214 100H366M214 136H366M214 172H366M220 208H360M232 244H348" stroke="#a08a70" stroke-width="12"/>';
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say(), d = svg('0 0 480 460', 'An L-shaped scale with three circles beside a heel mark', `<rect width="480" height="460" fill="#a08a70"/><g class="all"><g class="heel">${HEEL}</g><g class="lsc">${L}</g></g>`, 'abfo9'); let fix = 'raw', where = 'same';
  const a = range('Tilt of the camera', 0, 45, 1, 30, (v) => `${v}°`, () => draw()), p = pick('Scale', [['same', 'Level with the mark'], ['off', 'Lying flat, mark on a slope']], 'same', (v) => { where = v; draw(); }), c = pick('Photograph', [['raw', 'As taken'], ['fix', 'Corrected from the circles']], 'raw', (v) => { fix = v; draw(); });
  const sc = (k: string, v: number) => d.querySelector(k)!.setAttribute('transform', `translate(0 ${230 - 230 * v}) scale(1 ${v.toFixed(4)})`);
  const draw = () => {
    const th = (a.v * Math.PI) / 180, k = Math.cos(th), heel = where === 'same' ? k : Math.cos(th - 0.26), un = fix === 'fix' ? 1 / k : 1; sc('.lsc', k * un); sc('.heel', heel * un);
    const len = 40 * heel * un, short = 20 * k * un; q.textContent = `The mark measures ${len.toFixed(1)} mm`; const e = Math.round((len / 40 - 1) * 100);
    s.textContent = `True length 40 mm. The circles measure 20.0 mm by ${short.toFixed(1)} mm${fix === 'raw' && a.v ? `, and ${(k).toFixed(3)} is the cosine of ${a.v} degrees` : ''}. ${Math.abs(len - 40) < 0.05 ? (fix === 'fix' && a.v ? 'With the scale in the same plane, the correction restores the mark.' : 'The camera is square to the mark.') : where === 'off' && fix === 'fix' ? `The circles are now round, but the mark is still wrong by ${Math.abs(e)} per cent. It lies in another plane.` : `The error is ${Math.abs(e)} per cent.`}`;
  };
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, a.el, p.el, c.el, q, s))); draw();
};
