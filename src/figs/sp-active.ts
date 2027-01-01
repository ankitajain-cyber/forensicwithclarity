import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['i', 'Infrared'], ['r', 'Raman'], ['b', 'Both']], [
  ['Stretch of N₂', 'r', 'The dipole stays zero, but the electron cloud changes in size.'],
  ['Symmetric stretch of CO₂', 'r', 'The two oxygens move outwards together, so no dipole appears.'],
  ['Asymmetric stretch of CO₂', 'i', 'One side shortens while the other lengthens, and a dipole appears.'],
  ['Bending of CO₂', 'i', 'Bending gives the straight molecule a dipole.'],
  ['Stretch of HCl', 'b', 'The dipole and the electron cloud both change. The molecule has no centre of symmetry.'],
  ['Symmetric stretch of water', 'b', 'Water is bent and has no centre of symmetry. Its Raman band is weak.'],
  ['Stretch of O₂', 'r', 'Both atoms are alike, so there is no dipole at any moment.'],
]);
