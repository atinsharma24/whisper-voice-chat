import { useEffect, useRef } from "react";

export default function WhisperWasm() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // You can also add any logic here to control iframe from React if needed
  }, []);

  return (
    <div className="w-full h-[80vh]">
      <iframe
        ref={iframeRef}
        src="/whisper/index.html"
        title="Whisper WASM"
        className="w-full h-full border rounded"
      />
    </div>
  );
}
