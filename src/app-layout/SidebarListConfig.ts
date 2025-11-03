import type { FunctionComponent } from "react";
import AnnouncementIcon from "@/assets/icons/sidebar/announcement.svg?react";
import AssignmentIcon from "@/assets/icons/sidebar/assignments.svg?react";
import AwardIcon from "@/assets/icons/sidebar/award.svg?react";
import ChatIcon from "@/assets/icons/sidebar/chat.svg?react";
import DashboardIcon from "@/assets/icons/sidebar/dashboard.svg?react";
import GamificationIcon from "@/assets/icons/sidebar/gamification.svg?react";
import LessonIcon from "@/assets/icons/sidebar/lesson.svg?react";
import LibraryIcon from "@/assets/icons/sidebar/library.svg?react";
import ReadingIcon from "@/assets/icons/sidebar/reading.svg?react";
import ReportIcon from "@/assets/icons/sidebar/report.svg?react";
import SettingIcon from "@/assets/icons/sidebar/setting.svg?react";
import StudentIcon from "@/assets/icons/sidebar/student.svg?react";
import TeachingIcon from "@/assets/icons/sidebar/teaching.svg?react";
import { appPath } from "@/routes/appPaths";

export interface SidebarItemConfig {
  label: string;
  role: UserDTO["type"];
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
          role: "student",
          Icon: DashboardIcon,
        },
        {
          path: "/new/learning",
          label: "Learning Hub",
          role: "student",
          Icon: AssignmentIcon,
          children: [
            {
              label: "Assignment Help",
              path: "/new/learning/help",
              role: "student",
            },
            {
              label: "Super Power",
              path: "/new/learning/super",
              role: "student",
            },
            {
              label: "Interactive Lessons",
              path: "/new/learning/interactive",
              role: "student",
            },
          ],
        },
        {
          path: "/new/study",
          label: "Study Materials",
          role: "student",
          Icon: LibraryIcon,
        },
        {
          path: "/new/gamification",
          label: "Gamification",
          role: "student",
          Icon: GamificationIcon,
        },
        {
          path: "/new/teaching",
          label: "Live Tutoring",
          role: "student",
          Icon: TeachingIcon,
        },
        {
          path: "/new/student",
          label: "Live Tutoring",
          role: "student",
          Icon: StudentIcon,
        },
        {
          path: "/new/leaderboard",
          label: "Leaderboard",
          role: "student",
          Icon: AwardIcon,
        },
        {
          path: "/new/reading",
          label: "Reading",
          role: "student",
          Icon: ReadingIcon,
        },
        {
          path: "/new/setting",
          label: "Account & Billing",
          role: "student",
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
    case "parent":
      return [
        {
          path: appPath.PARENT.DASHBOARD,
          label: "Dashboard",
          role: "parent",
          Icon: DashboardIcon,
        },
        {
          path: appPath.PARENT.TUTOR_UPDATES,
          label: "Tutor Updates",
          role: "parent",
          Icon: AnnouncementIcon,
        },
        {
          path: appPath.PARENT.PROGRESS_REPORTS,
          label: "Progress Reports",
          role: "parent",
          Icon: ReportIcon,
        },
        {
          path: appPath.PARENT.SCHEDULE,
          label: "Schedule",
          role: "parent",
          Icon: TeachingIcon,
        },
        {
          path: appPath.PARENT.CHAT,
          label: "Chat",
          role: "parent",
          Icon: ChatIcon,
        },
        {
          path: appPath.PARENT.ACCOUNT_BILLING,
          label: "Schedule",
          role: "parent",
          Icon: TeachingIcon,
        },
      ];
    default:
      return [];
  }
}
