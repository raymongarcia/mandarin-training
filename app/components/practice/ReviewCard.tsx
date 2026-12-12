"use client";

import { useState } from "react";
import type { ChunkCard } from "../../lib/practice/deck";
import { suggestRating } from "../../lib/practice/compareSpeech";
import { playMandarin } from "../../lib/practice/playMandarin";
import type { Rating } from "../../lib/practice/srs";
import SpeakButton, { type SpeakResult } from "./SpeakButton";

const RATING_BUTTONS: { rating: Rating; label: string; detail: string }[] = [
  { rating: "again", label: "Again", detail: "Couldn't say it" },
  { rating: "hard", label: "Hard", detail: "Slow or partly wrong" },
  { rating: "good", label: "Good", detail: "Said it right" },
  { rating: "easy", label: "Easy", detail: "Instant" },
];

/** Retrieval practice: see the English, say the Mandarin from memory, then check and rate. */
export default function ReviewCard({
  card,
  mode,
  onSpoke,
  onRate,
}: {
  card: ChunkCard;
  mode: "review" | "recall";
  onSpoke: () => void;
  onRate: (rating: Rating) => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const [suggested, setSuggested] = useState<Rating | null>(null);

  const reveal = () => {
    setRevealed(true);
    playMandarin(card.hanzi);
  };

  const handleResult = (result: SpeakResult) => {
    onSpoke();
    if (result.score !== null) setSuggested(suggestRating(result.score));
    if (!revealed) reveal();
  };

  return (
    <div className="practice-card">
      <span className="practice-kicker">{mode === "recall" ? "QUICK CHECK · NEW PHRASE" : "REVIEW · SAY IT FROM MEMORY"}</span>
      <p className="practice-instruction">How do you say this in Mandarin? Say it out loud before you look.</p>
      <h2 className="practice-prompt">{card.meaning}</h2>

      <SpeakButton target={card.hanzi} label="Tap and say it" onResult={handleResult} />

      {revealed ? (
        <div className="practice-answer">
          <span className="practice-hanzi" lang="zh-CN">{card.hanzi}</span>
          <span className="practice-pinyin">{card.pinyin}</span>
          <button className="practice-play" onClick={() => playMandarin(card.hanzi)}>▶ Hear it</button>
        </div>
      ) : (
        <button className="speak-secondary practice-reveal" onClick={reveal}>Show answer</button>
      )}

      {revealed && (
        <div className="rating-row" role="group" aria-label="How well did you remember it?">
          {RATING_BUTTONS.map((button) => (
            <button
              className={`rating-button rating-${button.rating} ${suggested === button.rating ? "is-suggested" : ""}`}
              key={button.rating}
              onClick={() => onRate(button.rating)}
            >
              <strong>{button.label}</strong><small>{button.detail}</small>
            </button>
          ))}
        </div>
      )}
      {revealed && suggested && <p className="speak-note">Suggested from what was heard: <strong>{suggested}</strong>. Recognition can&apos;t hear tones, so adjust if your tones were off.</p>}
    </div>
  );
}
