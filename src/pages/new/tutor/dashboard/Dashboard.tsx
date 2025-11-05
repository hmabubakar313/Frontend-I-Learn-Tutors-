import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";

export default function Dashboard() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <PageLayout title={t("page_titles.dashboard")}>
      <div style={{ margin: "1rem" }}>
        <button onClick={() => changeLanguage("en")}>English</button>
        <button onClick={() => changeLanguage("es")}>Español</button>
        <button onClick={() => changeLanguage("fr")}>Français</button>
        <button onClick={() => changeLanguage("de")}>Deutsch</button>
      </div>
    </PageLayout>
  );
}
