import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";

export default function Dashboard() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <PageLayout title={t("page_titles.dashboard")}>
      <div style={{ margin: "1rem", gap: 2, display: "flex" }}>
        <Button variant="contained" onClick={() => changeLanguage("en")}>
          English
        </Button>
        <Button variant="contained" onClick={() => changeLanguage("es")}>
          Español
        </Button>
        <Button variant="contained" onClick={() => changeLanguage("fr")}>
          Français
        </Button>
        <Button variant="contained" onClick={() => changeLanguage("de")}>
          Deutsch
        </Button>
      </div>
    </PageLayout>
  );
}
