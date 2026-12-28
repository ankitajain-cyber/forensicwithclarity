import { btn, h, pick, range, say, svg } from '../lib/ui';
import { sole } from '../lib/tread';
const CUT = '<path class="nk9" d="M-20 -58L6 -42M8 50l12 8"/><circle class="nk9" cx="14" cy="-20" r="4"/>';
/** 900 g of dental stone. The reader chooses water, the manner of pouring, and the time. */
export default (el: HTMLElement) => {
  let lifted = false; const s = say(), d = svg('0 0 460 400', 'The impression, or the cast that was made from it', '', 'cast9');
  const W = range('Water for 900 g of dental stone', 100, 600, 25, 500, (v) => `${v} ml`, () => draw()), P = pick('Pour', [['on', 'Onto the print'], ['by', 'Beside the print']], 'on', () => draw()), T = range('Wait before lifting', 5, 60, 5, 10, (v) => `${v} min`, () => draw());
  const go = btn('Lift the cast', () => { lifted = !lifted; draw(); });
  const draw = () => {
    [W.input, T.input].forEach((i) => { i.disabled = lifted; }); P.el.querySelectorAll('button').forEach((b) => { b.disabled = lifted; }); go.textContent = lifted ? 'Make another cast' : 'Lift the cast';
    const thick = W.v < 250, thin = W.v > 375, soon = T.v < 20, on = P.v === 'on', bad = [thick, thin, soon, on].filter(Boolean).length; el.dataset.a = bad ? 'bad' : 'good';
    const holes = thin ? Array.from({ length: 26 }, (_, i) => `<circle class="ho9" cx="${-30 + ((i * 37) % 62)}" cy="${-84 + ((i * 53) % 172)}" r="${2 + (i % 3)}"/>`).join('') : '', gaps = thick ? '<path class="ho9" d="M-34 -60q20 8 12 26t-16 10zM30 30q-22 4 -18 22t20 12zM-28 70q16 -6 20 10l-14 14z"/>' : '', blur = on ? '<ellipse class="bl9" cx="0" cy="-34" rx="30" ry="36"/>' : '';
    d.querySelector('svg')!.innerHTML = lifted ? `<g transform="translate(230 200) scale(-1.85 1.85)" class="pl9"><path class="sl9" d="M-48 -104H48V104H-48Z"/>${sole('bars', CUT + blur + holes + gaps)}${soon ? '<path class="cr9" d="M-50 2L-24 -6L-6 8L14 -4L50 10"/>' : ''}</g>` : `<rect class="so9" width="460" height="400"/><g transform="translate(230 200) scale(1.85)">${sole('bars', CUT)}</g>`;
    s.replaceChildren(...(!lifted ? ['Set the three conditions, then lift the cast.'] : bad ? [h('strong', {}, 'Detail has been lost. '), [thin && 'Too much water left holes and a weak cast.', thick && 'The mixture was too thick to flow into the tread.', on && 'The falling mixture washed out the detail at the ball.', soon && 'It was lifted before it was hard, and broke.'].filter(Boolean).join(' ')] : [h('strong', {}, 'A sound cast. '), 'Two cuts and a hole are clear. Pack it in paper, and let it dry for 48 hours before cleaning.']));
  };
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, W.el, P.el, T.el, s, go))); draw();
};
