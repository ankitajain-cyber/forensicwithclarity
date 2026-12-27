import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['k', 'Keep'], ['c', 'Correct it']], [
  ['The operator states the case number, date and place at the start.', 'k', 'The recording identifies itself.'],
  ['The camera is switched off for four minutes without a word.', 'c', 'State the reason and the time of every break.'],
  ['An officer is heard to say: it must be the brother.', 'c', 'An opinion on the recording may be heard in court.'],
  ['The view moves slowly from the gate to the room.', 'k', 'It goes from the outside to the inside.'],
  ['The dull first two minutes are cut from the original file.', 'c', 'The original is never edited. Work on a copy.'],
  ['The camera rests on the weapon for eight seconds.', 'k', 'A steady view gives a clear frame.'],
  ['The sound is switched off during a search under section 105.', 'c', 'The section asks for an audio-video recording.'],
  ['The hash value is written down after the recording.', 'k', 'It allows a later change to be detected.'],
]);
