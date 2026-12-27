import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['s', 'The station'], ['h', 'Their residence']], [
  ['A man of 35 who saw the accident', 's', 'No exception applies to him.'],
  ['A woman of 28 who works in the bank', 'h', 'The proviso covers every woman.'],
  ['A boy of 13 who found the bag', 'h', 'He is under fifteen.'],
  ['A man of 62 who runs the shop', 'h', 'He is above sixty. The CrPC had fixed the age at sixty-five.'],
  ['A man of 58 in good health', 's', 'He has not reached the age limit.'],
  ['A man of 40 with an acute illness', 'h', 'Acute illness was added by the BNSS.'],
  ['A man of 30 with a physical disability', 'h', 'The proviso covers mental and physical disability.'],
  ['A youth of 17 who took a photograph', 's', 'The limit for this section is fifteen. Other care for a minor still applies.'],
]);
