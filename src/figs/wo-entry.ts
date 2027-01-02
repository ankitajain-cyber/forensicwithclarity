import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['e', 'Entry'], ['x', 'Exit']], [
  ['A scraped ring surrounds a small round hole.', 'e', 'The abrasion collar is made as the bullet pushes the skin in.'],
  ['The edges are turned out, and there is no collar.', 'x', 'The skin was burst from inside.'],
  ['Small dots of burnt powder lie in the skin.', 'e', 'Powder reaches only the side from which the shot came.'],
  ['The hole in the skull is wider on the inner table.', 'e', 'Bone breaks away in the direction of travel.'],
  ['The hole in the skull is wider on the outer table.', 'x', 'The bullet was leaving the skull.'],
  ['A star-shaped tear on the forehead, with soot on the bone.', 'e', 'This is a contact shot over bone. Here the entry is the larger wound.'],
  ['A slit, 2 cm long, without soot or collar.', 'x', 'An irregular wound without a collar is the usual exit.'],
  ['Fibres of the shirt are driven inwards.', 'e', 'They follow the bullet.'],
]);
