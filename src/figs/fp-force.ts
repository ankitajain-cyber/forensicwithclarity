import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['r', 'CRPF'], ['i', 'CISF'], ['n', 'NSG']], [
  ['A State asks for help before an election', 'r', 'Election duty and public order are its regular work.'],
  ['Passengers are screened at an airport', 'i', 'Airport security is a duty of the CISF.'],
  ['Hostages are held in a hotel by armed terrorists', 'n', 'It is trained for such exceptional situations.'],
  ['A riot spreads through a city', 'r', 'The Rapid Action Force is a unit of the CRPF.'],
  ['A refinery needs permanent guards', 'i', 'The force was formed to protect such undertakings.'],
  ['An aircraft is hijacked', 'n', 'Action against hijacking is a task of the NSG.'],
  ['A search for armed extremists in a forest', 'r', 'CoBRA is trained for jungle operations.'],
  ['A fire breaks out in a protected plant', 'i', 'The CISF has its own fire wing.'],
]);
