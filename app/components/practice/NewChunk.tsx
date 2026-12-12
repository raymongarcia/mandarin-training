"use client";

import { useEffect, useState } from "react";
import type { ChunkCard } from "../../lib/practice/deck";
import { playMandarin } from "../../lib/practice/playMandarin";
import SpeakButton from "./SpeakButton";

const SHADOW_TARGET = 3;

/** Meet a new phrase: listen, then shadow it (repeat right after the model) three times. */
export default function NewChunk({
  card,
  onSpoke,
  onDone,
}: {
  card: ChunkCard;
  onSpoke: () => void;
  onDone: () => void;
}) {
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => playMandarin(card.hanzi), 250);
    return () => window.clearTimeout(timer);
  }, [card.hanzi]);

  return (
    <div className="practice-card">
      <span className="practice-kicker">NEW PHRASE · LISTEN AND SHADOW</span>
      <div className="practice-answer is-large">
        <span className="practice-hanzi" lang="zh-CN">{card.hanzi}</span>
        <span className="practice-pinyin">{card.pinyin}</span>
        <span className="practice-meaning">{card.meaning}</span>
      </div>
      <div className="practice-audio-row">
        <button className="practice-play" onClick={() => playMandarin(card.hanzi)}>▶ Play</button>
        <button className="speak-secondary" onClick={() => playMandarin(card.hanzi, { rate: 0.6 })}>Slower</button>
      </div>
      <p className="practice-instruction">Play it, then say it straight back, copying the melody. Aim for {SHADOW_TARGET} repetitions.</p>

      <SpeakButton
        target={card.hanzi}
        label="Tap and repeat"
        onResult={() => {
          onSpoke();
          setAttempts((count) => count + 1);
        }}
      />

      <div className="shadow-count" aria-label={`${Math.min(attempts, SHADOW_TARGET)} of ${SHADOW_TARGET} repetitions`}>
        {Array.from({ length: SHADOW_TARGET }, (_, index) => <span className={index < attempts ? "is-done" : ""} key={index} />)}
      </div>

      <div className="practice-actions">
        {attempts === 0 && <button className="speak-secondary" onClick={onDone}>I said it aloud</button>}
        <button className="player-next" disabled={attempts === 0} onClick={onDone}>
          {attempts >= SHADOW_TARGET ? "Next" : "Next anyway"} <span>→</span>
        </button>
      </div>
    </div>
  );
}
