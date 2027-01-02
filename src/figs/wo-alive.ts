import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['a', 'Ante-mortem'], ['p', 'Post-mortem'], ['n', 'Cannot be said']], [
  ['Blood in the edges cannot be washed away.', 'a', 'It was driven into the tissue while the heart was beating.'],
  ['The edges lie close together and are not stained.', 'p', 'There was no bleeding and no pull of living tissue.'],
  ['A graze over the hip is yellow and like parchment.', 'p', 'It was made after death, often when the body was moved.'],
  ['Neutrophils fill the edge of the wound.', 'a', 'They need some hours of life to gather.'],
  ['A broken bone with sharp edges and the same colour throughout, in a skeleton.', 'n', 'It is perimortem: just before or just after death.'],
  ['The broken end of a rib is rounded, with new bone.', 'a', 'Healing takes at least a week or more.'],
  ['The ear is nibbled at the edge, and there is no blood in the tissue.', 'p', 'This is the work of animals after death.'],
  ['A fresh break in an old bone is paler than the surface around it.', 'p', 'The dry bone broke recently, perhaps during digging.'],
]);
