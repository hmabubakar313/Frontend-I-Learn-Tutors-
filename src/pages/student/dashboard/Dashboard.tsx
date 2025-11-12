import { Box, Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import CointIcon from "@/assets/icons/coin.svg?react";
import AssignmentAndQuizzes from "./AssignmentAndQuizzes";
import MySchedule from "./MyScheule";
import StudentOverviewWidget from "./StudentOverviewWidget";
import StudentSubjectProgressWidget from "./StudentSubjectProgressWidget";
import SubjectProgressBar from "./SubjectProgressBar";
import TodayCompletedCard from "./TodayCompletedCard";
import WeekDayCards from "./WeekDayCards";

const subjects = [
  { subject: "science" as const, percentage: 40, color: "#9b59b6" },
  { subject: "biology" as const, percentage: 90, color: "#f4a261" },
  { subject: "math" as const, percentage: 60, color: "#9b59b6" },
  { subject: "geography" as const, percentage: 20, color: "#f4a261" },
];

export default function Dashboard() {
  const { t } = useTranslation(["dashboard", "common"]);

  return (
    <PageLayout title={t("common:page_titles.dashboard")}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 5 }}>
          <StudentOverviewWidget />
          <StudentSubjectProgressWidget />
        </Grid>
        <Grid
          size={{ xs: 12, lg: 7 }}
          sx={{ bgcolor: "#fff", borderRadius: "60px", p: 4 }}
        >
          <Grid container spacing={2} sx={{ height: "100%" }}>
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box
                sx={{
                  borderRadius: 45,
                  bgcolor: "#287C74",
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  width: "100%",
                  mb: 2,
                }}
                component="button"
              >
                <CointIcon height="100%" />
                <Typography variant="h6" fontWeight={600} color="#FFFFFF">
                  {t("dashboard:buy_credits")}
                </Typography>
              </Box>
              <AssignmentAndQuizzes />
              <TodayCompletedCard />
            </Grid>
            <Grid size={{ xs: 12, lg: 7 }}>
              <WeekDayCards />
              <Box
                sx={{
                  display: "flex",
                  gap: 4,
                  justifyContent: "center",
                  alignItems: "flex-end",
                  mt: 4,
                }}
              >
                {subjects.map((item, index) => (
                  <SubjectProgressBar key={index} {...item} />
                ))}
              </Box>
              <MySchedule />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </PageLayout>
  );
}
