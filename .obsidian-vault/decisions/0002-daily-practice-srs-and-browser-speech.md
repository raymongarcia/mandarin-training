---
title: Daily Practice uses an in-app SM-2 scheduler, browser speech recognition and local-first card storage
date: 2026-12-12
status: accepted
---

# ADR: Daily Practice uses an in-app SM-2 scheduler, browser speech recognition and local-first card storage

## Context

The learner (a total beginner, 20–30 minutes a day) wants a daily, evidence-based routine for learning to speak. The app only had linear lessons with no spaced review, no tone training and no speaking check. See the spec `specs/daily-practice.md`.

## Decision

- **Scheduler:** an SM-2-style algorithm with learning steps (1 min, 10 min, graduate to 1 day), written as pure functions in `app/lib/practice/srs.ts`. It is simple, well understood and unit-testable. FSRS would schedule more efficiently but needs more review data and parameters than a single beginner has.
- **Speaking check:** the browser's Web Speech API (`zh-CN`), free and built into Chrome and Edge. The transcript is compared with the target by character similarity (`compareSpeech.ts`). Where recognition is missing, the learner records, compares and rates themselves. No paid API.
- **Storage:** local-first in `localStorage` (`mandarin-training:practice:<userId|local>`), the same pattern `useLearningProgress` uses for lesson progress. When signed in, card states sync to a new `practice_cards` table under RLS through `/api/practice`. Each card keeps a client `updated_at`; the newest change wins on both the client merge and the server upsert.

## Consequences

- Recognition returns characters, not tones, so tone accuracy cannot be graded automatically. The tone drill trains perception, and recordings let the learner compare their tones by ear.
- Safari and Firefox fall back to self-rating.
- Tone statistics and the in-progress session are stored only on the device.
- New migration `20261212000000_create_practice_cards.sql` must be run in Supabase before signed-in sync works.
- Vitest was added as the project's first test runner.
