import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import KeyStage5Icon from "@/assets/icons/avatar/a-level.svg?react";
import KeyStage1Icon from "@/assets/icons/avatar/ai-bot.svg?react";
import KeyStage6Icon from "@/assets/icons/avatar/braintree-ai.svg?react";
import KeyStage4Icon from "@/assets/icons/avatar/maddle-ai.svg?react";
import KeyStage2Icon from "@/assets/icons/avatar/stage-2.svg?react";
import KeyStage3Icon from "@/assets/icons/avatar/stage-3.svg?react";
import AlgebraProblemsIcon from "@/assets/icons/subjects/algebra-problem.svg?react";
import DrawingIcon from "@/assets/icons/subjects/drawing.svg?react";
import GeneralKnowledgeIcon from "@/assets/icons/subjects/general-knowledge.svg?react";
import GeneralScienceIcon from "@/assets/icons/subjects/general-science.svg?react";
import ScienceLabs from "@/assets/icons/subjects/science-labs.svg?react";
import ShakespeareIcon from "@/assets/icons/subjects/shakespeare-essay.svg?react";

import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";

interface OptionsWithIcon extends AutocompleteOption {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
}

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

export const subjectOptions: Omit<OptionsWithIcon, "value">[] = [
  {
    label: "general_knowledge",
    bgColor: "stage3_bg",
    textColor: "stage3_text",
    icon: GeneralKnowledgeIcon,
  },
  {
    label: "shakespeare_essay",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
    icon: ShakespeareIcon,
  },
  {
    label: "drawing",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
    icon: DrawingIcon,
  },
  {
    label: "general_science",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    icon: GeneralScienceIcon,
  },
  {
    label: "science_labs",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
    icon: ScienceLabs,
  },
  {
    label: "algebra_problems",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
    icon: AlgebraProblemsIcon,
  },
];
