// Records the learner's voice so they can play it back next to the model audio.

export function isRecordingSupported() {
  return typeof window !== "undefined"
    && typeof window.MediaRecorder !== "undefined"
    && Boolean(navigator.mediaDevices?.getUserMedia);
}

export interface Recording {
  /** Stops recording and resolves with an object URL for the clip (revoke it when done). */
  stop(): Promise<string | null>;
}

export async function startRecording(): Promise<Recording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const recorder = new MediaRecorder(stream);
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  recorder.start();

  return {
    stop: () => new Promise((resolve) => {
      const finish = () => {
        stream.getTracks().forEach((track) => track.stop());
        resolve(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || "audio/webm" })) : null);
      };
      if (recorder.state === "inactive") {
        finish();
        return;
      }
      recorder.onstop = finish;
      recorder.stop();
    }),
  };
}
