// Plays Mandarin audio: a browser Mandarin voice when one is installed, otherwise the
// /api/pronunciation route. `variant` rotates through the available voices, so tone drills
// hear several speakers (high-variability training).

let currentAudio: HTMLAudioElement | null = null;

function mandarinVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  return window.speechSynthesis.getVoices().filter((voice) => /^(zh-CN|zh-SG|zh-Hans|zh)([-_]|$)/i.test(voice.lang)
    && !/(HK|TW|yue)/i.test(voice.lang));
}

/** Loads the voice list early; some browsers fill it in asynchronously. */
export function warmUpVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.getVoices();
}

export function stopMandarin() {
  if (typeof window === "undefined") return;
  window.speechSynthesis?.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
}

export interface PlayOptions {
  /** Which speaker to use; numbers past the installed voices use the server voice. */
  variant?: number;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function playMandarin(text: string, options: PlayOptions = {}) {
  stopMandarin();
  const spoken = text.replace(/…/g, "");
  const voices = mandarinVoices();
  const sources = voices.length + 1;
  const choice = (options.variant ?? 0) % sources;

  if (choice < voices.length) {
    const utterance = new SpeechSynthesisUtterance(spoken);
    utterance.lang = "zh-CN";
    utterance.voice = voices[choice];
    utterance.rate = options.rate ?? 0.8;
    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.();
    window.speechSynthesis.speak(utterance);
    return;
  }

  const audio = new Audio(`/api/pronunciation?text=${encodeURIComponent(spoken)}`);
  audio.playbackRate = Math.max(0.7, Math.min(options.rate ?? 1, 1.2));
  currentAudio = audio;
  audio.onplay = () => options.onStart?.();
  audio.onended = () => {
    if (currentAudio === audio) currentAudio = null;
    options.onEnd?.();
  };
  audio.onerror = () => options.onError?.();
  void audio.play().catch(() => options.onError?.());
}

/** Plays a recorded clip (an object URL). */
export function playRecording(url: string, onEnd?: () => void) {
  stopMandarin();
  const audio = new Audio(url);
  currentAudio = audio;
  audio.onended = () => {
    if (currentAudio === audio) currentAudio = null;
    onEnd?.();
  };
  void audio.play().catch(() => onEnd?.());
}
