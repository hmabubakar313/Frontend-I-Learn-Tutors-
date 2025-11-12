import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import BiologyIcon from "@/assets/icons/subjects/biology.svg?react";

import ChemistryIcon from "@/assets/icons/subjects/chemistry.svg?react";
import GeographyIcon from "@/assets/icons/subjects/geography.svg?react";
import MathIcon from "@/assets/icons/subjects/mathematics.svg?react";
import MathImage from "@/assets/images/math.svg";
import PhysicsImage from "@/assets/images/physics.svg";

export type SubjectType =
  | "MATH"
  | "PHYSICS"
  | "CHEMISTRY"
  | "BIOLOGY"
  | "HISTORY"
  | "GEOGRAPHY";

export interface SubjectConfig {
  subjectImage: string;
  textColor: keyof Theme["palette"]["progress_bar"];
}

export interface ScheduleSubjectConfig {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["semantic"];
}

export const subjectConfig: Record<SubjectType, SubjectConfig> = {
  MATH: {
    subjectImage: MathImage,
    textColor: "accent3",
  },
  PHYSICS: {
    subjectImage: PhysicsImage,
    textColor: "accent2",
  },
  BIOLOGY: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },
  CHEMISTRY: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },

  HISTORY: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },
  GEOGRAPHY: {
    subjectImage: PhysicsImage,
    textColor: "accent1",
  },
};

export const scheduleSubjectConfig: Partial<
  Record<SubjectType, ScheduleSubjectConfig>
> = {
  MATH: {
    icon: MathIcon,
    bgColor: "accent2",
  },
  CHEMISTRY: {
    icon: ChemistryIcon,
    bgColor: "accent4",
  },
  BIOLOGY: {
    icon: BiologyIcon,
    bgColor: "accent3",
  },
  GEOGRAPHY: {
    icon: GeographyIcon,
    bgColor: "accent1",
  },
};
