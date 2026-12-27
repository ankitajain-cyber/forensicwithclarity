import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'May be proved'], ['n', 'Open to objection']], [
  ['The officer’s own measurement from the wall to the stain', 'y', 'The officer saw and measured it.'],
  ['A cross on the plan, where a witness said the accused stood', 'n', 'It is a statement to the police, as held in Tori Singh.'],
  ['A copied video file without a certificate', 'n', 'Section 63 of the BSA requires the certificate for a copy.'],
  ['A photograph that its photographer explains in court', 'y', 'The witness states that it is a fair and accurate view.'],
  ['An image in which a distracting object was removed', 'n', 'The content has been changed.'],
  ['A copy made brighter, with the original file and a note of the change', 'y', 'The change is general, recorded, and open to checking.'],
  ['The memory card itself, produced and proved by its owner', 'y', 'In Arjun Panditrao, the original device did not need the certificate.'],
]);
