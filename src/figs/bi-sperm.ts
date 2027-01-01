import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['s', 'Semen is proved'], ['p', 'Semen without sperm'], ['n', 'Not proved']], [
  ['Two whole sperm are seen after the Christmas tree stain.', 's', 'One sperm, identified with certainty, is enough.'],
  ['Acid phosphatase is positive in 10 seconds. No sperm. The PSA card shows a line.', 'p', 'The pattern fits a man after vasectomy, or one without sperm.'],
  ['Acid phosphatase turns faintly purple after 3 minutes. Nothing else is found.', 'n', 'A slow, weak reaction may come from vaginal fluid.'],
  ['The stain glows under ultraviolet light.', 'n', 'Detergent, urine and saliva also glow. The light shows only where to test.'],
  ['Red oval heads are seen, without tails.', 's', 'Tails often break in a dry stain. Heads recognised with certainty are accepted.'],
  ['Dark brown crystals form with iodine solution.', 'n', 'The Florence test detects choline, which occurs elsewhere. It is presumptive.'],
  ['No sperm are seen. The card for semenogelin is positive.', 'p', 'Semenogelin comes from the seminal vesicles and is quite specific.'],
]);
