import { h, svg } from '../lib/ui'; import { rounds } from '../lib/rounds';
type K = 'Hanging' | 'Ligature strangulation' | 'Throttling'; const neck = '<rect class="bk" width="600" height="420"/><path class="sk" d="M196 0H404Q398 40 410 92Q392 128 388 160L392 292Q470 322 600 340V420H0V340Q130 322 208 292L212 160Q208 128 190 92Q202 40 196 0Z"/><path class="ja" d="M190 92Q226 150 300 156Q374 150 410 92"/><path class="la" d="M288 214L300 206L312 214L308 250H292Z"/>';
const A: { k: K; art: string; why: string }[] = [
  { k: 'Hanging', art: '<path class="mk" d="M210 196Q300 196 392 128"/>', why: 'The mark is high, rises to one side, and ends below the knot.' },
  { k: 'Ligature strangulation', art: '<path class="mk" d="M211 258Q300 274 390 258"/><path class="sc" d="M236 238l-10 12M252 288l12 9M346 236l9 13"/>', why: 'The mark is low, level and complete, with scratches beside it.' },
  { k: 'Throttling', art: '<ellipse class="br" cx="232" cy="216" rx="17" ry="21"/><ellipse class="br" cx="366" cy="186" rx="13" ry="16"/><ellipse class="br" cx="370" cy="218" rx="13" ry="16"/><ellipse class="br" cx="366" cy="250" rx="13" ry="16"/><ellipse class="br" cx="360" cy="280" rx="11" ry="13"/><path class="sc" d="M252 204q9 9 5 21M346 182q-9 8-4 18M350 214q-9 8-4 18"/>', why: 'One thumb mark on one side and four finger marks on the other, with curved scratches from the nails.' },
  { k: 'Hanging', art: '<path class="mk wd" d="M206 172Q300 190 394 172"/><path class="fa" d="M206 172Q196 160 192 142M394 172Q404 160 408 142"/>', why: 'The mark is above the larynx, and both ends rise towards a knot at the back. This is typical hanging.' },
  { k: 'Ligature strangulation', art: '<path class="mk" d="M210 244Q300 258 390 244"/><path class="mk" d="M210 262Q300 278 391 262"/>', why: 'Two level, complete marks below the larynx. The cord was passed round twice.' },
];
export default (el: HTMLElement) => {
  const d = svg('0 0 600 420', 'Diagram of a neck from the front, with marks', '', 'mrk13'), g = rounds(el, A, { word: 'case', cls: 'one13', ask: 'Look at the level, the direction and the ends of the mark.', opts: ['Hanging', 'Ligature strangulation', 'Throttling'], ans: (x) => x.k, why: (x) => x.why, show: (x) => { d.querySelector('svg')!.innerHTML = neck + x.art; } });
  el.append(h('div', { class: 'two fig-body' }, d, h('div', { class: 'side' }, g.n, g.s, g.row, g.next))); g.open();
};
