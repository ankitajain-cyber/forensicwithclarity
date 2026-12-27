import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['p', 'Primary'], ['s', 'Secondary']], [
  ['The flat in which the victim was strangled', 'p', 'The offence was committed there.'],
  ['The well into which the weapon was thrown', 's', 'It is connected with the offence, but the act took place elsewhere.'],
  ['The van that carried the body', 's', 'It is a conveyance, and a secondary scene.'],
  ['The bank counter where the robbery took place', 'p', 'The main act took place there.'],
  ['The house where the stolen cash was hidden', 's', 'Evidence is found there after the offence.'],
  ['The car in which the driver was shot', 'p', 'A vehicle is a primary scene when the act takes place inside it.'],
  ['The dustbin that held a bloodstained shirt', 's', 'It links the offender with the primary scene.'],
]);
