"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { Database } from "../database.types";
import type { Tone } from "./deck";
import {
  applyReview,
  applyToneResults,
  emptyPracticeData,
  markCardsSynced,
  mergePracticeData,
  mergeRemoteCards,
  parsePracticeData,
  type PracticeData,
  type SavedSession,
} from "./practiceStore";
import { dueChunkIds } from "./session";
import { parseCardState, type CardState, type Rating } from "./srs";

const LOCAL_ID = "local";
const SAVE_DELAY_MS = 1500;
const SAVE_BATCH = 100;

export type PracticeSyncStatus = "local" | "loading" | "synced" | "saving" | "error";

function storageKey(ownerId: string) {
  return `mandarin-training:practice:${ownerId}`;
}

function readLocal(ownerId: string): PracticeData | null {
  try {
    const stored = window.localStorage.getItem(storageKey(ownerId));
    return stored ? parsePracticeData(JSON.parse(stored)) : null;
  } catch (error) {
    console.error("Could not read saved practice data.", error);
    return null;
  }
}

function writeLocal(ownerId: string, data: PracticeData) {
  try {
    window.localStorage.setItem(storageKey(ownerId), JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save practice data on this device.", error);
    return false;
  }
}

function apiError(result: unknown, fallback: string) {
  return result && typeof result === "object" && "error" in result && typeof result.error === "string" ? result.error : fallback;
}

export function usePracticeState(client: SupabaseClient<Database> | null, user: User | null) {
  const ownerId = user?.id ?? LOCAL_ID;
  const [data, setData] = useState<PracticeData>(emptyPracticeData);
  const [ready, setReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<PracticeSyncStatus>("local");
  const [syncError, setSyncError] = useState("");
  const [now, setNow] = useState(() => Date.now());
  const dataRef = useRef(data);
  const ownerRef = useRef(ownerId);
  const saveTimer = useRef<number | undefined>(undefined);
  const saving = useRef(false);

  ownerRef.current = ownerId;

  const getAccessToken = useCallback(async () => {
    if (!client || !user) return null;
    const { data: session, error } = await client.auth.getSession();
    if (error || !session.session || session.session.user.id !== user.id) return null;
    return session.session.access_token;
  }, [client, user]);

  const pushPending = useCallback(async () => {
    if (saving.current || !user) return;
    const owner = ownerRef.current;
    const pending = dataRef.current.pendingCardIds
      .map((id) => dataRef.current.cards[id])
      .filter((card): card is CardState => Boolean(card))
      .slice(0, SAVE_BATCH);
    if (pending.length === 0) return;

    saving.current = true;
    let succeeded = false;
    setSyncStatus("saving");
    try {
      const token = await getAccessToken();
      if (!token) throw new Error("Your session expired. Sign in again to sync your practice.");
      const response = await fetch("/api/practice", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ cards: pending }),
      });
      const result: unknown = await response.json();
      if (!response.ok) throw new Error(apiError(result, "Could not sync your practice."));
      if (ownerRef.current !== owner) return;
      const next = markCardsSynced(dataRef.current, pending);
      dataRef.current = next;
      setData(next);
      writeLocal(owner, next);
      setSyncStatus("synced");
      setSyncError("");
      succeeded = true;
    } catch (error) {
      console.error("Could not sync practice cards.", error);
      setSyncStatus("error");
      setSyncError(error instanceof Error ? error.message : "Could not sync your practice.");
    } finally {
      saving.current = false;
    }
    // Send the next batch, or changes made while this one was in flight. After an error, wait
    // for the next change (or reload) instead of retrying in a loop.
    if (succeeded && ownerRef.current === owner && dataRef.current.pendingCardIds.length > 0) {
      window.setTimeout(() => void pushPending(), 0);
    }
  }, [getAccessToken, user]);

  const scheduleSave = useCallback(() => {
    if (!user) return;
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => void pushPending(), SAVE_DELAY_MS);
  }, [pushPending, user]);

  /** Applies a change locally right away, then syncs it when signed in. */
  const update = useCallback((change: (current: PracticeData) => PracticeData, sync = false) => {
    const next = change(dataRef.current);
    dataRef.current = next;
    setData(next);
    if (!writeLocal(ownerRef.current, next)) setSyncError("Your practice could not be saved on this device.");
    if (sync) scheduleSave();
  }, [scheduleSave]);

  // Load: this device's copy, plus signed-out practice, plus the server copy when signed in.
  useEffect(() => {
    let active = true;
    setReady(false);
    const own = readLocal(ownerId) ?? emptyPracticeData();
    const signedOut = ownerId === LOCAL_ID ? null : readLocal(LOCAL_ID);
    let merged = signedOut ? mergePracticeData(own, { ...signedOut, pendingCardIds: Object.keys(signedOut.cards) }) : own;
    dataRef.current = merged;
    setData(merged);

    if (!client || !user) {
      setSyncStatus("local");
      setReady(true);
      return () => { active = false; };
    }

    setSyncStatus("loading");
    void (async () => {
      try {
        const token = await getAccessToken();
        if (!token) throw new Error("Sign in again to sync your practice.");
        const response = await fetch("/api/practice", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
        const result: unknown = await response.json();
        if (!response.ok) throw new Error(apiError(result, "Could not load your practice history."));
        const rawCards = result && typeof result === "object" && "cards" in result && Array.isArray(result.cards) ? result.cards : [];
        const remote: Record<string, CardState> = {};
        for (const raw of rawCards) {
          const card = parseCardState(raw);
          if (card) remote[card.cardId] = card;
        }
        if (!active) return;
        merged = mergeRemoteCards(dataRef.current, remote);
        dataRef.current = merged;
        setData(merged);
        writeLocal(ownerId, merged);
        if (signedOut) {
          // Signed-out practice now belongs to this account.
          try { window.localStorage.removeItem(storageKey(LOCAL_ID)); } catch { /* ignore */ }
        }
        setSyncStatus("synced");
        setSyncError("");
        if (merged.pendingCardIds.length) void pushPending();
      } catch (error) {
        if (!active) return;
        console.error("Could not load practice cards.", error);
        writeLocal(ownerId, dataRef.current);
        setSyncStatus("error");
        setSyncError(error instanceof Error ? error.message : "Could not load your practice history.");
      } finally {
        if (active) setReady(true);
      }
    })();

    return () => { active = false; };
  }, [client, getAccessToken, ownerId, pushPending, user]);

  // Keep "due" counts fresh while the page stays open.
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => () => window.clearTimeout(saveTimer.current), []);

  const reviewCard = useCallback((cardId: string, rating: Rating) => {
    update((current) => applyReview(current, cardId, rating, Date.now()), true);
  }, [update]);

  const recordTones = useCallback((results: { tone: Tone; correct: boolean }[]) => {
    update((current) => applyToneResults(current, results));
  }, [update]);

  const saveSession = useCallback((session: SavedSession | null) => {
    update((current) => ({ ...current, session }));
  }, [update]);

  const completeSession = useCallback((date: string) => {
    update((current) => ({
      ...current,
      session: null,
      completedDates: [...new Set([...current.completedDates, date])].sort().slice(-120),
    }));
  }, [update]);

  const dueCount = useMemo(() => dueChunkIds(data.cards, now).length, [data.cards, now]);

  return {
    ready,
    data,
    dueCount,
    syncStatus,
    syncError,
    reviewCard,
    recordTones,
    saveSession,
    completeSession,
  };
}
