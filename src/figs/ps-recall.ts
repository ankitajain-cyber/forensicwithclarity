import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['c', 'Reinstate the context'], ['e', 'Report everything'], ['o', 'Change the order'], ['p', 'Change the perspective']], [
  ['Think of the moment you entered. What could you hear and smell?', 'c', 'The setting is used as a cue.'],
  ['Begin with the ambulance, and take me back step by step.', 'o', 'The account is given in reverse.'],
  ['Mention even the things that seem to have no importance.', 'e', 'Small details may lead to larger ones.'],
  ['What would the person at the ticket window have seen?', 'p', 'The scene is recalled from another position.'],
  ['How were you feeling just before the lights went out?', 'c', 'The emotional state is part of the context.'],
  ['What happened just before that? And before that?', 'o', 'The witness moves backwards through the event.'],
  ['Do not leave anything out, even if you are only partly sure. Tell me which parts are uncertain.', 'e', 'Partial details are also reported, and marked as such.'],
]);
