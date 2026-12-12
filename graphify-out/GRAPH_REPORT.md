# Graph Report - mandarin-training  (2026-12-12)

## Corpus Check
- 58 files · ~44,821 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 6, .example 1)

## Summary
- 420 nodes · 792 edges · 25 communities (20 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `461d8d43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- page.tsx
- dashboard/route.ts
- package.json
- compilerOptions
- LessonPlayer.tsx
- DailyPractice.tsx
- useLearningProgress.ts
- CLAUDE.md — mandarin-training
- Agent skills
- Issue tracker: GitHub
- Domain Docs
- Bug: {{title}}
- Mandarin for Work
- ADR: Keep the AI context file and decision records in the Obsidian vault
- ADR: {{title}}
- Spec: {{title}}
- SpeakButton.tsx
- triage-labels.md
- Dashboard.md
- session.ts
- practiceStore.ts
- Spec: Daily Practice (science-based speaking routine)

## God Nodes (most connected - your core abstractions)
1. `Home()` - 20 edges
2. `DailyPractice()` - 18 edges
3. `SpeakButton()` - 17 edges
4. `usePracticeState()` - 16 edges
5. `react` - 16 edges
6. `compilerOptions` - 16 edges
7. `playMandarin()` - 15 edges
8. `buildSession()` - 12 edges
9. `parseCardState()` - 11 edges
10. `useLearningProgress()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Built` --references--> `useLearningProgress()`  [INFERRED]
  .obsidian-vault/CLAUDE.md → app/lib/useLearningProgress.ts
- `Decision` --references--> `useLearningProgress()`  [INFERRED]
  .obsidian-vault/decisions/0002-daily-practice-srs-and-browser-speech.md → app/lib/useLearningProgress.ts
- `PUT()` --indirect_call--> `parseCardState()`  [INFERRED]
  app/api/practice/route.ts → app/lib/practice/srs.ts
- `GET()` --calls--> `getAuthenticatedClient()`  [EXTRACTED]
  app/api/progress/route.ts → app/lib/authenticatedSupabase.ts
- `Home()` --calls--> `LessonPlayer()`  [EXTRACTED]
  app/page.tsx → app/components/LessonPlayer.tsx

## Import Cycles
- None detected.

## Communities (25 total, 5 thin omitted)

### Community 0 - "page.tsx"
Cohesion: 0.06
Nodes (38): AccountDialog(), CourseLessonPlayer(), markAudioPlayed(), playAudio(), SpeakerIcon(), businessWords, DailyWord, getLocalDayNumber() (+30 more)

### Community 1 - "dashboard/route.ts"
Cohesion: 0.09
Nodes (28): calculateStreak(), GET(), getDateString(), loadDashboard(), POST(), readProgressCounts(), GET(), PracticeCardRow (+20 more)

### Community 2 - "package.json"
Cohesion: 0.09
Nodes (25): dependencies, react@^19.3.1, react-dom@^19.3.1, @supabase/supabase-js@^2.109.0, devDependencies, @types/node@^22.9.0, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 3 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "LessonPlayer.tsx"
Cohesion: 0.14
Nodes (16): dialogue, introductionSyllables, LessonPlayer(), handleContinue(), markAudioPlayed(), playAudio(), stopAudio(), lessonSections (+8 more)

### Community 5 - "DailyPractice.tsx"
Cohesion: 0.09
Nodes (41): buildSteps(), DailyPractice(), advance(), close(), handleRating(), handleTones(), startSession(), firstOpenStep() (+33 more)

### Community 6 - "useLearningProgress.ts"
Cohesion: 0.21
Nodes (16): clearProgressDraft(), EMPTY_PROGRESS, getApiError(), getProgressDraftKey(), isIndexArray(), isStringArray(), LearningProgress, parseProgress() (+8 more)

### Community 7 - "CLAUDE.md — mandarin-training"
Cohesion: 0.15
Nodes (12): Broken / Blocked, Built, CLAUDE.md — mandarin-training, Current State, Do Not, File Map, How to Work on This Project, In progress (+4 more)

### Community 8 - "Agent skills"
Cohesion: 0.29
Nodes (5): Agent skills, Domain docs, graphify, Issue tracker, Triage labels

### Community 9 - "Issue tracker: GitHub"
Cohesion: 0.29
Nodes (6): Conventions, Issue tracker: GitHub, Pull requests as a triage surface, Wayfinding operations, When a skill says "fetch the relevant ticket", When a skill says "publish to the issue tracker"

### Community 10 - "Domain Docs"
Cohesion: 0.33
Nodes (5): Before exploring, read these, Domain Docs, File structure, Flag ADR conflicts, Use the glossary's vocabulary

### Community 11 - "Bug: {{title}}"
Cohesion: 0.33
Nodes (5): Actual Behaviour, Bug: {{title}}, Expected Behaviour, Root Cause, Steps to Reproduce

### Community 12 - "Mandarin for Work"
Cohesion: 0.29
Nodes (6): Available scripts, Course approach, Daily Practice, Enable progress sync, Mandarin for Work, Run locally

### Community 13 - "ADR: Keep the AI context file and decision records in the Obsidian vault"
Cohesion: 0.40
Nodes (4): ADR: Keep the AI context file and decision records in the Obsidian vault, Consequences, Context, Decision

### Community 14 - "ADR: {{title}}"
Cohesion: 0.40
Nodes (4): ADR: {{title}}, Consequences, Context, Decision

### Community 15 - "Spec: {{title}}"
Cohesion: 0.40
Nodes (4): Acceptance Criteria, Goal, Out of Scope, Spec: {{title}}

### Community 16 - "SpeakButton.tsx"
Cohesion: 0.08
Nodes (34): scoreLabel(), SpeakButton(), finishRecording(), replaceRecording(), start(), stop(), SpeakResult, answersPrompt() (+26 more)

### Community 22 - "session.ts"
Cohesion: 0.10
Nodes (35): chunkCards, dialogues, phraseKey(), speakPrompts, toneItems, buildSession(), dayNumber(), DEFAULT_SESSION_OPTIONS (+27 more)

### Community 23 - "practiceStore.ts"
Cohesion: 0.17
Nodes (26): applyReview(), applyToneResults(), EMPTY_STATS, emptyPracticeData(), isCount(), isStringArray(), markCardsSynced(), mergePracticeData() (+18 more)

### Community 24 - "Spec: Daily Practice (science-based speaking routine)"
Cohesion: 0.29
Nodes (6): Acceptance Criteria, Goal, Out of Scope, Session, Spec: Daily Practice (science-based speaking routine), The method and its evidence

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `DailyPractice.tsx` to `page.tsx`, `dashboard/route.ts`, `package.json`, `LessonPlayer.tsx`, `useLearningProgress.ts`, `SpeakButton.tsx`, `practiceStore.ts`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Should `page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.059506531204644414 - nodes in this community are weakly interconnected._
- **Why does `useLearningProgress()` connect `useLearningProgress.ts` to `page.tsx`, `CLAUDE.md — mandarin-training`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `dashboard/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09176788124156546 - nodes in this community are weakly interconnected._
- **Why does `Built` connect `CLAUDE.md — mandarin-training` to `useLearningProgress.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09230769230769231 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._