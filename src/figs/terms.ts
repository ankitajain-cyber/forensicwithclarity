import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['c', 'Cause'], ['d', 'Mode'], ['m', 'Manner'], ['x', 'Mechanism']], [
  ['Stab wound of the chest', 'c', 'It is the injury that produced death.'], ['Homicide', 'm', 'It describes the circumstances in which death occurred.'], ['Syncope', 'd', 'It states that the heart failed first.'], ['Toxaemia', 'x', 'It is the physiological derangement through which the cause proved fatal.'],
  ['Asphyxia', 'd', 'It states that the lungs failed first.'], ['Suicide', 'm', 'It describes the circumstances in which death occurred.'], ['Heart disease', 'c', 'It is the disease that produced death.'], ['Sepsis', 'x', 'It is the physiological derangement through which the cause proved fatal.'], ['Coma', 'd', 'It states that the brain failed first.'], ['Accident', 'm', 'It describes the circumstances in which death occurred.'],
]);
