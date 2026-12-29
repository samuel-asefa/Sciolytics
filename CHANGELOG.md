# Changelog

All notable changes to Sciolytics are listed here. Versions follow [semantic versioning](https://semver.org/).

## [2.4.1] - 2026-12-29

### Changed
- Public leagues show real names and schools instead of made-up names, so people get credit for their work. You see how your entry looks before you join, and can use just your last initial or leave your school off
- Anyone who joined under a made-up name is asked again. No real name goes up until they say so
- Leagues have a podium for the top three and show who won last week
- The terms, privacy policy and community guidelines cover names on leagues, with a way to report one and have it taken down

## [2.4.0] - 2026-12-29

### Levels
- Studying earns XP, and every level is the next element on the periodic table, from hydrogen to oganesson. Answers you’ve already given count, so nobody starts from zero
- Three quests a day and one for the week, picked for you, with a bonus for finishing all three
- 62 badges, a weekly chart, and a streak that a freeze can protect when you miss a day
- XP rewards learning over grinding: new questions and old mistakes pay most, repeats and guesses pay little, and there’s a daily limit

### Leaderboards and duels
- A weekly board for your team, with a shared goal and high fives to send
- Five public leagues, from Bronze to Diamond. You move up by reaching the week’s target and never drop
- Rush duels: send a teammate the Question Rush you just played, with the same questions and one try
- Every board is opt-in. Public leagues show a made-up name and a drawn face, never your own

### Fixed
- Streaks and daily counts follow your own time zone instead of switching days in the evening
- Numbers in the Hovercraft simulator and in chat polls no longer sit under the edge of their bar
- The geode in the footer stays dim until you dig it up, like the other fossils
- A page that breaks shows a message and a refresh button instead of an empty screen

## [2.3.1] - 2026-12-29

### Improved
- Before a partner test is submitted, you see which questions are still flagged, who flagged them and which are blank. Pick one to go straight to it
- Community tests show how many match your filters, with a button to clear them

### Fixed
- Removing the last bookmark in an event goes back to all your bookmarks instead of an empty page
- Deleting your last test in an event goes back to all your tests

## [2.3.0] - 2026-12-29

### Build tools
- Score calculators for 11 build events, worked out part by part from the 2027 rules, with a stopwatch
- A practice log for each one, with a chart of your runs, where your points go, a likely score for tournament day and the chance of reaching your goal. Print it or save it as a spreadsheet
- A Hovercraft track simulator that shows how far off your aim can be before the craft touches a rail, and what that costs
- Planners for Scrambler, with the launch angle and best can gap, and Electric Vehicle, with how far to drive out and back up
- Works without an account. Signed in, your runs follow you to any device, and runs logged with no signal are sent once you’re back online

### Fixed
- Rule pages keep space for a 3D model while it loads, so the text below stays put

## [2.2.0] - 2026-12-29

### Team chat
- Every team has a chat with channels, threads, reactions, polls, pinned messages and search
- Make a channel for an event and its guide, rules and flashcards are one click away
- Mention someone with @, or everyone with @team. Unread messages show in the menu, the tab title and the bell
- Share a test, guide, rule sheet or deck straight into a channel
- Announcement channels, a chat role for moderators, and a Report option on every message
- Messages from the old team stream are now in #general

### 2027 rules
- A plain-language rule sheet for every event in Division B and C, plus the general rules: 1,004 rules, each pointing to its page in the official manual
- Packing checklists, a table that compares every event, search across every rule, and a filter for what is new in 2027
- 3D models you can turn, take apart and resize for 10 events
- Open your own copy of the manual and search it. The file stays in your browser

### Privacy and safety
- Terms of Service, Privacy Policy, Community Guidelines and a copyright page
- Download all your data, or delete your account, from your profile
- Accounts are for people 13 and older. Guides and rules stay open to everyone
- Team owners can remove someone, change the join code and hand the team to another member
- Partner sessions are deleted after 30 days

### Fixed
- Contact and Join forms use a working email address
- Browsers and search engines that ask for `favicon.ico` get the current logo
- The fossil count and name tags in the footer are no longer cut off
- The lava at the bottom of the page flows without skipping

### Improved
- New preview image when a Sciolytics link is shared
- Sharp, matching school logos on the homepage at any screen size
- Simpler About and Contact pages

## [2.1.0] - 2026-12-28

### Questions
- The bank grew from 1,692 to 26,529 questions, with at least 670 for each of the 33 events
- Every event now has easy, medium and hard questions, in both multiple choice and free response
- 24,837 of them are original, marked "Sciolytics original". Past tournament questions still name their tournament
- Practice for every 2027 Codebusters cipher, including cryptarithms
- One test asks about each fact once before it comes back to any of them

### Improved
- Pages download only the event you pick, not the whole question bank
- Code and ciphers use a fixed-width font everywhere questions appear
- A clear message when questions cannot be downloaded

## [2.0.1] - 2026-12-28

### Security
- Teams can only be seen and changed by their members
- Profiles are private. Teammates see only your name, never your email, school or bio
- Partner sessions can only be opened with their code
- Updated every package with a known security problem

### Fixed
- Every guide now has its own title, description and address in search results
- The sitemap lists all 33 event guides (9 were missing)
- Assignments can be created without attaching a test
- Event blocks can be saved without an icon

## [2.0.0] - 2026-12-28

A full rebuild of Sciolytics, with a complete guide for every 2027 event.

### Event guides
- Full guides for all 33 events, including Division B, updated for the 2027 season
- 115 drawings, 35 videos and worked examples with every step shown
- Team size, time, what to bring, impound and scoring at the top of each guide
- Highlight and annotate any guide, or turn it into a cheat sheet

### Study tools
- 1,868 key term flashcards with spaced repetition, plus a card for every practice question
- Cheat sheet editor with a live page preview and print layout
- Study planner that works back from your tournament date
- Question rush for quick practice

### Practice
- 1,692 questions with filters for event, subtopic, difficulty and type
- AI grading for free response answers, and help with missed questions
- Partner mode for taking one test together in real time
- Community tests you can make, share and rate

### Teams
- Rosters, assignments, a shared calendar and notifications

### Design
- New look across the whole site, with illustrated art for every event
- 9 accent colors, light and dark modes, and animated backgrounds
- Works on phones, tablets and desktop

### Fixed
- 50 practice questions that shared an ID with another question, which mixed up their progress
- 2 true or false questions that could not be marked correct
- Sign in works again right after closing the Google popup
- Section links on phones no longer hide the heading

## [1.0.0] - 2025-04-15

First release.

[2.4.1]: https://github.com/sciolytics/Sciolytics/compare/v2.4.0...v2.4.1
[2.4.0]: https://github.com/sciolytics/Sciolytics/compare/v2.3.1...v2.4.0
[2.3.1]: https://github.com/sciolytics/Sciolytics/compare/v2.3.0...v2.3.1
[2.3.0]: https://github.com/sciolytics/Sciolytics/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/sciolytics/Sciolytics/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/sciolytics/Sciolytics/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/sciolytics/Sciolytics/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/sciolytics/Sciolytics/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/sciolytics/Sciolytics/releases/tag/v1.0.0
