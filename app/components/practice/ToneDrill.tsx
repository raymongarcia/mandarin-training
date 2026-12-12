"use client";

import { useEffect, useState } from "react";
import type { Tone, ToneItem } from "../../lib/practice/deck";
import { playMandarin } from "../../lib/practice/playMandarin";

const TONE_OPTIONS: { tone: Tone; mark: string; label: string }[] = [
  { tone: 1, mark: "ˉ", label: "1st · high" },
  { tone: 2, mark: "ˊ", label: "2nd · rising" },
  { tone: 3, mark: "ˇ", label: "3rd · dipping" },
  { tone: 4, mark: "ˋ", label: "4th · falling" },
  { tone: 0, mark: "·", label: "Neutral" },
];

/** Removes tone marks but keeps ü, so the syllable is visible without giving the answer away. */
function withoutToneMarks(pinyin: string) {
  return pinyin.normalize("NFD").replace(/[̀-̇̉-ͯ]/g, "").normalize("NFC");
}

export default function ToneDrill({
  item,
  variant,
  onDone,
}: {
  item: ToneItem;
  variant: number;
  onDone: (results: { tone: Tone; correct: boolean }[]) => void;
}) {
  const [answers, setAnswers] = useState<(Tone | null)[]>(() => item.tones.map(() => null));
  const [checked, setChecked] = useState(false);

  const play = (slow = false) => playMandarin(item.hanzi, { variant, rate: slow ? 0.6 : 0.8 });

  useEffect(() => {
    const timer = window.setTimeout(() => playMandarin(item.hanzi, { variant, rate: 0.8 }), 250);
    return () => window.clearTimeout(timer);
  }, [item.hanzi, variant]);

  const allAnswered = answers.every((answer) => answer !== null);
  const allCorrect = answers.every((answer, index) => answer === item.tones[index]);

  return (
    <div className="practice-card">
      <span className="practice-kicker">LISTEN · WHICH TONE{item.tones.length > 1 ? "S" : ""}?</span>
      <p className="practice-instruction">Listen, then pick the tone of each syllable. Different voices help your ear generalize.</p>
      <div className="practice-audio-row">
        <button className="practice-play" onClick={() => play()}>▶ Play</button>
        <button className="speak-secondary" onClick={() => play(true)}>Slower</button>
        {!checked && <span className="tone-hint">{withoutToneMarks(item.pinyin)}</span>}
      </div>

      <div className="tone-syllables">
        {item.tones.map((tone, index) => (
          <div className="tone-syllable" key={index}>
            <span className="tone-syllable-label">{item.tones.length > 1 ? `Syllable ${index + 1}` : "Tone"}</span>
            <div className="tone-options" role="radiogroup" aria-label={`Tone of syllable ${index + 1}`}>
              {TONE_OPTIONS.filter((option) => option.tone !== 0 || index > 0).map((option) => {
                const selected = answers[index] === option.tone;
                const state = !checked ? "" : option.tone === tone ? "is-correct" : selected ? "is-wrong" : "";
                return (
                  <button
                    aria-checked={selected}
                    className={`tone-option ${selected ? "is-selected" : ""} ${state}`}
                    disabled={checked}
                    key={option.tone}
                    onClick={() => setAnswers((current) => current.map((answer, position) => position === index ? option.tone : answer))}
                    role="radio"
                  >
                    <strong>{option.mark}</strong><span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {checked && (
        <div className={`practice-feedback ${allCorrect ? "is-correct" : "is-wrong"}`}>
          <strong>{allCorrect ? "Correct!" : "Not quite."}</strong>
          <span className="practice-hanzi-small" lang="zh-CN">{item.hanzi}</span>
          <span className="practice-pinyin">{item.pinyin}</span>
          <span>{item.meaning}</span>
          {item.note && <small>{item.note}</small>}
        </div>
      )}

      <div className="practice-actions">
        {!checked
          ? <button className="player-next" disabled={!allAnswered} onClick={() => setChecked(true)}>Check</button>
          : <button className="player-next" onClick={() => onDone(item.tones.map((tone, index) => ({ tone, correct: answers[index] === tone })))}>Next <span>→</span></button>}
      </div>
    </div>
  );
}
