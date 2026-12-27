import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Acceptable'], ['n', 'Breach of ethics']], [
  ['An officer asks for a stronger wording. The scientist keeps the original wording.', 'y', 'The scientist has not yielded to pressure.'],
  ['A report leaves out one test because its result favoured the accused.', 'n', 'The whole truth must be told, whichever side it helps.'],
  ['In court, the expert says, "I do not know. I did not test for that."', 'y', 'Stating the limits of the work is honest.'],
  ['A toxicologist gives an opinion on a signature because no document examiner is available.', 'n', 'An expert must stay within the field of training.'],
  ['The second examiner verifies a print without being told the first result.', 'y', 'Independent verification reduces bias.'],
  ['The examiner writes "negative" for a test that there was no time to perform.', 'n', 'This is dry-labbing, one of the gravest breaches.'],
  ['The scientist finds that the suspect is a cousin, and asks for the case to be given to someone else.', 'y', 'A conflict of interest has been declared.'],
  ['Photographs from a case are shown to friends, without names.', 'n', 'Case material is confidential even when names are removed.'],
]);
