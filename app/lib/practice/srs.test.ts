import { describe, expect, it } from "vitest";
import {
  DAY,
  LEARNING_STEPS_MS,
  MINIMUM_EASE,
  MINUTE,
  mergeCardStates,
  newCardState,
  parseCardState,
  recentAccuracy,
  schedule,
  type CardState,
} from "./srs";

const NOW = Date.UTC(2026, 11, 12, 9, 0, 0);

function graduated(intervalDays: number, ease = 2.5): CardState {
  return { ...newCardState("card", NOW), step: -1, intervalDays, ease, reps: 3 };
}

describe("schedule: learning steps", () => {
  it("moves a new card through the 1 min and 10 min steps, then graduates to 1 day", () => {
    let state = newCardState("card", NOW);
    state = schedule(state, "good", NOW);
    expect(state.step).toBe(1);
    expect(state.dueAt).toBe(NOW + LEARNING_STEPS_MS[1]);

    state = schedule(state, "good", NOW + 10 * MINUTE);
    expect(state.step).toBe(-1);
    expect(state.intervalDays).toBe(1);
    expect(state.dueAt).toBe(NOW + 10 * MINUTE + DAY);
  });

  it("restarts the steps on again", () => {
    const state = schedule({ ...newCardState("card", NOW), step: 1 }, "again", NOW);
    expect(state.step).toBe(0);
    expect(state.dueAt).toBe(NOW + MINUTE);
  });

  it("repeats the current step, a little longer, on hard", () => {
    const state = schedule(newCardState("card", NOW), "hard", NOW);
    expect(state.step).toBe(0);
    expect(state.dueAt).toBe(NOW + 1.5 * MINUTE);
  });

  it("graduates straight to 4 days on easy", () => {
    const state = schedule(newCardState("card", NOW), "easy", NOW);
    expect(state.step).toBe(-1);
    expect(state.intervalDays).toBe(4);
  });
});

describe("schedule: reviews", () => {
  it("multiplies the interval by ease on good", () => {
    const state = schedule(graduated(10), "good", NOW);
    expect(state.intervalDays).toBe(25);
    expect(state.dueAt).toBe(NOW + 25 * DAY);
  });

  it("always grows the interval by at least one day", () => {
    expect(schedule(graduated(1, 1.3), "good", NOW).intervalDays).toBe(2);
    expect(schedule(graduated(1), "hard", NOW).intervalDays).toBe(2);
  });

  it("grows faster and raises ease on easy, and lowers ease on hard", () => {
    const easy = schedule(graduated(10), "easy", NOW);
    expect(easy.intervalDays).toBe(33);
    expect(easy.ease).toBeCloseTo(2.65);
    expect(schedule(graduated(10), "hard", NOW).ease).toBeCloseTo(2.35);
  });

  it("sends a lapse back to relearning with half the interval and lower ease", () => {
    const lapsed = schedule(graduated(20), "again", NOW);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.step).toBe(LEARNING_STEPS_MS.length - 1);
    expect(lapsed.intervalDays).toBe(10);
    expect(lapsed.ease).toBeCloseTo(2.3);
    expect(lapsed.dueAt).toBe(NOW + 10 * MINUTE);

    const relearned = schedule(lapsed, "good", NOW + 10 * MINUTE);
    expect(relearned.step).toBe(-1);
    expect(relearned.intervalDays).toBe(10);
  });

  it("never drops ease below the minimum and caps intervals at a year", () => {
    expect(schedule(graduated(5, MINIMUM_EASE), "again", NOW).ease).toBe(MINIMUM_EASE);
    expect(schedule(graduated(300), "easy", NOW).intervalDays).toBe(365);
  });

  it("records the review", () => {
    const state = schedule(graduated(3), "good", NOW);
    expect(state.reps).toBe(4);
    expect(state.lastRating).toBe("good");
    expect(state.lastReviewedAt).toBe(NOW);
    expect(state.updatedAt).toBe(NOW);
  });
});

describe("recentAccuracy", () => {
  const reviewed = (rating: CardState["lastRating"], daysAgo: number, index: number): CardState => ({
    ...graduated(3),
    cardId: `card-${index}`,
    lastRating: rating,
    lastReviewedAt: NOW - daysAgo * DAY,
  });

  it("returns null with too few recent reviews", () => {
    expect(recentAccuracy([reviewed("good", 1, 0)], NOW)).toBeNull();
  });

  it("counts every non-again rating in the window as a pass", () => {
    const states = [
      ...Array.from({ length: 8 }, (_, index) => reviewed("good", 1, index)),
      reviewed("again", 1, 8),
      reviewed("hard", 2, 9),
      reviewed("again", 30, 10),
    ];
    expect(recentAccuracy(states, NOW)).toBeCloseTo(0.9);
  });
});

describe("mergeCardStates", () => {
  it("keeps the most recently changed state of each card", () => {
    const older = { ...newCardState("a", NOW), updatedAt: NOW };
    const newer = { ...older, reps: 5, updatedAt: NOW + 1000 };
    const onlyRight = newCardState("b", NOW);
    const merged = mergeCardStates({ a: newer }, { a: older, b: onlyRight });
    expect(merged.a.reps).toBe(5);
    expect(merged.b).toBe(onlyRight);
    expect(mergeCardStates({ a: older }, { a: newer }).a.reps).toBe(5);
  });
});

describe("parseCardState", () => {
  it("accepts a valid state and rejects malformed ones", () => {
    const valid = schedule(newCardState("card", NOW), "good", NOW);
    expect(parseCardState(JSON.parse(JSON.stringify(valid)))).toEqual(valid);
    expect(parseCardState({ ...valid, ease: 0.5 })).toBeNull();
    expect(parseCardState({ ...valid, step: 7 })).toBeNull();
    expect(parseCardState({ ...valid, lastRating: "great" })).toBeNull();
    expect(parseCardState(null)).toBeNull();
  });
});
