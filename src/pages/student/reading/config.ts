import type { Theme } from "@mui/material";
import History from "@/assets/images/visual-learning/history.png";
import Learn from "@/assets/images/visual-learning/learn.png";
import Mathematics from "@/assets/images/visual-learning/maths.png";
import Science from "@/assets/images/visual-learning/science.png";

export interface IReadingCardData {
  image: string;
  titleKey: string;
  size: string;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
  buttonTextKey: string;
}

export const readingCardData: IReadingCardData[] = [
  {
    image: History,
    titleKey: "topics.history",
    size: "3.5 MB",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    buttonTextKey: "read_online",
  },
  {
    image: Learn,
    titleKey: "topics.learn",
    size: "3.5 MB",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
    buttonTextKey: "read_online",
  },
  {
    image: Science,
    titleKey: "topics.science",
    size: "3.5 MB",
    bgColor: "stage3_bg",
    textColor: "stage3_text",
    buttonTextKey: "read_online",
  },
  {
    image: Mathematics,
    titleKey: "topics.maths",
    size: "3.5 MB",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
    buttonTextKey: "read_online",
  },
  {
    image: History,
    titleKey: "topics.history",
    size: "3.5 MB",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    buttonTextKey: "read_online",
  },
];
