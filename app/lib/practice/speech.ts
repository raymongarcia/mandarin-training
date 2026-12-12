// Thin wrapper around the browser's speech recognition (Chrome and Edge; not Firefox or Safari desktop).

interface RecognitionAlternative { transcript: string; confidence: number }
interface RecognitionResult { isFinal: boolean; length: number; [index: number]: RecognitionAlternative }
interface RecognitionEvent { resultIndex: number; results: { length: number; [index: number]: RecognitionResult } }
interface RecognitionErrorEvent { error: string }

interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type RecognitionConstructor = new () => Recognition;

function getRecognitionConstructor(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const candidate = (window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor });
  return candidate.SpeechRecognition ?? candidate.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported() {
  return getRecognitionConstructor() !== null;
}

export interface ListenResult {
  /** Best transcript first, then the recognizer's other guesses. */
  alternatives: string[];
}

export interface ListenSession {
  result: Promise<ListenResult>;
  /** Stop listening and resolve with what was heard so far. */
  stop(): void;
}

const ERROR_MESSAGES: Record<string, string> = {
  "not-allowed": "Microphone access is blocked. Allow the microphone for this site and try again.",
  "service-not-allowed": "Speech recognition is not available in this browser. Try Chrome or Edge.",
  "audio-capture": "No microphone was found.",
  network: "Speech recognition needs an internet connection.",
};

/** Listens for one Mandarin utterance. Resolves with an empty list when nothing was heard. */
export function listenOnce(options: { lang?: string; timeoutMs?: number; onInterim?: (text: string) => void } = {}): ListenSession {
  const Constructor = getRecognitionConstructor();
  if (!Constructor) {
    return { result: Promise.reject(new Error(ERROR_MESSAGES["service-not-allowed"])), stop: () => undefined };
  }

  const recognition = new Constructor();
  recognition.lang = options.lang ?? "zh-CN";
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 3;

  let finalAlternatives: string[] = [];
  let interim = "";
  let timer: number | undefined;

  const result = new Promise<ListenResult>((resolve, reject) => {
    recognition.onresult = (event) => {
      interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const item = event.results[index];
        if (item.isFinal) {
          finalAlternatives = Array.from({ length: item.length }, (_, alternative) => item[alternative].transcript.trim())
            .filter(Boolean);
        } else {
          interim += item[0]?.transcript ?? "";
        }
      }
      if (interim) options.onInterim?.(interim);
    };
    recognition.onerror = (event) => {
      window.clearTimeout(timer);
      if (event.error === "no-speech" || event.error === "aborted") {
        resolve({ alternatives: interim ? [interim] : [] });
        return;
      }
      reject(new Error(ERROR_MESSAGES[event.error] ?? "Speech recognition stopped unexpectedly. Try again."));
    };
    recognition.onend = () => {
      window.clearTimeout(timer);
      resolve({ alternatives: finalAlternatives.length ? finalAlternatives : interim ? [interim] : [] });
    };
  });

  try {
    recognition.start();
  } catch (error) {
    console.error("Could not start speech recognition.", error);
    return { result: Promise.reject(new Error("Could not start the microphone. Try again.")), stop: () => undefined };
  }
  timer = window.setTimeout(() => recognition.stop(), options.timeoutMs ?? 8000);

  return { result, stop: () => recognition.stop() };
}
