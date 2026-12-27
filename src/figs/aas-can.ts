import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Suitable'], ['n', 'Not suitable']], [
  ['How much lead is there in this sample of drinking water?', 'y', 'It is one known metal in a liquid.'],
  ['Which unknown elements are present in this powder?', 'n', 'AAS looks for one chosen element at a time, so it is inefficient for an unknown.'],
  ['Was the arsenic in this tissue organic or inorganic?', 'n', 'AAS gives the total element. The forms must be separated first.'],
  ['Is the zinc in fifty similar samples above the limit?', 'y', 'A few known elements in many samples is the best use of AAS.'],
  ['Is this tablet paracetamol?', 'n', 'Paracetamol is an organic compound and contains no metal.'],
  ['How much calcium is there in this serum?', 'y', 'Calcium, magnesium, sodium and potassium in serum are common determinations.'],
]);
