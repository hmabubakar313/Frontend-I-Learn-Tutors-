import { Grid, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import StudentPageLayout from "../StudentPageLayout";
import { subjectOptions } from "./config";
import LittleLearnersCard from "./LittleLearnersCard";

const LittleLearners = () => {
  const { t } = useTranslation(["little-learners"]);

  const theme = useTheme();

  return (
    <PageLayout
      title={
        <Breadcrumbs
          items={[{ labelKey: "little-learners:little_learners_title" }]}
        />
      }
    >
      <StudentPageLayout>
        <Grid container mt={4} spacing={2}>
          {subjectOptions.map((option) => {
            return (
              <Grid size={{ sm: 2, md: 4 }} key={option.label}>
                <LittleLearnersCard
                  sx={{
                    backgroundColor: theme.palette.keystage[option.bgColor],
                  }}
                  icon={<option.icon width={190} height={190} />}
                  titleKey={
                    <Typography
                      sx={{
                        fontSize: "24px",
                        fontWeight: 600,
                        color: theme.palette.keystage[option.textColor],
                        lineHeight: 1.2,
                        gap: "10px",
                      }}
                    >
                      {t(`little-learners:topics.${option.label}`)}
                    </Typography>
                  }
                  ageRange={option.ageRange}
                  buttonColor={theme.palette.keystage[option.textColor]}
                />
              </Grid>
            );
          })}
        </Grid>
      </StudentPageLayout>
    </PageLayout>
  );
};

export default LittleLearners;
