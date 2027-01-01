import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['f', 'Faeces'], ['p', 'Pus'], ['v', 'Vomit'], ['s', 'Sweat'], ['m', 'Milk']], [
  ['Green fluorescence in Edelman’s test, with muscle fibres and seeds.', 'f', 'The test detects urobilinogen.'],
  ['Large numbers of degenerate neutrophils and bacteria.', 'p', 'Dead neutrophils are typical of pus.'],
  ['An acid stain. The extract digests protein.', 'v', 'Pepsin and hydrochloric acid come from the stomach.'],
  ['An invisible stain with lactic acid and sodium chloride. Shed skin cells are present.', 's', 'The same residue forms a latent fingerprint.'],
  ['Fat globules under the microscope. Lactose is detected.', 'm', 'Lactose and casein point to milk.'],
  ['Dark green, with bile, mucus and fine hair, but no food.', 'f', 'This is meconium, the first stool of a newborn.'],
]);
