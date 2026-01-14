import PageLayout from "@/app-layout/PageLayout";
import { apiClient } from "@/services/api";
import { useEffect, useState } from "react";

type LbItem = {
	_id: string;
	name: string;
	exp: number;
};

export default function Leaderboard() {
	const [leaderboard, setLeaderboard] = useState<LbItem[]>([]);

	// Fetch upcoming sessions
	const fetchLeaderboard = async () => {
		try {
			const res = await apiClient.get<{ leaderboard: LbItem[] }>(`/gamification/leaderboard`);
			console.log(res.data);
			const { leaderboard } = res.data;
			setLeaderboard(leaderboard);
		} catch (err) {
			console.error("Error fetching games:", err);
		}
	};

	useEffect(() => {
		fetchLeaderboard();
	}, []);

	return (
		<PageLayout title="Leaderboard">
			<div className="mt-5 w-full">
				<div className="relative overflow-x-auto shadow-md sm:rounded-lg">
					<table className="w-full text-sm text-left rtl:text-right text-white">
						<thead className="text-xs uppercase bg-gray-300 text-gray-700">
							<tr className="bg-gray-100 border-b border-gray-200">
								<th className="w-32 px-6 py-4">#</th>
								<th className="px-6 py-3">Name</th>
								<th className="px-6 py-3 text-center">XP</th>
							</tr>
						</thead>
						<tbody className="text-gray-700">
							{leaderboard.map((user, index) => (
								<tr className="even:bg-gray-100 odd:bg-gray-200 border-b border-gray-300" key={index}>
									<td className="w-32 px-6 py-4">{index + 1}</td>
									<td className="px-6 py-4">{user.name}</td>
									<td className="px-6 py-4 text-center">{user.exp}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</PageLayout>
	);
}
