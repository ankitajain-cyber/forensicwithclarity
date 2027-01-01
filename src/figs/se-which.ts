import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['d', 'Distillation'], ['s', 'Sublimation'], ['c', 'Crystallisation'], ['e', 'Solvent extraction']], [
  ['Iodine mixed with sand', 's', 'Iodine turns to vapour on gentle heating, and the sand does not.'],
  ['A drug dissolved in urine', 'e', 'The pH is adjusted, and an organic solvent takes up the drug.'],
  ['Petrol and kerosene in one can', 'd', 'Both are liquids with different ranges of boiling point.'],
  ['A crude solid with a little impurity', 'c', 'It is dissolved in hot solvent. Crystals form on cooling, and the impurity stays behind.'],
  ['Camphor mixed with common salt', 's', 'Camphor sublimes and can be collected on a cold surface.'],
  ['Alcohol in a sample of viscera', 'd', 'Alcohol is volatile and passes over with steam.'],
  ['Caffeine in an infusion of tea', 'e', 'Caffeine passes from the water into dichloromethane.'],
  ['Alum from a hot saturated solution', 'c', 'Less alum dissolves in cold water, so crystals appear.'],
]);
