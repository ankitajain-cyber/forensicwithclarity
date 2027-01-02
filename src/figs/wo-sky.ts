import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['h', 'House current'], ['v', 'High voltage'], ['l', 'Lightning']], [
  ['A small pale crater on the finger, with a raised edge.', 'h', 'This is a Joule burn, at a point of firm contact.'],
  ['Red, fern-like branches on the back, gone the next day.', 'l', 'These are filigree burns, or Lichtenberg figures.'],
  ['Many small burns close together, like the skin of a crocodile.', 'v', 'Flashes jumped the gap from a line to the body.'],
  ['The steel key in the pocket has become a magnet.', 'l', 'Only the great current of a flash does this.'],
  ['A person in a bath, a faulty heater, and no mark at all.', 'h', 'Wet skin has low resistance, so no burn forms.'],
  ['Several cattle dead under one tree, without wounds.', 'l', 'The current spread through the ground from leg to leg.'],
  ['Deep charring of the arm of a person who worked near a transmission line.', 'v', 'At thousands of volts the heat destroys the tissue.'],
]);
