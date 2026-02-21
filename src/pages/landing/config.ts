import type { FunctionComponent, SVGProps } from "react";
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
