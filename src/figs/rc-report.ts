import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['o', 'Observation'], ['c', 'Conclusion'], ['x', 'Leave it out']], [
  ['Two parallel dark marks, 36 m long, end at a gouge.', 'o', 'It is a fact that anyone could measure.'],
  ['The car was travelling at 77 km/h or more when its wheels locked.', 'c', 'It is reached by calculation from the marks.'],
  ['The driver was a careless person.', 'x', 'Character is not a matter for the report.'],
  ['The glass fragments lie inside the room, up to 2 m from the window.', 'o', 'Position and distance are observations.'],
  ['The pattern is consistent with a blow struck about 0.9 m above the floor.', 'c', 'It interprets the stains, in measured words.'],
  ['The accused intended to kill.', 'x', 'Intention is for the court to decide.'],
  ['The order of the second and third shots cannot be determined.', 'c', 'A stated limit is a proper conclusion.'],
  ['The seal on exhibit 7 was intact when received.', 'o', 'The condition of an exhibit is recorded as a fact.'],
]);
