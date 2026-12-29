import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['d', 'Dehydration'], ['u', 'Uraemia'], ['l', 'Low salt'], ['x', 'Decomposition']], [
  ['Sodium 168, chloride 142, urea nitrogen 70 mg/dL', 'd', 'Sodium and chloride are both high, and urea is moderately raised.'],
  ['Sodium 142, chloride 118, urea nitrogen 190 mg/dL', 'u', 'Urea is very high while sodium and chloride are near normal. The kidneys had failed.'],
  ['Sodium 124, chloride 98, potassium 9', 'l', 'Sodium is low, and the potassium below 15 shows that the eye has not decomposed.'],
  ['Sodium 121, chloride 95, potassium 26', 'x', 'The potassium is above 20, so the low sodium is a change after death.'],
  ['Sodium 161, chloride 139, urea nitrogen 55 mg/dL', 'd', 'All three are raised together.'],
  ['Sodium 128, chloride 101, potassium 11', 'l', 'The low salt was present before death.'],
  ['Sodium 118, chloride 90, potassium 31', 'x', 'Potassium above 20 means that the other figures can no longer be used.'],
  ['Sodium 146, chloride 121, urea nitrogen 165 mg/dL', 'u', 'Only the urea is far above normal.'],
]);
