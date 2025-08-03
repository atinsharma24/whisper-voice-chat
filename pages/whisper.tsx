import WhisperWasm from "@/components/WhisperWasm";

export default function WhisperPage() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Whisper Speech Transcription</h1>
      <WhisperWasm />
    </div>
  );
}
