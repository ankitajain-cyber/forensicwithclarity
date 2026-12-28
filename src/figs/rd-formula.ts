import { h, say } from '../lib/ui';
import { slip, type Pat } from '../lib/ten';
/** A complete formula. Each part shows the fingers from which it was made. */
const P: Pat[] = ['loop', 'loop', 'whorl', 'whorl', 'loop', 'loop', 'whorl', 'loop', 'loop', 'loop'], T = ['15', '8', 'M', 'O', '12', '10', 'I', '9', '14', '11'];
const A: [string, string, string, number[], string][] = [['Key', '15', '', [0], 'The first loop in the set is on the right thumb. Its ridge count is 15.'], ['Major', 'M', 'S', [0, 5], 'The two thumbs. 15 ridges are medium, and 10 are small.'], ['Primary', '9', '11', [2, 3, 6], 'Whorls on fingers 3, 4 and 7. The numerator is 1 + 8, and the denominator is 1 + 8 + 2.'], ['Secondary', 'U', 'W', [1, 6], 'The two index fingers: an ulnar loop on the right and a whorl on the left.'], ['Sub-secondary', 'IMO', 'IIO', [1, 2, 3, 6, 7, 8], 'Index, middle and ring fingers. Loops are counted and whorls are traced.'], ['Final', '12', '', [4], 'The right little finger is a loop of 12 ridges.']];
export default (el: HTMLElement) => {
  const s = say(), sl = slip(P); sl.querySelectorAll<HTMLElement>('[data-f]').forEach((f, i) => f.append(h('em', { class: 'tr7' }, T[i])));
  const bs = A.map(([n, a, b, , ], i) => h('button', { type: 'button', 'aria-pressed': 'false', 'aria-label': `${n}: ${a}${b ? ` over ${b}` : ''}`, onclick: () => show(i) }, h('b', {}, a), h('b', {}, b || '\u00a0'), h('span', {}, n)));
  const show = (i: number) => { bs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); sl.querySelectorAll('[data-f]').forEach((f, k) => f.classList.toggle('on', A[i][3].includes(k))); s.replaceChildren(h('strong', {}, `${A[i][0]}. `), A[i][4]); };
  el.append(h('div', { class: 'for7' }, h('div', { class: 'parts7', role: 'group', 'aria-label': 'Parts of the formula' }, bs), s, sl)); show(0);
};
