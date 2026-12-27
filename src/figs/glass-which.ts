import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['soda', 'Soda-lime'], ['boro', 'Borosilicate'], ['temp', 'Tempered'], ['lam', 'Laminated']], [
  ['The side window of a car lies on the road as small dice', 'temp', 'Stress locked into the sheet is released all at once.'],
  ['A windscreen is covered in cracks but has stayed in one piece', 'lam', 'The plastic film between the sheets holds the fragments.'],
  ['A laboratory beaker survives sudden heating', 'boro', 'Boron oxide makes the glass resistant to heat and shock.'],
  ['An old house window has broken into long, sharp shards with a green tint', 'soda', 'The tint is caused by iron in the sand.'],
  ['A large shop front, four times stronger than ordinary glass, collapses into granules', 'temp', 'Tempered glass is used in large commercial windows.'],
  ['A cheap bottle softens in a fire at a little over 650 °C', 'soda', 'This helps to estimate the heat reached in a case of arson.'],
]);
