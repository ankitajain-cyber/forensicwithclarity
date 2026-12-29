import { h, pick, range, say, svg } from '../lib/ui';
/** Absorption of a carbon ink and of a dye ink across the visible and the near-infrared. */
const dye = (nm: number) => 0.96 / (1 + Math.exp((nm - 725) / 22)), car = () => 0.93;
const scrawl = Array.from({ length: 34 }, (_, i) => `${i ? 'L' : 'M'}${118 + i * 12.6} ${i % 2 ? 112 + ((i * 7) % 19) : 214 - ((i * 11) % 23)}`).join('') + Array.from({ length: 26 }, (_, i) => `${i ? 'L' : 'M'}${126 + i * 16} ${i % 2 ? 206 - ((i * 5) % 17) : 122 + ((i * 9) % 21)}`).join('');
export default (el: HTMLElement) => {
  let ink = 'carbon'; const q = h('p', { class: 'big' }), s = say();
  const d = svg('0 0 640 330', 'A line in a ledger that has been crossed out', `<rect width="640" height="330" fill="#ece8dd"/><path d="M0 70H640M0 150H640M0 230H640M0 310H640" stroke="#c9c4b6" stroke-width="2"/><text class="o" x="30" y="56" style="font-size:30px;font-weight:560">Paid to the caretaker</text><text class="u" x="128" y="190" style="font-size:70px;font-weight:700;letter-spacing:3px">Rs 85,000</text><path class="k" d="${scrawl}" fill="none" stroke-width="13" stroke-linejoin="round"/><text class="o" x="30" y="294" style="font-size:30px;font-weight:560">Settled in cash</text>`, 'ir9');
  const a = range('Light that reaches the sensor', 400, 1000, 10, 550, (v) => `${v} nm`, () => draw()), p = pick('Ink of the hidden figure', [['carbon', 'Carbon ink'], ['dye', 'Dye ink']], 'carbon', (v) => { ink = v; draw(); });
  const draw = () => {
    const n = a.v, D = dye(n) < 0.02 ? 0 : Math.min(1, dye(n) * 1.05), U = ink === 'carbon' ? car() : D; d.querySelectorAll<SVGElement>('.o').forEach((x) => { x.style.fill = '#141310'; x.style.fillOpacity = D.toFixed(3); }); const u = d.querySelector<SVGElement>('.u')!, k = d.querySelector<SVGElement>('.k')!; u.style.fill = '#141310'; u.style.fillOpacity = String(U); k.style.stroke = '#141310'; k.style.strokeOpacity = D.toFixed(3);
    const band = n < 450 ? 'Violet' : n < 495 ? 'Blue' : n < 570 ? 'Green' : n < 590 ? 'Yellow' : n < 620 ? 'Orange' : n < 700 ? 'Red' : 'Near-infrared'; q.textContent = `${band}: ${D > 0.6 ? 'the figure is hidden' : ink === 'dye' ? 'both inks are fading' : D > 0.25 ? 'the crossing-out is fading' : 'the figure can be read'}`; if (ink === 'dye' && D < 0.12) q.textContent = 'Near-infrared: both inks have vanished';
    s.textContent = D > 0.6 ? 'Both inks absorb this light, so both look black.' : ink === 'dye' ? 'The hidden figure is in the same kind of ink as the line across it. Another method is needed, such as infrared luminescence.' : D < 0.12 ? 'The dye ink has become transparent, and so have the other entries written with it. Carbon still absorbs.' : 'The dye ink absorbs less with every step. Carbon does not change.';
  };
  el.append(d, h('div', { class: 'ctl' }, a.el, p.el), q, s); draw();
};
