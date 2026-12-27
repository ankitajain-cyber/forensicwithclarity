import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['p', 'Police science'], ['c', 'Criminology'], ['m', 'Criminalistics'], ['n', 'Penology']], [
  ['Which patrol timing reduces burglary?', 'p', 'It concerns a method of police work.'],
  ['Why is theft more common in some areas?', 'c', 'It concerns the causes of crime.'],
  ['Were both notes written with the same ink?', 'm', 'It concerns physical evidence.'],
  ['Does a prison sentence reduce later offending?', 'n', 'It concerns the effect of punishment.'],
  ['How should a control room allot its vehicles?', 'p', 'It concerns police administration.'],
  ['How does society react to young offenders?', 'c', 'It concerns crime and society.'],
  ['Did this tool make this mark?', 'm', 'It is a comparison of marks.'],
  ['How should an open prison be run?', 'n', 'It concerns the management of prisons.'],
]);
