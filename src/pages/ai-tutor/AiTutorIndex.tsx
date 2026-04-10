import { useCallback, useEffect, useRef, useState } from "react";
import AvatarPanel from "@/components/realtime/AvatarPanel";
import type { BSLSettingsState } from "@/components/realtime/BSLSettings";
import ControlBar from "@/components/realtime/ControlBar";
import FileUpload from "@/components/realtime/FileUpload";
import TeacherSelect from "@/components/realtime/TeacherSelect";
import TranscriptPanel from "@/components/realtime/TranscriptPanel";
import VideoPanel from "@/components/realtime/VideoPanel";
import WhiteboardModal from "@/components/realtime/WhiteboardModal";
import { toast } from "@/hooks/use-toast";
import { useBrowserSpeechRecognition } from "@/hooks/useBrowserSpeechRecognition";
import type { Emotion } from "@/hooks/useEmotionDetection";
import { useRealtimeChat } from "@/hooks/useRealtimeChat";
import { useScreenShare } from "@/hooks/useScreenShare";
import type { Teacher } from "@/lib/teachers";
import { transcribeAudioBlob } from "@/lib/transcribeAudio";

const Index = () => {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  const {
    messages,
    partialTranscript,
    isConnecting,
    isConnected,
    isReconnecting,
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
  } = useRealtimeChat(
    selectedTeacher?.openaiVoice,
    selectedTeacher?.systemPrompt,
    selectedTeacher?.elevenLabsVoiceId,
  );

  /** Final STT results captured while the avatar TTS is playing (Web Speech often commits once; we must not drop them). */
  const pendingUserSpeechRef = useRef<string | null>(null);

  const { isSharing, startScreenShare, stopScreenShare, captureScreenshot } =
    useScreenShare();

  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(false);
  /** Browser Web Speech vs server ElevenLabs STT (used when Google speech is unreachable). */
  const [sttMode, setSttMode] = useState<"browser" | "server">("browser");
  const [recordingTime, setRecordingTime] = useState(0);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [isAvatarReady, setIsAvatarReady] = useState(false);
  const [isBSLEnabled, setIsBSLEnabled] = useState(false);
  const [isBSLLoading, setIsBSLLoading] = useState(false);
  const [bslResponseText, setBslResponseText] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const prevMessageCountRef = useRef(0);
  const [bslSettings, setBslSettings] = useState<BSLSettingsState>({
    speed: 1,
    position: "bottom-left",
    isCompact: false,
    autoPlay: true,
  });
  const screenCaptureIntervalRef = useRef<number | null>(null);
  const [studentEmotion, setStudentEmotion] = useState<Emotion | null>(null);
  const lastEmotionSentRef = useRef<Emotion | null>(null);
  const bslTogglePendingRef = useRef(false);
  const lastBSLAssistantMessageIdRef = useRef<string | null>(null);
  const lastBSLContentLengthRef = useRef<number>(0);
  const hasShownConnectedToastRef = useRef(false);
  /** User turned the mic off explicitly — do not auto-re-enable listening. */
  const userDisabledMicRef = useRef(false);
  /** True after we've observed avatar TTS start at least once this session (avoids auto-mic before greeting audio). */
  const sawAvatarSpeechRef = useRef(false);
  /** Prevents duplicate auto-start attempts. */
  const autoListenStartedRef = useRef(false);
  const recognitionControlRef = useRef<{ disconnect: () => void }>({
    disconnect: () => {},
  });
  const serverRecorderRef = useRef<MediaRecorder | null>(null);
  const serverStreamRef = useRef<MediaStream | null>(null);
  const serverChunksRef = useRef<BlobPart[]>([]);
  const isCallActive = isConnecting || isConnected;

  useEffect(() => {
    if (isSpeaking) return;
    const pending = pendingUserSpeechRef.current;
    if (!pending?.trim()) return;
    pendingUserSpeechRef.current = null;
    setPartialTranscript("");
    processTranscript(pending);
  }, [isSpeaking, processTranscript, setPartialTranscript]);

  /** Must run synchronously inside a click/tap — browsers tie mic permission to user gestures. */
  const primeMicrophoneInUserGesture = useCallback(() => {
    if (!navigator.mediaDevices?.getUserMedia) return;
    void navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        stream.getTracks().forEach((t) => t.stop());
      })
      .catch(() => {});
  }, []);

  const speechRecognition = useBrowserSpeechRecognition({
    onPartialTranscript: (data) => {
      if (avatarSpeakingRef.current) return;
      setPartialTranscript(data.text);
    },
    onCommittedTranscript: (data) => {
      if (!data.text?.trim()) return;
      if (avatarSpeakingRef.current) {
        pendingUserSpeechRef.current = data.text;
        return;
      }
      setPartialTranscript("");
      processTranscript(data.text);
    },
    onServiceError: (code) => {
      stopRecording();
      setIsMicOn(false);
      autoListenStartedRef.current = false;
      if (code === "network") {
        setSttMode("server");
        recognitionControlRef.current.disconnect();
        toast({
          title: "Voice input",
          description:
            "The browser speech service could not be reached (VPN, firewall, or school network). Tap the mic once to record your question, tap again to send it through our servers.",
        });
        return;
      }
      const hints: Record<string, string> = {
        "not-allowed":
          "Microphone access was blocked. Allow the microphone for this site (lock icon in the address bar), then tap the mic button again.",
        "service-not-allowed":
          "Speech recognition is not available (browser settings or policy). Use Chrome or Edge, or type in the chat box.",
        "audio-capture":
          "No audio from the microphone. Check the device and that another app is not using it exclusively.",
        "not-found":
          "No microphone was found. Connect a mic or type your message instead.",
      };
      toast({
        title: "Voice input",
        description:
          hints[code] ||
          `Speech issue (${code}). Use the text box or try the mic button again.`,
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    recognitionControlRef.current = {
      disconnect: () => {
        speechRecognition.disconnect();
      },
    };
  }, [speechRecognition]);

  // Only close when the dialog requests to close.
  // (Radix may call onOpenChange(true) in controlled mode in some cases;
  // we must not immediately close on open.)
  const handleWhiteboardOpenChange = useCallback(
    (open: boolean) => {
      if (!open) closeWhiteboard();
    },
    [closeWhiteboard],
  );

  // Auto-connect after teacher is selected
  useEffect(() => {
    if (!selectedTeacher) return;
    hasShownConnectedToastRef.current = false;
    hasGreetedForSessionRef.current = false;
    userDisabledMicRef.current = false;
    sawAvatarSpeechRef.current = false;
    autoListenStartedRef.current = false;
    pendingUserSpeechRef.current = null;
    setSttMode("browser");
    setIsAvatarReady(false);
    setAvatarFailed(false);
    setRecordingTime(0);
    connect();
    return () => {
      const mr = serverRecorderRef.current;
      if (mr && mr.state === "recording") {
        mr.onstop = null;
        mr.stop();
      }
      serverStreamRef.current?.getTracks().forEach((t) => t.stop());
      serverRecorderRef.current = null;
      serverStreamRef.current = null;
      serverChunksRef.current = [];
      disconnect();
    };
  }, [connect, disconnect, selectedTeacher]);

  // Prompt once session is live (mic turns on automatically after the intro unless unsupported)
  useEffect(() => {
    if (isConnected && !isRecording && !hasShownConnectedToastRef.current) {
      hasShownConnectedToastRef.current = true;
      toast({
        title: "Connected!",
        description: `Listening starts after ${selectedTeacher?.name || "your teacher"} finishes speaking. You can also use the mic button anytime.`,
      });
    }
  }, [isConnected, isRecording, selectedTeacher?.name]);

  useEffect(() => {
    if (isSpeaking) sawAvatarSpeechRef.current = true;
  }, [isSpeaking]);

  // Auto-start browser speech recognition after the greeting so users are not stuck behind a silent mic
  useEffect(() => {
    if (sttMode !== "browser") return;
    if (!isConnected || !isAvatarReady || !speechRecognition.isSupported)
      return;
    if (!hasGreetedForSessionRef.current || !sawAvatarSpeechRef.current) return;
    if (isSpeaking || avatarSpeakingRef.current) return;
    if (
      userDisabledMicRef.current ||
      speechRecognition.isConnected ||
      autoListenStartedRef.current
    )
      return;

    autoListenStartedRef.current = true;
    void (async () => {
      try {
        await speechRecognition.connect();
        startRecording();
        setIsMicOn(true);
        toast({
          title: "Listening",
          description: `You can speak to ${selectedTeacher?.name || "your teacher"} now.`,
        });
      } catch (err) {
        console.error("Auto STT error:", err);
        autoListenStartedRef.current = false;
        toast({
          title: "Microphone",
          description:
            err instanceof Error
              ? err.message
              : "Could not start listening automatically. Click the microphone button.",
          variant: "destructive",
        });
      }
    })();
  }, [
    sttMode,
    isConnected,
    isAvatarReady,
    isSpeaking,
    speechRecognition.isSupported,
    speechRecognition.isConnected,
    speechRecognition.connect,
    startRecording,
    selectedTeacher?.name,
  ]);

  // Recording timer
  useEffect(() => {
    let interval: number | null = null;
    if (isConnected && isAvatarReady) {
      interval = window.setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAvatarReady, isConnected]);

  const [avatarFailed, setAvatarFailed] = useState(false);

  const handleSimliReady = useCallback(
    (sendAudio: (data: Uint8Array) => void, clearBuffer: () => void) => {
      setSimliAudioHandler(sendAudio, clearBuffer);
      setIsAvatarReady(true);
      setAvatarFailed(false);
      // markConnected + sendGreeting happen in a useEffect below
      // to avoid race between state update and ref check
    },
    [setSimliAudioHandler],
  );

  const handleAvatarFailed = useCallback((error: string) => {
    console.error("[Index] Avatar failed:", error);
    setAvatarFailed(true);
  }, []);

  // Once avatar is visually ready, mark session connected and send greeting
  useEffect(() => {
    if (isAvatarReady && isConnecting && !isConnected) {
      markConnected();
    }
  }, [isAvatarReady, isConnecting, isConnected, markConnected]);

  // Send greeting only after isConnected is true (set by markConnected)
  const hasGreetedForSessionRef = useRef(false);
  useEffect(() => {
    if (!isAvatarReady || !isConnected || !selectedTeacher) return;
    if (hasGreetedForSessionRef.current) return;
    hasGreetedForSessionRef.current = true;
    sendGreeting(selectedTeacher.greeting);
    toast({
      title: "Avatar Ready",
      description: "Your teacher is ready for conversation.",
    });
    const backup = window.setTimeout(() => {
      if (!sawAvatarSpeechRef.current) sawAvatarSpeechRef.current = true;
    }, 12000);
    return () => clearTimeout(backup);
  }, [isAvatarReady, isConnected, sendGreeting, selectedTeacher]);

  const handleMicPress = useCallback(() => {
    // Auto-listen mode is now always active after connection
    // This button no longer needed for push-to-talk
  }, []);

  const handleMicRelease = useCallback(() => {
    // Auto-listen mode handles this automatically
  }, []);

  const handleToggleCamera = () => {
    setIsCameraOn((prev) => !prev);
  };

  const handleToggleMic = useCallback(async () => {
    if (!isAvatarReady) {
      toast({
        title: "Please wait",
        description: "Teacher is still loading. Mic will be available shortly.",
      });
      return;
    }
    if (!isConnected) {
      toast({
        title: "Not connected",
        description: "Please wait for the connection to be established.",
        variant: "destructive",
      });
      return;
    }

    if (sttMode === "server") {
      const rec = serverRecorderRef.current;
      if (rec && rec.state === "recording") {
        rec.stop();
        return;
      }

      primeMicrophoneInUserGesture();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true },
        });
        serverStreamRef.current = stream;
        serverChunksRef.current = [];
        const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : MediaRecorder.isTypeSupported("audio/webm")
            ? "audio/webm"
            : "";
        const mr = mime
          ? new MediaRecorder(stream, { mimeType: mime })
          : new MediaRecorder(stream);
        serverRecorderRef.current = mr;
        mr.ondataavailable = (e) => {
          if (e.data.size) serverChunksRef.current.push(e.data);
        };
        mr.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          serverStreamRef.current = null;
          serverRecorderRef.current = null;
          const blob = new Blob(serverChunksRef.current, {
            type: mr.mimeType || "audio/webm",
          });
          serverChunksRef.current = [];
          stopRecording();
          setIsMicOn(false);
          if (blob.size < 800) {
            toast({
              title: "Too short",
              description:
                "Speak a little longer, then tap the mic again to send.",
            });
            return;
          }
          try {
            const text = await transcribeAudioBlob(blob);
            if (text.trim()) {
              processTranscript(text.trim());
            } else {
              toast({
                title: "No speech detected",
                description: "Try again or type your message.",
              });
            }
          } catch (e) {
            console.error(e);
            toast({
              title: "Transcription failed",
              description:
                e instanceof Error
                  ? e.message
                  : "Try again or use the text box.",
              variant: "destructive",
            });
          }
        };
        mr.start();
        startRecording();
        setIsMicOn(true);
        toast({
          title: "Recording",
          description: "Speak now. Tap the mic again when you are done.",
        });
      } catch (err) {
        console.error("Server STT record error:", err);
        toast({
          title: "Microphone error",
          description:
            err instanceof Error
              ? err.message
              : "Could not access the microphone.",
          variant: "destructive",
        });
      }
      return;
    }

    if (speechRecognition.isConnected) {
      userDisabledMicRef.current = true;
      speechRecognition.disconnect();
      stopRecording();
      setIsMicOn(false);
      toast({ title: "Microphone off", description: "Listening paused." });
    } else {
      try {
        if (!speechRecognition.isSupported) {
          throw new Error(
            "Speech recognition is not supported in this browser.",
          );
        }

        userDisabledMicRef.current = false;
        primeMicrophoneInUserGesture();
        await speechRecognition.connect();
        startRecording();
        setIsMicOn(true);
        autoListenStartedRef.current = true;
        toast({ title: "Microphone on", description: "Listening enabled." });
      } catch (err) {
        console.error("STT connect error:", err);
        toast({
          title: "Microphone error",
          description:
            err instanceof Error
              ? err.message
              : "Could not start speech recognition. Please try again.",
          variant: "destructive",
        });
      }
    }
  }, [
    sttMode,
    isAvatarReady,
    isConnected,
    primeMicrophoneInUserGesture,
    speechRecognition,
    startRecording,
    stopRecording,
    processTranscript,
  ]);

  const handleShare = async () => {
    if (isSharing) {
      // Stop sharing
      if (screenCaptureIntervalRef.current) {
        clearInterval(screenCaptureIntervalRef.current);
        screenCaptureIntervalRef.current = null;
      }
      stopScreenShare();
      toast({
        title: "Screen sharing stopped",
        description: `${selectedTeacher?.name || "Your teacher"} can no longer see your screen.`,
      });
    } else {
      try {
        await startScreenShare();
        toast({
          title: "Screen sharing started",
          description: `${selectedTeacher?.name || "Your teacher"} can now see your screen. Just ask about what's on screen!`,
        });
      } catch (error) {
        toast({
          title: "Screen sharing failed",
          description: "Could not start screen sharing. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  // Function to capture and send screen to AI
  const handleCaptureScreen = useCallback(async () => {
    if (!isSharing) {
      toast({
        title: "No screen shared",
        description: `Start screen sharing first to let ${selectedTeacher?.name || "your teacher"} see your screen.`,
        variant: "destructive",
      });
      return;
    }

    const screenshot = await captureScreenshot();
    if (screenshot) {
      sendImage(
        screenshot,
        "image/jpeg",
        "Look at my screen and help me with what you see. If there's a problem or question visible, help me solve it.",
      );
      toast({
        title: "Screen captured",
        description: `${selectedTeacher?.name || "Your teacher"} is analyzing your screen...`,
      });
    }
  }, [isSharing, captureScreenshot, sendImage]);

  // Handle file upload
  const handleFileProcessed = useCallback(
    (file: {
      name: string;
      type: string;
      content?: string;
      base64?: string;
    }) => {
      if (file.type.startsWith("image/") && file.base64) {
        sendImage(
          file.base64,
          file.type,
          `I've uploaded an image called "${file.name}". Please analyze it and help me with any questions.`,
        );
        toast({
          title: "Image uploaded",
          description: `${selectedTeacher?.name || "Your teacher"} is analyzing ${file.name}...`,
        });
      } else if (file.content) {
        sendTextContent(file.content, file.name);
        toast({
          title: "File uploaded",
          description: `${selectedTeacher?.name || "Your teacher"} is reading ${file.name}...`,
        });
      } else if (file.base64) {
        // PDF - tell user it's uploaded but we can describe what kind of help they need
        sendTextContent(
          `[PDF file uploaded: ${file.name}] Please ask me about what you need help with from this document.`,
          file.name,
        );
        toast({
          title: "PDF uploaded",
          description: `Ask ${selectedTeacher?.name || "your teacher"} about the contents of your PDF.`,
        });
      }
      setShowFileUpload(false);
    },
    [sendImage, sendTextContent],
  );

  const handleToggleCall = useCallback(() => {
    if (isCallActive) {
      const mr = serverRecorderRef.current;
      if (mr && mr.state === "recording") {
        mr.onstop = null;
        mr.stop();
      }
      serverStreamRef.current?.getTracks().forEach((t) => t.stop());
      serverRecorderRef.current = null;
      serverStreamRef.current = null;
      serverChunksRef.current = [];
      if (speechRecognition.isConnected) speechRecognition.disconnect();
      setSttMode("browser");
      disconnect();
      setIsAvatarReady(false);
      setAvatarFailed(false);
      setRecordingTime(0);
      setIsMicOn(false);
      hasGreetedForSessionRef.current = false;
      toast({
        title: "Call ended",
        description: "You have ended the conversation.",
      });
    } else {
      connect();
      toast({
        title: "Calling...",
        description: "Connecting to your teacher.",
      });
    }
  }, [isCallActive, speechRecognition, disconnect, connect]);

  const handleGoBack = () => {
    if (isCallActive) disconnect();
    setIsAvatarReady(false);
    setAvatarFailed(false);
    setRecordingTime(0);
    hasGreetedForSessionRef.current = false;
    setSelectedTeacher(null);
  };

  const handleToggleBSL = useCallback(() => {
    if (!isConnected) {
      toast({
        title: "Not connected",
        description: "Please wait for the connection to be established.",
        variant: "destructive",
      });
      return;
    }

    // Avoid side-effects inside setState updater (prevents React warnings).
    bslTogglePendingRef.current = true;
    setIsBSLLoading(true);
    setIsBSLEnabled((prev) => !prev);
  }, [isConnected]);

  // Perform BSL toggle side-effects after state update
  useEffect(() => {
    if (!bslTogglePendingRef.current) return;
    bslTogglePendingRef.current = false;

    sendBSLModeChange(isBSLEnabled);

    toast({
      title: isBSLEnabled ? "BSL Mode Enabled" : "BSL Mode Disabled",
      description: isBSLEnabled
        ? "The teacher will respond with short, clear sentences for better sign output."
        : "Switched back to voice-only mode.",
    });

    setIsBSLLoading(false);
  }, [isBSLEnabled, sendBSLModeChange]);

  // Auto-capture screen every 15 seconds while sharing
  useEffect(() => {
    if (!isSharing || !isConnected) return;

    // Capture immediately when sharing starts
    handleCaptureScreen();

    const interval = window.setInterval(() => {
      handleCaptureScreen();
    }, 15000);

    return () => clearInterval(interval);
  }, [isSharing, isConnected, handleCaptureScreen]);

  // Global keyboard shortcut: Ctrl+Shift+S / Cmd+Shift+S for instant capture
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === "s"
      ) {
        e.preventDefault();
        if (isSharing) {
          handleCaptureScreen();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isSharing, handleCaptureScreen]);

  // Update BSL response text continuously during streaming.
  // - When a NEW message ID appears, reset and start signing from beginning.
  // - When the same message grows (streaming), update text so BSLPanel can extend signs.
  useEffect(() => {
    if (!isBSLEnabled) return;

    const lastAssistant = [...messages]
      .reverse()
      .find((m) => m.role === "assistant");
    if (!lastAssistant) return;

    const isNewMessage =
      lastBSLAssistantMessageIdRef.current !== lastAssistant.id;

    if (isNewMessage) {
      // New message started - reset tracking and start fresh
      lastBSLAssistantMessageIdRef.current = lastAssistant.id;
      lastBSLContentLengthRef.current = lastAssistant.content.length;
      setBslResponseText(lastAssistant.content);
    } else {
      // Same message - only update if content has grown (streaming)
      const currentLength = lastAssistant.content.length;
      if (currentLength > lastBSLContentLengthRef.current) {
        lastBSLContentLengthRef.current = currentLength;
        setBslResponseText(lastAssistant.content);
      }
    }
  }, [messages, isBSLEnabled]);

  // Handle BSL input from camera (sign language to text) — use plain text path
  const handleBSLInput = useCallback(
    (text: string) => {
      if (!isConnected || !text.trim()) return;
      sendPlainText(text);
      toast({
        title: "BSL Input Sent",
        description: `Sent: "${text}"`,
      });
    },
    [isConnected, sendPlainText],
  );

  // Handle BSL close from overlay
  const handleBSLClose = useCallback(() => {
    setIsBSLEnabled(false);
    sendBSLModeChange(false);
    toast({
      title: "BSL Mode Disabled",
      description: "Switched back to voice-only mode.",
    });
  }, [sendBSLModeChange]);

  // Send emotion context to the AI when a notable emotion is detected
  useEffect(() => {
    if (!isConnected || !studentEmotion) return;
    // Only send when the emotion changes and is not neutral
    if (studentEmotion === lastEmotionSentRef.current) return;
    if (studentEmotion === "neutral") {
      lastEmotionSentRef.current = studentEmotion;
      return;
    }
    lastEmotionSentRef.current = studentEmotion;

    const emotionMessages: Record<string, string> = {
      sad: "[System: The student appears to be feeling sad. Please gently check in on them and offer encouragement.]",
      angry:
        "[System: The student appears frustrated or angry. Please be patient and offer to help with what's troubling them.]",
      fear: "[System: The student appears anxious or fearful. Please reassure them and make the environment feel safe.]",
      happy:
        "[System: The student appears happy! Keep up the positive energy.]",
      surprise:
        "[System: The student appears surprised. Check if they need clarification on something.]",
      disgust:
        "[System: The student appears uncomfortable. Please check if everything is okay.]",
    };

    const msg = emotionMessages[studentEmotion];
    if (msg) {
      sendPlainText(msg);
    }
  }, [studentEmotion, isConnected, sendPlainText]);

  // Handle text message from TranscriptPanel — use plain text path (not file upload)
  const handleSendText = useCallback(
    (text: string) => {
      if (!isConnected || !text.trim()) return;
      sendPlainText(text);
    },
    [isConnected, sendPlainText],
  );

  // Track new messages to increment unread count when chat is closed
  useEffect(() => {
    if (messages.length > prevMessageCountRef.current) {
      if (!isChatOpen) {
        setUnreadCount(
          (c) => c + (messages.length - prevMessageCountRef.current),
        );
      }
      prevMessageCountRef.current = messages.length;
    }
  }, [messages.length, isChatOpen]);

  const handleToggleChat = useCallback(() => {
    setIsChatOpen((prev) => {
      if (!prev) setUnreadCount(0); // clear badge when opening
      return !prev;
    });
  }, []);

  // Show teacher selection if no teacher chosen yet
  if (!selectedTeacher) {
    return (
      <TeacherSelect
        onSelect={setSelectedTeacher}
        onMicUserGesture={primeMicrophoneInUserGesture}
      />
    );
  }

  return (
    <div className="h-full bg-background flex flex-col overflow-hidden">
      {/* Go Back button */}
      <button
        onClick={handleGoBack}
        className="fixed top-4 left-4 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card text-muted-foreground hover:text-foreground text-sm font-medium shadow-md hover:shadow-lg transition-all"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        Change Teacher
      </button>

      {/* Main content area */}
      <div className="flex-1 px-3 pt-1 pb-2 lg:p-6 overflow-hidden">
        {/* ── Desktop layout: 3-column grid ── */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 h-full w-full mx-auto overflow-hidden">
          <div className="h-full min-h-0 overflow-hidden lg:col-span-4">
            <AvatarPanel
              faceId={selectedTeacher.faceId}
              teacherName={selectedTeacher.name}
              status={status}
              isRecording={isRecording}
              onMicPress={handleMicPress}
              onMicRelease={handleMicRelease}
              audioLevel={audioLevel}
              isConnected={isCallActive}
              isReconnecting={isReconnecting}
              onSimliReady={handleSimliReady}
              onAvatarFailed={handleAvatarFailed}
            />
          </div>
          <div className="h-full min-h-0 overflow-hidden lg:col-span-4">
            <VideoPanel
              userName="Subhan Asif"
              isSpeaking={isRecording}
              isMuted={!isMicOn}
              isCameraOn={isCameraOn}
              onBSLInput={handleBSLInput}
              teacherName={selectedTeacher.name}
              isBSLEnabled={isBSLEnabled}
              bslText={bslResponseText}
              bslSettings={bslSettings}
              onBSLSettingsChange={setBslSettings}
              onBSLClose={handleBSLClose}
              onEmotionChange={(emotion) => setStudentEmotion(emotion)}
            />
          </div>
          <div className="h-full min-h-0 overflow-hidden lg:col-span-4">
            <TranscriptPanel
              messages={messages}
              partialTranscript={partialTranscript}
              isProcessing={isProcessing}
              teacherName={selectedTeacher?.name}
              teacherAvatar={selectedTeacher?.avatar}
              onUploadClick={() => setShowFileUpload(true)}
              onShowWhiteboard={openWhiteboard}
              onSendText={handleSendText}
            />
          </div>
        </div>

        {/* ── Mobile layout: Avatar on top, Video below ── */}
        <div className="flex lg:hidden flex-col gap-3 h-full overflow-hidden">
          {/* Avatar panel — rounded card */}
          <div className="flex-[55] min-h-0 rounded-2xl overflow-hidden shadow-md">
            <AvatarPanel
              faceId={selectedTeacher.faceId}
              teacherName={selectedTeacher.name}
              status={status}
              isRecording={isRecording}
              onMicPress={handleMicPress}
              onMicRelease={handleMicRelease}
              audioLevel={audioLevel}
              isConnected={isCallActive}
              isReconnecting={isReconnecting}
              onSimliReady={handleSimliReady}
              onAvatarFailed={handleAvatarFailed}
            />
          </div>
          {/* Video panel — rounded card */}
          <div className="flex-[45] min-h-0 rounded-2xl overflow-hidden shadow-md">
            <VideoPanel
              userName="Subhan Asif"
              isSpeaking={isRecording}
              isMuted={!isMicOn}
              isCameraOn={isCameraOn}
              onBSLInput={handleBSLInput}
              teacherName={selectedTeacher.name}
              isBSLEnabled={isBSLEnabled}
              bslText={bslResponseText}
              bslSettings={bslSettings}
              onBSLSettingsChange={setBslSettings}
              onBSLClose={handleBSLClose}
              onEmotionChange={(emotion) => setStudentEmotion(emotion)}
            />
          </div>
        </div>
      </div>

      {/* ── Mobile Chat Drawer ── */}
      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-[9999] transition-transform duration-300 ease-in-out ${
          isChatOpen ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ top: "15%" }}
      >
        {/* Backdrop tap-to-close */}
        {isChatOpen && (
          <div
            className="absolute inset-0 -top-screen"
            style={{ top: "-100vh" }}
            onClick={handleToggleChat}
          />
        )}
        <div className="relative bg-card rounded-t-2xl shadow-2xl flex flex-col h-full pt-2">
          {/* Drag handle */}
          <div className="w-10 h-1 bg-muted rounded-full mx-auto mb-2" />
          {/* Header */}
          <div className="flex items-center justify-between px-4 pb-2 border-b border-border">
            <span className="font-semibold text-sm">
              Chat with {selectedTeacher.name}
            </span>
            <button
              onClick={handleToggleChat}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-muted-foreground"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          {/* Transcript panel fills remaining space */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <TranscriptPanel
              messages={messages}
              partialTranscript={partialTranscript}
              isProcessing={isProcessing}
              teacherName={selectedTeacher?.name}
              teacherAvatar={selectedTeacher?.avatar}
              onUploadClick={() => {
                handleToggleChat();
                setShowFileUpload(true);
              }}
              onShowWhiteboard={(content) => {
                handleToggleChat();
                openWhiteboard();
                void content;
              }}
              onSendText={handleSendText}
            />
          </div>
        </div>
      </div>

      {/* File Upload Modal */}
      {showFileUpload && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[10001]"
          onClick={() => setShowFileUpload(false)}
        >
          <div
            className="bg-card p-6 rounded-2xl shadow-xl max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Upload a File</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Upload images, PDFs, or text files for{" "}
              {selectedTeacher?.name || "your teacher"} to analyze.
            </p>
            <FileUpload
              onFileProcessed={handleFileProcessed}
              disabled={!isConnected}
            />
            <button
              onClick={() => setShowFileUpload(false)}
              className="mt-4 w-full py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Whiteboard Modal */}
      <WhiteboardModal
        open={showWhiteboard}
        onOpenChange={handleWhiteboardOpenChange}
        content={whiteboardContent}
      />

      {/* Control Bar */}
      <ControlBar
        isCameraOn={isCameraOn}
        isMicOn={isMicOn}
        isRecording={isRecording}
        isCallActive={isCallActive}
        isScreenSharing={isSharing}
        isBSLEnabled={isBSLEnabled}
        isBSLLoading={isBSLLoading}
        recordingTime={recordingTime}
        onToggleCamera={handleToggleCamera}
        onToggleMic={handleToggleMic}
        onShare={handleShare}
        onCaptureScreen={handleCaptureScreen}
        onToggleCall={handleToggleCall}
        onToggleBSL={handleToggleBSL}
        onToggleChat={handleToggleChat}
        isChatOpen={isChatOpen}
        unreadCount={unreadCount}
      />

      {/* Screen sharing indicator */}
      {isSharing && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
          <div className="px-4 py-2 bg-destructive/90 text-destructive-foreground rounded-full text-sm font-medium flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 rounded-full bg-white" />
            Screen sharing active — auto-capturing every 15s (⌘/Ctrl+Shift+S for
            instant)
          </div>
        </div>
      )}

      {/* Connection status */}
      <div className="fixed bottom-24 left-6">
        <div
          className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 ${
            isReconnecting
              ? "bg-yellow-500/20 text-yellow-600"
              : isConnected
                ? "bg-status-speaking/20 text-status-speaking"
                : "bg-muted text-muted-foreground"
          }`}
        >
          <div
            className={`w-2 h-2 rounded-full ${
              isReconnecting
                ? "bg-yellow-500 animate-pulse"
                : isConnected
                  ? "bg-status-speaking"
                  : "bg-muted-foreground"
            }`}
          />
          {isReconnecting
            ? "Reconnecting..."
            : isConnected
              ? "Connected"
              : isConnecting
                ? "Connecting..."
                : "Connecting..."}
        </div>
      </div>

      {/* Microphone prompt - shown when avatar is ready but not recording */}
      {isConnected && isAvatarReady && !isRecording && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-pulse">
          <div className="px-4 py-2 bg-primary/90 text-primary-foreground rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" x2="12" y1="19" y2="22" />
            </svg>
            {sttMode === "server"
              ? "Tap the mic to record, tap again to send"
              : "Click the microphone to start talking"}
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
