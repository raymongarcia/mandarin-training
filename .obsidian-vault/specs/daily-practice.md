---
title: Daily Practice (science-based speaking routine)
date: 2026-12-12
status: implemented
---

# Spec: Daily Practice (science-based speaking routine)

## Goal

One session of about 25 minutes that a beginner opens every day to learn to **speak** Mandarin. The app decides what to study, makes the learner say Mandarin out loud, checks it with browser speech recognition, and schedules each phrase's next review.

## The method and its evidence

| Principle | Evidence | How the session uses it |
|---|---|---|
| Spaced repetition | Spacing effect (Cepeda et al., 2006, meta-analysis) | Each phrase has a due date; intervals grow after success and shrink after a lapse (`app/lib/practice/srs.ts`) |
| Retrieval practice | Testing effect (Roediger & Karpicke, 2006) | Review shows the English; the learner says the Mandarin before seeing it |
| Production with feedback | Output hypothesis (Swain, 1985); corrective-feedback research | Recognition transcript compared to the target, model audio and own recording replayed |
| Tone perception, many voices | High-variability phonetic training: tone identification improved about 21% (Wang et al., 1999) | Daily tone drill with minimal pairs, rotating voices |
| Shadowing | Shadowing studies on L2 prosody and fluency | New phrases shadowed 3 times; a mini-dialogue shadowed line by line |
| Chunks, most frequent first | Lexical approach; HSK 1 frequency | Cards are short useful phrases, introduced in order |
| Interleaving | Rohrer & Taylor, 2007 | Due reviews are shuffled; tone drill mixes tones |
| ~85% success | "Eighty-five percent rule" (Wilson et al., 2019) | 8 new phrases a day when recent recall is >90%, 3 when <75%, else 5; 2 at most with a full backlog |
| Short, daily, distributed | Distributed practice; sleep consolidation | Review cap of 40; one session a day, extra review without new phrases |

## Session

1. **Tone warm-up**: 10 items. Single syllables until 40 tone answers, then two-syllable words, sandhi and neutral tone. Items are weighted toward the learner's weakest tones.
2. **Review**: due phrases, English → speak → reveal → rate Again/Hard/Good/Easy. The rating is suggested from the recognition score. "Again" brings the card back once at the end of the step.
3. **New phrases**: listen and shadow each new phrase, then recall each one (its first SRS rating).
4. **Shadowing**: an unlocked dialogue (rotates daily), or today's new phrases on day 1.
5. **Speak out**: up to 3 open questions, checked for on-topic keywords.

Roadmap for the content (`app/lib/practice/deck.ts`): stage 1–5 core beginner chunks (68), then the guided course's phrases.

## Acceptance Criteria

- [x] Practice tab and an Overview card open the session; the card shows phrases due.
- [x] Session resumes after a reload on the same day.
- [x] Works signed out (localStorage) and syncs card states to Supabase when signed in (`practice_cards`, newest change wins).
- [x] Falls back to record-and-self-rate when speech recognition is unavailable.
- [x] Unit tests for scheduler, session builder, speech comparison and storage merging (`npm test`).
- [ ] Manual check of the microphone flow in Chrome or Edge.

## Out of Scope

- Grading tones from the learner's audio (recognition returns characters only).
- Syncing tone statistics and the in-progress session across devices (they stay on the device).
- Free conversation with an AI tutor.
