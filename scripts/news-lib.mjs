import { XMLParser } from 'fast-xml-parser';

const list = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);
const text = (v) => String(v && typeof v === 'object' ? (v['#text'] ?? '') : (v ?? ''));
const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const char = (n) => (n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '');
const clean = (v) => text(v)
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => char(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => char(Number(n)))
  .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => named[n])
  .replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

/** Turn one RSS or Atom document into headline links. No article text is kept. */
export function parseFeed(xml, feedName) {
  const doc = new XMLParser({ ignoreAttributes: false, processEntities: false }).parse(xml);
  const entries = doc.rss ? list(doc.rss.channel?.item) : list(doc.feed?.entry);
  if (!doc.rss && !doc.feed) throw new Error('not an RSS or Atom feed');
  return entries.flatMap((e) => {
    const atom = list(e.link).find((l) => l?.['@_href'] && (l['@_rel'] ?? 'alternate') === 'alternate');
    const url = clean(atom ? atom['@_href'] : e.link);
    const time = new Date(text(e.pubDate ?? e.published ?? e.updated));
    const source = clean(e.source) || feedName;
    let title = clean(e.title);
    if (title.endsWith(` - ${source}`)) title = title.slice(0, -(source.length + 3));
    if (!title || !/^https?:\/\//i.test(url) || !URL.canParse(url) || Number.isNaN(time.getTime())) return [];
    return [{ title, url, source, date: time.toISOString() }];
  });
}

/** Headlines that only look forensic, such as share prices and film earnings. */
const NOISE = /box office|share price|stock price|market cap|\bFSL\.NS\b|firstsource/i;

/** Kept off a study site: sexual crime, self-harm and stories about children. */
const HARSH = /\brap(e|es|ed|ist)\b|sexual|molest|pocso|pregnan|suicide|su\*c|\b(minor|child|girl|boy|toddler|infant)\b/i;
const ABOUT = /forensic|cyber|\bDNA\b|\bC?FSL\b|\bNFSU\b|fingerprint|autopsy|post-?mortem|toxicolog|ballistic|crime lab/i;

export function mergeItems(items, limit = 90, now = Date.now()) {
  const seen = new Set();
  return items
    .filter((i) => !NOISE.test(i.title) && !HARSH.test(i.title) && (i.source === 'Forensic Focus' || ABOUT.test(i.title)) && Date.parse(i.date) <= now + 86_400_000)
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((i) => {
      const key = i.title.toLowerCase();
      if (seen.has(key) || seen.has(i.url)) return false;
      seen.add(key).add(i.url);
      return true;
    })
    .slice(0, limit);
}
