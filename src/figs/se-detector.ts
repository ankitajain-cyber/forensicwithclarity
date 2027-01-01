import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['f', 'FID'], ['e', 'ECD'], ['n', 'NPD'], ['t', 'TCD']], [
  ['Petrol in fire debris', 'f', 'Hydrocarbons burn in the flame and give ions.'],
  ['DDT, which carries five chlorine atoms', 'e', 'Halogens capture electrons. The detector finds picograms.'],
  ['Parathion, which contains phosphorus', 'n', 'The detector answers to nitrogen and phosphorus.'],
  ['Nitrogen and carbon dioxide in a gas cylinder', 't', 'Neither burns. This universal detector compares how well gases carry heat.'],
  ['Ethanol in the headspace of blood', 'f', 'Ethanol burns well. Water gives almost no signal.'],
  ['Amphetamine at a low level', 'n', 'The molecule contains nitrogen, so the background is small.'],
  ['Endosulfan in viscera', 'e', 'It contains six atoms of chlorine.'],
  ['Any gas, without destroying it', 't', 'The sample passes through the cell unchanged.'],
]);
