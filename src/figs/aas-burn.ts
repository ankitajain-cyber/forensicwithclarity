import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['t', 'Total consumption'], ['p', 'Premixed']], [
  ['The whole sample goes into the flame', 't', 'This is the origin of the name.'],
  ['Large droplets are removed and drain away', 'p', 'Only a fine mist reaches the flame.'],
  ['The flame is noisy and turbulent', 't', 'The gases meet only at the opening.'],
  ['A long, narrow slot gives a long path for the light', 'p', 'The longer path increases the absorbance.'],
  ['Flashback must be guarded against', 'p', 'The gases are already mixed in the chamber, so they can burn back.'],
  ['Fuel, oxidant and sample travel in separate passages', 't', 'They mix at the base of the flame.'],
  ['It is used in nearly all modern flame instruments', 'p', 'Its flame is steady and its signal is less noisy.'],
]);
