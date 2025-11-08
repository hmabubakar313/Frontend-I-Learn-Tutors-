import type { ProgressType } from "@/components/new/Progress/config";

export interface DashboardCardData {
  id: number;
  type: ProgressType;
  label: string;
  value: number;
  percentage: number;
  bgColor: string;
  textColor: string;
}

export async function fetchDashboardProgress(): Promise<DashboardCardData[]> {
  // simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return [
    {
      id: 1,
      type: "assignment",
      label: "Assignments Due",
      value: 12,
      percentage: 80,
      bgColor: "#D3F9D8",
      textColor: "#287C74",
    },
    {
      id: 2,
      type: "course",
      label: "Courses Completed",
      value: 5,
      percentage: 60,
      bgColor: "#FEEFE1",
      textColor: "#FF9F01",
    },
    {
      id: 3,
      type: "streak",
      label: "Day Streak",
      value: 15,
      percentage: 95,
      bgColor: "#F7E5FF",
      textColor: "#A168BE",
    },
  ];
}
