import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/app-layout/PageLayout";
import type { IGame } from "@/games/types";
import { apiClient } from "@/services/api";

export default function GamesPage() {
  const [games, setGames] = useState<IGame[]>([]);

  // Fetch upcoming sessions
  const fetchGames = async () => {
    try {
      const res = await apiClient.get<{
        games: IGame[];
        total: number;
      }>(`/gamification/games`);
      const { games, total } = res.data;
      setGames(games);
    } catch (err) {
      console.error("Error fetching games:", err);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  return (
    <PageLayout title="Games">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {games.map((game) => (
          <Link
            key={game.key}
            to={`/new/gamification/games/${game.key}`}
            className="w-full bg-white shadow-md rounded-2xl text-gray-900"
          >
            <div className="rounded-t-2xl h-32 overflow-hidden">
              <img
                src={`/games/${game.key}.png`}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 text-center text-xl font-medium">
              {game.name}
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
