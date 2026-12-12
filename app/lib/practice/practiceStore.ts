// The learner's Daily Practice data and the pure operations on it.
// Stored in localStorage first (works signed out and offline); card states also sync to Supabase.

import type { Tone } from "./deck";
import type { SessionPlan, ToneStats } from "./session";
import { mergeCardStates, newCardState, parseCardState, schedule, type CardState, type Rating } from "./srs";

export interface SessionStats {
  toneCorrect: number;
  toneTotal: number;
  reviewed: number;
  recalled: number;
  learned: number;
  spoken: number;
}

export interface SavedSession {
  plan: SessionPlan;
  stepIndex: number;
  itemIndex: number;
  /** Cards answered "again" during this session, shown once more at the end of the review step. */
  extraReviewIds: string[];
  stats: SessionStats;
}

export interface PracticeData {
  version: 1;
  cards: Record<string, CardState>;
  toneStats: ToneStats;
  session: SavedSession | null;
  /** Local dates (YYYY-MM-DD) on which a full session was finished. */
  completedDates: string[];
  /** Cards changed locally and not yet confirmed by the server. */
  pendingCardIds: string[];
}

export const EMPTY_STATS: SessionStats = { toneCorrect: 0, toneTotal: 0, reviewed: 0, recalled: 0, learned: 0, spoken: 0 };

export function emptyPracticeData(): PracticeData {
  return { version: 1, cards: {}, toneStats: {}, session: null, completedDates: [], pendingCardIds: [] };
}

const TONE_KEYS = ["0", "1", "2", "3", "4"] as const;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isCount(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) >= 0;
}

function parseToneStats(value: unknown): ToneStats {
  const stats: ToneStats = {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return stats;
  const record = value as Record<string, unknown>;
  for (const key of TONE_KEYS) {
    const entry = record[key] as Record<string, unknown> | undefined;
    if (entry && isCount(entry.seen) && isCount(entry.correct) && entry.correct <= entry.seen) {
      stats[key] = { seen: entry.seen, correct: entry.correct };
    }
  }
  return stats;
}

function parseSession(value: unknown): SavedSession | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  const plan = record.plan as Record<string, unknown> | undefined;
  const stats = record.stats as Record<string, unknown> | undefined;
  if (
    !plan || typeof plan.date !== "string" || !DATE_PATTERN.test(plan.date)
    || !isStringArray(plan.toneItemIds) || !isStringArray(plan.reviewIds) || !isStringArray(plan.newIds)
    || !(plan.dialogueId === null || typeof plan.dialogueId === "string") || !isStringArray(plan.promptIds)
    || !isCount(record.stepIndex) || !isCount(record.itemIndex) || !isStringArray(record.extraReviewIds)
    || !stats || !Object.keys(EMPTY_STATS).every((key) => isCount(stats[key]))
  ) return null;
  return {
    plan: {
      date: plan.date,
      toneItemIds: plan.toneItemIds,
      reviewIds: plan.reviewIds,
      newIds: plan.newIds,
      dialogueId: plan.dialogueId as string | null,
      promptIds: plan.promptIds,
    },
    stepIndex: record.stepIndex,
    itemIndex: record.itemIndex,
    extraReviewIds: record.extraReviewIds,
    stats: stats as unknown as SessionStats,
  };
}

export function parsePracticeData(value: unknown): PracticeData | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  if (record.version !== 1 || !record.cards || typeof record.cards !== "object" || Array.isArray(record.cards)) return null;
  const cards: Record<string, CardState> = {};
  for (const item of Object.values(record.cards as Record<string, unknown>)) {
    const state = parseCardState(item);
    if (state) cards[state.cardId] = state;
  }
  return {
    version: 1,
    cards,
    toneStats: parseToneStats(record.toneStats),
    session: parseSession(record.session),
    completedDates: isStringArray(record.completedDates) ? record.completedDates.filter((date) => DATE_PATTERN.test(date)) : [],
    pendingCardIds: isStringArray(record.pendingCardIds) ? record.pendingCardIds.filter((id) => id in cards) : [],
  };
}

/** Combines two copies of the data (two browsers, or signed-out practice that is now signed in). */
export function mergePracticeData(primary: PracticeData, secondary: PracticeData): PracticeData {
  const toneStats: ToneStats = {};
  for (const key of TONE_KEYS) {
    const left = primary.toneStats[key];
    const right = secondary.toneStats[key];
    const winner = !left ? right : !right ? left : right.seen > left.seen ? right : left;
    if (winner) toneStats[key] = winner;
  }
  const cards = mergeCardStates(primary.cards, secondary.cards);
  return {
    version: 1,
    cards,
    toneStats,
    session: primary.session ?? secondary.session,
    completedDates: [...new Set([...primary.completedDates, ...secondary.completedDates])].sort().slice(-120),
    pendingCardIds: [...new Set([...primary.pendingCardIds, ...secondary.pendingCardIds])].filter((id) => id in cards),
  };
}

/** Applies server card states: newer states win, and local cards the server lacks or has older stay pending. */
export function mergeRemoteCards(data: PracticeData, remote: Record<string, CardState>): PracticeData {
  const cards = mergeCardStates(data.cards, remote);
  const pending = Object.values(cards)
    .filter((state) => !remote[state.cardId] || state.updatedAt > remote[state.cardId].updatedAt)
    .map((state) => state.cardId);
  return { ...data, cards, pendingCardIds: pending };
}

export function applyReview(data: PracticeData, cardId: string, rating: Rating, now: number): PracticeData {
  const current = data.cards[cardId] ?? newCardState(cardId, now);
  return {
    ...data,
    cards: { ...data.cards, [cardId]: schedule(current, rating, now) },
    pendingCardIds: data.pendingCardIds.includes(cardId) ? data.pendingCardIds : [...data.pendingCardIds, cardId],
  };
}

export function applyToneResults(data: PracticeData, results: { tone: Tone; correct: boolean }[]): PracticeData {
  const toneStats: ToneStats = { ...data.toneStats };
  for (const { tone, correct } of results) {
    const key = `${tone}` as const;
    const entry = toneStats[key] ?? { seen: 0, correct: 0 };
    toneStats[key] = { seen: entry.seen + 1, correct: entry.correct + (correct ? 1 : 0) };
  }
  return { ...data, toneStats };
}

/** Marks cards as synced, unless they changed again after the snapshot that was sent. */
export function markCardsSynced(data: PracticeData, sent: CardState[]): PracticeData {
  const synced = new Set(sent.filter((state) => data.cards[state.cardId]?.updatedAt === state.updatedAt).map((state) => state.cardId));
  return { ...data, pendingCardIds: data.pendingCardIds.filter((id) => !synced.has(id)) };
}
