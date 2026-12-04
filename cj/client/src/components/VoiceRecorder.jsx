// Record your voice with the phone microphone and keep it inside the note.
import { useRef, useState } from 'react';

const MAX_SECONDS = 60; // keeps the file small enough for the database

export default function VoiceRecorder({ audio, onChange }) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const recorderRef = useRef(null);
  const timerRef = useRef(null);
  const secondsRef = useRef(0);

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop()); // turn the mic off
        const blob = new Blob(chunks, { type: recorder.mimeType });
        // turn the recording into text (base64) so we can save it in MongoDB
        const reader = new FileReader();
        reader.onloadend = () => onChange(reader.result);
        reader.readAsDataURL(blob);
      };

      recorder.start();
      recorderRef.current = recorder;
      secondsRef.current = 0;
      setSeconds(0);
      setRecording(true);

      // count seconds, and stop by itself at the limit
      timerRef.current = setInterval(() => {
        secondsRef.current += 1;
        setSeconds(secondsRef.current);
        if (secondsRef.current >= MAX_SECONDS) stop();
      }, 1000);
    } catch {
      alert('Microphone permission is needed to record.');
    }
  }

  function stop() {
    clearInterval(timerRef.current);
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setRecording(false);
  }

  return (
    <div className="voice card">
      <h4>🎙️ Voice note</h4>

      {!recording && !audio && (
        <button type="button" className="btn" onClick={start}>Start recording</button>
      )}

      {recording && (
        <div className="rec-row">
          <span className="rec-dot" /> Recording... {seconds}s / {MAX_SECONDS}s
          <button type="button" className="btn danger" onClick={stop}>Stop</button>
        </div>
      )}

      {!recording && audio && (
        <>
          <audio controls src={audio} />
          <button type="button" className="btn ghost" onClick={() => onChange('')}>
            Delete recording
          </button>
        </>
      )}
    </div>
  );
}
