import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import KeyStage5Icon from "@/assets/icons/avatar/a-level.svg?react";
import KeyStage1Icon from "@/assets/icons/avatar/ai-bot.svg?react";
import KeyStage6Icon from "@/assets/icons/avatar/braintree-ai.svg?react";
import KeyStage4Icon from "@/assets/icons/avatar/maddle-ai.svg?react";
import KeyStage2Icon from "@/assets/icons/avatar/stage-2.svg?react";
import KeyStage3Icon from "@/assets/icons/avatar/stage-3.svg?react";
import ChemistryGuideIcon from "@/assets/icons/subjects/chemistry.svg?react";
import HistoryIcon from "@/assets/icons/subjects/history.svg?react";
import MathWorksheetsIcon from "@/assets/icons/subjects/math.svg?react";
import MicrobialIcon from "@/assets/icons/subjects/microbial.svg?react";
import ReadingMaterialIcon from "@/assets/icons/subjects/reading.svg?react";
import ScienceLabsIcon from "@/assets/icons/subjects/science-labs.svg?react";
import VisualLearningIcon from "@/assets/icons/subjects/visual-learning.svg?react";
import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";

type LessonKeysProps = {
  id: number;
  title: string;
  label: string;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
}[];

interface OptionsWithIcon extends AutocompleteOption {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
}
export const lessonKeys: LessonKeysProps = [
  {
    id: 1,
    title: "math_worksheet",
    label: "math_worksheet_label",
    bgColor: "stage3_bg",
    textColor: "stage3_text",
    icon: MathWorksheetsIcon,
  },
  {
    id: 2,
    title: "reading_materials",
    label: "reading_materials_label",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
    icon: ReadingMaterialIcon,
  },
  {
    id: 3,
    title: "Chemistry_guide",
    label: "Chemistry_guide_label",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
    icon: ChemistryGuideIcon,
  },
  {
    id: 4,
    title: "visual_learning",
    label: "visual_learning_label",
    bgColor: "stage3_bg",
    textColor: "stage3_text",
    icon: VisualLearningIcon,
  },
  {
    id: 5,
    title: "science_labs",
    label: "science_labs_label",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
    icon: ScienceLabsIcon,
  },
  {
    id: 6,
    title: "history",
    label: "history_label",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    icon: HistoryIcon,
  },
  {
    id: 7,
    title: "microbial_worksheets",
    label: "microbial_worksheets_label",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
    icon: MicrobialIcon,
  },
];

export const keyStageOptionsWithIcon: OptionsWithIcon[] = [
  {
    value: "key_stage_1",
    label: "stage_1",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
    icon: KeyStage1Icon,
  },
  {
    value: "key_stage_2",
    label: "stage_2",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
    icon: KeyStage2Icon,
  },
  {
    value: "key_stage_3",
    label: "stage_3",
    bgColor: "stage3_bg",
    textColor: "stage3_text",
    icon: KeyStage3Icon,
  },
  {
    value: "key_stage_4",
    label: "stage_4",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    icon: KeyStage4Icon,
  },
  {
    value: "a_levels",
    label: "a_levels",
    bgColor: "aLevels_bg",
    textColor: "aLevels_text",
    icon: KeyStage5Icon,
  },
  {
    value: "university",
    label: "university",
    bgColor: "university_bg",
    textColor: "university_text",
    icon: KeyStage6Icon,
  },
];

export const studyMaterialTabs = [
  {
    value: "ALL",
    label: "common:study_material_tabs:all",
  },
  {
    value: "English",
    label: "common:study_material_tabs:english",
  },
  {
    value: "History",
    label: "common:study_material_tabs:history",
  },
  {
    value: "Math",
    label: "common:study_material_tabs:math",
  },
  {
    value: "Science",
    label: "common:study_material_tabs:science",
  },
];
