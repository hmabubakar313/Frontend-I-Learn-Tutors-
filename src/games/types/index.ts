import type { UserData } from "@clerk/types";

export enum GameKeys {
  MATH_KINGDOM = "math_kingdom",
}

export enum GameStageKeys {
  KS1 = "KS1",
  KS2 = "KS2",
  KS3 = "KS3",
  KS4 = "KS4",
}

export enum QuestionCategory {
  addition = "addition",
  subtraction = "subtraction",
  multiplication = "multiplication",
  division = "division",
  geometry = "geometry",
  algebra = "algebra",
  percentage = "percentage",
}

export enum QuestionType {
  choice = "choice",
  writing = "writing",
}

export enum QuestionDifficulty {
  easy = "easy",
  medium = "medium",
  hard = "hard",
  expert = "expert",
}

export interface IGameProfile {
  user_id: string;
  user: UserData;
  exp: number;
  streak: number;
}

export interface IUserGameProgress {
  game_id: string;
  user_id: string;
  current_stage: string;
  current_progress?: number;
}

export interface IGame {
  _id: string;
  key: string;
  name: string;
  stages: IGameStage[];
  profile: IGameProfile;
}

export interface IGameStage {
  _id: string;
  game_id: string;
  key: string;
  name: string;
  age_min: number;
  age_max: number;
}

export interface IGameQuestion {
  _id: string;
  stage_id: string;
  type: QuestionType;
  category: QuestionCategory;
  difficulty: QuestionDifficulty;
  question: string;
  answer: string;
  options: string[];
  duration: number;
  hints: string[];
  hint_cost: number;
  reward_exp: number;
}
