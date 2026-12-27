import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['s', 'Supports a set fire'], ['n', 'Proves nothing by itself']], [
  ['The laboratory finds petrol in the carpet of a bedroom', 's', 'An ignitable liquid is present where none belongs, and it is shown by analysis.'],
  ['The window glass is covered with fine cracks', 'n', 'Crazing follows sudden cooling by water.'],
  ['Fires began in two rooms with no connection between them', 's', 'Separate origins need separate ignition, once spread by the fire itself is ruled out.'],
  ['The concrete floor is chipped and pitted', 'n', 'Moisture and expansion also cause spalling.'],
  ['The char on a beam has large shiny blisters', 'n', 'The look of the char does not show the fuel.'],
  ['A timer and wire lie at the place of origin', 's', 'Remains of a device at the origin are strong evidence.'],
  ['An irregular burn covers the floor by the door', 'n', 'Flashover and air at the door can produce it.'],
  ['No accidental cause has been found', 'n', 'The proper conclusion is undetermined.'],
]);
