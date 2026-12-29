import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['c', 'Clinical'], ['m', 'Medico-legal'], ['b', 'Both']], [
  ['The next of kin must agree before it is performed.', 'c', 'The police or a Magistrate orders a medico-legal autopsy, and no consent is needed.'],
  ['It may be limited to a single organ.', 'c', 'A medico-legal autopsy is always complete.'],
  ['It is performed on the written request of the investigating officer.', 'm', 'The request is made during an inquest under Section 194 BNSS.'],
  ['The body may be that of an unknown person.', 'm', 'Identity then has to be established during the examination.'],
  ['Clothing is examined for cuts and stains.', 'm', 'Clothing is evidence, and is compared with the wounds.'],
  ['The cause of death is one of its aims.', 'b', 'Both seek the cause. The purpose for which it is sought differs.'],
  ['The doctor may be cross-examined on the report.', 'm', 'The report is evidence and may be proved in court.'],
  ['Its main aim is to study the effect of treatment.', 'c', 'This serves medicine and not the court.'],
]);
