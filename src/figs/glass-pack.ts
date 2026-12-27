import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Correct'], ['n', 'Incorrect']], [
  ['Only the three largest pieces of the window are collected', 'n', 'All the glass is collected if there is any chance that the pieces fit together.'],
  ['Fragments are placed in a box lined with cotton', 'y', 'The lining prevents further breakage.'],
  ['The shirt and the trousers are packed together in one bag', 'n', 'Each item is wrapped separately, so that fragments do not pass between them.'],
  ['The shirt of the suspect is shaken over a table at the scene', 'n', 'Clothing is taken whole. Fragments are recovered in the laboratory.'],
  ['A sample of the broken window is sent with the fragments from the suspect', 'y', 'Without a reference sample there is nothing to compare.'],
  ['The jacket is wrapped in paper', 'y', 'Items to be examined for glass are packed in paper.'],
]);
