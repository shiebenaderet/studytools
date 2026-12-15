# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [8.55.147] - 2026-12-15

### Changed
- **The length target on exported short-answer essays starts with a check mark:** "✅ Aim for three to four sentences." Requested by the teacher on Dec 15.

## [8.55.146] - 2026-12-15

### Changed
- **Short-answer essays in Canvas read like the class handouts.** Under the bold question there is now a length target ("Aim for three to four sentences.") and a thin line that separates the question from the help. The help uses the handouts' names, **Words to Use** and **Sentence Starters**. Blanks in starters are six underscores, so they read as blanks. A starter can show its job in bold (**Answer:**, **Evidence:**, **Explain:**) when the unit names it in a new optional `starterLabels` list beside `sentenceStarters`; Unit 3's six questions have them. Students see no change on the study site. Requested by the teacher on Dec 15. The line and the labels were not import-tested in Canvas before going live.

## [8.55.145] - 2026-12-15

### Fixed
- **Short-answer essays exported to Canvas were hard to read.** The question, the key terms and the sentence starters arrived as one run-on paragraph, because Canvas joins plain-text lines together. The Question Exporter now sends the stem as formatted text: the question in bold and one size larger (14pt), a bold **Key terms to consider:** line, and the sentence starters as a bulleted list under a bold label. The content is the same. Reported by the teacher on Dec 15 with a screenshot of the imported question. Quizzes already in Canvas keep the old look; export and import again to get the new one.

## [8.55.144] - 2026-12-15

### Added
- **A Power Sort can go on a Canvas quiz.** The Question Exporter has a new **Power Sort** source. For Canvas it builds one drag-and-sort **Categorization** question for New Quizzes, copied from a Categorization question Canvas itself exported (kept as `_canvas-fixtures/categorization-export.xml`). **Pick a quiz set: 4, 3 and 3** selects ten powers, four from the category with the most and three from each of the others, with exactly one check on another branch in each category; the selection can be changed in Refine. The question's instruction is written from the real counts ("Two categories get 3 powers each, and one category gets 4."), and Canvas scores it by category. The same powers export as multiple choice, one question per power with the categories as the three choices, for Blooket, GiMKit or Canvas. Works for both Unit 3 sorts. Requested by the teacher on Dec 15. Plan: `docs/plans/2026-12-15-power-sort-export.md`. Tested in a browser and against the package checker; not yet imported into Canvas.
- **Checks on another branch are marked in Which Branch?** Nine powers carry `"check": true` (override a veto, approve treaties, impeach, approve judges; veto, choose justices, pardon; rule on a law, rule on the president). Students see no change. The teacher should confirm the list.

## [8.55.143] - 2026-11-16

### Fixed
- **The Question Exporter stopped responding after an update.** Right after 8.55.142 went live, clicking Practice questions or Vocabulary did nothing for the teacher until the browser cache was cleared. GitHub Pages lets browsers keep files for 10 minutes, and a reload fetches the page fresh but can reuse a kept script, so the new page ran with the old `question-export-core.js`, which lacked the new chapter functions. The Question and Map Exporters now load every script with a per-visit stamp, as the dashboard already did, and the Question Exporter keeps working (without chapter numbers) even if an old core file is loaded. Reported by the teacher on Nov 16.

### Added
- **The Question Exporter shows the site version** under its name in the sidebar, so it is easy to tell whether an update has arrived.
- **`tool-pages-stamped.test.js`** fails if a teacher page (the exporters, the dashboard) loads a local script without a stamp.

## [8.55.142] - 2026-11-16

### Added
- **Chapter titles in the Question Exporter.** On the Refine step, each group of questions or terms is headed with its chapter number and title ("Chapter 1: Why the Articles Failed"), numbered in the textbook's order. When the selection covers some chapters but not all, the default Canvas quiz title names them ("Building a Government — Vocabulary — Chapter 1: Why the Articles Failed", or "Chapters 1–2"), and so do the CSV and Canvas file names (`...-vocabulary-ch1-blooket.csv`, `...-vocab-ch1-canvas.zip`). The title follows the selection until you type your own. The chapter numbers in the Canvas quiz's id also keep a Chapter 1 quiz and a Chapter 2 quiz from colliding when both are imported into one course. The unit title in the default quiz title drops "Study Tool". Rules in `question-export-core.js` with tests. Requested by the teacher on Nov 16.

## [8.55.141] - 2026-11-16

### Changed
- **Checks so today's mistakes stay fixed.** The teacher asked that the next unit and future revisions keep these in mind:
  - The content checker treats a right answer clearly longer than every wrong one as an **error** in a unit students can open (Unit 3, Revolution), so a revision cannot bring one back, and as a warning in a hidden unit still being built.
  - Raw screenshots (`Screenshot *.png` and similar) are git-ignored, since the repository is public; a screenshot must be looked at and renamed before it can be committed.
  - The project notes (`CLAUDE.md`) now say: shuffle practice-question choices in any activity that shows them, look at every image before committing, never change question text when fixing choices, and route every new nudge through the nudge log with a dashboard name.

### Security
- The three screenshots kept out of the repo on Nov 16 (a home address, a student activity record, a signed-in page) are now ignored by git, so they cannot be added by accident.

Requested by the teacher on Nov 16.

## [8.55.140] - 2026-11-16

### Changed
- **The dashboard's Class Rankings chart ranks the way students see it.** The line chart and class race showed each period's average score, so their order could differ from the students' leaderboard and the class graphics, which add points together. They now add points together by default, with the same "Rank class periods by" menu as the graphics to switch to averages; the note and tooltips say which is shown. The colours already matched the graphics. Requested by the teacher on Nov 16 (open item from the Nov 13 dashboard plan).

## [8.55.139] - 2026-11-16

### Fixed
- **Tower Defense shuffles the answer choices.** It shuffled which practice question came next but showed the choices in their stored order, so a student could learn where the right answer usually sat. Choices are now shuffled for every question, as in Practice Test, Learn Mode and Quiz Race. Tower Defense is only in the three hidden units, so no student has met this yet. Found while checking answer shuffling for the teacher on Nov 16.

## [8.55.138] - 2026-11-16

### Fixed
- **Practice questions no longer give away the answer by length.** In 10 Unit 3 questions and 7 Revolution questions, the right answer was at least 8% longer than every wrong choice, a tell a careful student can learn. Each now has a wrong choice at least as long, written to stay clearly wrong (for example "Impeachment powers" in place of "Veto powers" beside "Concurrent powers"). No question text changed, so students' progress on these questions is kept. Where the right answer sits was already spread evenly across the four places in both units. Unit 3: questions 0, 8, 11, 17, 24, 28, 36, 51, 52, 55. Revolution: 34, 35, 36, 37, 38, 40, 49.

### Added
- **The content checker warns about long right answers.** `unit-content-check.js` now flags any practice question whose right answer is at least 8% (and 2 characters) longer than every wrong choice. Unit 3 and Revolution pass; the three hidden units from last year have 48 such questions between them, to fix when they are rebuilt.

Requested by the teacher on Nov 16.

## [8.55.137] - 2026-11-16

### Added
- **Saved image files that were sitting outside the repo:** three Lincoln–Douglas debate pictures for the Civil War unit (`civil-war/images/events/`) and ten class-material screenshots from last spring in `early-republic/images/sources/` (a rubric, a map, a seal, handout pages). None is used by a unit yet. Three other screenshots in that folder were left out on purpose because they show personal information (a home address, a student activity record, a signed-in quiz page) and this repository is public. Requested by the teacher on Nov 16.

## [8.55.136] - 2026-11-16

### Changed
- **Leaving toasts fire however a student leaves an activity.** They used to appear only on the way back to Home, so a student who went from Flashcards to Learn Mode through the tabs never saw one; the teacher noticed nudges were slow to show up while testing. Now going to another activity, Tools or the Leaderboard counts too. Still one toast at a time: when a leaving toast shows, the next activity's opening toast is skipped; a toast never suggests the activity the student is already opening; and no toast follows for 2 seconds after **Open** is tapped. Requested by the teacher on Nov 16.

## [8.55.135] - 2026-11-16

### Security
- **The nudge log is checked before it is counted.** The dashboard's "Are nudges working?" table adds up logs read from the database, which a student with technical skill could edit. Nudge ids that are not short lowercase names (such as `__proto__` or `constructor`) are now ignored, counts must be whole non-negative numbers, and the totals are kept in an object with no prototype, so an edited log cannot break the table or the teacher's browser page. The sync merge rule drops the same ids. Tests in `nudge-core.test.js` and `progress-merge.test.js`. Found by an automated security review.

## [8.55.134] - 2026-11-16

### Added
- **Dashboard: Are nudges working?** A table on the Overview tab adds up every student's nudge log: for each card, toast and home-screen note, how many students saw it, on how many days, how often they followed it, and the follow rate, sortable by any column. The Class and Unit filters apply. It answers the teacher's question of whether nudges help, once two or three weeks of counts are in. Requested by the teacher on Nov 16.

## [8.55.133] - 2026-11-16

### Added
- **Nudges toward Notebook Companion.** A **Get your notebook ready** card in What to Do Next when a reread is due or a practice question is on the missed list, at the top of the list in the 7 days before the quiz; a toast after leaving Practice Test, Learn Mode or Tower Defense with new misses ("the questions you missed are on your Notebook Companion list"); a toast on finishing a textbook chapter to glue in its vocabulary half-sheet; and, in the last 3 days, the home-screen note reads "Quiz in N days: check your notebook".
- **Every nudge is counted.** Each student's device logs how often each card, toast and home-screen note was shown (at most once a day) and followed (clicked, **Open** tapped, or the suggested activity opened within 15 minutes), saved as `nudge_log` and synced with a merge rule that keeps the higher counts. Rules in `tools/nudge-core.js` with tests. Until now nothing recorded whether a nudge worked.

### Changed
- **Toasts are readable and rarer.** Each nudge toast is shown at most once a day, at most one when an activity opens and one when it closes, stays up about a second per 15 characters (5 to 15 seconds, was 3), wraps across the screen on phones, and has an **Open** button.
- **Toasts lead with why the step helps,** with points as a second line (six of nine were about points).
- **Missed terms point to Flashcards first,** which reviews exactly those terms; before, a student who had once tried Typing Practice was always sent there.
- **Privacy page** now lists textbook read and reread dates, the Notebook Companion checklist, and the nudge log.

### Fixed
- **What to Do Next went stale.** It was drawn once per page load, so "Read Chapter 1" stayed after the chapter was read. It is now redrawn each time Home opens.
- **"Last used" dates were saved only on the way back to Home,** so a student who went from one activity straight to another had none, and "you haven't tried X in N days" could be wrong. They are now saved when an activity opens too.
- Removed a nudge function nothing called.

Requested by the teacher on Nov 16. Plan and toast wording: `docs/plans/2026-11-16-nudges.md`.

## [8.55.132] - 2026-11-16

### Added
- **Notebook Companion, a new page under Tools.** It tells each student what to put in their notebook before the quiz, from how they have been studying, in four parts:
  - **Read and reread:** sections to reread now, sections not yet read in the open chapters, and the next rereads with dates. A section comes back about 2 days and about 7 days after its first read, and in the 2 days before `quizDate`; one that teaches a term the student has missed twice or more since last reading it is due right away. Sections read before today count from the chapter's `categorySchedule` date.
  - **Vocabulary checklist:** the core terms with definitions, by chapter, to tick off as each vocabulary half-sheet is glued in. Ticks save and sync (`activity_notebook`; for each term the later tick or untick wins). Terms missed twice or more and mastered terms are marked.
  - **Questions you have missed:** practice questions missed in Practice Test, Learn Mode or Tower Defense and not yet answered right, with the answer behind **Show answer**.
  - **Short-answer outlines:** each short-answer question, which the quiz uses too, as an empty Claim / Evidence / Evidence / Reasoning frame with the terms to use and the sections to reread.

  **Print this list** prints all four parts. When a reread is due, a small **Reread today** note next to the quiz countdown on the unit home screen opens the page. The site cannot send notifications, so reminders appear only when a student opens the unit. It works in every unit with a quiz date and needs no config. Rules in `tools/notebook-core.js` with tests (`notebook-core.test.js`). Requested by the teacher on Nov 16. Plan: `docs/plans/2026-11-16-notebook-companion.md`.

## [8.55.131] - 2026-11-16

### Added
- **The textbook remembers when each section was read, and marks rereads.** Reading progress only said whether a section was read, not when, so nothing could space out rereading. Marking a section read now also saves the date (`readAt`), and a section that is due for a reread on Notebook Companion's schedule shows **Mark as Reread** instead of "Section Complete", which saves the reread (`rereads`). Both sync between devices: the earliest first-read date wins, and rereads from a phone and a Chromebook add up (the newest 10 per section are kept). Tests in `progress-merge.test.js`. Requested by the teacher on Nov 16.

## [8.55.130] - 2026-11-16

### Changed
- **Learn Mode and Tower Defense now record missed practice questions.** Until now only Practice Test kept a list of the questions a student missed, so a student who practiced mostly in games had almost none on record. A miss in either activity now goes on the same list (`MasteryManager.noteQuestionWrong`), and a right answer anywhere still takes it off. Quiz Race is left out because two students share one screen there. The list feeds the new Notebook Companion page. Requested by the teacher on Nov 16.

## [8.55.129] - 2026-11-16

### Added
- **"Study an earlier unit" on the landing page.** The landing page shows only the current unit, so once Unit 3 opened, Revolution was reachable only from a saved link. A fold under the current unit's card now lists the units that opened earlier this year, newest first, each with a "Review" link. It shows only units that have opened and are not hidden or drafts, so last year's units and future units stay off the page, and it is not drawn at all when there is no earlier unit. The rule lives in `UnitAccess.earlierUnits` with tests. Requested by the teacher on Nov 16.

## [8.55.128] - 2026-11-15

