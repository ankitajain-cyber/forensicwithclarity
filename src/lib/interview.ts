import { btn, h, say } from './ui';
import { mix } from './bench';
/** A witness is questioned in five steps. The choice of question decides how much is recalled, and whether errors are added. */
type Q = { q: string; kind: string; a: string; got?: string[]; bad?: string; easy?: boolean; mend?: boolean };
const SEEN = ['about 9.40 pm', 'a tall man', 'a blue scooter', 'he went towards the market', 'the lamp at the gate was lit', 'a dog barked', 'a second person waited on a motorcycle', 'a grey jacket', 'he carried a helmet', 'the number ended in 47'];
const STEPS: Q[][] = [
  [{ q: 'I am Inspector Rao. You are not in any trouble. Do you need anything before we begin?', kind: 'Rapport', a: 'Thank you. I am a little shaken, but I can talk.', easy: true }, { q: 'You saw the thief. Tell me quickly who it was.', kind: 'Pressure', a: 'I am not sure. It was all so fast.' }, { q: 'Sign this sheet first. We shall fill it in later.', kind: 'Improper', a: 'If you say so.' }],
  [{ q: 'Tell me everything you remember, from the moment you came out. Take your time.', kind: 'Open question', a: 'It was about 9.40. A tall man was beside a blue scooter. He started it and went towards the market.', got: SEEN.slice(0, 4) }, { q: 'Did you see a man take the scooter? Yes or no?', kind: 'Closed question', a: 'Yes. A tall man.', got: [SEEN[1]] }, { q: 'Tell me about the red scooter.', kind: 'Leading question', a: 'It was near the gate. Red, yes.', bad: 'a red scooter' }],
  [{ q: 'Picture the street again: the light, the sounds, where you stood. What else comes back?', kind: 'Context reinstated', a: 'The lamp at the gate was lit. A dog barked, so I looked across. Someone was waiting there on a motorcycle.', got: SEEN.slice(4, 7) }, { q: 'He had a knife, didn’t he?', kind: 'Leading question', a: 'Perhaps. Yes, it may have been a knife.', bad: 'a knife' }, { q: 'Was anyone with him, what did he say, and was it dark?', kind: 'Multiple question', a: 'There was a lamp at the gate.', got: [SEEN[4]] }],
  [{ q: 'You saw the man under the lamp. Describe what he wore and carried.', kind: 'Probing question', a: 'A grey jacket. He had a helmet in his hand and never put it on.', got: SEEN.slice(7, 9) }, { q: 'Was the jacket black or brown?', kind: 'Forced choice', a: 'Black, I suppose.', bad: 'a black jacket' }, { q: 'Why did you not stop him?', kind: 'Blame', a: 'I was afraid. I do not want to say any more.' }],
  [{ q: 'I shall read this back. Correct anything that is wrong, and add anything I have missed.', kind: 'Closure', a: 'One more thing. The number ended in 47.', got: [SEEN[9]], mend: true }, { q: 'That will be all.', kind: 'Abrupt end', a: 'I thought of something else, but it does not matter.' }, { q: 'You will say exactly this in court, won’t you?', kind: 'Pressure', a: 'I suppose so.' }],
];
const NAMES = ['Begin', 'First account', 'Go back to the scene', 'Ask for detail', 'Close'];
export function mountInterview(el: HTMLElement) {
  const log = h('ol', { class: 'script' }), ask = h('div', { class: 'asks', role: 'group', 'aria-label': 'Choose a question' }), head = h('p', { class: 'turn' }), s = say(), again = btn('Interview again', () => start());
  let at = 0, got: string[] = [], bad: string[] = [], tense = 0;
  const choose = (o: Q) => {
    let got1 = o.got ?? []; if (at === 0) tense = o.easy ? 0 : 1; if (tense && at === 1 && got1.length > 2) got1 = got1.slice(0, 3); // an uneasy witness gives a shorter first account
    const short = got1.length < (o.got?.length ?? 0), a = short ? 'It was about 9.40. A tall man was beside a blue scooter. That is all I can say.' : o.a; got.push(...got1.filter((x) => !got.includes(x))); if (o.bad) bad.push(o.bad); const fixed = o.mend && bad.length ? bad.pop() : '';
    log.append(h('li', { class: 'q' }, h('b', {}, 'Q'), h('span', {}, o.q), h('i', {}, o.kind)), h('li', { class: 'a' }, h('b', {}, 'A'), h('span', {}, fixed ? `${a} And please remove “${fixed}”. I did not really see that.` : a))); at++; draw();
  };
  const draw = () => {
    const end = at === STEPS.length; again.hidden = !end; ask.hidden = end; head.textContent = end ? 'Statement complete' : `${at + 1} of ${STEPS.length}. ${NAMES[at]}`;
    if (!end) { ask.replaceChildren(...mix(STEPS[at]).map((o) => h('button', { type: 'button', 'data-k': STEPS[at].indexOf(o), onclick: () => { choose(o); (ask.hidden ? again : ask.querySelector('button'))?.focus({ preventScroll: true }); } }, o.q))); s.textContent = at ? `${got.length} of ${SEEN.length} details recorded.` : 'A witness saw a scooter stolen. Choose what to ask.'; return; }
    const lost = SEEN.filter((x) => !got.includes(x)); s.replaceChildren(h('strong', {}, `${got.length} of ${SEEN.length} details recorded, ${bad.length} ${bad.length === 1 ? 'error' : 'errors'} added. `), lost.length ? `Never recorded: ${lost.join(', ')}. ` : 'Nothing was lost. ', bad.length ? `Put into the statement by the questions: ${bad.join(', ')}.` : 'No question put words into the statement.');
  };
  const start = () => { at = 0; got = []; bad = []; tense = 0; log.replaceChildren(); draw(); };
  el.append(h('div', { class: 'askside' }, head, s, ask, again), log); start();
}
