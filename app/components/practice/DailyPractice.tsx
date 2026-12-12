"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  chunkCardById,
  dialogueById,
  speakPromptById,
  toneItemById,
  type ChunkCard,
  type DialogueLine,
  type SpeakPrompt,
  type Tone,
  type ToneItem,
} from "../../lib/practice/deck";
import { stopMandarin, warmUpVoices } from "../../lib/practice/playMandarin";
import { EMPTY_STATS, type SavedSession } from "../../lib/practice/practiceStore";
import { buildSession, DEFAULT_SESSION_OPTIONS, localDateString } from "../../lib/practice/session";
import { DAY, type Rating } from "../../lib/practice/srs";
import type { usePracticeState } from "../../lib/practice/usePracticeState";
import NewChunk from "./NewChunk";
import ReviewCard from "./ReviewCard";
import ShadowLine from "./ShadowLine";
import SpeakOut from "./SpeakOut";
import ToneDrill from "./ToneDrill";

type Practice = ReturnType<typeof usePracticeState>;

type StepItem =
  | { kind: "tone"; item: ToneItem }
  | { kind: "review"; card: ChunkCard }
  | { kind: "learn"; card: ChunkCard }
  | { kind: "recall"; card: ChunkCard }
  | { kind: "shadow"; line: DialogueLine; title: string; position: number; total: number }
  | { kind: "speak"; prompt: SpeakPrompt };

interface Step {
  key: string;
  title: string;
  minutes: number;
  why: string;
  items: StepItem[];
}

/** Cards answered "again" come back once more at the end of the review step. */
const MAX_REQUEUES_PER_CARD = 1;

function buildSteps(session: SavedSession): Step[] {
  const { plan } = session;
  const cards = (ids: string[]) => ids.map((id) => chunkCardById[id]).filter((card): card is ChunkCard => Boolean(card));
  const newCards = cards(plan.newIds);
  const dialogue = plan.dialogueId ? dialogueById[plan.dialogueId] : undefined;
  const shadowLines: DialogueLine[] = dialogue
    ? dialogue.lines
    : newCards.map((card, index) => ({ speaker: index % 2 ? "B" : "A", hanzi: card.hanzi, pinyin: card.pinyin, meaning: card.meaning }));
  const shadowTitle = dialogue?.title ?? "Today's phrases";

  return [
    {
      key: "tones",
      title: "Tone warm-up",
      minutes: 4,
      why: "Training your ear on many voices makes tones easier to hear and to say.",
      items: plan.toneItemIds.map((id) => toneItemById[id]).filter(Boolean).map((item) => ({ kind: "tone" as const, item })),
    },
    {
      key: "review",
      title: "Review",
      minutes: 8,
      why: "Recalling a phrase just as you start to forget it is what makes it stick.",
      items: cards([...plan.reviewIds, ...session.extraReviewIds]).map((card) => ({ kind: "review" as const, card })),
    },
    {
      key: "new",
      title: "New phrases",
      minutes: 6,
      why: "Useful phrases, heard and repeated aloud, then recalled once before you move on.",
      items: [
        ...newCards.map((card) => ({ kind: "learn" as const, card })),
        ...newCards.map((card) => ({ kind: "recall" as const, card })),
      ],
    },
    {
      key: "shadow",
      title: "Shadowing",
      minutes: 5,
      why: "Repeating right after a speaker trains rhythm, tones and fluency together.",
      items: shadowLines.map((line, index) => ({ kind: "shadow" as const, line, title: shadowTitle, position: index + 1, total: shadowLines.length })),
    },
    {
      key: "speak",
      title: "Speak out",
      minutes: 2,
      why: "Answering in your own words turns phrases you know into phrases you can use.",
      items: plan.promptIds.map((id) => speakPromptById[id]).filter(Boolean).map((prompt) => ({ kind: "speak" as const, prompt })),
    },
  ];
}

/** Moves past steps that have nothing in them. */
function firstOpenStep(steps: Step[], from: number) {
  let index = from;
  while (index < steps.length && steps[index].items.length === 0) index += 1;
  return index;
}

