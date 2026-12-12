"use client";

import { useEffect, useRef, useState } from "react";
import { answersPrompt, bestScore } from "../../lib/practice/compareSpeech";
import { playRecording, stopMandarin } from "../../lib/practice/playMandarin";
import { isRecordingSupported, startRecording, type Recording } from "../../lib/practice/recorder";
import { isSpeechRecognitionSupported, listenOnce, type ListenSession } from "../../lib/practice/speech";

export interface SpeakResult {
  /** What recognition heard, best guess first. Empty when nothing was heard or recognition is unavailable. */
  heard: string[];
  /** 0–1 match against `target`, or null when there was nothing to score. */
  score: number | null;
  /** For free answers: whether the answer used one of the expected keywords. */
  onTopic: boolean | null;
}

function scoreLabel(score: number) {
  if (score >= 0.9) return "Spot on";
  if (score >= 0.6) return "Close";
  return "Not quite";
}

export default function SpeakButton({
  target,
  keywords,
  label = "Tap and speak",
  onResult,
}: {
  target?: string;
  keywords?: string[];
  label?: string;
  onResult: (result: SpeakResult) => void;
}) {
  const [supported, setSupported] = useState({ speech: false, recording: false });
  const [state, setState] = useState<"idle" | "listening" | "done">("idle");
  const [interim, setInterim] = useState("");
  const [result, setResult] = useState<SpeakResult | null>(null);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const listenRef = useRef<ListenSession | null>(null);
  const recordingRef = useRef<Recording | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    setSupported({ speech: isSpeechRecognitionSupported(), recording: isRecordingSupported() });
    return () => {
      listenRef.current?.stop();
      void recordingRef.current?.stop().then((url) => url && URL.revokeObjectURL(url));
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const replaceRecording = (url: string | null) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = url;
    setRecordingUrl(url);
  };

  const finishRecording = async () => {
    const recording = recordingRef.current;
    recordingRef.current = null;
    replaceRecording(recording ? await recording.stop() : null);
  };

  const start = async () => {
    stopMandarin();
    setError("");
    setInterim("");
    setResult(null);
    setState("listening");

    if (supported.recording) {
      try {
        recordingRef.current = await startRecording();
      } catch (recordError) {
        console.error("Could not start recording.", recordError);
        recordingRef.current = null;
        if (!supported.speech) {
          setError("Microphone access is blocked. Allow the microphone for this site and try again.");
          setState("idle");
          return;
        }
      }
    }

    if (!supported.speech) return; // Recording only: the learner taps again to stop.

    const session = listenOnce({ onInterim: setInterim });
    listenRef.current = session;
    try {
      const { alternatives } = await session.result;
      await finishRecording();
      const next: SpeakResult = {
        heard: alternatives,
        score: target && alternatives.length ? bestScore(target, alternatives) : target ? 0 : null,
        onTopic: keywords ? alternatives.some((heard) => answersPrompt(keywords, heard)) : null,
      };
      setResult(next);
      setState("done");
      onResult(next);
    } catch (listenError) {
      await finishRecording();
      setError(listenError instanceof Error ? listenError.message : "Speech recognition stopped. Try again.");
      setState("idle");
    } finally {
      listenRef.current = null;
    }
  };

  const stop = async () => {
    if (listenRef.current) {
      listenRef.current.stop();
      return;
    }
    // Recording-only mode.
    await finishRecording();
    const next: SpeakResult = { heard: [], score: null, onTopic: null };
    setResult(next);
    setState("done");
    onResult(next);
  };

  const canUseMic = supported.speech || supported.recording;

  return (
    <div className="speak-box">
      <div className="speak-controls">
        <button
          className={`speak-button ${state === "listening" ? "is-listening" : ""}`}
          disabled={!canUseMic}
          onClick={() => void (state === "listening" ? stop() : start())}
        >
          <span className="speak-dot" aria-hidden="true" />
          {state === "listening" ? (supported.speech ? "Listening… tap to stop" : "Recording… tap to stop") : state === "done" ? "Try again" : label}
        </button>
        {recordingUrl && state !== "listening" && (
          <button className="speak-secondary" onClick={() => playRecording(recordingUrl)}>Play my voice</button>
        )}
      </div>
      {!canUseMic && <p className="speak-note">This browser can&apos;t use the microphone here. Say it aloud, then rate yourself.</p>}
      {canUseMic && !supported.speech && state === "idle" && !error && (
        <p className="speak-note">Automatic checking needs Chrome or Edge. You can still record yourself and compare.</p>
      )}
      {state === "listening" && interim && <p className="speak-heard">{interim}</p>}
      {result && result.heard.length > 0 && (
        <p className="speak-heard">
          Heard: <strong lang="zh-CN">{result.heard[0]}</strong>
          {result.score !== null && <span className={`speak-score score-${result.score >= 0.9 ? "good" : result.score >= 0.6 ? "close" : "miss"}`}>{scoreLabel(result.score)} · {Math.round(result.score * 100)}%</span>}
          {result.onTopic !== null && <span className={`speak-score score-${result.onTopic ? "good" : "close"}`}>{result.onTopic ? "On topic" : "Try using the hint"}</span>}
        </p>
      )}
      {result && result.heard.length === 0 && supported.speech && <p className="speak-note">Nothing was heard. Check your microphone and speak a little louder.</p>}
      {error && <p className="speak-error" role="alert">{error}</p>}
    </div>
  );
}
