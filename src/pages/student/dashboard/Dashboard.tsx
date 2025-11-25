import { Box, Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import CoinIcon from "@/assets/icons/coin.svg?react";
import AssignmentAndQuizzesWidget from "./AssignmentAndQuizzesWidget";
import MyScheduleWidget from "./MyScheduleWidget";
import StudentOverviewWidget from "./StudentOverviewWidget";
import StudentSubjectProgressBarWidget from "./StudentSubjectProgressBarWidget";
import StudentSubjectProgressWidget from "./StudentSubjectProgressWidget";
import TodayCompletedCard from "./TodayCompletedCard";
import WeekDayCards from "./WeekDayCards";

export default function Dashboard() {
  const { t } = useTranslation(["dashboard", "common"]);

  return (
    <PageLayout title={t("common:page_titles.dashboard")}>
      <Grid container spacing="30px">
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
                }}
                component="button"
              >
                <CoinIcon height="100%" />
                <Typography
                  variant="h6"
                  fontSize={20}
                  fontWeight={600}
                  color="#FFFFFF"
                >
                  {t("dashboard:buy_credits")}
                </Typography>
              </Box>
              <AssignmentAndQuizzesWidget />
              <TodayCompletedCard />
            </Grid>
            <Grid size={{ xs: 12, lg: 7 }}>
              <WeekDayCards />
              <StudentSubjectProgressBarWidget />

              <MyScheduleWidget />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </PageLayout>
  );
}
