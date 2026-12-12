-- Daily Practice: one row per learner per card, holding its spaced-repetition schedule.
-- updated_at is the time the learner's device changed the card; the newest change wins when devices sync.
create table if not exists public.practice_cards (
  user_id uuid not null references auth.users (id) on delete cascade,
  card_id text not null check (char_length(card_id) between 1 and 120),
  due_at timestamptz not null,
  interval_days double precision not null check (interval_days between 0 and 365),
  ease double precision not null check (ease between 1.3 and 5),
  reps integer not null check (reps >= 0),
  lapses integer not null check (lapses >= 0),
  step smallint not null check (step between -1 and 1),
  last_rating text check (last_rating in ('again', 'hard', 'good', 'easy')),
  last_reviewed_at timestamptz,
  updated_at timestamptz not null,
  primary key (user_id, card_id)
);

alter table public.practice_cards enable row level security;

revoke all on table public.practice_cards from anon;
grant select, insert, update, delete on table public.practice_cards to authenticated;

create policy "Learners can read their own practice cards"
  on public.practice_cards
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Learners can create their own practice cards"
  on public.practice_cards
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Learners can update their own practice cards"
  on public.practice_cards
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Learners can delete their own practice cards"
  on public.practice_cards
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
