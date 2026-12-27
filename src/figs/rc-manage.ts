import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['i', 'Information'], ['m', 'Manpower'], ['t', 'Technology'], ['l', 'Logistics']], [
  ['The torch batteries are flat at 2 a.m.', 'l', 'Supplies are checked before the call.'],
  ['The search team was not told of the tap that a witness mentioned', 'i', 'A finding that is not passed on is lost.'],
  ['Two officers both believed that the other was keeping the log', 'm', 'Each duty needs one named person.'],
  ['The only sample was used up in a presumptive test', 't', 'The method must suit the amount of the sample.'],
  ['No vehicle was available to carry the exhibits', 'l', 'Transport is part of supply.'],
  ['A newspaper printed a detail that only the offender could know', 'i', 'The release of information is controlled.'],
  ['The same searchers worked for fourteen hours without relief', 'm', 'Tired people miss evidence.'],
  ['The alternate light source was used without the correct filter', 't', 'An operator must know the instrument and its limits.'],
]);
