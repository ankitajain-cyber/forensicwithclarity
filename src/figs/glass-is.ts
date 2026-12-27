import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Glass'], ['n', 'Not glass']], [
  ['A clear particle is dented by the point of a needle', 'n', 'Glass does not deform. This is probably plastic.'],
  ['A particle stays dark between crossed polars at every angle', 'y', 'It is isotropic, as unstrained glass is. Other tests should still be done.'],
  ['A particle has curved, shell-like broken surfaces and a sharp edge', 'y', 'This is conchoidal fracture.'],
  ['A particle softens and dissolves in an organic solvent', 'n', 'Some plastics dissolve. Glass does not.'],
  ['A particle flashes bright colours between crossed polars, and it breaks along flat planes', 'n', 'Both signs point to a crystal.'],
]);
