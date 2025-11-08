import AssignmentIcon from "@/assets/icons/assignments.svg?react";
import CourseIcon from "@/assets/icons/graduation.svg?react";
import StreakIcon from "@/assets/icons/rocket.svg?react";

export type ProgressType = "assignment" | "course" | "streak";

export interface ProgressConfig {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  colorKey: string; // key in theme.palette.progress
}

export const progressConfig: Record<ProgressType, ProgressConfig> = {
  assignment: {
    icon: AssignmentIcon,
    colorKey: "assignment",
  },
  course: {
    icon: CourseIcon,
    colorKey: "course",
  },
  streak: {
    icon: StreakIcon,
    colorKey: "streak",
  },
};