export default function DailyPractice({
  practice,
  onStudySeconds,
  onClose,
}: {
  practice: Practice;
  onStudySeconds: (seconds: number) => void;
  onClose: () => void;
}) {
  const today = localDateString(Date.now());
  const doneToday = practice.data.completedDates.includes(today);
  const [session, setSession] = useState<SavedSession | null>(() => {
    const saved = practice.data.session;
    return saved && saved.plan.date === today ? saved : null;
  });
  const completedRef = useRef(false);
  const lastStudyReport = useRef(Date.now());
  const { saveSession, completeSession } = practice;

  const startSession = (extra: boolean) => {
    const options = extra
      ? { ...DEFAULT_SESSION_OPTIONS, newDefault: 0, newMinimum: 0, newMaximum: 0 }
      : DEFAULT_SESSION_OPTIONS;
    const plan = buildSession({ cards: practice.data.cards, toneStats: practice.data.toneStats, now: Date.now(), date: today, options });
    const fresh: SavedSession = { plan, stepIndex: 0, itemIndex: 0, extraReviewIds: [], stats: { ...EMPTY_STATS } };
    const steps = buildSteps(fresh);
    completedRef.current = false;
    setSession({ ...fresh, stepIndex: firstOpenStep(steps, 0) });
  };

  const steps = useMemo(() => session ? buildSteps(session) : [], [session]);
  const finished = session !== null && session.stepIndex >= steps.length;

  // Save progress after every answer, so a reload resumes where you were.
  useEffect(() => {
    if (!session) return;
    if (finished) {
      if (!completedRef.current) {
        completedRef.current = true;
        completeSession(session.plan.date);
      }
      return;
    }
    saveSession(session);
  }, [completeSession, finished, saveSession, session]);

  useEffect(() => {
    warmUpVoices();
    return () => stopMandarin();
  }, []);

  // Report active study time, like the guided lessons do.
  useEffect(() => {
    const reportStudyTime = () => {
      const now = Date.now();
      if (document.visibilityState === "hidden") {
        lastStudyReport.current = now;
        return;
      }
      let remaining = Math.floor((now - lastStudyReport.current) / 1000);
      if (remaining <= 0) return;
      lastStudyReport.current = now;
      while (remaining > 0) {
        const batch = Math.min(remaining, 120);
        onStudySeconds(batch);
        remaining -= batch;
      }
    };
    const timer = window.setInterval(reportStudyTime, 60_000);
    return () => {
      window.clearInterval(timer);
      reportStudyTime();
    };
  }, [onStudySeconds]);

  const advance = (change: (current: SavedSession) => SavedSession = (current) => current) => {
    stopMandarin();
    setSession((current) => {
      if (!current) return current;
      const changed = change(current);
      const currentSteps = buildSteps(changed);
      const step = currentSteps[changed.stepIndex];
      if (step && changed.itemIndex + 1 < step.items.length) return { ...changed, itemIndex: changed.itemIndex + 1 };
      return { ...changed, stepIndex: firstOpenStep(currentSteps, changed.stepIndex + 1), itemIndex: 0 };
    });
  };

  const addSpoken = () => setSession((current) => current && { ...current, stats: { ...current.stats, spoken: current.stats.spoken + 1 } });

  const handleTones = (results: { tone: Tone; correct: boolean }[]) => {
    practice.recordTones(results);
    advance((current) => ({
      ...current,
      stats: {
        ...current.stats,
        toneTotal: current.stats.toneTotal + results.length,
        toneCorrect: current.stats.toneCorrect + results.filter((result) => result.correct).length,
      },
    }));
  };

  const handleRating = (cardId: string, rating: Rating, kind: "review" | "recall") => {
    practice.reviewCard(cardId, rating);
    advance((current) => {
      const requeued = current.extraReviewIds.filter((id) => id === cardId).length;
      const requeue = kind === "review" && rating === "again" && requeued < MAX_REQUEUES_PER_CARD;
      return {
        ...current,
        extraReviewIds: requeue ? [...current.extraReviewIds, cardId] : current.extraReviewIds,
        stats: {
          ...current.stats,
          reviewed: current.stats.reviewed + (kind === "review" ? 1 : 0),
          recalled: current.stats.recalled + (kind === "review" && rating !== "again" ? 1 : 0),
          learned: current.stats.learned + (kind === "recall" ? 1 : 0),
        },
      };
    });
  };

  const close = () => {
    stopMandarin();
    onClose();
  };

  const totalItems = steps.reduce((total, step) => total + step.items.length, 0);
  const doneItems = session
    ? steps.slice(0, session.stepIndex).reduce((total, step) => total + step.items.length, 0) + (finished ? 0 : session.itemIndex)
    : 0;
  const currentStep = session && !finished ? steps[session.stepIndex] : null;
  const currentItem = currentStep && session ? currentStep.items[session.itemIndex] : null;

  const dueTomorrow = useMemo(() => {
    const endOfTomorrow = new Date();
    endOfTomorrow.setHours(23, 59, 59, 999);
    const limit = endOfTomorrow.getTime() + DAY;
    return Object.values(practice.data.cards).filter((card) => card.dueAt <= limit).length;
  }, [practice.data.cards]);

  return (
    <div className="lesson-overlay" role="dialog" aria-modal="true" aria-label="Daily practice">
      <div className="lesson-player practice-player">
        <header className="player-header">
          <a className="player-brand" href="#" onClick={(event) => { event.preventDefault(); close(); }}>
            <span className="brand-mark">练</span>
            <span><strong>Daily practice</strong><small>SPEAK EVERY DAY</small></span>
          </a>
          <div className="player-header-center">
            <span>{currentStep ? `STEP ${session!.stepIndex + 1} OF ${steps.length}` : finished ? "DONE" : "TODAY"}</span>
            <strong>{currentStep?.title ?? (finished ? "Session complete" : "About 25 minutes")}</strong>
          </div>
          <button className="player-close" onClick={close}>Save & close <span>×</span></button>
        </header>
        <div className="player-progress"><span style={{ width: `${totalItems ? (doneItems / totalItems) * 100 : 0}%` }} /></div>

        <div className="practice-layout">
          {session && (
            <aside className="practice-steps" aria-label="Session steps">
              {steps.map((step, index) => {
                const state = finished || index < session.stepIndex ? "is-done" : index === session.stepIndex ? "is-current" : "";
                return (
                  <div className={`practice-step ${state} ${step.items.length === 0 ? "is-empty" : ""}`} key={step.key}>
                    <span className="practice-step-number">{state === "is-done" ? "✓" : index + 1}</span>
                    <span className="practice-step-copy">
                      <strong>{step.title}</strong>
                      <small>{step.items.length === 0 ? "Nothing today" : `${step.items.length} item${step.items.length === 1 ? "" : "s"} · ~${step.minutes} min`}</small>
                    </span>
                  </div>
                );
              })}
              {currentStep && <p className="practice-why"><strong>Why this step:</strong> {currentStep.why}</p>}
            </aside>
          )}

          <main className="practice-main">
            {!session && (
              <div className="practice-card practice-intro">
                <span className="practice-kicker">{doneToday ? "DONE FOR TODAY" : "TODAY'S SESSION"}</span>
                <h2 className="practice-prompt">{doneToday ? "You've finished today's practice." : "Five short steps, about 25 minutes."}</h2>
                {doneToday ? (
                  <p className="practice-instruction">Your new phrases for today are in. Come back tomorrow: spacing practice over days is what moves phrases into long-term memory. You can still run an extra review with no new phrases.</p>
                ) : (
                  <ol className="practice-plan">
                    <li><strong>Tone warm-up.</strong> Hear syllables in different voices and name the tones.</li>
                    <li><strong>Review.</strong> Phrases that are due today. See the English, say the Mandarin.</li>
                    <li><strong>New phrases.</strong> Listen and shadow a few new phrases, then recall them.</li>
                    <li><strong>Shadowing.</strong> Repeat a short dialogue line by line.</li>
                    <li><strong>Speak out.</strong> Answer real questions in your own words.</li>
                  </ol>
                )}
                <p className="speak-note">Use Chrome or Edge with a microphone for automatic speaking checks. Your progress saves after every answer.</p>
                <div className="practice-actions">
                  {doneToday
                    ? <button className="player-next" onClick={() => startSession(true)}>Extra review <span>→</span></button>
                    : <button className="player-next" onClick={() => startSession(false)}>Start today&apos;s practice <span>→</span></button>}
                </div>
              </div>
            )}

            {currentItem && session && (() => {
              const key = `${session.stepIndex}-${session.itemIndex}`;
              switch (currentItem.kind) {
                case "tone":
                  return <ToneDrill key={key} item={currentItem.item} variant={session.itemIndex} onDone={handleTones} />;
                case "review":
                case "recall":
                  return <ReviewCard key={key} card={currentItem.card} mode={currentItem.kind} onSpoke={addSpoken} onRate={(rating) => handleRating(currentItem.card.id, rating, currentItem.kind as "review" | "recall")} />;
                case "learn":
                  return <NewChunk key={key} card={currentItem.card} onSpoke={addSpoken} onDone={() => advance()} />;
                case "shadow":
                  return <ShadowLine key={key} title={currentItem.title} line={currentItem.line} position={currentItem.position} total={currentItem.total} onSpoke={addSpoken} onDone={() => advance()} />;
                case "speak":
                  return <SpeakOut key={key} prompt={currentItem.prompt} onSpoke={addSpoken} onDone={() => advance()} />;
              }
            })()}

            {finished && session && (
              <div className="practice-card practice-summary">
                <span className="practice-kicker">SESSION COMPLETE · 做得好！</span>
                <h2 className="practice-prompt">Nice work. See you tomorrow.</h2>
                <div className="summary-grid">
                  <div><strong>{session.stats.toneTotal ? Math.round((session.stats.toneCorrect / session.stats.toneTotal) * 100) : 0}%</strong><span>tones heard right</span></div>
                  <div><strong>{session.stats.recalled}/{session.stats.reviewed}</strong><span>reviews recalled</span></div>
                  <div><strong>{session.stats.learned}</strong><span>new phrases</span></div>
                  <div><strong>{session.stats.spoken}</strong><span>times you spoke</span></div>
                </div>
                <p className="practice-instruction">{dueTomorrow} phrase{dueTomorrow === 1 ? "" : "s"} will be due by tomorrow night. Short daily sessions beat long occasional ones.</p>
                <div className="practice-actions"><button className="player-next" onClick={close}>Finish <span>→</span></button></div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
