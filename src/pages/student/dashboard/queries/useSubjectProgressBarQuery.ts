// const subjects = [
//   { subject: "science" as const, percentage: 40, color: "#9b59b6" },
//   { subject: "biology" as const, percentage: 90, color: "#f4a261" },
//   { subject: "math" as const, percentage: 60, color: "#9b59b6" },
//   { subject: "geography" as const, percentage: 20, color: "#f4a261" },
// ];

import { useQuery } from "@tanstack/react-query";
import type { SubjectType } from "@/components/new/Cards/config";

export interface SubjectProgressBarData {
  id: number;
  subject: SubjectType;
  percentage: number;
}

export default function useSubjectProgressBarQuery() {
  return useQuery({
    queryKey: ["student-subject-progress-bar"],
    queryFn: fetchStudentProgressBar,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}

async function fetchStudentProgressBar(): Promise<SubjectProgressBarData[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API delay

  return [
    {
      id: 1,
      subject: "CHEMISTRY",
      percentage: 20,
    },
    {
      id: 2,
      subject: "BIOLOGY",
      percentage: 70,
    },
    {
      id: 3,
      subject: "MATH",
      percentage: 40,
    },
    {
      id: 4,
      subject: "GEOGRAPHY",
      percentage: 90,
    },
  ];
}