### Fixed
- **Unit 3 fact check: 24 wording fixes** before the unit opens on Nov 16. Five checkers, one per chapter, read every reading at all four levels, the Read Mores, quotations, vocabulary, practice questions, short answers and typing passages against primary sources (Madison's notes, the Constitution, Founders Online, treaty texts). All 60 practice-question answer keys and about 50 quotations were correct. The fixes, each approved by the teacher:
  - **Chapter 1:** the typing passage no longer says Congress could not raise an army or settle fights between states (Article IX allowed both); Leonard Richards found that towns deep in debt were no more likely to rebel, not that "few were in debt"; Jefferson's "demigods" note keeps his objection to the secrecy rule; the population figures say "By 1790."
  - **Chapter 2:** South Carolina and Georgia said they would not *join* the new union over the slave trade, not "leave" it, matching the chapter's Read More; a practice explanation no longer says the compromises "got all the states to sign."
  - **Chapter 3:** "We the People" was already in the August 6 draft, so the Read More, Deep reading and check now say Morris replaced the list of states with "the United States"; the July 17 vote was on cancelling state laws that went against national laws or treaties, not "any state law"; voters for the ratifying conventions were men who owned property or paid taxes, nearly all white; Marbury was the first time the Supreme Court struck down a federal law, not its first use of judicial review (vocabulary, practice and Power Sort); the Checks and Balances Read More no longer says judicial review came "not from the delegates," only that the Constitution does not spell it out; the amendment explanation says how every amendment so far was proposed and that 27 have been ratified; only a president can veto "a bill passed by Congress"; "almost no army and no navy," matching the rest of the unit; impeachment is for "serious wrongdoing," not only "serious crimes."
  - **Chapter 4:** the treaty *protected* the Nisqually people's right to fish rather than "gave" it, because tribes kept rights they already had (*U.S. v. Winans*, 1905), in the readings, the Read More and the "Tell Mr. B" question; the Clear Read More says the United States promised to protect rights the tribes kept; the Treaty of Point Elliott reached north to the Lummi, near Canada (with a pronunciation guide); the short-answer example says "Washington's treaty tribes," since not all 29 tribes signed treaties.
  - **Chapter 5:** Madison argued against a bill of rights during ratification, not in Philadelphia; the Fourteenth Amendment made "almost everyone" born here a citizen; Prohibition was ratified in 1919 and began in 1920; "many" Anti-Federalists, not all, held out for a bill of rights; George Mason refused to sign "partly" over the missing bill of rights.

Approved by the teacher on Nov 15. One more finding (citizenship before 1924) was left as is at the teacher's call. Plan: `docs/plans/2026-11-14-unit3-fact-check.md`.

## [8.55.127] - 2026-11-14

### Added
- **"Whose land was this?" on the New Nation map.** The map shows the United States as it saw itself in 1790, so the teacher asked for a way to see Native homelands without crowding the map. Explore now ends with a short box, styled like Go Deeper, that links in a new tab to the Native Land Digital map and to its pages outlining the land taken in the Treaty of Greenville (1795) and the Treaty of Medicine Creek (1854), the two treaties in the unit's readings and story threads. The box says the map was made with help from Native communities, that borders overlap, and that it is not an official map.

Requested by the teacher on Nov 14.

## [8.55.126] - 2026-11-14

### Fixed
- **Four accuracy fixes in Unit 3,** found in a content audit before the unit opens:
  - **Shays' Rebellion:** "Congress had no army" becomes "almost no army and no money to pay one," matching the readings. Congress had a small army on the frontier and voted to raise more troops in 1786, but could not pay them. Changed on the timeline card and thread link, a practice-question explanation, the short-answer rubric and exemplar, the Response Builder evidence sentence and a Read More check.
  - **Treaty of Greenville timeline card:** "promises the land north of the line is theirs" becomes "gives up its claim to their land beyond the line," the wording of the treaty's Article 4.
  - **Power Sort:** "Spending bills start in the House" becomes "Bills to raise taxes must start in the House," which is what the Constitution requires; spending bills start there only by custom.
  - **New Nation map, Appalachian Mountains:** "tens of thousands of settlers" by 1790 becomes "more than 100,000 people" in Kentucky and Tennessee, from the 1790 census.

Approved by the teacher on Nov 14.

## [8.55.125] - 2026-11-13

### Changed
- **Unit 3's story threads have clearer links.** Reviewing the threads before they went live, the teacher said some connections would not be clear to 8th graders. About half the links skipped a step or joined events that did not cause each other.
  - **Two new cards fill the skipped steps,** so students place the step themselves: "States raise taxes to pay war debts" (1780s) between the Articles and Shays' Rebellion, and "Native fishers are arrested in the Fish Wars" (1960s), naming Billy Frank Jr., between the Treaty of Medicine Creek and the Boldt decision.
  - **Thread 3 is rebuilt:** Northwest Ordinance, Treaty of Greenville, Treaty of Medicine Creek, the Fish Wars, the Boldt decision. The step from Greenville to Medicine Creek is a repeated pattern, not a cause, so it asks "What pattern repeats in these two?" instead of "What connects these two?"
  - **Plainer wording:** each choice is a short "because" phrase, and each "why" line is two short sentences that explain hard words where they appear ("Electors, people each state picked to vote for president..."). The last link of thread 2 now names the real cause of the Bill of Rights: the promise made to win ratification.
  - **Need a hint?** on every link points to the clue on the cards without giving the answer.
- The two new cards appear only in threads: not in the dated bonus, the question exporter or the printed study sheet, since "1780s" and "1960s" have no exact date to quiz on.

### Added
- Link `hint`, link `type: "pattern"`, and event `threadOnly` and `sort` fields, documented in the teacher guide and checked by the content checker.

Requested by the teacher, and the final wording approved, on Nov 14.

## [8.55.124] - 2026-11-13

### Changed
- **Unit 3's timeline is now three story threads.** The teacher found the 19-event timeline confusing, with many events in the same year, and asked for students to put events in logical order to tell the story rather than to memorize dates. The ten core events are split into three short threads, each a chain in which every event led to the next:
  1. Why a new government? (the Articles, Shays' Rebellion, the Convention)
  2. From plan to government (signing, the ninth state, Washington, the Bill of Rights)
  3. Land, treaties and the supreme law (the Northwest Ordinance, the Treaty of Medicine Creek, the Boldt decision)
  - Students put a thread in story order with up and down arrows, with each event's description showing and the years hidden. Because every link is a real cause, the story order and the date order always agree.
  - On a wrong check, the first pair out of order is marked with a nudge ("Could this happen before that? Read both cards again.") and they try again. No penalty.
  - Once the order is right, the teacher asked that students connect each step themselves: they choose what connects each event to the next from three choices. A wrong choice is crossed out; the right one shows a "why" line the teacher approved.
  - When all three threads are done, a screen lays every event on one line of years, showing that the threads overlap: the Northwest Ordinance passed while the Convention met.
  - The full timeline of all 19 events, ordered by date with years shown, opens as a bonus once the three threads are done.
- Units without threads keep the dated timeline as before.

### Added
- `timelineThreads` in a unit's config, documented in the teacher guide. The content checker reports a thread whose events are missing or out of date order, a missing link or wrong choice, and warns when the right cause is the longest choice. Thread progress merges across devices: a thread finished on either stays finished.

Requested by the teacher; threads, lines, rules and the wrong choices for each link approved Nov 14.

## [8.55.123] - 2026-11-13

### Added
- **The New Nation Map for Unit 3.** The leaderboard's Map Speed Run tab was empty in Unit 3 because the unit had no map. The teacher asked for a map with fewer places to click than last year's states and territories quiz, and with features such as the Mississippi River. Built on the eastern United States base map the site already had, it shows the country around 1790 with fifteen places the teacher approved:
  - seven states from the story (Massachusetts, Virginia, New Jersey, Connecticut, New Hampshire, Rhode Island, Pennsylvania), the Northwest Territory, Philadelphia and New York City;
  - the Mississippi and Ohio rivers, the Great Lakes, the Appalachian Mountains and the Atlantic Ocean.
  - **Explore** labels every place and shows a two- or three-sentence fact when a place is tapped, on the map or in a list of all fifteen. Spanish Louisiana, Spanish Florida and British Canada are labeled for context. Maine and West Virginia are drawn as part of Massachusetts and Virginia, as they were in 1790.
  - **Map Quiz** asks for all fifteen in a random order and is timed. A wrong state answer says which state was tapped; a tap in open water on a state question is ignored. A tap just outside the border of a small state such as Rhode Island counts for it, since those states are smaller than a fingertip on a phone.
  - A perfect run earns the leaderboard's map bonus, the same as Unit 2's 13 Colonies map.
- **The leaderboard hides Map Speed Run in a unit that has no map,** instead of showing an empty board.

Requested by the teacher.

## [8.55.122] - 2026-11-13

### Changed
- **Power Sort is larger, clearer and has symbols.** The teacher asked for bigger text and symbols or colour for contrast.
  - The statement to sort is about half again as large (30 px on a Chromebook), bin names went from 14 to 22 px and the hint under each from 11 to 16 px.
  - Each bin has its own colour and its own symbol: a capitol, a person in a tie and scales for the three branches; a flag, a map pin and a handshake for National, State and Both. Colour is never the only cue.
  - Bins are tall tiles with a solid border in place of three look-alike dark boxes, and each shows how many items it holds so far.
  - After an answer, the right bin gets a tick and a wrong choice gets a cross on the tile itself, and the bin that was not involved fades back.
  - On a keyboard, the number keys 1 to 4 choose a bin.
  - The end screen is a finished chart: every item listed under the bin where it belongs, with the missed ones marked, to study from.
  - The Next button and the progress bar were the unit's dark navy on a dark page and could barely be seen; both now show.
- A bin in `powerSorts` can name its symbol with `"icon"`. Unit 3's six bins have one; a bin without gets a plain shape.

Requested by the teacher.

## [8.55.121] - 2026-11-13

### Fixed
- **A score could fail to submit on page load with an error in the console.** When a signed-in student's first sync returned before the rest of the site's scripts had loaded, the leaderboard code looked for a part of the site that did not exist yet and stopped with "StudyEngine is not defined". It now waits; the regular 30-second sync submits the score. Found by a test that answers the first sync instantly, which a fast connection can also do.

## [8.55.120] - 2026-11-13

### Changed
- **The teacher's own visits are no longer counted.** The teacher reaches the dashboard through the study site and tries activities with a test account, and every page load was recorded as a student visit: it showed in Recently Active, in "studied this week" and in the daily bars. The site now records no visit from a browser that is signed in to the teacher dashboard. Progress and written answers from the test account still save, so the teacher can keep testing as a student would. Students are not affected: they have no dashboard sign-in.

Asked for by the teacher. Visits already recorded stay until they age out of the last 24 hours and the last 7 days.

## [8.55.119] - 2026-11-13

### Changed
- **Recently Active lists students, not visits.** The site records a visit on every page load, so one person opening the site eight times filled the whole panel; the teacher saw eight rows of their own test account. Each student now has one row, with how many times they opened the site in the last 24 hours and when the latest was. A line above says how many students that is.
- **"Typical Visit" is replaced by "Typical Student".** With real data the card read "1 min". A visit's length is saved only when the page closes cleanly, which phones and Chromebooks often skip, and every page load starts a new visit, so visit lengths say little. The card now shows the middle value of active study time among students who have studied in the unit, which the site measures reliably.

Reported by the teacher. Checked against stand-in data.

## [8.55.118] - 2026-11-13

### Changed
- **Privacy page:** "Your teacher can see…" now says the teacher can see which activities a student uses and for how long, to match the dashboard's class view and the per-day activity time added in 8.55.117. The Study time row was updated in that version.

Asked for by the teacher before publishing.

## [8.55.117] - 2026-11-13

### Added
- **The site records the time spent in each activity on each day.** Until now it kept one day of minutes per activity and overwrote it the next day, so the teacher's class view could show only the last day's figure. Each student's progress now holds the time in each activity for each of the last six weeks (`activityTimeByDay`), counted the same way as study time: only while the student is active.
  - The class view's **Used** column shows the total for the days in view ("Wordle · 40 min") wherever these totals exist, and falls back to the last-day figure for time before this version. Pointing at an activity says which it is.
  - A new note, **Mostly games this week**, appears when games are more than half of a student's timed minutes and at least 10 minutes.
  - Two devices are combined by keeping the larger figure for each day and activity, so syncing never counts the same minutes twice.
- The privacy page's Study time row now says that time in each activity per day is kept for six weeks.

Approved by the teacher with the class view. Totals start counting from the day this version goes live.

## [8.55.116] - 2026-11-13

### Changed
- **The Students tab's table is now a class view, one fold per class period.** The teacher asked for an easier way to see each period: who has and has not been active, and what students do when they are on the site.
  - Each period is one line to click, with its counts: students, how many visited this week, how many are away or not started, games only, no reading, no flashcards.
  - Inside, one row per student: last visit, visits, textbook sections read, must-know terms mastered, best practice test, what they used, and a note. Sections and terms are counted against the chapters open so far, for the unit in the Unit filter.
  - **Used** lists each activity the student used in the last seven days (or in the From and To dates), marked Reading, Study or Game by an icon and a coloured edge, with the minutes from the last day they used it.
  - **Note** says what to look at: "No visits yet", "Away 9 days", "Games only this week", "No reading yet", "No flashcards yet". Students with a note come first, and every column sorts.
  - The pen still opens the edit window. With one class chosen in the Class filter, its fold opens by itself.
- The Class column and the all-time Study Time column are gone from this table; class is now the fold, and study time is on the Leaderboard tab.

Requested by the teacher. Checked against stand-in data; the live data could not be seen from here.

## [8.55.115] - 2026-11-13

### Changed
- **Scores and approvals shows what is waiting and folds the rest away.** The list was one long table with pending and approved scores mixed. It now opens with **Waiting for your approval**, holding only the pending scores, and puts the approved ones under an **Approved (74)** line that opens on a click. It stays open or closed as you left it while you approve scores. The button reads "Approve all 7 waiting" and switches off when nothing is waiting.
- The list reads every score when "All Units" is chosen, not the first 1,000.

Requested by the teacher.

## [8.55.114] - 2026-11-13

### Fixed
- **Class names were cut off in the Class Race.** The chart gave names a fixed width, so "Period 2 US History" lost its first letters. The name column is now as wide as the longest class name. The slide pictures and GIFs size their name column the same way.

### Added
- **Save as a GIF** beside the Class Race's play button. The teacher looked for the export on the race itself; the buttons were further up the tab under Graphics for class. The new button makes the class race GIF, ranked by average as that chart is, and moves the page to the preview.

### Changed
- The Class Rankings chart and Class Race now use the same colour for each class period as the slide pictures and GIFs.

Reported by the teacher.

## [8.55.113] - 2026-11-13

### Fixed
- **The dashboard read stored times eight hours late.** The teacher saw eight visits by their own test account under Recently Active, all marked "Just now", while not on the study site. The visits were real but hours old. The database keeps these times in UTC without a zone marker, and the dashboard read them as Pacific time, so any visit from the last eight hours looked as if it had not happened yet and was shown as "Just now". Times are now read as UTC.
  - Recently Active shows the true age of each visit.
  - Students Studying Each Day counted any visit after 4 pm Pacific on the next day. Evening study is now counted on the evening it happened.
  - "Last active" on the Students tab, the last-visit dates under Needs a nudge, and the dates on feedback and class codes had the same shift.

Reported by the teacher. Reproduced with stand-in data in a browser set to Pacific time; the live rows could not be seen from here.

## [8.55.112] - 2026-11-13

### Added
- **"Needs a nudge" on the dashboard's Students tab.** The tab now opens with a card for each class period listing the students who have not visited the study site in the last seven days, with the date of each one's last visit. Students who have never visited come first. **Copy names** copies one period's list and **Copy every period** copies them all, ready to paste into a note or an email. The Class filter narrows it to one class; the date filter does not change it.

Proposed to the teacher with the dashboard refinements and approved.

## [8.55.111] - 2026-11-13

### Added
- **The Friday race, as a GIF.** **Graphics for class** on the dashboard's Leaderboard tab has two more buttons. **Class race (GIF)** and **Top ten race (GIF)** each save a looping animation, 1280 by 720, of scores growing day by day from the unit's first day to now, with bars sliding past one another when the order changes. It runs about 10 to 15 seconds and pauses on the last day. A GIF plays by itself in Google Slides, a Canvas page or an email.
  - Same rules as the pictures: the unit in the Unit filter, approved students only, first name and last initial, class periods ranked by points added together unless the menu says average. The From and To dates limit the days shown.
  - The last frame uses the live scores, so it matches the pictures and the student site.
  - The GIF is written by the dashboard itself (`class-graphics.js`), with no outside library and nothing uploaded. Each frame stores only the part that changed, which keeps a class race under 1 MB and a top ten race at a few MB.
- `class-graphics.test.js` checks the GIF writer by decoding its output with a separate decoder, and checks the name rule and the race's order and values.

Requested by the teacher (a way to export the study graphic to show each Friday).

## [8.55.110] - 2026-11-13

### Added
- **Slide pictures of the leaderboard.** The dashboard's Leaderboard tab has a new **Graphics for class** section with two buttons. **Class standings picture** and **Top ten picture** each save a 1920 by 1080 PNG to the Downloads folder, ready to drop into a slide, with the unit's name, the date and a line saying what the numbers measure. A preview appears on the page.
  - They cover the unit in the Unit filter (the current unit unless another is chosen). With a class chosen in the Class filter, the top ten is that class's.
  - Only students whose scores are approved appear, by first name and last initial, the same rule as the leaderboard students see. A name stored in full is shortened before it is drawn.
  - Class periods are ranked by points added together, as on the student site; a menu switches to average points per student.
  - Each class period keeps one colour from week to week, and the colours were checked for colour-blind separation.
  - The pictures are drawn in the browser. Nothing is sent to another service.

Requested by the teacher (a leaderboard graphic).

## [8.55.109] - 2026-11-13

### Fixed
- **The rankings chart and the Replay were missing most days.** Both read the daily score snapshots, which hold one row per student per day, and both hit the same 1,000-row limit fixed in 8.55.106. The Class Rankings chart and Class Race showed only about the first ten days of a unit, and the Leaderboard Replay offered only the newest day or two. Both now read every day, for the unit chosen in the filter.

### Changed
- The Class Rankings chart says what it measures (each period's average score per approved student), and the race bars and the chart's pop-up label their numbers "pts".

Found while preparing the Friday graphics the teacher asked for. Checked against a stand-in database with 40 days of scores; the live data could not be seen from here.

## [8.55.108] - 2026-11-13

### Changed
- **Every number on the dashboard's Overview says what it counts.** The teacher could not tell what the bare numbers meant. The four cards now read "114 students, signed up", "58 students, studied this week, out of 114", "212 hours, total study time" and "12 min, typical visit", each with one line underneath saying what was counted.
- **Daily Activity is now "Students Studying Each Day."** The bars used to count visits, so a student who opened the site three times counted three times, and the number had no label. Each bar is now the number of different students that day, with the count of visits beside it, and a line above the chart says which days and classes it covers.
- Class Standings totals are labelled "pts", and each class shows how many students have a score and their average.

Reported by the teacher.

## [8.55.107] - 2026-11-13

### Changed
- **The teacher dashboard opens on the current unit.** Scores have always been kept per unit, and a student starts each new unit at zero, but the dashboard's Unit filter opened on "All Units" and so mixed every unit's scores together. It now opens on the unit students are in: of the units students can see, the one whose `opens` date in `units.json` is the latest that has arrived. That unit is marked "(current)" in the menu, and "All Units" is still a choice.

Requested by the teacher ("scoring should reset each unit").

## [8.55.106] - 2026-11-13

### Fixed
- **Teacher dashboard was reading only the first 1,000 rows of its largest tables.** The database returns at most 1,000 rows per request, and the progress and sessions tables are much larger, so totals and averages were worked out from a fraction of the class. The dashboard now pages through every row on the Overview, the Students table and the per-unit section. The clue was the Overview's "Avg Session Length" of 175 minutes, which was the total study time divided by exactly 1,000 sessions.
- The Students table's **Vocab Mastered** and **Best Test** columns, and the per-unit averages, looked for progress under the wrong names and so showed 0 or a dash for everyone. They now read flashcard mastery and practice test scores.
- **Avg Session Length** is replaced by **Typical Visit**: the middle value of visits between one minute and three hours, so visits that were never closed and tabs left open all day no longer distort it. Total Study Hours now uses active study time unless a date range is set.

### Changed
- The "Activity Usage" section, which the teacher found confusing, is rebuilt as **By unit and class period** on the Students tab. For each unit it shows how many students have started, their average must-know terms mastered and best practice test, a table by class period (enrolled, started, who has not started by name, and the two averages), and the activities students have opened under their real names. The site's own record-keeping entries (streak, study days, daily time and so on) are no longer listed as activities.

Reported by the teacher. Checked against a stand-in database with more than 1,000 rows per table; the live data could not be seen from here.

## [8.55.105] - 2026-11-13

### Changed
- **Teacher dashboard regrouped from eleven tabs to six.** Nothing was removed; sections moved.
  - **Overview** keeps the headline numbers, daily activity and recently active students.
  - **Students** now also holds Activity Usage and Vocab Insights, below the student table.
  - **Leaderboard** now holds what were three places for the same rankings: the Scores tab (approvals), the Leaderboard tab (what students see), and Overview's Class Standings, rankings chart and Replay. Overview's Top Students table repeated "What students see" and is no longer shown.
  - **Responses** gains **Wiki entries** as a choice in its Source filter, replacing the Wiki Entries tab.
  - **Setup** holds Class Codes and Schedule.
  - **Feedback** is unchanged.
- The Class, Unit and date filters are hidden on Feedback and Setup, which never used them.

Requested by the teacher, who said the dashboard was getting unwieldy. Plan: `docs/plans/2026-11-13-dashboard-cleanup.md`. Checked against a stand-in database with sample rows; the teacher's sign-in and live data are needed to check it for real.

## [8.55.104] - 2026-11-13

### Fixed
- **Wordle ran out of words.** It used only must-know, one-word terms, which left seven words in Unit 1 and would have left four in the first week of Unit 3, and it avoided only the most recent half of them. It now uses every one-word term of 4 to 12 letters in the student's open chapters (vocabulary of any tier, plus the textbook's one-word key terms, shown with their notes), plays the whole list before any word repeats, and remembers what has been played between visits. Unit 1 goes from 7 words to 15; Unit 3 from 14 to 62, with 12 in its first week. If a clue uses the answer itself, that word is blanked out. Suggested by a period 3 student.

## [8.55.103] - 2026-11-13

### Fixed
- Teacher dashboard: the tab bar no longer runs off the side of the page. Eleven tabs did not fit on one line, so the bar overflowed, the last tabs sat outside the page and long labels broke onto two lines. The bar now wraps onto a second row, each label stays on one line, and the active tab is shown as a filled pill. Reported by the teacher.

## [8.55.102] - 2026-11-13

### Added
- **Written questions on the brief readings.** A textbook section can end with one optional question (`prompt`), shown as a "Tell Mr. B" box under the reading and above Mark as Read. It is the same at every reading level, never blocks Mark as Read or the unlock, and earns no points. The answer saves on the device as the student types; Send puts it in the dashboard's Responses tab under a new **Reading** label, with its own choice in the Source filter. A guest's answer stays on the device. Answers combine across two devices the way Read More answers do. Requested by the teacher; decisions in `docs/plans/2026-11-11-reading-questions.md`.
- Unit 3 has five, one on each chapter's last section, approved by the teacher.
- The database script `migrate-responses-reading.sql`, which the teacher ran on November 13, lets the database accept the new kind of answer.

## [8.55.101] - 2026-11-13

### Changed
- Unit 3: the Three-Fifths Compromise flashcard picture is cropped to the kneeling figure and its banner. The full sheet, with its columns of small print and the scanner's color bar, stays in the textbook. Requested by the teacher.

## [8.55.100] - 2026-11-13

### Added
- Unit 3 flashcard pictures for 30 of the 50 terms. Fifteen are new public-domain pictures from Wikimedia Commons and the National Archives (for example the 1832 "King Andrew the First" cartoon for veto, the 1868 impeachment trial, and an 1892 map of reservations). Fifteen reuse a picture already in the unit's textbook. No two terms share a picture. The other 20 terms are ideas with nothing concrete to show. Pictures appear on flashcards, in Learn Mode and on the Resources page. Sources are listed in the unit's `images/CREDITS.md`. Reviewed by the teacher.

## [8.55.99] - 2026-11-13

### Added
- Teacher dashboard, Responses tab: each answer has a trash icon that deletes it after a confirmation. There was no way to remove a test answer or one sent by mistake. Only a signed-in teacher can delete, which the database already enforced. The student's own copy stays on their device. Requested by the teacher.

## [8.55.98] - 2026-11-13

### Changed
- Unit 3: Chapter 3 (Inside the Constitution) now unlocks on November 23, not November 19, to match the Power Sort lesson. The practice question "What does the Supremacy Clause say?" moved from Chapter 3 to Chapter 4 (Treaties and Sovereignty), where the clause is taught. Requested by the teacher after reviewing the lesson plans.

## [8.55.97] - 2026-11-13

### Added
- **Core and extra practice questions.** A practice question can be tagged `"tier": "extra"`. Extra questions stay hidden until the student has answered every core question in their open chapters right once, so every student meets the questions that matter most first. Practice Test says how many extras are waiting. Learn Mode, Quiz Race and Tower Defense follow the same rule, and a right answer in Learn Mode or Tower Defense counts toward it. Untagged questions are core, so other units are unchanged. Requested by the teacher, who asked whether 60 questions was too many and proposed a core set with the rest unlocking after mastery.
- Unit 3: 32 of its 60 practice questions are core and 28 are extra, split by the teacher (5 to 9 core per chapter).
- `question-tiers.test.js`, and a content-check rule for the `tier` field.

## [8.55.96] - 2026-11-13

### Changed
- Unit 3 practice questions: answer choices reworded in 30 questions so the right answer no longer stands out as the longest. It was the single longest choice in 44 of 61 questions and more than 10 characters longer than any other in 24; it is now the longest in 15 of 60 and never by more than 10 characters. Wrong answers were lengthened to match, and the right answer was shortened in three questions (Shays' Rebellion, the Northwest Ordinance, the Great Compromise). No question, right answer's meaning or explanation changed. Found in the review of the starting-check plan; reviewed by the teacher.
- The right answers are now spread evenly across the four positions (they were the first choice in 48 of 61). The site already shuffles choices on screen; this matters for quizzes exported to Canvas, which keep the stored order.

### Removed
- The Unit 3 practice question on Tinker v. Des Moines. Students argue that case in class before they learn how the Court ruled. Requested by the teacher.

## [8.55.95] - 2026-11-13

### Fixed
- Privacy page corrected to match what the site does. It said the site collects a first name; the sign-up form asks for first name and last initial. It now also lists the recovery word (stored scrambled), highlights and Learn Mode reflections, written answers sent to the teacher, and feedback reports with browser type and screen size. "Who Can See Your Data" no longer implies the database key is private: it says written answers and feedback are readable only by the teacher, and that names, progress and scores are not protected by individual passwords. The deletion section mentions Reset My Progress, and the COPPA line states what is and is not asked for without a legal conclusion. Found in the review of the starting-check plan; wording approved by the teacher.

## [8.55.94] - 2026-11-13

### Changed
- Unit 3 (Building a Government) now opens to students on Monday, November 16, not November 13. The unit's opening date and its first chapter's unlock date both moved. Students take an ungraded starting check in Canvas at the start of class on Monday, before they begin the unit. Requested by the teacher.

## [8.55.93] - 2026-11-12

### Added
- Unit 3 **Go Deeper** links: 32 links across the five chapters (six or seven each), shown on the Resources page and in the "Keep going" box at the end of each textbook chapter. They are PBS LearningMedia and PBS clips first, then one fast-paced video per chapter, Britannica Kids and National Archives readings, American Yawp sections marked as a challenge, and Washington sources on the Medicine Creek treaty for Chapter 4. Every link opens in a new tab and nothing is embedded. Approved by the teacher on Nov 12; the vetting table is in `docs/plans/2026-11-11-unit3-go-deeper.md`.

## [8.55.92] - 2026-11-12

### Fixed
- Progress sync between two devices, three problems found in code review. All three were already on the live site.
  - **Streaks.** A student who studied yesterday on one device and signed in on another today could have the new 1-day streak replace the real one. The fix in 8.55.67 covered only two copies from the same day. When one copy is from the day before the other, the streak now carries on from the older copy (19 days yesterday plus today is 20). The same rule applies to the Learn Mode streak.
  - **Weak terms.** A term cleared by Typing Practice on one device came back at the next sync from another device, and a lower count could replace a higher one. Misses and clears are now recorded with a time, a term cleared after its last miss stays cleared, and the higher count is kept.
  - **Needless uploads.** Term mastery, Learn Mode records, weak terms and badges were rewritten and sent to the database at every sign-in even when nothing had changed. They are now compared by content first.

## [8.55.91] - 2026-11-11

### Fixed
- Textbook, two problems found in code review:
  - A "Read Chapter N" link (the home suggestion, or the prompt in flashcards) opened the chapter at its first section even when the student had already read part of it. It now opens at the first section they have not read.
  - An enlarged picture stayed on screen if the student left the textbook with the keyboard or the Back button while it was open. Leaving the textbook now closes it.

## [8.55.90] - 2026-11-11

### Changed
- Typed answers: short answers get less slack for typos than 8.55.84 gave them. Code review found that "code" was accepted for "cede" and "republican" for "republic." Answers under 5 letters now need the exact letters, 5 to 9 letters allow one typo, 10 to 12 allow two, 13 to 19 three, and longer ones four. The forgiveness for hyphens, spacing and number forms ("3/5 Compromise") is unchanged. A typo that happens to spell a different real word outside the unit's terms ("convection" for "convention") is still accepted.

## [8.55.89] - 2026-11-11

### Fixed
- Learn Mode, three problems found in code review of the changes in 8.55.86, before any of it went live:
  - In a warm-up fill-in question, tapping an answer and then **I don't know yet** within a second and a half counted the question twice and skipped the next one unseen. Each question now reports one result, and choosing an answer disables the button.
  - A writing card could ask about a term from an earlier group when a later group had no question. A check now counts only for its own group and its own session.
  - A multiple-choice question about "Anti-Federalists" or "The Federalist Papers" could be credited to the term "Federalist" (and "republican" to "republic"), so the writing card asked about the wrong term. A question now counts for a term only when it names that whole term.

## [8.55.88] - 2026-11-11

### Fixed
- Unit 3: every quotation in the readings and Read More panels was checked against its source for wording, speaker and date. Of 55, 54 were confirmed and one had a wrong capital letter (the Second Amendment's "to keep and bear Arms"). Five small edits around the quotations: John Marshall's word "considered" is restored; the fishing-rights wording is tied to the Treaty of Medicine Creek, since the Treaty of Point Elliott words it differently; Franklin's comparison says "carpenter" at every level; and Gouverneur Morris's "a nefarious institution" now comes after the July vote on the Three-Fifths Compromise, because he said it in August. The record with sources is in `docs/plans/2026-11-11-unit3-historians-audit.md`. Requested by the teacher.

## [8.55.87] - 2026-11-11

### Changed
- Unit 3: **veto** is defined as a verb ("To reject a bill passed by Congress. Only a president can veto."), to match its part-of-speech tag and the way the textbook first uses it. Its typing passage and Fill in the Blank sentence were reworded the same way. Requested by the teacher.

## [8.55.86] - 2026-11-11

### Changed
- **Learn Mode** no longer asks a student to write about a term it has not checked, in every unit. Three changes, all requested by the teacher after testing Unit 3:
  - The questions before the lesson are now labeled as a warm-up. A note says they are not graded and only decide what to teach first, and an **I don't know yet** button shows the answer and moves on. They used to be labeled "Quick Check," which read like a quiz a student should pass.
  - The question after each group of three terms is now about one of those three terms whenever the unit has one (it used to be any question from the chapter). A Reflection writing card follows only when the student got that question right, and it asks about that term. After a wrong answer the writing card is skipped.
  - The Reflection card shows the term's definition above the writing box.

## [8.55.85] - 2026-11-11

### Fixed
- Unit 3 Deep readings: every "What Historians Argue" paragraph was checked against sources, and 12 of the 17 needed corrections (two more got a small precision edit). Three claims that could not be confirmed were cut (one each about Edmund Morgan, Colin Calloway and the name Anti-Federalist), and an unsupported line about textbooks and John Marshall was reworded. Other fixes: the 1791 battle does have a name (St. Clair's Defeat); the Washington treaties were written in English and explained through Chinook Jargon, not held in it; Gregory Ablavsky's and Jack Rakove's arguments are no longer overstated; the Thirteenth Amendment is no longer described as passed after the Civil War; and examples that were the textbook's own are no longer credited to Richard Neustadt or Akhil Reed Amar. The claim-by-claim record with sources is in `docs/plans/2026-11-11-unit3-historians-audit.md`. Only the Deep level changed. Requested by the teacher.

## [8.55.84] - 2026-11-11

### Changed
- Typed answers are graded more forgivingly in **Fill in the Blank** (typing mode) and **Who Am I**. Fill in the Blank used to need the exact spelling. Both now use one shared check that ignores case, punctuation, hyphens, spacing and a leading "the," "a" or "an"; accepts digits for number words ("3/5 Compromise," "3/5ths," "14th Amendment"); and forgives a few typos, more for longer answers (one for 4 to 7 letters, two for 8 to 12, three for 13 to 19, four beyond that). A guess that is closer to a different term in the unit is still wrong, so "legislative" is not accepted for "legislature." When a typed answer is counted with a spelling difference, the results show how the term is written. Word-bank answers are unchanged. Requested by the teacher.

### Fixed
- Fill in the Blank no longer shows two stray underscores after the blank ("federalism__") in units whose sentences are written with five underscores (Unit 1 and Unit 3), while answering or in the results. Reported by the teacher.

### Added
- `answer-matches.test.js`: tests for the shared check, including that no two terms in any unit can be accepted for each other.

## [8.55.83] - 2026-11-11

### Fixed
- James Wilson's portrait in Unit 3 is cropped to his head and shoulders. The picture is a miniature in a locket, and the round frame was showing the locket's ring and black background around a small face. Reported by the teacher.

## [8.55.82] - 2026-11-11

### Changed
- The textbook uses more of a large screen. On screens 1500 px wide or more (a MacBook, a desktop monitor), the page widens for the textbook, the reading column grows from 860 to 1060 px, and the text and floated pictures grow with it so a line stays about the same number of words long. Chromebooks and phones are narrower than that and look the same as before. Reported by the teacher: about half of a MacBook screen was blank beside the reading.

## [8.55.81] - 2026-11-11

### Changed
- **Read in textbook** now points to the word. Opening the textbook from a flashcard or a term's details panel used to land on the right section with nothing marked. The word's first use in the reading now has a yellow marker around it and is scrolled into view; the marker stays until the student moves to another section. Works in every unit. Requested by the teacher.

## [8.55.80] - 2026-11-11

### Added
- Textbook pictures open large when clicked or tapped, in every unit. The picture fills the screen over the page with its caption, and a second click, the X or the Escape key closes it. A small magnifier badge on each picture shows it can be opened, and the picture can be reached and opened from the keyboard. A section's `image` can name a bigger `full` file that loads only when enlarged. Reported by the teacher: the Treaty of Medicine Creek page in Unit 3 could not be read and clicking it did nothing.

### Changed
- Unit 3's Treaty of Medicine Creek picture has a larger file (1800 px wide, from the same National Archives scan) for the enlarged view, so Article III can be read.
- The content checker reports a section picture whose file is missing.

## [8.55.79] - 2026-11-11

### Changed
- In the textbook, the **Mark as Read** button now comes before the Read More panel, not after it. A student finishing the short reading sees the required step first and the optional longer reading second. Requested by the teacher.

## [8.55.78] - 2026-11-11

### Fixed
- A student reading at Quick now gets the Clear version of a Read More panel. Read More is written at Clear and Full only, and a Quick reader was being shown the Full text because the textbook fell back to Full for any missing level. It now falls back from Quick to Clear when a Clear version exists. Deep still shows Full. Only Unit 3 has Read More panels, and it has not opened, so no saved highlights are affected. Requested by the teacher.

## [8.55.77] - 2026-11-11

### Changed
- The Susan B. Anthony source link opens the PDF at the page with her words. The quotation is on the page numbered 65, which is the 71st page of the file, so the link now asks the browser's PDF viewer for that page, and the link's label says "PDF, page 65" for viewers that open at the start anyway. A PDF still cannot highlight a phrase. Page found by the teacher.

## [8.55.76] - 2026-11-11

### Fixed
- The Mercy Otis Warren source link now highlights her words. The link carried only the first and last words of the quotation, and the University of Michigan page did not highlight them when the teacher clicked through. It now carries the whole sentence, in the form the teacher tested on that page. Reported by the teacher.

## [8.55.75] - 2026-11-11

### Changed
- Unit 3 source links now open the page at the quotation and highlight it, for the 16 Primary Source boxes and 5 home page quotes that link to a web page. Each link carries the first and last words of the quotation, which current versions of Chrome, Edge, Safari and Firefox scroll to and mark. The words were checked against 17 of the pages, and 12 were watched jumping to the right place in a test browser. Four pages (three at Founders Online and one at the University of Michigan) turn automated readers away and still need a click by a person. The Susan B. Anthony source is a PDF, which cannot be opened at a phrase. Requested by the teacher.

## [8.55.74] - 2026-11-11

### Fixed
- Listen no longer picks a robot voice. On a Mac or iPad with no online voice, the textbook's read-aloud chose the first English voice in the device's list, which is "Albert," one of Apple's novelty voices. It now skips the novelty and old synthetic voices, prefers the device's own default voice, and uses a downloaded Premium or Enhanced voice when the device has one. Chrome, Chromebooks and Edge keep their online voices. Applies to every unit. Reported by the teacher.

## [8.55.73] - 2026-11-11

### Changed
- Unit 3, Chapter 4, **Treaties and Sovereignty**: the three sections now run in time order (New York in 1790, the Treaty of Greenville in 1795, then Washington's treaties and the Boldt decision), and each one opens with a sentence or two that connects it to the one before. The old order jumped from 1790 to 1945 and back to 1795. The Greenville section now ends by saying the guarantee did not last (the 1809 treaty), which sets up the Washington section, where a treaty promise was upheld. Quick and Clear also say what a treaty is the first time the word appears. All four levels changed, including a few added sentences in the Full text; section ids are the same. Found by the teacher while reading the Clear level.

## [8.55.72] - 2026-11-11

### Added
- Unit 3 home page quotes now show portraits: James Madison (two quotes), Benjamin Franklin and Thomas Jefferson. The Preamble has none because it is a document. Each quote's source link now opens the page that holds the words (Federalist No. 51 and Madison's notes at the Avalon Project, and Jefferson's letter at The Founders' Constitution) in place of a site's front page, and all four were checked word for word against those pages. Requested by the teacher.

## [8.55.71] - 2026-11-11

### Fixed
- Home page suggestions ("Read Chapter 1", "Flashcards" and the rest) now open what they name. Tapping one used to drop the student on the Study, Practice or Games menu, and then keep throwing them back to that menu about ten times a second, so the menu's own buttons flickered and did nothing until the page was reloaded. The card was looking for a button tagged with the activity and the only thing carrying that tag was the card itself, so it kept tapping itself. It now opens the activity directly, and "Read Chapter N" opens the textbook at that chapter. This has been on the live site in every unit since the suggestions were added. Found by the teacher while testing Unit 3.

## [8.55.70] - 2026-11-11

### Fixed
- Textbook pictures are never cropped. A tall portrait beside the text lost the top of the person's head when the section list was hidden, and on phones, because the picture was cut to a fixed height. A picture beside the text now shows whole at up to 300 px wide, and a full-width picture is fitted inside its frame. Applies to every unit. Found by the teacher while testing Unit 3.

### Changed
- Textbook on wide screens (1200 px and up): the reading column grows from about 630 px to 860 px and the text is about 10% larger, so less of the screen is left blank and lines stay a comfortable length. Smaller screens are unchanged. Applies to every unit. Requested by the teacher.

## [8.55.69] - 2026-11-11

### Added
- Textbook: **Primary Source** quote boxes can now show a portrait, a plain-words line at Quick and Clear (`means`), and a **Read the source** link that opens the original document in a new tab. Unit 3 gets a box on all 17 sections, each quotation checked word for word against its source (Founders Online, the Avalon Project, the National Archives, Cornell's Legal Information Institute and others), with nine public-domain portraits stored in the unit. Speakers without a free portrait show by name. Three quotations in the Deep readings were corrected to the sources' exact wording (Washington, Knox, Anthony). The content checker now checks each box's link and portrait file. Requested by the teacher.

## [8.55.68] - 2026-11-11

### Fixed
- Logging in on a fresh device no longer wipes term mastery, Learn Mode tiers, reflections, wiki entries, Learn Mode session history or the weakness tracker. Like study time (8.55.67), these had no timestamp, so the device's copy always replaced the cloud's. Each now combines both copies: term mastery keeps every activity and the higher count, per-term maps keep every term, and the written lists keep every entry by timestamp within their existing limits. Badges get the same union rule, though nothing awards them yet. Follow-up to a period 5 bug report. Went live on November 11 as 8.55.46, ahead of the Unit 3 work; renumbered here because the Unit 3 branch had already used that number.

## [8.55.67] - 2026-11-11

### Fixed
- Logging back in no longer wipes study time or streaks. Study time and both streaks had no timestamp, so when two copies met (the cloud copy and the one on the device), the device's copy always won, even if it held only a few seconds from a fresh login. That small number then synced up over the real total. Study time now keeps the larger total, and streaks keep the copy from the later day. The leaderboard was already protected (it never lowers a score), which is why the reporting student's score froze instead of dropping: it would not rise until her lost hours were earned back. Reported by a period 5 student; a period 1 student was hit the same way. Went live on November 11 as 8.55.45, ahead of the Unit 3 work; renumbered here because the Unit 3 branch had already used that number.

## [8.55.66] - 2026-11-11

### Added
- Textbook: **key terms**, a **Word colors** switch and **pronunciation guides**. A section can list key terms (`keyTerms`), new words that are not tested vocabulary; each is underlined the first time it appears and opens a one-sentence note. Word colors, off until a student turns it on, colors the first appearance of each word a section teaches by part of speech, following the science team's code (noun red, verb green, adjective blue, adverb orange), with a different underline for each so it does not depend on telling red from green. Hard names and words can carry a pronunciation guide (`pronunciations`), printed beside the word at Quick and Clear and shown in its card at every level; Listen does not read the guide and highlights are unaffected. Unit 3 gets 53 key terms, a part of speech on all 50 vocabulary words, and 41 pronunciation guides. The content checker validates all three. Requested by the teacher.

## [8.55.65] - 2026-11-11

### Fixed
- Unit 3, Read More for **Sharing Power With the States** (Full): the last paragraph pointed to Chapter 3 for the Supremacy Clause. It is in Chapter 4, Treaties and Sovereignty. One word changed, so a highlight on that sentence may need redoing. Found while writing the Clear version.

## [8.55.64] - 2026-11-11

### Added
- Unit 3 Read More: every section's Read More panel now has a **Clear** version beside Full (17 panels). A student reading at Clear gets the Clear text; Quick and Deep still show the Full text with the "written at the Full level" note. Each Clear version keeps the facts, subheads, quotations and vocabulary words that the Read More Check asks about, and measures about one grade below its Full version. Requested by the teacher.

## [8.55.63] - 2026-11-11

### Added
- Unit 3 textbook: images for the two sections that had none. **Nations Within a Nation** shows a Skokomish fishing camp photographed by Edward S. Curtis about 1913 (Library of Congress), and **The Supreme Law of the Land** shows Article III of the handwritten Treaty of Medicine Creek, 1854 (National Archives). Both are public domain and scaled to 900 px wide. Requested by the teacher.

## [8.55.62] - 2026-11-11

### Added
- Unit 3 readings: Chapter 5, **Ratification and Rights**, at Quick, Clear and Deep (four sections). Every Unit 3 section now has all four reading levels, and the reading levels check passes for the unit. Deep adds quotations from George Mason, Alexander Hamilton, Thomas Jefferson, Susan B. Anthony and the Tinker ruling and a "What Historians Argue" part. Read More stays at Full for now. Requested by the teacher.

## [8.55.61] - 2026-11-11

### Added
- Unit 3 readings: Chapter 4, **Treaties and Sovereignty**, at Quick, Clear and Deep (three sections). Same facts, headings and vocabulary words at every level; Deep adds quotations from Henry Knox, John Marshall, the Medicine Creek and Greenville treaties and a "What Historians Argue" part. Requested by the teacher.

## [8.55.60] - 2026-11-11

### Added
- Unit 3 readings: Chapter 3, **Inside the Constitution**, at Quick, Clear and Deep (five sections). Same facts, headings and vocabulary words at every level; Deep adds quotations from Montesquieu, Madison, Mason, Wilson and Marshall and a "What Historians Argue" part. Requested by the teacher.

## [8.55.59] - 2026-11-11

### Added
- Unit 3 readings: Chapter 2, **Compromises in Philadelphia**, at Quick, Clear and Deep (two sections). Same facts, headings and vocabulary words at every level; Deep adds quotations from the convention and a "What Historians Argue" part. The reading levels check now warns when a Quick or Clear reading runs more than 10% longer than Full, in place of comparing Quick with Clear, because explaining each key word in its own sentence makes those readings nearly as long as Unit 3's short Full text. Requested by the teacher.

## [8.55.58] - 2026-11-11

### Added
- Unit 3 readings: Chapter 1, **Why the Articles Failed**, at Quick, Clear and Deep (three sections). Unit 3 now offers all four reading levels, so the "Choose Your Reading Level" screen and the level buttons are back. Every level keeps the same facts, headings and vocabulary words; Deep adds quotations from the time and a short "What Historians Argue" part. Chapters 2 to 5 show the Full text at every level until theirs are written, and Read More stays at Full. Requested by the teacher.

## [8.55.57] - 2026-11-11

### Added
- Reading levels check: `node study-tools/engine/tools/reading-levels-check.js <unit-id>` measures every textbook section at Quick, Clear, Full and Deep with the same Flesch-Kincaid measure the other course sites use, and prints the grade and word count per section. It reports a reading that measures above its level's limit, levels that do not step up, a level the unit offers but a section lacks, and a level that drops a vocabulary term. `docs/READING-LEVELS.md` is the shared definition, copied from the planning site. Built for the Unit 3 readings. Requested by the teacher.

## [8.55.56] - 2026-11-09

### Added
- Short Answer and Response Builder (the June 2026 Response Incentives design): **Save Response** and a new **Save my response** button on the Response Builder's draft step send a signed-in student's answer to the teacher (`responses`, source `short-answer`). The first sent answer of 20+ words earns **20 study points** per question, kept once earned and merged across devices. Paste is blocked and a word count shows in both boxes, Short Answer now autosaves as the student types, and opening a game with no short answers written shows one reminder per session. Requested by the teacher.

## [8.55.55] - 2026-11-09

### Added
- New activity **Power Sort** (`power-sort`, Practice): students tap each power or job into the bin that holds it, with an explanation after every answer, no timer, a missed-items review and a best score per sort that syncs across devices. Configured with `powerSorts`; a sort with a `category` unlocks with that category, and the content checker validates bins and categories. Unit 3 gets two sorts, **Which Branch?** and **National, State or Both?** (17 items each). Also moves legislative, executive and judicial to the supporting tier, matching the approved Unit 3 list. Requested by the teacher.

## [8.55.54] - 2026-11-09

### Added
- Teacher dashboard: a **Responses** tab lists sent Short Answer, Response Builder and Read More Check answers with name, class, word count and time. The Class, Unit and date filters apply; the tab adds Source, Question and Starred only filters, and a star marks a good example (`responses.featured`). Requested by the teacher.

## [8.55.53] - 2026-11-09

### Added
- Unit 3, **Building a Government** (`units/building-a-government`): 50 vocabulary terms in five categories, 61 practice questions, 32 fill-in-the-blank sentences, 6 short-answer questions with plans and starters, 19 timeline events, 5 typing passages, and a five-chapter textbook (17 short sections with images, Key Ideas and Read More panels with checks). Opens to students **Friday, November 13, 2026** (`opens` in `units.json`); before then only a signed-in teacher can preview it. Category dates: Why the Articles Failed 11/13, Compromises in Philadelphia 11/18, Inside the Constitution 11/19, Treaties and Sovereignty 11/30, Ratification and Rights 12/2. Reading is Full only for now; Go Deeper links wait for the teacher's vetting. Requested by the teacher.

## [8.55.52] - 2026-11-09

### Changed
- Textbook: when a unit offers only one reading level, the "Choose Your Reading Level" screen and the level buttons are skipped. The choice is not saved, so students still see the screen once more levels are added. Unit 3 opens at Full only while its other levels are written.

## [8.55.51] - 2026-11-09

### Changed
- Textbook: tap-to-define now also works on the plural of a vocabulary word, so "delegates" opens the card for **delegate** and "amendments" opens **amendment**. Found while building Unit 3, where several key terms appear in the plural.

## [8.55.50] - 2026-11-09

### Added
- Leaderboard: each completed Read More Check (Quick Check answered and a sent answer of at least 20 words) adds **15 points**, once per section. The points are part of the raw score, so the consistency multiplier and the never-shrink floor apply as usual. The check's status line shows the points when it completes. Requested by the teacher.

## [8.55.49] - 2026-11-09

### Added
- Textbook: **Read More Check** at the end of a Read More panel (`readMore.check`): an optional Quick Check and one written question. The answer box blocks paste, counts words, saves a draft as the student types, and sends the finished answer to the teacher with **Send**. A guest's answer stays on the device. Answers sync across devices (the last one saved wins). Requested by the teacher.
- `js/core/response-capture.js`: one helper that sends a written answer through `save_response()` and blocks paste in response boxes. Short Answer will use it next.

## [8.55.48] - 2026-11-09

### Added
- Textbook: optional **Read More** panels. A section's `readMore.content` holds a longer version that opens under the short text and never counts toward the reading gate. Listen and the highlighter switch to whichever text is open, Read More highlights are saved under their own key, and a student reading at a level with no Read More version sees the Full text with a note saying so. Which panels a student opened syncs across devices. Requested by the teacher for Unit 3.

## [8.55.47] - 2026-11-09

### Security
- New migration `database/migrate-responses.sql` (applied to production 2026-11-09): a `responses` table for Short Answer and Read More answers. Students cannot read, insert, change or delete rows directly; they save through `save_response()`, which writes one row and rejects bad input. Only a teacher can read or mark responses. This replaces the June design's open read access, which would have let anyone with the site's public key read every student's answers. Tested against a local Postgres 16 copy of the Supabase roles. Requested by the teacher.

## [8.55.46] - 2026-11-09

### Fixed
- Sort It Out: a unit with more than four vocabulary categories now picks four at random each round. Before, the game always used the first four, so a fifth category never appeared. Unit 3 will have five categories. Requested by the teacher.

## [8.55.45] - 2026-11-09

### Changed
- Reading levels are now named **Quick, Clear, Full and Deep** (were Level 0, 1, 2 and 3), matching the names on class handouts and the other course sites. The names describe the text, not the reader. Only the labels changed: the level ids stay `level0`, `simplified`, `standard` and `advanced`, so saved highlights and each student's chosen level carry over. Units without their own levels now show Clear, Full and Deep. Requested by the teacher.

## [8.55.44] - 2026-11-06

### Added
- Question Exporter: a **Timeline** source. Each timeline event becomes "When did this happen? (event)" with 4 year choices. Wrong answers are the years of nearby events, never the same year, and choices show the year only so a month or a range can't give the answer away. Exports to Canvas QTI, Blooket and GiMKit. Requested by the teacher.
- Question Exporter: a **Map regions** source (Canvas only). Pick the 1861 Civil War, Territorial Expansion, 50 States or 13 Colonies map, check the regions, and each becomes "Which region is highlighted on the map below?" with a cropped picture of the map and 4 names from the same map. Very small regions (Rhode Island, Delaware, Connecticut) get a ring drawn around them so students can find them. Images are packaged the way Canvas has accepted before (escaped `<img>`, `%24IMS-CC-FILEBASE%24` path, each image listed in the manifest). Requested by the teacher.
- Canvas checks: map prompts must not name a color, every question image must be in the package, and every image in the package must be listed in the manifest.

### Changed
- Canvas filenames for map quizzes include the map (`civil-war-mapregions-map1861-canvas.zip`), so two maps from one unit don't collide.

## [8.55.43] - 2026-11-06

### Changed
- Map Exporter: the map drawing code moved into a shared `tools/map-render.js` so the Question Exporter can draw the same maps. The exported PNGs are unchanged (checked pixel for pixel on all four maps). Requested by the teacher.

## [8.55.42] - 2026-10-26

### Changed
- Revolution: "The War in Seven Stops" card now opens voices.mrbsocialstudies.org/war-timeline.html, where the page moved (the old unrest address redirects there). The Podcast Script Builder card says "group," not "crew." Requested by the teacher.

## [8.55.41] - 2026-10-23

### Added
- Revolution timeline: the war itself, seven new events between Lexington & Concord and the Treaty of Paris (Bunker Hill, Trenton, Saratoga, Valley Forge, Britain's 1779 freedom offer and Yorktown), so the timeline no longer jumps from the Declaration to the peace. Lexington and the Declaration now show their months, since they share years with new events. 17 events in all. Timeline events do not feed the Question Export Tool, so Quiz 2 is unchanged. Requested by the teacher for Week 9.

## [8.55.40] - 2026-10-23

### Added
- Revolution: a "The War in Seven Stops" card under Practice opens the war timeline page on the unrest site (unrest.mrbsocialstudies.org/war-timeline.html): Bunker Hill to the Treaty of Paris in seven stops, each with a reading at four levels and the hidden voices students can research for the podcast. Requested by the teacher for Week 9.

## [8.55.39] - 2026-10-13

### Added
- Quiz date countdown: a small note under the essential question on a unit's home screen shows the quiz date and the days left ("Quiz: Thu, Nov 12 · 30 days to go"). It says "tomorrow" the day before and "today. Good luck!" on the day, turns the accent color in the last three days, hides during activities and disappears the day after. Set with `quizDate` (and optional `quizLabel`) in the unit config; the Revolution quiz is set for November 12. Requested by the teacher.

## [8.55.38] - 2026-10-13

### Changed
- Hangman's "Kyler Mode" toggle is renamed **Hard Mode**. It works the same way: the clue stays hidden until the round ends. Students who already had it on keep it on. Kyler is still credited in the README. Requested by the teacher.

## [8.55.37] - 2026-10-12

### Fixed
- Who Am I? clues no longer break grammar. The 8.55.27 masking also blanked related word forms and single words out of longer terms, so a clue for "Taxation without Representation" read "no one in Parliament ___ them" (185 of 848 clues across the four units had a blank that was not the answer). Clues now replace only the whole term, with one blank per word ("the ___ ___ closed Boston Harbor"), absorbing plural and possessive endings and, for one-word terms, verb endings ("Parliament ___ the Stamp Act"). Three explanations or examples that still gave the answer away through a related word were reworded: Neutral and Consent of the Governed (Revolution) and Abolition (Westward Expansion). The content check now reports a blank joined to other letters as an error and a strong one-word hint in the 5-point clue as a warning. Reported by the teacher.

## [8.55.36] - 2026-10-11

### Changed
- Revolution Go Deeper, Research & Voices: the Britannica Students "primary source" and "secondary source" articles would not load in the teacher's check and are replaced by PBS Wisconsin's "Straight to the Source: Primary and Secondary Sources" (PBS LearningMedia) and the Library of Congress guide to primary sources for middle and high school students. The teacher's link check is complete: 20 of 24 links passed, four were replaced; results are in the feedback plan.

## [8.55.35] - 2026-10-11

### Changed
- Revolution Go Deeper, The Declaration: the Yawp Reader link to the Declaration's full text no longer lands on the document (the Yawp is reorganizing for a second edition), so it now points to the National Archives' official transcription. Link 15 passed vetting.

## [8.55.34] - 2026-10-11

### Changed
- Revolution Go Deeper, The Declaration: the "Drafting the Declaration" clip failed the teacher's link check and is replaced by Ken Burns' "The Declaration of Independence & Birth of the United States" (about 12 minutes), which the teacher approved. Links 1 to 12 passed vetting; 14 to 24 are still being checked.

## [8.55.33] - 2026-10-11

### Changed
- Documentation caught up with the October changes. README: version badge, Typing Practice on phones, unit folder layout with `textbook.json`, the content check and `CLAUDE.md` under "For developers", and four new Student Contributors entries. Teacher Guide: `textbook`, `who-am-i`, `sort-it-out` and `four-corners` added to the activity tables; a Go Deeper checklist and a Who Am I clue check in section 7; a "Draft Go Deeper links" AI prompt; an FAQ on what editing the textbook does to student highlights. `CLAUDE.md` now says to update both documents with every change a teacher or student would notice. The feedback plan carries a status line.

## [8.55.32] - 2026-10-11

### Added
- `CLAUDE.md` at the repository root records how units are built and shipped here, including everything learned from the October student feedback: Go Deeper links for every category (PBS and Ken Burns clips first, Yawp as challenge reading, nothing embedded), phone-keyboard rules for any typed input, the shared lenient answer matcher, stable textbook ids for highlights, sync merge rules, and the browser smoke-test recipe.
- `study-tools/engine/tools/unit-content-check.js` checks a unit before it goes live: categories line up across vocabulary, textbook, schedule and Go Deeper; no Who Am I clue still contains its answer; Go Deeper links are well formed and about six per category. Documented in the Teacher Guide.

### Fixed
- Early Republic's first textbook chapter had no `category`, and its title did not match the vocabulary category "The First Presidencies", so the read-before-flashcards gate silently skipped it. Found by the new check; the unit is hidden, so no student was affected.

## [8.55.31] - 2026-10-11

### Changed
- Revolution "Go deeper" links now lead with PBS: seven clips from Ken Burns' *The American Revolution* and *Benjamin Franklin* on pbs.org, plus the PBS LearningMedia "Patriot, Loyalist, Neutral" video gallery and "Black Soldiers in the Revolutionary War" interactive (both grades 6–8). PBS is usually reachable on school networks where YouTube is not. The unvetted History Brief video and the Crash Course Black American History link were dropped to keep each category at six links. A vetting checklist for all 24 links is in `docs/plans/2026-10-11-student-feedback-plan.md`.

## [8.55.30] - 2026-10-11

### Added
- Textbook highlighter (asked for by a period 5 student). Select any text in a chapter and tap the "Highlight" button that appears; tap a highlight to remove it. Highlights are stored with textbook progress as character offsets per section and reading level, with the highlighted snippet kept so a highlight whose text is later edited is skipped instead of landing on the wrong words. Overlapping highlights merge. The sidebar gains a "My highlights" list for the chapter at the current reading level; tapping an entry jumps to it. Marks wrap text only, so Read Aloud and the tap-to-define vocab terms keep working. Cloud sync now merges textbook progress (sections read, quick checks, highlights) from two devices instead of keeping whichever saved last.

## [8.55.29] - 2026-10-11

### Added
- "Go deeper" links (a period 1 student who has outgrown the games asked for more reading and study options). A unit's `config.json` can carry a `goDeeper` list of curated links per vocabulary category, each a video, a reading or a reference article, with an optional source, length and "Challenge reading" tag. They show as a chip row at the top of each Resource Library category and as a "Keep going" box at the end of each textbook chapter. Links open in a new tab; nothing is embedded, so the site still loads no third-party scripts or players. The Revolution unit ships with 16 links drafted for the teacher to vet: one Crash Course or TED-Ed video per category (Crash Course Black American History for Research & Voices), the matching American Yawp chapter 5 section as challenge reading, the Declaration's full text from the Yawp Reader, and Britannica Kids/Students articles. Documented in the Teacher Guide.

### Fixed
- README said the Resource Library had YouTube links; it had not for some time.

## [8.55.28] - 2026-10-11

### Added
- Who Am I? Challenge mode (asked for by a period 5 student). A second button on the start screen: there are no answer buttons, the student types the term; every unlocked term in the unit is in play, not only the must-know tier (23 terms in Revolution instead of 11); points are the classic table at 1.5x (8/6/5/3, 80 max); and a wrong guess costs a clue, with a miss only on the last one. Typed answers are checked leniently: case, punctuation, a leading "the" and one typo (two for long terms) are forgiven (`StudyUtils.answerMatches`). Best challenge score is stored separately from the classic best, mastery is recorded the same way, and the leaderboard is unaffected.

## [8.55.27] - 2026-10-11

### Fixed
- Who Am I? gave the answer away: its clues are the vocab `example`, `simpleExplanation` and `definition` fields, which were written for flashcards and name the term. In the Revolution unit 20 of the 23 five-point "Quick Hint" clues contained the answer verbatim, and 11 of the explanations did (a period 5 student asked for a harder game). Every clue now blanks out the term and each of its distinctive words, including plural, possessive and verb forms ("the ___ closed Boston Harbor"; "Parliament ___ the Stamp Act"). Checked across all four units: 848 clues, none still contain their term.

## [8.55.26] - 2026-10-11

### Fixed
- Typing Practice on phones: both typing modes submitted a word only when the space bar arrived on `keydown`, which Android keyboards never report (every key comes through as "Unidentified" while the keyboard composes). The space landed in the hidden text box instead, the next word was typed into the same buffer, and nothing was ever checked, so a student could "write any word" (reported by a period 1 student). Whitespace in the value is now treated as the word break on every platform; the input also declares `autocorrect="off"`, `inputmode="text"` and `enterkeyhint="next"`, and is 1x1 px instead of 0x0 so every phone browser raises the keyboard. Bug reports now record the browser and screen size, so the next "on my phone" report says which phone.

## [8.55.25] - 2026-10-10

### Changed
- Privacy page now describes data access accurately: the database is reachable only through the site's access key, only the teacher can delete or approve records, and per-student scoping is in progress; the FERPA note says access is "intended for" the student and teacher; the self-hosting statement notes the Tower Defense exception. The RLS hardening migration was applied to production on 2026-10-10.

## [8.55.24] - 2026-10-10

### Security
- The hardening migration adds `reset_unit_progress(student, unit)` so a student's own "reset my progress" keeps working once anonymous deletes are removed; the app calls it and falls back to the direct delete on a database without it.

## [8.55.23] - 2026-10-10

### Security
- The landing page loaded Font Awesome from cdnjs and Roboto/Lexend from Google Fonts, contradicting the privacy page's "all fonts, icons, and scripts are self-hosted"; it now uses the engine's vendored Font Awesome and self-hosted Outfit, so a visit sends nothing to a third party. (Still open: Tower Defense, in the three hidden units, loads three.js r128 from cdnjs without an integrity hash — vendor it to `engine/vendor/three.min.js`.)
- The hardening migration also caps feedback text (2,000 characters; context 4,000) so the open feedback insert cannot be used to fill the database.

## [8.55.22] - 2026-10-10

### Security
- Security review of the site and the live Supabase project. The deployed row-level-security policies were looser than the SQL in `database/`: `progress`, `sessions` and `leaderboard` each had a single `FOR ALL USING (true)` policy, so the public key could delete any student's work or flip `leaderboard.approved`; "teacher" meant any signed-in Supabase account. `database/migrate-rls-hardening.sql` (not applied automatically; review and run in the SQL editor) removes anonymous deletes, pins `approved` to teachers with a trigger, gates every teacher action on an email that teaches a class, restores class creation, and adds `set_recovery_word()` so attaching a recovery word to an existing student works (the direct update it replaces was never allowed by the live policies; the app now calls the function and falls back to the update).

## [8.55.21] - 2026-10-10

### Fixed
- Same stale-cache class as 8.55.20, closed everywhere else it existed: the service worker now precaches straight from the server (it could install 10-minute-old copies right after a deploy); the engine, landing page and teacher dashboard revalidate `units.json`, `config.json`, `textbook.json` and `version.json` on every load (`cache: 'no-cache'`), so a schedule edit reaches students on their next load without a version bump; and the teacher dashboard's own scripts and stylesheet, which sit outside the service worker's scope, load with a fresh stamp so the dashboard can't run a pre-deploy copy.

## [8.55.20] - 2026-10-10

### Fixed
- After a deploy, a page could show the new version number while still running an old activity script for up to ten minutes: GitHub Pages serves files with a 10-minute max-age, and neither the network-first service worker (`fetch()` honors HTTP freshness) nor the version purge (`caches.delete` clears only service-worker caches) touched the browser's HTTP cache. Activity scripts are now version-stamped in their URL, the service worker revalidates same-origin files with the server (`cache: 'no-cache'`), and the version purge refreshes the page's scripts and styles before reloading.

## [8.55.19] - 2026-10-10

### Added
- **Maddy's Madness achievement** (map badge): awarded for a perfect Maddy's Madness Mode run. The 13 Colonies quiz now also awards First Steps, Perfect Score, Cartographer (a perfect run) and Map Master (perfect in under 60 s), which previously only the older map activities could trigger.
- A live clock in the 13 Colonies header while a quiz or Madness run is going (display only; recorded times still come from the start timestamp). A Perfect Score result offers "Maddy's Madness Mode" right there.

### Changed
- The nav bar's Back returns to the activity you came from when you opened one from inside another (Maps hub -> a map, Flashcards -> a textbook section) instead of the activity picker.

## [8.55.18] - 2026-10-10

Launch week for the Revolution unit (8.55.0 through 8.55.18). Several items came straight from student feedback on day one; those students are named.

### Added
- **Colonial Regions map** (Maps hub): Learn, Color, and Quiz modes for New England, Middle, and Southern colonies. Color mode has students pick three colors and paint the colonies from memory.
- **Colonial Geography challenge map** (Maps hub): 11 cities and 2 forts (Fort Duquesne, Fort Detroit), the Ohio, Mississippi, Hudson and St. Lawrence rivers, the Great Lakes, the Appalachians and the Proclamation Line of 1763, on the Civil War base geometry. City positions are computed from latitude/longitude. Explore, City Quiz, and Full Challenge modes; quiz taps resolve to the nearest marker so crowded markers never steal each other's clicks.
- **Maddy's Madness Mode** (13 Colonies, suggested by **Maddy W**): a speed run unlocked by a perfect Quiz Mode score. Full screen, a 0.35 s lock instead of 1.4 s between colonies, no banner, and one wrong tap ends the run. Times count only on a perfect run, never below the lock floor, and are a separate personal best (not the leaderboard).
- **Kyler Mode** (Hangman, suggested by **Kyler**): a toggle that hides the clue until the round ends, then shows what it was. Persists with wins and losses.
- Question exporter confirms CSV downloads on the page with the filename and question count (**Tiffany** asked about GimKit-style games; the GimKit export already existed but downloaded silently).

### Changed
- Reading no longer gates study. Categories open by mastering the previous set or on their scheduled date; Revolution opens one category every four days from launch (Oct 7, 13, 17, 21). Leftover "unlocks when you read it" wording removed from the home nudge and flashcards.
- 13 Colonies is the only map that feeds the leaderboard speed bonus. A perfect-run time is saved only if it is at least the 1.4 s-per-question lockout floor, and the leaderboard clamps stored map times at 20 s.
- Correctly answered colonies stay green for the rest of a 13 Colonies quiz; misses dim (also **Maddy W**).
- Map screens: on landscape screens the prompt and header sit in a right column and the map fills the free height (586x545 px on a 1366x768 Chromebook, up from 355x330); phones keep the stacked layout. Hangman, Wordle, Flip Match and the textbook level cards fit a Chromebook screen without scrolling. The maps' inner button says "Map menu" instead of a second "Back"; toasts drop in under the nav bar and stack.
- Service worker is network-first for same-origin files (cache only as the offline fallback), and a device that cached the site before version tracking purges once on its next visit. Hover lifts (`translateY`) removed from all hover rules; they made cards bounce under a resting pointer on Chromebooks.
- Fact-check pass over the Revolution unit found no factual errors; two wordings tightened (the First Continental Congress petitioned the king; map notes state the 1763 ownership changes).

### Fixed
- **Fill in the Blank (reported by Brandon K):** in Type It mode the Next button stayed disabled after typing an answer until the student went back and forward; it now enables as they type. Answers are capped at the longest answer in the set.
- Leaderboard scores could be overwritten with a lower score on every tab close (a `beforeunload` upsert with an old formula). Removed; `submitScore` is the only writer.
- Teacher dashboard's Daily Activity chart and today's per-class minutes bucketed sessions by UTC day, so after 5 pm Pacific the whole school day showed under the previous weekday. Both use the local day now.
- `.cw-map-results-btn` and friends were never defined, leaving bare browser buttons on every map results screen and the Colonial Regions color picker.
- Leaving a map quiz mid-question no longer resurrects a quiz panel on the menu; 13 Colonies gained `deactivate()`; Sort It Out clears its timer on leave; one corrupt localStorage key no longer breaks every progress read; map progress merges across devices by best score/time; the textbook copy-link button falls back to a prompt when the clipboard is unavailable; the shared activity container's classes reset between screens (the Study grid was rendering inside the map layout after leaving a map).

## [8.54.0] - 2026-10-04

### Fixed
- **Dark-mode contrast.** A unit's theme colors were used as text on the dark cards, so Revolution's deep red (#7A2A28) read at under 2:1 (timeline years, headings, links, icons). Text now uses `--primary-text` / `--secondary-text` / `--accent-text`, which `StudyEngine._setReadableTextColors` lightens until they reach 4.5:1 on every dark surface; backgrounds keep the unit color. Also: hardcoded #4b5563 grays in five games, white text on the short-answer topic badges, and a slightly brighter `--text-muted`.
- **Light-mode contrast.** `--text-muted`, `--accent`, `--success` and `--warning` darkened; text in the primary color uses `--primary-bold`. A scan of every activity's first screen now finds no text under 4.5:1 (3:1 for large text) in either mode.
- "What to Do Next" puts an earned, unread chapter first ("Read Chapter 1"), and the How to Study step 1 says to read the chapter before Flashcards.

## [8.53.0] - 2026-10-04

### Added
- **Reading Levels 0-3 in the textbook**, matching the class readings. A unit's `textbook.json` now sets its own levels (`readingLevels`, in order, with `label`, `description`, optional `icon` and `default`); units without one keep Easier / On Grade / Challenge. Revolution adds new Level 0 text (grades 2-3) for all 12 sections and relabels the others Level 1-3, keeping the old keys so saved choices still work. Level 2 is the default.
- **Listen button** on every textbook section (`js/core/read-aloud.js`, ported from the ams readings' reader-tools): reads the section one sentence at a time with the sentence highlighted, with pause/resume, back/next sentence, stop, and three speeds.

### Changed
- **Read before study.** Nothing but the textbook and resources opens until Chapter 1 is read; a locked card says so and its button opens the chapter. After that, a category's terms reach every activity only once its own chapter is read (this was flashcards only). `getUnlockedCategories` now includes the reading check; `getEarnedCategories` is the old mastery/date-only list. Teacher unlock still bypasses it.
- The reading-level prompt now actually appears for students opening the textbook for the first time (default progress already carried a level, so it never showed).

### Fixed (Revolution content accuracy pass)
- Louisiana went to Spain in a separate 1762 deal, not the 1763 Treaty of Paris; the Sugar Act was not a direct tax; spinning bees moved to the Townshend boycott; Loyalists are "1 in 5 white colonists"; "women almost everywhere could not vote" (New Jersey let some vote); "no taxation without representation" no longer quoted as a chant.
- Primary-source example and question use a witness's trial testimony instead of Revere's engraving (Revere copied Pelham and was not a known eyewitness).
- Jefferson "left out" question had two defensible answers; Yorktown is the "last major battle"; Townshend timeline entry says the taxes were repealed; The American Crisis dated December 1776; the Unalienable Rights fill-in points at the Declaration's word; model thesis made provable.

## [8.52.0] - 2026-10-04

### Changed
- **Sign-up asks for first name and last initial** ("Emma R."). Sign-in matched first name + period alone, so two students with the same first name in one period shared an account. `ProgressManager.formatStudentName` normalizes "emma rodriguez", "Emma R", "emma r." to "Emma R."; welcome, restore and edit-profile all use it, and the button stays off until both parts are there.
- **Teacher unlock uses the dashboard sign-in, not a password.** The old password ("teacher") was in this site's public code. Unlock now takes the teacher's Supabase sign-in and checks the email teaches a class in the database; already signed in to the dashboard in that browser, it unlocks at once.
- **Map Image Exporter:** adds the 13 Colonies map (per-colony images, colored by region, on the coastline) and a Unit maps tab with each current unit's still maps for download.

### Fixed
- A closed unit showed the sign-in screen on top of its "not open" message.
- Teacher dashboard's unit filter listed last year's hidden units.
- Flip Match labeled levels "6 pairs" when fewer terms were open; it now shows the real count and drops levels that would deal the same game.
- Service worker cache v80.

## [8.51.0] - 2026-10-04

### Added
- **Revolution unit, filled out.** Six side terms (Minutemen, Escalation, Grievance, Treason, Primary Source, Secondary Source) worked into the reading; 20 more practice questions (53); two more short-answer prompts (6); 12 Learn Mode reflection prompts; header quotes with portraits and footer fun facts; Wikipedia and Simple English links on every term; flashcard pictures for 15 terms (public domain / CC0, `units/revolution/images/CREDITS.md`); Practice cards for the colonial-unrest activity and the podcast script builder; timeline adds the Townshend Acts, drops Shays' Rebellion, and dates same-year events by month.
- **Short answer "Look at" line.** A `lookAt` field on a short-answer question prints under the question (and in the Response Builder): where to find the evidence.
- **Still maps in the Maps hub.** A `mapsHub.maps` entry with an `image` opens the picture, caption and credit, with an optional question, Look at and Start with, instead of launching a map activity. Revolution adds the 1754, 1763 and Proclamation Line maps.
- Service worker cache v79.

## [8.50.0] - 2026-10-04

### Fixed
- **Games in a unit's first week.** Games draw on must-know terms, and Revolution's first category has only three, so on its first day Lightning Round stalled on a blank card under a running clock, Flip Match's "6 pairs" dealt 3, Wordle had one word, and Who Am I? refused to start. Below six must-know terms, games now fill in with the category's other unlocked terms (`MasteryManager.MIN_GAME_TERMS`).
- Lightning Round with fewer than 4 terms now says so instead of showing an empty card.
- Quiz Race drew from the whole unit, so week-one students got Declaration questions. It now uses unlocked categories only, like the practice test.
- Crossword and Hangman skip terms with numbers ("Proclamation of 1763" became the crossword answer PROCLAMATIONOF).
- Term Catcher: long terms fell half off the right edge of the play area.
- Service worker cache v78.

## [8.49.0] - 2026-10-04

### Added
- **Students see only the current unit.** `units/units.json` units carry an `opens` date (local) or `hidden: true`. The landing page shows only the open unit with the latest `opens` date; the engine refuses a hidden or not-yet-open unit with a link to the current one, and a "Teacher preview" button that runs the teacher unlock. Last year's three units are `hidden` (still in the dashboard and Question Export Tool). Rules in `engine/tools/unit-access-core.js`, tested by `unit-access-core.test.js`.
- **Revolution reading and typing passages.** `units/revolution/textbook.json`: four chapters (one per category) x three sections x three reading levels, every term in bold with its definition, a key idea and a Stop & Think per section, and the Proclamation Line map. Four typing passages, one per category. Generated by ams-planning `tools/build-revolution-study-unit.py`.

### Fixed
- Read-before-flashcards gating never applied: `getChapterSectionIds` matched a chapter's `title` to the category name, and no unit's titles equal its categories. It now matches the chapter's `category` (falling back to `title`).
- Phones: long activity titles pushed Study/Practice/Games past the screen edge; Wordle's grid and keyboard ran up to 130px off-screen on 12-letter terms. Both now fit at 360px.
- The "Previous Unit" modal no longer names The Civil War as the current unit.
- Service worker cache bumped to v77 so returning browsers drop the old shell.

## [8.48.0] - 2026-10-04

### Added
- **Revolution unit (`?unit=revolution`)** for 2026-27 Unit 2, Revolution: Ideas & Voices. 17 vocabulary terms in four categories that unlock Oct 7, 12, 19 and 26, with must-know/encounter tiers; 11 timeline events from the Treaty of Paris (1763) to Shays' Rebellion; 33 practice questions; 4 short-answer prompts with claim/evidence/reasoning plans; 17 fill-in-the-blank sentences. Practice questions carry their vocabulary category as `topic`, so the Question Export Tool can export Quiz 2 (Causes of Unrest + Choosing Sides) to Canvas.
- Replaces the old standalone review site (revreview.shieb.com). 21 of its 30 questions carried over, rewritten so the correct answer is no longer the longest option; the six questions on the musical *1776* were dropped. `units/revolution/_tools/audit-mc-lengths.js` passes all 33.

## [8.41.0] - 2026-05-21

### Added
- **Clickable key terms on Short Answer questions** — The key-term chips inside a Short Answer question are now buttons. Clicking one expands a details panel below the chip list showing the term's definition, simple explanation, example, and a "Read in textbook" button that deep-links to the section where the term appears (when the unit has a textbook). Clicking the same chip again closes the panel; clicking a different chip swaps the content. Useful when students see a key term they don't recognize and don't want to lose their place by navigating away.

## [8.40.0] - 2026-05-19

### Added
- **Recovery word for self-service session recovery** — At signup, students pick a memorable word (favorite food, pet name, etc.) that's stored as a SHA-256 hash. If they later switch computers or clear their browser and the name+period match fails, they can paste name + period + recovery word to restore their session without teacher intervention. Existing students get a one-time, dismissible prompt to pick one on their next visit.
- **Teacher dashboard recovery-word status** — The student editor now shows whether each student has set a recovery word and offers a "Reset" button (clears the field so the student can pick a new one if they forget).

### Notes
- No emails are ever collected; the recovery word stays inside the existing privacy promise.
- Migration is purely additive (two nullable columns on `students`). Existing student records and progress are unaffected.

## [8.39.1] - 2026-05-19

### Added
- **Restore code (UUID) recovery path** — The teacher dashboard's student editor now shows each student's UUID with a "Copy" button. The engine's "Switching computers?" restore screen gained a "Have a restore code from your teacher?" expander that takes the UUID and bypasses name/period matching. Useful when the original record was renamed, or when a student's spelling drift caused fuzzy match to fail and a duplicate record to be created.

### Note
The student edit modal already supported moving students between classes via the class dropdown — that ask was already shipped.

## [8.39.0] - 2026-05-19

### Added
- **Student feedback channel** — Floating "Send feedback" button on every page of the engine opens a modal where students can submit bugs or feature suggestions. Each submission auto-captures the student name, class, current activity/unit, and app version so the teacher doesn't have to ask "where were you?" Anonymous (guest-mode) submissions are also allowed.
- **Teacher dashboard Feedback tab** — Read-only list of all submissions sorted by recency, with type/badge color-coding (red for bugs, blue for suggestions), per-row context (student, class, activity, unit, version, timestamp), and a Bug / Suggestion / All filter. New `feedback` Supabase table with RLS that lets anyone insert but only authenticated teachers read.

### Fixed
- Flashcards now show a "Read Chapter X first" banner when a student has earned a new category (via mastery cascade or scheduled date) but its textbook chapter is unread. Previously the new section's cards just silently didn't appear, with the only hint being a locked option deep in a dropdown panel.

## [8.38.0] - 2026-05-17

### Added
- **Scheduled category unlocks** — Units can now define a top-level `categorySchedule` block mapping category names to ISO dates (`YYYY-MM-DD`). On the scheduled date, that category opens for every student regardless of prior mastery. Lets teachers pace multi-week units so students who fall behind in week 1 aren't locked out of week 2+ content. Mastery still accelerates: fast students unlock the next category as soon as they master the previous one, ignoring the schedule. Civil War unit launched with weekly Sunday unlocks (May 10, May 17, May 24, May 31).
- **Teacher dashboard Schedule tab** — New tab in the dashboard listing each scheduled category with its date and unlock status. Includes an "Unlock now" button that generates a copy-paste JSON snippet for opening a category ahead of schedule (paste into the unit's `config.json`, commit, push).
- **Mastery gating test harness** — Standalone HTML test page at `study-tools/engine/tests/mastery-schedule.html` that exercises `isCategoryDateUnlocked` and `getUnlockedCategories` against synthetic configs. Open in a browser to run regressions whenever the gating logic changes.

### Changed
- `MasteryManager.getUnlockedCategories` and `getReadUnlockedCategories` now OR the previous-category-mastered check with the new date-unlocked check, and no longer early-`break` on a locked category — a later category opened by date is reached even if an earlier one is still locked.
- Mastery-celebration toast no longer says "Now try X flashcards to unlock more" when X is already date-unlocked — the wording would have been misleading.

## [8.9.1] - 2026-05-03

### Fixed
- Label positions on the 1861 handout — multiple states (WA Territory, MN, MI, KY, FL, LA, IT, CA, NE Territory) now have refined `labelOffset` values so abbreviations sit cleanly inside their states rather than on borders or in adjacent states.
- Tiny-state leader-line layout — VT, NH, MA, CT, RI, NJ, DE, MD now have explicit `labelLeader` endpoints distributed along the right side of the map with varied vertical spacing, so leader lines no longer cross or crowd each other.
- State abbreviation for Connecticut corrected to USPS standard `CT` (was non-standard `CN`); Colorado Territory changed to `CO` to avoid ambiguity. Both match what students see on official documents.

## [8.9.0] - 2026-05-03

### Added
- **Full map handout export** (teacher tool) — New "Full map handout" tab in the Map Image Exporter at `study-tools/engine/tools/map-exporter.html`. Exports the full 1861 Civil War map or territorial expansion map as a single landscape-oriented PNG suitable for printing on 8.5×11 paper. Configurable per-export: fill style (Blank / Shaded / Outlined-only), state-abbreviation labels (1861) or region-name labels (territorial), date acquired (territorial), title, and color key with slavery-status framing (Slavery permitted / Slavery prohibited / Slavery undetermined). Legend swatches automatically render empty when the map is blank or outlined (so students can shade in their own colors) and colored when the map is shaded.

### Changed
- Per-state and territorial map data files now carry additional metadata fields (`abbr`, `isTiny`, `labelOffset`, `labelLeader` on 1861 regions; `yearAcquired` on territorial regions). Existing activities ignore these new fields — they're only used by the new handout exporter.

## [8.8.4] - 2026-05-01

### Added
- **Map image exporter** (teacher tool) — New page at `study-tools/engine/tools/map-exporter.html` that exports individual states/territories as PNG images for use in quizzes and worksheets. Supports the 1861 Civil War map (42 regions) and the territorial expansion map (8 regions), in two styles: highlighted on full map, or isolated cropped shape.

## [8.8.3] - 2026-04-17

### Changed
- Class Battle leaderboard now ranks by total class points (was average per student), matching the teacher dashboard and rewarding broad participation over a few high scorers

### Fixed
- Homepage "Questions Mastered" stat now reads from practice-test mastery data (was always showing 0 due to reading a non-existent property)
- Print/export study guide shows correct questions mastered count (same root cause)
- Cross-device sync now merges practice-test mastery arrays (union of mastered questions) instead of "newer wins", preventing mastery data loss when studying on multiple devices

## [8.8.1] - 2026-04-11

### Fixed
- Textbook reading gate now only applies to flashcards (was blocking source analysis, games, and other activities)
- Flashcards "complete" screen shows must-know term totals instead of all terms
- Homepage flashcard card shows read-gated term count (consistent with actual flashcard availability)
- Weak terms review filters to must-know terms only
- 5 digital maps in Source Analysis reclassified from primary to secondary sources (Oregon Trail, Mexican Territory, Mexican Cession, Compromise of 1850, Free/Slave States)

## [8.8.0] - 2026-04-11

### Added
- **Vocabulary tiers** — Terms are now classified as must-know (25, tested on quiz), encounter (25, seen in context), or bonus (23, enrichment). Games and scoring only use must-know terms. Flashcards show all tiers with "Bonus" badge on encounter/bonus cards.
- **Textbook-before-flashcards gating** — Students must read the textbook chapter for a category before its flashcards unlock. Creates a Read > Study > Practice > Play flow.
- **Reading level prompt** — First-time textbook users choose their reading level (Easier/On Grade/Challenge) before content loads.
- **"Read in textbook" deep-links** — Flashcard back face includes a link that jumps to the textbook section where the term appears in context.
- **Term unlock progress** — Flashcards show "X/25 key terms unlocked" when not all categories are available, with guidance to read the next chapter.
- **Locked category visibility** — Flashcard category filter shows locked categories greyed out with "(read chapter first)" label.
- **Source analysis lightbox** — Click any source image to see it full-screen with dark overlay. Close via X, click outside, or Escape.
- **3 new must-know terms** — Popular Sovereignty, Suffrage, Abolition added to westward-expansion unit.
- **14 new encounter terms** — Primary Source, Bias, Perspective, Assimilation, Frontier, Santa Fe Trail, Mormon Trail, Emigrant, Pioneer, Republic of Texas, Tall Tale, Legend, War of Aggression, States' Rights.
- **Bonus category** — 23 enrichment terms (Bank of the U.S., Sequoyah, Sam Houston, etc.) unlock after mastering all 4 main categories.

### Changed
- Westward Expansion unit is now the primary unit (password gate removed). Early Republic shown as greyed-out "Previous Unit."
- Term renames: annex > Annexation, Texas War for Independence > Texas Revolution, the Alamo > Alamo.
- Fill-in-blank sentences updated for renamed/new terms (16 total, all must-know answers).
- Simplified reading level updated to include all 25 must-know terms.
- Mastery nudge toast now suggests reading the next chapter when appropriate.

### Fixed
- Scoring pipeline (leaderboard, dashboard, progress, nudge, command palette) now filters to must-know terms only. Previously counted all 73 terms, inflating vocab scores.
- Source analysis images for westward expansion fixed (double-path bug).
- Magic link redirect now goes to dashboard instead of student engine.
- Practice test progress preserves existing fields on save (spread fix).
- Learn mode mastery percentage only counts must-know terms.

## [8.7.0] - 2026-04-09

*Intermediate release, superseded by 8.8.0*

## [8.6.0] - 2026-03-31

### Added
- **Sort It Out** — Category sorting game with streak bonuses and speed timer. Terms appear one at a time, student taps the correct category bucket. 1.25x scoring tier.
- **Who Am I?** — Progressive clues game. Guess the term with fewer clues for more points (5/4/3/2). Clues progress from a distinguishing hint to full definition. 1.25x scoring tier.
- **Four Corners** — Odd-one-out game. 4 terms shown, 3 share a category, find the one that does not belong. 8-second timer with time bonus. 1.25x scoring tier.
- **Learn Mode mini-game breaks** — Every ~6 slides, a quick 3-question mini-game appears (rotating Sort It Out, Who Am I?, Four Corners). Uses recent session terms and feeds multi-source mastery.
- **Multi-source mastery** — Terms can now be mastered through flashcards (instant), 2+ different activities, or 3+ correct answers in the same activity. Categories unlock faster for engaged students.
- **Scoring tiers (westward-expansion)** — Analysis games earn 1.25x, recognition games earn 0.75x. Learn Mode stays highest at 1.5x+. Incentivizes deeper activities without punishing easier ones.
- **Learn Mode streak bonus** — Consecutive daily Learn Mode sessions earn escalating multipliers: Day 1 (1.5x), Day 2 (1.75x), Day 3+ (2.0x). Streak badge shown on home screen.
- **Smart nudges** — Gentle toast suggestions guide students toward Learn Mode and higher-order games. Max 2 per session, never shaming.
- **Activity ordering by impact** — Games section now shows highest-impact activities first (Sort It Out, Who Am I?, Four Corners at top; Term Catcher at bottom)

## [8.4.1] - 2026-03-30

### Added
- **Per-unit music playlists** -- Music player now loads unit-specific tracks. Westward Expansion unit has 23 period-appropriate tracks (Stephen Foster, Civil War songs, spirituals, frontier folk)

### Fixed
- "New best time!" message now displays correctly on first perfect score
- Union States quiz count corrected from 20 to 19
- MC distractors drawn from filtered quiz subset (not all 42 regions)
- Quiz progress saved per subset (union, confederate, etc.) so scores do not overwrite each other
- Border state badge contrast improved for WCAG AA compliance
- Null guard on getBBox prevents crash if SVG group not found
- Minimum quiz time floor scales with region count (not hardcoded 45s for all subsets)

### Removed
- Cleaned up unused planning documents, teacher handouts, export scripts, and source screenshots from repository

## [8.4.0] - 2026-03-30

### Added
- **States & Territories, 1861 Map Quiz** — Interactive SVG map of all 42 states and territories on the eve of the Civil War, available in the westward-expansion unit
- **Map Learn Mode** — Click any region to see a tooltip with name, allegiance (Union/Confederate/Border/Territory), year of statehood or territorial establishment, and capital as of 1861. Regions color-coded by allegiance (blue=Union, red=Confederate, gold=Border, green=Territory)
- **Map Quiz Mode** with 6 subset options: All Regions (42), States Only (34), Territories Only (8), Union States (20), Confederate States (11), Border States (4)
- **Mobile Learn Mode** — Card list grouped by States/Territories with allegiance badges; small context map highlights the region when a card is tapped
- **Mobile Quiz Mode** — Context map with highlighted target region and 4 multiple-choice buttons; distractors filter out already-answered regions
- **Quiz UX** — Explore counter in Learn mode ("8 of 42 explored"), mid-quiz encouragement ("Halfway there!", "Almost done!", "Last one!")
- **Keyboard navigation** — All SVG regions have tabindex, role=button, aria-label, and Enter/Space support
- **Accessibility** — aria-live on quiz prompts, focus-visible on MC buttons, strikethrough on wrong MC answers, role=img on mobile SVG
- **Achievement integration** — Perfect score, speed (under 2 min), and completion achievements for 1861 quiz
- **Leaderboard integration** — Scores submitted on perfect quiz completion
- **Region data module** — `study-tools/engine/js/data/map-1861-data.js` with allegiance fields, pre-built ID lookup map for O(1) access

### Fixed
- Missing `var self = this` in dashboard `loadLeaderboardPreview()` causing "Failed to load leaderboard" error
- Service worker cache not invalidating on new deployments

## [8.3.0] - 2026-03-27

### Added
- **Learn Mode** — Guided study activity inspired by Seneca Learning. Presents content as short, interactive slides with adaptive depth (3-tier system), pre/post assessments with growth tracking, structured reflection prompts, and an always-available Wonder button for capturing student thinking
- **Wiki Writer** — Bonus challenge after Learn Mode sessions where students write Simple Wikipedia-style entries for terms they studied (+10 min bonus points, 1 per day). Best entries can become real Wikipedia contributions
- **Unit-specific reflection prompts** — Each unit has tailored reflection questions tied to its essential question and themes, loaded from config.json
- **1.5x points multiplier** for Learn Mode (rewards deeper study over games)
- **30-minute daily cap** for Learn Mode (vs 15 min for other activities)
- **Dashboard: Wiki Entries tab** — View student wiki submissions filterable by term
- **Dashboard: Forgot Password** — Password reset flow with email link and update form
- **Dashboard: Unit filter** — Now loads all configured units from units.json

### Added (Westward Expansion Unit)
- **New unit: Westward Expansion & Reform** — Complete second study unit behind password gate
- 56 vocabulary terms across 4 categories (Jackson's America, Westward Trails, War & Compromise, Two Americas)
- 31 practice questions, 5 short answer, 16 fill-in-blank, 4 typing passages
- 16 timeline events with month precision
- 16 sourced historical quotes, 16 sourced fun facts (all URLs verified)
- 4 textbook chapters with 20 sections at 3 reading levels each
- 16 source analysis sources (cartoons, maps, painting, primary documents)
- SVG territorial expansion map quiz with 8 accurate regions (Seterra-sourced paths)
- 16 portrait images, 15 vocab images from Wikimedia Commons
- Sunset Trail color theme (warm brown dark mode background)
- 18 activities enabled (all except SIFT)

### Changed
- **Activity cap messages** — Now show dynamic remaining time and are clearer about the per-activity daily limit
- **Terms mastered indicator** — Only shows on flashcards card, not every activity
- **Textbook description** — Generic instead of "Early Republic" specific
- **Dark mode backgrounds** — Unit-specific via theme config (bgDeep/bgCard/bgElevated/bgSurface)
- **Source analysis** — Refactored for multi-unit support (unit-specific source data)
- **Map quiz** — Refactored for multi-unit support (unit-specific regions, descriptions, draw order)
- **Fun facts** — Engine now supports object format with text/source/sourceUrl (backward compatible with plain strings)
- **Resources** — Added simpleWikiUrl override for terms without Simple Wikipedia pages

### Fixed
- Map quiz crash from missing unitId argument in MasteryManager call
- Broken quote source URLs replaced with verified Wikiquote/TSHA links
- Broken Avalon Law Yale URL for Declaration of Sentiments
- Bear Flag Republic wiki links pointing to nonexistent pages
- 19 Simple Wikipedia links for terms without pages

## [7.6.3] - 2026-03-11

### Added
- **Unit filter** — Dropdown to filter scores, leaderboard, and vocab insights by unit
- **Sortable columns** — Click any column header to sort ascending/descending on all dashboard tables (overview, students, scores, leaderboard)
- **Vocab Insights tab** — Shows which terms students find hardest based on flashcard ratings, with difficulty bars and alerts for terms rated hard by 40%+ of students
- **Leaderboard tab** — Read-only preview of all student rankings (pending entries shown dimmed)
- **Overview leaderboard** — Top 10 students shown inline below overview stat cards
- **Teacher account restriction** — Dashboard login restricted to authorized email only

### Fixed
- **Student delete** — Missing RLS DELETE/UPDATE policies on students table prevented deletion; added policies to Supabase
- **Dashboard leaderboard sync** — Overview and Leaderboard tabs now show all entries (including pending) instead of only approved
- **Class filter on Scores tab** — Was ignored; now filters server-side
- **Approve All respects filters** — Only approves visible (filtered) entries, not all
- **Vocab Insights rating mismatch** — Flashcards use "again/hard/good/easy" not "hard/medium/easy"; ratings now mapped correctly
- **Sort arrow icons** — Were showing raw `u25B2` text instead of ▲/▼ symbols

### Changed
- **Dashboard loading speed** — All queries parallelized with Promise.all; eliminated duplicate class lookups and sequential awaits
- **Reusable sortable table helper** — Shared `_sortableTable` utility replaces per-tab sort implementations

## [7.5.0] - 2026-03-10

### Changed
- Internal dashboard performance improvements (overview query parallelization)

## [7.4.0] - 2026-03-10

### Added
- **Map quiz bonus points** — Perfect map runs (100%) earn bonus points: `max(0, 180 - seconds)`, rewarding speed
- **Map Speed Run leaderboard tab** — Fastest perfect map times ranked separately with podium
- **Score formula explanation** — "Vocab (×10) + Test Score + Study Min + Map Bonus = Total" shown above rankings
- **Map bonus column** — Map time and bonus visible in Top Students stats and teacher dashboard

### Changed
- Leaderboard composite score now includes map bonus in calculation

## [7.3.0] - 2026-03-09

### Fixed
- **Study time tracking** — All students showed 0 minutes in teacher dashboard due to three bugs:
  - Returning students never got a session row created (startSession not called on page load)
  - Session end used async/await during page unload which browsers ignore; replaced with keepalive fetch
  - Leaderboard study_time_seconds not updated on page close; now synced via keepalive fetch and periodic sync loop
- **Dashboard study time source** — Now reads from progress table studyTime (more reliable) with sessions fallback

### Added
- **"Continue Studying" home button** — Prominent CTA on the home page that routes directly to flashcards (or practice test if all vocab mastered), with progress hint
- **Enforced flashcard rating** — Next button and arrow keys disabled until student flips and rates the card; prevents skipping without engaging
- **Collapsed flashcard controls** — Category filter, shuffle, and help buttons hidden behind an "Options" toggle to reduce visual clutter

## [7.2.0] - 2026-03-08

### Fixed
- **Textbook tab highlighting** — Active section tab now correctly highlights when navigating
- **Textbook listener leak** — Removed stale event listeners on section switch
- **Textbook toggle icon** — Sidebar collapse icon now updates correctly

## [7.1.0] - 2026-03-08

### Added
- **Textbook activity** — Interactive reading experience with full Early Republic content (4 segments, 24 sections):
  - 3 non-stigmatizing reading levels: Easier, On Grade, Challenge
  - Collapsible sidebar navigation with section tabs
  - Vocab term highlighting with popup definitions
  - Primary source quotes, Key Idea callouts, Stop & Think prompts, Quick Check quizzes
  - Per-section "Mark as Read" with progress tracking
  - Remembers last position and reading level across sessions
  - Always accessible (no mastery gating)

### Changed
- Textbook layout — compact top bar (segment nav + level picker in one row), vertical sidebar tabs replace horizontal pills

## [7.0.3] - 2026-03-07

### Fixed
- **Source Analysis** — "Begin Analysis" button was broken (missing variable declaration caused silent error)
- **SIFT Practice** — Source URLs are now clickable links that open in a new tab
- **Activity card ordering** — Cards on Practice and Games tabs no longer shuffle randomly; order matches config

### Removed
- **Sketch & Match** — Disabled until unique images are available per term (shared images made matching impossible)

## [7.0.0] - 2026-03-07

### Added
- **SIFT Practice activity** — Evaluate 6 real sources about the Early Republic using the SIFT method (Stop, Investigate, Find, Trace):
  - 3 reliable sources: Founders Online (National Archives), Mount Vernon Digital Encyclopedia, Monticello Spurious Quotations
  - 3 unreliable sources: PragerU AI-generated founding father videos, QuoteFancy unsourced quotes, Pinterest quote boards
  - Guided SIFT walkthrough with note-taking for each step
  - Reliable/Unreliable verdict buttons with scoring
  - Results page with detailed explanations, SIFT breakdowns, and student notes review
  - Source screenshots, metadata (author, URL, date, publication)

### Changed
- **Source Analysis** — Removed SIFT method card from intro (moved to dedicated SIFT Practice activity); now focuses on primary vs. secondary source identification

## [6.6.0] - 2026-03-07

### Added
- **Auto-update on version change** — App detects new versions, clears service worker caches, and reloads automatically; no more manual hard-refresh needed

### Removed
- **YouTube links from Resource Library** — Removed due to ads; students now have Simple English Wikipedia and Wikipedia (both ad-free)

## [6.5.0] - 2026-03-07

### Added
- **Auto study time tracking** — Time spent in activities now automatically counts toward study time; pauses after 60 seconds of inactivity or when tab is hidden; resumes on interaction
- **Fill-in-the-Blank feeds flashcards** — Wrong answers mark corresponding vocab terms as "Again" in flashcards and add them to the weakness tracker; feedback message shown on results screen
- **Resource Library mastery indicators** — Each term shows a colored badge (Mastered/Learning/Study) based on flashcard ratings; category headers show mastery counts (e.g., "3/7 mastered")

### Changed
- **Resource Library: Kids Wiki link** — Replaced Kiddle search results link with direct link to Kiddle encyclopedia article pages
- **Home page name deduplication** — Student name now only appears once (header greeting); removed from "Here's how to study" title and progress heading

## [6.4.0] - 2026-03-07

### Changed
- **Short Answer cards redesigned** — Removed images, replaced with color accent bars; significantly larger text (1.5em summary, 1em badges, 0.95em term chips) for readability in both light and dark mode
- **README updated** — Brought up to date with all features through v6.4 (How to Study, Sketch & Match, settings gear, practice test mastery loop, deep linking, etc.)
- **Teacher Guide updated** — Added How to Study and Sketch & Match to activity reference tables

### Fixed
- **Crossword double-counting** — Clicking "Check" after completing a crossword no longer increments the puzzles completed counter repeatedly
- **Timeline perfect scoring** — Perfect score only counts when years are hidden (challenge mode); with years shown, students get a congratulations message but no perfect credit or achievement
- **Map Quiz cleanup** — Removed Great Lakes overlays, restored original clean map

### Removed
- **Map Quiz: Great Lakes blobs** — Removed simplified lake shapes that didn't match the map well

## [6.2.0] - 2026-03-07

### Removed
- **Map Quiz: British North America blob** — Removed the poorly-shaped British territory overlay; Great Lakes remain for geographic context

### Changed
- **Music player auto-shuffle** — Playlist is shuffled on load and starts with shuffle enabled; each time the player opens, songs play in a different random order

## [6.1.0] - 2026-03-07

## [6.0.0] - 2026-03-07

### Changed
- **Timeline events now include months** — All 10 events updated with historically verified months (e.g., "1794" → "July 1794" and "November 1794") so students can distinguish events that share the same year

### Fixed
- **Timeline: remove placed events** — Tap a placed event then tap the events area to return it to the pool
- **Timeline: shuffle button** — New shuffle button to re-randomize the event pool order

## [5.9.0] - 2026-03-07

### Changed
- **Practice Test redesign** — Now pulls 10 random questions per session instead of all at once:
  - Tracks which questions have been answered correctly across sessions
  - Prioritizes unmastered questions, fills remaining slots with review questions
  - Mastery progress bar shows overall completion (e.g., "23/37 questions mastered")
  - Students keep taking tests until every question answered correctly at least once
  - "All Questions Mastered" celebration screen when complete
  - Wrong answers feed back to flashcards — marks related vocab terms as "Again" for re-study

## [5.8.0] - 2026-03-07

### Fixed
- **Source Analysis dark mode contrast** — Description text and "sessions completed" stats were nearly invisible in dark mode (hardcoded `#555` and `#4b5563`); now uses theme variables

## [5.7.0] - 2026-03-07

### Changed
- **Short Answer card redesign** — Replaced small text cards with visual, color-coded cards:
  - Each topic gets a distinct accent color for visual differentiation
  - Topic images from vocabulary database shown on cards
  - Question summaries instead of truncated text
  - Key terms preview chips on each card
  - Larger card size with better contrast and readability

## [5.6.0] - 2026-03-07

### Changed
- **Short Answer redesign** — Replaced dropdown selector with card-based question grid:
  - Each question shown as a clickable card with topic, preview text, and number badge
  - Green checkmark on cards with saved responses
  - Full question view with back button, prev/next navigation
  - Styled save button and responsive layout
- **Map Quiz: British North America** — Added non-interactive British territory above the US border for geographic context, with dashed border and label
- **Map Quiz: Great Lakes** — Added simplified Great Lakes (Superior, Michigan, Huron, Erie, Ontario) as water features

## [5.5.0] - 2026-03-07

### Fixed
- **"Explain it to me" dark mode contrast** — Text in expand boxes was nearly invisible in dark mode (hardcoded dark color on dark background); now uses theme variable
- **Map Quiz "Atlantic Ocean" label** — Text was cut off by SVG viewBox; widened viewBox from 900→960, repositioned and rotated label to fit
- **Map Quiz viewport** — Wider viewBox shows more of the map area including the Atlantic coast

### Changed
- Map Quiz border-radius and border styling improved

## [5.4.0] - 2026-03-07

### Added
- **Deep linking to activities** — Share links like `?unit=early-republic#map-quiz` to open specific activities directly
- URL hash updates when navigating activities, clears when returning home

### Changed
- **Map Quiz always unlocked** — No longer gated behind mastery; students can access it immediately

## [5.3.0] - 2026-03-07

### Added
- **"Study Smart" badge** — Achievement earned by passing the How to Study comprehension quiz (5/6 correct)
- Badge registered in achievements.js so it displays in the achievements panel

## [5.2.0] - 2026-03-07

### Added
- **How to Study nudges** — New students redirected to How to Study page after first sign-in; returning students get a one-time toast nudge after 90 seconds
- **Collapsible strategies** — How to Study page strategies now click-to-expand with chevron indicators
- **Comprehension quiz** — 6-question quiz at the bottom of How to Study page; awards Study Smart badge at 5/6 correct
- **Expand/Collapse All** toggle button for strategy cards
- **Smart back navigation** — "Back to Study Tools" uses browser history when coming from the main app, preserving the user's previous state

### Fixed
- How to Study dark mode contrast for quiz feedback, letter badges, and badge earned text
- Timeline "Show Years" toggle was broken (old wrapper not removed before re-rendering)
- Short Answer select dropdown was unstyled browser default; now themed with proper spacing and label

## [5.1.0] - 2026-03-07

### Added
- **Sketch & Match game** — Two modes (term→image, image→term) with streak tracking and weakness tracker integration
- **"Make Your Own Example"** on flashcards — Students can write their own examples for terms, saved to localStorage
- **Settings panel** — Single floating gear button replaces 3 separate floating buttons; slide-up panel with theme toggle, dyslexic font toggle, and search shortcut

### Changed
- Flashcard images enlarged from 140×120 to 220×200px and centered
- Three floating buttons (theme, font, search) consolidated into single settings gear

## [5.0.0] - 2026-03-07

### Added
- **Teacher Dashboard enhancements:**
  - Version display badge in dashboard header
  - Class Codes tab — create, view, copy, and delete class codes
  - Scores tab — approve/reject student leaderboard entries with status badges
  - Student editing modal — edit name, change class, delete student with cascading cleanup
  - Activity Usage tab (renamed from Units) — per-unit stats with student counts, avg mastery, avg test scores, activity engagement bars

## [4.2.0] - 2026-03-07

### Added
- **Map Quiz activity** — Click-to-identify 1802 US map with 24 regions (states + territories + foreign holdings)
- **Cartographer achievement** — Badge for 100% map quiz with no mistakes

### Fixed
- Randomized practice test answer positions and question order
- Crossword uses full terms
- Timeline hides years by default
- Added back button to activities

## [4.1.0] - 2026-03-06

### Added
- **Study Music player** — Collapsible floating music player for studying:
  - Loads tracks from `audio/tracks.json` manifest
  - Play/pause, skip forward/back, clickable progress bar
  - Volume slider with mute icon states
  - Track title and artist display
  - Auto-advances to next track on end
  - Collapse to title bar or close entirely
  - Persists across activity navigation
  - Accessible from Tools menu
  - Self-hosted MP3s (no ads, no external services)
- **`audio/` directory** — Folder for self-hosted study music MP3 files

## [4.0.0] - 2026-03-06

### Added
- **3D Tower Defense game** — New vocabulary-powered tower defense game built with Three.js:
  - Answer timed vocabulary questions (10 seconds each) to earn coins
  - Build 4 tower types: Quill (fast), Cannon (area damage), Frost (slows), Eagle (long range)
  - 10 waves of enemies with increasing difficulty (more enemies, more HP, faster)
  - S-curve path with grid-based tower placement
  - Low-poly procedural geometry optimized for Chromebooks (no imported 3D models)
  - Streak bonus for consecutive correct answers
  - Wrong answers tracked in weakness tracker
  - Start screen with tower previews and best score
  - Victory/Game Over screen with stats
- **Three.js CDN** — Loaded on-demand only when Tower Defense is opened (no impact on other activities)

### Changed
- Removed Typing Race from default activities (replaced by Tower Defense)

## [3.3.0] - 2026-03-06

### Added
- **"Explain It To Me" feature** — Kid-friendly simple explanations for every vocabulary term, accessible via lightbulb button:
  - **Flashcards** — Button on the back face reveals a plain-language explanation below the definition
  - **Practice Test** — Appears after wrong answers to help students understand what they missed
  - **Resource Library** — Available on every term card for quick clarification
  - All 37 vocabulary terms have hand-written `simpleExplanation` fields with relatable analogies and plain language

## [3.2.0] - 2026-03-06

### Added
- **Fill-in-the-Blank redesign** — Questions now appear one at a time with progress bar, dot navigation, and prev/next buttons instead of all-at-once scrolling
  - **Type It mode** — Students can choose to type answers instead of using the word bank
  - **Word Bank mode** — Tap a word, then tap the blank (with clear instructions)
  - Mode selector screen at start with clear descriptions
  - Results screen shows all answers with correct/incorrect highlighting
- **Vocab Tower Defense design doc** — Design document for upcoming 3D tower defense game at `docs/plans/`

### Changed
- Fill-in-the-Blank moved from all-at-once layout to single-question stepper for less scrolling

## [3.1.0] - 2026-03-06

### Added
- **1v1 Quiz Race** — New 2-player same-screen game: Player 1 uses keys 1-4, Player 2 uses keys 7-0. Race to answer multiple-choice questions with 6-second timer, correct = +1, wrong = -1. Key hints shown on each option.
- **Teacher Analytics Dashboard** — Three analytics cards in teacher view:
  - **Popular Activities** — Bar chart showing usage counts per activity with "underused" warnings
  - **Tricky Terms** — Top 10 most-missed vocabulary terms aggregated from weakness tracker and flashcard ratings
  - **Review Recommendations** — AI-generated suggestions based on mastery rates, activity usage gaps, and common struggles
- **Click-to-cycle quotes** — Click the quote card on the home page to slide to the next quote with smooth transition animation and "Tap for more quotes" hint

### Changed
- Removed Category Sort from default unit activities (replaced by Quiz Race)

## [3.0.0] - 2026-03-06

### Added
- **Leaderboard system** — New "Leaderboard" nav tab with three sub-tabs:
  - **Top Students** — Individual rankings with podium visualization for top 3 (gold/silver/bronze), score breakdown (vocab × 10 + test score + study minutes)
  - **Class Battle** — Class-vs-class rankings with animated horizontal bar chart, ranked by average student score
  - **Achievements** — Moved from home page to leaderboard tab to reduce clutter
- **Teacher leaderboard management** — In teacher dashboard:
  - Approve individual students or "Approve All" for the leaderboard
  - Remove individual entries
  - Reset entire leaderboard with confirmation
  - Status badges (Pending/Approved) with class and score details
- **Auto-score submission** — Scores automatically submitted to Supabase on every activity save and when visiting the leaderboard
- **"Top Student" achievement** — New badge for reaching #1 on the leaderboard
- **`leaderboard` database table** — `student_id, unit_id, score, vocab_mastered, best_test_score, study_time_seconds, approved` with RLS policies

### Changed
- Achievements removed from home page stats container (now in Leaderboard tab)
- Nav bar now includes Leaderboard between Games and Tools

## [2.5.0] - 2026-03-06

### Changed
- **Achievements merged into progress** — Badge grid now renders inside the stats/progress container instead of a separate section, saving vertical space
- **Numbered study flow** — Home page welcome replaced with clear 1-2-3 step cards (Learn → Practice → Play) with descriptions and CTA buttons
- **Quote card more prominent** — Larger portrait (72px), primary-colored border, gradient background tint, bolder author text
- **Removed separate badges-container** from HTML layout

## [2.4.0] - 2026-03-06

### Changed
- **Condensed home page** — Smaller progress tracker (reduced padding, font sizes, hidden progress labels), compact achievement badges (56px inline flex instead of 90px grid), tighter quote card spacing
- **Fun fact moved to footer** — Historical fun facts now display in the site footer on every page instead of below the quote card on the home page only
- **Focus timer no longer overlaps header** — Timer bar pushes page content down via `body.timer-active` class instead of covering the sticky header; reduced timer bar height from 44px to 36px
- **Compact achievements** — Heading and summary merged into a single inline row; badges reduced to 56px with smaller icons/text
- **Light mode polish** — Replaced remaining hardcoded `rgba(255,255,255,...)` in wordle, timeline, source analysis, and achievement styles with theme-aware CSS variables; loading screen uses CSS variables

## [2.3.0] - 2026-03-06

### Added
- **Light/dark mode toggle** — Sun/moon button (fixed bottom-right) with localStorage persistence; full light theme with adjusted shadows, borders, and contrast
- **`--font-mono` CSS variable** — Monospace font variable for consistent typing-related UI

- **New quotes** — Benjamin Banneker (letter to Jefferson), Tecumseh (speech to Osages), John Marshall (Cohens v. Virginia), Andrew Jackson (Bank War), with portraits and verified sources
- **5 new fun facts** — Banneker, Tecumseh, Marshall, Jackson

### Changed
- **Typing Practice colors** — Replaced all hardcoded Monkeytype colors (#323437, #e2b714, #646669, #ca4754, #d1d0c5) with site CSS variables for full theme consistency
- **Typing Practice fonts** — Replaced all hardcoded `'Roboto Mono'` references (10+ instances) with `var(--font-mono)` CSS variable
- **Reduced vertical spacing** — Tighter stats, cards, header, sections, quote card, and footer padding to minimize scrolling on home page
- Fixed-position button stack reordered: search (top), theme toggle (middle), dyslexic font (bottom)

## [2.2.0] - 2026-03-06

### Added
- **Women's quotes** — Abigail Adams (2 quotes), Mercy Otis Warren, and Dolley Madison with verified sources and local portraits
- **Toussaint Louverture quote** — "tree of black liberty" quote with portrait, representing Black voices in the Early Republic era
- **Haitian Revolution fun facts** — Two new fun facts connecting the Haitian Revolution to the Louisiana Purchase

### Changed
- Washington abolition quote now includes editorial bracket `[slavery]` for 8th-grade clarity
- Replaced misattributed Dolley Madison quote with her verified letter about saving Washington's portrait during the War of 1812

## [2.1.0] - 2026-03-06

### Added
- **Command palette** — Searchable command launcher (`/`, `Cmd+K`, or visible search button) for quick navigation to any activity, tool, or shortcut
- **Hidden teacher dashboard** — Type "teacher" in the command palette to access; magic link email auth restricted to approved school domains (@edmonds.wednet.edu), with password fallback
- **Collapsible header** — Header and nav collapse into a compact activity topbar when students enter an activity, maximizing screen space for content
- **Historical flavor on home page** — Random historical quote with portrait and fun fact displayed on the home screen, pulled from unit config
- **Responsive progress bar** — Slim 10px bar with percentage label displayed below instead of cramped text inside the fill

### Changed
- Container max-width widened to 1280px for better desktop utilization
- Stats grid uses fixed 4-column layout (2-col on mobile) instead of auto-fit
- Stat values use primary text color instead of accent for better readability
- Keyboard shortcuts modal now built with safe DOM methods (no innerHTML)

### Fixed
- Wordle no longer repeats the same term consecutively — tracks recent words and cycles through half the pool before repeating
- Magic link auth redirect no longer lands on welcome screen — detects auth hash before showing name/period input
- URL cleaned properly after magic link redirect (no trailing `#`)

## [2.0.0] - 2026-03-06

### Added
- **Dark theme redesign** — Complete visual overhaul with Outfit font, dark slate backgrounds, and cohesive CSS variable system (`--bg-deep`, `--bg-card`, `--bg-surface`, `--text-primary`, etc.)
- **Anki-style flashcards** — Spaced repetition with 3D flip animation, confidence rating (Again/Hard/Good/Easy), progress dots, and session completion stats
- **Cross-activity weakness tracking** — Wrong answers in Practice Test, Lightning Round, and Typing Practice feed into a shared `weakness_tracker`, surfaced as review suggestions in Flashcards
- **Per-term typing snippets** — Each vocabulary term has a 2-3 sentence mini-passage; weak terms highlighted in amber and prioritized for practice
- **Source Analysis activity** — SIFT method primary source analysis with classification, contextual questions, and scoring
- **Mastery gating** — Activities unlock progressively as students demonstrate mastery
- **Student welcome screen** — Name and period input overlay with personalized greetings throughout the app
- **Historical flavor content** — 15 era-appropriate quotes with Wikimedia Commons portraits and 15 fun facts from the 1785-1815 period in config
- **Resource Library** — Searchable, collapsible vocabulary reference with Kiddle, Wikipedia, and YouTube links per term
- **Achievement system** — Unlockable badges with confetti animations for milestones (perfect scores, streaks, speed records)

### Changed
- Font family from Roboto/Lexend to Outfit (variable weight 300-900)
- All activity UI components converted from white/light backgrounds to dark theme
- Category card colors updated for dark theme contrast (study=blue, practice=purple, games=green)
- Feedback colors use semi-transparent RGBA instead of solid light backgrounds (e.g., `rgba(34,197,94,0.15)` instead of `#dcfce7`)
- Practice test answer positions randomized per question with persistent shuffle maps
- Activity card grid alignment and button styling unified

### Fixed
- Source analysis "Questions:" field showing blank after score screen (empty array was truthy)
- Flashcard content overflow on long definitions
- Timeline, crossword, and all game activities now render correctly on dark backgrounds
- Modal, toast, and input styling consistent with dark theme
- Hangman gallows visible on dark backgrounds (was `#333` on dark)

## [1.0.0] - 2026-03-05

### Added
- Core engine with plugin-based activity architecture
- 13 study activities: Flashcards, Practice Test, Short Answer, Fill-in-the-Blank, Timeline, Category Sort, Wordle, Hangman, Flip Match, Typing Race, Term Catcher, Lightning Round, Crossword
- Config-driven unit system with vocabulary, questions, timeline events
- Progress tracking via localStorage with optional Supabase cloud sync
- Teacher dashboard for viewing student progress across classes
- Landing page with unit picker
- Study tools: note-taking guide, focused study timer, printable study guide, progress export
- Keyboard shortcuts (1-5 for nav, ? for help, Esc to close modals)
- Touch support with tap-to-select for all drag-and-drop activities
- Loading spinner while config loads
- Toast notification system (replaces browser alert dialogs)
- Welcome cards on home screen with quick-start guidance
- Blue gradient theme (#1669C5 to #1F90ED) with CSS custom properties
- Google Fonts: Roboto for headings, Lexend for body text
- OpenDyslexic font toggle (persists preference via localStorage)
- Root redirect from repo root to study-tools landing page
- Supabase database schema with Row Level Security
- README and versioning

### Fixed
- Wordle no longer gives partial words (e.g., "dept" from "Dept. of War") - filters to single-word terms only, supports up to 12 letters
- Typing Race provides progressive hints when stuck (character count, first letter, half reveal) and a skip button
- Practice test answer positions randomized (was 96% at position B) and question order shuffled
- Crossword uses full terms instead of first word only
- Timeline defaults to Challenge Mode (years hidden) with toggle
- Term Catcher falling terms all look identical so students must read them (no color giveaway)
- Lightning Round button contrast improved for readability
- Flashcard content no longer overflows on long definitions
- Practice test saves and restores current question index
- All hardcoded green tints updated to match blue theme

### Security
- Supabase Row Level Security policies for client-side writes
- No innerHTML usage with user-provided content
