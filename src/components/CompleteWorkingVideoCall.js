import React, { useEffect, useRef, useState } from "react";
import { BACKEND_URL } from "../services/api";
import PageLayout from "@/app-layout/PageLayout";
import { AIAvatarOverlay } from "./ai-avatar/AIAvatarOverlay";


const CompleteWorkingVideoCall = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [status, setStatus] = useState("Ready");
  const [error, setError] = useState("");
  const [isStarting, setIsStarting] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "system",
      text: "Welcome to your tutoring session!",
      timestamp: new Date(),
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawingColor, setDrawingColor] = useState("#10b981");
  const [isRecording, setIsRecording] = useState(false);
  const [sessionId, setSessionId] = useState(null);

  // GDPR Recording Consent - MANDATORY for EU compliance
  const [showGDPRConsent, setShowGDPRConsent] = useState(false);
  const [gdprConsentGiven, setGdprConsentGiven] = useState(false);
  const [recordingDeclined, setRecordingDeclined] = useState(false);

  // Reset GDPR consent when component loads to ensure popup appears every time
  useEffect(() => {
    setGdprConsentGiven(false);
    setRecordingDeclined(false);
    setShowGDPRConsent(false);
    console.log("🔒 GDPR consent reset on component load");
  }, []);

  // 🤖 AI Integration for Real-time Assistance
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [aiMessages, setAIMessages] = useState([]);
  const [aiInput, setAIInput] = useState("");
  const [aiLoading, setAILoading] = useState(false);
  const [aiSessionId, setAISessionId] = useState(null);
  const [showAIAvatar, setShowAIAvatar] = useState(false);


  // 📧 Notification System for Video Calls
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [notificationRecipient, setNotificationRecipient] = useState("");
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationSending, setNotificationSending] = useState(false);

  // Send notification to tutor or student
  const sendNotification = async (type, recipient, message) => {
    setNotificationSending(true);
    try {
      const response = await fetch(
        `${BACKEND_URL}/video-call/send-notification`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            session_id: sessionId,
            notification_type: type,
            recipient: recipient,
            message: message,
            sender_role: "student", // This would be dynamic based on user role
            timestamp: new Date().toISOString(),
          }),
        }
      );

      if (response.ok) {
        const result = await response.json();
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            sender: "system",
            text: `✅ Notification sent to ${recipient}`,
            timestamp: new Date(),
          },
        ]);
        setNotificationMessage("");
        setNotificationRecipient("");
        setShowNotificationPanel(false);
      } else {
        throw new Error("Failed to send notification");
      }
    } catch (error) {
      console.error("Notification error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "system",
          text: `❌ Failed to send notification: ${error.message}`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setNotificationSending(false);
    }
  };

  // Get session from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionIdFromUrl = urlParams.get("sessionId");
    if (sessionIdFromUrl) {
      setSessionId(sessionIdFromUrl);
    }
  }, []);

  // Audio announcement with improved reliability
  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      // Clear any existing speech
      speechSynthesis.cancel();

      // Wait a bit to ensure the cancellation takes effect
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        utterance.lang = "en-US";

        // Add event listeners for debugging
        utterance.onstart = () => {
          console.log("🔊 Speech started:", text);
        };

        utterance.onend = () => {
          console.log("🔊 Speech ended");
        };

        utterance.onerror = (event) => {
          console.error("🔊 Speech error:", event.error);
        };

        // Ensure speech synthesis is ready
        if (speechSynthesis.speaking) {
          speechSynthesis.cancel();
        }

        speechSynthesis.speak(utterance);
      }, 100);
    } else {
      console.warn("Speech synthesis not supported");
    }
  };

  // Play connection sound
  const playConnectionSound = () => {
    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.5
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  // Generate Agora token for video calling
  const generateAgoraToken = async (
    channelName,
    uid = 0,
    role = "publisher"
  ) => {
    try {
      const response = await fetch(`${BACKEND_URL}/agora/token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({
          channel_name: channelName,
          uid: uid,
          role: role,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          return {
            token: data.token,
            appId: data.appId,
            channelName: data.channelName,
            uid: data.uid,
            expiry: data.expiry,
          };
        } else {
          throw new Error(data.message || "Failed to generate Agora token");
        }
      } else {
        throw new Error("Token generation service unavailable");
      }
    } catch (error) {
      console.error("Agora token generation error:", error);
      throw error;
    }
  };

  // Load session information
  const loadSessionInfo = async () => {
    if (!sessionId) return null;

    try {
      const response = await fetch(`${BACKEND_URL}/sessions/${sessionId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });

      if (response.ok) {
        const sessionData = await response.json();
        return sessionData;
      }
    } catch (error) {
      console.error("Failed to load session info:", error);
    }
    return null;
  };

  const startVideo = async () => {
    try {
      setIsStarting(true);
      setStatus("🎥 Connecting to your session...");
      setError("");

      console.log(
        "🎥 StartVideo called - GDPR consent status:",
        gdprConsentGiven
      );

      // Check if GDPR consent is already given
      if (gdprConsentGiven) {
        // Skip GDPR and start video directly
        console.log("📋 GDPR consent already given, starting video directly");
        await startVideoAfterConsent();
      } else {
        // GDPR Consent MUST come first - MANDATORY for EU compliance
        console.log("📋 Showing GDPR consent modal");
        setShowGDPRConsent(true);
        speakText(
          "Before we start, we need your consent to record this tutoring session for quality and training purposes."
        );
      }
    } catch (error) {
      console.error("Error starting video:", error);
      setError(error.message);
      setStatus("Failed to start video");
      speakText(
        "Error starting video connection. Please check your camera and microphone permissions."
      );
    }
  };

  // New function to start video after consent
  const startVideoAfterConsent = async () => {
    try {
      setStatus("Starting video with recording consent...");
      speakText(
        "Thank you for your consent. Starting your tutoring session with recording enabled for quality and training purposes."
      );

      // Load session information
      const sessionInfo = await loadSessionInfo();

      // Generate Agora token for the session
      const channelName = sessionId || `channel_${Date.now()}`;
      console.log("🎥 Generating Agora token for channel:", channelName);

      try {
        const agoraToken = await generateAgoraToken(
          channelName,
          0,
          "publisher"
        );
        console.log("✅ Agora token generated successfully:", {
          appId: agoraToken.appId,
          channelName: agoraToken.channelName,
          uid: agoraToken.uid,
          expiry: agoraToken.expiry,
        });

        // Store token for later use
        sessionStorage.setItem("agoraToken", JSON.stringify(agoraToken));
        setStatus("✅ Video service ready - Connecting...");
      } catch (tokenError) {
        console.error("❌ Failed to generate Agora token:", tokenError);
        setStatus("⚠️ Video service setup failed - Using fallback mode");
        // Continue with local video only
      }

      setIsRecording(true);

      console.log("🎥 Requesting camera and microphone access...");
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280, min: 640 },
          height: { ideal: 720, min: 480 },
          facingMode: "user",
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
        },
      });

      console.log("✅ Media stream obtained:", mediaStream);
      console.log("📹 Video tracks:", mediaStream.getVideoTracks().length);
      console.log("🎤 Audio tracks:", mediaStream.getAudioTracks().length);

      setStatus(
        isRecording
          ? "🔴 Session connected - Recording for training and quality purposes"
          : "✅ Session connected successfully"
      );
      setStream(mediaStream);

      if (videoRef.current) {
        console.log("🎥 Setting video stream...", mediaStream);
        videoRef.current.srcObject = mediaStream;
        videoRef.current.muted = true;

        // Force video element properties
        videoRef.current.setAttribute("playsinline", true);
        videoRef.current.setAttribute("autoplay", true);

        try {
          await videoRef.current.play();
          console.log("✅ Video playing successfully");

          // Verify video is actually playing
          setTimeout(() => {
            if (videoRef.current && videoRef.current.readyState >= 2) {
              console.log("✅ Video stream is active and ready");
              setStatus(
                "🔴 Session connected - Recording for training and quality purposes"
              );
            } else {
              console.warn("⚠️ Video stream may not be displaying properly");
              setError(
                "Video may not be displaying - please refresh if needed"
              );
            }
          }, 1000);

          // Play connection sound
          playConnectionSound();

          // Session-specific audio announcements
          if (sessionInfo) {
            if (isRecording) {
              speakText(
                "Your tutoring session is connected and recording for training and quality purposes. Your tutor will join shortly."
              );
            } else {
              speakText(
                "Your tutoring session is connected. Your tutor will join shortly."
              );
            }
          } else {
            speakText("Video connected successfully.");
          }
        } catch (playError) {
          console.warn(
            "Autoplay failed, enabling controls and retrying...",
            playError
          );
          videoRef.current.controls = true;

          // Try to play again after a short delay
          setTimeout(() => {
            if (videoRef.current) {
              videoRef.current.play().catch((e) => {
                console.error("Video play retry failed:", e);
                setError("Video may need manual start - click the video area");
              });
            }
          }, 500);
        }
      } else {
        console.error("❌ Video ref not available");
        setError("Video element not ready - please try again");
      }

      // Add session message to chat
      const sessionMessage = sessionInfo
        ? `🎓 Your tutoring session is connected! Session ID: ${sessionId}. ${isRecording
          ? "This session is being recorded for training and quality purposes."
          : ""
        }`
        : `📹 Video call started. ${isRecording
          ? "This session is being recorded for training and quality purposes."
          : ""
        }`;

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "system",
          text: sessionMessage,
          timestamp: new Date(),
        },
      ]);
    } catch (err) {
      console.error("❌ Video failed:", err);
      setError(`Failed: ${err.message}`);
      setStatus("❌ Camera access failed");

      if (err.name === "NotAllowedError") {
        setError("Please allow camera and microphone access");
      }
    } finally {
      setIsStarting(false);
    }
  };

  // Handle GDPR consent acceptance
  const handleGDPRAccept = async () => {
    try {
      setGdprConsentGiven(true);
      setShowGDPRConsent(false);

      // Start video with consent
      await startVideoAfterConsent();
    } catch (error) {
      console.error("Error after GDPR consent:", error);
      setError(error.message);
      setStatus("Failed to start video");
      setIsStarting(false);
    }
  };

  // Handle GDPR consent decline
  const handleGDPRDecline = () => {
    setRecordingDeclined(true);
    setShowGDPRConsent(false);
    setStatus("Recording declined - Session will continue without recording");
    speakText(
      "Recording declined. Your tutoring session will continue without being recorded, but this may limit some quality features."
    );

    // Start video without recording
    startVideoWithoutRecording();
  };

  // Start video without recording (when consent declined)
  const startVideoWithoutRecording = async () => {
    try {
      console.log("🎥 Requesting camera and microphone access...");
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280, min: 640 },
          height: { ideal: 720, min: 480 },
          facingMode: "user",
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
        },
      });

      console.log("✅ Media stream obtained:", mediaStream);
      console.log("📹 Video tracks:", mediaStream.getVideoTracks().length);
      console.log("🎤 Audio tracks:", mediaStream.getAudioTracks().length);

      setStatus("✅ Session connected - No recording");
      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.muted = true;

        try {
          await videoRef.current.play();
          console.log("✅ Video playing successfully");

          // Play connection sound
          playConnectionSound();
          speakText(
            "Your tutoring session is now connected without recording."
          );
        } catch (playError) {
          console.warn("Autoplay failed, enabling controls");
          videoRef.current.controls = true;
        }
      }

      // Add session message to chat
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "system",
          text: "📹 Video call started without recording",
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error("Error starting video without recording:", error);
      setError(error.message);
      setStatus("Failed to start video");
      speakText(
        "Error starting video connection. Please check your camera and microphone permissions."
      );
    } finally {
      setIsStarting(false);
    }
  };

  const toggleAudio = () => {
    if (stream) {
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioOn(audioTrack.enabled);
        const message = audioTrack.enabled
          ? "Microphone turned on"
          : "Microphone muted";
        setStatus(message);
        speakText(message);
      }
    }
  };

  const toggleVideo = () => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoOn(videoTrack.enabled);
        const message = videoTrack.enabled
          ? "Camera turned on"
          : "Camera turned off";
        setStatus(message);
        speakText(message);
      }
    }
  };

  const stopVideo = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setStatus("📞 Call ended");
    setError("");
    setIsAudioOn(true);
    setIsVideoOn(true);
    setShowChat(false);
    setShowWhiteboard(false);
    setIsRecording(false);

    speakText("Video call ended. Thank you for using I Learn Tutors");

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "system",
        text: "📞 Video call ended. Thank you for using I Learn Tutors!",
        timestamp: new Date(),
      },
    ]);
  };

  const toggleChat = () => {
    setShowChat(!showChat);
    if (!showChat) {
      setShowWhiteboard(false);
    }
  };

  const toggleWhiteboard = () => {
    setShowWhiteboard(!showWhiteboard);
    if (!showWhiteboard) {
      setShowChat(false);
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageData = {
      id: Date.now(),
      sender: "student",
      text: newMessage,
      timestamp: new Date(),
      sessionId: sessionId,
    };

    setMessages((prev) => [...prev, messageData]);
    setNewMessage("");

    if (sessionId) {
      fetch(`${BACKEND_URL}/sessions/${sessionId}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(messageData),
      }).catch((err) => console.error("Failed to send message:", err));
    }
  };

  // Enhanced whiteboard drawing with improved mobile touch support
  const startDrawing = (e) => {
    if (!showWhiteboard || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();

    setIsDrawing(true);

    context.strokeStyle = drawingColor;
    context.lineWidth = 3;
    context.lineCap = "round";
    context.lineJoin = "round";

    let clientX, clientY;

    // Enhanced touch detection for mobile with improved handling
    if (e.type === "touchstart" || (e.touches && e.touches.length > 0)) {
      // Mobile touch event
      e.preventDefault(); // Prevent default behavior
      e.stopPropagation(); // Stop event propagation

      // Get touch coordinates
      const touch = e.touches ? e.touches[0] : e.changedTouches[0];
      clientX = touch.clientX;
      clientY = touch.clientY;

      console.log("Touch drawing started:", clientX, clientY); // Debug log
    } else if (e.clientX !== undefined && e.clientY !== undefined) {
      // Mouse event
      clientX = e.clientX;
      clientY = e.clientY;
      console.log("Mouse drawing started:", clientX, clientY); // Debug log
    } else {
      console.error("No valid coordinates found in event:", e);
      return;
    }

    // Calculate canvas-relative coordinates with improved scaling
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    console.log("Drawing at canvas coordinates:", x, y); // Debug log

    context.beginPath();
    context.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing || !showWhiteboard || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();

    let clientX, clientY;

    // Improved touch handling
    if (e.type === "touchmove" || (e.touches && e.touches.length > 0)) {
      e.preventDefault(); // Prevent default behavior
      e.stopPropagation(); // Stop event propagation

      // Get touch coordinates
      const touch = e.touches ? e.touches[0] : e.changedTouches[0];
      clientX = touch.clientX;
      clientY = touch.clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Calculate canvas-relative coordinates with improved scaling
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    context.strokeStyle = drawingColor;
    context.lineWidth = 3;
    context.lineTo(x, y);
    context.stroke();
  };

  const stopDrawing = (e) => {
    if (e && (e.type === "touchend" || e.type === "touchcancel")) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsDrawing(false);

    // End the current path
    if (canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      context.closePath();
    }
  };

  const clearWhiteboard = () => {
    if (canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      context.clearRect(
        0,
        0,
        canvasRef.current.width,
        canvasRef.current.height
      );
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // 🤖 AI Assistant Functions for Real-time Help
  const initializeAISession = async () => {
    try {
      console.log("🤖 Initializing AI session...");
      const response = await fetch(`${BACKEND_URL}/ai-sessions/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId: localStorage.getItem("userId") || "video-session-user",
          subject: "Video Session Support",
          sessionType: "real-time-video-assistance",
          videoSessionId: sessionId,
          startTime: new Date().toISOString(),
        }),
      });

      console.log("🤖 AI session response status:", response.status);

      if (response.ok) {
        const data = await response.json();
        console.log("🤖 AI session data:", data);

        if (data.session && data.session.id) {
          setAISessionId(data.session.id);
          setAIMessages([
            {
              id: 1,
              role: "assistant",
              content:
                "🤖 Hi! I'm your AI assistant. I can help you with any questions during this video session. Just ask me anything about your studies!",
              timestamp: new Date().toISOString(),
            },
          ]);
          return data.session.id;
        } else if (data.session_id) {
          // Alternative response format
          setAISessionId(data.session_id);
          setAIMessages([
            {
              id: 1,
              role: "assistant",
              content:
                "🤖 Hi! I'm your AI assistant. I can help you with any questions during this video session. Just ask me anything about your studies!",
              timestamp: new Date().toISOString(),
            },
          ]);
          return data.session_id;
        }
      } else {
        const errorText = await response.text();
        console.error("🤖 AI session init error:", response.status, errorText);
      }
    } catch (error) {
      console.error("🤖 Failed to initialize AI session:", error);
    }
    return null;
  };

  const sendAIMessage = async (e) => {
    if (e) {
      e.preventDefault();
    }

    if (!aiInput.trim()) return;

    let sessionToUse = aiSessionId;
    if (!sessionToUse) {
      sessionToUse = await initializeAISession();
    }

    if (!sessionToUse) {
      setAIMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "❌ Unable to initialize AI session. Please try refreshing the page.",
          timestamp: new Date().toISOString(),
        },
      ]);
      return;
    }

    const currentInput = aiInput; // Store the input before clearing
    const userMessage = {
      id: Date.now(),
      role: "user",
      content: currentInput,
      timestamp: new Date().toISOString(),
    };

    setAIMessages((prev) => [...prev, userMessage]);
    setAIInput("");
    setAILoading(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/ai-sessions/${sessionToUse}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: `[Video Session Context: Student is in a live video tutoring session ${sessionId ? `(Session ID: ${sessionId})` : ""
              }] ${currentInput}`,
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();

        if (data.success && data.message) {
          setAIMessages((prev) => [
            ...prev,
            {
              id: Date.now() + 1,
              role: "assistant",
              content: data.message,
              timestamp: new Date().toISOString(),
              model: data.model || "gpt-4o",
            },
          ]);
        } else if (data.message) {
          // Handle alternative response format
          setAIMessages((prev) => [
            ...prev,
            {
              id: Date.now() + 1,
              role: "assistant",
              content: data.message,
              timestamp: new Date().toISOString(),
            },
          ]);
        } else {
          setAIMessages((prev) => [
            ...prev,
            {
              id: Date.now() + 1,
              role: "assistant",
              content:
                "🤖 I received your message but there was an issue with the response format. Please try again.",
              timestamp: new Date().toISOString(),
            },
          ]);
        }
      } else {
        const errorText = await response.text();
        console.error("AI response error:", response.status, errorText);
        setAIMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: "assistant",
            content: `❌ Sorry, I encountered an error (${response.status}). Please try again.`,
            timestamp: new Date().toISOString(),
          },
        ]);
      }
    } catch (error) {
      console.error("Failed to send AI message:", error);
      setAIMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "❌ Sorry, I encountered a connection error. Please check your internet and try again.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setAILoading(false);
    }
  };

  const toggleAIAssistant = () => {
    setShowAIAssistant(!showAIAssistant);
    if (!showAIAssistant && !aiSessionId) {
      initializeAISession();
    }
  };

  return (
    <PageLayout title="I Learn Tutors - Video Call">
      {/* Status */}
      <div
        style={{
          backgroundColor: status.includes("❌")
            ? "#f8d7da"
            : status.includes("✅") || status.includes("🔴")
              ? "#d4edda"
              : "#fff3cd",
          border:
            "1px solid " +
            (status.includes("❌")
              ? "#f5c6cb"
              : status.includes("✅") || status.includes("🔴")
                ? "#c3e6cb"
                : "#ffeaa7"),
          padding: "12px",
          borderRadius: "8px",
          marginBottom: "20px",
          textAlign: "center",
          fontSize: "1rem",
          fontWeight: "600",
        }}
      >
        {isRecording && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: "#dc3545",
                borderRadius: "50%",
                marginRight: "8px",
                animation: "pulse 2s infinite",
              }}
            ></div>
            <span style={{ color: "#dc3545" }}>RECORDING ACTIVE</span>
          </div>
        )}
        {status}
        {error && (
          <div
            style={{ color: "#721c24", marginTop: "8px", fontSize: "0.9rem" }}
          >
            {error}
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        {/* Main Video Area */}
        <div
          style={{
            flex: showChat || showWhiteboard ? "1 1 65%" : "1 1 100%",
          }}
        >
          <div
            style={{
              backgroundColor: "#000",
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "20px",
              position: "relative",
              height: "450px",
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                backgroundColor: "#000",
              }}
            />

            {!stream && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  flexDirection: "column",
                  backgroundColor: "#000",
                }}
              >
                <img
                  src="/logo.png"
                  alt="I Learn Tutors"
                  style={{ height: "80px", marginBottom: "20px" }}
                  onError={(e) => {
                    e.target.src = "/ilearn-tutors-logo.png";
                    e.target.onerror = null;
                  }}
                />
                <div
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: "10px",
                    textAlign: "center",
                  }}
                >
                  Ready to start your tutoring session
                </div>
                <div
                  style={{
                    fontSize: "1rem",
                    opacity: 0.7,
                    textAlign: "center",
                  }}
                >
                  Click "Start Video Call" to begin
                </div>
              </div>
            )}

            {/* Audio/Video Status Indicators */}
            {stream && (
              <div
                style={{
                  position: "absolute",
                  top: "15px",
                  left: "15px",
                  display: "flex",
                  gap: "8px",
                  zIndex: 20,
                }}
              >
                <div
                  style={{
                    backgroundColor: isAudioOn ? "#28a745" : "#dc3545",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "15px",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                >
                  {isAudioOn ? "🔊 MIC" : "🔇 MUTED"}
                </div>
                <div
                  style={{
                    backgroundColor: isVideoOn ? "#28a745" : "#dc3545",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "15px",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                >
                  {isVideoOn ? "📹 CAM" : "📹 OFF"}
                </div>
              </div>
            )}

            {/* Recording Indicator */}
            {stream && isRecording && (
              <div
                style={{
                  position: "absolute",
                  top: "15px",
                  right: "15px",
                  backgroundColor: "rgba(220, 53, 69, 0.9)",
                  color: "white",
                  padding: "6px 12px",
                  borderRadius: "15px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    backgroundColor: "white",
                    borderRadius: "50%",
                    marginRight: "6px",
                    animation: "pulse 2s infinite",
                  }}
                ></div>
                REC
              </div>
            )}
          </div>

          {/* Main Controls */}
          {!stream ? (
            <div style={{ textAlign: "center", display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
              <button
                onClick={startVideo}
                disabled={isStarting}
                style={{
                  padding: "15px 30px",
                  fontSize: "18px",
                  backgroundColor: isStarting ? "#6c757d" : "#10b981",
                  color: "white",
                  border: "none",
                  borderRadius: "25px",
                  cursor: isStarting ? "not-allowed" : "pointer",
                  minWidth: "250px",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  if (!isStarting) e.target.style.backgroundColor = "#059669";
                }}
                onMouseOut={(e) => {
                  if (!isStarting) e.target.style.backgroundColor = "#10b981";
                }}
              >
                {isStarting ? "⏳ Connecting..." : "🎥 Start Video Call"}
              </button>

              <button
                onClick={() => {
                  if (navigator.mediaDevices?.getUserMedia) {
                    void navigator.mediaDevices
                      .getUserMedia({ audio: true })
                      .then((s) => s.getTracks().forEach((t) => t.stop()))
                      .catch(() => {});
                  }
                  setShowAIAvatar(true);
                }}
                disabled={isStarting}
                style={{
                  padding: "15px 30px",
                  fontSize: "18px",
                  backgroundColor: isStarting ? "#6c757d" : "#8b5cf6",
                  color: "white",
                  border: "none",
                  borderRadius: "25px",
                  cursor: isStarting ? "not-allowed" : "pointer",
                  minWidth: "250px",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  if (!isStarting) e.target.style.backgroundColor = "#7c3aed";
                }}
                onMouseOut={(e) => {
                  if (!isStarting) e.target.style.backgroundColor = "#8b5cf6";
                }}
              >
                {isStarting ? "⏳ Connecting..." : "🤖 Start AI Call"}
              </button>
            </div>
          ) : (
            <div>
              {/* Video Call Controls */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1fr",
                  gap: "12px",
                  marginBottom: "15px",
                }}
              >
                <button
                  onClick={toggleAudio}
                  style={{
                    padding: "15px 10px",
                    fontSize: "14px",
                    backgroundColor: isAudioOn ? "#28a745" : "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  {isAudioOn ? "🔊" : "🔇"}
                  <div style={{ fontSize: "10px", marginTop: "2px" }}>
                    {isAudioOn ? "MUTE" : "UNMUTE"}
                  </div>
                </button>

                <button
                  onClick={toggleVideo}
                  style={{
                    padding: "15px 10px",
                    fontSize: "14px",
                    backgroundColor: isVideoOn ? "#28a745" : "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  {isVideoOn ? "📹" : "📹"}
                  <div style={{ fontSize: "10px", marginTop: "2px" }}>
                    {isVideoOn ? "CAM OFF" : "CAM ON"}
                  </div>
                </button>

                <button
                  onClick={() =>
                    setShowNotificationPanel(!showNotificationPanel)
                  }
                  style={{
                    padding: "15px 10px",
                    fontSize: "14px",
                    backgroundColor: showNotificationPanel
                      ? "#ffc107"
                      : "#17a2b8",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  📧
                  <div style={{ fontSize: "10px", marginTop: "2px" }}>
                    NOTIFY
                  </div>
                </button>

                <button
                  onClick={toggleChat}
                  style={{
                    padding: "15px 10px",
                    fontSize: "14px",
                    backgroundColor: showChat ? "#17a2b8" : "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  💬
                  <div style={{ fontSize: "10px", marginTop: "2px" }}>CHAT</div>
                </button>

                <button
                  onClick={toggleWhiteboard}
                  style={{
                    padding: "15px 10px",
                    fontSize: "14px",
                    backgroundColor: showWhiteboard ? "#17a2b8" : "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  🖌️
                  <div style={{ fontSize: "10px", marginTop: "2px" }}>
                    WHITEBOARD
                  </div>
                </button>

                <button
                  onClick={toggleAIAssistant}
                  style={{
                    padding: "15px 10px",
                    fontSize: "14px",
                    backgroundColor: showAIAssistant ? "#8b5cf6" : "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  🤖
                  <div style={{ fontSize: "10px", marginTop: "2px" }}>
                    AI HELP
                  </div>
                </button>

                <button
                  onClick={stopVideo}
                  style={{
                    padding: "15px 10px",
                    fontSize: "14px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  📞
                  <div style={{ fontSize: "10px", marginTop: "2px" }}>
                    END CALL
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Chat Panel */}
        {showChat && (
          <div
            style={{
              flex: "1 1 30%",
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              height: "500px",
            }}
          >
            <div
              style={{
                padding: "15px",
                borderBottom: "1px solid #eee",
                fontWeight: "bold",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>💬 Chat</span>
              <button
                onClick={toggleChat}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                ✖️
              </button>
            </div>

            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  style={{
                    alignSelf:
                      message.sender === "user" ? "flex-end" : "flex-start",
                    backgroundColor:
                      message.sender === "user"
                        ? "#007bff"
                        : message.sender === "system"
                          ? "#f8f9fa"
                          : "#6f42c1",
                    color: message.sender === "system" ? "#666" : "white",
                    padding: "8px 12px",
                    borderRadius: "18px",
                    maxWidth: "80%",
                    wordBreak: "break-word",
                  }}
                >
                  {message.text}
                  <div
                    style={{
                      fontSize: "10px",
                      opacity: 0.8,
                      marginTop: "4px",
                      textAlign: "right",
                    }}
                  >
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={sendMessage}
              style={{
                padding: "15px",
                borderTop: "1px solid #eee",
                display: "flex",
                gap: "10px",
              }}
            >
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  padding: "8px 12px",
                  borderRadius: "20px",
                  border: "1px solid #ddd",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "20px",
                  padding: "8px 16px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Send
              </button>
            </form>
          </div>
        )}

        {/* 🤖 AI Assistant Panel */}
        {showAIAssistant && (
          <div
            style={{
              flex: "1 1 30%",
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              height: "500px",
            }}
          >
            <div
              style={{
                padding: "15px",
                borderBottom: "1px solid #eee",
                fontWeight: "bold",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#8b5cf6",
                color: "white",
                borderRadius: "12px 12px 0 0",
              }}
            >
              <span>🤖 AI Tutor Assistant</span>
              <button
                onClick={toggleAIAssistant}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  color: "white",
                }}
              >
                ✖️
              </button>
            </div>

            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                backgroundColor: "#f8f9fa",
              }}
            >
              {aiMessages.length === 0 && (
                <div
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "#666",
                    backgroundColor: "#e3f2fd",
                    borderRadius: "8px",
                    border: "1px dashed #90caf9",
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "10px" }}>
                    🤖
                  </div>
                  <p style={{ margin: 0, fontWeight: "500" }}>
                    Hi! I'm your AI Tutor Assistant
                  </p>
                  <p style={{ margin: "5px 0 0 0", fontSize: "0.9rem" }}>
                    Ask me questions about your studies, homework help,
                    explanations, or any learning topic!
                  </p>
                </div>
              )}

              {aiMessages.map((message) => (
                <div
                  key={message.id}
                  style={{
                    alignSelf:
                      message.role === "user" ? "flex-end" : "flex-start",
                    backgroundColor:
                      message.role === "user" ? "#8b5cf6" : "#4f46e5",
                    color: "white",
                    padding: "10px 15px",
                    borderRadius: "15px",
                    maxWidth: "80%",
                    wordWrap: "break-word",
                    fontSize: "0.9rem",
                    lineHeight: "1.4",
                  }}
                >
                  {message.role === "assistant" && (
                    <span style={{ marginRight: "5px" }}>🤖</span>
                  )}
                  {message.content}
                </div>
              ))}

              {aiLoading && (
                <div
                  style={{
                    alignSelf: "flex-start",
                    backgroundColor: "#6c757d",
                    color: "white",
                    padding: "10px 15px",
                    borderRadius: "15px",
                    fontSize: "0.9rem",
                  }}
                >
                  🤖 AI is thinking...
                </div>
              )}
            </div>

            <form
              onSubmit={sendAIMessage}
              style={{
                padding: "15px",
                borderTop: "1px solid #eee",
                display: "flex",
                gap: "10px",
                backgroundColor: "white",
                borderRadius: "0 0 12px 12px",
              }}
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAIInput(e.target.value)}
                placeholder="Ask your AI tutor anything..."
                style={{
                  flex: 1,
                  padding: "10px 15px",
                  borderRadius: "20px",
                  border: "1px solid #ddd",
                  outline: "none",
                  fontSize: "0.9rem",
                }}
                disabled={aiLoading}
              />
              <button
                type="submit"
                disabled={aiLoading || !aiInput.trim()}
                style={{
                  backgroundColor: aiLoading ? "#6c757d" : "#8b5cf6",
                  color: "white",
                  border: "none",
                  borderRadius: "20px",
                  padding: "10px 20px",
                  cursor: aiLoading ? "not-allowed" : "pointer",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                }}
              >
                {aiLoading ? "⏳" : "Ask AI"}
              </button>
            </form>
          </div>
        )}

        {/* Whiteboard Panel - SEPARATE from video */}
        {showWhiteboard && (
          <div
            style={{
              flex: "1 1 30%",
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: "bold" }}>🖌️ Whiteboard</span>
              <button
                onClick={toggleWhiteboard}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                ✖️
              </button>
            </div>

            {/* Whiteboard Drawing Area - SEPARATE from video */}
            <div
              style={{
                backgroundColor: "#ffffff",
                border: "2px solid #e5e7eb",
                borderRadius: "8px",
                overflow: "hidden",
                height: "300px",
              }}
            >
              <canvas
                ref={canvasRef}
                width={400}
                height={300}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const touch = e.touches[0];
                  const rect = canvasRef.current.getBoundingClientRect();
                  const x =
                    (touch.clientX - rect.left) *
                    (canvasRef.current.width / rect.width);
                  const y =
                    (touch.clientY - rect.top) *
                    (canvasRef.current.height / rect.height);

                  const context = canvasRef.current.getContext("2d");
                  context.beginPath();
                  context.strokeStyle = drawingColor;
                  context.lineWidth = 3;
                  context.lineCap = "round";
                  context.lineJoin = "round";
                  context.moveTo(x, y);

                  setIsDrawing(true);
                  console.log("Touch start at:", x, y);
                }}
                onTouchMove={(e) => {
                  if (!isDrawing) return;
                  e.preventDefault();
                  e.stopPropagation();

                  const touch = e.touches[0];
                  const rect = canvasRef.current.getBoundingClientRect();
                  const x =
                    (touch.clientX - rect.left) *
                    (canvasRef.current.width / rect.width);
                  const y =
                    (touch.clientY - rect.top) *
                    (canvasRef.current.height / rect.height);

                  const context = canvasRef.current.getContext("2d");
                  context.lineTo(x, y);
                  context.stroke();
                  console.log("Touch move at:", x, y);
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDrawing(false);
                  console.log("Touch end");
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  cursor: "crosshair",
                  touchAction: "none",
                  userSelect: "none",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                }}
              />
            </div>

            {/* Color Controls */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div style={{ fontSize: "0.9rem", color: "#9ca3af" }}>Color:</div>
              {[
                "#10b981",
                "#3b82f6",
                "#ef4444",
                "#f59e0b",
                "#8b5cf6",
                "#000000",
              ].map((color) => (
                <button
                  key={color}
                  onClick={() => setDrawingColor(color)}
                  style={{
                    width: "30px",
                    height: "30px",
                    backgroundColor: color,
                    border:
                      drawingColor === color
                        ? "3px solid #4f46e5"
                        : "1px solid #d1d5db",
                    borderRadius: "50%",
                    cursor: "pointer",
                    outline: "none",
                    boxShadow:
                      drawingColor === color ? "0 0 0 2px #e0e7ff" : "none",
                  }}
                  title={`Select ${color} color`}
                />
              ))}
              <button
                onClick={clearWhiteboard}
                style={{
                  backgroundColor: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "0.8rem",
                  marginLeft: "8px",
                  fontWeight: "600",
                }}
              >
                🗑️ Clear
              </button>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
          }
        `}
      </style>

      {/* GDPR Recording Consent Modal - MANDATORY for EU Compliance */}
      {showGDPRConsent && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "30px",
              maxWidth: "500px",
              width: "90%",
              textAlign: "center",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div
              style={{
                fontSize: "3rem",
                marginBottom: "20px",
              }}
            >
              🎬
            </div>

            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                marginBottom: "20px",
                color: "#1f2937",
              }}
            >
              Recording Consent Required
            </h2>

            <div
              style={{
                backgroundColor: "#fef3c7",
                border: "1px solid #f59e0b",
                borderRadius: "8px",
                padding: "15px",
                marginBottom: "20px",
                textAlign: "left",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "0.95rem",
                  lineHeight: "1.5",
                  color: "#92400e",
                }}
              >
                <strong>📋 GDPR Notice:</strong> To provide the best tutoring
                experience and improve our services, we would like to record
                this session for:
              </p>
              <ul
                style={{
                  margin: "10px 0 0 20px",
                  fontSize: "0.9rem",
                  color: "#92400e",
                }}
              >
                <li>Quality assurance and training purposes</li>
                <li>Educational content improvement</li>
                <li>Tutor performance evaluation</li>
              </ul>
            </div>

            <p
              style={{
                fontSize: "0.9rem",
                color: "#6b7280",
                marginBottom: "25px",
                lineHeight: "1.4",
              }}
            >
              Your privacy is important to us. Recordings are stored securely
              and only accessed by authorized personnel. You can decline
              recording and still continue your tutoring session.
            </p>

            <div
              style={{
                display: "flex",
                gap: "15px",
                justifyContent: "center",
              }}
            >
              <button
                onClick={handleGDPRAccept}
                style={{
                  backgroundColor: "#10b981",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "15px 25px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                ✅ Accept & Start Recording
              </button>

              <button
                onClick={handleGDPRDecline}
                style={{
                  backgroundColor: "#6b7280",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "15px 25px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                ❌ Decline Recording
              </button>
            </div>

            <p
              style={{
                fontSize: "0.75rem",
                color: "#9ca3af",
                marginTop: "15px",
                fontStyle: "italic",
              }}
            >
              Declining recording will not affect your tutoring session quality
            </p>
          </div>
        </div>
      )}

      {/* AI Avatar Dialog */}

      {/* AI Avatar Overlay */}
      <AIAvatarOverlay
        isOpen={showAIAvatar}
        onClose={() => setShowAIAvatar(false)}
      />
    </PageLayout>
  );
};

export default CompleteWorkingVideoCall;
