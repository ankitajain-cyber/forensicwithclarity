import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['p', 'Primary'], ['s', 'Secondary'], ['n', 'Not reliable']], [
  ['Fingerprints that match a passport record', 'p', 'One primary identifier can be enough, if nothing contradicts it.'],
  ['DNA compared with that of both parents', 'p', 'DNA is a primary identifier.'],
  ['Root fillings that match a dentist’s X-ray', 'p', 'Comparative dental analysis is a primary identifier.'],
  ['A tattoo described by a brother', 's', 'It supports identity. Another person may have the same design.'],
  ['A driving licence in the pocket', 's', 'Papers may belong to someone else.'],
  ['A relative who recognises the face', 'n', 'Injury, change after death and grief lead to mistakes.'],
  ['A wedding ring with initials', 's', 'Jewellery supports identity and does not prove it.'],
]);
