import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['sem', 'SEM-EDS'], ['xrf', 'XRF'], ['icp', 'ICP-OES'], ['la', 'LA-ICP-MS']], [
  ['Measure many trace elements in a tiny fragment that must be preserved', 'la', 'The laser removes only a minute amount of glass.'],
  ['View a very small particle at high magnification and find its major elements', 'sem', 'It gives an image and a semi-quantitative analysis together.'],
  ['Check strontium and zirconium quickly without damaging the fragment', 'xrf', 'XRF is non-destructive and detects these elements better than SEM-EDS.'],
  ['Read the light given off by a dissolved sample in a plasma', 'icp', 'OES stands for optical emission spectrometry.'],
]);
