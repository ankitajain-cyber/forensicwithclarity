import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['t', 'Toxicology'], ['b', 'Biology and DNA'], ['l', 'Ballistics'], ['d', 'Documents'], ['p', 'Physics'], ['c', 'Computer or mobile']], [
  ['Stomach contents and liver from a person who died after a meal', 't', 'Viscera are examined for poisons.'],
  ['A cartridge case found beside a gate', 'l', 'The marks of the firing pin and breech face are compared.'],
  ['A cheque on which the amount appears to have been altered', 'd', 'The ink, strokes and paper are examined.'],
  ['Slivers of glass from the clothing of a pedestrian', 'p', 'Density and refractive index are physical properties.'],
  ['A cigarette end found on a balcony', 'b', 'Saliva on the end may give a DNA profile.'],
  ['A locked phone recovered from a drain', 'c', 'Its data must be preserved and extracted by specialists.'],
  ['A soil sample from the tyres of a van', 'p', 'Soil is compared by colour, particle size and density.'],
]);
