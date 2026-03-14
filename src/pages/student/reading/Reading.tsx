import { Grid, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import StudentPageLayout from "../StudentPageLayout";
import { readingCardData } from "./config";
import ReadingCard from "./ReadingCard";

const Reading = () => {
  const { t } = useTranslation("reading");
  const theme = useTheme();

  return (
    <PageLayout
      title={<Breadcrumbs items={[{ labelKey: "reading:reading_title" }]} />}
    >
      <StudentPageLayout>
        <Grid
          container
          mt={4}
          spacing={3}
          columns={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 20 }}
        >
          {readingCardData.map((card, index) => {
            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 5 }}
                key={`${card.titleKey}-${index}`}
              >
                <ReadingCard
                  image={card.image}
                  title={t(card.titleKey)}
                  size={card.size}
                  bgColor={theme.palette.keystage[card.bgColor]}
                  textColor={theme.palette.keystage[card.textColor]}
                  buttonText={t(card.buttonTextKey)}
                />
              </Grid>
            );
          })}
        </Grid>
      </StudentPageLayout>
    </PageLayout>
  );
};

export default Reading;
