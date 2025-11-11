import { Typography } from "@mui/material";
import CircularProgress from "@/components/new/Progress/CircularProgress";
import { ActivityCard } from "./ActivityCard";

export default function AssignmentAndQuizzes() {
  return (
    <>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Assignments & Quizzes
      </Typography>
      <ActivityCard
        type="assignment"
        title="Active Assignments"
        subTitle="5 Ongoing"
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
        title="Recently Graded"
        subTitle="5 This Week"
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
        title="Worksheets"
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
