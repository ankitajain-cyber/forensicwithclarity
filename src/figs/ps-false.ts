import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['v', 'Voluntary'], ['c', 'Compliant'], ['i', 'Internalised']], [
  ['A father confesses to protect his son.', 'v', 'The police applied no pressure.'],
  ['After fourteen hours, a tired man signs so that he can go home.', 'c', 'He knows that the confession is false.'],
  ['A youth is told that he has forgotten the act, and begins to believe it.', 'i', 'He accepts the guilt as real.'],
  ['A stranger claims a famous murder in order to be noticed.', 'v', 'The wish for attention is a known reason.'],
  ['A woman admits theft after a promise of a lighter sentence.', 'c', 'She confesses to gain a benefit.'],
  ['Shown a false test result, a man says: I must have done it.', 'i', 'False evidence has changed what he believes.'],
]);
