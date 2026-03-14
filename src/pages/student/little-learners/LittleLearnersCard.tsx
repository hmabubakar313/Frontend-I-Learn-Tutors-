import {
  Box,
  Button,
  Card,
  darken,
  type SxProps,
  Typography,
  useTheme,
} from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

type LittleLearnersCardProps = {
  icon: ReactNode;
  titleKey: ReactNode;
  ageRange: string;
  sx?: SxProps;
  buttonColor?: string;
};

export default function LittleLearnersCard({
  icon,
  titleKey,
  ageRange,
  sx,
  buttonColor,
}: LittleLearnersCardProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Card
      sx={{
        height: "181px",
        borderRadius: "40px",
        boxShadow: "none",
        display: "flex",
        // maxWidth: "493px",
        alignItems: "center",
        justifyContent: "space-between",
        px: 3,
        bgcolor: theme.palette.keystage.stage1_bg,
        ...sx,
      }}
    >
      {/* Left Content */}
      <Box>
        <Box>{titleKey}</Box>
        <Typography
          sx={{
            fontSize: "14px",
            color: theme.palette.keystage.stage1_text,
            my: 1,
          }}
        >
          {t("little-learners:age")} {ageRange}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{
            textTransform: "none",
            height: "42px",
            maxWidth: "143px",
            borderRadius: "60px",
            boxShadow: "none",
            bgcolor: buttonColor,
            borderBottom: `1px solid ${darken(buttonColor || "", 0.3)}`,
            "&:hover": {
              bgcolor: buttonColor,
              boxShadow: "none",
            },
          }}
        >
          {t("common:Download")}
        </Button>
      </Box>

      {/* Right Illustration */}
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
        }}
      >
        {icon}
      </Box>
    </Card>
  );
}
