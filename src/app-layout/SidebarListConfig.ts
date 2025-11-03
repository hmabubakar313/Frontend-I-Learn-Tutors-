import type { FunctionComponent } from "react";
import AssignmentIcon from "@/assets/icons/sidebar/assignments.svg?react";
import AwardIcon from "@/assets/icons/sidebar/award.svg?react";
import ChatIcon from "@/assets/icons/sidebar/chat.svg?react";
import DashboardIcon from "@/assets/icons/sidebar/dashboard.svg?react";
import GamificationIcon from "@/assets/icons/sidebar/gamification.svg?react";
import LessonIcon from "@/assets/icons/sidebar/lesson.svg?react";
import LibraryIcon from "@/assets/icons/sidebar/library.svg?react";
import ReadingIcon from "@/assets/icons/sidebar/reading.svg?react";
import SettingIcon from "@/assets/icons/sidebar/setting.svg?react";
import StudentIcon from "@/assets/icons/sidebar/student.svg?react";
import TeachingIcon from "@/assets/icons/sidebar/teaching.svg?react";
// import Dashboard from "@/pages/new/tutor/dashboard/Dashboard";
import { appPath } from "@/routes/appPaths";

export interface SidebarItemConfig {
  label: string;
  role: string;
  path?: string;
  Icon?: FunctionComponent;
  children?: SidebarItemConfig[];
  disabled?: boolean;
}

export interface UserDTO {
  username: string;
  type: "student" | "tutor" | "parent"; // update as needed
}

export function getSidebarListConfig(user?: UserDTO): SidebarItemConfig[] {
  if (!user) return [];

  switch (user.type) {
    case "student":
      return [
        {
          path: "/new/admin",
          label: "Dashboard",
          role: "admin",
          Icon: DashboardIcon,
        },
        {
          path: "/new/learning",
          label: "Learning Hub",
          role: "admin",
          Icon: AssignmentIcon,
          children: [
            {
              label: "Assignment Help",
              path: "/new/learning/help",
              role: "admin",
            },
            {
              label: "Super Power",
              path: "/new/learning/super",
              role: "admin",
            },
            {
              label: "Interactive Lessons",
              path: "/new/learning/interactive",
              role: "admin",
            },
          ],
        },
        {
          path: "/new/study",
          label: "Study Materials",
          role: "admin",
          Icon: LibraryIcon,
        },
        {
          path: "/new/gamification",
          label: "Gamification",
          role: "admin",
          Icon: GamificationIcon,
        },
        {
          path: "/new/teaching",
          label: "Live Tutoring",
          role: "admin",
          Icon: TeachingIcon,
        },
        {
          path: "/new/student",
          label: "Live Tutoring",
          role: "admin",
          Icon: StudentIcon,
        },
        {
          path: "/new/leaderboard",
          label: "Leaderboard",
          role: "admin",
          Icon: AwardIcon,
        },
        {
          path: "/new/reading",
          label: "Reading",
          role: "admin",
          Icon: ReadingIcon,
        },
        {
          path: "/new/setting",
          label: "Account & Billing",
          role: "admin",
          Icon: SettingIcon,
        },
      ];
    case "tutor":
      return [
        {
          path: appPath.TUTOR.DASHBOARD,
          label: "Dashboard",
          role: "tutor",
          Icon: DashboardIcon,
        },
        {
          path: appPath.TUTOR.LESSON_PLANNER,
          label: "Lesson Planner",
          role: "tutor",
          Icon: LessonIcon,
        },
        {
          path: appPath.TUTOR.STUDENT_PROGRESS,
          label: "Student Progress",
          role: "tutor",
          Icon: StudentIcon,
        },
        {
          path: appPath.TUTOR.ASSIGNMENTS,
          label: "Assignment",
          role: "tutor",
          Icon: AssignmentIcon,
        },
        {
          path: appPath.TUTOR.LIVE_TUTORING,
          label: "Live Tutoring",
          role: "tutor",
          Icon: TeachingIcon,
        },
        {
          path: appPath.TUTOR.SCHEDULE,
          label: "Schedule",
          role: "tutor",
          Icon: TeachingIcon,
        },
        {
          path: appPath.TUTOR.CHAT,
          label: "Chat",
          role: "tutor",
          Icon: ChatIcon,
        },
        {
          path: appPath.TUTOR.ACCOUNT_BILLING,
          label: "Account & Billing",
          role: "tutor",
          Icon: SettingIcon,
        },
      ];
    default:
      return [];
  }
}
