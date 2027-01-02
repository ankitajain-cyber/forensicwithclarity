import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { mergeItems, parseFeed } from '../scripts/news-lib.mjs';

const load = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url)));
const item = (t, l, d = 'Fri, 25 Dec 2026 10:00:00 GMT', extra = '') => `<item><title>${t}</title><link>${l}</link><pubDate>${d}</pubDate>${extra}</item>`;
const rss = (body) => `<rss version="2.0"><channel>${body}</channel></rss>`;

test('reads RSS, entities and the source name', () => {
  const [i] = parseFeed(rss(item('DNA &amp; crime &#8211; new - The Paper', 'https://a.test/?x=1&amp;y=2', undefined, '<source url="https://a.test">The Paper</source>')), 'Feed');
  assert.deepEqual(i, { title: 'DNA & crime – new', url: 'https://a.test/?x=1&y=2', source: 'The Paper', date: '2026-12-25T10:00:00.000Z' });
});
test('reads Atom', () => {
  const [i] = parseFeed('<feed><entry><title>T</title><link rel="alternate" href="https://a.test/"/><updated>2026-12-25T10:00:00Z</updated></entry></feed>', 'Feed');
  assert.equal(i.url, 'https://a.test/');
});
test('drops unsafe links and bad dates, rejects non-feeds', () => {
  assert.equal(parseFeed(rss(item('x', 'javascript:alert(1)') + item('y', 'https://a.test', 'nope')), 'F').length, 0);
  assert.throws(() => parseFeed('<html></html>', 'F'));
});
test('merges newest first, without duplicates', () => {
  const a = { title: 'A forensic', url: 'https://a.test/1', source: 's', date: '2026-01-01T00:00:00.000Z' };
  const b = { title: 'B forensic', url: 'https://a.test/2', source: 's', date: '2026-01-02T00:00:00.000Z' };
  assert.deepEqual(mergeItems([a, b, { ...a, url: 'https://a.test/3' }]), [b, a]);
});
test('quiz answers point at real options', () => {
  for (const q of load('quiz.json')) assert.ok(q.options[q.answer - 1] && q.why, q.q);
});
test('exams have an https official link and a valid check date', () => {
  for (const e of load('exams.json')) {
    assert.match(e.officialUrl, /^https:\/\//);
    assert.ok(!Number.isNaN(Date.parse(e.lastChecked)), e.name);
  }
});
test('case answers, cards and facts are complete', () => {
  for (const c of load('cases.json')) for (const s of c.steps) assert.ok(s.o[s.a - 1] && s.why && s.n, c.slug);
  for (const c of load('cards.json')) assert.ok(c.note && c.cards.length && c.cards.every((x) => x.q && x.a), c.note);
  for (const f of load('facts.json')) assert.ok(f.t && (f.n || /^https:/.test(f.s)), f.t);
});
test('exam dates, jobs and glossary are well formed', () => {
  for (const e of load('exams.json')) { for (const d of e.dates ?? []) assert.match(d.date, /^\d{4}-\d\d-\d\d$/, e.id); for (const l of e.links ?? []) assert.ok(l.name && /^https:/.test(l.url), e.id); }
  for (const j of load('jobs.json')) assert.ok(!Number.isNaN(Date.parse(j.closes)), j.title);
  const terms = load('glossary.json').map((g) => g.term); assert.equal(new Set(terms).size, terms.length);
});
test('drops headlines that are not about forensics', () => {
  const at = { source: 's', date: '2026-01-01T00:00:00.000Z' };
  assert.equal(mergeItems([{ ...at, title: 'FSL share price today', url: 'https://a.test/1' }, { ...at, title: 'FSL report filed', url: 'https://a.test/2' }, { ...at, title: 'Two held for theft', url: 'https://a.test/3' }, { ...at, title: 'DNA test of minor girl', url: 'https://a.test/4' }]).length, 1);
});
test('every topic on the shelf has a folder, and no topic is placed twice', () => {
  const src = readFileSync(new URL('../src/lib/shelves.ts', import.meta.url), 'utf8'), names = [...src.matchAll(/\['([^']+)', '[^']+'\]/g)].map((m) => m[1]);
  assert.ok(names.length >= 10); assert.equal(new Set(names).size, names.length);
  for (const n of names) assert.ok(existsSync(new URL(`../src/content/docs/notes/${encodeURIComponent(n)}/`, import.meta.url)), n);
});
test('topics, subjects and news picks are well formed', () => {
  const ids = load('topics.json').map((t) => t.id); assert.equal(new Set(ids).size, ids.length);
  for (const t of load('topics.json')) assert.ok(/^[a-z-]+$/.test(t.id) && t.name && t.words.length, t.id);
  const names = load('subjects.json').map((s) => s.name.toLowerCase()); assert.equal(new Set(names).size, names.length);
  for (const p of load('picks.json')) assert.ok(p.title && p.source && /^https:/.test(p.url) && /^\d{4}-\d\d-\d\d/.test(p.date), p.title);
});
test('evidence files are complete and every case has its own address', () => {
  const files = load('evidence-files.json'), slugs = [...load('cases.json'), ...files].map((c) => c.slug); assert.equal(new Set(slugs).size, slugs.length);
  for (const c of files) { assert.equal(new Set(c.deciding).size, 2, c.slug); assert.ok(c.deciding.every((n) => c.evidence[n - 1]) && c.questions.length && c.reasoning.length && c.answer && c.limits, c.slug); }
});
test('fingerprint answers sit on the picture', () => {
  for (const p of load('prints.json').filter((x) => x.type === 'loop')) { assert.ok(p.ridges.length >= 5, p.id); for (const [x, y] of [p.core, p.delta, ...p.ridges]) assert.ok(x > 0 && x < 440 && y > 0 && y < 540, p.id); }
});
test('every interactive figure has a note, a heading and a module', () => {
  const root = new URL('../src/', import.meta.url), src = readFileSync(new URL('lib/figs.ts', root), 'utf8');
  const figs = [...src.matchAll(/id: '([^']+)'/g)].map((m) => m[1]); assert.ok(figs.length > 20); assert.equal(new Set(figs).size, figs.length);
  const files = readdirSync(new URL('figs/', root)).map((f) => f.replace(/\.ts$/, '')).sort(); assert.deepEqual(files, [...figs].sort());
});
test('the CUET PG course names real notes and its questions are complete', () => {
  const units = load('cuet-units.json'), bank = load('cuet-test.json'); assert.equal(units.length, 13);
  for (const u of units) assert.ok(u.name && u.topics.length && u.topics.every((t) => t.name && Array.isArray(t.notes)), u.name);
  assert.equal(new Set(bank.map((q) => q.q)).size, bank.length);
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13]) assert.equal(bank.filter((q) => q.unit === n).length, 50, `unit ${n}`);
  for (const q of bank) assert.ok(new Set(q.options).size === 4 && q.options[q.answer - 1] && q.why && q.topic && q.note, q.q);
});

