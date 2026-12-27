import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [["p", "Physical evidence"], ["t", "Testimonial evidence"]], [
  ["A neighbour states that she heard two shots.", "t", "It is the account of a person, and is tested by cross-examination."],
  ["Two cartridge cases lie beside the door.", "p", "They can be collected, examined and compared with a weapon."],
  ["A shoeprint in wet cement, too large to remove.", "p", "An impression is physical evidence even when only its photograph or cast is taken away."],
  ["A doctor explains to the court how a wound was caused.", "t", "The opinion is spoken by a witness. The wound itself is the physical evidence."],
  ["Pollen on the sole of a shoe.", "p", "Size does not matter. A grain of pollen can link the shoe with a place."],
  ["A driver says that the light was green.", "t", "It is a statement, and may be affected by memory or interest."],
  ["A recording taken from the shop camera.", "p", "The recording can be collected and examined. In law, an electronic record is treated as a document."],
]);
