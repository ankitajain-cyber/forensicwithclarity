# Forensic with Clarity

Free, open-source forensic science notes, exam information, news and practice.

## Put it online for free

1. Push this project to a **public** GitHub repository.
2. Open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Open **Actions > Publish site > Run workflow**.

After that, every change to `main` is published automatically, and news is refreshed daily.

## Post from your own computer

The posting panel is not part of the published site. Start the site on your computer (see below) and open `http://localhost:4321/admin/`. You can add notes with photos, schedule or pin them, and edit news posts, exams, jobs, facts, cards, the quiz, cases, subjects and topics.

**First time only:** the panel needs a GitHub access token.

1. On the panel, choose **Sign In Using Access Token** and open the link to the GitHub settings page.
2. Choose an expiry date. Under **Repository access**, choose **Only select repositories** and pick this one.
3. Under **Permissions**, check that **Contents** is **Read and write**. Create the token and paste it into the panel.

Treat the token like a password. The panel keeps it in that browser, so use your own device. If it leaks, delete it in GitHub settings.

Saving publishes in about 3 minutes. If something is wrong, for example a fact without a source, the live site stays as it was and the reason is under **Actions**.

Scheduled notes and drafts are hidden on the site, but this repository is public, so their files can be seen on GitHub.

Every note should name the source its facts can be checked against.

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
