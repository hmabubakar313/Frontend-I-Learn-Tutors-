import type { Theme } from "@mui/material";
import AssignmentIcon from "@/assets/icons/assignments.svg?react";
import CourseIcon from "@/assets/icons/graduation.svg?react";
import StreakIcon from "@/assets/icons/rocket.svg?react";
import TaskIcon from "@/assets/icons/task.svg?react";

export type ProgressType =
  | "assignment"
  | "course"
  | "streak"
  | "task"
  | "default";

export interface ProgressConfig {
  icon: React.FC<React.SVGProps<SVGSVGElement>> | null;
  colorKey: keyof Theme["palette"]["progress_bar"]; // key in theme.palette.progress
}

export const progressConfig: Record<ProgressType, ProgressConfig> = {
  assignment: {
    icon: AssignmentIcon,
    colorKey: "accent1",
  },
  course: {
    icon: CourseIcon,
    colorKey: "accent2",
  },
  streak: {
    icon: StreakIcon,
    colorKey: "accent3",
  },
  task: {
    icon: TaskIcon,
    colorKey: "accent2",
  },
  default: {
    icon: null,
    colorKey: "accent4",
  },
};
