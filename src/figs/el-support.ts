import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['a', 'Agarose gel'], ['p', 'SDS-PAGE'], ['f', 'Pulsed field'], ['c', 'Capillary']], [
  ['DNA fragments of 2,000 to 9,000 base pairs', 'a', 'Its large pores suit this range.'],
  ['The mass of an unknown protein', 'p', 'SDS gives every protein the same charge for its mass.'],
  ['DNA of bacteria, in pieces of 300,000 base pairs', 'f', 'In a steady field all such long pieces move alike.'],
  ['STR fragments with four colours of dye', 'c', 'The instrument separates them to one base and reads each dye.'],
  ['Nitrate and perchlorate from an explosion', 'c', 'Small ions separate in a few minutes from nanolitres of sample.'],
  ['A quick check that DNA is not degraded', 'a', 'Good DNA gives one high band, and broken DNA a smear.'],
  ['The separate chains of an antibody', 'p', 'Mercaptoethanol parts the chains, and the gel sorts them by mass.'],
  ['Whole chromosomes of yeast', 'f', 'Pieces of up to several million base pairs can be separated.'],
]);
