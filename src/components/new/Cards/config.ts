import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import BiologyIcon from "@/assets/icons/subjects/biology.svg?react";

import ChemistryIcon from "@/assets/icons/subjects/chemistry.svg?react";
import GeographyIcon from "@/assets/icons/subjects/geography.svg?react";
import MathIcon from "@/assets/icons/subjects/mathematics.svg?react";
import MathImage from "@/assets/images/math.svg";
import PhysicsImage from "@/assets/images/physics.svg";

export type SubjectType =
  | "maths"
  | "physics"
  | "chemistry"
  | "biology"
  | "history"
  | "geography";
export interface SubjectConfig {
  subjectImage: string;
  textColor: keyof Theme["palette"]["progress_bar"];
}

export interface ScheduleSubjectConfig {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["semantic"];
}

export const subjectConfig: Record<SubjectType, SubjectConfig> = {
  maths: {
    subjectImage: MathImage,
    textColor: "accent3",
  },
  physics: {
    subjectImage: PhysicsImage,
    textColor: "accent2",
  },
  biology: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },
  chemistry: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },

  history: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },
  geography: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },
};

export const scheduleSubjectConfig: Partial<
  Record<SubjectType, ScheduleSubjectConfig>
> = {
  maths: {
    icon: MathIcon,
    bgColor: "accent2",
  },
  chemistry: {
    icon: ChemistryIcon,
    bgColor: "accent4",
  },
  biology: {
    icon: BiologyIcon,
    bgColor: "accent3",
  },
  geography: {
    icon: GeographyIcon,
    bgColor: "accent1",
  },
};
