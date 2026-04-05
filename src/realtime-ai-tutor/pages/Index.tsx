import { useState, useEffect, useCallback, useRef } from "react";
import AvatarPanel from "@rai/components/AvatarPanel";
import VideoPanel from "@rai/components/VideoPanel";
import { type Emotion } from "@rai/hooks/useEmotionDetection";
import TranscriptPanel from "@rai/components/TranscriptPanel";
import ControlBar from "@rai/components/ControlBar";
import FileUpload from "@rai/components/FileUpload";
import WhiteboardModal from "@rai/components/WhiteboardModal";
import TeacherSelect from "@rai/components/TeacherSelect";
import { type BSLSettingsState } from "@rai/components/BSLSettings";
import { type Teacher } from "@rai/lib/teachers";

import { useRealtimeChat } from "@rai/hooks/useRealtimeChat";
import { useBrowserSpeechRecognition } from "@rai/hooks/useBrowserSpeechRecognition";
import { useScreenShare } from "@rai/hooks/useScreenShare";
import { toast } from "@rai/hooks/use-toast";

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
  } = useRealtimeChat(selectedTeacher?.openaiVoice, selectedTeacher?.systemPrompt, selectedTeacher?.elevenLabsVoiceId);

  const isSpeakingRef = useRef(false);
  useEffect(() => { isSpeakingRef.current = isSpeaking; }, [isSpeaking]);

  const speechRecognition = useBrowserSpeechRecognition({
    onPartialTranscript: (data) => {
      // Ignore transcripts while avatar is speaking (prevents feedback loop)
      if (isSpeakingRef.current) return;
      setPartialTranscript(data.text);
    },
    onCommittedTranscript: (data) => {
      // Ignore transcripts while avatar is speaking (prevents feedback loop)
      if (isSpeakingRef.current) return;
      if (data.text?.trim()) {
        setPartialTranscript("");
        processTranscript(data.text);
      }
    },
  });

  const {
    isSharing,
    startScreenShare,
    stopScreenShare,
    captureScreenshot,
  } = useScreenShare();

  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [isAvatarReady, setIsAvatarReady] = useState(false);
  const [isBSLEnabled, setIsBSLEnabled] = useState(false);
  const [isBSLLoading, setIsBSLLoading] = useState(false);
  const [bslResponseText, setBslResponseText] = useState('');
  const [bslSettings, setBslSettings] = useState<BSLSettingsState>({
    speed: 1,
    position: 'bottom-left',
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
  const isCallActive = isConnecting || isConnected;

  // Only close when the dialog requests to close.
  // (Radix may call onOpenChange(true) in controlled mode in some cases;
  // we must not immediately close on open.)
  const handleWhiteboardOpenChange = useCallback(
    (open: boolean) => {
      if (!open) closeWhiteboard();
    },
    [closeWhiteboard]
  );

  // Auto-connect after teacher is selected
  useEffect(() => {
    if (!selectedTeacher) return;
    hasShownConnectedToastRef.current = false;
    hasGreetedForSessionRef.current = false;
    setIsAvatarReady(false);
    setAvatarFailed(false);
    setRecordingTime(0);
    connect();
    return () => disconnect();
  }, [connect, disconnect, selectedTeacher]);

  // Prompt user to click microphone after connection is established
  useEffect(() => {
    if (isConnected && !isRecording && !hasShownConnectedToastRef.current) {
      hasShownConnectedToastRef.current = true;
      toast({
        title: "Connected!",
        description: `Click the microphone button to start talking to ${selectedTeacher?.name || 'your teacher'}.`,
      });
    }
  }, [isConnected, isRecording, selectedTeacher?.name]);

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
    [setSimliAudioHandler]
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
    if (isAvatarReady && isConnected && !hasGreetedForSessionRef.current && selectedTeacher) {
      hasGreetedForSessionRef.current = true;
      sendGreeting(selectedTeacher.greeting);
      toast({
        title: "Avatar Ready",
        description: "Your teacher is ready for conversation.",
      });
    }
  }, [isAvatarReady, isConnected, sendGreeting]);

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

    if (speechRecognition.isConnected) {
      speechRecognition.disconnect();
      stopRecording();
      setIsMicOn(false);
      toast({ title: "Microphone off", description: "Listening paused." });
    } else {
      try {
        if (!speechRecognition.isSupported) {
          throw new Error("Speech recognition is not supported in this browser.");
        }

        await speechRecognition.connect();
        startRecording();
        setIsMicOn(true);
        toast({ title: "Microphone on", description: "Listening enabled." });
      } catch (err) {
        console.error("STT connect error:", err);
        toast({
          title: "Microphone error",
          description: err instanceof Error ? err.message : "Could not start speech recognition. Please try again.",
          variant: "destructive",
        });
      }
    }
  }, [isAvatarReady, isConnected, speechRecognition, startRecording, stopRecording]);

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
        description: `${selectedTeacher?.name || 'Your teacher'} can no longer see your screen.`,
      });
    } else {
      try {
        await startScreenShare();
        toast({
          title: "Screen sharing started",
          description: `${selectedTeacher?.name || 'Your teacher'} can now see your screen. Just ask about what's on screen!`,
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
        description: `Start screen sharing first to let ${selectedTeacher?.name || 'your teacher'} see your screen.`,
        variant: "destructive",
      });
      return;
    }

    const screenshot = await captureScreenshot();
    if (screenshot) {
      sendImage(screenshot, "image/jpeg", "Look at my screen and help me with what you see. If there's a problem or question visible, help me solve it.");
      toast({
        title: "Screen captured",
        description: `${selectedTeacher?.name || 'Your teacher'} is analyzing your screen...`,
      });
    }
  }, [isSharing, captureScreenshot, sendImage]);

  // Handle file upload
  const handleFileProcessed = useCallback((file: { name: string; type: string; content?: string; base64?: string }) => {
    if (file.type.startsWith("image/") && file.base64) {
      sendImage(file.base64, file.type, `I've uploaded an image called "${file.name}". Please analyze it and help me with any questions.`);
      toast({
        title: "Image uploaded",
        description: `${selectedTeacher?.name || 'Your teacher'} is analyzing ${file.name}...`,
      });
    } else if (file.content) {
      sendTextContent(file.content, file.name);
      toast({
        title: "File uploaded",
        description: `${selectedTeacher?.name || 'Your teacher'} is reading ${file.name}...`,
      });
    } else if (file.base64) {
      // PDF - tell user it's uploaded but we can describe what kind of help they need
      sendTextContent(`[PDF file uploaded: ${file.name}] Please ask me about what you need help with from this document.`, file.name);
      toast({
        title: "PDF uploaded",
        description: `Ask ${selectedTeacher?.name || 'your teacher'} about the contents of your PDF.`,
      });
    }
    setShowFileUpload(false);
  }, [sendImage, sendTextContent]);

  const handleToggleCall = useCallback(() => {
    if (isCallActive) {
      if (speechRecognition.isConnected) speechRecognition.disconnect();
      disconnect();
      setIsAvatarReady(false);
      setAvatarFailed(false);
      setRecordingTime(0);
      setIsMicOn(true);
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
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (isSharing) {
          handleCaptureScreen();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isSharing, handleCaptureScreen]);

  // Update BSL response text continuously during streaming.
  // - When a NEW message ID appears, reset and start signing from beginning.
  // - When the same message grows (streaming), update text so BSLPanel can extend signs.
  useEffect(() => {
    if (!isBSLEnabled) return;

    const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
    if (!lastAssistant) return;

    const isNewMessage = lastBSLAssistantMessageIdRef.current !== lastAssistant.id;
    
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
  const handleBSLInput = useCallback((text: string) => {
    if (!isConnected || !text.trim()) return;
    sendPlainText(text);
    toast({
      title: "BSL Input Sent",
      description: `Sent: "${text}"`,
    });
  }, [isConnected, sendPlainText]);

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
      angry: "[System: The student appears frustrated or angry. Please be patient and offer to help with what's troubling them.]",
      fear: "[System: The student appears anxious or fearful. Please reassure them and make the environment feel safe.]",
      happy: "[System: The student appears happy! Keep up the positive energy.]",
      surprise: "[System: The student appears surprised. Check if they need clarification on something.]",
      disgust: "[System: The student appears uncomfortable. Please check if everything is okay.]",
    };

    const msg = emotionMessages[studentEmotion];
    if (msg) {
      sendPlainText(msg);
    }
  }, [studentEmotion, isConnected, sendPlainText]);

  // Handle text message from TranscriptPanel — use plain text path (not file upload)
  const handleSendText = useCallback((text: string) => {
    if (!isConnected || !text.trim()) return;
    sendPlainText(text);
  }, [isConnected, sendPlainText]);

  // Show teacher selection if no teacher chosen yet
  if (!selectedTeacher) {
    return <TeacherSelect onSelect={setSelectedTeacher} />;
  }

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Go Back button */}
      <button
        onClick={handleGoBack}
        className="fixed top-4 left-4 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card text-muted-foreground hover:text-foreground text-sm font-medium shadow-md hover:shadow-lg transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        Change Teacher
      </button>
      {/* Main content area */}
      <div className="flex-1 p-4 lg:p-6 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 h-full max-w-[1800px] mx-auto overflow-hidden">
          {/* Avatar Panel - Left */}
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

          {/* Video Panel - Center */}
          <div className="h-full min-h-0 overflow-hidden lg:col-span-4">
            <VideoPanel
              userName="Jack Jackson"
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

          {/* Transcript Panel */}
          <div className="h-full min-h-0 overflow-hidden lg:col-span-4">
            <TranscriptPanel
              messages={messages}
              partialTranscript={partialTranscript}
              isProcessing={isProcessing}
              teacherName={selectedTeacher?.name}
              onUploadClick={() => setShowFileUpload(true)}
              onShowWhiteboard={openWhiteboard}
              onSendText={handleSendText}
            />
          </div>
        </div>
      </div>

      {/* File Upload Modal */}
      {showFileUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowFileUpload(false)}>
          <div className="bg-card p-6 rounded-2xl shadow-xl max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold mb-4">Upload a File</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Upload images, PDFs, or text files for {selectedTeacher?.name || 'your teacher'} to analyze.
            </p>
            <FileUpload onFileProcessed={handleFileProcessed} disabled={!isConnected} />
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
      />

      {/* Screen sharing indicator */}
      {isSharing && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
          <div className="px-4 py-2 bg-destructive/90 text-destructive-foreground rounded-full text-sm font-medium flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 rounded-full bg-white" />
            Screen sharing active — auto-capturing every 15s (⌘/Ctrl+Shift+S for instant)
          </div>
        </div>
      )}

      {/* Connection status */}
      <div className="fixed bottom-24 left-6">
        <div className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 ${
          isReconnecting
            ? "bg-yellow-500/20 text-yellow-600"
            : isConnected 
              ? "bg-status-speaking/20 text-status-speaking" 
              : "bg-muted text-muted-foreground"
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            isReconnecting 
              ? "bg-yellow-500 animate-pulse" 
              : isConnected 
                ? "bg-status-speaking" 
                : "bg-muted-foreground"
          }`} />
          {isReconnecting ? "Reconnecting..." : isConnected ? "Connected" : isConnecting ? "Connecting..." : "Connecting..."}
        </div>
      </div>

      {/* Microphone prompt - shown when avatar is ready but not recording */}
      {isConnected && isAvatarReady && !isRecording && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-pulse">
          <div className="px-4 py-2 bg-primary/90 text-primary-foreground rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" x2="12" y1="19" y2="22"/>
            </svg>
            Click the microphone to start talking
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;