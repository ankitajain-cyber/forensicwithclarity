import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['blow', 'Blunt blow'], ['shot', 'Bullet'], ['heat', 'Heat']], [
  ['A small, regular hole that is wider on the inner face', 'shot', 'The cone widens on the exit side, so the shot came from outside.'],
  ['Long, curved cracks with smooth edges and no centre', 'heat', 'There is no point of impact, and the 3R rule cannot be used.'],
  ['A large irregular hole with many radial and concentric cracks', 'blow', 'The rib marks near the centre may show the side of the blow.'],
  ['An elongated hole with a lopsided crater', 'shot', 'The bullet struck the pane at an angle.'],
  ['Thick glass with a feathered pattern of cracks', 'heat', 'Local heating of thick glass can look like this.'],
]);
