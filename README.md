<div align="center">

# 📚 Study Tools Platform

**A free, open-source study tool for students — flashcards, quizzes, games, and more.**

Built for GitHub Pages. Powered by a single config file. No coding required to customize.

[![Live Site](https://img.shields.io/badge/Live_Site-study.mrbsocialstudies.org-1669C5?style=for-the-badge&logo=google-chrome&logoColor=white)](https://study.mrbsocialstudies.org)
[![License](https://img.shields.io/badge/License-Educational_Use-22c55e?style=for-the-badge)](#license)
[![Version](https://img.shields.io/badge/Version-8.55.147-f59e0b?style=for-the-badge)](#)

---

**Are you a teacher?** Fork this repo and make it your own — any subject, any grade level.

👉 **[Teacher Setup Guide](docs/TEACHER-GUIDE.md)** — step-by-step instructions, no coding experience needed.

</div>

---

## ✨ What Students Get

### 📖 Study
| Activity | Description |
|----------|-------------|
| **Learn Mode** | Guided study sessions inspired by Seneca Learning. Short interactive slides with adaptive depth (3 tiers), an ungraded warm-up and a closing check, reflection prompts tied to a term the student just got right, Wiki Writer bonus challenge, 1.5x points multiplier |
| **Textbook** | Interactive reading with 4 reading levels (Quick/Clear/Full/Deep), collapsible sidebar navigation, vocab highlighting, key terms with tap-for-a-note, an optional Word colors switch that colors each section's new words by part of speech (noun, verb, adjective, adverb), pronunciation guides beside hard words at Quick and Clear, section pictures that open large when clicked, Primary Source quote boxes with a portrait, a plain-words line at Quick and Clear and a link to the source, Key Idea callouts, Quick Checks, an optional written question under a reading that goes to the teacher, optional Read More panels with the longer version of a section and a Read More Check that sends a written answer to the teacher, reading progress tracking, a highlighter with a "My highlights" list in the sidebar, and "Keep going" links at the end of each chapter |
| **Flashcards** | Anki-style spaced repetition with 3D flip animation, confidence rating, "Make Your Own Example", vocab tiers (must-know/encounter/bonus), and "Read in textbook" deep-links |
| **Short Answer** | Visual card-based question selector with topic images, color-coded categories, and key term chips. Answers save as the student types; **Save Response** sends a signed-in student's answer to the teacher, and an answer of 20+ words earns 20 study points once per question. Paste is blocked |
| **Source Analysis** | Primary source analysis using the SIFT method with scoring |
| **Typing Practice** | Monkeytype-inspired typing with full passages and per-term snippets; works with phone keyboards |
| **Resource Library** | Searchable vocabulary reference with mastery indicators, Simple Wikipedia and Wikipedia links, and teacher-curated "Go deeper" links (videos, challenge readings, reference articles) per category |
| **How to Study** | Interactive study strategies page with comprehension quiz and Study Smart badge |

### 📝 Practice
| Activity | Description |
|----------|-------------|
| **Practice Test** | 10-question mastery loop — tracks progress across sessions until every question answered correctly; wrong answers feed back to flashcards. Questions can be tagged core or extra: extras unlock once the core questions are answered right |
| **Fill-in-the-Blank** | One-at-a-time stepper with word bank or type-it mode |
| **Timeline** | Story threads where a unit has them: short chains of events put in cause order with the years hidden, then a choice of what connects each pair and a "why" line, with every thread shown on one line of years at the end. The full dated timeline opens as a bonus. Units without threads keep the dated timeline with shuffle, remove, and challenge mode |
| **Power Sort** | Tap each power into its branch or level of government (Legislative / Executive / Judicial, National / State / Both); untimed, explains every answer, replays missed items (1.25x analysis tier) |
| **The New Nation Map** | Unit 3's map of the United States around 1790: seven states from the story, the Northwest Territory, the first two capitals, and the rivers, lakes and mountains around them; Explore with a fact for every place and a "Whose land was this?" box linking to the Native Land map and its Greenville and Medicine Creek treaty pages, then a timed quiz whose perfect runs count for the leaderboard's Map Speed Run |

### 🎮 Games
| Activity | Description |
|----------|-------------|
| **Sort It Out** | Sort terms into category buckets with streak bonuses and speed timer (1.25x analysis tier) |
| **Who Am I?** | Guess the term from progressive clues — fewer clues = more points (1.25x analysis tier). Challenge mode: type the answer, every unit term in play, 1.5x points |
| **Four Corners** | Find the odd one out — 3 terms share a category, 1 does not belong (1.25x analysis tier) |
| **Map Quiz** | Click-on-the-map geography quiz with 3-strike hint system. Includes 1861 States & Territories map with Learn/Quiz modes and Union/Confederate/Border/Territory color-coding |
| **Lightning Round** | 60-second speed quiz with leaderboard |
| **Crossword** | Auto-generated crossword from vocabulary |
| **Quiz Race** | Timed 1v1 same-screen quiz race with leaderboard |
| **Wordle** | Guess the vocabulary term in 6 tries with definition clues |
| **Tower Defense** | 3D tower defense — answer vocab to earn coins, build towers, survive 10 waves |
| **Flip Match** | Memory matching — pair terms to definitions |
| **Hangman** | Classic word guessing with definitions |
| **Term Catcher** | Catch the falling correct term |

---

## 🧠 Smart Learning

- **Cross-activity weakness tracking** — wrong answers feed a shared tracker that surfaces weak terms across Flashcards, Practice Test, Fill-in-the-Blank, Lightning Round, and Typing Practice. Practice questions missed in Practice Test, Learn Mode and Tower Defense stay on a missed list until answered right
- **Nudges that are measured** — What to Do Next cards, one short toast per activity open or close (each at most once a day, with an Open button, leading with why it helps), a "Get your notebook ready" card in quiz week, and a log of which nudges each student followed, totalled on the dashboard
- **Spaced rereading** — each section's first-read date sets a reread schedule (about 2 and 7 days later, and just before the quiz); sections that teach a term a student keeps missing come up sooner
- **Auto study time tracking** — time in activities counts automatically; pauses on inactivity or hidden tab
- **Mastery gating** — Read > Study > Practice > Play flow: students read the textbook chapter before flashcards unlock, then master terms to unlock games. Vocabulary tiers (must-know/encounter/bonus) focus study on tested terms
- **Scheduled unlocks** — Optional per-unit `categorySchedule` opens categories on a calendar (e.g. one per week) so students who fall behind never get fully shut out. Mastery still accelerates ahead of the schedule
- **Achievement system** — unlockable badges with confetti for milestones
- **Guest mode** — parents and visitors can browse without entering a name

---

## 🏗️ Platform Features

<table>
<tr>
<td width="50%">

**For Students**
- Dark/light theme with Outfit font
- Settings gear with theme toggle, dyslexic font, and search
- Command palette (`/` or `Cmd+K`)
- OpenDyslexic font toggle
- Notebook Companion: core terms to tick off as they go in the notebook, missed questions, short-answer outlines, and a reread schedule counting down to the quiz, with a "Reread today" note on the home screen
- Study timer, notes, printable guide
- Music player with auto-shuffle, loop, playlist
- Deep linking to activities (`#activity-name`)
- Progress tracking (local + optional cloud sync)
- Personalized welcome screen and progress stats
- Quiz date with a days-left countdown on the unit home screen
- "Study an earlier unit" on the landing page, to review units from earlier this year

</td>
<td width="50%">

**For Teachers**
- Config-driven — one JSON file powers everything
- Optional quiz date countdown (`quizDate` in the unit config)
- Unit visibility in `units.json`: the newest unit whose `opens` date has arrived gets the landing page card, earlier ones sit under "Study an earlier unit", and `hidden` units never show
- Hidden teacher dashboard (via command palette), in six tabs (Overview, Students, Leaderboard, Responses, Feedback, Setup); Students opens with a list of who has not visited in a week, then a class view by period showing each student's reading, terms, test and which activities they used; Responses collects students' Short Answer, Read More, reading-question and wiki writing (filter by unit, class, source and question; star good examples; delete one), and Leaderboard makes slide pictures and looping race GIFs of the class standings and top ten
- Student progress table with edit/delete
- Leaderboard with teacher approval
- Class-vs-class competition view
- Analytics: activity popularity, weak topics, and which nudges students follow (Overview > Are nudges working?)
- Question Exporter — turn a unit's practice questions, vocabulary, fill-in-the-blanks, timeline and Power Sorts into Blooket or GiMKit CSVs, or build Canvas QTI quizzes (including short-answer essays, map questions with pictures, and a drag-and-sort Categorization question for New Quizzes from a Power Sort); questions are grouped under chapter titles, and a quiz from some chapters names them in its title and file name
- Privacy-first — [see privacy policy](study-tools/engine/privacy.html)

</td>
</tr>
</table>

---

## 📁 Project Structure

```
study-tools/
├── engine/                 # The app (don't need to edit)
│   ├── css/styles.css      # Theming via CSS custom properties
│   ├── js/core/            # App shell, progress, mastery, leaderboard
│   ├── js/activities/      # One file per activity (plugin system)
│   ├── tools/              # Study tools (notes, timer, music, export, Notebook Companion) + unit-content-check.js
│   ├── vendor/             # Self-hosted fonts, icons, Supabase SDK
│   └── index.html          # Main app shell
├── units/                  # Your content goes here
│   ├── units.json          # Unit manifest
│   └── early-republic/     # Example unit (complete reference)
│       ├── config.json     # Vocabulary, questions, timeline, theme, Go Deeper links
│       └── textbook.json   # Leveled textbook chapters, one per vocabulary category
├── dashboard/              # Teacher dashboard (standalone)
└── database/               # Supabase schema + migrations
```

> **To customize content**, you only edit files in `units/`. The engine reads your `config.json` and builds everything automatically.

---

## 🚀 Quick Start

### For teachers (no coding)

1. **Fork** this repo
2. Run `./setup.sh` to remove the example content and start fresh
3. Add your own vocabulary and questions to a `config.json` file
4. Enable GitHub Pages — your site is live

See the **[Teacher Guide](docs/TEACHER-GUIDE.md)** for the full walkthrough.

### For developers

```bash
# Clone the repo
git clone https://github.com/shiebenaderet/studytools.git

# Serve locally (any static server works)
cd studytools
python3 -m http.server 8000

# Open in browser
open http://localhost:8000/study-tools/engine/?unit=early-republic
```

No build step. No dependencies to install. Just HTML, CSS, and JavaScript.

Before a unit goes live, check it:

```bash
node study-tools/engine/tools/unit-content-check.js <unit-id>
node study-tools/engine/tools/reading-levels-check.js <unit-id>
```

The second command measures every textbook section at each reading level (Quick, Clear, Full, Deep) against [docs/READING-LEVELS.md](docs/READING-LEVELS.md).

Conventions for building units and changing the engine (phone keyboards, Go Deeper links, sync, testing) are in [CLAUDE.md](CLAUDE.md), which Claude Code also reads at the start of every session.

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML/CSS/JavaScript (no framework, no build step) |
| Fonts | [Outfit](https://fonts.google.com/specimen/Outfit) (self-hosted), [OpenDyslexic](https://opendyslexic.org/) (self-hosted) |
| Icons | [Font Awesome 6.4](https://fontawesome.com/) (self-hosted) |
| Cloud sync | [Supabase](https://supabase.com/) JS SDK (self-hosted, optional) |
| Hosting | [GitHub Pages](https://pages.github.com/) (free) |
| 3D | [Three.js](https://threejs.org/) (Tower Defense only, CDN) |

**Privacy:** All fonts, icons, and scripts are self-hosted. No third-party analytics, no cookies, no tracking. See the [privacy page](study-tools/engine/privacy.html).

---

## 🔒 Privacy & Security

- No student emails, passwords, or accounts
- No cookies, tracking, or third-party analytics
- All assets self-hosted (no CDN IP leakage)
- Guest mode for anonymous browsing
- Supabase RLS policies restrict data access
- COPPA school exception documented
- Teacher approval required for leaderboard visibility
- [Full privacy policy](study-tools/engine/privacy.html)

---

## 🙌 Student Contributors

Students who reported bugs or suggested improvements:

| Student | Contribution |
|---------|-------------|
| **Ahmad** | Found the leaderboard scoring bug where map quiz scores above 100% weren't being counted |
| **Fabian** | Reported Wordle display issue with abbreviated terms |
| **Tianyu** | Reported that misclicking blank space on map quizzes was incorrectly marked wrong |
| **Tianyu** | Reported that spam-clicking the answer on map quizzes skipped questions and marked them automatically |
| **Braden** | Reported that games and other activities stayed locked even after the scheduled unlock dates had passed |
| **Tianyu** | Lost his first-place progress after clearing his browser, which revealed a bug where logging in on a fresh device could overwrite a saved leaderboard score |
| **Brandon K** | Reported that Fill in the Blank's Next button stayed stuck after typing an answer, and that the answer box had no length limit |
| **Ali R** | Reported that Wordle ran out of words and started repeating them after a couple of minutes |
| **Kyler** | Suggested playing Hangman without the clue and revealing it afterward — now Hangman's **Hard Mode** |
| **Maddy W** | Pointed out the long pause after each correct colony on the 13 Colonies quiz and that correct colonies should stay colored, GeoGuessr-style — now **Maddy's Madness Mode** and sticky green colonies |
| **Tiffany** | Asked for GimKit-style games; the question exporter now confirms GimKit downloads on the page |
| **Anderson A** | Reported that Typing Practice let you type any word on a phone, which revealed that Android keyboards never sent the space bar to the site |
| **Tiffany N** | Asked for a harder Who Am I, which revealed that most clues contained the answer; now masked, plus a typed-answer **Challenge mode** |
| **Tiffany N** | Asked for a textbook highlighter, now with a "My highlights" list |
| **Anderson A** | Asked for more reading and study options after outgrowing the games; now **Go deeper** links in every chapter |
| **Tiffany N.** | Reported losing 14 hours of study time and her streak after logging back in, which revealed that a fresh login could overwrite saved study time and streaks |

> Want to be listed here? Report a bug or suggest an improvement to your teacher!

---

## 📄 License

For educational use.

</content>