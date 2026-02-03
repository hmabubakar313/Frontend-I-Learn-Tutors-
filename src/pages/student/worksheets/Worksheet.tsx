import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import StudentPageLayout from "../StudentPageLayout";

const Worksheet = () => {
  const t = useTranslation("worksheet");

  return (
    <PageLayout
      title={
        <Breadcrumbs items={[{ labelKey: "worksheet:worksheet_title" }]} />
      }
    >
      <StudentPageLayout>Hello</StudentPageLayout>
    </PageLayout>
  );
};

export default Worksheet;
