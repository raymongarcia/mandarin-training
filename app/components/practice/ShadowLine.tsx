"use client";

import { useEffect, useState } from "react";
import type { DialogueLine } from "../../lib/practice/deck";
import { playMandarin } from "../../lib/practice/playMandarin";
import SpeakButton from "./SpeakButton";

/** Shadowing a dialogue line by line: hear it, repeat it with the same rhythm and melody. */
export default function ShadowLine({
  title,
  line,
  position,
  total,
  onSpoke,
  onDone,
}: {
  title: string;
  line: DialogueLine;
  position: number;
  total: number;
  onSpoke: () => void;
  onDone: () => void;
}) {
  const [spoken, setSpoken] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => playMandarin(line.hanzi, { rate: 0.85, variant: line.speaker === "A" ? 0 : 1 }), 250);
    return () => window.clearTimeout(timer);
  }, [line.hanzi, line.speaker]);

  return (
    <div className="practice-card">
      <span className="practice-kicker">SHADOWING · {title.toUpperCase()} · LINE {position} OF {total}</span>
      <div className="dialogue-line">
        <span className={`dialogue-speaker speaker-${line.speaker}`}>{line.speaker}</span>
        <div className="practice-answer">
          <span className="practice-hanzi" lang="zh-CN">{line.hanzi}</span>
          <span className="practice-pinyin">{line.pinyin}</span>
          <span className="practice-meaning">{line.meaning}</span>
        </div>
      </div>
      <div className="practice-audio-row">
        <button className="practice-play" onClick={() => playMandarin(line.hanzi, { rate: 0.85, variant: line.speaker === "A" ? 0 : 1 })}>▶ Play</button>
        <button className="speak-secondary" onClick={() => playMandarin(line.hanzi, { rate: 0.6, variant: line.speaker === "A" ? 0 : 1 })}>Slower</button>
      </div>
      <p className="practice-instruction">Repeat the line as if you were speaker {line.speaker}. Match the rhythm, not just the words.</p>
      <SpeakButton
        target={line.hanzi}
        label="Tap and repeat"
        onResult={() => {
          onSpoke();
          setSpoken(true);
        }}
      />
      <div className="practice-actions">
        {!spoken && <button className="speak-secondary" onClick={onDone}>I said it aloud</button>}
        <button className="player-next" disabled={!spoken} onClick={onDone}>Next line <span>→</span></button>
      </div>
    </div>
  );
}
