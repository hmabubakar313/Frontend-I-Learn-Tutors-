import { Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import CircularProgress from "@/components/new/Progress/CircularProgress";
import { ActivityCard } from "./ActivityCard";

export default function AssignmentAndQuizzes() {
  const { t } = useTranslation();
  return (
    <>
      <Typography variant="h6" fontWeight={600} mb={2}>
        {t("dashboard:assignments_and_quizzes")}
      </Typography>
      <ActivityCard
        type="assignment"
        title={t("dashboard:active_assignments")}
        subTitle={`5 ${t("dashboard:ongoing")}`}
        IconComponent={
          <CircularProgress
            type="assignment"
            value={50}
            size={60}
            colorOverride="#FF9F01"
          />
        }
      />
      <ActivityCard
        type="graded"
        title={t("dashboard:recently_graded")}
        subTitle={`2 ${t("dashboard:this_week")}`}
        IconComponent={
          <CircularProgress
            type="course"
            value={50}
            size={60}
            colorOverride="#379FFE"
          />
        }
      />
      <ActivityCard
        type="worksheet"
        title={t("dashboard:worksheets")}
        subTitle="5"
        IconComponent={
          <CircularProgress
            type="assignment"
            value={50}
            size={60}
            colorOverride="#A168BE"
          />
        }
      />
    </>
  );
}
