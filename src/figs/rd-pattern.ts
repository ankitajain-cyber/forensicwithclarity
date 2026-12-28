import { name } from '../lib/marks';
import { src } from '../lib/ten';
const im = (f: string) => `<image href="${src(`n-${f}`)}" x="155" y="12" width="290" height="356"/>`;
export default (el: HTMLElement) => name(el, 'A fingerprint', 'pat9', [
  { name: 'Plain arch', art: im('arch'), why: 'The ridges rise a little and leave on the other side. There is no delta.' },
  { name: 'Tented arch', art: im('tented'), why: 'The ridges at the centre rise sharply.' },
  { name: 'Loop', art: im('loop'), why: 'The ridges enter and leave on the same side, and there is one delta.' },
  { name: 'Plain whorl', art: im('whorl'), why: 'A ridge makes a complete circuit between two deltas.' },
  { name: 'Central pocket loop', art: im('pocket'), why: 'A small whorl lies within a loop.' },
  { name: 'Double loop', art: im('twin'), why: 'Two separate loops turn round each other.' },
  { name: 'Accidental', art: im('accident'), why: 'It does not fit any single pattern.' },
], 'Which pattern is this?');
