"use client";

import { useEffect, useState } from "react";
import type { SpeakPrompt } from "../../lib/practice/deck";
import { playMandarin } from "../../lib/practice/playMandarin";
import SpeakButton from "./SpeakButton";

/** Free production: answer a real question in your own words. */
export default function SpeakOut({
  prompt,
  onSpoke,
  onDone,
}: {
  prompt: SpeakPrompt;
  onSpoke: () => void;
  onDone: () => void;
}) {
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => playMandarin(prompt.question), 250);
    return () => window.clearTimeout(timer);
  }, [prompt.question]);

  return (
    <div className="practice-card">
      <span className="practice-kicker">SPEAK OUT · ANSWER IN MANDARIN</span>
      <div className="practice-answer">
        <span className="practice-hanzi" lang="zh-CN">{prompt.question}</span>
        <span className="practice-pinyin">{prompt.pinyin}</span>
        <span className="practice-meaning">{prompt.meaning}</span>
      </div>
      <div className="practice-audio-row">
        <button className="practice-play" onClick={() => playMandarin(prompt.question)}>▶ Hear the question</button>
        <button className="speak-secondary" onClick={() => setShowHint((value) => !value)}>{showHint ? "Hide hint" : "Show hint"}</button>
        {showHint && <span className="tone-hint" lang="zh-CN">{prompt.hint}</span>}
      </div>
      <p className="practice-instruction">Answer about yourself, in a full short sentence. There&apos;s no single right answer.</p>
      <SpeakButton
        keywords={prompt.keywords}
        label="Tap and answer"
        onResult={() => {
          onSpoke();
          setAnswered(true);
        }}
      />
      <div className="practice-actions">
        {!answered && <button className="speak-secondary" onClick={onDone}>I answered aloud</button>}
        <button className="player-next" disabled={!answered} onClick={onDone}>Next <span>→</span></button>
      </div>
    </div>
  );
}
