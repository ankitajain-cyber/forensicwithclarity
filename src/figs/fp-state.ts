import { mountState } from '../lib/state';
export default (el: HTMLElement) => { const box = el.appendChild(document.createElement('div')); box.className = 'beat'; mountState(box); };
