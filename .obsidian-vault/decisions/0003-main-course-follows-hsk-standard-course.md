---
title: The main course follows HSK Standard Course 1 to 3
date: 2026-12-26
status: accepted
---

# ADR: The main course follows HSK Standard Course 1 to 3

## Context

The 46-lesson business course labelled its phrases "HSK words", but they followed no HSK level or order, most were above HSK 1, and lessons 1 and 2 were identical. The owner asked for the lessons to follow the HSK course and chose to rebuild the whole course on the HSK Standard Course, over keeping the business content and over the newer HSK 3.0 syllabus (for which no lesson-by-lesson outline was found).

## Decision

- **Order:** one lesson per textbook lesson: 15 (HSK 1) + 15 (HSK 2) + 20 (HSK 3) = 50 lessons, in six units, two per level.
- **Words:** each lesson has a `words` list with the words its textbook lesson introduces, checked against a transcription of the textbooks' word tables (`joelypoley/hsk_standard_course_vocab` on GitHub). A word the book repeats is listed only the first time. Meanings are our own.
- **Phrases:** three original phrases per lesson, using only characters taught so far. `courseLessons.test.ts` enforces this. Three is also the limit: saved quiz progress accepts at most three answers.
- **IDs:** new lessons use `hsk-<level>-lesson-<nn>`. Only the first lesson keeps `unit-01-lesson-01`, because its guided player is mostly unchanged. Reusing the old IDs would have marked unseen lessons as complete, and completed lessons cannot be reopened.
- The path is still stored as `business`, so saved path choices and the Supabase data stay valid. Learners see "HSK learner".

## Consequences

- The business phrases (clients, suppliers, negotiation) are gone from the course. They remain in git history before this change.
- Learners who had passed lesson 1 of the old course continue from lesson 2. Their old completions stay stored and still count in the dashboard total, but not in the course progress.
- Daily Practice takes its extra phrases from this course. Saved cards for removed phrases stay stored but are no longer scheduled.
- The kids and casual paths are not HSK-aligned.
- HSK 3.0 has a larger word list (300 words at level 1). Moving to it would need a new ADR.
