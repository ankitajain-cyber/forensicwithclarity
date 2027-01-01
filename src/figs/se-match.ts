import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['g', 'GC-MS'], ['l', 'LC-MS']], [
  ['Residue of petrol from a burnt carpet', 'g', 'The hydrocarbons are volatile and stand heat.'],
  ['Insulin in a case of suspected poisoning', 'l', 'A protein cannot be turned into vapour. Electrospray takes it from solution.'],
  ['Morphine glucuronide in urine, without hydrolysis', 'l', 'The molecule is polar and breaks down in a hot injector.'],
  ['Solvents inhaled by a person', 'g', 'They are volatile, and a sample of the headspace is enough.'],
  ['LSD at a very low level in blood', 'l', 'It is sensitive to heat and present in tiny amounts.'],
  ['An unknown compared with a large library of 70 eV spectra', 'g', 'Spectra from electron ionisation are the same from one instrument to another.'],
  ['Ricinine, the marker for castor bean poisoning, in urine', 'l', 'It is small and polar, and is measured directly.'],
  ['An organochlorine pesticide', 'g', 'It is volatile enough and stable.'],
]);
