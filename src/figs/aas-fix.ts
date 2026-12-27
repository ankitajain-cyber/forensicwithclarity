import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['r', 'Releasing agent'], ['i', 'Ionisation suppressant'], ['b', 'Background correction'], ['m', 'Matrix matching']], [
  ['Phosphate in the sample lowers the signal of calcium', 'r', 'Lanthanum or strontium binds the phosphate.'],
  ['Potassium atoms lose electrons in a hot flame', 'i', 'Excess caesium supplies electrons and keeps potassium neutral.'],
  ['Smoke in the furnace blocks part of the light', 'b', 'A deuterium lamp or the Zeeman effect measures the background separately.'],
  ['The sample is thicker than the watery standards', 'm', 'Standards in a similar matrix are drawn up and sprayed at the same rate.'],
  ['Barium is partly ionised in the nitrous oxide flame', 'i', 'An excess of potassium or caesium restores the neutral atoms.'],
  ['Salt particles scatter light at a short wavelength', 'b', 'Scattering looks like absorption unless it is subtracted.'],
]);
