import {
  type MutableRefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { toast } from "@/hooks/use-toast";
import { AudioQueue } from "@/lib/audioUtils";
import { PCMChunkBuffer } from "@/lib/pcmChunkBuffer";
import { PCM16Resampler } from "@/lib/pcmResampler";
import {
  extractWhiteboardContent,
  parseWhiteboardContent,
  removeWhiteboardMarkers,
} from "@/lib/whiteboardParser";

const SIMLI_PCM_SAMPLES_PER_CHUNK = 3000;
const SIMLI_PCM_CHUNK_BYTES = SIMLI_PCM_SAMPLES_PER_CHUNK * 2;
const MAX_HISTORY_MESSAGES = 8;
const WHITEBOARD_OPEN_DELAY_MIN_MS = 500;
const WHITEBOARD_OPEN_DELAY_MAX_MS = 3500;

// Short affirmation patterns that mean "yes, show me the whiteboard"
const AFFIRMATION_PATTERN =
  /^(yes|yeah|yea|yep|yup|sure|ok|okay|please|go ahead|explain|explain more|show me|tell me more|do it|go on|yeah sure|yes sure|yes please|alright|absolutely|definitely|of course)[\s!.?]*$/i;

const cleanSpeechText = (text: string): string =>
  text
    .replace(/\[WHITEBOARD_START\]|\[WHITEBOARD_END\]/g, " ")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/[`#>*_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const splitSpeechHighlights = (text: string): string[] =>
  cleanSpeechText(text)
    .replace(/\s*\d+\.\s+/g, " | ")
    .replace(/\s*[•-]\s+/g, " | ")
    .replace(/\s*\n+\s*/g, " | ")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

const estimateSpeechDelayMs = (text: string): number => {
  const words = cleanSpeechText(text).split(/\s+/).filter(Boolean).length;
  const estimated = Math.round((words / 2.6) * 1000);
  return Math.min(
    WHITEBOARD_OPEN_DELAY_MAX_MS,
    Math.max(WHITEBOARD_OPEN_DELAY_MIN_MS, estimated),
  );
};

const normalizeAssistantText = (value: unknown): string => {
  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object") {
          const record = item as Record<string, unknown>;
          if (typeof record.text === "string") return record.text;
          if (typeof record.content === "string") return record.content;
        }
        return "";
      })
      .filter(Boolean)
      .join("\n")
      .trim();
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.text === "string") return record.text;
    if (typeof record.content === "string") return record.content;
  }

  return "";
};

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  originalContent?: string;
  timestamp: Date;
}

export interface UseRealtimeChatReturn {
  messages: Message[];
  partialTranscript: string;
  isConnecting: boolean;
  isConnected: boolean;
  isReconnecting: boolean;
  isRecording: boolean;
  isProcessing: boolean;
  isSpeaking: boolean;
  audioLevel: number;
  status: "idle" | "listening" | "speaking" | "processing";
  connect: () => Promise<void>;
  markConnected: () => void;
  disconnect: () => void;
  startRecording: () => void;
  stopRecording: () => void;
  setSimliAudioHandler: (
    sendAudio: (data: Uint8Array) => void,
    clearBuffer: () => void,
  ) => void;
  sendImage: (base64: string, mimeType: string, prompt?: string) => void;
  sendTextContent: (text: string, fileName?: string) => void;
  sendPlainText: (text: string) => void;
  sendBSLModeChange: (enabled: boolean) => void;
  sendGreeting: (greetingText: string) => void;
  whiteboardContent: string;
  showWhiteboard: boolean;
  openWhiteboard: (content: string) => void;
  closeWhiteboard: () => void;
  processTranscript: (text: string) => void;
  setPartialTranscript: (text: string) => void;
  /** Same as isSpeaking but updated synchronously in the TTS path (for speech-recognition gating). */
  avatarSpeakingRef: MutableRefObject<boolean>;
}

export const useRealtimeChat = (
  teacherVoice?: string,
  teacherInstructions?: string,
  elevenLabsVoiceId?: string,
): UseRealtimeChatReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [partialTranscript, setPartialTranscript] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [status, setStatus] = useState<
    "idle" | "listening" | "speaking" | "processing"
  >("idle");
  const [whiteboardContent, setWhiteboardContent] = useState("");
  const [showWhiteboard, setShowWhiteboard] = useState(false);

  const messagesRef = useRef<Message[]>([]);
  const teacherVoiceRef = useRef(teacherVoice);
  const teacherInstructionsRef = useRef(teacherInstructions);
  const elevenLabsVoiceIdRef = useRef(elevenLabsVoiceId);
  const isConnectingRef = useRef(false);
  const isConnectedRef = useRef(false);
  const isProcessingRef = useRef(false);
  const hasGreetedRef = useRef(false);
  const queueRef = useRef<{ parts: any[]; display: string; skip: boolean }[]>(
    [],
  );

  // Session-locked TTS provider: once the first TTS call succeeds,
  // lock to that provider for the rest of the session to prevent voice changes
  const lockedProviderRef = useRef<string | null>(null);

  // Track whether the last assistant message offered a whiteboard explanation
  const whiteboardOfferPendingRef = useRef(false);

  const simliSendAudioRef = useRef<((data: Uint8Array) => void) | null>(null);
  const simliClearBufferRef = useRef<(() => void) | null>(null);
  const resamplerRef = useRef(new PCM16Resampler(24000, 16000));
  const simliChunkBufferRef = useRef(new PCMChunkBuffer(SIMLI_PCM_CHUNK_BYTES));
  const audioQueueRef = useRef<AudioQueue | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const whiteboardAutoOpenTimeoutRef = useRef<number | null>(null);
  const avatarSpeakingRef = useRef(false);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);
  useEffect(() => {
    teacherVoiceRef.current = teacherVoice;
  }, [teacherVoice]);
  useEffect(() => {
    teacherInstructionsRef.current = teacherInstructions;
  }, [teacherInstructions]);
  useEffect(() => {
    elevenLabsVoiceIdRef.current = elevenLabsVoiceId;
  }, [elevenLabsVoiceId]);
  useEffect(() => {
    isConnectingRef.current = isConnecting;
  }, [isConnecting]);
  useEffect(() => {
    isConnectedRef.current = isConnected;
  }, [isConnected]);

  const clearWhiteboardAutoOpen = useCallback(() => {
    if (whiteboardAutoOpenTimeoutRef.current !== null) {
      window.clearTimeout(whiteboardAutoOpenTimeoutRef.current);
      whiteboardAutoOpenTimeoutRef.current = null;
    }
  }, []);

  const setSimliAudioHandler = useCallback(
    (sendAudio: (data: Uint8Array) => void, clearBuffer: () => void) => {
      console.log("Simli audio handler set");
      simliSendAudioRef.current = sendAudio;
      simliClearBufferRef.current = clearBuffer;
    },
    [],
  );

  const streamTTS = useCallback(
    async (text: string, voiceId: string, onPlaybackStart?: () => void) => {
      if (!text?.trim()) return false;

      console.log("Streaming TTS:", {
        voiceId,
        textLength: text.length,
        lockedProvider: lockedProviderRef.current,
      });
      let playbackStarted = false;
      try {
        const url = import.meta.env.VITE_SUPABASE_URL;
        const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
        const res = await fetch(`${url}/functions/v1/elevenlabs-tts-stream`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: key,
            Authorization: `Bearer ${key}`,
          },
          body: JSON.stringify({
            text,
            voiceId,
            fallbackVoice: teacherVoiceRef.current,
            preferProvider: lockedProviderRef.current || undefined,
          }),
        });

        if (!res.ok) {
          const errorText = await res.text();
          console.error("TTS error:", res.status, errorText);
          toast({
            title: "Voice synthesis error",
            description: `The avatar couldn't speak (Error ${res.status}). Check if the ElevenLabs Edge Function is deployed and configured.`,
            variant: "destructive",
          });
          return false;
        }

        // Lock provider from the first successful TTS response
        const provider = res.headers.get("X-TTS-Provider");
        if (provider && !lockedProviderRef.current) {
          lockedProviderRef.current = provider;
          console.log("TTS provider locked for session:", provider);
        }

        if (!res.body) {
          console.error("TTS error: missing response body");
          simliClearBufferRef.current?.();
          return false;
        }

        const reader = res.body.getReader();
        resamplerRef.current.reset();
        simliChunkBufferRef.current.reset();
        audioQueueRef.current?.clear();

        // Snapshot the Simli handler at the START of the stream so we use
        // a consistent reference throughout — avoids any mid-stream ref changes.
        const simliSend = simliSendAudioRef.current;
        const simliFlusher = simliClearBufferRef.current;
        console.log("[streamTTS] Simli handler available:", !!simliSend);

        if (!simliSend && simliFlusher) simliFlusher();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value?.length) {
            if (!playbackStarted) {
              playbackStarted = true;
              onPlaybackStart?.();
              avatarSpeakingRef.current = true;
              setIsSpeaking(true);
              setStatus("speaking");
              console.log(
                "[streamTTS] Playback started. Routing to:",
                simliSend ? "Simli Avatar 👄" : "Background Audio 🔊",
              );
            }
            if (simliSend) {
              const resampledChunk = resamplerRef.current.process(value);
              if (resampledChunk.length > 0) {
                const framedChunks =
                  simliChunkBufferRef.current.push(resampledChunk);
                for (const framedChunk of framedChunks) {
                  simliSend(framedChunk);
                }
              }
            } else if (audioQueueRef.current) {
              audioQueueRef.current.addToQueue(value);
            }
          }
        }

        if (simliSend) {
          const trailingChunks = simliChunkBufferRef.current.flush(true);
          for (const trailingChunk of trailingChunks) {
            simliSend(trailingChunk);
          }
        }

        console.log("TTS stream complete");
        return playbackStarted;
      } catch (e) {
        console.error("TTS error:", e);
        simliClearBufferRef.current?.();
        audioQueueRef.current?.clear();
        simliChunkBufferRef.current.reset();
        return false;
      } finally {
        avatarSpeakingRef.current = false;
        setIsSpeaking(false);
        setStatus("idle");
      }
    },
    [],
  );

  // Generate a spoken summary from whiteboard sections when the model's
  // spoken portion is too short/generic
  const generateWhiteboardSummary = useCallback((wbContent: string): string => {
    const parsed = parseWhiteboardContent(wbContent);
    const parts: string[] = [];
    const pushSection = (
      label: string,
      content: string,
      maxItems = 2,
      maxChars = 180,
    ) => {
      const highlights = splitSpeechHighlights(content).slice(0, maxItems);
      if (!highlights.length) return;
      const joined = highlights.join(". ");
      parts.push(`${label} ${joined}`.slice(0, maxChars));
    };

    for (const section of parsed.sections) {
      if (section.type === "overview") {
        pushSection("Here's the overview:", section.content, 1, 160);
      } else if (section.type === "keypoints") {
        pushSection("The key points are:", section.content, 2, 220);
      } else if (section.type === "tips") {
        pushSection("Tips and strategy:", section.content, 2, 180);
      } else if (section.type === "summary") {
        pushSection("To summarise:", section.content, 1, 140);
      } else if (section.type === "step" && parts.length < 4) {
        pushSection(
          `Step ${section.stepNumber || ""}:`,
          section.content,
          1,
          130,
        );
      } else if (section.type === "answer") {
        pushSection("The answer is:", section.content, 1, 140);
      }
    }

    if (parts.length === 0) {
      return cleanSpeechText(wbContent).slice(0, 320);
    }

    return parts.join(" ").slice(0, 560);
  }, []);

  const scheduleWhiteboardAutoOpen = useCallback(
    (content: string, introText: string) => {
      clearWhiteboardAutoOpen();
      setWhiteboardContent(content);

      const delay = estimateSpeechDelayMs(introText);
      whiteboardAutoOpenTimeoutRef.current = window.setTimeout(() => {
        setShowWhiteboard(true);
        whiteboardAutoOpenTimeoutRef.current = null;
      }, delay);
    },
    [clearWhiteboardAutoOpen],
  );

  const processWithLLMRef = useRef<
    | ((parts: any[], display: string, skip?: boolean) => Promise<void>)
    | undefined
  >(undefined);

  const processWithLLM = useCallback(
    async (
      userParts: any[],
      displayContent: string,
      skipUserMessage = false,
    ) => {
      if (isProcessingRef.current) {
        queueRef.current.push({
          parts: userParts,
          display: displayContent,
          skip: skipUserMessage,
        });
        return;
      }
      isProcessingRef.current = true;
      setIsProcessing(true);
      setStatus("processing");

      if (!skipUserMessage && displayContent) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "user" as const,
            content: displayContent,
            timestamp: new Date(),
          },
        ]);
        await new Promise((r) => setTimeout(r, 10));
      }

      try {
        const url = import.meta.env.VITE_SUPABASE_URL;
        const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

        const history = messagesRef.current
          .slice(-MAX_HISTORY_MESSAGES)
          .map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.originalContent || m.content }],
          }));

        if (skipUserMessage) {
          history.push({ role: "user", parts: userParts });
        }

        console.log("Calling text-chat with", history.length, "messages");

        const res = await fetch(`${url}/functions/v1/text-chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: key,
            Authorization: `Bearer ${key}`,
          },
          body: JSON.stringify({
            messages: history,
            systemPrompt:
              teacherInstructionsRef.current ||
              "You are a helpful AI teacher. Answer educational questions clearly and concisely.",
          }),
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`LLM error ${res.status}: ${errText}`);
        }

        const data = await res.json();
        const aiText =
          normalizeAssistantText(data?.text) ||
          "I'm sorry, I couldn't generate a response.";

        const { hasWhiteboard, content: wbContent } =
          extractWhiteboardContent(aiText);
        const cleaned = removeWhiteboardMarkers(aiText);

        // Track whether this response offers a whiteboard explanation
        whiteboardOfferPendingRef.current =
          aiText.toLowerCase().includes("would you like me to explain") ||
          aiText.toLowerCase().includes("on the whiteboard");

        const display =
          cleaned ||
          (hasWhiteboard
            ? "I've prepared a detailed explanation. Click 'Whiteboard' to view."
            : aiText);

        const showAssistantMessage = () => {
          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              role: "assistant" as const,
              content: display,
              originalContent: aiText,
              timestamp: new Date(),
            },
          ]);
        };

        // Determine what the avatar should speak
        let ttsText = cleaned || aiText;
        let whiteboardIntroText = "";

        // When whiteboard content exists, always append a spoken walkthrough
        // so the teacher verbally explains what's on the whiteboard
        if (hasWhiteboard && wbContent) {
          const summary = generateWhiteboardSummary(wbContent);
          if (summary) {
            // Clean the chat portion of generic placeholders
            const spokenBase = ttsText
              .replace(/I've prepared a detailed explanation.*$/i, "")
              .replace(/Click.*whiteboard.*$/i, "")
              .trim();

            whiteboardIntroText = spokenBase;

            if (spokenBase.length < 50) {
              // Chat text is too short — replace entirely with the summary
              ttsText = summary;
              whiteboardIntroText = "";
            } else {
              // Chat text exists — append the whiteboard walkthrough
              ttsText =
                spokenBase +
                ". Now, let me walk you through the whiteboard. " +
                summary;
            }
          }
        }

        if (ttsText.trim()) {
          if (simliClearBufferRef.current) simliClearBufferRef.current();
          const started = await streamTTS(
            ttsText,
            elevenLabsVoiceIdRef.current || "",
            () => {
              showAssistantMessage();
              if (hasWhiteboard && wbContent) {
                scheduleWhiteboardAutoOpen(wbContent, whiteboardIntroText);
              }
            },
          );
          if (!started) showAssistantMessage();
        } else {
          showAssistantMessage();
        }
      } catch (error) {
        console.error("LLM processing error:", error);
        toast({
          title: "Error",
          description: "Failed to get a response. Please try again.",
          variant: "destructive",
        });
      } finally {
        isProcessingRef.current = false;
        setIsProcessing(false);
        setStatus("idle");
        const next = queueRef.current.shift();
        if (next) {
          processWithLLMRef.current?.(next.parts, next.display, next.skip);
        }
      }
    },
    [streamTTS, generateWhiteboardSummary, scheduleWhiteboardAutoOpen],
  );

  useEffect(() => {
    processWithLLMRef.current = processWithLLM;
  }, [processWithLLM]);

  const processTranscript = useCallback(
    (text: string) => {
      if (!text?.trim() || !isConnectedRef.current) return;
      console.log("Processing user transcript:", text);

      // If the last assistant message offered a whiteboard and user affirms,
      // transform the message into an explicit request
      if (
        whiteboardOfferPendingRef.current &&
        AFFIRMATION_PATTERN.test(text.trim())
      ) {
        console.log(
          "User affirmed whiteboard offer, transforming to explicit request",
        );
        whiteboardOfferPendingRef.current = false;
        processWithLLM(
          [
            {
              text: "Yes, please explain this in detail on the whiteboard. Give a spoken walkthrough of the key points first, then provide the full structured explanation inside [WHITEBOARD_START]...[WHITEBOARD_END] markers.",
            },
          ],
          text,
        );
        return;
      }

      whiteboardOfferPendingRef.current = false;
      processWithLLM([{ text }], text);
    },
    [processWithLLM],
  );

  const connect = useCallback(async () => {
    if (isConnectingRef.current || isConnectedRef.current) return;

    console.log(
      "Connecting (ElevenLabs STT + Gemini Text + ElevenLabs TTS)...",
    );
    hasGreetedRef.current = false;
    lockedProviderRef.current = null; // Reset provider lock for new session
    whiteboardOfferPendingRef.current = false;
    queueRef.current = [];
    clearWhiteboardAutoOpen();
    setWhiteboardContent("");
    setShowWhiteboard(false);
    if (
      !audioContextRef.current ||
      audioContextRef.current.state === "closed"
    ) {
      audioContextRef.current = new AudioContext({ sampleRate: 24000 });
    }
    audioQueueRef.current = new AudioQueue(audioContextRef.current);
    setMessages([]);
    setPartialTranscript("");
    setIsConnecting(true);
    setIsConnected(false);
    setIsRecording(false);
    setIsProcessing(false);
    avatarSpeakingRef.current = false;
    setIsSpeaking(false);
    setStatus("idle");
  }, [clearWhiteboardAutoOpen]);

  const markConnected = useCallback(() => {
    setIsConnecting(false);
    setIsConnected(true);
    setStatus("idle");
  }, []);

  const disconnect = useCallback(() => {
    console.log("Disconnecting...");
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsConnecting(false);
    setIsConnected(false);
    setIsRecording(false);
    setIsProcessing(false);
    avatarSpeakingRef.current = false;
    setIsSpeaking(false);
    setStatus("idle");
    setPartialTranscript("");
    isProcessingRef.current = false;
    hasGreetedRef.current = false;
    lockedProviderRef.current = null;
    whiteboardOfferPendingRef.current = false;
    queueRef.current = [];
    clearWhiteboardAutoOpen();
    setWhiteboardContent("");
    setShowWhiteboard(false);
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    simliClearBufferRef.current?.();
    simliSendAudioRef.current = null;
    simliClearBufferRef.current = null;
    audioQueueRef.current = null;
    resamplerRef.current.reset();
    simliChunkBufferRef.current.reset();
  }, [clearWhiteboardAutoOpen]);

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  const startRecording = useCallback(() => {
    setIsRecording(true);
    setStatus("listening");
  }, []);

  const stopRecording = useCallback(() => {
    setIsRecording(false);
    setAudioLevel(0);
    setStatus("idle");
  }, []);

  const sendImage = useCallback(
    (base64: string, mimeType: string, prompt?: string) => {
      if (!isConnectedRef.current) return;
      processWithLLM(
        [
          { inlineData: { mimeType, data: base64 } },
          { text: prompt || "Please analyze this image and help me." },
        ],
        prompt || "[Shared image for analysis]",
      );
    },
    [processWithLLM],
  );

  // For file uploads only — wraps content with file context
  const sendTextContent = useCallback(
    (text: string, fileName?: string) => {
      if (!isConnectedRef.current) return;
      const prompt = fileName
        ? `I've uploaded a file called "${fileName}". Here's its content:\n\n${text}\n\nPlease analyze this.`
        : text;
      const display = fileName
        ? `[Uploaded file: ${fileName}]`
        : text.slice(0, 100) + "...";
      processWithLLM([{ text: prompt }], display);
    },
    [processWithLLM],
  );

  // For plain text messages from the transcript input or BSL
  const sendPlainText = useCallback(
    (text: string) => {
      if (!isConnectedRef.current || !text.trim()) return;
      processTranscript(text);
    },
    [processTranscript],
  );

  const sendBSLModeChange = useCallback(
    (enabled: boolean) => {
      if (!isConnectedRef.current) return;
      const msg = enabled
        ? "[BSL mode enabled. Keep responses short (2-3 sentences max), use clear concrete vocabulary for sign language.]"
        : "[BSL mode disabled. Return to normal teaching style.]";
      processWithLLM([{ text: msg }], "", true);
    },
    [processWithLLM],
  );

  // Deterministic greeting: sends fixed text directly through TTS without LLM
  const sendGreeting = useCallback(
    (greetingText: string) => {
      if (hasGreetedRef.current || !isConnectedRef.current) return;
      hasGreetedRef.current = true;
      console.log("Sending fixed greeting via TTS:", greetingText);

      // Add the greeting message to the transcript immediately
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant" as const,
          content: greetingText,
          timestamp: new Date(),
        },
      ]);

      // Stream the greeting through TTS directly (no LLM call needed)
      if (simliClearBufferRef.current) simliClearBufferRef.current();
      streamTTS(greetingText, elevenLabsVoiceIdRef.current || "");
    },
    [streamTTS],
  );

  const openWhiteboard = useCallback(
    (content: string) => {
      clearWhiteboardAutoOpen();
      const { content: wbContent } = extractWhiteboardContent(content);
      setWhiteboardContent(wbContent || content);
      setShowWhiteboard(true);
    },
    [clearWhiteboardAutoOpen],
  );

  const closeWhiteboard = useCallback(() => {
    clearWhiteboardAutoOpen();
    setShowWhiteboard(false);
  }, [clearWhiteboardAutoOpen]);

  return {
    messages,
    partialTranscript,
    isConnecting,
    isConnected,
    isReconnecting: false,
    isRecording,
    isProcessing,
    isSpeaking,
    audioLevel,
    status,
    connect,
    markConnected,
    disconnect,
    startRecording,
    stopRecording,
    setSimliAudioHandler,
    sendImage,
    sendTextContent,
    sendPlainText,
    sendBSLModeChange,
    sendGreeting,
    whiteboardContent,
    showWhiteboard,
    openWhiteboard,
    closeWhiteboard,
    processTranscript,
    setPartialTranscript,
    avatarSpeakingRef,
  };
};
