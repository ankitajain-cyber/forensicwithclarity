import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [["c", "Class"], ["i", "Individual"]], [
  ["The bullet has six grooves with a right-hand twist.", "c", "Every barrel of that design leaves the same number and direction."],
  ["A stone is wedged in the third bar of the sole.", "i", "It arrived there by chance."],
  ["The tyre is 165 mm wide.", "c", "Thousands of tyres share the width."],
  ["Fine striations on two bullets agree when seen side by side.", "i", "They result from the irregular surface of one barrel."],
  ["The fingerprint is a whorl.", "c", "The general pattern is shared by many people."],
  ["A ridge ends beside a bifurcation, and an island lies below.", "i", "The kind, position and relation of ridge details are used to identify a person."],
  ["The glass is green, and 4 mm thick.", "c", "Every pane of that type would agree."],
  ["Two pieces of a headlamp fit along the whole broken edge.", "i", "A physical match shows that they were one object."],
]);
