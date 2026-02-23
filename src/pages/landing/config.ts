import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import CommunityIcon from "@/assets/icons/landing/community.svg?react";
import EducationIcon from "@/assets/icons/landing/education.svg?react";
import TransparencyIcon from "@/assets/icons/landing/transparency.svg?react";
import AssignmentIcon from "@/assets/icons/sidebar/assignments.svg?react";
import DashboardIcon from "@/assets/icons/sidebar/dashboard.svg?react";
import DonateIcon from "@/assets/icons/sidebar/donate.svg?react";
import LibraryIcon from "@/assets/icons/sidebar/library.svg?react";
import WorksheetIcon from "@/assets/icons/sidebar/worksheet.svg?react";
import AchievementTracking from "@/assets/images/landing/achievement.png";
import AssessmentTools from "@/assets/images/landing/assessment.png";
import ExpertTutor from "@/assets/images/landing/expert-tutors.png";
import PracticeResources from "@/assets/images/landing/practice.png";
import FlexibleScheduling from "@/assets/images/landing/scheduling.png";
import VideoSessions from "@/assets/images/landing/video-sessions.png";

export interface NavbarItemConfig {
  label: string;
  path?: string;
  Icon?: FunctionComponent<SVGProps<SVGSVGElement>>;
}

export interface CommonCardConfig {
  id: number;
  title: string;
  description: string;
  Icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["semantic"];
}

export const navItems: NavbarItemConfig[] = [
  { label: "nav-items.home", path: "/", Icon: DashboardIcon },
  { label: "nav-items.my-plans", path: "/subscription", Icon: AssignmentIcon },
  { label: "nav-items.donate", path: "/donate", Icon: DonateIcon },
  {
    label: "nav-items.assignments",
    path: "/assignment-help",
    Icon: LibraryIcon,
  },
  {
    label: "nav-items.worksheets",
    path: "/printable-worksheets",
    Icon: WorksheetIcon,
  },
];

export const missionHighlightsItems: CommonCardConfig[] = [
  {
    id: 1,
    title: "education_for_all.title",
    description: "education_for_all.description",
    Icon: EducationIcon,
    bgColor: "accent1",
  },
  {
    id: 2,
    title: "community_impact.title",
    description: "community_impact.description",
    Icon: CommunityIcon,
    bgColor: "accent5",
  },
  {
    id: 3,
    title: "transparency.title",
    description: "transparency.description",
    Icon: TransparencyIcon,
    bgColor: "accent4",
  },
];

export interface LearningJourneyCardConfig
  extends Omit<CommonCardConfig, "bgColor" | "textColor" | "Icon"> {
  bgColor: string;
  textColor: string;
  icon: string;
}

export const learningJourneySteps: LearningJourneyCardConfig[] = [
  {
    id: 1,
    title: "expert-tutors.title",
    description: "expert-tutors.description",
    icon: ExpertTutor,
    bgColor: "#D3F9D8",
    textColor: "#287C74",
  },
  {
    id: 2,
    title: "achievement-tracking.title",
    description: "achievement-tracking.description",
    icon: AchievementTracking,
    bgColor: "#F9ECFF",
    textColor: "#A168BE",
  },
  {
    id: 3,
    title: "video-sessions.title",
    description: "video-sessions.description",
    icon: VideoSessions,
    bgColor: "#FBF1E9",
    textColor: "#FF9F01",
  },
  {
    id: 4,
    title: "flexible-scheduling.title",
    description: "flexible-scheduling.description",
    icon: FlexibleScheduling,
    bgColor: "#EAF5FF",
    textColor: "#0077DD",
  },
  {
    id: 5,
    title: "practice-resources.title",
    description: "practice-resources.description",
    icon: PracticeResources,
    bgColor: "#FEE1E1",
    textColor: "#D95327",
  },
  {
    id: 6,
    title: "assessment-tools.title",
    description: "assessment-tools.description",
    icon: AssessmentTools,
    bgColor: "#D3F9D8",
    textColor: "#287C74",
  },
];
