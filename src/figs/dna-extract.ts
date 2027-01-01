import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['o', 'Organic'], ['c', 'Chelex'], ['s', 'Silica'], ['f', 'FTA card'], ['d', 'Differential']], [
  ['Long, double-stranded DNA is needed for RFLP.', 'o', 'Phenol-chloroform gives long, pure DNA.'],
  ['The quickest and cheapest method, in a single tube, for PCR.', 'c', 'The sample is boiled with a resin. The DNA is left single-stranded.'],
  ['Hundreds of samples, handled by a robot.', 's', 'DNA binds to silica in strong salt and comes off in weak salt.'],
  ['A blood sample from a suspect, to be stored for years without a freezer.', 'f', 'The treated paper breaks the cells and protects the DNA.'],
  ['A vaginal swab, with cells of the woman and sperm.', 'd', 'Sperm are opened in a second step, with DTT.'],
  ['DNA is thrown down from the water layer with cold ethanol.', 'o', 'Protein has gone into the phenol.'],
  ['A reagent that binds magnesium, so that enzymes cannot destroy the DNA.', 'c', 'Chelex is a chelating resin.'],
]);
