import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['s', 'Ionisation source'], ['a', 'Mass analyser'], ['d', 'Detector']], [
  ['An electron is knocked out of a molecule', 's', 'Ions are formed in the source.'],
  ['Ions of different m/z take different paths', 'a', 'Separation by m/z is the function of the analyser.'],
  ['One ion gives rise to a cascade of electrons', 'd', 'This occurs in an electron multiplier.'],
  ['A repeller pushes positive ions towards the slits', 's', 'The repeller is part of the electron ionisation source.'],
  ['Heavy ions arrive later than light ones', 'a', 'This is the principle of time of flight.'],
  ['The arrival of ions becomes an electrical signal', 'd', 'The size of the signal shows the abundance.'],
  ['A reagent gas passes a proton to the sample', 's', 'This is chemical ionisation.'],
  ['Four rods carry direct and radiofrequency voltages', 'a', 'They form a quadrupole, which acts as a mass filter.'],
]);
