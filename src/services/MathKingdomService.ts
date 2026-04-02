import type {
  EQuestionTypes,
  IGameLevel,
  IGameQuestion,
  IGameStage,
} from "@/types/gamification";
import { apiClient } from "./api";

class MathKingdomService {
  addGameStage = async (data: { name: string }) => {
    return apiClient
      .post<{
        message: string;
      }>(`/gamification/math_kingdom/admin/add_stage`, data)
      .then((res) => {
        return res.data;
      });
  };

  deleteStage = async (id: string) => {
    return apiClient
      .delete<{
        message: string;
      }>(`/gamification/math_kingdom/admin/stages/${id}`)
      .then((res) => {
        return res.data;
      });
  };

  getGameStages = async () => {
    return apiClient
      .get<{ stages: IGameStage[] }>(`/gamification/math_kingdom/admin/stages`)
      .then((res) => {
        return res.data;
      });
  };

  addOneLevel = async (stageId: string) => {
    return apiClient
      .post<{
        message: string;
      }>(`/gamification/math_kingdom/admin/stages/${stageId}/add_level`)
      .then((res) => {
        return res.data;
      });
  };

  deleteOneLevel = async (stageId: string) => {
    return apiClient
      .delete<{
        message: string;
      }>(`/gamification/math_kingdom/admin/stages/${stageId}/delete_level`)
      .then((res) => {
        return res.data;
      });
  };

  getGameLevels = async (stageId: string) => {
    return apiClient
      .get<{
        levels: IGameLevel[];
      }>(`/gamification/math_kingdom/admin/stages/${stageId}/levels`)
      .then((res) => {
        return res.data;
      });
  };

  addGameQuestion = async (
    levelId: string,
    data: {
      question: string;
      answer: string;
      type: EQuestionTypes;
      options?: string[];
      duration?: number;
      hints?: string[];
      hint_cost?: number;
      reward_credits?: number;
    },
  ) => {
    return apiClient
      .post<{
        message: string;
      }>(
        `/gamification/math_kingdom/admin/levels/${levelId}/add_question`,
        data,
      )
      .then((res) => {
        return res.data;
      });
  };

  getGameQuestions = async (levelId: string) => {
    return apiClient
      .get<{
        questions: IGameQuestion[];
      }>(`/gamification/math_kingdom/admin/levels/${levelId}/questions`)
      .then((res) => {
        return res.data;
      });
  };

  updateGameQuestion = async (
    questionId: string,
    data: {
      question: string;
      answer: string;
      type: EQuestionTypes;
      options?: string[];
      duration?: number;
      hints?: string[];
      hint_cost?: number;
      reward_credits?: number;
    },
  ) => {
    return apiClient
      .put<{
        message: string;
      }>(
        `/gamification/math_kingdom/admin/questions/${questionId}/add_question`,
        data,
      )
      .then((res) => {
        return res.data;
      });
  };

  deleteGameQuestion = async (questionId: string) => {
    return apiClient
      .delete<{
        message: string;
      }>(`/gamification/math_kingdom/admin/questions/${questionId}/delete`)
      .then((res) => {
        return res.data;
      });
  };
}

const mathKingdomService = new MathKingdomService();

export default mathKingdomService;
