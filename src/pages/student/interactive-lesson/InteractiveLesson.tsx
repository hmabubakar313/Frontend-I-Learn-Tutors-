import { Box, Grid, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import StudentPageLayout from "../StudentPageLayout";
import { lessonKeys } from "./config";

const InteractiveLesson = () => {
  const theme = useTheme();
  const { t } = useTranslation(["interactive-lesson"]);
  const isUltraWide = useMediaQuery("(min-width: 1920px)");
  return (
    <PageLayout title={t("title")}>
      <StudentPageLayout>
        <Grid
          container
          rowSpacing={1.875}
          columnSpacing={{ xs: 1.875, xl: isUltraWide ? 3.75 : 2.5 }}
          sx={{ overflow: "hidden" }}
        >
          {lessonKeys.map((lesson) => (
            <Grid
              key={lesson.id}
              size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: isUltraWide ? 2.4 : 3 }}
              sx={{
                bgcolor: theme.palette.keystage[lesson.bgColor],
                textAlign: "center",
                borderRadius: "60px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "30px 53px",
                height: "235px",
              }}
            >
              <Box mb={2}>
                <lesson.icon />
              </Box>
              <Typography
                fontSize={16}
                fontWeight={500}
                mb={0.5}
                sx={{
                  lineHeight: "20px",
                  color: theme.palette.keystage[lesson.textColor],
                }}
              >
                {t(`lessons.${lesson.title}`)}
              </Typography>
              <Typography fontSize={12} fontWeight={400}>
                {t(`lessons.${lesson.label}`)}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </StudentPageLayout>
    </PageLayout>
  );
};

export default InteractiveLesson;
