import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['g', 'Grievous'], ['s', 'Simple hurt']], [
  ['One tooth is broken by a blow.', 'g', 'Fracture of a bone or tooth is named in Section 116.'],
  ['A bruise 8 cm long on the thigh.', 's', 'It is large, but it falls under none of the eight kinds.'],
  ['The hearing of one ear is lost for good.', 'g', 'Loss of the hearing of either ear is enough.'],
  ['A scar that permanently disfigures the cheek.', 'g', 'Permanent disfiguration of the head or face is the sixth kind.'],
  ['Severe pain that keeps a person from work for 16 days.', 'g', 'The period in the BNS is fifteen days.'],
  ['A cut on the arm that heals in five days.', 's', 'There is no lasting harm and no danger to life.'],
  ['A shoulder is dislocated.', 'g', 'Dislocation stands beside fracture in the seventh kind.'],
  ['Scratches on the forearm.', 's', 'Bodily pain without more is hurt, under Section 114.'],
]);
