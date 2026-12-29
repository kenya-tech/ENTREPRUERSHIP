# FinSphere: finance study hub

One static website for three units. Students enter a username, choose a subject and study. No account, server or paid service.

- **DBS 3403 Entrepreneurship:** eight sessions.
- **DFF 3441 Real Estate Finance and Investments:** twelve topics. REITs, and the taxation, leverage, risk, disposition, renovation and lease-or-buy parts of the outline, still need lecture material.

- **DFF 3451 International Finance:** twelve lectures. Every slide and the course outline are in the notes; the lecturer's phone number and email address are left out.

## Student counter and 4.2 Public Chat

Uses the free Firebase Spark plan (project `finance-161b9`).

1. Authentication → Sign-in method → enable **Anonymous**.
2. Firestore Database → Create database (production mode).
3. Firestore Database → Rules → paste `firestore.rules` → Publish.

**Moderating:** open the chat and copy "Your ID" (under Chat rules). In Firestore create collection `admins` with a document whose ID is that value; you can then delete any message. To block someone, create `banned/<their ID>` (the ID is the `uid` field on their message). Reports arrive in the `reports` collection.

**Counter limits:** it counts browsers that joined. The same person on a second device, or after clearing browser data, counts again.

## Highlights, notebook and install

- Select text in any topic to highlight it in any colour. Tap a highlight to remove it.
- **My notebook** holds your own notes and downloads them as PDF (`lib/pdf-lib.min.js`, MIT licence).
- Highlights and notes are stored only in that browser. Clearing site data deletes them.
- The site can be installed on a phone (Android: Install app; iPhone: Safari → Share → Add to Home Screen).
- When you add or rename a file, update the `FILES` list in `sw.js` and raise the `CACHE` version.

## Points

1 per chat message, 2 per topic marked complete (once each), 3 for sharing the site (once in 24 hours). A topic PDF costs 5. The balance is checked by `firestore.rules`, so **publish the new rules** after updating. The PDF is built in the browser, so points deter casual misuse rather than stopping a skilled programmer.
If you add topics, add their keys to the list in `firestore.rules` and the counts in `social.js`.

## Files
Keep all files in the same folder: `index.html`, `style.css`, `app.js` (navigation, progress and Entrepreneurship content), `realestate.js` (Real Estate content), `intl-notes.js` (International Finance slide text), `internationalfinance.js` (its definitions, examples and quizzes). Also `social.js` (student counter and chat), `effects.js` (backdrop), `highlight.js`, `notebook.js`, `topicpdf.js`, `pwa.js`, `sw.js`, `manifest.webmanifest`, `icons/`, `lib/` and `firestore.rules`.

## Editing Real Estate content
Each topic in `realestate.js` has notes, definitions, examples, exam points, questions and a quiz. `example({...})` lays out a worked example as question, numbered steps, answer and meaning. Text inside `extra(...)` is shown as additional explanation, `ours` labels working that is not in the notes, and `flag(...)` marks something to confirm.

## Progress
The username, completed topics and best quiz scores are stored in the browser's `localStorage`, separately for each subject. Clearing browser data removes them.

## Content note
Summaries are structured from supplied lecture material. Kenyan scenarios and examples marked as additional are illustrations, not lecturer material. Quoted statistics have not been independently updated.

## Hosting
GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.
