// components/Recorder.tsx
"use client";

import { useEffect, useState } from "react";

export default function Recorder() {
  const [isRecording, setRecording] = useState(false);

  useEffect(() => {
    const loadWhisper = async () => {
      await import("../whisper/main.js");
    };
    loadWhisper();
  }, []);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  };

  const getGPTReply = async (prompt: string) => {
    const res = await fetch("/api/gpt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? "Sorry, no reply.";
  };

  const handleTranscription = async (transcribedText: string) => {
    console.log("Transcribed:", transcribedText);

    const gptResponse = await getGPTReply(transcribedText);
    console.log("GPT Response:", gptResponse);

    speak(gptResponse);
  };

  const handleRecord = async () => {
    setRecording(true);
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    const chunks: Blob[] = [];

    mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
    mediaRecorder.onstop = async () => {
      const blob = new Blob(chunks, { type: "audio/webm" });
      const arrayBuffer = await blob.arrayBuffer();

      const result = await window.whisperTranscribe(arrayBuffer); // Make sure this is exposed
      await handleTranscription(result.text);
      setRecording(false);
    };

    mediaRecorder.start();
    setTimeout(() => mediaRecorder.stop(), 5000); // Record for 5s
  };

  return (
    <button onClick={handleRecord}>
      {isRecording ? "Recording..." : "Start Recording"}
    </button>
  );
}