test('the practice papers follow the balance of the past papers', () => {
  const papers = load('cuet-practice.json'), past = load('cuet-past.json'), want = [4, 4, 2, 1, 3, 4, 13, 9, 9, 7, 7, 6, 6];
  for (const n of [1, 2, 3]) { const p = papers.filter((q) => q.paper === n); assert.equal(p.length, 75); want.forEach((w, i) => assert.equal(p.filter((q) => q.unit === i + 1).length, w, `paper ${n}, unit ${i + 1}`)); }
  for (const q of papers) { assert.ok(new Set(q.options).size === 4 && q.options[q.answer - 1] && q.why, q.q); if (q.kind === 'match') assert.equal(q.rows.length, 4); if (['order', 'several'].includes(q.kind)) assert.ok(q.list.length >= 3, q.q); }
  for (const p of past) assert.equal(p.units.reduce((a, b) => a + b), Object.values(p.kinds).reduce((a, b) => a + b), p.name);
});

test('visitors get no way to edit the site', () => {
  const config = readFileSync(new URL('../astro.config.mjs', import.meta.url), 'utf8');
  assert.ok(!config.includes('editLink'), 'no edit links on pages');
  assert.ok(!existsSync(new URL('../src/pages/admin.astro', import.meta.url)), 'the posting panel is not a public page');
});

test('the crime scene has all its files and its notes exist', () => {
  const at = (p) => new URL(`../${p}`, import.meta.url), names = ['room.glb', 'hands.glb', 'on.webp', 'off.webp', 'on-s.webp', 'off-s.webp', 'env-on.webp', 'env-off.webp', 'clock.webp', 'papers.webp', 'poster.webp', 'light.json'];
  for (const n of names) assert.ok(existsSync(at(`public/scene/${n}`)), n);
  const src = readFileSync(at('src/scene/review.ts'), 'utf8'), links = [...src.matchAll(/N\('([^']+)'\)/g)].map((m) => m[1]); assert.ok(links.length > 10);
  const all = readdirSync(at('src/content/docs/notes/'), { recursive: true }).map((f) => f.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9/.]+/g, '-'));
  for (const l of links) assert.ok(all.some((f) => f.endsWith(`${l.split('/').pop()}.md`)), l);
});

test('no page is hidden from search engines and every page has a description', () => {
  const root = new URL('../src/content/docs/', import.meta.url), seen = new Map();
  for (const f of readdirSync(root, { recursive: true }).filter((n) => /\.mdx?$/.test(n))) {
    const head = readFileSync(new URL(encodeURI(f.replaceAll('\\', '/')), root), 'utf8').split('---')[1], d = head.match(/^description:\s*(.+)$/m)?.[1];
    assert.ok(d && d.length > 25, `${f} needs a description`); assert.ok(!seen.has(d), `${f} repeats the description of ${seen.get(d)}`); seen.set(d, f); assert.ok(!/noindex/.test(head), f);
  }
});
