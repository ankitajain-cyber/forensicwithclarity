import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [["t", "Transient"], ["c", "Conditional"], ["p", "Pattern"], ["x", "Transfer"], ["a", "Associative"]], [
  ["A smell of kerosene in the room", "t", "It will fade within a short time, so it is noted at once."],
  ["A ceiling fan found running", "c", "The state of an object, produced by an action."],
  ["Bloodstains spread across a wall", "p", "Their shape and distribution show how the blood travelled."],
  ["Red paint from a car on a cyclist's bag", "x", "Material has passed from one object to another by contact."],
  ["The suspect's railway ticket beside the body", "a", "The item links a person with the place."],
  ["A block of ice, half melted", "t", "It is changing while it is being watched."],
  ["A door bolted from the inside", "c", "It limits the possible ways of entry and exit."],
  ["Skid marks on the road", "p", "A pattern left by force and movement."],
  ["Wool fibres from the victim's shawl on the suspect's shirt", "x", "A classic case of transfer by contact."],
]);
