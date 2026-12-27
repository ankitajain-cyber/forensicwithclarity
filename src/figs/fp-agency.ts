import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['c', 'CBI'], ['i', 'IB'], ['r', 'RAW'], ['x', 'None of these']], [
  ['A Union officer is accused of taking a bribe', 'c', 'Anti-corruption cases are its first field of work.'],
  ['Developments in a foreign country affect the security of India', 'r', 'External intelligence is the work of the RAW.'],
  ['Information is needed on a terrorist group inside India', 'i', 'Internal intelligence is the work of the IB.'],
  ['A request arrives through Interpol', 'c', 'The CBI is the contact point for Interpol in India.'],
  ['A High Court orders a central investigation', 'c', 'Consent of the State is not needed in that case.'],
  ['A burglary takes place in a village', 'x', 'It is investigated by the State police.'],
  ['Yearly figures of crime are published', 'x', 'This is the work of the NCRB.'],
  ['Placed under the Cabinet Secretariat', 'r', 'R. N. Kao was its first chief.'],
]);
