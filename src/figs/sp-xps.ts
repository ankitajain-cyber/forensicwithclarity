import { pairs } from '../lib/games';
export default (el: HTMLElement) => pairs(el, [['XPS', 'X-ray in, core electron out'], ['UPS', 'Ultraviolet in, valence electron out'], ['Auger', 'Electron in, third electron out'], ['XRF', 'X-ray in, X-ray out'], ['SEM-EDX', 'Electron in, X-ray out'], ['XRD', 'X-ray in, scattered by a crystal']], 'Select a method, then what goes in and what comes out.');
