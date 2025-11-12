import type { Theme } from "@mui/material";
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
