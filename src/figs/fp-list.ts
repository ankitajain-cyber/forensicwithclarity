import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['s', 'State List'], ['u', 'Union List'], ['c', 'Concurrent List']], [
  ['Railway and village police', 's', 'Entry 2 of the State List includes them.'],
  ['Public order', 's', 'Entry 1 of the State List.'],
  ['Criminal procedure', 'c', 'Entry 2 of the Concurrent List. The BNSS is made under it.'],
  ['Central forces sent to help a State', 'u', 'Entry 2A, added in 1976.'],
  ['Criminal law', 'c', 'Entry 1 of the Concurrent List. The BNS is made under it.'],
  ['Central agencies that train police officers', 'u', 'Entry 65 of the Union List.'],
  ['Police of one State acting in another, with consent', 'u', 'Entry 80 of the Union List.'],
  ['Preventive detention for public order', 'c', 'Entry 3 of the Concurrent List.'],
]);
