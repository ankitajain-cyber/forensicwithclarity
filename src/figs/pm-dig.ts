import { order } from '../lib/games';
export default (el: HTMLElement) => order(el, [
  ['Obtain the Magistrate’s written order', 'The police have no power to do this on their own.'],
  ['Identify the grave', 'The cemetery record and a person who attended the burial confirm it.'],
  ['Screen and photograph the site', 'The public is kept out, and the undisturbed ground is recorded.'],
  ['Remove the soil and expose the coffin or body', 'Depth and condition are noted.'],
  ['Lift and identify the body', 'Relatives identify it, and the clothing is described.'],
  ['Collect soil and control samples', 'About 500 g from above, below and each side, and more from a distance.'],
  ['Perform the autopsy', 'Viscera, hair, nails and bone are kept for analysis.'],
]);
