import { describe, expect, it } from "vitest";
import { chunkCards, toneItemById } from "./deck";
import { buildSession, newCardCount, pickToneItems, seededRandom, type ToneStats } from "./session";
import { DAY, newCardState, type CardState } from "./srs";

const NOW = Date.UTC(2026, 11, 12, 9, 0, 0);
const DATE = "2026-12-12";

function reviewedCard(cardId: string, dueAt: number, rating: CardState["lastRating"] = "good"): CardState {
  return { ...newCardState(cardId, NOW), step: -1, intervalDays: 3, dueAt, lastRating: rating, lastReviewedAt: NOW - DAY };
}

describe("newCardCount (85% rule)", () => {
  it("uses the default when accuracy is unknown or in the target band", () => {
    expect(newCardCount(null, 0)).toBe(5);
    expect(newCardCount(0.85, 0)).toBe(5);
  });
  it("adds more when recall is easy and fewer when it is hard", () => {
    expect(newCardCount(0.95, 0)).toBe(8);
    expect(newCardCount(0.6, 0)).toBe(3);
  });
  it("holds back new cards when the review backlog is full", () => {
    expect(newCardCount(0.95, 40)).toBe(2);
  });
});

describe("buildSession", () => {
  it("starts a beginner with the first new chunks and no reviews", () => {
    const plan = buildSession({ cards: {}, toneStats: {}, now: NOW, date: DATE });
    expect(plan.reviewIds).toEqual([]);
    expect(plan.newIds).toEqual(chunkCards.slice(0, 5).map((card) => card.id));
    expect(plan.toneItemIds).toHaveLength(10);
    expect(plan.dialogueId).toBeNull();
    expect(plan.promptIds).toEqual([]);
  });

  it("includes only due cards, capped at the review limit, and skips cards already started", () => {
    const cards: Record<string, CardState> = {};
    chunkCards.slice(0, 50).forEach((card, index) => {
      cards[card.id] = reviewedCard(card.id, index < 45 ? NOW - 1000 : NOW + DAY);
    });
    const plan = buildSession({ cards, toneStats: {}, now: NOW, date: DATE });
    expect(plan.reviewIds).toHaveLength(40);
    expect(new Set(plan.reviewIds).size).toBe(40);
    plan.reviewIds.forEach((id) => expect(cards[id].dueAt).toBeLessThanOrEqual(NOW));
    expect(plan.newIds).toHaveLength(2);
    plan.newIds.forEach((id) => expect(cards[id]).toBeUndefined());
  });

  it("interleaves reviews instead of keeping due order", () => {
    const cards: Record<string, CardState> = {};
    chunkCards.slice(0, 20).forEach((card, index) => {
      cards[card.id] = reviewedCard(card.id, NOW - (20 - index) * 1000);
    });
    const plan = buildSession({ cards, toneStats: {}, now: NOW, date: DATE });
    expect(plan.reviewIds).toHaveLength(20);
    expect(plan.reviewIds).not.toEqual(chunkCards.slice(0, 20).map((card) => card.id));
  });

  it("ignores saved cards whose phrase has left the course", () => {
    const cards = { "course:您贵公司": reviewedCard("course:您贵公司", NOW - 2000), "c-001": reviewedCard("c-001", NOW - 1000) };
    expect(buildSession({ cards, toneStats: {}, now: NOW, date: DATE }).reviewIds).toEqual(["c-001"]);
  });

  it("is deterministic for the same date", () => {
    const cards = { "c-001": reviewedCard("c-001", NOW - 1000), "c-002": reviewedCard("c-002", NOW - 1000) };
    expect(buildSession({ cards, toneStats: {}, now: NOW, date: DATE }))
      .toEqual(buildSession({ cards, toneStats: {}, now: NOW + 5000, date: DATE }));
  });

  it("unlocks dialogues and speaking prompts once their phrases are introduced", () => {
    const cards: Record<string, CardState> = {};
    chunkCards.slice(0, 12).forEach((card) => { cards[card.id] = reviewedCard(card.id, NOW + DAY); });
    const plan = buildSession({ cards, toneStats: {}, now: NOW, date: DATE });
    expect(plan.dialogueId).toBe("d-meeting");
    expect(plan.promptIds).toEqual(expect.arrayContaining(["p-name", "p-howareyou"]));
  });
});

describe("pickToneItems", () => {
  it("uses single syllables only during the warm-up", () => {
    const items = pickToneItems({}, 10, seededRandom("x"));
    expect(items).toHaveLength(10);
    items.forEach((item) => expect(item.tones).toHaveLength(1));
    expect(new Set(items.map((item) => item.id)).size).toBe(10);
  });

  it("focuses on the tones the learner gets wrong", () => {
    const stats: ToneStats = {
      1: { seen: 50, correct: 50 },
      2: { seen: 50, correct: 10 },
      3: { seen: 50, correct: 50 },
      4: { seen: 50, correct: 50 },
      0: { seen: 50, correct: 50 },
    };
    let secondTone = 0;
    let total = 0;
    for (let run = 0; run < 50; run += 1) {
      for (const item of pickToneItems(stats, 6, seededRandom(`run-${run}`))) {
        total += item.tones.length;
        secondTone += item.tones.filter((tone) => tone === 2).length;
      }
    }
    // Tone 2 is about a quarter of all syllables in the pool; weighting should push it well above that.
    expect(secondTone / total).toBeGreaterThan(0.3);
    expect(toneItemById["t-ma2"].tones).toEqual([2]);
  });
});
