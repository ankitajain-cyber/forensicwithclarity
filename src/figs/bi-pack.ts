import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['d', 'Dry it, then paper'], ['c', 'Refrigerate'], ['f', 'Freeze'], ['x', 'Do not do this']], [
  ['A shirt, still wet with blood', 'd', 'Dry it in air and shade. Bacteria grow in a damp packet.'],
  ['Liquid blood in an EDTA tube', 'c', 'About 4 °C. The tube may crack if it is frozen.'],
  ['Muscle taken for DNA', 'f', 'Cold stops the enzymes that break the DNA.'],
  ['A damp swab sealed in polythene', 'x', 'Moisture is trapped, and the sample rots.'],
  ['A swab from a dry stain on a wall', 'd', 'It was moistened for collection, so it must be dried.'],
  ['Tissue for DNA placed in formalin', 'x', 'Formalin breaks the strands and ties protein to them.'],
  ['A stained bedsheet dried in strong sunlight', 'x', 'Heat and ultraviolet light damage DNA.'],
  ['Blood-stained snow', 'f', 'Take as much blood as possible, and keep it frozen.'],
]);
