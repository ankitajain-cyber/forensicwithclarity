import { btn, h, range, say, svg } from '../lib/ui';
import { one, rnd } from '../lib/bench';
/** The room from the side. The reader raises a point until it lies on the paths worked back from each stain. */
const S = 170, X = 90, Y = 390, D = [0.7, 1.15, 1.7, 2.3, 3.0], POS: [number, number, string][] = [[0.35, 0.55, 'a person lying or kneeling low'], [0.8, 1.05, 'a person sitting'], [1.4, 1.65, 'a person standing']];
export default (el: HTMLElement) => {
  let z = 1, who = '', an: number[] = [], shown = false; const d = svg('0 0 700 420', 'A room from the side, with five stains on the floor and the path worked back from each', `<path class="ax6" d="M${X} 20V${Y}"/><path class="fl6" d="M40 ${Y}H690"/><g class="gr7">${[0.5, 1, 1.5, 2].map((m) => `<path d="M${X - 8} ${Y - m * S}H${X + 8}"/><text x="${X - 14}" y="${Y - m * S + 8}" text-anchor="end">${m}</text>`).join('')}</g><g class="ry6"></g><g class="ss6"></g><g class="pt6"><circle r="13"/></g>`, 'string6');
  const s = say(), r = range('Height of the source', 0.2, 2, 0.05, 0.2, (v) => `${v.toFixed(2)} m`, () => draw()), check = btn('Check the height', () => { shown = true; draw(); }), next = btn('New set of stains', () => ask());
  const draw = () => {
    d.querySelector('.pt6')!.setAttribute('transform', `translate(${X} ${Y - r.v * S})`); r.input.disabled = shown; check.hidden = shown; next.hidden = !shown;
    if (!shown) { s.replaceChildren(h('strong', {}, 'Five angles were measured. '), 'Raise the point to where their paths reach the upright line.'); return; }
    const off = Math.round(Math.abs(r.v - z) * 100), ok = off <= 10; s.replaceChildren(h('strong', {}, ok ? `Correct, within ${off} cm. ` : `${off} cm ${r.v > z ? 'too high' : 'too low'}. `), `The average height is ${z.toFixed(2)} m, which fits ${who}. Drops fall in a curve, so the true height is a little lower.`);
  };
  const ask = () => { shown = false; const p = one(POS); z = Math.round(rnd(p[0], p[1]) * 20) / 20; who = p[2]; an = D.map((x) => Math.round((Math.atan(z / x) * 180) / Math.PI)); d.querySelector('.ry6')!.innerHTML = D.map((x, i) => `<path d="M${X + x * S} ${Y}L${X} ${(Y - x * S * Math.tan((an[i] * Math.PI) / 180)).toFixed(1)}"/>`).join(''); d.querySelector('.ss6')!.innerHTML = D.map((x, i) => `<ellipse cx="${X + x * S}" cy="${Y}" rx="9" ry="5"/><text x="${X + x * S + 4}" y="${Y - 14}" text-anchor="start">${an[i]}°</text>`).join(''); r.v = 0.2; el.dataset.z = String(z); draw(); };
  el.append(h('div', { class: 'tilt6b' }, d, h('div', { class: 'side' }, r.el, s, check, next))); ask();
};
