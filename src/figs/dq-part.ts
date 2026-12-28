import { name } from '../lib/marks';
import { strokes, write } from '../lib/pen';
/** Large letters with one part ringed. */
const p = (t: string, x: number, cx: number, cy: number, r = 34, o = {}, y = 270) => `<path class="rl8" d="M40 ${y}H560"/><path class="q8" d="${write(t, x, y, { size: 9, heavy: 0.62, slant: 14, ...o })}"/><circle class="ring8" cx="${cx}" cy="${cy}" r="${r}"/>`;
const loop = strokes('l', 250, 270, { size: 9, heavy: 0.62, slant: 14 }).out[0].p.filter(([, y]) => y < 172).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
export default (el: HTMLElement) => name(el, 'Handwritten letters with one part ringed', 'part8', [
  { name: 'Bowl', art: p('d', 220, 266, 232, 52), why: 'The rounded part of a, d, g, o and q.' },
  { name: 'Descender', art: p('y', 220, 256, 282, 58, {}, 225), why: 'The part that falls below the base line. It is also called the tail.' },
  { name: 'Crossbar', art: p('t', 250, 283, 151, 42), why: 'The horizontal stroke of t, f, A and H.' },
  { name: 'Diacritic', art: p('i', 260, 283, 150, 28), why: 'A mark that completes a letter, such as the dot of i.' },
  { name: 'Connecting stroke', art: p('nu', 170, 303, 236, 40), why: 'The stroke that joins one letter to the next.' },
  { name: 'Ascender', art: p('h', 220, 252, 122, 58), why: 'The part that rises above the small letters.' },
  { name: 'Blind loop', art: `${p('l', 250, 282, 124, 52)}<path class="q8" d="M${loop}Z"/>`, why: 'The opening of the loop is filled, so that no white space remains.' },
  { name: 'Hiatus', art: `${p('o', 240, 292, 268, 32)}<path class="gap8" d="M270 252H314V288H270Z"/><path class="rl8" d="M268 270H316"/><circle class="ring8" cx="292" cy="268" r="32"/>`, why: 'A gap in a line that should be continuous.' },
], 'What is the ringed part called?');
