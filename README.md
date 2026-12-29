<div align="center">

<img src="public/favicon.svg" width="80" alt="Sciolytics logo" />

# Sciolytics

### Free Science Olympiad practice for all 33 events

26,500+ questions · 1,850+ flashcards · an illustrated guide for every event · Divisions B and C

[![Start practicing](https://img.shields.io/badge/Start_practicing-free-1f6feb?style=for-the-badge)](https://sciolytics.vercel.app)
[![Read the event guides](https://img.shields.io/badge/Read_the_event_guides-all_33-0e9aa7?style=for-the-badge)](https://sciolytics.vercel.app/wiki)

<a href="https://sciolytics.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.jpg" />
    <img src="docs/images/home-light.jpg" width="100%" alt="The Sciolytics homepage with a practice question from Circuit Lab" />
  </picture>
</a>

</div>

## What you get

<table>
  <tr><td nowrap><b>26,500+ questions</b></td><td>Easy, medium and hard, in multiple choice and free response, for every event of the 2027 season</td></tr>
  <tr><td nowrap><b>33 event guides</b></td><td>Illustrated, with worked examples, and open to read without an account</td></tr>
  <tr><td nowrap><b>2027 rules</b></td><td>Every event’s rules in plain language, with 3D models of the build events you can turn and take apart</td></tr>
  <tr><td nowrap><b>Build tools</b></td><td>Score calculators and practice logs for 11 build events, plus track simulators for Hovercraft, Scrambler and Electric Vehicle</td></tr>
  <tr><td nowrap><b>1,850+ flashcards</b></td><td>Key terms on a spaced repetition schedule, plus a card for every question</td></tr>
  <tr><td nowrap><b>AI feedback</b></td><td>Written answers are compared with the answer key, and you can ask why you missed something</td></tr>
  <tr><td nowrap><b>Partner tests</b></td><td>Take one test together on a shared answer sheet, live</td></tr>
  <tr><td nowrap><b>Team chat</b></td><td>Channels for each event, threads, polls and mentions, next to rosters, assignments and a calendar</td></tr>
</table>

## See a question, then ask why

Cross out choices, mark questions for review, and ask Bunsen to explain the ones you miss.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/practice-dark.jpg" />
  <img src="docs/images/practice-light.jpg" width="100%" alt="A Dynamic Planet question about glaciers with an explanation beside it" />
</picture>

## A guide for every event

Highlight a passage, add a note, or turn a guide into a cheat sheet.

<a href="https://sciolytics.vercel.app/wiki">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/guides-dark.jpg" />
    <img src="docs/images/guides-light.jpg" width="100%" alt="The event wiki, with an illustrated card for each Science Olympiad event" />
  </picture>
</a>

## Everything in it

### Practice
- **Question bank** for all 33 events: 1,692 questions from past tournaments, marked with their source, and the rest written for Sciolytics. Filter by event, subtopic, difficulty, division, type, or *only unanswered*.
- **Timed tests** with a question navigator, bookmarks, keyboard controls and a review before you finish.
- **Graded free response** and an **Explain my mistake** tutor for missed multiple choice.
- **Question Rush**: race the clock on one event and earn up to three stars. Send a run to a teammate as a duel on the same questions.
- **Levels and quests**: studying earns XP and moves you through the periodic table, one element per level. Three daily quests, a streak with freezes, and 62 badges.
- **Leaderboards**: a weekly board for your team with a shared goal and high fives, and five public leagues where you play under your own name and school. Both are opt-in.
- **Results** by subtopic, with **retry missed** and **send misses to flashcards**.

### Study
- **Study planner** that spreads your events out until tournament day and exports to your calendar.
- **Flashcards** with spaced repetition, a deck of your mistakes and a cram mode.
- **Cheat sheets** with a live 8.5×11 preview, 1–4 columns, guide import, and a meter that shows whether it fits.
- **Analytics** that point to your weakest subtopics.

### Rules
- **Rule sheets** for every event in Division B and C, plus the general rules: 1,004 rules in our own words, each with its number and page in the official manual.
- **Packing checklists**, a table that compares every event, and a filter for what is new in 2027.
- **3D models** of 10 events that you can turn, take apart and resize.
- **Your own manual**: open your copy of the official PDF and search it. The file never leaves your browser.

### Build events
- **Score calculators** for 11 events, with the 2027 rules worked out part by part and a stopwatch built in.
- **Practice log** with a chart of your runs, where your points go, a range for tournament day, and the chance of reaching your goal. Print it or save it as a spreadsheet.
- **Hovercraft track simulator** that shows how far off your aim can be before a rail is touched, and what that costs.
- **Scrambler and Electric Vehicle planners** for launch angle, driving distance and wheel turns.

### Together
- **Partner mode**: share a 6-character code and answer one test on the same live sheet.
- **Teams**: join codes, rosters that flag conflicts, assignments with due dates, roles and a shared calendar.
- **Team chat**: channels, threads, reactions, polls, pinned messages, search and mentions. Share a test, guide or rule sheet into any channel. Every message can be reported.
- **Test builder**: write questions by hand or import them from your notes with AI, then share the test with the community.

### Make it yours
- 9 accent colors, 6 brightness modes and 9 backgrounds. It follows your device’s light or dark setting on the first visit.
- `⌘K` or `Ctrl+K` jumps to any page, event, guide or deck.

---

## Privacy

No ads and no trackers. Download everything or delete your account from your profile. Accounts are for people 13 and older, and the guides and rules are open without one. Read the [privacy policy](https://sciolytics.vercel.app/privacy), [terms](https://sciolytics.vercel.app/terms) and [community guidelines](https://sciolytics.vercel.app/guidelines).

---

## For developers

[Tech stack](#tech-stack) · [Getting started](#getting-started) · [Firebase setup](#firebase-setup) · [Project structure](#project-structure) · [Question bank](#question-bank) · [Data model](#data-model) · [Contributing](#contributing)

### Tech stack

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore%20%7C%20AI%20Logic-ffca28?logo=firebase&logoColor=black)](https://firebase.google.com/)

| Layer | Choice |
| --- | --- |
| UI | React 19, TypeScript, React Router 7 |
| Build | Vite 6 (route-level `lazy()` + vendor chunks) |
| Styling | Vanilla CSS with design tokens (`src/index.css`), per-page CSS |
| Icons / charts | lucide-react, Recharts |
| 3D / PDF | three.js for the rule models, PDF.js for reading your own manual |
| Auth / DB | Firebase Authentication (Google), Cloud Firestore |
| AI | Gemini via **Firebase AI Logic** (`firebase/ai`); no API key in the client |
| Fonts | DM Sans, Inter, Noto Serif, Geist Mono |

### Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run lint
npm run questions  # rebuild and check the question bank
npm run guides     # check every guide and flashcard deck
npm run rules      # check every rule sheet
npm run scores     # check the build event scoring against the 2027 rules
```

Requires Node 18+.

### Firebase setup

The app ships with the production Firebase web config as a fallback. To point at your own project, create `.env.local`:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Then in the Firebase console:

1. **Authentication** → enable the Google provider and add your domains (e.g. `localhost`, `sciolytics.vercel.app`) to authorized domains.
2. **Firestore** → create a database.
3. **AI Logic** → enable the Gemini Developer API (used for FRQ grading, AI import, AI question editing and the tutor).
4. **Deploy the security rules** (required for community ratings, partner mode and team chat):

```bash
firebase deploy --only firestore:rules
```

### Project structure

```text
src/
├── components/        Layout (nav, drawer, footer), CommandPalette, TestRunner, Logo, Toast, loaders
├── contexts/          Auth, Theme, UserData providers
├── data/              bank/ (one question file per event, built), questionBank.ts (past tournament
│                      questions), guides/ (event guides and flashcards), rules/ (rule sheets)
├── lib/               events.ts (event metadata/icons/colors), sheetMarkup.tsx, testMeta.ts
├── pages/             one file (+ optional .css) per route
├── services/          firestoreService, studyService (flashcards, cheat sheets, wiki notes),
│                      partnerService, questionService, AI services
├── styles/            layout.css, test-runner.css, polish.css (legacy page modernization)
├── index.css          design tokens + shared .ui-* primitives
└── App.tsx            routes (public vs. protected), lazy loading, page titles
```

### Question bank

- `src/data/questionBank.ts` holds the past tournament questions, each with its tournament and year.
- `questions/original/<event>.mjs` holds the original questions for one event: facts, tables and worked problems. `questions/kit.mjs` turns them into multiple choice and free response questions at three difficulties.
- `npm run questions` puts both together in `src/data/bank/`, one file per event, so a page only downloads the event it needs. It stops with an error on a repeated question, a missing answer or a cipher that does not decode.
- Run `npm run guides` afterwards to update the counts shown around the site.

### Data model

| Path | Contents |
| --- | --- |
| `users/{uid}/progress/summary` | totals, accuracy, favorites, per-event / per-difficulty stats |
| `users/{uid}/sessions/{date}` | daily answered / correct |
| `users/{uid}/answers/*` | answer log |
| `users/{uid}/bookmarks/{questionId}` | saved questions |
| `users/{uid}/study/flashcards` | `{ cards: { [questionId]: { box, due, reviews, lapses, missed } } }` |
| `users/{uid}/cheatsheets/{id}` | title, event, content, columns, fontSize, format |
| `users/{uid}/wikiNotes/{eventId}` | highlights + notes |
| `customTests/{id}` | title, questions, isPublic, event, division, folder |
| `customTests/{id}/ratings/{uid}` | `{ stars: 1–5 }` |
| `partnerSessions/{CODE}` | questionIds, participants, shared answers, flags, results |
| `users/{uid}/partner/{CODE}` | your partner sessions, so they can be deleted with your account |
| `teams/{id}` | teams, subteams, assignments, events, roles |
| `teams/{id}/stream/*` | messages in #general |
| `teams/{id}/channels/{channelId}/messages/*` | messages in every other channel |
| `teams/{id}/reports/*` | reported messages, for people who moderate |
| `officialQuestions/*` | admin-approved community questions |

### Design system

Tokens live in `src/index.css`: `--primary-color`, `--accent-2`, `--canvas`, `--bg-white` (card surface), `--text-*`, `--border-*`, radii, shadows. Each brightness mode redefines the surface and text tokens, and each color theme redefines the accent. Shared primitives use the `.ui-` prefix (`.ui-btn`, `.ui-card`, `.ui-chip`, `.ui-segment`, `.ui-input`, `.ui-empty`, `.ui-kbd`, `.ui-modal`, …). New UI should compose these instead of inline styles.

### Keyboard shortcuts

| Where | Keys |
| --- | --- |
| Anywhere | `⌘K` / `Ctrl+K` or `/`: command palette |
| Tests | `A`–`D` / `1`–`4` answer · `Enter` check/next · `←` `→` navigate · `M` bookmark · `?` help · `⌘Enter` submit FRQ |
| Flashcards | `Space` flip · `1`–`4` rate |
| Cheat sheets | `⌘B` bold · `⌘H` highlight · `⌘S` save |
| Test builder | `⌘S` save |

### Deployment

Vercel (`vercel.json`) builds with `npm run build` and serves `dist/` with an SPA rewrite. `public/` holds the favicon, PWA manifest and icons, `og-image.jpg`, `robots.txt` and `sitemap.xml` (public wiki pages are listed for search engines).

### Contributing

Issues and PRs are welcome. To add questions, create a test in **Create**, make it public, and an admin can merge it into the official bank. For code, keep new pages on the design tokens and `.ui-*` primitives, and run `npm run lint && npm run build` before opening a PR.

---

<sub>Sciolytics is an independent, student-built project and is not affiliated with or endorsed by Science Olympiad, Inc.</sub>
