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
  TopRightComponent?: ReactNode;
}

export default function LectureCard({
  subject,
  title,
  children,
  TopRightComponent,
  ...props
}: LectureCardProps) {
  const config = subjectConfig[subject];
  const textColor = config.titleColor;

  return (
    <Card
      {...props}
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
        ...props.sx,
      }}
    >
      <CardContent
        sx={{
          p: 4,
          height: "100%",
          bgcolor: "transparent",
          position: "relative",
        }}
      >
        <Typography variant="h5" fontWeight={600} sx={{ color: textColor }}>
          {title}
        </Typography>
        {TopRightComponent && (
          <Box sx={{ position: "absolute", top: 24, right: 24 }}>
            {TopRightComponent}
          </Box>
        )}

        {children && <Box mt={2}>{children}</Box>}
      </CardContent>
    </Card>
  );
}
