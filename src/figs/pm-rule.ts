import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Begin'], ['n', 'Do not begin']], [
  ['A constable arrives with the body, the requisition and the inquest report.', 'y', 'The papers are complete and the body can be identified by the constable.'],
  ['Relatives ask for a post-mortem, but no police papers exist.', 'n', 'A medico-legal autopsy needs a written order from the police or a Magistrate.'],
  ['The family refuses consent. The police have given a written requisition.', 'y', 'Consent of relatives is not needed for a medico-legal autopsy.'],
  ['A suspected homicide arrives at 8 pm. The officer asks for a report the same night.', 'n', 'Cases of homicide wait for daylight unless there is a law and order situation.'],
  ['A road accident victim is an organ donor. The hospital is equipped, and it is 9 pm.', 'y', 'Since 2021 such an examination may be done after sunset, and it is video recorded.'],
  ['The requisition names a man of 60. The body is that of a youth.', 'n', 'The body has not been identified as the one named in the papers.'],
  ['A Magistrate’s written order arrives for a person who died in custody.', 'y', 'The examination is video recorded.'],
  ['A police officer gives the order by telephone and promises the papers tomorrow.', 'n', 'The order must be in writing before the examination starts.'],
]);
