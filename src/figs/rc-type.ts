import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['r', 'Reconstruction'], ['e', 'Re-enactment'], ['c', 'Re-creation'], ['p', 'Profiling']], [
  ['The accused shows with a dummy how the fall is said to have happened', 'e', 'It shows only that the account is possible.'],
  ['The order of three shots is worked out from the cracks in a window', 'r', 'An event is established from physical evidence.'],
  ['Furniture is put back in place with the help of the photographs', 'c', 'A place is restored, and nothing is explained yet.'],
  ['The age and habits of an unknown offender are inferred', 'p', 'It concerns the person, and not the events.'],
  ['The speed of a lorry is estimated from its skid marks', 'r', 'A pattern gives a fact about the event.'],
  ['Officers walk the route described by a witness and time it', 'e', 'The account is acted out and tested.'],
  ['The height of a wound at the time of the blow is found from spatter', 'r', 'Position is established from stains.'],
]);
