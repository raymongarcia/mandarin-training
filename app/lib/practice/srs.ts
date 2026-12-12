// Spaced-repetition scheduler (SM-2 family, with learning steps).
// Pure functions only: no browser APIs, so it can be unit-tested and run on the server.

export type Rating = "again" | "hard" | "good" | "easy";

export const RATINGS: Rating[] = ["again", "hard", "good", "easy"];

export interface CardState {
  cardId: string;
  /** When the card is next due, in epoch milliseconds. */
  dueAt: number;
  /** Current review interval in days (0 while still in the first learning steps). */
  intervalDays: number;
  ease: number;
  reps: number;
  lapses: number;
  /** Learning-step index while learning or relearning; -1 once the card has graduated to review. */
  step: number;
  lastRating: Rating | null;
  lastReviewedAt: number | null;
  /** Last local change, in epoch milliseconds. Used to merge devices: newer wins. */
  updatedAt: number;
}

export const MINUTE = 60_000;
export const DAY = 86_400_000;

/** Learning steps: see the card again after 1 minute, then after 10 minutes, then it graduates. */
export const LEARNING_STEPS_MS = [1 * MINUTE, 10 * MINUTE];
export const GRADUATING_INTERVAL_DAYS = 1;
export const EASY_INTERVAL_DAYS = 4;
export const STARTING_EASE = 2.5;
export const MINIMUM_EASE = 1.3;
export const MAXIMUM_INTERVAL_DAYS = 365;

export function newCardState(cardId: string, now: number): CardState {
  return {
    cardId,
    dueAt: now,
    intervalDays: 0,
    ease: STARTING_EASE,
    reps: 0,
    lapses: 0,
    step: 0,
    lastRating: null,
    lastReviewedAt: null,
    updatedAt: now,
  };
}

function capInterval(days: number) {
  return Math.min(Math.max(days, 1), MAXIMUM_INTERVAL_DAYS);
}

/** Returns the card's new state after it was answered with `rating` at time `now`. */
export function schedule(state: CardState, rating: Rating, now: number): CardState {
  const base = { ...state, reps: state.reps + 1, lastRating: rating, lastReviewedAt: now, updatedAt: now };

  if (state.step >= 0) {
    // Learning or relearning.
    if (rating === "again") {
      return { ...base, step: 0, dueAt: now + LEARNING_STEPS_MS[0] };
    }
    if (rating === "hard") {
      const delay = LEARNING_STEPS_MS[Math.min(state.step, LEARNING_STEPS_MS.length - 1)] * 1.5;
      return { ...base, dueAt: now + delay };
    }
    if (rating === "easy") {
      const interval = capInterval(Math.max(EASY_INTERVAL_DAYS, state.intervalDays));
      return { ...base, step: -1, intervalDays: interval, ease: state.ease + 0.15, dueAt: now + interval * DAY };
    }
    const nextStep = state.step + 1;
    if (nextStep < LEARNING_STEPS_MS.length) {
      return { ...base, step: nextStep, dueAt: now + LEARNING_STEPS_MS[nextStep] };
    }
    // Graduate. A relearning card keeps the (reduced) interval it had after its lapse.
    const interval = capInterval(state.intervalDays > 0 ? state.intervalDays : GRADUATING_INTERVAL_DAYS);
    return { ...base, step: -1, intervalDays: interval, dueAt: now + interval * DAY };
  }

  // Review.
  if (rating === "again") {
    const interval = Math.max(1, Math.round(state.intervalDays * 0.5));
    return {
      ...base,
      step: LEARNING_STEPS_MS.length - 1,
      lapses: state.lapses + 1,
      ease: Math.max(MINIMUM_EASE, state.ease - 0.2),
      intervalDays: interval,
      dueAt: now + LEARNING_STEPS_MS[LEARNING_STEPS_MS.length - 1],
    };
  }
  if (rating === "hard") {
    const interval = capInterval(Math.max(state.intervalDays + 1, Math.round(state.intervalDays * 1.2)));
    return { ...base, ease: Math.max(MINIMUM_EASE, state.ease - 0.15), intervalDays: interval, dueAt: now + interval * DAY };
  }
  if (rating === "good") {
    const interval = capInterval(Math.max(state.intervalDays + 1, Math.round(state.intervalDays * state.ease)));
    return { ...base, intervalDays: interval, dueAt: now + interval * DAY };
  }
  const interval = capInterval(Math.max(state.intervalDays + 2, Math.round(state.intervalDays * state.ease * 1.3)));
  return { ...base, ease: state.ease + 0.15, intervalDays: interval, dueAt: now + interval * DAY };
}

export function isDue(state: CardState, now: number) {
  return state.dueAt <= now;
}

/**
 * Share of reviews in the last `windowDays` that were not "again".
 * Returns null when there were too few reviews to judge.
 */
export function recentAccuracy(states: Iterable<CardState>, now: number, windowDays = 7, minimumReviews = 10) {
  let reviewed = 0;
  let passed = 0;
  for (const state of states) {
    if (state.lastReviewedAt === null || now - state.lastReviewedAt > windowDays * DAY) continue;
    reviewed += 1;
    if (state.lastRating !== "again") passed += 1;
  }
  return reviewed >= minimumReviews ? passed / reviewed : null;
}

/** Merges two sets of card states; for each card the one changed most recently wins. */
export function mergeCardStates(
  left: Record<string, CardState>,
  right: Record<string, CardState>,
): Record<string, CardState> {
  const merged: Record<string, CardState> = { ...left };
  for (const [cardId, state] of Object.entries(right)) {
    const current = merged[cardId];
    if (!current || state.updatedAt > current.updatedAt) merged[cardId] = state;
  }
  return merged;
}

export function isRating(value: unknown): value is Rating {
  return value === "again" || value === "hard" || value === "good" || value === "easy";
}

/** Validates a card state read from storage or the network. */
export function parseCardState(value: unknown): CardState | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  const finite = (item: unknown): item is number => typeof item === "number" && Number.isFinite(item);
  if (
    typeof record.cardId !== "string" || record.cardId.length === 0 || record.cardId.length > 120
    || !finite(record.dueAt)
    || !finite(record.intervalDays) || record.intervalDays < 0 || record.intervalDays > MAXIMUM_INTERVAL_DAYS
    || !finite(record.ease) || record.ease < MINIMUM_EASE || record.ease > 5
    || !Number.isInteger(record.reps) || (record.reps as number) < 0
    || !Number.isInteger(record.lapses) || (record.lapses as number) < 0
    || !Number.isInteger(record.step) || (record.step as number) < -1 || (record.step as number) >= LEARNING_STEPS_MS.length
    || !(record.lastRating === null || isRating(record.lastRating))
    || !(record.lastReviewedAt === null || finite(record.lastReviewedAt))
    || !finite(record.updatedAt)
  ) return null;
  return {
    cardId: record.cardId,
    dueAt: record.dueAt,
    intervalDays: record.intervalDays,
    ease: record.ease,
    reps: record.reps as number,
    lapses: record.lapses as number,
    step: record.step as number,
    lastRating: record.lastRating as Rating | null,
    lastReviewedAt: record.lastReviewedAt as number | null,
    updatedAt: record.updatedAt,
  };
}
