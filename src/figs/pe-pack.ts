import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [["p", "Paper"], ["a", "Airtight can"], ["r", "Rigid box"], ["f", "Folded paper in an envelope"]], [
  ["A bloodstained shirt, after air-drying", "p", "Paper lets the remaining moisture escape and protects the DNA."],
  ["Burnt carpet that smells of petrol", "a", "The vapour would escape through paper or ordinary plastic."],
  ["A kitchen knife", "r", "The point and edge are covered, and the marks do not rub."],
  ["Three loose hairs", "f", "Small items are lost through the seams of an envelope alone."],
  ["A fired bullet, softly wrapped", "r", "The fine striations must not be scratched."],
  ["Flakes of paint", "f", "The fold holds the flakes, and the envelope carries the label."],
  ["Two shoes with dry stains", "p", "Each shoe is packed separately in its own bag."],
]);
