import { useCallback, useEffect, useRef, useState } from "react";

const API_BASE = "https://ai-chat-i-learn-tutors-development.up.railway.app";
const WS_URL =
  "wss://ai-chat-i-learn-tutors-development.up.railway.app/emotion-recognition/ws/detect";
const FRAME_INTERVAL = 500;
const MAX_WIDTH = 320;
const RECONNECT_BASE_DELAY = 1000;
const MAX_RECONNECT_DELAY = 16000;

export type Emotion =
  | "angry"
  | "disgust"
  | "fear"
  | "happy"
  | "neutral"
  | "sad"
  | "surprise";

interface EmotionResult {
  emotion: Emotion;
  confidence: number;
}

export interface UseEmotionDetectionReturn {
  currentEmotion: Emotion | null;
  confidence: number;
  isConnected: boolean;
  isEnabled: boolean;
  error: string | null;
  toggle: () => void;
}

export const useEmotionDetection = (
  videoRef: React.RefObject<HTMLVideoElement>,
  enabled: boolean,
): UseEmotionDetectionReturn => {
  const [currentEmotion, setCurrentEmotion] = useState<Emotion | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const intervalRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reconnectAttempts = useRef(0);
  const reconnectTimer = useRef<number | null>(null);

  const active = enabled && isEnabled;

  const captureFrame = useCallback((): string | null => {
    const video = videoRef.current;
    if (!video || video.readyState < 2 || video.videoWidth === 0) return null;

    if (!canvasRef.current) {
      canvasRef.current = document.createElement("canvas");
    }
    const canvas = canvasRef.current;
    const scale = Math.min(1, MAX_WIDTH / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.7);
  }, [videoRef]);

  const cleanup = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (reconnectTimer.current) {
      clearTimeout(reconnectTimer.current);
      reconnectTimer.current = null;
    }
    if (wsRef.current) {
      wsRef.current.onclose = null;
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsConnected(false);
  }, []);

  const startFrameCapture = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = window.setInterval(() => {
      const ws = wsRef.current;
      if (!ws || ws.readyState !== WebSocket.OPEN) return;

      const frame = captureFrame();
      if (frame) {
        ws.send(JSON.stringify({ frame }));
      }
    }, FRAME_INTERVAL);
  }, [captureFrame]);

  const connect = useCallback(() => {
    cleanup();
    setError(null);

    // Health check first
    fetch(`${API_BASE}/emotion-recognition/health`)
      .then((res) => {
        if (!res.ok) throw new Error("API not healthy");
        return res.json();
      })
      .then(() => {
        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => {
          console.log("[EmotionDetection] WebSocket connected");
          setIsConnected(true);
          setError(null);
          reconnectAttempts.current = 0;
          startFrameCapture();
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.faces && data.faces.length > 0) {
              const face = data.faces[0] as EmotionResult;
              setCurrentEmotion(face.emotion);
              setConfidence(face.confidence);
            } else {
              // No face detected
              setCurrentEmotion(null);
              setConfidence(0);
            }
          } catch {
            // ignore parse errors
          }
        };

        ws.onerror = () => {
          console.error("[EmotionDetection] WebSocket error");
        };

        ws.onclose = () => {
          console.log("[EmotionDetection] WebSocket closed");
          setIsConnected(false);
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          // Reconnect with exponential backoff
          const delay = Math.min(
            RECONNECT_BASE_DELAY * 2 ** reconnectAttempts.current,
            MAX_RECONNECT_DELAY,
          );
          reconnectAttempts.current++;
          console.log(`[EmotionDetection] Reconnecting in ${delay}ms...`);
          reconnectTimer.current = window.setTimeout(connect, delay);
        };
      })
      .catch((err) => {
        console.error("[EmotionDetection] Health check failed:", err);
        setError("Emotion API unavailable");
        // Retry after delay
        const delay = Math.min(
          RECONNECT_BASE_DELAY * 2 ** reconnectAttempts.current,
          MAX_RECONNECT_DELAY,
        );
        reconnectAttempts.current++;
        reconnectTimer.current = window.setTimeout(connect, delay);
      });
  }, [cleanup, startFrameCapture]);

  const toggle = useCallback(() => {
    setIsEnabled((prev) => !prev);
  }, []);

  useEffect(() => {
    if (active) {
      connect();
    } else {
      cleanup();
      setCurrentEmotion(null);
      setConfidence(0);
    }

    return cleanup;
  }, [active, connect, cleanup]);

  return { currentEmotion, confidence, isConnected, isEnabled, error, toggle };
};
