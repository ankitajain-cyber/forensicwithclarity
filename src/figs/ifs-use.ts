import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['l', 'Linked'], ['x', 'Excluded'], ['r', 'Reconstructed'], ['s', 'Tested a statement']], [
  ['The DNA on the glove does not match the person in custody.', 'x', 'The result favours the person in custody and turns the inquiry elsewhere.'],
  ['Paint on the bicycle corresponds with the damaged door of the car.', 'l', 'The bicycle and the car are connected.'],
  ['The cracks show that the third shot was fired after the first two.', 'r', 'The order of events has been worked out.'],
  ['A witness says the lamp was off. The melted filament shows that it was on.', 's', 'The physical evidence contradicts the account.'],
  ['Soil in the shoe corresponds with the flower bed below the window.', 'l', 'The shoe is associated with the place.'],
  ['The questioned signature was not written by the accused clerk.', 'x', 'One possible writer has been removed.'],
  ['The angles of the bloodstains place the victim near the floor when struck.', 'r', 'Position is part of the account of events.'],
]);
