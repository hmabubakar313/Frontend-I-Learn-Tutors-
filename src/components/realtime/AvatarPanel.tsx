import { Mic } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SimliClient } from "simli-client";
import { supabase } from "@/integrations/supabase/client";

// Cache-bust marker: v3.1 — uses session tokens via LiveKit, NOT /startAudioToVideoSession
console.log("[AvatarPanel] module loaded — SDK version marker: v3.1");
/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface AvatarPanelProps {
  faceId: string;
  teacherName: string;
  status: "idle" | "listening" | "speaking" | "processing";
  isRecording: boolean;
  onMicPress: () => void;
  onMicRelease: () => void;
  audioLevel: number;
  isConnected: boolean;
  isReconnecting?: boolean;
  onSimliReady?: (
    sendAudio: (data: Uint8Array) => void,
    clearBuffer: () => void,
  ) => void;
  onAvatarFailed?: (error: string) => void;
}

type InitPhase =
  | "waiting"
  | "refs"
  | "token"
  | "connecting"
  | "video"
  | "ready"
  | "failed";

/* ------------------------------------------------------------------ */
/*  Small pure components                                              */
/* ------------------------------------------------------------------ */

const WaveformVisualizer = ({
  audioLevel,
  isActive,
}: {
  audioLevel: number;
  isActive: boolean;
}) => {
  const bars = 5;
  return (
    <div className="flex items-center gap-0.5 h-4">
      {Array.from({ length: bars }).map((_, i) => {
        const delay = i * 0.1;
        const height = isActive
          ? Math.max(
              4,
              (audioLevel / 100) * 16 + Math.sin(Date.now() / 200 + i) * 4,
            )
          : 4;
        return (
          <div
            key={i}
            className="waveform-bar"
            style={{ height: `${height}px`, animationDelay: `${delay}s` }}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** True when the <video> element has a real renderable frame */
const hasVisibleFrame = (v: HTMLVideoElement | null) =>
  !!v &&
  v.videoWidth > 0 &&
  v.videoHeight > 0 &&
  v.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA;

/** Idempotent, safe teardown — never throws, never recurses */
const safeDispose = async (client: SimliClient | null) => {
  if (!client) return;
  try {
    // v3 SDK exposes .stop()
    if (typeof (client as any).stop === "function") {
      await (client as any).stop();
    }
  } catch {
    /* already stopped / partially constructed — safe to ignore */
  }
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export const AvatarPanel = ({
  faceId,
  teacherName,
  status,
  isRecording,
  onMicPress: _onMicPress,
  onMicRelease: _onMicRelease,
  audioLevel,
  isConnected,
  isReconnecting = false,
  onSimliReady,
  onAvatarFailed,
}: AvatarPanelProps) => {
  /* refs */
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const clientRef = useRef<SimliClient | null>(null);
  const seqRef = useRef(0); // monotonic counter to detect stale runs
  const autoRetryCountRef = useRef(0);

  /* stable callback refs */
  const onReadyRef = useRef(onSimliReady);
  const onFailRef = useRef(onAvatarFailed);
  useEffect(() => {
    onReadyRef.current = onSimliReady;
  }, [onSimliReady]);
  useEffect(() => {
    onFailRef.current = onAvatarFailed;
  }, [onAvatarFailed]);

  /* state */
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // phase is written by setPhase throughout the init flow (internal tracking only)
  const [/* phase */ , setPhase] = useState<InitPhase>("waiting");
  const [retryTrigger, setRetryTrigger] = useState(0);

  /* manual retry handler */
  const handleRetry = useCallback(() => {
    autoRetryCountRef.current = 0;
    const old = clientRef.current;
    clientRef.current = null;
    void safeDispose(old);
    setError(null);
    setPhase("waiting");
    setIsReady(false);
    setRetryTrigger((n) => n + 1);
  }, []);

  /* ---------------------------------------------------------------- */
  /*  Re-notify parent if avatar is already ready and callback changes */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    if (!isReady || !clientRef.current) return;
    const c = clientRef.current;
    onReadyRef.current?.(
      (d: Uint8Array) => {
        if (clientRef.current === c) c.sendAudioData(d);
      },
      () => {
        if (clientRef.current === c) c.ClearBuffer();
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady]); // onReadyRef is stable (a ref), onSimliReady changes don't need to re-run this

  /* ---------------------------------------------------------------- */
  /*  Main init / teardown effect                                      */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    if (!isConnected) {
      if (isReconnecting) return;
      autoRetryCountRef.current = 0;
      const old = clientRef.current;
      clientRef.current = null;
      void safeDispose(old);
      setIsReady(false);
      setError(null);
      setPhase("waiting");
      return;
    }
    if (isReady) return;

    let alive = true;
    const seq = ++seqRef.current;
    const stale = () => !alive || seq !== seqRef.current;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const addTimer = (fn: () => void, ms: number) => {
      const t = setTimeout(fn, ms);
      timers.push(t);
      return t;
    };
    const clearAll = () => timers.forEach(clearTimeout);

    const finish = (c: SimliClient) => {
      if (stale() || clientRef.current !== c) return;
      clearAll();
      setIsReady(true);
      setError(null);
      setPhase("ready");
      console.log("[AvatarPanel] ✅ avatar ready");
      onReadyRef.current?.(
        (d: Uint8Array) => {
          if (clientRef.current === c) c.sendAudioData(d);
        },
        () => {
          if (clientRef.current === c) c.ClearBuffer();
        },
      );
    };

    const queueAutoRetry = (msg: string) => {
      if (autoRetryCountRef.current >= 1) return false;
      autoRetryCountRef.current += 1;
      console.warn("[AvatarPanel] retrying avatar startup after:", msg);
      const old = clientRef.current;
      clientRef.current = null;
      void safeDispose(old);
      setIsReady(false);
      setError(null);
      setPhase("waiting");
      addTimer(() => {
        if (!stale()) setRetryTrigger((n) => n + 1);
      }, 300);
      return true;
    };

    const fail = (msg: string) => {
      if (stale()) return;
      clearAll();
      if (queueAutoRetry(msg)) return;
      console.error("[AvatarPanel] ❌", msg);
      const old = clientRef.current;
      clientRef.current = null;
      void safeDispose(old);
      setIsReady(false);
      setPhase("failed");
      setError(msg);
      onFailRef.current?.(msg);
    };

    const run = async () => {
      setPhase("refs");
      for (let i = 0; i < 20 && !stale(); i++) {
        if (videoRef.current && audioRef.current) break;
        await new Promise((r) => addTimer(r as () => void, 100));
      }
      if (stale()) return;
      if (!videoRef.current || !audioRef.current) {
        fail("Video element not available — please retry.");
        return;
      }

      setPhase("token");
      let sessionToken = "";
      try {
        console.log("[AvatarPanel] requesting token for faceId:", faceId);
        const { data, error: fnErr } = await supabase.functions.invoke(
          "simli-token",
          {
            body: {
              faceId,
              handleSilence: true,
              maxSessionLength: 3600,
              maxIdleTime: 600,
              model: "fasttalk",
            },
          },
        );
        if (stale()) return;
        if (fnErr) throw new Error(fnErr.message || "Token request failed");
        sessionToken = (data as any)?.sessionToken ?? "";
        if (!sessionToken) throw new Error("No session token returned");
        console.log("[AvatarPanel] token received ✔");
      } catch (e) {
        if (stale()) return;
        fail(e instanceof Error ? e.message : "Token request failed");
        return;
      }

      if (clientRef.current) {
        const old = clientRef.current;
        clientRef.current = null;
        await safeDispose(old);
      }
      if (stale()) return;

      setPhase("connecting");
      let client: SimliClient;
      try {
        console.log(
          "[AvatarPanel] constructing SimliClient v3 (livekit), token length:",
          sessionToken.length,
        );
        client = new SimliClient(
          sessionToken,
          videoRef.current,
          audioRef.current,
          null,
          0,
          "livekit",
          "websockets",
          "wss://api.simli.ai",
        );
      } catch (e) {
        if (stale()) return;
        fail(e instanceof Error ? e.message : "Failed to create avatar client");
        return;
      }
      clientRef.current = client;

      let settled = false;
      const finishIfCurrent = () => {
        if (settled || stale() || clientRef.current !== client) return;
        settled = true;
        finish(client);
      };

      client.on("start", () => {
        console.log("[AvatarPanel] 'start' event received");
        finishIfCurrent();
      });

      client.on("error", (m: unknown) => {
        if (settled) return;
        settled = true;
        fail(typeof m === "string" && m.trim() ? m : "Avatar transport error");
      });

      client.on("startup_error", (m: unknown) => {
        if (settled) return;
        settled = true;
        fail(typeof m === "string" && m.trim() ? m : "Avatar startup error");
      });

      const DEADLINE_MS = 8_000;
      addTimer(() => {
        if (settled || stale() || clientRef.current !== client) return;
        settled = true;
        fail("Avatar connection timed out");
      }, DEADLINE_MS);

      setPhase("video");
      const video = videoRef.current!;
      const onFrame = () => {
        if (settled || stale() || clientRef.current !== client) return;
        const hasFrame =
          hasVisibleFrame(video) ||
          (video.videoWidth > 0 &&
            video.videoHeight > 0 &&
            (video.currentTime > 0 ||
              video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA ||
              Boolean(video.srcObject)));
        if (hasFrame) {
          console.log("[AvatarPanel] visible frame detected");
          settled = true;
          finish(client);
        }
      };

      const events = [
        "loadedmetadata",
        "loadeddata",
        "canplay",
        "playing",
        "timeupdate",
      ] as const;
      events.forEach((eventName) => video.addEventListener(eventName, onFrame));
      onFrame();

      client
        .start()
        .then(() => {
          if (!settled && !stale())
            console.log("[AvatarPanel] client.start() resolved ✔");
        })
        .catch((e: any) => {
          if (settled || stale()) return;
          settled = true;
          fail(e instanceof Error ? e.message : "Avatar connection failed");
        });

      for (let i = 0; i < 32 && !settled && !stale(); i++) {
        await new Promise<void>((r) => addTimer(r, 250));
        onFrame();
      }

      events.forEach((eventName) =>
        video.removeEventListener(eventName, onFrame),
      );
    };

    void run();

    return () => {
      alive = false;
      clearAll();
    };
  }, [faceId, isConnected, isReconnecting, retryTrigger]);

  /* component unmount — dispose client */
  useEffect(
    () => () => {
      void safeDispose(clientRef.current);
      clientRef.current = null;
    },
    [],
  );

  /* ---------------------------------------------------------------- */
  /*  Derived state                                                    */
  /* ---------------------------------------------------------------- */
  const getStatusText = () => {
    if (error) return "Connection failed";
    switch (status) {
      case "listening":
        return "Listening...";
      case "speaking":
        return "Speaking";
      case "processing":
        return "Thinking...";
      default:
        return isReady ? "Say something!" : "Teacher is coming...";
    }
  };

  const isListening = status === "listening" || isRecording;

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */
  return (
    <div className="panel-card avatar-panel flex flex-col h-full relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        {/* video stream */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={false}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isReady ? "opacity-100" : "opacity-0"}`}
          style={{ objectFit: "cover" }}
        />
        <audio ref={audioRef} autoPlay className="hidden" />

        {/* loading / error overlay */}
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-400 to-orange-500">
            <div className="text-center">
              {error ? (
                <>
                  <p className="text-white/90 text-sm mb-1">
                    Could not load avatar
                  </p>
                  <p className="text-white/60 text-xs mb-3 max-w-[220px] mx-auto">
                    {error}
                  </p>
                  <button
                    onClick={handleRetry}
                    className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-sm font-medium transition-colors"
                  >
                    Try Again
                  </button>
                </>
              ) : (
                <>
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full border-4 border-white/30 border-t-white animate-spin" />
                  <p className="text-white/80 text-sm">Teacher is coming...</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/40 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-display font-bold text-white drop-shadow-md">
              {teacherName}
            </h2>
            <div
              className={`status-badge ${
                isListening
                  ? "bg-white text-gray-800"
                  : status === "speaking"
                    ? "status-speaking"
                    : "bg-white/20 text-white backdrop-blur-sm"
              }`}
            >
              {getStatusText()}
              {(isListening || status === "speaking") && (
                <WaveformVisualizer
                  audioLevel={status === "speaking" ? 50 : audioLevel}
                  isActive={isListening || status === "speaking"}
                />
              )}
            </div>
          </div>

          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isRecording
                ? "bg-status-listening/20 border-2 border-status-listening"
                : "bg-white/10 border-2 border-white/20"
            }`}
          >
            <Mic
              className={`w-6 h-6 text-white ${isRecording ? "animate-pulse" : ""}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvatarPanel;
