import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [["l", "Line"], ["g", "Grid"], ["z", "Zone"], ["s", "Spiral"], ["w", "Wheel"]], [
  ["Twenty constables must cover a long, level field quickly.", "l", "Side by side, they advance in parallel lanes."],
  ["A tiny cartridge case may lie in an open field, and time is not short.", "g", "The second pass, at a right angle, may show what the first has missed."],
  ["A house has five rooms.", "z", "Each room is a zone with one responsible searcher."],
  ["One officer is alone in a small, empty yard.", "s", "A single searcher can cover it by moving inwards."],
  ["A car has been recovered.", "z", "Outside, under, front, rear and boot are searched as separate zones."],
  ["A small circular area surrounds a crater, and several searchers start at the centre.", "w", "They move out along the rays, taking care of the gaps near the edge."],
]);
