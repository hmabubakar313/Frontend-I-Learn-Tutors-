import {
  Camera,
  Circle,
  Hand,
  MessageSquare,
  Mic,
  MonitorOff,
  MonitorUp,
  Phone,
  PhoneOff,
  Video,
  VideoOff,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ControlBarProps {
  isCameraOn: boolean;
  isMicOn: boolean;
  isRecording: boolean;
  isCallActive: boolean;
  isScreenSharing: boolean;
  isBSLEnabled: boolean;
  isBSLLoading?: boolean;
  recordingTime: number;
  onToggleCamera: () => void;
  onToggleMic: () => void;
  onShare: () => void;
  onCaptureScreen: () => void;
  onToggleCall: () => void;
  onToggleBSL: () => void;
  onToggleChat?: () => void;
  isChatOpen?: boolean;
  unreadCount?: number;
}

const formatTime = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

export const ControlBar = ({
  isCameraOn,
  isMicOn,
  isRecording,
  isCallActive,
  isScreenSharing,
  isBSLEnabled,
  isBSLLoading = false,
  recordingTime,
  onToggleCamera,
  onToggleMic,
  onShare,
  onCaptureScreen,
  onToggleCall,
  onToggleBSL,
  onToggleChat,
  isChatOpen = false,
  unreadCount = 0,
}: ControlBarProps) => {
  return (
    <>
      {/* ─── MOBILE control bar ─────────────────────────────────────────── */}
      <div className="lg:hidden flex flex-col bg-background border-t border-border/30 px-4 pt-3 pb-2">
        {/* Button row — all same size */}
        <div className="flex items-center justify-between">
          {/* Cam */}
          <div className="flex flex-col items-center">
            <button
              onClick={onToggleCamera}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow transition-all active:scale-95 ${
                isCameraOn
                  ? "bg-[hsl(210_100%_56%)] text-white"
                  : "bg-white/90 text-gray-500 border border-gray-200"
              }`}
            >
              {isCameraOn ? (
                <Video className="w-5 h-5" />
              ) : (
                <VideoOff className="w-5 h-5" />
              )}
            </button>
            <span className="text-[10px] text-muted-foreground mt-1 font-medium">
              Cam
            </span>
          </div>

          {/* Mic */}
          <div className="flex flex-col items-center">
            <button
              onClick={onToggleMic}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow transition-all active:scale-95 ${
                isMicOn
                  ? "bg-[hsl(210_100%_56%)] text-white"
                  : "bg-white/90 text-gray-600 border border-gray-200"
              }`}
            >
              <Mic className="w-5 h-5" />
            </button>
            <span className="text-[10px] text-muted-foreground mt-1 font-medium">
              Mic
            </span>
          </div>

          {/* Chat */}
          {onToggleChat && (
            <div className="flex flex-col items-center relative">
              <button
                onClick={onToggleChat}
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow transition-all active:scale-95 ${
                  isChatOpen
                    ? "bg-[hsl(210_100%_56%)] text-white"
                    : "bg-white/90 text-gray-600 border border-gray-200"
                }`}
              >
                <MessageSquare className="w-5 h-5" />
                {unreadCount > 0 && !isChatOpen && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-destructive text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>
              <span className="text-[10px] text-muted-foreground mt-1 font-medium">
                Chat
              </span>
            </div>
          )}

          {/* Share */}
          <div className="flex flex-col items-center">
            <button
              onClick={onShare}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow transition-all active:scale-95 ${
                isScreenSharing
                  ? "bg-[hsl(210_100%_56%)] text-white"
                  : "bg-white/90 text-gray-600 border border-gray-200"
              }`}
            >
              {isScreenSharing ? (
                <MonitorOff className="w-5 h-5" />
              ) : (
                <MonitorUp className="w-5 h-5" />
              )}
            </button>
            <span className="text-[10px] text-muted-foreground mt-1 font-medium">
              Share
            </span>
          </div>

          {/* BSL */}
          <div className="flex flex-col items-center">
            <button
              onClick={onToggleBSL}
              disabled={isBSLLoading}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow transition-all active:scale-95 ${
                isBSLEnabled
                  ? "bg-[hsl(210_100%_56%)] text-white"
                  : "bg-white/90 text-gray-600 border border-gray-200"
              }`}
            >
              <Hand
                className={`w-5 h-5 ${isBSLLoading ? "animate-pulse" : ""}`}
              />
            </button>
            <span className="text-[10px] text-muted-foreground mt-1 font-medium">
              BSL
            </span>
          </div>

          {/* End call */}
          <div className="flex flex-col items-center">
            <button
              onClick={onToggleCall}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${
                isCallActive
                  ? "bg-destructive text-white"
                  : "bg-[hsl(142_76%_36%)] text-white"
              }`}
            >
              {isCallActive ? (
                <PhoneOff className="w-5 h-5" />
              ) : (
                <Phone className="w-5 h-5" />
              )}
            </button>
            <span className="text-[10px] text-muted-foreground mt-1 font-medium">
              {isCallActive ? "End" : "Call"}
            </span>
          </div>
        </div>

        {/* Timer — bottom-left corner below buttons */}
        <div className="flex items-center gap-1.5 mt-1.5">
          <div
            className={`w-2 h-2 rounded-full flex-shrink-0 ${isRecording ? "bg-destructive animate-pulse" : "bg-muted-foreground"}`}
          />
          <span className="font-mono text-[10px] font-semibold text-foreground/60">
            {formatTime(recordingTime)}
          </span>
        </div>
      </div>

      {/* ─── DESKTOP control bar ────────────────────────────────────────── */}
      <div className="hidden lg:flex items-center justify-between px-6 py-4">
        {/* Recording indicator */}
        <div className="flex items-center gap-3 bg-card rounded-full px-4 py-2 shadow-card">
          <div
            className={`w-3 h-3 rounded-full ${isRecording ? "bg-destructive animate-pulse" : "bg-muted-foreground"}`}
          >
            <Circle className="w-3 h-3" fill="currentColor" />
          </div>
          <span className="font-mono text-sm font-medium">
            {formatTime(recordingTime)}
          </span>
        </div>

        {/* Main controls */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <button
              onClick={onToggleCamera}
              className={`control-button ${isCameraOn ? "control-button-active" : ""}`}
            >
              <Video className="w-5 h-5" />
            </button>
            <span className="text-xs text-muted-foreground mt-1">Cam</span>
          </div>

          <div className="flex flex-col items-center">
            <button
              onClick={onToggleMic}
              className={`control-button ${isMicOn ? "control-button-active" : ""}`}
            >
              <Mic className="w-5 h-5" />
            </button>
            <span className="text-xs text-muted-foreground mt-1">Mic</span>
          </div>

          {onToggleChat && (
            <div className="flex flex-col items-center relative">
              <button
                onClick={onToggleChat}
                className={`control-button ${isChatOpen ? "control-button-active" : ""}`}
              >
                <MessageSquare className="w-5 h-5" />
                {unreadCount > 0 && !isChatOpen && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>
              <span className="text-xs text-muted-foreground mt-1">Chat</span>
            </div>
          )}

          <div className="flex flex-col items-center">
            <button
              onClick={onShare}
              className={`control-button ${isScreenSharing ? "control-button-active" : ""}`}
            >
              {isScreenSharing ? (
                <MonitorOff className="w-5 h-5" />
              ) : (
                <MonitorUp className="w-5 h-5" />
              )}
            </button>
            <span className="text-xs text-muted-foreground mt-1">
              {isScreenSharing ? "Stop" : "Share"}
            </span>
          </div>

          {isScreenSharing && (
            <div className="flex flex-col items-center">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={onCaptureScreen}
                      className="control-button control-button-active"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Auto-capturing every 15s</p>
                    <p className="text-xs text-muted-foreground">
                      ⌘/Ctrl+Shift+S for instant capture
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <span className="text-xs text-muted-foreground mt-1">Auto ✓</span>
            </div>
          )}

          <div className="flex flex-col items-center">
            <button
              onClick={onToggleBSL}
              className={`control-button ${isBSLEnabled ? "control-button-active" : ""}`}
              title="Enable British Sign Language mode"
              disabled={isBSLLoading}
            >
              <Hand
                className={`w-5 h-5 ${isBSLLoading ? "animate-pulse" : ""}`}
              />
            </button>
            <span className="text-xs text-muted-foreground mt-1">BSL</span>
          </div>

          <div className="flex flex-col items-center ml-2">
            <button
              onClick={onToggleCall}
              className={`control-button ${isCallActive ? "control-button-danger" : "control-button-success"}`}
            >
              {isCallActive ? (
                <PhoneOff className="w-5 h-5" />
              ) : (
                <Phone className="w-5 h-5" />
              )}
            </button>
            <span className="text-xs text-muted-foreground mt-1">
              {isCallActive ? "End" : "Call"}
            </span>
          </div>
        </div>

        {/* Right spacer */}
        <div className="w-32" />
      </div>
    </>
  );
};

export default ControlBar;
