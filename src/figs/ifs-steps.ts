import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['r', 'Recognition'], ['i', 'Identification'], ['n', 'Individualisation'], ['e', 'Evaluation']], [
  ['At a burgled house, an officer notices a smear of red paint on the window frame that does not belong there.', 'r', 'The item has been noticed as relevant. Nothing is known about it yet.'],
  ['The laboratory reports that the red smear is an oil-based household paint.', 'i', 'The report says what the substance is, and not where it came from.'],
  ['A torn strip of tape from the scene fits the end of the roll found with a suspect.', 'n', 'A physical fit connects the strip with one particular roll.'],
  ['The examiner considers how the tape could have reached the scene, and what that means in this case.', 'e', 'The weight and meaning of the finding are now being considered.'],
  ['White powder in a sealed packet is shown to be cocaine.', 'i', 'The substance has been named.'],
  ['The shoeprint has the same cuts and wear as the left shoe of the suspect.', 'n', 'Random damage points to one shoe and not only to a make.'],
]);
