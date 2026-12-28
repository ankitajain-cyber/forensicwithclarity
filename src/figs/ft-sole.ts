import { name } from '../lib/marks';
import { sole } from '../lib/tread';
/** One sole with a feature in colour. The reader decides what kind of feature it is. */
const g = (extra: string, k: 'bars' | 'waves' | 'studs' = 'bars') => `<g transform="translate(300 190) scale(1.9)">${sole(k, extra)}</g>`;
export default (el: HTMLElement) => name(el, 'The sole of a shoe with one feature coloured', 'sole9', [
  { name: 'Class', art: g('<path class="hi9l" d="M-44 -86q11 -11 22 0t22 0 22 0 22 0M-44 -73q11 -11 22 0t22 0 22 0 22 0M-44 -60q11 -11 22 0t22 0 22 0 22 0M-44 -47q11 -11 22 0t22 0 22 0 22 0"/>', 'waves'), why: 'The design is shared by every sole from the same moulds.' },
  { name: 'Random', art: g('<path class="hi9l" d="M-18 -56L8 -40L2 -30"/>'), why: 'A cut from glass or a stone. Its position, shape and direction are recorded.' },
  { name: 'Wear', art: g('<ellipse class="hi9" cx="-17" cy="82" rx="19" ry="20" opacity=".85"/>'), why: 'The outer edge of the heel has rubbed smooth. Many shoes wear there.' },
  { name: 'Random', art: g('<path class="hi9" d="M10 48l12 -5 6 9 -7 10 -12 -3z"/>'), why: 'A stone is held in the tread. It may be lost later.' },
  { name: 'Class', art: g('<g class="hi9t"><text transform="scale(-1 1)" y="22" text-anchor="middle">TRAK</text></g>', 'studs'), why: 'A brand name is reversed on the sole, and reads correctly in the ground.' },
  { name: 'Wear', art: g('<ellipse class="hi9" cx="0" cy="-48" rx="24" ry="19" opacity=".85"/>'), why: 'The pattern below the ball has worn away with use.' },
], 'Is the coloured feature class, wear or random?');
