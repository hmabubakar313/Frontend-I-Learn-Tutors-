import { LucideFullscreen } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import PageLayout from "@/app-layout/PageLayout";
import { MathKingdomGame } from "@/games/math-kingdom/MathKingdomGame";
import type {
  IGame,
  IGameProfile,
  IGameStage,
  IUserGameProgress,
} from "@/games/types";
import { apiClient } from "@/services/api";

export default function GameDetailsPage() {
  const [game, setGame] = useState<IGame>();
  const params = useParams();
  const gameRef = useRef<HTMLDivElement | null>(null);
  const [currentGame, setCurrentGame] = useState<{
    profile: IGameProfile;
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
      const res = await apiClient.get<{ game: IGame }>(
        `/gamification/games/${params.key}`,
      );
      const { game } = res.data;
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
      {game ? (
        <>
          {!currentGame ? (
            <>
              <div className="flex bg-white shadow-md rounded-2xl text-gray-900">
                <div className="rounded-lg w-32 h-32 overflow-hidden">
                  <img
                    src={`/games/${game.key}.png`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xl font-medium">{game.name}</div>
                  <div className="mt-2 text-xl font-medium">
                    XP: {game.profile.exp}
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-gray-200 shadow-md rounded-2xl text-gray-900">
                <div className="text-xl font-medium">Stages</div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {game.stages.map((stage) => (
                    <div
                      key={stage.key}
                      className="w-full p-4 bg-white shadow rounded-2xl text-gray-900"
                    >
                      <div className="text-center text-lg text-gray-500 italic font-medium">
                        {stage.key}
                      </div>
                      <div className="mt-1 text-center text-xl font-medium">
                        {stage.name}
                      </div>
                      <div className="mt-1 text-center text-lg text-gray-500 italic font-medium">
                        Age: {stage.age_min} - {stage.age_max}
                      </div>
                      <button
                        onClick={() => {
                          setCurrentGame({
                            game: game,
                            stage: stage,
                            profile: game.profile,
                          });
                        }}
                        className="mt-4 py-2 text-center text-xl font-medium rounded-md bg-green-500 hover:bg-green-400 w-full text-white"
                      >
                        PLAY
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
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
        </>
      ) : (
        <div className="text-center text-xl font-medium">Loading...</div>
      )}
    </PageLayout>
  );
}
