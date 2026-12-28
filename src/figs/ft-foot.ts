import { name } from '../lib/marks';
import { BALL, HEEL, TOES, bare, toes } from '../lib/tread';
const g = (body: string) => `<g transform="translate(300 190) scale(1.75)">${body}</g>`, base = `<g class="ft9">${bare()}</g>`;
export default (el: HTMLElement) => name(el, 'A left bare footprint', 'foot9', [
  { name: 'Ball', art: g(`${base}<path class="hi9" d="${BALL}"/>`), why: 'The widest part, below the toes.' },
  { name: 'Heel', art: g(`${base}<path class="hi9" d="${HEEL}"/>`), why: 'It lands first in walking.' },
  { name: 'Arch', art: g(`${base}<path class="hi9" d="M-34 -14C-32 0 -30 24 -26 50L-2 46C-10 30 -13 8 -9 -9Z"/>`), why: 'The narrow band on the outer side.' },
  { name: 'Toe pads', art: g(`${base}<g class="hi9">${toes}</g>`), why: 'Their number, size, spacing and slope are recorded.' },
  { name: 'Flat foot', art: g(`<g class="ft9">${bare('flat')}</g>`), why: 'The whole sole touches the ground.' },
  { name: 'High arch', art: g(`<g class="ft9">${bare('high')}</g>`), why: 'The ball and the heel are separate.' },
  { name: 'Great toe', art: g(`${base}<ellipse class="hi9" cx="${TOES[0][0]}" cy="${TOES[0][1]}" rx="${TOES[0][2]}" ry="${TOES[0][3]}"/>`), why: 'It lies on the inner side, so it shows which foot made the print.' },
], 'Name the coloured part, or the type of foot.');
