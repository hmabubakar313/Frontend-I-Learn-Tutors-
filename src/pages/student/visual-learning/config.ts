import type { Theme } from "@mui/material";
import History from "@/assets/images/visual-learning/history.png";
import Learn from "@/assets/images/visual-learning/learn.png";
import Mathematics from "@/assets/images/visual-learning/maths.png";
import Science from "@/assets/images/visual-learning/science.png";

interface IVisualLearningCardData {
  image: string;
  title: string;
  length: string;
  inProgress: number;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
}

export const visualLearningCardData: IVisualLearningCardData[] = [
  {
    image: History,
    title: "history",
    length: "4:04",
    inProgress: 0,
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },
  {
    image: Mathematics,
    title: "math",
    length: "3:30",
    inProgress: 45,
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },
  {
    image: Science,
    title: "science",
    length: "25:00",
    inProgress: 0,
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },
  {
    image: Learn,
    title: "learn",
    length: "30:00",
    inProgress: 30,
    bgColor: "stage4_bg",
    textColor: "stage4_text",
  },
  {
    image: History,
    title: "history",
    length: "4:04",
    inProgress: 0,
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },
];
