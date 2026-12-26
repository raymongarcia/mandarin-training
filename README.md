# Mandarin for Work

A practical Mandarin course for communicating with Chinese clients, suppliers, business partners, and colleagues.

## Course approach

- Standard Mandarin (Putonghua)
- Simplified Chinese characters and Hanyu Pinyin
- Learn one practical lesson at a time, from first words to HSK 3
- Aim for 1–2 hours of study a day, or approximately 7–10 hours per week

Study-time recommendations are targets, not guaranteed fluency milestones. Build skills steadily and at your own pace.

The main course has 50 lessons that follow the lesson order of the HSK Standard Course textbooks 1, 2 and 3 (15 + 15 + 20 lessons, the HSK 2.0 syllabus). Each guided lesson teaches that textbook lesson's new words with Pinyin and English meanings, then practices them in three original phrases with a short speaking activity and a comprehension check. The phrases use only words taught so far. Separate shorter paths cover kids and casual learners. The first lesson also includes Mandarin audio, tones, and expanded pronunciation practice.

## Daily Practice

Open **Practice** in the sidebar, or **Start practice** on the Overview, for a session of about 25 minutes built on spaced repetition, retrieval practice, tone training with varied voices, shadowing and speaking aloud:

1. **Tone warm-up:** hear syllables and pick their tones. The drill focuses on the tones you miss.
2. **Review:** phrases due today. See the English, say the Mandarin, then rate how well you remembered it.
3. **New phrases:** listen and repeat 3–8 new phrases, then recall them. The number adapts to how well your reviews are going.
4. **Shadowing:** repeat a short dialogue line by line.
5. **Speak out:** answer questions about yourself in Mandarin.

Speaking is checked with the browser's speech recognition, which works in Chrome and Edge. Other browsers record your voice for you to compare and rate yourself. Recognition returns characters, not tones, so it checks what you said; it doesn't check your tones. Your practice is saved in the browser after every answer and, when you are signed in, synced to Supabase. Run the `practice_cards` migration (see below) to enable that sync. `GET /api/practice` returns the learner's card states, and `PUT /api/practice` accepts `{ "cards": [ ... ] }` (up to 100). For each card, the most recently changed copy wins.

## Enable progress sync

Progress and study activity are private to each signed-in learner. Supabase sends a one-time email sign-in link; progress is saved to rows protected by Supabase Row Level Security. Progress is also saved in this browser, so completing a lesson does not depend on signing in or on a temporary network connection; sign in to sync it across devices. The dashboard API calculates study time, daily streaks, completed lessons, practiced phrases, and weekly activity from Supabase records. When signed out, daily streaks are saved in the current browser and do not sync across devices. Time is tracked while a guided lesson is open.

The authenticated `GET /api/progress` endpoint loads the current learner's progress, and `PUT /api/progress` accepts `{ "progress": { ... } }` to save it. `GET /api/dashboard` returns learner metrics, and `POST /api/dashboard` accepts `{ "seconds": 60 }` to record active study time. All endpoints require the learner's Supabase access token and enforce row-level security.

1. Create a Supabase project and run the SQL files in [`supabase/migrations`](./supabase/migrations) in timestamp order in its SQL Editor.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your Supabase project's API settings.
3. Add those same two variables to the Vercel project's Production and Preview environments, then redeploy.
4. In Supabase Authentication URL Configuration, set `https://mandarin-training.vercel.app` as the Site URL and allow the deployed site's callback URL. Add your local development URL (for example `http://localhost:3000`) while testing locally.
5. In Supabase Authentication, enable email sign-in and configure the email provider's magic-link template.

Only the Supabase publishable key is used in the browser. Never add a Supabase service-role key to a `NEXT_PUBLIC_` variable or commit it to source control.

## Run locally

Requires Node.js 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve a production build
- `npm test` — run the unit tests (Vitest)
