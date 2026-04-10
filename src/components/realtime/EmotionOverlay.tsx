import type { Emotion } from "@/hooks/useEmotionDetection";

const EMOTION_MAP: Record<Emotion, { emoji: string; label: string }> = {
  happy: { emoji: "😊", label: "Happy" },
  sad: { emoji: "😢", label: "Sad" },
  angry: { emoji: "😠", label: "Angry" },
  surprise: { emoji: "😲", label: "Surprised" },
  fear: { emoji: "😨", label: "Fearful" },
  disgust: { emoji: "🤢", label: "Disgusted" },
  neutral: { emoji: "😐", label: "Neutral" },
};

interface EmotionOverlayProps {
  emotion: Emotion | null;
  confidence: number;
  isConnected: boolean;
}

const EmotionOverlay = ({
  emotion,
  confidence,
  isConnected,
}: EmotionOverlayProps) => {
  if (!emotion || confidence < 0.5) return null;

  const { emoji, label } = EMOTION_MAP[emotion];

  return (
    <div className="absolute top-3 right-3 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm font-medium transition-all duration-300 animate-in fade-in">
      {/* Connection dot */}
      <div
        className={`w-2 h-2 rounded-full ${
          isConnected ? "bg-green-400" : "bg-red-400"
        }`}
      />
      <span className="text-base">{emoji}</span>
      <span>{label}</span>
      <span className="text-white/60 text-xs">
        {Math.round(confidence * 100)}%
      </span>
    </div>
  );
};

export default EmotionOverlay;
