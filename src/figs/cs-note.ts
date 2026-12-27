import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['o', 'Observation'], ['c', 'Conclusion']], [
  ['Reddish brown stain, 4 cm wide, on the pillow', 'o', 'It states colour, size and place.'],
  ['Blood of the victim on the pillow', 'c', 'Only the laboratory can say this.'],
  ['The offender left in a hurry', 'c', 'It is an interpretation. Write the condition of the door and the drawers.'],
  ['White powder in a paper packet on the shelf', 'o', 'The substance has not been named.'],
  ['Smell of petrol near the staircase at 16:05', 'o', 'Smell is a proper observation, and the time is given.'],
  ['Gold chain on the floor', 'c', 'The metal has not been tested. Write: yellow metal chain.'],
  ['Ceiling fan running when the room was entered', 'o', 'It is a transient condition.'],
  ['Suicide note on the table', 'c', 'Write: handwritten paper on the table, beginning with the words that are seen.'],
]);
