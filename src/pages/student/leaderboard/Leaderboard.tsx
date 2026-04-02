import { useEffect, useState } from "react";
import PageLayout from "@/app-layout/PageLayout";
import XpIcon from "@/assets/icons/xp_icon.svg";
import { apiClient } from "@/services/api";
import type { ILbRankItem } from "@/types/gamification";
import TopRanking from "./Ranking";

export default function Leaderboard() {
  const [rankings, setRankings] = useState<ILbRankItem[]>([]);

  // Fetch upcoming sessions
  const fetchLeaderboard = async () => {
    try {
      const res = await apiClient.get<{ leaderboard: ILbRankItem[] }>(
        `/gamification/leaderboard`,
      );
      const { leaderboard } = res.data;
      setRankings(leaderboard);
    } catch (err) {
      console.error("Error fetching games:", err);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <PageLayout title="Leaderboard">
      <div className="w-full">
        <TopRanking rankings={rankings} />
      </div>
      <div className="mt-5 w-full">
        <div className="w-full rounded-3xl overflow-hidden bg-white border shadow p-4">
          {rankings.map((rank, index) => (
            <div
              className="mb-2 last:mb-0 flex items-center justify-between px-3 py-2 even:bg-orange-200 odd:bg-green-200 rounded-xl border-gray-300"
              key={index}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <div className="px-4 py-2 rounded-full bg-white">
                    {index + 1}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white overflow-hidden">
                    <img src={rank.avatar} alt="" className="object-cover" />
                  </div>
                </div>
                <div className="text-lg font-medium">{rank.name}</div>
              </div>
              <div className="text-lg font-medium flex gap-1">
                <img src={XpIcon} alt="" />
                {rank.credits} XP
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
