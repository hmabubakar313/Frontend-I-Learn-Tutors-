import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import CircularProgress from "@/components/new/Progress/CircularProgress";
import LectureCard from "./LectureCard";
import { type DashboardCardData, fetchDashboardProgress } from "./mockData";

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
        <Grid size={{ xs: 12, md: 5 }}>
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
              title="Mathematics"
              description="Explore equations and problem solving."
            >
              HEllo bhai log
            </LectureCard>
            <LectureCard
              subject="physics"
              title="Mathematics"
              description="Explore equations and problem solving."
            >
              HEllo bhai log
            </LectureCard>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }} sx={{ bgcolor: "yellow" }}>
          Right Side
        </Grid>
      </Grid>
    </PageLayout>
  );
}
