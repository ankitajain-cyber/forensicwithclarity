import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['s', 'State government'], ['u', 'Union government']], [
  ['The police of Kerala', 's', 'Police is a State subject.'],
  ['The police of Delhi', 'u', 'The Assembly of Delhi has no power over police.'],
  ['The police of Chandigarh', 'u', 'It is a Union Territory, though it is the capital of two States.'],
  ['The Government Railway Police in Bihar', 's', 'Railway police is included in Entry 2 of the State List.'],
  ['The Railway Protection Force', 'u', 'It is under the Ministry of Railways.'],
  ['The police of Lakshadweep', 'u', 'It is a Union Territory.'],
  ['The police of Goa', 's', 'Goa is a State, although its IPS officers belong to the AGMUT cadre.'],
  ['The police of Ladakh', 'u', 'It has been a Union Territory since 2019.'],
]);
