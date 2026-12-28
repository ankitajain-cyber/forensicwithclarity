import { name } from '../lib/marks';
import { src } from '../lib/ten';
/** Synthetic prints of a right index finger. The little finger lies to the right of the picture. */
const pic = (id: string, flip = false) => `<image href="${src(`n-${id}`)}" x="170" y="10" width="293" height="360"${flip ? ' transform="translate(633 0) scale(-1 1)"' : ''}/><text x="16" y="36">Right index</text><text x="16" y="356">Thumb side</text><text x="584" y="356" text-anchor="end">Little finger</text>`;
export default (el: HTMLElement) => name(el, 'A synthetic print of the right index finger', 'ink7', [
  { name: 'A, plain arch', art: pic('arch'), why: 'The ridges enter on one side, rise and leave on the other. There is no delta.' },
  { name: 'T, tented arch', art: pic('tented'), why: 'The ridges stand up sharply at the centre, like the pole of a tent.' },
  { name: 'U, ulnar loop', art: pic('loop'), why: 'The loop opens towards the little finger.' },
  { name: 'R, radial loop', art: pic('loop', true), why: 'The loop opens towards the thumb.' },
  { name: 'W, whorl', art: pic('whorl'), why: 'The ridges make complete circuits between two deltas.' },
  { name: 'C, central pocket loop', art: pic('pocket'), why: 'Most ridges form a loop, but those at the centre make a small whorl. One delta lies close to it.' },
  { name: 'S, twinned loop', art: pic('twin'), why: 'Two separate loops turn round each other.' },
  { name: 'X, accidental', art: pic('accident'), why: 'A whorl and a loop appear together, with three deltas. The pattern fits no other class.' },
]);
