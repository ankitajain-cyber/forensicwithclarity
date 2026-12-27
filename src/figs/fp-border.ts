import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['b', 'BSF'], ['i', 'ITBP'], ['a', 'Assam Rifles'], ['s', 'SSB']], [
  ['The border with Bangladesh', 'b', 'The BSF guards the borders with Pakistan and Bangladesh.'],
  ['A high post on the border with China', 'i', 'The ITBP is trained for high altitude.'],
  ['The border with Myanmar', 'a', 'The Assam Rifles has guarded it since 2002.'],
  ['The open border with Nepal', 's', 'The SSB guards the borders with Nepal and Bhutan.'],
  ['Operational control lies with the Army', 'a', 'Its administration is with the Ministry of Home Affairs.'],
  ['K. F. Rustamji was the first chief', 'b', 'The force was raised on 1 December 1965.'],
  ['Raised during the war of 1962', 'i', 'It was raised on 24 October 1962.'],
  ['Traces its origin to the Cachar Levy', 'a', 'The Levy was raised in 1835.'],
  ['Began as the Special Service Bureau', 's', 'It was formed in 1963.'],
]);
