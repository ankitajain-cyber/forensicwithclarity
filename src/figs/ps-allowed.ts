import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Proper'], ['n', 'Improper']], [
  ['Showing the suspect a CCTV image that contradicts the alibi', 'y', 'True evidence may be put to the suspect.'],
  ['Offering release tonight in return for a confession', 'n', 'It is an inducement. Section 22 of the BSA makes the confession irrelevant.'],
  ['Keeping the suspect awake for two nights', 'n', 'Loss of sleep is ill-treatment, and the answers cannot be trusted.'],
  ['Asking for the whole account before pointing out errors', 'y', 'A complete account gives more points to check.'],
  ['Mentioning where the weapon was found', 'n', 'The value of a fact known only to the offender is lost.'],
  ['Letting the suspect meet a lawyer', 'y', 'Section 38 of the BNSS gives this right.'],
  ['Saying that the family will be arrested', 'n', 'It is a threat.'],
  ['Recording the session on audio and video', 'y', 'It protects both the suspect and the officer.'],
]);
