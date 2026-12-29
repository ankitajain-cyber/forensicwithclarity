import { btn, h, say, svg } from '../lib/ui';
/** The inside of a DSLR, moved through one exposure. */
const S: [string, string][] = [
  ['Light enters', 'The lens and the open aperture pass light into the body. The mirror is down.'],
  ['The mirror reflects it', 'Set at 45 degrees, the mirror sends the light up to the focusing screen.'],
  ['The eye sees the picture', 'The pentaprism turns the image upright and directs it to the viewfinder.'],
  ['The button is pressed', 'The mirror swings up and the aperture closes to its set value. The viewfinder is dark.'],
  ['The shutter opens', 'Light reaches the sensor for the chosen time.'],
  ['The shutter closes', 'The mirror returns, and the processor writes the file to the card.'],
];
export default (el: HTMLElement) => {
  let i = 0; const q = h('p', { class: 'big' }), s = say(), left = h('span', { class: 'left' });
  const d = svg('0 0 700 440', 'A DSLR camera cut open, seen from the side', `<path d="M230 130L290 60H400L470 130H560V410H230Z" fill="#26282a"/><path d="M250 150H540V390H250Z" fill="#0c0d0e"/><path d="M40 178H230V362H40Z" fill="#3a3d40"/><path d="M40 196H250V344H40Z" fill="#0c0d0e"/><path d="M74 200Q104 270 74 340Q44 270 74 200Z" fill="#a9cfe0"/><path d="M150 205Q136 270 150 335H164Q178 270 164 205Z" fill="#a9cfe0"/><g stroke="#ffcd1a" stroke-width="7"><path class="ap1" d="M200 200V214"/><path class="ap2" d="M200 340V326"/></g><path d="M300 140H420" stroke="#d9d4c6" stroke-width="6"/><path class="pr" d="M304 128V92L336 70H388L424 104V128Z" fill="#7fb2c9"/><path d="M448 86H486V122H448Z" fill="#a9cfe0"/><path class="mir" d="M300 340L420 200" stroke="#e8edf0" stroke-width="9" stroke-linecap="round"/><path class="sh" d="M470 196V344" stroke="#d6402f" stroke-width="9"/><path d="M500 196V344" stroke="#58c08a" stroke-width="14"/><g class="ray" fill="none" stroke="#ffe27a" stroke-width="5"><path class="r1" d="M0 270H360"/><path class="r2" d="M360 270V140"/><path class="r3" d="M360 128V84L410 104H610"/><path class="r4" d="M360 270H494"/></g><g class="tx"><text class="o" x="70" y="394">lens</text><text class="o" x="142" y="394">aperture</text><text x="296" y="374">mirror</text><text x="430" y="374">shutter</text><text class="o" x="572" y="278">sensor</text><text class="o" x="300" y="44">pentaprism</text><text class="o" x="500" y="80">viewfinder</text></g>`, 'dslr');
  const $ = (k: string) => d.querySelector<SVGElement>(k)!, show = (k: string, on: boolean) => { $(k).style.opacity = on ? '1' : '0'; };
  const back = btn('Back', () => { i--; draw(); }, 'fwc-btn'), next = btn('Next', () => { i = (i + 1) % S.length; draw(); });
  const draw = () => {
    const up = i === 3 || i === 4; $('.mir').setAttribute('d', up ? 'M300 158L440 158' : 'M300 340L420 200'); $('.sh').setAttribute('d', i === 4 ? 'M470 186V196' : 'M470 196V344');
    $('.ap1').setAttribute('d', `M200 200V${up ? 246 : 214}`); $('.ap2').setAttribute('d', `M200 340V${up ? 294 : 326}`);
    $('.r1').setAttribute('d', i === 0 || i === 1 || i === 2 ? 'M0 270H360' : i === 5 ? 'M0 270H360' : 'M0 270H464'); show('.r2', [1, 2, 5].includes(i)); show('.r3', [2, 5].includes(i)); show('.r4', i === 4);
    left.textContent = `${i + 1} of ${S.length}`; q.textContent = S[i][0]; s.textContent = S[i][1]; back.disabled = i === 0; next.textContent = i === S.length - 1 ? 'Take another' : i === 2 ? 'Press the shutter button' : 'Next';
  };
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, left, q, s, h('div', { class: 'two-btn' }, next, back)))); draw();
};
