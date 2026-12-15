# Power Sort Export for Canvas New Quizzes

**Date:** 2026-12-15
**Request:** Add the Power Sort to the Question Exporter in a way that works with a Canvas New Quizzes question type.

## Findings

- **Where the data is.** Power Sorts live in a unit's `powerSorts` list: a `prompt`, three `bins` (label and hint) and `items` (text, the right bin, an explanation). Only Unit 3 (`building-a-government`) has them today: **Which Branch?** (17 powers; Legislative, Executive, Judicial) and **National, State or Both?** (17 powers; National, State, Both).
- **The matching New Quizzes type is Categorization:** the teacher names the categories, and students drag each answer into one. That is the Power Sort on a quiz.
- **No Canvas-accepted file format for Categorization is on file.** The Question Exporter writes three formats that real Canvas imports have accepted: multiple choice, multiple choice with a picture, and essay. Categorization, like Ordering and Hot Spot, exists only in New Quizzes, and Canvas does not publish the import format for it. The rule from the November map and timeline work still holds: a New Quizzes format is copied from a quiz Canvas itself exported, never guessed.
- **The Ordering and Hot Spot test quizzes from November were never confirmed in Canvas** and are not in the exporter, so there is no New Quizzes-only pattern to build on yet.
- **A multiple-choice version needs nothing new.** Each power can be one question with the three bins as the choices. That format is already verified and also works for Blooket and GiMKit.

## Proposed Changes

| # | Change | Why | Size |
|---|---|---|---|
| 1 | Add a **Power Sort** source card. Pick the sort; each power becomes a multiple-choice question: "Which branch of the national government has this power? *Declares war*" with the three bins as choices, in the same order on every question. Canvas, Blooket and GiMKit. | Works today in New Quizzes with a format Canvas has accepted. Seventeen quick questions per sort, or pick a subset. | S |
| 2 | Add a **Categorization** style to that card (Canvas only): one drag-and-sort question per sort, or split into smaller questions. Built by copying a Categorization question the teacher exports from New Quizzes. | This is the question type that matches the activity. | M, after a sample export |
| 3 | Put each item's `explanation` in as answer feedback. | Students see why after they submit. Feedback fields are another format detail, so this waits for the sample in item 2 for Categorization; for multiple choice it needs one test import. | S |
| 4 | Tests in `question-export-core.test.js`, plus README, TEACHER-GUIDE and CHANGELOG updates and a version bump on each commit. | Repo rules. | S |

## Decisions for the Teacher

1. Build the multiple-choice version (item 1) now?
2. For Categorization (item 2): make one Categorization question in a New Quiz (two categories and three or four answers is enough), then export that quiz from its Build page (the three-dot menu, Export) and share the zip. A course-level export leaves New Quizzes out, so it has to be the quiz's own export.
3. For Categorization, one question with all 17 powers, or several smaller questions (for example 6 powers each)? Seventeen draggable answers is a lot on a Chromebook screen.
4. Should explanations go in as feedback (item 3)?

## Teacher Answers (2026-12-15)

- He exported a Categorization question from a New Quiz and shared the zip the same day, so item 2 could be built from a real Canvas export. The question XML is kept as `engine/tools/_canvas-fixtures/categorization-export.xml`.
- **One question, ten powers:** three powers in two categories and four in the third, "with that explained clearly in the instruction," and one check in each category. Built as **Pick a quiz set: 4, 3 and 3**; the instruction is written from the counts and does not say which category gets four.
- Multiple choice (item 1) was not answered. It came along because Blooket and GiMKit need it, and Canvas can use it by switching the question type.
- Feedback (item 3) was not answered and is not built. The sample export carried no feedback, so there is no pattern for it yet.
- Open: which powers count as checks. Nine are marked in Which Branch? and need his confirmation.

## After Deploy

- Import one Power Sort .zip into a sandbox course as a New Quiz. Check that the choices or categories show, and that the right answers score.
