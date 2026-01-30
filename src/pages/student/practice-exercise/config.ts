import type { Theme } from "@mui/material";
import peAlphabets from "@/assets/images/practice-exercise/pe-alphabets.png";
import peCountTree from "@/assets/images/practice-exercise/pe-count-tree.png";
import peMagicHistory from "@/assets/images/practice-exercise/pe-magic-history.png";
import peScience from "@/assets/images/practice-exercise/pe-science.png";

export interface PracticeExerciseOption {
  label: string;
  image: string;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
}

export const practiceExerciseOptions: PracticeExerciseOption[] = [
  {
    label: "alphabets_rhyming",
    image: peAlphabets,
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },
  {
    label: "count_100_countdown",
    image: peCountTree,
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },
  {
    label: "science",
    image: peScience,
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },
  {
    label: "history",
    image: peMagicHistory,
    bgColor: "stage4_bg",
    textColor: "stage4_text",
  },
  {
    label: "alphabets_games",
    image: peAlphabets,
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },
];
