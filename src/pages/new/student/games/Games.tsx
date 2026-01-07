import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/app-layout/PageLayout";
import type { IGame } from "@/games/types";
import { apiClient, BACKEND_URL } from "@/services/api";

export default function GamesPage() {
  const [games, setGames] = useState<IGame[]>([]);

  // Fetch upcoming sessions
  const fetchGames = async () => {
    try {
      const res = await apiClient.get<{
        games: IGame[];
        profile: any;
        total: number;
      }>(`/gamification/games`);
      const { games, profile, total } = res.data;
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
            className="w-full h-52 p-4 bg-white shadow-md rounded-2xl text-gray-900"
          >
            <div className="text-center text-xl font-medium">{game.name}</div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
