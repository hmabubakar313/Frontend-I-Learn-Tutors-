import { Grid, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import StudentPageLayout from "../StudentPageLayout";
import { languageWorksheetCardData } from "./config";
import LanguageWorksheetCard from "./LanguageWorksheetCard";

const LanguageWorksheet = () => {
  const { t } = useTranslation("language-worksheet");
  const theme = useTheme();

  return (
    <PageLayout
      title={
        <Breadcrumbs
          items={[{ labelKey: "language-worksheet:language_worksheet_title" }]}
        />
      }
    >
      <StudentPageLayout>
        <Grid
          container
          mt={4}
          spacing={2}
          columns={{ xs: 2, sm: 12, md: 12, lg: 12, xl: 16 }}
        >
          {languageWorksheetCardData.map((card) => {
            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 4 }}
                key={card.language}
              >
                <LanguageWorksheetCard
                  sx={{
                    backgroundColor: theme.palette.keystage[card.bgColor],
                  }}
                  flagImage={card.flagImage}
                  language={
                    <Typography
                      sx={{ color: theme.palette.keystage[card.textColor] }}
                      width={"50%"}
                      fontSize={"25.06px"}
                      fontWeight={600}
                    >
                      {t(
                        `language-worksheet:language_worksheet_data.${card.language.toLowerCase()}`,
                      )}
                    </Typography>
                  }
                  dueDate={card.dueDate}
                />
              </Grid>
            );
          })}
        </Grid>
      </StudentPageLayout>
    </PageLayout>
  );
};

export default LanguageWorksheet;
