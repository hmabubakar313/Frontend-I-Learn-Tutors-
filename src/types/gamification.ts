export enum EGameKeys {
  MATH_KINGDOM = "math_kingdom",
}

export enum EModelStatus {
  active = "active",
  draft = "draft",
  paused = "paused",
}

export enum EStageKeys {
  addition = "addition",
  subtraction = "subtraction",
  multiplication = "multiplication",
  fractions = "fractions",
  decimals = "decimals",
}

export enum EQuestionTypes {
  choice = "choice",
  writing = "writing",
}

export interface IGameProfile {
  user_id: string;
  user: {
    id: string;
    name: string;
  };
  exp: number;
  credits: number;
}

export interface IGameData {
  _id: string;
  key: string;
  name: string;
  profile?: IGameProfile;
}

export interface IGameStage {
  _id: string;
  key: string;
  name: string;
  status: EModelStatus;
  progress?: IUserStageProgress;
  total_levels?: number;
}

export interface IGameLevel {
  _id: string;
  stage_id: string;
  level: number;
  status: EModelStatus;
  questions_count: number;
}

export interface IGameQuestion {
  _id: string;
  level_id: string;
  type: EQuestionTypes;
  question: string;
  answer: string;
  options: string[];
  duration: number;
  hints: string[];
  hint_cost: number;
  reward_credits: number;
}

export interface IUserStageProgress {
  _id: string;
  stage_id: string;
  user_id: string;
  level_no: number;
  question_no: number;
  is_unlocked: true;
}

export interface ILbRankItem {
  _id: string;
  user_id: string;
  name: string;
  avatar: string;
  exp: number;
  credits: number;
}
