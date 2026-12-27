import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['o', 'Open'], ['p', 'Probing'], ['c', 'Closed'], ['l', 'Leading'], ['m', 'Multiple']], [
  ['Tell me what you saw from the window.', 'o', 'The witness is free to give a full account.'],
  ['He was wearing a mask, wasn’t he?', 'l', 'The question supplies the answer.'],
  ['You said that he limped. Describe how he walked.', 'p', 'It follows a point that the witness has raised.'],
  ['Did you lock the door?', 'c', 'It can be answered with yes or no.'],
  ['Where were you, who was with you, and what did you hear?', 'm', 'Three questions are put at once.'],
  ['How loudly did the accused shout when he hit her?', 'l', 'It assumes both the shout and the blow.'],
  ['Describe the room as you found it.', 'o', 'The witness chooses what to report.'],
  ['You mentioned a smell. What was it like?', 'p', 'It takes up the words of the witness.'],
]);
