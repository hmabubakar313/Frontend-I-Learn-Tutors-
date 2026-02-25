import type { IGameLevel, IGameProfile, IGameQuestion, IGameStage } from "../../types";
import apiClient from "./apiClient";

class MathKingdomService {
	getGameStages = async () => {
		return apiClient.get<{ profile: IGameProfile; stages: IGameStage[] }>(`/gamification/math_kingdom/stages`).then((res) => {
			const { stages } = res.data;
			return stages;
		});
	};

	getGameLevels = async (stageId: string) => {
		return apiClient.get<{ stage: IGameStage; levels: IGameLevel[] }>(`/gamification/math_kingdom/stages/${stageId}/levels`).then((res) => {
			const { levels } = res.data;
			return levels;
		});
	};

	getGameQuestion = async (levelId: string, questionIndex: number) => {
		return apiClient.get<{ question: IGameQuestion }>(`/gamification/math_kingdom/levels/${levelId}/question?question_index=${questionIndex}`).then((res) => {
			const { question } = res.data;
			return question;
		});
	};

	getQuestionHint = async (questionId: string, hintIndex: number) => {
		return apiClient.post<{ hint: string; credits: number }>(`/gamification/math_kingdom/questions/${questionId}/get_hint?index=${hintIndex}`).then((res) => {
			return res.data;
		});
	};

	checkQuestionAnswer = async (questionId: string, selectedAnswer: string, questionIndex: number) => {
		return await apiClient
			.post<{
				correct: boolean;
				exp: number;
				answer: string;
				message: string;
				has_next: boolean;
			}>(`/gamification/math_kingdom/questions/${questionId}/check_result?answer=${selectedAnswer}&question_index=${questionIndex}`)
			.then((res) => {
				return res.data;
			});
	};
}

const mathKingdomService = new MathKingdomService();

export default mathKingdomService;
