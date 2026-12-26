# CLAUDE.md — mandarin-training

## Project

"Mandarin for Work": a Next.js web course that teaches practical Standard Mandarin (simplified characters + Hanyu Pinyin), deployed on Vercel at `https://mandarin-training.vercel.app`. Learners pick a path (kids, casual or HSK; the HSK path is stored as `business`), work through guided lessons of phrases with Pinyin, English meaning, audio, a speaking activity and a comprehension check, and track progress (completed lessons, study time, streaks, weekly activity). Progress is saved in the browser and, after a Supabase magic-link sign-in, synced to Supabase under Row Level Security. The main course has 50 lessons that follow HSK Standard Course 1 to 3 (ADR 0003).

## Tech Stack

| Layer           | Tool |
| --------------- | ---- |
| Language        | TypeScript 5.6, React 19 |
| Framework       | Next.js 16 (App Router, route handlers in `app/api/`) |
| Database        | Supabase (Postgres + Auth magic links + RLS), `@supabase/supabase-js` |
| Tests           | Vitest (`npm test`), unit tests beside the code in `app/lib/practice/*.test.ts` |
| Package manager | npm (`package-lock.json`), Node 20.x (`.nvmrc`) |
| Hosting         | Vercel |
| Audio           | `/api/pronunciation` proxies Google Translate TTS (`zh-CN`) |

## Current State

Update this section every time you return after a break. Thirty seconds here saves five minutes of re-orientation.

Last updated: 2026-12-26 (main course rebuilt on HSK Standard Course 1–3, not yet committed)

### Built

- Course dashboard and lesson player (`app/page.tsx`, `LessonPlayer`, `CourseLessonPlayer`)
- First lesson with Mandarin audio, tones, Pinyin and syllable pronunciation practice
- 50-lesson HSK course in six units (`app/lib/courseLessons.ts`, ADR 0003): each lesson has the textbook lesson's new words plus three phrases built from words taught so far
- Supabase progress sync with email magic-link sign-in; local-first progress in `localStorage` (`useLearningProgress`)
- Lesson completion unlocks the next lesson
- Dashboard metrics from Supabase: study time, streaks, completed lessons, practiced phrases, weekly activity (`/api/dashboard`)
- Word of the day (`WordOfTheDay.tsx`)
- Personalized learner paths: kids, casual, HSK (`business`) (`app/lib/learnerPaths.ts`)
- Voice playback button on each phrase card (`/api/pronunciation`)
- **Daily Practice** (spec `specs/daily-practice.md`, ADR 0002): a ~25 min daily speaking session opened from the Practice tab or the Overview card. Tone drill, spaced-repetition review, new phrases with shadowing, dialogue shadowing, speak-out. Browser speech recognition checks speaking. Local-first, synced to `practice_cards` when signed in. Code in `app/lib/practice/` and `app/components/practice/`.
- Vitest with 51 unit tests (scheduler, session builder, speech comparison, storage merge, HSK course content).

### In progress

- Nothing. Possible next step: the kids and casual paths still say "HSK words" but are not HSK-aligned.

### Broken / Blocked

- `npm run build` and `next dev` stop at the end with a Next.js message that the installed Next.js version has a known security vulnerability. Running the build a second time completes it, and `next start` then works. Decide whether to upgrade Next.js.

### Not yet implemented or verified

- Daily Practice has not been clicked through in a browser (the dev server stops at the check above). The microphone flow needs a manual check in Chrome or Edge.
- The `practice_cards` migration has not been run in Supabase yet, so signed-in practice sync is untested.
- No lint script in `package.json`.

## Key Decisions Made

These are settled. Do not reopen them without a good reason. ADRs live in `.obsidian-vault/decisions/`.

- AI context file lives in the vault and is imported by the root `CLAUDE.md` (ADR 0001).
- Progress is local-first (browser) and syncs to Supabase when signed in; completing a lesson must not depend on network or sign-in (from README; no ADR yet).
- All API routes require the learner's Supabase access token and rely on RLS; only the publishable key is used client-side (from README; no ADR yet).
- Daily Practice: SM-2 scheduler in-app, free browser speech recognition, local-first card storage with a Supabase table where the newest change wins (ADR 0002).
- The main course follows HSK Standard Course 1 to 3, one lesson per textbook lesson, with new lesson IDs (ADR 0003).

