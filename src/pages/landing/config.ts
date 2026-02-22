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

export interface NavbarItemConfig {
  label: string;
  path?: string;
  Icon?: FunctionComponent<SVGProps<SVGSVGElement>>;
}

export interface MissionHighlightItemConfig {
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

export const missionHighlightsItems: MissionHighlightItemConfig[] = [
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
