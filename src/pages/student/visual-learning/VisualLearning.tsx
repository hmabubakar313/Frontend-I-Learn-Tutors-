import { Grid, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import StudentPageLayout from "../StudentPageLayout";
import { visualLearningCardData } from "./config";
import VisualLearningCard from "./VisualLearningCard";

const VisualLearning = () => {
  const { t } = useTranslation("visual-learning");
  const theme = useTheme();

  return (
    <PageLayout
      title={
        <Breadcrumbs
          items={[{ labelKey: "visual-learning:visual_learning_title" }]}
        />
      }
    >
      <StudentPageLayout>
        <Grid
          container
          mt={4}
          spacing={2}
          columns={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 20 }}
        >
          {visualLearningCardData.map((card) => {
            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 4 }}
                key={card.title}
              >
                <VisualLearningCard
                  sx={{
                    backgroundColor: theme.palette.keystage[card.bgColor],
                  }}
                  image={card.image}
                  title={
                    <Typography
                      sx={{ color: theme.palette.keystage[card.textColor] }}
                      width={"50%"}
                      fontSize={"25.06px"}
                      fontWeight={600}
                    >
                      {t(
                        `visual-learning:visual_larnaing_cards_data.${card.title.toLowerCase()}`,
                      )}
                    </Typography>
                  }
                  length={card.length}
                  inProgress={card.inProgress}
                />
              </Grid>
            );
          })}
        </Grid>
      </StudentPageLayout>
    </PageLayout>
  );
};

export default VisualLearning;
