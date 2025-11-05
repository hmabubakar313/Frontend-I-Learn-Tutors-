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
          label: "sidebar.student.dashboard",
          role: "student",
          Icon: DashboardIcon,
        },
        {
          path: "/new/learning",
          label: "sidebar.student.learning_hub",
          role: "student",
          Icon: AssignmentIcon,
          children: [
            {
              label: "sidebar.student.learning_hub.assignment_help",
              path: "/new/learning/help",
              role: "student",
            },
            {
              label: "sidebar.student.learning_hub.superpower",
              path: "/new/learning/super",
              role: "student",
            },
            {
              label: "sidebar.student.learning_hub.interactive_lessons",
              path: "/new/learning/interactive",
              role: "student",
            },
          ],
        },
        {
          path: "/new/study",
          label: "sidebar.student.study_materials",
          role: "student",
          Icon: LibraryIcon,
        },
        {
          path: "/new/gamification",
          label: "sidebar.student.gamification",
          role: "student",
          Icon: GamificationIcon,
        },
        {
          path: "/new/teaching",
          label: "sidebar.student.live_tutoring",
          role: "student",
          Icon: TeachingIcon,
        },
        {
          path: "/new/student",
          label: "sidebar.student.student_tools",
          role: "student",
          Icon: StudentIcon,
        },
        {
          path: "/new/leaderboard",
          label: "sidebar.student.leaderboard",
          role: "student",
          Icon: AwardIcon,
        },
        {
          path: "/new/reading",
          label: "sidebar.student.reading",
          role: "student",
          Icon: ReadingIcon,
        },
        {
          path: "/new/setting",
          label: "sidebar.student.setting",
          role: "student",
          Icon: SettingIcon,
        },
      ];
    case "tutor":
      return [
        {
          path: appPath.TUTOR.DASHBOARD,
          label: "sidebar.tutor.dashboard",
          role: "tutor",
          Icon: DashboardIcon,
        },
        {
          path: appPath.TUTOR.LESSON_PLANNER,
          label: "sidebar.tutor.lesson_planner",
          role: "tutor",
          Icon: LessonIcon,
        },
        {
          path: appPath.TUTOR.STUDENT_PROGRESS,
          label: "sidebar.tutor.student_progress",
          role: "tutor",
          Icon: StudentIcon,
        },
        {
          path: appPath.TUTOR.ASSIGNMENTS,
          label: "sidebar.tutor.assignments",
          role: "tutor",
          Icon: AssignmentIcon,
        },
        {
          path: appPath.TUTOR.LIVE_TUTORING,
          label: "sidebar.tutor.live_tutoring",
          role: "tutor",
          Icon: TeachingIcon,
        },
        {
          path: appPath.TUTOR.SCHEDULE,
          label: "sidebar.tutor.schedule",
          role: "tutor",
          Icon: TeachingIcon,
        },
        {
          path: appPath.TUTOR.CHAT,
          label: "sidebar.tutor.chat",
          role: "tutor",
          Icon: ChatIcon,
        },
        {
          path: appPath.TUTOR.ACCOUNT_BILLING,
          label: "sidebar.tutor.setting",
          role: "tutor",
          Icon: SettingIcon,
        },
      ];
    case "parent":
      return [
        {
          path: appPath.PARENT.DASHBOARD,
          label: "sidebar.parent.dashboard",
          role: "parent",
          Icon: DashboardIcon,
        },
        {
          path: appPath.PARENT.TUTOR_UPDATES,
          label: "sidebar.parent.tutor_updates",
          role: "parent",
          Icon: AnnouncementIcon,
        },
        {
          path: appPath.PARENT.PROGRESS_REPORTS,
          label: "sidebar.parent.progress_reports",
          role: "parent",
          Icon: ReportIcon,
        },
        {
          path: appPath.PARENT.SCHEDULE,
          label: "sidebar.parent.schedule",
          role: "parent",
          Icon: TeachingIcon,
        },
        {
          path: appPath.PARENT.CHAT,
          label: "sidebar.parent.chat",
          role: "parent",
          Icon: ChatIcon,
        },
        {
          path: appPath.PARENT.ACCOUNT_BILLING,
          label: "sidebar.parent.setting",
          role: "parent",
          Icon: TeachingIcon,
        },
      ];
    default:
      return [];
  }
}
