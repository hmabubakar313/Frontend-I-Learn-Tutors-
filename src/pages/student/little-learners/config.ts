import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
// import KeyStage5Icon from "@/assets/icons/avatar/a-level.svg?react";
// import KeyStage1Icon from "@/assets/icons/avatar/ai-bot.svg?react";
// import KeyStage6Icon from "@/assets/icons/avatar/braintree-ai.svg?react";
// import KeyStage4Icon from "@/assets/icons/avatar/maddle-ai.svg?react";
// import KeyStage2Icon from "@/assets/icons/avatar/stage-2.svg?react";
// import KeyStage3Icon from "@/assets/icons/avatar/stage-3.svg?react";
import MathsSvg from "@/assets/icons/subjects/little-learners-123.svg?react";
import AlphabetsSvg from "@/assets/icons/subjects/little-learners-alphabets.svg?react";
import PuzzlesSvg from "@/assets/icons/subjects/little-learners-puzzles.svg?react";
import ShapesSvg from "@/assets/icons/subjects/little-learners-shapes.svg?react";
import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";

interface OptionsWithIcon extends AutocompleteOption {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
}

// export const keyStageOptionsWithIcon: OptionsWithIcon[] = [
//   {
//     value: "key_stage_1",
//     label: "stage_1",
//     bgColor: "stage1_bg",
//     textColor: "stage1_text",
//     icon: KeyStage1Icon,
//   },
//   {
//     value: "key_stage_2",
//     label: "stage_2",
//     bgColor: "stage2_bg",
//     textColor: "stage2_text",
//     icon: KeyStage2Icon,
//   },
//   {
//     value: "key_stage_3",
//     label: "stage_3",
//     bgColor: "stage3_bg",
//     textColor: "stage3_text",
//     icon: KeyStage3Icon,
//   },
//   {
//     value: "key_stage_4",
//     label: "stage_4",
//     bgColor: "stage4_bg",
//     textColor: "stage4_text",
//     icon: KeyStage4Icon,
//   },
//   {
//     value: "a_levels",
//     label: "a_levels",
//     bgColor: "aLevels_bg",
//     textColor: "aLevels_text",
//     icon: KeyStage5Icon,
//   },
//   {
//     value: "university",
//     label: "university",
//     bgColor: "university_bg",
//     textColor: "university_text",
//     icon: KeyStage6Icon,
//   },
// ];

interface SubjectOptions extends Omit<OptionsWithIcon, "value"> {
  ageRange: string;
}

export const subjectOptions: SubjectOptions[] = [
  {
    label: "A_to_Z_Alphabets",
    ageRange: "5-7",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
    icon: AlphabetsSvg,
  },
  {
    label: "Number_Tracing",
    ageRange: "5-7",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
    icon: MathsSvg,
  },
  {
    label: "Shape_Matching",
    ageRange: "5-7",
    bgColor: "stage3_bg",
    textColor: "stage3_text",
    icon: ShapesSvg,
  },
  {
    label: "Puzzles_for_Kids",
    ageRange: "5-7",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    icon: PuzzlesSvg,
  },
];
