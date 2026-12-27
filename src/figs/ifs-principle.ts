import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['i', 'Individuality'], ['x', 'Exchange'], ['p', 'Progressive change'], ['c', 'Comparison'], ['a', 'Analysis'], ['b', 'Probability'], ['f', 'Facts do not lie']], [
  ['A pistol recovered after ten years in a damp field no longer marks bullets as it once did.', 'p', 'Rust has altered the barrel. Everything changes with time.'],
  ['The court refuses a handwriting opinion because a Hindi note was compared with an English letter.', 'c', 'Only likes can be compared.'],
  ['Blood samples from two people were packed in one bag, and the results are rejected.', 'a', 'The analysis can be no better than the sample.'],
  ['Fibres from a car seat are found on a coat, and fibres from the coat on the seat.', 'x', 'The transfer took place in both directions.'],
  ['The report states that 1 unrelated person in 10,000 would show the same profile.', 'b', 'The weight of the finding is expressed as a chance.'],
  ['Two screwdrivers from the same batch leave different scratches on a lock.', 'i', 'Even mass-produced tools differ in fine detail.'],
  ['A witness says that the shot came from the roof. The path of the bullet shows that it came from the street.', 'f', 'The physical evidence corrects the testimony.'],
  ['A shoeprint must be photographed before the rain begins.', 'p', 'The scene alters with time, so prompt action is needed.'],
]);
