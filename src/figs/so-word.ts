import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Consent'], ['n', 'Not consent']], [
  ['She did not resist, and said nothing.', 'n', 'Absence of physical resistance is not by itself consent.'],
  ['She agreed after he threatened to injure her brother.', 'n', 'Consent obtained through fear for a person in whom she is interested is not valid.'],
  ['She was seventeen and agreed.', 'n', 'Under eighteen, consent has no legal effect.'],
  ['An adult communicated a clear and voluntary agreement to the act.', 'y', 'This is the definition: unequivocal, voluntary and communicated.'],
  ['She agreed after her drink had been mixed with a sedative.', 'n', 'She could not understand the nature and consequences of what she agreed to.'],
  ['She agreed to one act, and was made to undergo another.', 'n', 'Consent relates to the specific sexual act.'],
  ['He knew that she had mistaken him for her husband.', 'n', 'The fourth circumstance covers this mistaken belief.'],
]);
