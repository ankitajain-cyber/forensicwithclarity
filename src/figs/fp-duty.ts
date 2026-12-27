import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['p', 'Prevention'], ['d', 'Detection'], ['o', 'Public order'], ['s', 'Service']], [
  ['A night patrol in a market', 'p', 'The presence of the police discourages crime.'],
  ['Fingerprints from a broken window are sent for comparison', 'd', 'The aim is to find who committed the offence.'],
  ['A route is agreed for a large procession', 'o', 'The assembly is planned so that it stays peaceful.'],
  ['An injured cyclist is taken to hospital', 's', 'Help to people in distress is part of police work.'],
  ['Shopkeepers are advised to fit better locks', 'p', 'The opportunity for crime is reduced.'],
  ['A witness is interviewed after a robbery', 'd', 'The statement is part of the investigation.'],
  ['An unlawful assembly is told to disperse', 'o', 'Section 148 of the BNSS gives the power.'],
  ['Families are moved to safety during a flood', 's', 'The police assist in disasters.'],
]);
