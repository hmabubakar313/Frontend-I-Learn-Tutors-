import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import EarlyYearIcon from "@/assets/icons/avatar/a-level.svg?react";
import KeyStage1Icon from "@/assets/icons/avatar/ai-bot.svg?react";
import KeyStage4Icon from "@/assets/icons/avatar/maddle-ai.svg?react";
import KeyStage5Icon from "@/assets/icons/avatar/maddle-ai.svg?react";
import KeyStage2Icon from "@/assets/icons/avatar/stage-2.svg?react";
import ArtDesignIcon from "@/assets/icons/courses/art_and_design_icon.svg?react";

import CommunicationAndLanguageIcon from "@/assets/icons/courses/communication_and_language.svg?react";
import ComputingIcon from "@/assets/icons/courses/computing_icon.svg?react";
import DesignTechIcon from "@/assets/icons/courses/design_and_tech_icon.svg?react";
import ExpressArtIcon from "@/assets/icons/courses/expressive_art.svg?react";
import GeographyIcon from "@/assets/icons/courses/geography_icon.svg?react";
import HistoryIcon from "@/assets/icons/courses/history_icon.svg?react";
import LiteracyIcon from "@/assets/icons/courses/literacy.svg?react";
import MathIcon from "@/assets/icons/courses/mathematics.svg?react";
import ModernForeignLanIcon from "@/assets/icons/courses/modern_foreign_languages.svg?react";
import MusicIcon from "@/assets/icons/courses/music_icon.svg?react";
import PersonalSocialIcon from "@/assets/icons/courses/personal_social.svg?react";
import PhysicalDevelopmentIcon from "@/assets/icons/courses/physical_development.svg?react";
import PhysicalEduIcon from "@/assets/icons/courses/physical_edu_icon.svg?react";
import PsheIcon from "@/assets/icons/courses/pshe_icon.svg?react";
import ReligiousEduIcon from "@/assets/icons/courses/religious_edu_icon.svg?react";
import ScienceIcon from "@/assets/icons/courses/science_icon.svg?react";
import UnderstandingIcon from "@/assets/icons/courses/understanding_world.svg?react";
import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";

interface OptionsWithIcon extends AutocompleteOption {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
  sub_label?: string;
  core_subjects?: boolean;
}
// new KEY STAGES

export const keyStageOptionsWithIcon: Omit<OptionsWithIcon, "sub_label">[] = [
  {
    value: "key_stage_early_years",
    label: "early_years",
    bgColor: "aLevels_bg",
    textColor: "aLevels_text",
    icon: EarlyYearIcon,
  },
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
    icon: KeyStage4Icon,
  },
  {
    value: "key_stage_4",
    label: "stage_4",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    icon: KeyStage5Icon,
  },
];

