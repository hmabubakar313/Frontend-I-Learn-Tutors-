import type { IGame, IGameProfile, IGameStage } from "../../types";
import apiClient from "./apiClient";

class GamesService {
	getGameProfile = async () => {
		return apiClient.get<{ profile: IGameProfile }>(`/gamification/profile`).then((res) => {
			const { profile } = res.data;
			return profile;
		});
	};

	getGames = async () => {
		return apiClient.get<{ games: IGame[] }>(`/gamification/games`).then((res) => {
			const { games } = res.data;
			return games;
		});
	};

	getGame = async (id: string) => {
		return apiClient.get<{ game: IGame }>(`/gamification/games/${id}`).then((res) => {
			const { game } = res.data;
			return game;
		});
	};
}

const gamesService = new GamesService();

export default gamesService;
