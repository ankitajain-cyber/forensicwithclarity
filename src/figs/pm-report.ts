import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['f', 'Examination'], ['o', 'Opinion'], ['n', 'Leave it out']], [
  ['Stab wound, 3 cm × 1 cm, on the left side of the chest, 4 cm from the midline.', 'f', 'A measurement that anyone present could verify is a finding.'],
  ['Death was due to haemorrhagic shock.', 'o', 'It is an inference drawn from the findings.'],
  ['The accused must have stood behind the deceased.', 'n', 'Naming the accused goes beyond what a body can show.'],
  ['Rigor mortis was present in all four limbs.', 'f', 'It is an observation.'],
  ['The time since death was between 12 and 24 hours.', 'o', 'It is inferred from rigor, lividity and temperature.'],
  ['The liver weighed 1,450 g.', 'f', 'A weight is a finding.'],
  ['The deceased was a bad character, according to the neighbours.', 'n', 'Gossip has no place in a medical report.'],
  ['Opinion reserved pending chemical analysis.', 'o', 'It is a proper form of opinion when a result is awaited.'],
  ['The wound was sufficient in the ordinary course of nature to cause death.', 'o', 'It is a medical inference that the court will use under Section 101 of the BNS.'],
]);
