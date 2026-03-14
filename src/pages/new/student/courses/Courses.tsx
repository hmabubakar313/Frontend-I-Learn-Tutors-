import { Box, Grid, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import ButtonTabs from "@/components/new/ButtonTabs";
import CoursesCard from "./CoursesCard";
import { coursesByStage, keyStageOptionsWithIcon } from "./config";

const Courses = () => {
  const { t } = useTranslation(["courses"]);
  const theme = useTheme();
  const [statusTab, setStatusTab] = useState<
    "ALL" | "CORE SUBJECTS" | "FOUNDATION SUBJECTS"
  >("CORE SUBJECTS");
  const [activeStage, setActiveStage] = useState<number>(0);

  const activeStageValue = keyStageOptionsWithIcon[activeStage].value;
  const subjects = coursesByStage[activeStageValue] || [];

  return (
    <PageLayout title="Courses">
      <Box sx={{ bgcolor: "#fff", borderRadius: "60px", padding: "30px" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <ButtonTabs
            selectedTab={statusTab ?? ""}
            onTabChange={(newTab) => {
              setStatusTab(
                newTab as "ALL" | "CORE SUBJECTS" | "FOUNDATION SUBJECTS",
              );
            }}
            label="select counter tabs"
            tabButtons={[
              {
                value: "ALL",
                label: "courses:tabs.all",
              },
              {
                value: "CORE SUBJECTS",
                label: "courses:tabs.core_subjects",
              },
              {
                value: "FOUNDATION SUBJECTS",
                label: "courses:tabs.foundation_subjects",
              },
            ]}
          />

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {keyStageOptionsWithIcon.map((option, index) => {
              const Icon = option.icon;
              const currentActiveStage = activeStage === index;
              return (
                <Box
                  key={option.value}
                  onClick={() => setActiveStage(index)}
                  sx={{
                    height: "42px",
                    borderRadius: "60px",
                    bgcolor: (theme) => theme.palette.keystage[option.bgColor],
                    display: "flex",
                    alignItems: "center",
                    border: `1px solid ${currentActiveStage ? theme.palette.keystage[option.textColor] : "transparent"}`,
                    gap: 1,
                    padding: "5px 16px",
                  }}
                >
                  <Icon width={34} height={34} />
                  <Typography
                    sx={{
                      color: (theme) =>
                        theme.palette.keystage[option.textColor],
                    }}
                  >
                    {t(`courses:key_stages.${option.label}`)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Grid
          container
          mt={4}
          spacing={3.75}
          columns={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 18 }}
        >
          {subjects
            .filter((option) => {
              if (statusTab === "CORE SUBJECTS") {
                return option.core_subjects;
              }
              return !option.core_subjects;
            })
            .map((option) => (
              <Grid
                size={{ xs: 12, sm: 12, md: 12, lg: 6, xl: 6 }}
                key={option.label}
              >
                <CoursesCard
                  sx={{
                    backgroundColor: theme.palette.keystage[option.bgColor],
                  }}
                  icon={<option.icon />}
                  label={
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 24,
                        color: theme.palette.keystage[option.textColor],
                        lineHeight: "24px",
                      }}
                    >
                      {t(`courses:subjects.${option.label}`)}
                    </Typography>
                  }
                  sub_label={
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: 12,
                        lineHeight: "12px",
                        color: "#000000",
                      }}
                    >
                      {t(`courses:subjects.${option.sub_label}`)}
                    </Typography>
                  }
                  btn_bg={option.textColor}
                />
              </Grid>
            ))}
        </Grid>
      </Box>
    </PageLayout>
  );
};

export default Courses;
