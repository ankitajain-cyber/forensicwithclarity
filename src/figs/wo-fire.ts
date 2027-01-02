import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['a', 'Alive in the fire'], ['d', 'Dead before it'], ['n', 'Proves neither']], [
  ['Soot lies in the small bronchi.', 'a', 'It can reach them only by breathing.'],
  ['Carboxyhaemoglobin is 58 per cent.', 'a', 'The person breathed smoke for some time.'],
  ['The arms are bent like those of a boxer.', 'n', 'Heat shortens muscle in the living and the dead.'],
  ['The airway is clean, carboxyhaemoglobin is 1 per cent, and there is a stab wound of the heart.', 'd', 'The findings agree with a death before the fire.'],
  ['The skull is charred, and a brown, honeycombed clot lies beneath it.', 'n', 'This is a heat haematoma. It is an effect of the fire.'],
  ['A line of redness surrounds the burns.', 'a', 'It is a vital reaction.'],
  ['The skin has split over the elbow, and vessels cross the gap.', 'n', 'This is a heat rupture.'],
]);
