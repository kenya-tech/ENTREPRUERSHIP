# FinSphere: finance study hub

One static website for three units. Students enter a username, choose a subject and study. No account, server or paid service.

- **DBS 3403 Entrepreneurship:** eight sessions.
- **DFF 3441 Real Estate Finance and Investments:** twelve topics. REITs, and the taxation, leverage, risk, disposition, renovation and lease-or-buy parts of the outline, still need lecture material.

- **DFF 3451 International Finance:** twelve lectures. Every slide and the course outline are in the notes; the lecturer's phone number and email address are left out.

## Files
Keep all files in the same folder: `index.html`, `style.css`, `app.js` (navigation, progress and Entrepreneurship content), `realestate.js` (Real Estate content), `intl-notes.js` (International Finance slide text), `internationalfinance.js` (its definitions, examples and quizzes).

## Editing Real Estate content
Each topic in `realestate.js` has notes, definitions, examples, exam points, questions and a quiz. `example({...})` lays out a worked example as question, numbered steps, answer and meaning. Text inside `extra(...)` is shown as additional explanation, `ours` labels working that is not in the notes, and `flag(...)` marks something to confirm.

## Progress
The username, completed topics and best quiz scores are stored in the browser's `localStorage`, separately for each subject. Clearing browser data removes them.

## Content note
Summaries are structured from supplied lecture material. Kenyan scenarios and examples marked as additional are illustrations, not lecturer material. Quoted statistics have not been independently updated.

## Hosting
GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.
