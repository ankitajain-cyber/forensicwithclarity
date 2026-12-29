import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['y', 'Permitted'], ['n', 'Not permitted']], [
  ['A newspaper prints her initials, her village and the name of her school.', 'n', 'Any matter that may make the identity known is covered, not only the name.'],
  ['A law journal publishes the judgment of the Supreme Court.', 'y', 'Section 73 excludes judgments of the High Courts and the Supreme Court.'],
  ['She authorises a publisher in writing.', 'y', 'The victim may give written authorisation.'],
  ['A student presents the case in class with a photograph of her house.', 'n', 'The photograph can identify her.'],
  ['The investigating officer issues a written order in good faith, for the investigation.', 'y', 'Section 72(2) allows it.'],
  ['A brother of a deceased victim gives a television channel written permission.', 'n', 'The next of kin may authorise only the chairman or secretary of a recognised welfare institution.'],
  ['A laboratory teaches with the case number alone.', 'y', 'Nothing in it leads to the person.'],
]);