const SUBJECTS: Record<string, OptionsWithIcon> = {
  english: {
    value: "english",
    label: "english.label",
    sub_label: "english.sub_label",
    icon: LiteracyIcon,
    core_subjects: true,
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },

  mathematics: {
    value: "mathematics",
    label: "mathematics.label",
    sub_label: "mathematics.sub_label",
    icon: MathIcon,
    core_subjects: true,
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },

  science: {
    value: "science",
    label: "science.label",
    sub_label: "science.sub_label",
    icon: ScienceIcon,
    core_subjects: true,
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },

  music: {
    value: "music",
    label: "music.label",
    sub_label: "music.sub_label",
    icon: MusicIcon,
    core_subjects: false,
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },

  pshe: {
    value: "pshe",
    label: "pshe.label",
    sub_label: "pshe.sub_label",
    icon: PsheIcon,
    core_subjects: false,
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },

  religious_education: {
    value: "religious_education",
    label: "religious_education.label",
    sub_label: "religious_education.sub_label",
    icon: ReligiousEduIcon,
    core_subjects: false,
    bgColor: "stage4_bg",
    textColor: "stage4_text",
  },

  history: {
    value: "history",
    label: "history.label",
    sub_label: "history.sub_label",
    icon: HistoryIcon,
    core_subjects: false,
    bgColor: "stage4_bg",
    textColor: "stage4_text",
  },

  geography: {
    value: "geography",
    label: "geography.label",
    sub_label: "geography.sub_label",
    icon: GeographyIcon,
    core_subjects: false,
    bgColor: "aLevels_bg",
    textColor: "aLevels_text",
  },

  art_and_design: {
    value: "art_and_design",
    label: "art_and_design.label",
    sub_label: "art_and_design.sub_label",
    icon: ArtDesignIcon,
    core_subjects: false,
    bgColor: "university_bg",
    textColor: "university_text",
  },

  design_and_technology: {
    value: "design_and_technology",
    label: "design_and_technology.label",
    sub_label: "design_and_technology.sub_label",
    icon: DesignTechIcon,
    core_subjects: false,
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },

  computing: {
    value: "computing",
    label: "computing.label",
    sub_label: "computing.sub_label",
    icon: ComputingIcon,
    core_subjects: false,
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },

  physical_education: {
    value: "physical_education",
    label: "physical_education.label",
    sub_label: "physical_education.sub_label",
    icon: PhysicalEduIcon,
    core_subjects: false,
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },

  modern_foreign_languages: {
    value: "modern_foreign_languages",
    label: "modern_foreign_languages.label",
    sub_label: "modern_foreign_languages.sub_label",
    icon: ModernForeignLanIcon,
    core_subjects: false,
    bgColor: "stage4_bg",
    textColor: "stage4_text",
  },

  communication_and_language: {
    value: "communication_and_language",
    label: "communication_and_language.label",
    sub_label: "communication_and_language.sub_label",
    icon: CommunicationAndLanguageIcon,
    core_subjects: true,
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },

  physical_development: {
    value: "physical_development",
    label: "physical_development.label",
    sub_label: "physical_development.sub_label",
    icon: PhysicalDevelopmentIcon,
    core_subjects: true,
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },

  personal_social_and_emotional_development: {
    value: "personal_social_and_emotional_development",
    label: "personal_social_and_emotional_development.label",
    sub_label: "personal_social_and_emotional_development.sub_label",
    icon: PersonalSocialIcon,
    core_subjects: true,
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },

  understanding_the_world: {
    value: "understanding_the_world",
    label: "understanding_the_world.label",
    sub_label: "understanding_the_world.sub_label",
    icon: UnderstandingIcon,
    core_subjects: true,
    bgColor: "aLevels_bg",
    textColor: "aLevels_text",
  },

  expressive_arts_and_design: {
    value: "expressive_arts_and_design",
    label: "expressive_arts_and_design.label",
    sub_label: "expressive_arts_and_design.sub_label",
    icon: ExpressArtIcon,
    core_subjects: true,
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },
  literacy: {
    value: "literacy",
    label: "literacy.label",
    sub_label: "literacy.sub_label",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    icon: LiteracyIcon,
    core_subjects: true,
  },
  pshe_and_citizenship: {
    value: "pshe_and_citizenship",
    label: "pshe_and_citizenship.label",
    sub_label: "pshe_and_citizenship.sub_label",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
    icon: PsheIcon,
    core_subjects: true,
  },
};

const STAGE_SUBJECTS: Record<string, (keyof typeof SUBJECTS)[]> = {
  key_stage_early_years: [
    "communication_and_language",
    "physical_development",
    "personal_social_and_emotional_development",
    "literacy",
    "understanding_the_world",
    "expressive_arts_and_design",
    "mathematics",
    "modern_foreign_languages",
  ],

  key_stage_1: [
    "english",
    "mathematics",
    "science",
    "music",
    "pshe",
    "religious_education",
    "history",
    "geography",
    "art_and_design",
    "design_and_technology",
    "computing",
    "physical_education",
  ],

  key_stage_2: [
    "english",
    "mathematics",
    "science",
    "music",
    "pshe",
    "religious_education",
    "history",
    "geography",
    "art_and_design",
    "design_and_technology",
    "computing",
    "physical_education",
    "modern_foreign_languages",
  ],

  key_stage_3: [
    "english",
    "mathematics",
    "science",
    "physical_education",
    "history",
    "geography",
    "art_and_design",
    "design_and_technology",
    "pshe",
    "religious_education",
    "modern_foreign_languages",
    "music",
  ],

  key_stage_4: [
    "english",
    "mathematics",
    "science",
    "physical_education",
    "pshe_and_citizenship",
  ],
};

export const coursesByStage: Record<string, OptionsWithIcon[]> =
  Object.fromEntries(
    Object.entries(STAGE_SUBJECTS).map(([stage, subjects]) => [
      stage,
      subjects.map((key) => ({
        ...SUBJECTS[key],
      })),
    ]),
  );
