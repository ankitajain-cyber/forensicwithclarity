import { readFile, writeFile } from 'node:fs/promises';
import { mergeItems, parseFeed } from './news-lib.mjs';

const data = new URL('../src/data/', import.meta.url);
const feeds = JSON.parse(await readFile(new URL('feeds.json', data), 'utf8'));
const old = JSON.parse(await readFile(new URL('news.json', data), 'utf8'));

const results = await Promise.allSettled(feeds.map(async (feed) => {
  const res = await fetch(feed.url, { signal: AbortSignal.timeout(20_000), headers: { 'User-Agent': 'rss-reader/1.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return parseFeed(await res.text(), feed.name);
}));
results.forEach((r, i) => console.log(`${feeds[i].name}: ${r.status === 'fulfilled' ? `${r.value.length} items` : `FAILED (${r.reason.message})`}`));

const fresh = results.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));
if (fresh.length === 0) {
  // Keep the last good headlines when every feed is down.
  console.error('No headlines fetched; news.json was left unchanged.');
  process.exitCode = 1;
} else {
  const items = mergeItems([...fresh, ...old.items]);
  await writeFile(new URL('news.json', data), `${JSON.stringify({ updated: new Date().toISOString(), items }, null, 2)}\n`);
  console.log(`Saved ${items.length} headlines.`);
}
