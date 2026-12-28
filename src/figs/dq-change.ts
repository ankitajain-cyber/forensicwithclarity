import { btn, h, range, say } from '../lib/ui';
import { int, one } from '../lib/bench';
import { write } from '../lib/pen';
/** Inks that look alike part company in the infrared. The reader finds the amount first written. */
export default (el: HTMLElement) => {
  let whole = '', first = '', fade = 800; const s = say(), pic = h('div', { class: 'draw amt8' }), W = range('Wavelength', 400, 1000, 10, 550, (v) => `${v} nm, ${v < 700 ? 'visible' : 'infrared'}`, () => draw());
  const box = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Original amount', maxlength: 7 }), next = btn('Next cheque', () => start()), go = btn('Check the amount', () => check());
  box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && next.hidden) check(); });
  const draw = () => {
    const gone = Math.max(0, Math.min(1, (W.v - fade + 60) / 120)), i0 = whole.indexOf(first), parts = [whole.slice(0, i0), first, whole.slice(i0 + first.length)], sz = 4.4; let x = 60, d = '';
    parts.forEach((t, k) => { if (!t) return; d += `<path d="${write(t, x, 128, { size: sz, vary: 0.4, seed: 3 + k })}" style="opacity:${k === 1 ? 1 : 1 - gone}"/>`; x += [...t].length * 20 * sz; });
    pic.dataset.ir = String(W.v >= 700); pic.innerHTML = `<svg viewBox="0 0 620 170" role="img" aria-label="An amount in figures, seen at ${W.v} nanometres"><path class="rl8" d="M30 138H590"/>${d}</svg>`;
  };
  const check = () => { const v = box.value.replace(/\D/g, ''); if (!v) { s.textContent = 'Enter the amount as it was first written.'; return; } const ok = v === first; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'Not this. '), ok ? `${first} became ${whole}. The added ink disappears near ${fade} nm, and the first ink does not.` : 'Move to the infrared and look at each figure.'); if (ok) next.hidden = false; };
  const start = () => { first = String(int(11, 98)) + one(['0', '00', '5']); const front = one(['', String(int(1, 9))]), back = front ? '' : one(['0', '00']); whole = front + first + back; if (whole.indexOf(first) !== front.length) return start(); fade = one([740, 780, 820, 860, 900]); W.v = 550; box.value = ''; next.hidden = true; el.dataset.a = first; s.textContent = 'The figures look alike in visible light. Which were there first?'; draw(); };
  el.append(pic, h('div', { class: 'ctl' }, W.el), h('div', { class: 'go8' }, h('label', { class: 'fld8' }, 'Original amount', box), go, next), s); start();
};
