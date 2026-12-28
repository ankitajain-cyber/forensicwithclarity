import { btn, h, say } from '../lib/ui';
type Row = [string, string, string, string, string];
const base = (): Row[] => [['12 Mar, 14:20', 'Scene officer', 'Malkhana in-charge', 'Seal intact, hash 7f3a…c1', 'Signed'], ['13 Mar, 10:05', 'Malkhana in-charge', 'Messenger', 'Seal intact', 'Signed'], ['13 Mar, 13:40', 'Messenger', 'Laboratory reception', 'Seal intact', 'Signed'], ['14 Mar, 09:30', 'Laboratory reception', 'Examiner', 'Seal opened, hash 7f3a…c1', 'Signed'], ['19 Mar, 16:10', 'Examiner', 'Laboratory reception', 'Resealed, hash 7f3a…c1', 'Signed']];
const FAULTS: [number, number, string, string][] = [
  [1, 4, 'Not signed', 'The transfer was not signed, so no one can prove who received the drive.'],
  [2, 3, 'Seal broken on receipt', 'The seal was intact when the messenger took the drive and broken when it arrived. It could have been opened on the way.'],
  [3, 3, 'Seal opened, hash 91be…04', 'The hash does not match the value recorded at the scene. The data are not the same, or a different file was hashed.'],
  [2, 1, 'Driver', 'The messenger received the drive, but a driver handed it over. One transfer is missing from the record.'],
  [3, 0, '13 Mar, 11:15', 'The examiner is shown to have received the drive before the laboratory did. At least one time is wrong.'],
  [4, 1, 'Assistant', 'The drive was given to the examiner and returned by an assistant. No entry shows when it changed hands.'],
  [0, 3, 'Seal intact, no hash', 'No hash was calculated at the time of collection. Later values cannot show that the data are unchanged since the scene.'],
];
export default function (el: HTMLElement) {
  const q = h('p', { class: 'big', role: 'status' }), s = say(), log = h('div', { class: 'cust', role: 'group', 'aria-label': 'Custody record, five entries' }), next = btn('Next record', () => ask()); let order: number[] = [], done = 0, right = 0;
  const ask = () => {
    if (!order.length) { order = [...FAULTS.keys(), -1].sort(() => Math.random() - 0.5); done = right = 0; } const f = order.pop()!, rows = base(); if (f >= 0) rows[FAULTS[f][0]][FAULTS[f][1]] = FAULTS[f][2]; q.textContent = 'Where does the chain break?'; s.textContent = `Record ${done + 1} of ${FAULTS.length + 1}. Read each entry against the one before it.`; next.hidden = true;
    const answer = (i: number) => { const want = f < 0 ? -1 : FAULTS[f][0], ok = i === want; done++; if (ok) right++; q.textContent = ok ? 'Correct' : want < 0 ? 'This record was complete' : `The fault is in entry ${want + 1}`; s.textContent = `${f < 0 ? 'Every transfer is signed, the names and times follow one another, and the hash agrees throughout.' : FAULTS[f][3]} ${right} of ${done} found so far.`; [...log.querySelectorAll('button')].forEach((b, k) => { b.disabled = true; if (k === want || (want < 0 && k === 5)) b.classList.add('yes'); else if (k === i) b.classList.add('no'); }); next.hidden = false; next.textContent = order.length ? 'Next record' : 'Start again'; next.focus({ preventScroll: true }); };
    log.replaceChildren(...rows.map((r, i) => h('button', { type: 'button', onclick: () => answer(i) }, h('b', {}, `${i + 1}`), h('span', { class: 't' }, r[0]), h('span', {}, `${r[1]} to ${r[2]}`), h('span', {}, r[3]), h('span', { class: 'g' }, r[4]))), h('button', { type: 'button', class: 'all', onclick: () => answer(-1) }, 'The record is complete'));
  };
  el.append(q, log, s, next, h('p', { class: 'note' }, 'All entries are invented.')); ask();
}
