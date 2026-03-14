import { Grid, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import StudentPageLayout from "../StudentPageLayout";
import { practiceExerciseOptions } from "./config";
import PracticeExerciseCard from "./PracticeExerciseCard";

const PracticeExercise = () => {
  const { t } = useTranslation(["practice-exercise"]);
  const theme = useTheme();

  return (
    <PageLayout
      title={
        <Breadcrumbs
          items={[{ labelKey: "practice-exercise:practice_exercise_title" }]}
        />
      }
    >
      <StudentPageLayout>
        <Grid container mt={4} spacing={3}>
          {practiceExerciseOptions.map((option, index) => {
            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 6, lg: 3 }}
                key={`${option.label}-${index}`}
              >
                <PracticeExerciseCard
                  image={option.image}
                  bgColor={theme.palette.keystage[option.bgColor]}
                  buttonColor={theme.palette.keystage[option.textColor]}
                  titleKey={t(`practice-exercise:topics.${option.label}`)}
                />
              </Grid>
            );
          })}
        </Grid>
      </StudentPageLayout>
    </PageLayout>
  );
};

export default PracticeExercise;
