import { btn, h, say } from '../lib/ui';
import { int, one } from '../lib/bench';
/** The check digit of a passport number, worked out character by character. The numbers are invented. */
export const val = (c: string) => (c === '<' ? 0 : /\d/.test(c) ? +c : c.charCodeAt(0) - 55);
export const digit = (t: string) => [...t].reduce((n, c, i) => n + val(c) * [7, 3, 1][i % 3], 0) % 10;
export default (el: HTMLElement) => {
  let num = '', shown = 0, true_ = 0; const s = say(), wrap = h('div', { class: 'mrz8' }), row = h('div', { class: 'opts6' }), next = btn('Next passport', () => start());
  const start = () => {
    num = `X${int(1000000, 9999999)}<`; true_ = digit(num); shown = Math.random() < 0.5 ? true_ : one([1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => (true_ + x) % 10)); next.hidden = true; el.dataset.a = shown === true_ ? 'Agrees' : 'Does not agree';
    const sum = [...num].reduce((n, c, i) => n + val(c) * [7, 3, 1][i % 3], 0);
    wrap.replaceChildren(h('p', { class: 'zone8', 'aria-label': `Passport number ${num}, printed check digit ${shown}` }, num, h('b', {}, String(shown))), h('div', { class: 'tab8' }, h('table', {}, h('tbody', {}, ...[['Character', (c: string) => c], ['Value', (c: string) => String(val(c))], ['Weight', (_: string, i: number) => String([7, 3, 1][i % 3])], ['Product', (c: string, i: number) => String(val(c) * [7, 3, 1][i % 3])]].map(([t, f]) => h('tr', {}, h('th', { scope: 'row' }, t as string), ...[...num].map((c, i) => h('td', {}, (f as (c: string, i: number) => string)(c, i)))))))), h('p', { class: 'big' }, `Sum of the products: ${sum}`));
    s.textContent = 'Divide the sum by 10. Does the remainder agree with the last digit of the printed line?';
    row.replaceChildren(...['Agrees', 'Does not agree'].map((t) => h('button', { type: 'button', onclick: (e: Event) => { const a = el.dataset.a!, ok = t === a; row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === a) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${a}. `), `${sum} divided by 10 leaves ${true_}. The printed digit is ${shown}. ${shown === true_ ? 'The line is consistent, which does not prove that the booklet is genuine.' : 'The number or the digit has been changed.'}`); next.hidden = false; next.focus({ preventScroll: true }); } }, t)));
  };
  el.append(wrap, s, row, next); start();
};
