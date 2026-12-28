import { name } from '../lib/marks';
import { sole } from '../lib/tread';
/** Four tracks with their measurements. Each runs from left to right. */
const step = (x: number, y: number, a: number, s: number, op = 1, extra = '') => `<g transform="translate(${x} ${y}) rotate(${90 + a}) scale(${0.36 * s} .36)" opacity="${op}">${extra || sole('bars')}</g>`;
const track = (xs: number[], w: number, ang: number[], ops: number[], label: string, only = '') => `<g transform="translate(0 34)"><path class="dl9" d="M10 150H610"/>${xs.map((x, i) => step(x, 150 + (i % 2 ? w : -w), i % 2 ? ang[1] : -ang[0], i % 2 ? -1 : 1, ops[i % 2], only)).join('')}<path class="ms9" d="M${xs[1]} 246H${xs[2]}M${xs[1]} 236v20M${xs[2]} 236v20"/><text x="${(xs[1] + xs[2]) / 2}" y="284" text-anchor="middle">${label}</text></g>`;
const toe = '<path class="ft9" d="M2 -92C24 -94 36 -72 34 -42C32 -28 26 -20 24 -10C6 -2 -12 -4 -27 -12C-32 -24 -35 -34 -34 -46C-32 -74 -18 -91 2 -92Z"/>';
export default (el: HTMLElement) => name(el, 'A track of footprints with one step measured', 'walkfig9', [
  { name: 'Normal walk', art: track([60, 180, 300, 420, 540], 18, [8, 8], [1, 1], '72 cm'), why: 'The steps are equal, and heel and toe are both present.' },
  { name: 'Running', art: track([70, 270, 470], 10, [3, 3], [1, 1], '120 cm', toe), why: 'The step is very long, and only the front of the foot has marked the ground.' },
  { name: 'Carrying a load', art: track([60, 142, 224, 306, 388, 470, 552], 34, [14, 14], [1, 1], '48 cm'), why: 'The steps are short and the feet are wide apart.' },
  { name: 'Limp', art: track([60, 180, 252, 372, 444, 564], 18, [6, 24], [1, 0.5], '42 cm'), why: 'The steps are unequal, and one foot turns out and presses less.' },
], 'How was this person moving?');
