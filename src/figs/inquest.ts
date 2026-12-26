import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['p', 'Police'], ['m', 'Magistrate'], ['c', 'Coroner'], ['e', 'Medical examiner']], [
  ['A man is found hanging at home in Delhi. A neighbour informs the police station.', 'p', 'The officer in charge informs the Executive Magistrate and holds the inquest under Section 194 BNSS.'],
  ['A woman dies in circumstances that suggest a dowry death.', 'm', 'Dowry death falls to a Magistrate under Section 196 BNSS.'],
  ['A person dies in police custody during interrogation.', 'm', 'A death in custody is inquired into by a Magistrate.'],
  ['A bystander is killed when the police open fire.', 'm', 'Death resulting from police firing requires a Magistrate’s inquest.'],
  ['A body already buried has to be exhumed.', 'm', 'Exhumation is among the situations in which a Magistrate’s inquest is held.'],
  ['A patient dies in a psychiatric hospital in India.', 'm', 'This is a further situation in which a Magistrate’s inquest is held.'],
  ['A sudden, unexplained death occurs in the United Kingdom.', 'c', 'The United Kingdom uses the coroner’s system.'],
  ['A medical expert visits the scene and also performs the autopsy, in the USA.', 'e', 'This describes the medical examiner’s system.'],
]);
