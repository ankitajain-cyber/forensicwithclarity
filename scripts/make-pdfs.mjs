// Turns every built note into a PDF in dist/pdf, using the Chrome that is already on the machine.
import { createServer } from 'node:http';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';

const base = `/${(process.env.BASE_PATH || '').replace(/^\/|\/$/g, '')}/`.replace('//', '/');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).slice(base.length - 1);
    if (p.endsWith('/')) p += 'index.html';
    const body = await readFile(join('dist', p));
    res.writeHead(200, { 'Content-Type': types[extname(p)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const root = `http://127.0.0.1:${server.address().port}${base}notes/`;

const notes = [];
for (const s of await readdir('dist/notes', { withFileTypes: true })) if (s.isDirectory())
  for (const n of await readdir(join('dist/notes', s.name), { withFileTypes: true })) if (n.isDirectory()) notes.push([s.name, n.name]);
if (new Set(notes.map(([, n]) => n)).size !== notes.length) throw new Error('Two notes have the same file name');

await mkdir('dist/pdf', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ colorScheme: 'light', serviceWorkers: 'block' });
for (const [s, n] of notes) {
  const r = await page.goto(`${root}${s}/${n}/`, { waitUntil: 'networkidle' });
  if (!r.ok()) throw new Error(`${s}/${n}: HTTP ${r.status()}`);
  await page.pdf({ path: `dist/pdf/${n}.pdf`, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', margin: { top: '14mm', bottom: '18mm', left: '8mm', right: '8mm' },
    footerTemplate: '<div style="font:8px sans-serif;width:100%;padding:0 14mm;color:#555;display:flex;justify-content:space-between"><span>Forensic with Clarity, by Ankita Jain. CC BY 4.0. Study material, not legal advice.</span><span class="pageNumber"></span></div>' });
}
await browser.close(); server.close();
console.log(`Made ${notes.length} PDFs.`);
