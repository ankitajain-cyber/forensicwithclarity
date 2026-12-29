import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Proper'], ['n', 'Improper']], [
  ['Treating her injuries although she refuses the forensic examination.', 'y', 'Treatment is never conditional on the examination.'],
  ['Performing the two-finger test because the police form has a column for it.', 'n', 'The Supreme Court has held that a person who conducts it is guilty of misconduct.'],
  ['Writing “no rape, as no injury seen”.', 'n', 'Whether rape occurred is for the court, and absence of injury proves nothing.'],
  ['Recording the exact time at which the examination began and ended.', 'y', 'Section 184 requires it.'],
  ['Packing the swabs in a sealed plastic bag while they are still wet.', 'n', 'Moisture lets bacteria destroy DNA. Swabs are air-dried first.'],
  ['Refusing the examination because five days have passed.', 'n', 'Injuries, clothing and some DNA may remain, and she still needs care.'],
  ['Collecting urine at once when a sedative is suspected.', 'y', 'Many sedatives disappear within 72 hours.'],
  ['Noting that she was “habituated”.', 'n', 'Past sexual history is irrelevant.'],
]);
