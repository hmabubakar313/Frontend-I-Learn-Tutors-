import {
  Box,
  Card,
  CardContent,
  type CardProps,
  Typography,
} from "@mui/material";
import type { ReactNode } from "react";
import { type SubjectType, subjectConfig } from "./utils";

interface LectureCardProps extends CardProps {
  subject: SubjectType;
  title: string;
  children?: ReactNode;
  ProgressComponent?: ReactNode;
}

export default function LectureCard({
  subject,
  title,
  children,
  ProgressComponent,
}: LectureCardProps) {
  const config = subjectConfig[subject];
  const textColor = config.titleColor;

  return (
    <Card
      sx={{
        width: "100%",
        height: 230,
        borderRadius: "60px",
        overflow: "hidden",
        boxShadow: "none",
        backgroundImage: `url(${config.bgImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <CardContent
        sx={{
          p: 4,
          height: "100%",
          bgcolor: "transparent",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h5" fontWeight={600} sx={{ color: textColor }}>
            {title}
          </Typography>
          {ProgressComponent && ProgressComponent}
        </Box>
        {children && <Box mt={2}>{children}</Box>}
      </CardContent>
    </Card>
  );
}
