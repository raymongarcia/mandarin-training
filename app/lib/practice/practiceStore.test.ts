import { describe, expect, it } from "vitest";
import {
  applyReview,
  applyToneResults,
  emptyPracticeData,
  EMPTY_STATS,
  markCardsSynced,
  mergePracticeData,
  mergeRemoteCards,
  parsePracticeData,
  type PracticeData,
} from "./practiceStore";
import { newCardState } from "./srs";

const NOW = Date.UTC(2026, 11, 12, 9, 0, 0);

describe("applyReview", () => {
  it("creates the card on first review, schedules it and marks it pending", () => {
    const data = applyReview(emptyPracticeData(), "c-001", "good", NOW);
    expect(data.cards["c-001"].reps).toBe(1);
    expect(data.cards["c-001"].step).toBe(1);
    expect(data.pendingCardIds).toEqual(["c-001"]);
    expect(applyReview(data, "c-001", "good", NOW + 1).pendingCardIds).toEqual(["c-001"]);
  });
});

describe("applyToneResults", () => {
  it("counts answers per tone", () => {
    const data = applyToneResults(emptyPracticeData(), [
      { tone: 2, correct: true },
      { tone: 2, correct: false },
      { tone: 0, correct: true },
    ]);
    expect(data.toneStats).toEqual({ 2: { seen: 2, correct: 1 }, 0: { seen: 1, correct: 1 } });
  });
});

describe("parsePracticeData", () => {
  it("round-trips through JSON", () => {
    let data = applyReview(emptyPracticeData(), "c-001", "good", NOW);
    data = applyToneResults(data, [{ tone: 3, correct: true }]);
    data = {
      ...data,
      completedDates: ["2026-12-11"],
      session: {
        plan: { date: "2026-12-12", toneItemIds: ["t-ma1"], reviewIds: [], newIds: ["c-002"], dialogueId: null, promptIds: [] },
        stepIndex: 2,
        itemIndex: 1,
        extraReviewIds: [],
        stats: { ...EMPTY_STATS, toneTotal: 10, toneCorrect: 8 },
      },
    };
    expect(parsePracticeData(JSON.parse(JSON.stringify(data)))).toEqual(data);
  });

  it("drops invalid parts instead of failing", () => {
    const parsed = parsePracticeData({
      version: 1,
      cards: { bad: { cardId: "bad" } },
      toneStats: { 1: { seen: 1, correct: 5 } },
      session: { plan: "nope" },
      completedDates: ["yesterday"],
      pendingCardIds: ["bad"],
    });
    expect(parsed).toEqual(emptyPracticeData());
    expect(parsePracticeData({ version: 2, cards: {} })).toBeNull();
  });
});

describe("merging", () => {
  it("merges two copies card by card and keeps the larger tone history", () => {
    const left: PracticeData = {
      ...applyReview(emptyPracticeData(), "a", "good", NOW),
      toneStats: { 1: { seen: 10, correct: 9 } },
      completedDates: ["2026-12-10"],
    };
    const right: PracticeData = {
      ...applyReview(applyReview(emptyPracticeData(), "a", "good", NOW + 5), "b", "good", NOW),
      toneStats: { 1: { seen: 20, correct: 10 }, 2: { seen: 3, correct: 3 } },
      completedDates: ["2026-12-11", "2026-12-10"],
    };
    const merged = mergePracticeData(left, right);
    expect(merged.cards.a.updatedAt).toBe(NOW + 5);
    expect(Object.keys(merged.cards).sort()).toEqual(["a", "b"]);
    expect(merged.toneStats).toEqual({ 1: { seen: 20, correct: 10 }, 2: { seen: 3, correct: 3 } });
    expect(merged.completedDates).toEqual(["2026-12-10", "2026-12-11"]);
  });

  it("keeps local cards pending when the server copy is missing or older", () => {
    const local = applyReview(applyReview(emptyPracticeData(), "a", "good", NOW + 10), "b", "good", NOW);
    const remote = {
      a: { ...newCardState("a", NOW), updatedAt: NOW },
      b: { ...newCardState("b", NOW), reps: 9, updatedAt: NOW + 20 },
      c: newCardState("c", NOW),
    };
    const merged = mergeRemoteCards(local, remote);
    expect(merged.cards.b.reps).toBe(9);
    expect(merged.cards.c).toBeDefined();
    expect(merged.pendingCardIds).toEqual(["a"]);
  });

  it("clears pending cards only when the synced snapshot is still current", () => {
    const data = applyReview(applyReview(emptyPracticeData(), "a", "good", NOW), "b", "good", NOW);
    const sent = [data.cards.a, data.cards.b];
    const changedAgain = applyReview(data, "b", "good", NOW + 60_000);
    expect(markCardsSynced(changedAgain, sent).pendingCardIds).toEqual(["b"]);
  });
});
