import {
  Avatar,
  AvatarGroup,
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import CointIcon from "@/assets/icons/coin.svg?react";
import CircularProgress from "@/components/new/Progress/CircularProgress";
import AssignmentAndQuizzes from "./AssignmentAndQuizzes";
import LectureCard from "./LectureCard";
import MySchedule from "./MyScheule";
import { type DashboardCardData, fetchDashboardProgress } from "./mockData";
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
  const { t } = useTranslation();

  const [progressData, setProgressData] = useState<DashboardCardData[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchDashboardProgress();
      setProgressData(response);
    };
    loadData();
  }, []);

  return (
    <PageLayout title={t("page_titles.dashboard")}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 5 }}>
          <Box sx={{ display: "flex", gap: 2 }}>
            {progressData.map((item) => (
              <Card
                key={item.id}
                sx={{
                  width: "100%",
                  height: 275,
                  borderRadius: "60px",
                  bgcolor: item.bgColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "none",
                  color: "white",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <CardContent
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 2,
                    p: 3,
                  }}
                >
                  <CircularProgress type={item.type} value={item.percentage} />

                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 600,
                      color: item.textColor,
                    }}
                  >
                    {item.value}
                  </Typography>

                  <Typography
                    variant="body1"
                    fontWeight={500}
                    sx={{ color: "#000000" }}
                  >
                    {item.label}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
          <Box mt={2}>
            <LectureCard
              subject="math"
              title="Mathematics - Algebra"
              TopRightComponent={
                <CircularProgress iconOverride="40%" type="streak" value={40} />
              }
            >
              <Typography>37/40 Lectures Completed</Typography>
              <AvatarGroup max={4} sx={{ width: "fit-content", mt: 2 }}>
                <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
                <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
                <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
                <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
                <Avatar
                  alt="Trevor Henderson"
                  src="/static/images/avatar/5.jpg"
                />
              </AvatarGroup>
            </LectureCard>
            <LectureCard
              subject="physics"
              title="Science - Physics"
              TopRightComponent={
                <CircularProgress iconOverride="40%" type="course" value={40} />
              }
              sx={{ mt: -6 }}
            >
              <Typography>37/40 Lectures Completed</Typography>
              <AvatarGroup max={4} sx={{ width: "fit-content", mt: 2 }}>
                <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
                <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
                <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
                <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
                <Avatar
                  alt="Trevor Henderson"
                  src="/static/images/avatar/5.jpg"
                />
              </AvatarGroup>
            </LectureCard>
          </Box>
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
                  Buy Credits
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
