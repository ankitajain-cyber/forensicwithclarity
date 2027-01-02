import { pairs } from '../lib/games';
export default (el: HTMLElement) => pairs(el, [['Hypoxic', 'Air does not reach the lungs, as in choking'], ['Anaemic', 'Carbon monoxide holds the haemoglobin'], ['Stagnant', 'The heart fails to move the blood'], ['Histotoxic', 'Cyanide stops the cell from using oxygen']], 'Select a type of hypoxia, then its example.');
