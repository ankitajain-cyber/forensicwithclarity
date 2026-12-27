import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['f', 'Flame'], ['g', 'Graphite furnace'], ['h', 'Hydride'], ['c', 'Cold vapour']], [
  ['Traces of arsenic in urine', 'h', 'Arsenic is converted to arsine gas and leaves the matrix behind.'],
  ['Mercury in blood', 'c', 'Mercury vapour forms at room temperature after reduction.'],
  ['Lead at ppb level in a drop of blood', 'g', 'The furnace needs only microlitres and reaches very low levels.'],
  ['Copper at several ppm in a large volume of liquor', 'f', 'The amount is high and the volume is ample, so the quick method is enough.'],
  ['Antimony extracted from hand swabs, at a very low level', 'g', 'Furnace AAS has been used for antimony and barium from gunshot residue. Hydride generation could also be used for antimony, but not for barium.'],
  ['Zinc in many water samples, at about 1 ppm', 'f', 'Flame readings take only seconds.'],
]);
