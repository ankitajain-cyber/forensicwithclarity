import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['ei', 'EI with GC'], ['esi', 'ESI with LC'], ['appi', 'APPI'], ['maldi', 'MALDI-TOF']], [
  ['A petrol residue extracted from fire debris', 'ei', 'It is volatile and stable to heat, and the spectrum can be searched in a library.'],
  ['A polar drug metabolite in urine', 'esi', 'It is already in solution and does not vaporise easily.'],
  ['A solid protein sample, mixed with sinapinic acid', 'maldi', 'Sinapinic acid is a common matrix for proteins.'],
  ['A heavy non-polar hydrocarbon with no acidic or basic site', 'appi', 'Light can ionise it, although it will not readily accept a proton.'],
  ['A small volatile drug, for which a library match is wanted', 'ei', 'The large libraries hold spectra recorded at 70 eV.'],
  ['A protein in solution that should carry many charges', 'esi', 'Multiple charging brings a large molecule within the range of the analyser.'],
  ['A synthetic polymer, dried on a metal plate', 'maldi', 'MALDI gives mainly singly charged ions, which keeps the spectrum simple.'],
]);
