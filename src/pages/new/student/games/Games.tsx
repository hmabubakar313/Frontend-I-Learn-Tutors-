import { LucideFullscreen } from "lucide-react";
import { useRef } from "react";
import PageLayout from "@/app-layout/PageLayout";

const VITE_GAMES_URL =
  import.meta.env.VITE_GAMES_URL ||
  "https://i-learn-tutors-games.up.railway.app";

export default function GamesPage() {
  const gameRef = useRef<HTMLIFrameElement | null>(null);
  const authToken = localStorage.getItem("token");

  const toggleFullscreen = () => {
    const element = gameRef.current;
    if (!element) return;

    if (!document.fullscreenElement) {
      // If not in fullscreen, request it
      if (element.requestFullscreen) {
        element.requestFullscreen();
      }
    } else {
      // If in fullscreen, exit it
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <PageLayout title="Games">
      <div className="w-full h-full p-4 bg-white shadow-md rounded-2xl relative">
        <iframe
          ref={gameRef}
          src={`${VITE_GAMES_URL}/?token=${authToken}`}
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "100%",
            aspectRatio: 16 / 9,
          }}
        ></iframe>
        <button
          onClick={toggleFullscreen}
          className="rounded-full bg-white shadow-lg absolute top-0 right-0 w-10 h-10 flex items-center justify-center hover:bg-gray-100"
        >
          <LucideFullscreen color="#000000" size={20} />
        </button>
      </div>
    </PageLayout>
  );
}
