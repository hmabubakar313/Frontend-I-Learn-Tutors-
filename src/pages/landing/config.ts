import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import GCSEIcon from "@/assets/icons/avatar/a-level.svg?react";
import Keystage1Icon from "@/assets/icons/avatar/ai-bot.svg?react";
import Keystage2Icon from "@/assets/icons/avatar/stage-2.svg?react";
import Keystage3Icon from "@/assets/icons/avatar/stage-3.svg?react";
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
import { DirectImpactSVG, MeasurableSVG, TranparentSVG } from "./SVGIcons";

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
  bgColor?: keyof Theme["palette"]["semantic"];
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

interface NationalCurriculumItemConfig
  extends Omit<CommonCardConfig, "bgColor"> {
  bgColor: keyof Theme["palette"]["keystage"];
  tag: string;
}

export const nationalCurriculumItems: NationalCurriculumItemConfig[] = [
  {
    id: 1,
    title: "key-stage-1.title",
    description: "key-stage-1.description",
    bgColor: "aLevels_bg",
    tag: "key-stage-1.tag",
    Icon: Keystage1Icon,
  },
  {
    id: 2,
    title: "key-stage-2.title",
    description: "key-stage-2.description",
    bgColor: "stage4_bg",
    tag: "key-stage-2.tag",
    Icon: Keystage2Icon,
  },
  {
    id: 3,
    title: "key-stage-3.title",
    description: "key-stage-3.description",
    bgColor: "stage3_bg",
    tag: "key-stage-3.tag",
    Icon: Keystage3Icon,
  },
  {
    id: 4,
    title: "gcse.title",
    description: "gcse.description",
    bgColor: "stage2_bg",
    tag: "gcse.tag",
    Icon: GCSEIcon,
  },
];

export const educationSummaryItems: CommonCardConfig[] = [
  {
    id: 1,
    title: "direct-impact.title",
    description: "direct-impact.description",
    Icon: DirectImpactSVG,
  },
  {
    id: 2,
    title: "transparent.title",
    description: "transparent.description",
    Icon: TranparentSVG,
  },
  {
    id: 3,
    title: "measurable.title",
    description: "measurable.description",
    Icon: MeasurableSVG,
  },
];

export const quickLinks = [
  { label: "home", path: "/" },
  { label: "about", path: "/" },
  { label: "curriculum", path: "/" },
  { label: "contact", path: "/" },
  { label: "work_with_us", path: "/" },
];

export const resourcesLinks = [
  { label: "faqs", path: "/" },
  { label: "blog", path: "/" },
  { label: "support", path: "/" },
  { label: "help_center", path: "/" },
];

export const platform = [
  { label: "find_expert_tutors", path: "/" },
  { label: "ai_assistant", path: "/" },
  { label: "study_materials", path: "/" },
  { label: "practice_tests", path: "/" },
];
export const support = [
  { label: "safety", path: "/" },
  { label: "community", path: "/" },
  { label: "quality_standards", path: "/" },
  { label: "partnerships", path: "/" },
];
export const legal_and_policies = [
  { label: "safeguarding_policy", path: "/" },
  { label: "gdpr_privacy_policy", path: "/" },
  { label: "terms_and_conditions", path: "/" },
  { label: "refund_policy", path: "/" },
];
