import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Correct'], ['p', 'Prosecutor’s fallacy'], ['d', 'Defence fallacy'], ['o', 'Beyond the evidence']], [
  ['“The chance that an unrelated person, taken at random, has this profile is 1 in a million.”', 'y', 'This describes the evidence, and nothing more.'],
  ['“There is only 1 chance in a million that he is innocent.”', 'p', 'The chance of the evidence has been turned into the chance of innocence.'],
  ['“About 1,400 people in the country would match, so the evidence is worthless.”', 'd', 'It ignores everything else that points to this person.'],
  ['“His DNA is on the knife, so he used it.”', 'o', 'DNA shows the source. It does not show how or when it arrived.'],
  ['“The profile is at least a million times more likely if the blood is his than if it came from an unrelated person.”', 'y', 'This is a likelihood ratio, properly stated.'],
  ['“It is a million to one that someone else left this blood.”', 'p', 'The figure is not the chance that another person left the stain.'],
  ['“She is excluded, because her profile differs at several loci.”', 'y', 'A true difference that cannot be explained excludes the person.'],
]);
