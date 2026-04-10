import { useCallback, useEffect, useRef, useState } from "react";

interface TranscriptPayload {
  text: string;
}

interface UseBrowserSpeechRecognitionOptions {
  onPartialTranscript?: (data: TranscriptPayload) => void;
  onCommittedTranscript?: (data: TranscriptPayload) => void;
  /** Fired for errors that usually need user action (permissions, network, mic hardware). */
  onServiceError?: (error: string) => void;
  lang?: string;
}

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

interface UseBrowserSpeechRecognitionReturn {
  isSupported: boolean;
  isConnected: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const getSpeechRecognitionConstructor = () => {
  if (typeof window === "undefined") return null;

  return ((window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition ||
    null) as (new () => BrowserSpeechRecognition) | null;
};

export const useBrowserSpeechRecognition = ({
  onPartialTranscript,
  onCommittedTranscript,
  onServiceError,
  lang = "en-US",
}: UseBrowserSpeechRecognitionOptions): UseBrowserSpeechRecognitionReturn => {
  const [isSupported, setIsSupported] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const shouldListenRef = useRef(false);
  const onPartialTranscriptRef = useRef(onPartialTranscript);
  const onCommittedTranscriptRef = useRef(onCommittedTranscript);
  const onServiceErrorRef = useRef(onServiceError);

  useEffect(() => {
    onPartialTranscriptRef.current = onPartialTranscript;
  }, [onPartialTranscript]);

  useEffect(() => {
    onCommittedTranscriptRef.current = onCommittedTranscript;
  }, [onCommittedTranscript]);

  useEffect(() => {
    onServiceErrorRef.current = onServiceError;
  }, [onServiceError]);

  useEffect(() => {
    setIsSupported(!!getSpeechRecognitionConstructor());
  }, []);

  const disconnect = useCallback(() => {
    shouldListenRef.current = false;
    setIsConnected(false);
    onPartialTranscriptRef.current?.({ text: "" });

    const recognition = recognitionRef.current;
    recognitionRef.current = null;

    if (!recognition) return;

    recognition.onend = null;
    recognition.onerror = null;
    recognition.onresult = null;

    try {
      recognition.stop();
    } catch {
      try {
        recognition.abort();
      } catch {
        /* noop */
      }
    }
  }, []);

  const connect = useCallback(async () => {
    const SpeechRecognition = getSpeechRecognitionConstructor();
    if (!SpeechRecognition) {
      throw new Error("Speech recognition is not supported in this browser.");
    }

    if (recognitionRef.current && shouldListenRef.current) return;

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        stream.getTracks().forEach((track) => track.stop());
      } catch (e) {
        console.warn(
          "getUserMedia before SpeechRecognition failed (will still try STT):",
          e,
        );
      }
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = lang;

    recognition.onresult = (event: any) => {
      const finalParts: string[] = [];
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i]?.[0]?.transcript?.trim();
        if (!text) continue;

        if (event.results[i].isFinal) {
          finalParts.push(text);
        } else {
          interimText += `${text} `;
        }
      }

      onPartialTranscriptRef.current?.({ text: interimText.trim() });

      const finalText = finalParts.join(" ").trim();
      if (finalText) {
        onPartialTranscriptRef.current?.({ text: "" });
        onCommittedTranscriptRef.current?.({ text: finalText });
      }
    };

    recognition.onerror = (event: any) => {
      const code = String(event?.error || "");
      console.error("Browser speech recognition error:", code || event);

      if (code === "aborted" || code === "no-speech") {
        return;
      }

      if (code === "not-allowed" || code === "service-not-allowed") {
        shouldListenRef.current = false;
        setIsConnected(false);
        onServiceErrorRef.current?.(code);
        return;
      }

      if (
        code === "network" ||
        code === "audio-capture" ||
        code === "not-found"
      ) {
        onServiceErrorRef.current?.(code);
      }
    };

    recognition.onend = () => {
      if (!shouldListenRef.current || recognitionRef.current !== recognition) {
        setIsConnected(false);
        return;
      }

      try {
        recognition.start();
        setIsConnected(true);
      } catch (error) {
        console.error("Failed to restart browser speech recognition:", error);
        shouldListenRef.current = false;
        setIsConnected(false);
      }
    };

    recognitionRef.current = recognition;
    shouldListenRef.current = true;

    try {
      recognition.start();
      setIsConnected(true);
    } catch (error) {
      recognitionRef.current = null;
      shouldListenRef.current = false;
      throw error;
    }
  }, [lang]);

  useEffect(() => () => disconnect(), [disconnect]);

  return {
    isSupported,
    isConnected,
    connect,
    disconnect,
  };
};
