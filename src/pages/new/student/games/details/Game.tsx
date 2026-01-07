import { LucideFullscreen } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import PageLayout from "@/app-layout/PageLayout";
import { MathKingdomGame } from "@/games/math-kingdom/MathKingdomGame";
import type { IGame, IGameStage } from "@/games/types";
import { apiClient } from "@/services/api";

export default function GameDetailsPage() {
  const [game, setGame] = useState<IGame>();
  const params = useParams();
  const gameRef = useRef<HTMLDivElement | null>(null);
  const [currentGame, setCurrentGame] = useState<{
    game: IGame;
    stage: IGameStage;
  }>();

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

  // Fetch upcoming sessions
  const fetchGameDetails = async () => {
    try {
      const res = await apiClient.get<{ game: IGame; progress: any }>(
        `/gamification/games/${params.key}`,
      );
      const { game, progress } = res.data;
      setGame(game);
    } catch (err) {
      console.error("Error fetching games:", err);
    }
  };

  useEffect(() => {
    fetchGameDetails();
  }, []);

  return (
    <PageLayout title="Games">
      {!currentGame ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {game?.stages.map((stage) => (
            <div
              key={stage.key}
              onClick={() => {
                setCurrentGame({ game: game, stage: stage });
              }}
              className="w-full h-52 p-4 bg-white shadow-md rounded-2xl text-gray-900 cursor-pointer"
            >
              <div className="text-center text-xl font-medium">
                {stage.name}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={gameRef}
          className="w-full h-full p-4 bg-white shadow-md rounded-2xl relative"
        >
          <button
            onClick={toggleFullscreen}
            className="rounded-full bg-white shadow-lg absolute top-4 right-4 w-10 h-10 flex items-center justify-center hover:bg-gray-100"
          >
            <LucideFullscreen color="#000000" size={20} />
          </button>
          {currentGame.game.key == "math_kingdom" && (
            <MathKingdomGame gameData={currentGame} />
          )}
        </div>
      )}
    </PageLayout>
  );
}
