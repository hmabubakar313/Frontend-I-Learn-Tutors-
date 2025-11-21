import {
  Box,
  Card,
  CardContent,
  type CardProps,
  circularProgressClasses,
  Typography,
  useTheme,
} from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import CircularProgress from "../Progress/CircularProgress";
import { type SubjectType, subjectConfig } from "./config";

interface LectureCardProps extends CardProps {
  subject: SubjectType;
  title: string;
  children?: ReactNode;
  progress: number;
}

export default function SubjectCard({
  subject,
  title,
  children,
  progress,
  ...props
}: LectureCardProps) {
  const theme = useTheme();
  const { i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const config = subjectConfig[subject];

  const textColor = config.textColor;

  return (
    <Card
      {...props}
      sx={{
        position: "relative",
        width: "100%",
        height: 232,
        // direction: i18n.dir() === "rtl" ? "rtl" : "ltr",
        borderRadius: "60px",
        overflow: "hidden",
        boxShadow: "none",
        p: 0,
        bgcolor: "transparent",
        "& .MuiCircularProgress-svg": {
          color: theme.palette.progress_bar[textColor],
        },

        ...props.sx,
      }}
    >
      {/* ✅ Background Layer (fixes scaling issues) */}
      {config.subjectImage && (
        <Box
          component="img"
          src={config.subjectImage}
          alt={`${subject} background`}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            zIndex: 0,
            // --- Directional change here ---
            transform: isRTL ? "scaleX(-1)" : "none",
            backgroundColor: "transparent",
            border: 0,
            boxShadow: "none",
          }}
        />
      )}

      <CardContent
        sx={{
          p: 4,
          zIndex: 20,
          height: "100%",
          display: "flex",
          bgcolor: "transparent",
          position: "relative",
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="h5"
            fontWeight={600}
            fontSize={20}
            sx={{ color: theme.palette.progress_bar[textColor] }}
          >
            {title}
          </Typography>
          {children && <Box mt={2}>{children}</Box>}
        </Box>

        <Box>
          <CircularProgress
            iconOverride={
              <Typography
                variant="h6"
                fontWeight={600}
                fontSize={20}
                sx={{ color: theme.palette.progress_bar[textColor] }}
              >
                {progress}%
              </Typography>
            }
            type="default"
            value={progress}
            size={100}
            sx={{
              [`& .${circularProgressClasses.circle}`]: {
                strokeLinecap: "square",
              },
            }}
          />

          {/* <MUICircularProgress
                  {...props}
                  enableTrackSlot
                  variant="determinate"
                  size={size}
                  thickness={thickness}
                  value={value}
                  sx={{
                    color: colorOverride || theme.palette.progress_bar[config.colorKey],
                    [`& .${circularProgressClasses.circle}`]: {
                      strokeLinecap: "round",
                    },
                    [`& .${circularProgressClasses.track}`]: {
                      opacity: 1,
                      stroke: "#FFFFFF",
                    },
                    ...props.sx,
                  }} */}
        </Box>
      </CardContent>
    </Card>
  );
}
