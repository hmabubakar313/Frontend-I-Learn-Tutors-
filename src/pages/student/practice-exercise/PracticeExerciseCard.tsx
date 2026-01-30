import {
  Box,
  Button,
  Card,
  darken,
  type SxProps,
  Typography,
} from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

type PracticeExerciseCardProps = {
  image: string;
  titleKey: ReactNode;
  sx?: SxProps;
  buttonColor?: string;
  bgColor?: string;
};

export default function PracticeExerciseCard({
  image,
  titleKey,
  sx,
  buttonColor,
  bgColor,
}: PracticeExerciseCardProps) {
  const { t } = useTranslation(["practice-exercise"]);

  return (
    <Card
      sx={{
        borderRadius: "24px",
        boxShadow: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        bgcolor: bgColor || "background.paper",
        overflow: "visible",
        ...sx,
      }}
    >
      {/* Top Illustration Wrapper */}
      <Box
        sx={{
          width: "100%",
          height: "180px",
          bgcolor: buttonColor,
          overflow: "visible",
          borderTopRightRadius: "24px",
          borderTopLeftRadius: "24px",
          position: "relative",
        }}
      >
        <Box
          component="img"
          src={image}
          alt="exercise-illustration"
          sx={{
            width: "60%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            bottom: 0,
            left: "50%",
            overflow: "visible",
            transform: "translateX(-50%)",
          }}
        />
      </Box>

      <Box
        sx={{
          width: "100%",
          p: 2,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Title */}
        <Typography
          variant="h6"
          sx={{
            fontSize: "25px",
            fontWeight: 500,
            width: "100%",
            tracking: "0.02em",
            color: buttonColor,
            mb: 2,
            lineHeight: 1,
          }}
        >
          {titleKey}
        </Typography>

        {/* Action Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            height: "44px",
            borderRadius: "44px",
            boxShadow: "none",
            bgcolor: buttonColor,
            fontSize: "16px",
            fontWeight: 500,
            borderBottom: `1px solid ${darken(buttonColor || "#000", 0.2)}`,
            "&:hover": {
              bgcolor: buttonColor,
              opacity: 0.9,
              boxShadow: "none",
            },
          }}
        >
          {t("practice-exercise:practice")}
        </Button>
      </Box>
    </Card>
  );
}