## File Map

```
mandarin-training/
├── CLAUDE.md                     # Pointer that imports this file
├── README.md                     # Course approach, Supabase setup, API endpoints
├── .env.example                  # NEXT_PUBLIC_SUPABASE_URL / _PUBLISHABLE_KEY
├── app/
│   ├── page.tsx                  # Home: dashboard, path picker, lesson list (largest component)
│   ├── layout.tsx, globals.css
│   ├── api/
│   │   ├── progress/route.ts     # GET/PUT learner progress (auth + RLS)
│   │   ├── dashboard/route.ts    # GET metrics, POST study seconds
│   │   ├── practice/route.ts     # GET/PUT Daily Practice card states (newest wins)
│   │   └── pronunciation/route.ts# GET ?text= → Mandarin TTS audio proxy
│   ├── components/
│   │   ├── LessonPlayer.tsx      # Guided first lesson (audio, tones, pronunciation)
│   │   ├── CourseLessonPlayer.tsx# Generic lesson player for course lessons
│   │   ├── WordOfTheDay.tsx
│   │   ├── AccountDialog.tsx     # Magic-link sign-in
│   │   └── practice/             # DailyPractice session runner + step components, SpeakButton
│   └── lib/
│       ├── practice/             # srs, deck, session, compareSpeech, practiceStore (pure, tested);
│       │                         # speech, recorder, playMandarin (browser); usePracticeState (sync hook)
│       ├── courseLessons.ts      # HSK 1–3 lesson data (words and phrases: hanzi, pinyin, meaning) and units
│       ├── learnerPaths.ts       # kids / casual / HSK (business) paths and catalogs
│       ├── useLearningProgress.ts# Local + Supabase progress hook
│       ├── authenticatedSupabase.ts # Per-request Supabase client from bearer token
│       └── database.types.ts     # Supabase table types
├── supabase/migrations/          # learning_progress, learning_activity, practice_cards tables (run in order)
├── .obsidian-vault/              # Obsidian knowledge base
│   ├── CLAUDE.md                 # ← you are here; AI context file
│   ├── 00-inbox.md               # Unprocessed notes and quick captures
│   ├── Dashboard.md              # Dataview: open bugs, open specs, recent decisions
│   ├── daily/                    # Daily notes, one file per session
│   ├── specs/                    # Feature specs before coding starts
│   ├── decisions/                # ADRs (NNNN-short-title.md) and _template-adr.md
│   ├── bugs/                     # Bug reports and investigation notes
│   └── retro/                    # Retrospectives and lessons learned
├── docs/agents/                  # Config for the mattpocock engineering skills
└── graphify-out/                 # Code knowledge graph (graphify)
```

## How to Work on This Project

1. Inspect the existing code (use the graphify graph first) and the relevant ADRs.
2. Explain the plan, and wait for approval when a decision affects architecture, data structure or scope.
3. Implement in small increments, with tests alongside each feature.
4. Run the relevant tests and report the results. Never claim a feature is complete without testing it. Run `npm test` and `npm run build`.
5. Record new decisions as ADRs, and update **Current State** before you stop.

## Do Not

- **Do not refactor a file just because it looks cleaner.** Only touch code related to the current task.
- **Do not commit secrets** (`.env`, keys, credentials).
- **Do not install Obsidian plugins that store data in a proprietary format.** Vault notes stay portable plain Markdown.
- **Do not use the Supabase service-role key** anywhere in the app, and never in a `NEXT_PUBLIC_` variable. Access goes through the learner's token + RLS.
- **Do not edit an applied migration.** Change the schema with a new timestamped file in `supabase/migrations/`, and update `database.types.ts` to match.
- **Do not break local-first progress.** Lesson completion must still work signed out and offline.
- **Keep Mandarin content consistent:** simplified characters, Hanyu Pinyin with tone marks, and an English meaning for every phrase.
