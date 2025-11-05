import { t } from "i18next";
import PageLayout from "@/app-layout/PageLayout";

export default function LessonPlanner() {
  return (
    <PageLayout title={t("page_titles.lesson_planner")}>
      Lesson Planner
    </PageLayout>
  );
}
