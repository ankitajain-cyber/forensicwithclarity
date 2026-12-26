# Forensic with Clarity

Free, open-source forensic science notes, exam information, news and practice.

## Put it online for free

1. Push this project to a **public** GitHub repository.
2. Open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Open **Actions > Publish site > Run workflow**.

After that, every change to `main` is published automatically, and news is refreshed daily.

## Add a note in your browser

1. Open `src/content/docs/notes/` on GitHub and choose **Add file > Create new file**.
2. Name it with its subject folder, like `toxicology/common-poisons.md`, and paste in `NOTE_TEMPLATE.md`.
3. Write your note and choose **Commit changes**. It appears in the sidebar by itself.

New subject folders also appear by themselves. Notes should come from standard books or trusted sources, not AI.

## Other content

| To change | Edit |
|---|---|
| Exams | `src/data/exams.json` (update `lastChecked` too) |
| Quiz | `src/data/quiz.json` (`answer` counts from 0) |
| News sources | `src/data/feeds.json` |

## Run it on your computer

Needs Node.js 22.23.4 or newer.

```bash
npm install
```

```bash
npm run dev
```

## Licence

Code: [MIT](LICENSE). Notes and quiz questions: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
