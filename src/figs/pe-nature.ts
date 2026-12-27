import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [["b", "Biological"], ["c", "Chemical"], ["p", "Physical"], ["d", "Digital"]], [
  ["Saliva on the rim of a cup", "b", "It may give a DNA profile."],
  ["Debris that smells of petrol", "c", "It is examined for petroleum products."],
  ["Layers of paint on a crowbar", "p", "The sequence of layers is compared under the microscope."],
  ["A memory card from a dashboard camera", "d", "The files are copied and their hash values are recorded."],
  ["Diatoms in bone marrow", "b", "They are microscopic algae, examined in suspected drowning."],
  ["White powder in a folded paper", "c", "The substance and its purity are determined."],
  ["A tool mark on a window frame", "p", "It is compared with test marks made by the suspected tool."],
]);
