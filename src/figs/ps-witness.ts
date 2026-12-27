import { btn, h, say, svg } from '../lib/ui';
/** The reader sees a street for eight seconds and is then questioned about it. One question assumes something that was not there. */
const SCENE = `<rect class="sky" width="720" height="400"/><rect class="road" y="310" width="720" height="90"/><path class="kerb" d="M0 310H720"/>
<g class="shop"><rect x="40" y="90" width="270" height="220"/><path class="awn" d="M30 90H320L340 140H10Z"/><rect class="dark" x="70" y="170" width="110" height="140"/><rect class="pane" x="200" y="170" width="90" height="80"/></g><text x="175" y="74" text-anchor="middle">TEA STALL</text>
<g transform="translate(392 100)"><path class="ln" d="M0 210V40"/><circle class="face" r="40"/><path class="ln" d="M0 0L-19 9M0 0L26 -15"/></g>
<g class="man" transform="translate(438 0)"><circle cx="120" cy="178" r="17"/><path d="M100 200H140L146 262H94Z"/><path class="ln" d="M108 262L102 328M132 262L138 328M142 206L168 240M98 206L78 236V120"/><path class="umb" d="M20 124Q78 60 136 124Z"/><rect class="bag" x="152" y="238" width="34" height="38"/></g>
<g class="car" transform="translate(120 282)"><path d="M0 50Q0 26 30 24L62 0H140L172 24Q206 26 206 50V62H0Z"/><path class="pane" d="M68 6H98V24H48ZM106 6H136L156 24H106Z"/><circle class="tyre" cx="46" cy="62" r="17"/><circle class="tyre" cx="160" cy="62" r="17"/></g>
<g class="tree" transform="translate(655 0)"><path class="ln" d="M0 312V200"/><circle cy="165" r="55"/></g>`;
const Q: [string, string[], number, string, boolean?][] = [
  ['What time did the clock show?', ['Ten past eight', 'Twenty to two', 'Ten past seven', 'Twenty past eight'], 0, 'The short hand was just past eight and the long hand was on two.'],
  ['What colour was the bag?', ['Black', 'Red', 'Green', 'White'], 1, 'The bag was red.'],
  ['Where was the dog when the car stopped?', ['Beside the stall', 'Under the tree', 'Near the man', 'I did not see a dog'], 3, 'There was no dog. The question assumed one.', true],
  ['Which way did the car face?', ['Left', 'Right', 'It cannot be known', 'Towards the stall'], 2, 'The outline was the same at both ends. A careful witness says that the direction cannot be known.'],
  ['What was written above the stall?', ['Book stall', 'Tea stall', 'Juice shop', 'Nothing'], 1, 'The sign said Tea stall.'],
];
export default (el: HTMLElement) => {
  const pic = svg('0 0 720 400', 'A street with a tea stall, a clock, a man with an umbrella and a bag, a car and a tree', SCENE, 'street4'), n = h('span', { class: 'left' }), q = h('p', { class: 'big' }), s = say(), row = h('div', { class: 'bins' }), go = btn('Look for eight seconds', () => tap()); let at = -1, right = 0, led = false, t = 0;
  const cover = (v: boolean) => { pic.classList.toggle('shut', v); if (v) pic.setAttribute('inert', ''); else pic.removeAttribute('inert'); };
  const ask = () => { const [text, opts, a, why, trap] = Q[at]; n.textContent = `Question ${at + 1} of ${Q.length}`; q.textContent = text; s.textContent = ''; go.hidden = true; row.hidden = false; row.replaceChildren(...opts.map((o, i) => h('button', { type: 'button', 'data-ok': i === a, onclick: (e: Event) => { const ok = i === a; if (ok) right++; else { if (trap) led = true; (e.currentTarget as HTMLElement).classList.add('no'); } row.querySelectorAll('button').forEach((b, k) => { b.disabled = true; if (k === a) b.classList.add('yes'); }); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'Not so. '), why); go.textContent = at === Q.length - 1 ? 'See the street again' : 'Next question'; go.hidden = false; go.focus({ preventScroll: true }); } }, o))); };
  const intro = () => { at = -1; right = 0; led = false; cover(true); row.hidden = true; go.hidden = false; go.textContent = 'Look for eight seconds'; n.textContent = ''; q.textContent = 'You are the witness.'; s.textContent = 'A street will appear for eight seconds. Five questions follow.'; };
  const tap = () => {
    if (at === -1) { cover(false); go.hidden = true; q.textContent = 'Look carefully.'; let left = 8; s.textContent = ''; n.textContent = '8 seconds'; clearInterval(t); t = window.setInterval(() => { left--; n.textContent = `${left} ${left === 1 ? 'second' : 'seconds'}`; if (!left) { clearInterval(t); cover(true); at = 0; ask(); } }, 1000); return; }
    if (at === Q.length) return intro();
    if (at === Q.length - 1) { at++; cover(false); row.hidden = true; n.textContent = ''; q.textContent = `${right} of ${Q.length} correct`; s.textContent = led ? 'You accepted a dog that was never there. A leading question has the same effect on a witness.' : 'You did not accept the dog that was never there.'; go.textContent = 'Start again'; return; }
    at++; ask();
  };
  el.append(h('div', { class: 'seen' }, pic, h('div', { class: 'side' }, n, q, row, s, go))); intro();
};
