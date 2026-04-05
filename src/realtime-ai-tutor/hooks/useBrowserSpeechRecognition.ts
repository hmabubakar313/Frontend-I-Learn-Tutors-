import { useCallback, useEffect, useRef, useState } from "react";

interface TranscriptPayload {
  text: string;
}

interface UseBrowserSpeechRecognitionOptions {
  onPartialTranscript?: (data: TranscriptPayload) => void;
  onCommittedTranscript?: (data: TranscriptPayload) => void;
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
  lang = "en-US",
}: UseBrowserSpeechRecognitionOptions): UseBrowserSpeechRecognitionReturn => {
  const [isSupported, setIsSupported] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const shouldListenRef = useRef(false);
  const onPartialTranscriptRef = useRef(onPartialTranscript);
  const onCommittedTranscriptRef = useRef(onCommittedTranscript);

  useEffect(() => {
    onPartialTranscriptRef.current = onPartialTranscript;
  }, [onPartialTranscript]);

  useEffect(() => {
    onCommittedTranscriptRef.current = onCommittedTranscript;
  }, [onCommittedTranscript]);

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
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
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
      console.error("Browser speech recognition error:", event?.error || event);

      if (event?.error === "aborted" || event?.error === "no-speech") {
        return;
      }

      if (event?.error === "not-allowed" || event?.error === "service-not-allowed") {
        shouldListenRef.current = false;
        setIsConnected(false);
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