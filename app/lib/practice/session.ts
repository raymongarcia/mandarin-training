// Builds the day's practice session from the learner's card states. Pure and deterministic:
// the same inputs on the same date give the same session, so a reload can resume it.

import { chunkCardById, chunkCards, dialogues, speakPrompts, toneItems, type Tone, type ToneItem } from "./deck";
import type { CardState } from "./srs";
import { isDue, recentAccuracy } from "./srs";

export type ToneStats = Partial<Record<`${Tone}`, { seen: number; correct: number }>>;

export interface SessionPlan {
  /** Local calendar date the session belongs to, YYYY-MM-DD. */
  date: string;
  toneItemIds: string[];
  reviewIds: string[];
  newIds: string[];
  dialogueId: string | null;
  promptIds: string[];
}

export interface SessionOptions {
  maxReviews: number;
  toneItems: number;
  newDefault: number;
  newMinimum: number;
  newMaximum: number;
  prompts: number;
  /** Tone answers needed before two-syllable words join the drill. */
  singleSyllableWarmup: number;
}

export const DEFAULT_SESSION_OPTIONS: SessionOptions = {
  maxReviews: 40,
  toneItems: 10,
  newDefault: 5,
  newMinimum: 3,
  newMaximum: 8,
  prompts: 3,
  singleSyllableWarmup: 40,
};

/** Small seeded PRNG (mulberry32), so the same date always shuffles the same way. */
export function seededRandom(seedText: string) {
  let seed = 0;
  for (const character of seedText) seed = (Math.imul(seed, 31) + character.charCodeAt(0)) | 0;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

export function localDateString(time: number) {
  const date = new Date(time);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function dayNumber(date: string) {
  return Math.floor(Date.parse(`${date}T00:00:00Z`) / 86_400_000);
}

/**
 * New cards per day, following the "85% rule": add more when recent recall is easy (>90%),
 * fewer when it is hard (<75%), and hold back when the review backlog is large.
 */
export function newCardCount(accuracy: number | null, dueCount: number, options = DEFAULT_SESSION_OPTIONS) {
  let count = options.newDefault;
  if (accuracy !== null && accuracy > 0.9) count = options.newMaximum;
  if (accuracy !== null && accuracy < 0.75) count = options.newMinimum;
  if (dueCount >= options.maxReviews) count = Math.min(count, 2);
  return count;
}

/** Due cards, oldest first. Skips saved cards whose phrase is no longer in the deck: they cannot be shown. */
export function dueChunkIds(cards: Record<string, CardState>, now: number) {
  return Object.values(cards)
    .filter((state) => chunkCardById[state.cardId] && isDue(state, now))
    .sort((left, right) => left.dueAt - right.dueAt)
    .map((state) => state.cardId);
}

/** Estimated error rate for a tone, with a weak prior so unseen tones count as 50%. */
function toneErrorRate(stats: ToneStats, tone: Tone) {
  const entry = stats[`${tone}`];
  const seen = entry?.seen ?? 0;
  const correct = entry?.correct ?? 0;
  return (seen - correct + 1) / (seen + 2);
}

export function pickToneItems(stats: ToneStats, count: number, random: () => number, options = DEFAULT_SESSION_OPTIONS): ToneItem[] {
  const answered = Object.values(stats).reduce((total, entry) => total + (entry?.seen ?? 0), 0);
  const pool = answered < options.singleSyllableWarmup
    ? toneItems.filter((item) => item.tones.length === 1)
    : toneItems;
  const weighted = pool.map((item) => ({
    item,
    weight: 1 + 3 * (item.tones.reduce<number>((total, tone) => total + toneErrorRate(stats, tone), 0) / item.tones.length),
  }));

  const picked: ToneItem[] = [];
  while (picked.length < count && weighted.length > 0) {
    const total = weighted.reduce((sum, entry) => sum + entry.weight, 0);
    let target = random() * total;
    let index = 0;
    while (index < weighted.length - 1 && target >= weighted[index].weight) {
      target -= weighted[index].weight;
      index += 1;
    }
    picked.push(weighted[index].item);
    weighted.splice(index, 1);
  }
  return picked;
}

export function buildSession(input: {
  cards: Record<string, CardState>;
  toneStats: ToneStats;
  now: number;
  date?: string;
  options?: SessionOptions;
}): SessionPlan {
  const options = input.options ?? DEFAULT_SESSION_OPTIONS;
  const date = input.date ?? localDateString(input.now);
  const random = seededRandom(date);

  const due = dueChunkIds(input.cards, input.now);
  const reviewIds = shuffle(due.slice(0, options.maxReviews), random);

  const accuracy = recentAccuracy(Object.values(input.cards), input.now);
  const newIds = chunkCards
    .filter((card) => !input.cards[card.id])
    .slice(0, newCardCount(accuracy, due.length, options))
    .map((card) => card.id);

  const introduced = new Set([...Object.keys(input.cards), ...newIds]);
  const day = dayNumber(date);

  const unlockedDialogues = dialogues.filter((dialogue) => introduced.has(dialogue.unlockAfter));
  const dialogueId = unlockedDialogues.length ? unlockedDialogues[day % unlockedDialogues.length].id : null;

  const unlockedPrompts = speakPrompts.filter((prompt) => introduced.has(prompt.unlockAfter));
  const promptIds = Array.from(
    { length: Math.min(options.prompts, unlockedPrompts.length) },
    (_, index) => unlockedPrompts[(day + index) % unlockedPrompts.length].id,
  );

  return {
    date,
    toneItemIds: pickToneItems(input.toneStats, options.toneItems, random, options).map((item) => item.id),
    reviewIds,
    newIds,
    dialogueId,
    promptIds,
  };
}
